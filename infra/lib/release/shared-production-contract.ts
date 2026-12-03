/** Current shared-production offline reviews. Never an AWS executor or approval. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { lstatSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { App } from 'aws-cdk-lib';
import { PATH_METADATA_ENABLE_CONTEXT } from 'aws-cdk-lib/cx-api';
import { verifyBackendArtifact, type BackendArtifact } from '../backend/artifact';
import { productionRegistrationQualificationConfig, type RegistrationQualificationState } from '../config/environment';
import { HireFluxStack } from '../hireflux-stack';
import type { OfflineTemplate } from './update-contract';

export const contentSha256 = (bytes: string | Buffer): string => createHash('sha256').update(bytes).digest('hex');

const PRODUCTION_COUNTS: Readonly<Record<string, number>> = Object.freeze({
  'AWS::DynamoDB::Table': 1, 'AWS::Lambda::Function': 1, 'AWS::ApiGatewayV2::Api': 1,
  'AWS::ApiGatewayV2::Integration': 1, 'AWS::ApiGatewayV2::Route': 2,
  'AWS::ApiGatewayV2::Stage': 1, 'AWS::Lambda::Permission': 1,
  'AWS::IAM::Role': 1, 'AWS::IAM::Policy': 1, 'AWS::SecretsManager::Secret': 2,
  'AWS::Logs::LogGroup': 2, 'AWS::CloudWatch::Alarm': 5,
  'AWS::Amplify::App': 1, 'AWS::Amplify::Branch': 1,
  'AWS::Cognito::UserPool': 1, 'AWS::Cognito::UserPoolClient': 1,
  'AWS::Cognito::UserPoolDomain': 1, 'AWS::Cognito::ManagedLoginBranding': 1,
  'AWS::SNS::Topic': 1, 'AWS::SNS::Subscription': 1, 'AWS::SNS::TopicPolicy': 1,
  'AWS::Budgets::Budget': 1,
});

function resource(template: OfflineTemplate, type: string): [string, any] {
  const matches = Object.entries(template.Resources).filter(([, item]) => item.Type === type);
  assert.equal(matches.length, 1, `Expected one ${type}.`);
  return matches[0]!;
}

function hash(value: string): void { assert.match(value, /^[a-f0-9]{64}$/); }

/** A source tuple must cover the complete nonignored working tree, including
 * unpublished files; a selected-file hash list cannot establish immutability.
 */
export function assertCompleteSourceInventory(snapshotFiles: readonly string[], workingTreeFiles: readonly string[]): void {
  for (const files of [snapshotFiles, workingTreeFiles]) {
    assert.ok(files.every((name) => typeof name === 'string' && name.length > 0));
    assert.equal(new Set(files).size, files.length, 'Duplicate source inventory path.');
  }
  assert.deepEqual([...snapshotFiles].sort(), [...workingTreeFiles].sort(), 'Source inventory changed or is incomplete.');
}

/** Validates an initial closed CREATE shape; intentionally cannot approve publication. */
export function reviewSharedProductionCreate(templateJson: string, evidence: {
  templateSha256: string; backendZipSha256: string;
}) {
  hash(evidence.templateSha256); hash(evidence.backendZipSha256);
  assert.equal(contentSha256(templateJson), evidence.templateSha256, 'Template bytes changed.');
  const template = JSON.parse(templateJson) as OfflineTemplate;
  assert.equal(template.Metadata?.HireFlux?.environmentName, 'production');
  assert.equal(template.Metadata?.HireFlux?.awsRegion, 'us-east-1');
  const counts: Record<string, number> = {};
  for (const value of Object.values(template.Resources)) counts[value.Type] = (counts[value.Type] ?? 0) + 1;
  assert.deepEqual(counts, PRODUCTION_COUNTS, 'Unexpected resource inventory.');
  assert.deepEqual(template.Outputs ?? {}, {});
  const [, table] = resource(template, 'AWS::DynamoDB::Table');
  assert.equal(table.DeletionPolicy, 'Retain'); assert.equal(table.UpdateReplacePolicy, 'Retain');
  assert.equal(table.Properties.BillingMode, 'PAY_PER_REQUEST');
  assert.equal(table.Properties.DeletionProtectionEnabled, true);
  assert.equal(table.Properties.PointInTimeRecoverySpecification.PointInTimeRecoveryEnabled, true);
  assert.deepEqual(table.Properties.TimeToLiveSpecification, { AttributeName: 'expires_at', Enabled: true });
  assert.deepEqual(table.Properties.GlobalSecondaryIndexes.map((index: any) => index.IndexName), ['GSI1', 'GSI2', 'GSI3']);
  const [, pool] = resource(template, 'AWS::Cognito::UserPool');
  assert.deepEqual(pool.Properties.AdminCreateUserConfig, { AllowAdminCreateUserOnly: true });
  assert.equal(pool.Properties.DeletionProtection, 'ACTIVE');
  assert.equal(pool.DeletionPolicy, 'Retain'); assert.equal(pool.UpdateReplacePolicy, 'Retain');
  const [poolId] = resource(template, 'AWS::Cognito::UserPool');
  const [clientId, client] = resource(template, 'AWS::Cognito::UserPoolClient');
  assert.equal(client.Properties.GenerateSecret, false);
  assert.deepEqual(client.Properties.AllowedOAuthFlows, ['code']);
  const [, fn] = resource(template, 'AWS::Lambda::Function');
  const vars = fn.Properties.Environment.Variables;
  assert.equal(vars.ENVIRONMENT, 'production'); assert.equal(vars.AUTH_MODE, 'cognito');
  assert.equal(vars.AUTH_CAPABILITIES, 'demo,cognito');
  assert.equal(vars.DEMO_SESSION_TTL_HOURS, '24');
  assert.equal(vars.COGNITO_SELF_REGISTRATION_ENABLED, 'false');
  assert.deepEqual(vars.COGNITO_USER_POOL_ID, { Ref: poolId });
  assert.deepEqual(vars.COGNITO_APP_CLIENT_ID, { Ref: clientId });
  for (const forbidden of ['AWS_PROFILE', 'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'DYNAMODB_ENDPOINT_URL', 'CURSOR_SIGNING_KEY', 'DEMO_SESSION_SIGNING_KEY']) assert.equal(vars[forbidden], undefined);
  assert.equal(fn.Properties.Code.S3Key, `${contentSha256(evidence.backendZipSha256)}.zip`);
  const [, branch] = resource(template, 'AWS::Amplify::Branch');
  assert.equal(branch.Properties.EnableAutoBuild, false); assert.equal(branch.Properties.Stage, 'PRODUCTION');
  const [, app] = resource(template, 'AWS::Amplify::App');
  assert.equal(typeof app.Properties.CustomHeaders, 'string');
  assert.match(app.Properties.BuildSpec, /verify-hosted-build.*--publication.*--environment production/);
  assert.equal(template.Parameters.AmplifyGitHubAccessToken.NoEcho, true);
  return {
    review: 'OFFLINE_SHARED_PRODUCTION_CREATE', declarations: Object.keys(template.Resources).length,
    expectedRegistration: 'CLOSED', expectedIssuance: 'PAUSED_WITHOUT_POLICY',
    publicationReady: false, liveIdentityAndHeaderBindingRequired: true,
  } as const;
}

export interface ProductionBinding {
  environment: 'production'; siteOrigin: string; apiOrigin: string;
  capabilities: readonly string[];
  cognito: { issuer: string; clientId: string; domain: string };
  callbackUrl: string; logoutUrl: string; selfRegistrationEnabled: boolean;
}

function productionBinding(binding: ProductionBinding): void {
  // Same pure policy as browser/CDK headers; no parallel provider allowlist.
  const policy = require(resolve(__dirname, '../../../../frontend/src/publicDeploymentPolicy.mjs')) as {
    validBinding: (binding: ProductionBinding, environment: string) => boolean;
    reviewedPublicDeployments: { staging: Omit<ProductionBinding, 'environment'> | null };
  };
  assert.ok(policy.validBinding(binding, 'production'), 'Incomplete exact production binding.');
  assert.deepEqual([...binding.capabilities].sort(), ['cognito', 'demo']);
  const stage = policy.reviewedPublicDeployments.staging;
  if (stage) {
    assert.notEqual(binding.siteOrigin, stage.siteOrigin); assert.notEqual(binding.apiOrigin, stage.apiOrigin);
    assert.notEqual(binding.cognito.issuer, stage.cognito.issuer);
    assert.notEqual(binding.cognito.clientId, stage.cognito.clientId);
    assert.notEqual(binding.cognito.domain, stage.cognito.domain);
  }
}

interface ReleaseTupleEvidence {
  binding: ProductionBinding | null;
  expectedTupleSha256: string;
  tuple: {
    sourceSnapshotSha256: string; backendZipSha256: string; templateSha256: string;
    iamPolicySha256: string; frontendContentsSha256: string; headerPolicySha256: string;
    bindingSha256: string; publicationScanReceiptSha256: string;
  };
}

function verifyReleaseTuple(evidence: ReleaseTupleEvidence): void {
  assert.ok(evidence.binding, 'Production identities remain unbound.');
  productionBinding(evidence.binding);
  assert.equal(evidence.binding.selfRegistrationEnabled, false, 'Initial publication stays CLOSED.');
  for (const value of Object.values(evidence.tuple)) hash(value);
  assert.equal(contentSha256(JSON.stringify(evidence.binding)), evidence.tuple.bindingSha256,
    'Binding evidence does not match the reviewed target.');
  hash(evidence.expectedTupleSha256);
  assert.equal(contentSha256(JSON.stringify(evidence.tuple)), evidence.expectedTupleSha256, 'Release components changed.');
}

/** Exact byte/content evidence is necessary, never sufficient owner authorization. */
export function reviewReleaseTupleConsistency(evidence: ReleaseTupleEvidence & { repositoryRootHeaders: string | null }) {
  assert.equal(evidence.repositoryRootHeaders, null, 'Repository root header authority must be separately retired before production publication.');
  verifyReleaseTuple(evidence);
  return { review: 'OFFLINE_RELEASE_TUPLE_CONSISTENCY', publicationQualified: false, awsAuthorization: false } as const;
}

/** Actual local bytes and the canonical bound target are required by this entry
 * point. There is no fixture/target override. Initial unbound source must STOP.
 */
export async function reviewProductionPublication(evidence: {
  expectedTupleSha256: string;
  tuple: Parameters<typeof reviewReleaseTupleConsistency>[0]['tuple'];
  sourceSnapshotJson: string; templateJson: string; frontendDirectory: string; backendZip: string;
}) {
  const root = resolve(__dirname, '../../../..');
  const policy = require(join(root, 'frontend/src/publicDeploymentPolicy.mjs'));
  const binding = policy.reviewedPublicDeployments.production as ProductionBinding | null;
  assert.ok(binding, 'Canonical production identities remain unbound.');
  verifyReleaseTuple({ ...evidence, binding });
  const zip = verifyBackendArtifact(root, evidence.backendZip);
  assert.equal(zip.sha256, evidence.tuple.backendZipSha256);
  assert.equal(contentSha256(evidence.templateJson), evidence.tuple.templateSha256);
  reviewSharedProductionCreate(evidence.templateJson, {
    templateSha256: evidence.tuple.templateSha256, backendZipSha256: zip.sha256,
  });
  const template = JSON.parse(evidence.templateJson) as OfflineTemplate;
  const [, app] = resource(template, 'AWS::Amplify::App');
  const exactHeaders = policy.renderHostedHeaders('production');
  assert.equal(app.Properties.CustomHeaders, exactHeaders);
  assert.equal(contentSha256(exactHeaders), evidence.tuple.headerPolicySha256);
  const [, iam] = resource(template, 'AWS::IAM::Policy');
  assert.equal(contentSha256(JSON.stringify(iam.Properties.PolicyDocument)), evidence.tuple.iamPolicySha256);
  assert.equal(contentSha256(evidence.sourceSnapshotJson), evidence.tuple.sourceSnapshotSha256);
  const snapshot = JSON.parse(evidence.sourceSnapshotJson);
  assert.equal(snapshot.schemaVersion, 1);
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.toUpperCase().startsWith('GIT_')));
  const git = (...args: string[]) => execFileSync('git', ['--no-replace-objects', ...args], { cwd: root, env, encoding: 'utf8' });
  assert.equal(snapshot.head, git('rev-parse', '--verify', 'HEAD^{commit}').trim());
  assert.ok(snapshot.files && typeof snapshot.files === 'object' && !Array.isArray(snapshot.files) && Object.keys(snapshot.files).length > 0);
  const inventory = git('ls-files', '--cached', '--others', '--exclude-standard', '-z');
  assert.ok(inventory.endsWith('\0'), 'Incomplete source inventory output.');
  assertCompleteSourceInventory(Object.keys(snapshot.files), inventory.slice(0, -1).split('\0'));
  for (const [name, expected] of Object.entries(snapshot.files)) {
    assert.ok(!isAbsolute(name) && !name.split(/[\\/]/).includes('..') && !name.includes('.aws'));
    const filename = resolve(root, name);
    assert.ok(!lstatSync(filename).isSymbolicLink());
    assert.equal(contentSha256(readFileSync(filename)), expected, `Source changed: ${name}`);
  }
  for (const required of ['backend/uv.lock', 'frontend/package-lock.json', 'infra/package-lock.json', 'frontend/src/deployment-targets.json']) {
    assert.ok(snapshot.files[required], `Missing release source: ${required}`);
  }
  const directory = resolve(root, evidence.frontendDirectory);
  const within = relative(root, directory);
  assert.ok(within && !within.startsWith('..') && !isAbsolute(within));
  const contents: { path: string; sha256: string; bytes: number }[] = [];
  function visit(current: string): void {
    for (const item of readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      assert.ok(!item.isSymbolicLink());
      const filename = join(current, item.name);
      if (item.isDirectory()) visit(filename);
      else { const bytes = readFileSync(filename); contents.push({ path: relative(directory, filename).replaceAll('\\', '/'), sha256: contentSha256(bytes), bytes: bytes.length }); }
    }
  }
  visit(directory);
  assert.equal(contentSha256(JSON.stringify(contents)), evidence.tuple.frontendContentsSha256);
  const scanner = await import(pathToFileURL(join(root, 'frontend/scripts/verify-hosted-build.mjs')).href);
  // The production scanner applies the exact Git/index and workspace-file authority checks.
  const receipt = await scanner.verifyPublicationBuild(directory, { environment: 'production',
    apiBaseUrl: binding.apiOrigin, siteUrl: binding.siteOrigin, workspaceMode: 'demo' });
  assert.equal(receipt.workspace_headers.commit, snapshot.head, 'Workspace Git identity changed during qualification.');
  assert.equal(contentSha256(JSON.stringify(scanner.publicationReceiptFacts(receipt))), evidence.tuple.publicationScanReceiptSha256);
  return { review: 'OFFLINE_BOUND_PRODUCTION_PUBLICATION', publicationQualified: true, awsAuthorization: false } as const;
}

interface ProductionActivationIdentity {
  intent: 'QUALIFY_PRODUCTION_REGISTRATION_OFFLINE';
  target: { account: string; region: 'us-east-1'; stackName: 'hireflux-production'; poolId: string; clientId: string };
  acceptedDeploymentJson: string; acceptedDeploymentSha256: string;
  acceptedClosedTemplateSha256: string;
  prerequisites: { recoverySha256: string; realAccountsSha256: string; operationsSha256: string; privacySha256: string };
}

interface ProductionActivationBaseline extends ProductionActivationIdentity {
  closedTemplateJson: string;
  closedBinding: ProductionBinding;
  expectedTupleSha256: string;
  tuple: ReleaseTupleEvidence['tuple'];
}

function reviewProductionActivationBaseline(input: ProductionActivationBaseline) {
  assert.equal(input.intent, 'QUALIFY_PRODUCTION_REGISTRATION_OFFLINE');
  assert.match(input.target.account, /^\d{12}$/); assert.equal(input.target.region, 'us-east-1');
  assert.equal(input.target.stackName, 'hireflux-production');
  for (const value of [input.acceptedDeploymentSha256, input.acceptedClosedTemplateSha256,
    input.prerequisites.recoverySha256, input.prerequisites.realAccountsSha256,
    input.prerequisites.operationsSha256, input.prerequisites.privacySha256]) hash(value);
  verifyReleaseTuple({ ...input, binding: input.closedBinding });
  assert.equal(contentSha256(input.acceptedDeploymentJson), input.acceptedDeploymentSha256);
  assert.equal(input.closedBinding.cognito.issuer, `https://cognito-idp.us-east-1.amazonaws.com/${input.target.poolId}`);
  assert.equal(input.closedBinding.cognito.clientId, input.target.clientId);
  const before = JSON.parse(input.closedTemplateJson) as OfflineTemplate;
  reviewSharedProductionCreate(input.closedTemplateJson, {
    templateSha256: input.tuple.templateSha256, backendZipSha256: input.tuple.backendZipSha256,
  });
  assert.equal(before.Metadata?.HireFlux?.environmentName, 'production');
  assert.equal(before.Metadata?.HireFlux?.accountBinding, 'explicit');
  assert.equal(before.Metadata?.HireFlux?.awsRegion, input.target.region);
  const [, domain] = resource(before, 'AWS::Cognito::UserPoolDomain');
  assert.equal(domain.Properties.Domain, `hireflux-production-${input.target.account}-use1-20261020`);
  assert.equal(input.closedBinding.cognito.domain, `https://${domain.Properties.Domain}.auth.us-east-1.amazoncognito.com`);
  const [poolId] = resource(before, 'AWS::Cognito::UserPool');
  const [clientId] = resource(before, 'AWS::Cognito::UserPoolClient');
  const [appId] = resource(before, 'AWS::Amplify::App');
  const [apiId] = resource(before, 'AWS::ApiGatewayV2::Api');
  const [functionId] = resource(before, 'AWS::Lambda::Function');
  const deployed = JSON.parse(input.acceptedDeploymentJson);
  assert.equal(deployed.schemaVersion, 1);
  assert.equal(deployed.account, input.target.account);
  assert.equal(deployed.region, input.target.region);
  assert.equal(deployed.stackName, input.target.stackName);
  assert.match(deployed.stackArn, new RegExp(`^arn:aws:cloudformation:us-east-1:${input.target.account}:stack/hireflux-production/[a-f0-9-]{36}$`));
  assert.equal(deployed.closedTemplateSha256, input.acceptedClosedTemplateSha256);
  for (const [logicalId, physicalId] of [[poolId, input.target.poolId], [clientId, input.target.clientId]] as const) {
    assert.equal(deployed.resources?.[logicalId]?.physicalId, physicalId);
    assert.equal(deployed.resources[logicalId].type, before.Resources[logicalId].Type);
  }
  for (const [logicalId, pattern] of [[appId, /^d[a-z0-9]{1,19}$/], [apiId, /^[a-z0-9]{10}$/]] as const) {
    assert.equal(deployed.resources?.[logicalId]?.type, before.Resources[logicalId].Type);
    assert.match(deployed.resources[logicalId].physicalId, pattern);
  }
  assert.equal(input.closedBinding.siteOrigin, `https://main.${deployed.resources?.[appId]?.physicalId}.amplifyapp.com`);
  assert.equal(input.closedBinding.apiOrigin, `https://${deployed.resources?.[apiId]?.physicalId}.execute-api.us-east-1.amazonaws.com`);
  return { before, poolId, functionId };
}

/** Exact whole-template comparison in both directions, including CDK metadata. */
export function reviewProductionActivation(input: ProductionActivationBaseline & {
  openTemplateJson: string; reverseTemplateJson: string;
  openTemplateSha256: string; reverseTemplateSha256: string;
}) {
  const { before, poolId, functionId } = reviewProductionActivationBaseline(input);
  assert.equal(contentSha256(input.openTemplateJson), input.openTemplateSha256);
  assert.equal(contentSha256(input.reverseTemplateJson), input.reverseTemplateSha256);
  const after = JSON.parse(input.openTemplateJson) as OfflineTemplate;
  const reversed = JSON.parse(input.reverseTemplateJson) as OfflineTemplate;
  assert.deepEqual(after.Resources[poolId]?.Properties.AdminCreateUserConfig, { AllowAdminCreateUserOnly: false });
  assert.equal(after.Resources[functionId]?.Properties.Environment.Variables.COGNITO_SELF_REGISTRATION_ENABLED, 'true');
  const normalized = structuredClone(after);
  normalized.Resources[poolId].Properties.AdminCreateUserConfig.AllowAdminCreateUserOnly = true;
  normalized.Resources[functionId].Properties.Environment.Variables.COGNITO_SELF_REGISTRATION_ENABLED = 'false';
  assert.ok(isDeepStrictEqual(normalized, before), 'Activation changes unrelated infrastructure.');
  assert.ok(isDeepStrictEqual(reversed, normalized), 'Reverse CLOSED does not restore the exact ordinary template.');
  return {
    review: 'OFFLINE_TARGET_BOUND_ACTIVATION', modifications: [poolId, functionId],
    changes: [
      { path: `Resources.${poolId}.Properties.AdminCreateUserConfig.AllowAdminCreateUserOnly`, closed: true, open: false, reverse: true },
      { path: `Resources.${functionId}.Properties.Environment.Variables.COGNITO_SELF_REGISTRATION_ENABLED`, closed: 'false', open: 'true', reverse: 'false' },
    ],
    releaseTupleSha256: input.expectedTupleSha256, backendZipSha256: input.tuple.backendZipSha256,
    acceptedDeploymentSha256: input.acceptedDeploymentSha256, historicalClosedTemplateSha256: input.acceptedClosedTemplateSha256,
    prerequisiteEvidenceSha256: { ...input.prerequisites },
    closedTemplateSha256: input.tuple.templateSha256, openTemplateSha256: input.openTemplateSha256,
    reverseTemplateSha256: input.reverseTemplateSha256, awsAuthorization: false,
  } as const;
}

function synthRegistrationQualification(account: string, state: RegistrationQualificationState, artifact: BackendArtifact): string {
  const root = resolve(__dirname, '../../../..');
  const cdkConfig = JSON.parse(readFileSync(join(root, 'infra/cdk.json'), 'utf8'));
  const outdir = mkdtempSync(join(tmpdir(), 'hireflux-registration-qualification-'));
  try {
    const app = new App({ outdir, autoSynth: false, analyticsReporting: false, context: {
      ...cdkConfig.context, [PATH_METADATA_ENABLE_CONTEXT]: true, 'aws:cdk:enable-asset-metadata': true,
    } });
    const stack = new HireFluxStack(app, 'HireFlux-production', productionRegistrationQualificationConfig(account, state), artifact);
    const assembly = app.synth();
    assert.equal(assembly.manifest.missing?.length ?? 0, 0, 'Offline synthesis cannot require context lookups.');
    return readFileSync(assembly.getStackArtifact(stack.artifactId).templateFullPath, 'utf8');
  } finally {
    const within = relative(tmpdir(), outdir);
    assert.ok(within && !within.startsWith('..') && !isAbsolute(within));
    rmSync(outdir, { recursive: true, force: true });
  }
}

/** Standalone local rendering. No alternate CDK app or AWS operation is exposed. */
export async function synthesizeProductionRegistrationQualification(input: {
  publication: Parameters<typeof reviewProductionPublication>[0];
  activation: ProductionActivationIdentity;
}) {
  const { publication, activation } = input;
  await reviewProductionPublication(publication);
  const root = resolve(__dirname, '../../../..');
  const policy = require(join(root, 'frontend/src/publicDeploymentPolicy.mjs'));
  const baseline = { ...activation, closedBinding: policy.reviewedPublicDeployments.production as ProductionBinding,
    closedTemplateJson: publication.templateJson, expectedTupleSha256: publication.expectedTupleSha256, tuple: publication.tuple };
  reviewProductionActivationBaseline(baseline);
  const artifact = verifyBackendArtifact(root, publication.backendZip);
  assert.equal(artifact.sha256, publication.tuple.backendZipSha256, 'The qualified Lambda artifact changed.');
  const openTemplateJson = synthRegistrationQualification(activation.target.account, 'OPEN', artifact);
  const reverseTemplateJson = synthRegistrationQualification(activation.target.account, 'REVERSE_CLOSED', artifact);
  const review = reviewProductionActivation({ ...baseline, openTemplateJson, reverseTemplateJson,
    openTemplateSha256: contentSha256(openTemplateJson), reverseTemplateSha256: contentSha256(reverseTemplateJson) });
  return { openTemplateJson, reverseTemplateJson, review };
}
