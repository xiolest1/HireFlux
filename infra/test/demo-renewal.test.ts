import assert from 'node:assert/strict';
import { test } from 'node:test';
import { App } from 'aws-cdk-lib';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { DemoRenewalStack } from '../lib/operations/demo-renewal-stack';

test('renewal synthesizes independently of the live application and limits write keys', () => {
  const app = new App();
  const template = Template.fromStack(new DemoRenewalStack(app, 'Renewal'));
  for (const type of ['AWS::DynamoDB::Table', 'AWS::Cognito::UserPool', 'AWS::Amplify::App',
    'AWS::CloudWatch::Dashboard', 'AWS::Budgets::Budget', 'AWS::SNS::Topic']) {
    template.resourceCountIs(type, 0);
  }
  template.resourceCountIs('AWS::Lambda::Function', 2);
  template.resourceCountIs('AWS::CloudWatch::Alarm', 2);
  template.resourceCountIs('AWS::Lambda::Permission', 3);
  template.hasResourceProperties('AWS::Events::Rule', {
    ScheduleExpression: 'cron(14/15 * * * ? *)',
    Targets: Match.arrayWith([Match.objectLike({ RetryPolicy: { MaximumEventAgeInSeconds: 120, MaximumRetryAttempts: 1 } })]),
  });
  template.hasResourceProperties('AWS::CloudWatch::Alarm', {
    MetricName: 'Invocations', TreatMissingData: 'breaching', EvaluationPeriods: 3,
  });
  const policies = Object.values(template.findResources('AWS::IAM::Policy'));
  const statements = policies.flatMap(resource => resource.Properties.PolicyDocument.Statement);
  const writes = statements.filter(statement => statement.Action === 'dynamodb:UpdateItem');
  assert.equal(writes.length, 2);
  assert.deepEqual(writes.map(statement => statement.Condition['ForAllValues:StringEquals']['dynamodb:LeadingKeys']), [
    ['DEMO_ADMISSION#CONTROL', 'DEMO_ADMISSION#AUTORENEW'],
    ['DEMO_ADMISSION#AUTORENEW'],
  ]);
  assert.equal(writes[0].Condition.StringEquals['dynamodb:EnclosingOperation'], 'TransactWriteItems');
  for (const statement of statements) {
    assert.notEqual(statement.Resource, '*');
    const action: string[] = [statement.Action].flat();
    assert(action.every(name => [
      'dynamodb:GetItem', 'dynamodb:UpdateItem', 'cloudwatch:DescribeAlarms', 'cloudwatch:DescribeAlarmHistory',
      'budgets:ViewBudget', 'sns:GetTopicAttributes', 'sns:Publish', 'logs:CreateLogStream', 'logs:PutLogEvents',
    ].includes(name)));
  }
});
