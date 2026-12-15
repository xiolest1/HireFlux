import { App } from 'aws-cdk-lib';
import { loadEnvironmentConfig, resolveEnvironment } from './config/environment';
import { HireFluxStack } from './hireflux-stack';
import { verifyBackendArtifact, type BackendArtifact } from './backend/artifact';

export function composeEnvironment(app: App, artifact?: BackendArtifact): HireFluxStack {
  const selection: unknown = app.node.tryGetContext('environment');
  const environmentName = resolveEnvironment(selection);
  const accountBinding: unknown = app.node.tryGetContext(`${environmentName}Account`);
  const config = loadEnvironmentConfig(environmentName, accountBinding,
    app.node.tryGetContext('selfRegistrationEnabled'), app.node.tryGetContext('productionAuthCapabilities'));
  const candidate: unknown = app.node.tryGetContext('backendArtifact');
  if (candidate !== undefined && (typeof candidate !== 'string' || !candidate.trim())) throw new Error('backendArtifact must name an explicit local candidate ZIP.');
  const trigger: unknown = app.node.tryGetContext('accountAdmissionTriggerArn');
  if (trigger !== undefined &&
    (typeof trigger !== 'string' || config.awsAccount === undefined ||
      trigger !== `arn:aws:lambda:${config.awsRegion}:${config.awsAccount}:function:hireflux-${environmentName}-account-admission`)) {
    throw new Error('accountAdmissionTriggerArn must match the separately deployed guard for the selected account and environment.');
  }
  return new HireFluxStack(app, `HireFlux-${environmentName}`, config,
    artifact ?? (candidate === undefined ? undefined : verifyBackendArtifact(undefined, candidate as string)), trigger);
}
