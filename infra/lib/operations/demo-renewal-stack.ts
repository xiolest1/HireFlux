import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ArnFormat, CfnOutput, CfnParameter, Duration, Stack, type StackProps, Tags } from 'aws-cdk-lib';
import { CfnAlarm } from 'aws-cdk-lib/aws-cloudwatch';
import { CfnRule } from 'aws-cdk-lib/aws-events';
import { PolicyStatement, Role, ServicePrincipal } from 'aws-cdk-lib/aws-iam';
import { CfnEventInvokeConfig, Code, Function, Runtime } from 'aws-cdk-lib/aws-lambda';
import { LogGroup, RetentionDays } from 'aws-cdk-lib/aws-logs';
import { Construct } from 'constructs';

const stem = 'hireflux-demo-renewal';
const policyKeys = ['DEMO_ADMISSION#CONTROL', 'DEMO_ADMISSION#AUTORENEW'];
const alarmSuffixes = ['api-5xx', 'lambda-errors', 'lambda-throttles', 'dynamodb-system-errors', 'dynamodb-throttles'];

export class DemoRenewalStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);
    const table = new CfnParameter(this, 'ProductionTableName', {
      type: 'String', allowedPattern: 'hireflux-production-WorkspaceTable[A-Za-z0-9-]+',
    }).valueAsString;
    const api = new CfnParameter(this, 'ProductionHttpApiId', {
      type: 'String', allowedPattern: '[a-z0-9]{10}',
    }).valueAsString;
    const arn = (service: string, resource: string, resourceName?: string, arnFormat?: ArnFormat, regional = true) =>
      this.formatArn({ service, resource, ...(resourceName ? { resourceName } : {}),
        ...(arnFormat === undefined ? {} : { arnFormat }), ...(regional ? {} : { region: '' }) });
    const tableArn = arn('dynamodb', 'table', table);
    const topic = arn('sns', 'hireflux-production-operational-alerts');
    const metricAlarm = (name: string) => arn('cloudwatch', 'alarm', name, ArnFormat.COLON_RESOURCE_NAME);
    const existingAlarms = alarmSuffixes.map(suffix => metricAlarm(`hireflux-production-${suffix}`));
    const ruleArn = arn('events', 'rule', stem);
    const targetAlarmNames = [`${stem}-fault`, `${stem}-missing`];
    const targetAlarms = targetAlarmNames.map(metricAlarm);
    const schedulerRole = new Role(this, 'RenewalRole', { assumedBy: new ServicePrincipal('lambda.amazonaws.com') });
    const relayRole = new Role(this, 'AlertRole', { assumedBy: new ServicePrincipal('lambda.amazonaws.com') });
    const keys = (match: string, values: string[]) => ({
      [match]: { 'dynamodb:LeadingKeys': values }, Null: { 'dynamodb:LeadingKeys': 'false' },
    });
    schedulerRole.addToPolicy(new PolicyStatement({
      actions: ['dynamodb:GetItem'], resources: [tableArn],
      conditions: keys('ForAllValues:StringLike', [
        ...policyKeys, 'DEMO_ADMISSION#LEASE#*', 'DEMO_ADMISSION#DAY#*', 'DEMO_ADMISSION#MINUTE#*',
      ]),
    }));
    schedulerRole.addToPolicy(new PolicyStatement({
      actions: ['dynamodb:UpdateItem'], resources: [tableArn],
      conditions: {
        ...keys('ForAllValues:StringEquals', policyKeys),
        StringEquals: { 'dynamodb:EnclosingOperation': 'TransactWriteItems' },
      },
    }));
    schedulerRole.addToPolicy(new PolicyStatement({
      actions: ['dynamodb:UpdateItem'], resources: [tableArn],
      conditions: keys('ForAllValues:StringEquals', ['DEMO_ADMISSION#AUTORENEW']),
    }));
    schedulerRole.addToPolicy(new PolicyStatement({
      actions: ['cloudwatch:DescribeAlarms', 'cloudwatch:DescribeAlarmHistory'], resources: existingAlarms,
    }));
    schedulerRole.addToPolicy(new PolicyStatement({
      actions: ['budgets:ViewBudget'], resources: [arn('budgets', 'budget', 'hireflux-production-monthly-cost', undefined, false)],
    }));
    schedulerRole.addToPolicy(new PolicyStatement({ actions: ['sns:GetTopicAttributes'], resources: [topic] }));
    relayRole.addToPolicy(new PolicyStatement({ actions: ['sns:Publish'], resources: [topic] }));

    const makeFunction = (logical: string, name: string, file: string, role: Role, environment: Record<string, string>) => {
      const logGroup = new LogGroup(this, `${logical}Logs`, {
        logGroupName: `/aws/lambda/${name}`, retention: RetentionDays.TWO_WEEKS,
      });
      role.addToPolicy(new PolicyStatement({
        actions: ['logs:CreateLogStream', 'logs:PutLogEvents'], resources: [logGroup.logGroupArn],
      }));
      return new Function(this, logical, {
        functionName: name, role, logGroup, runtime: Runtime.PYTHON_3_14,
        handler: 'index.handler', memorySize: 128, timeout: Duration.seconds(55),
        reservedConcurrentExecutions: 2, environment,
        code: Code.fromInline(readFileSync(resolve(__dirname, '../../../automation', file), 'utf8')),
      });
    };
    const renewal = makeFunction('Renewal', stem, 'demo_renewal.py', schedulerRole, {
      ACCOUNT: this.account, TABLE: table, ALERT_TOPIC: topic, RULE_ARN: ruleArn,
      HEALTH_URL: `https://${api}.execute-api.${this.region}.${this.urlSuffix}/health`,
    });
    const relay = makeFunction('Alert', `${stem}-alert`, 'demo_renewal_alert.py', relayRole, {
      TOPIC: topic, ALARM_ARNS: targetAlarms.join(','),
    });
    new CfnEventInvokeConfig(this, 'RenewalRetryPolicy', {
      functionName: renewal.functionName, qualifier: '$LATEST', maximumRetryAttempts: 0, maximumEventAgeInSeconds: 120,
    });
    renewal.addPermission('ScheduledRule', {
      principal: new ServicePrincipal('events.amazonaws.com'), sourceArn: ruleArn, sourceAccount: this.account,
    });
    new CfnRule(this, 'Schedule', {
      name: stem, description: 'Check finite HireFlux Demo authorization every 15 minutes',
      scheduleExpression: 'cron(14/15 * * * ? *)', state: 'ENABLED',
      targets: [{ id: 'Renewal', arn: renewal.functionArn, retryPolicy: { maximumRetryAttempts: 1, maximumEventAgeInSeconds: 120 } }],
    });
    for (const [index, name] of targetAlarmNames.entries()) {
      const missing = index === 1;
      // Use an explicit service principal so only these two CloudWatch alarms invoke the relay.
      relay.addPermission(`Alarm${index}`, {
        principal: new ServicePrincipal('lambda.alarms.cloudwatch.amazonaws.com'),
        sourceArn: metricAlarm(name), sourceAccount: this.account,
      });
      new CfnAlarm(this, `Alarm${index}`, {
        alarmName: name, alarmDescription: 'Investigate HireFlux production Demo renewal logs and owner control.',
        alarmActions: [relay.functionArn], comparisonOperator: missing ? 'LessThanThreshold' : 'GreaterThanOrEqualToThreshold',
        evaluationPeriods: missing ? 3 : 2, datapointsToAlarm: missing ? 3 : 1,
        dimensions: [{ name: 'FunctionName', value: renewal.functionName }], namespace: 'AWS/Lambda',
        metricName: missing ? 'Invocations' : 'Errors', period: 900, statistic: 'Sum',
        threshold: 1, treatMissingData: missing ? 'breaching' : 'notBreaching',
      });
    }
    Tags.of(this).add('Project', 'HireFlux');
    Tags.of(this).add('Environment', 'production');
    new CfnOutput(this, 'RenewalFunction', { value: renewal.functionName });
    new CfnOutput(this, 'ProductionTableName', { value: table });
    new CfnOutput(this, 'RenewalRoleArn', { value: schedulerRole.roleArn });
    new CfnOutput(this, 'AlertRoleArn', { value: relayRole.roleArn });
  }
}
