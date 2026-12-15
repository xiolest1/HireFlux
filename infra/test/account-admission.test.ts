import assert from "node:assert/strict";
import { test } from "node:test";
import { App } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { AccountAdmissionStack } from "../lib/operations/account-admission-stack";

for (const stage of ["staging", "production"] as const) {
  test(`${stage} registration stack scopes invocation and data access`, () => {
    const template = Template.fromStack(new AccountAdmissionStack(new App(), "AccountAdmission", stage));
    template.resourceCountIs("AWS::Cognito::UserPool", 0);
    template.resourceCountIs("AWS::DynamoDB::Table", 0);
    template.resourceCountIs("AWS::Amplify::App", 0);
    template.resourceCountIs("AWS::Lambda::Function", 1);
    template.resourceCountIs("AWS::Events::Rule", stage === "production" ? 1 : 0);
    template.hasResourceProperties("AWS::Lambda::Function", {
      LoggingConfig: Match.objectLike({ LogFormat: "JSON", ApplicationLogLevel: "FATAL" }),
    });
    template.hasResourceProperties("AWS::Lambda::Permission", {
      Principal: "cognito-idp.amazonaws.com", Action: "lambda:InvokeFunction", SourceArn: Match.anyValue(),
    });
    const statements = Object.values(template.findResources("AWS::IAM::Policy"))
      .flatMap(resource => resource.Properties.PolicyDocument.Statement);
    const writes = statements.filter(policy => policy.Action === "dynamodb:UpdateItem");
    assert.equal(writes.length, 1);
    assert.deepEqual(writes[0].Condition["ForAllValues:StringLike"]["dynamodb:LeadingKeys"], ["PERSONAL_ADMISSION#*"]);
    assert.equal(writes[0].Condition.StringEquals["dynamodb:EnclosingOperation"], "TransactWriteItems");
    assert(statements.every(statement => statement.Resource !== "*"));
  });
}
