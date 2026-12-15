import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ArnFormat, CfnOutput, CfnParameter, Duration, Stack, Tags, type StackProps } from "aws-cdk-lib";
import { CfnAlarm } from "aws-cdk-lib/aws-cloudwatch";
import { CfnRule } from "aws-cdk-lib/aws-events";
import { PolicyStatement, Role, ServicePrincipal } from "aws-cdk-lib/aws-iam";
import { ApplicationLogLevel, Code, Function, LoggingFormat, Runtime, SystemLogLevel } from "aws-cdk-lib/aws-lambda";
import { LogGroup, RetentionDays } from "aws-cdk-lib/aws-logs";
import { Construct } from "constructs";

type Stage = "staging" | "production";

export class AccountAdmissionStack extends Stack {
  constructor(scope: Construct, id: string, stage: Stage, props?: StackProps) {
    super(scope, id, props);
    const pool = new CfnParameter(this, "BoundPoolId", {
      type: "String", allowedPattern: "us-east-1_[0-9A-Za-z]{5,}",
    }).valueAsString;
    const client = new CfnParameter(this, "BoundClientId", {
      type: "String", allowedPattern: "[a-z0-9]{10,64}",
    }).valueAsString;
    const table = new CfnParameter(this, "BoundTableName", {
      type: "String", allowedPattern: `hireflux-${stage}-WorkspaceTable[A-Za-z0-9-]+`,
    }).valueAsString;
    const fixture = stage === "staging" ? new CfnParameter(this, "ReservedFixtureDigest", {
      type: "String", noEcho: true, allowedPattern: "[a-f0-9]{64}",
    }).valueAsString : undefined;
    const resource = `hireflux-${stage}-account-admission`;
    const arn = (service: string, type: string, name: string) =>
      this.formatArn({ service, resource: type, resourceName: name, arnFormat: ArnFormat.SLASH_RESOURCE_NAME });
    const tableArn = arn("dynamodb", "table", table);
    const poolArn = arn("cognito-idp", "userpool", pool);
    const role = new Role(this, "AdmissionRole", { assumedBy: new ServicePrincipal("lambda.amazonaws.com") });
    const logs = new LogGroup(this, "ProviderTriggerLogs", {
      logGroupName: `/aws/lambda/${resource}`, retention: RetentionDays.TWO_WEEKS,
    });
    role.addToPolicy(new PolicyStatement({
      actions: ["dynamodb:UpdateItem"],
      resources: [tableArn],
      conditions: {
        "ForAllValues:StringLike": { "dynamodb:LeadingKeys": ["PERSONAL_ADMISSION#*"] },
        StringEquals: { "dynamodb:EnclosingOperation": "TransactWriteItems" },
        Null: { "dynamodb:LeadingKeys": "false" },
      },
    }));
    role.addToPolicy(new PolicyStatement({
      actions: ["logs:CreateLogStream", "logs:PutLogEvents"], resources: [logs.logGroupArn],
    }));
    const trigger = new Function(this, "ProviderTrigger", {
      functionName: resource, role, logGroup: logs, runtime: Runtime.PYTHON_3_14,
      handler: "index.handler", memorySize: 128, timeout: Duration.seconds(4),
      reservedConcurrentExecutions: stage === "production" ? 4 : 2,
      code: Code.fromInline(readFileSync(resolve(__dirname, "../../../automation/account_admission.py"), "utf8")),
      environment: {
        TABLE: table, POOL_ID: pool, CLIENT_ID: client, STAGE: stage,
        ...(fixture === undefined ? {} : { STAGING_FIXTURE: fixture }),
      },
      loggingFormat: LoggingFormat.JSON, applicationLogLevelV2: ApplicationLogLevel.FATAL,
      systemLogLevelV2: SystemLogLevel.WARN,
    });
    trigger.addPermission("OnlyBoundPool", {
      principal: new ServicePrincipal("cognito-idp.amazonaws.com"),
      sourceArn: poolArn, sourceAccount: this.account,
    });
    if (stage === "production") {
      const alarmName = `${resource}-pressure`;
      const ruleName = `${resource}-notify`;
      const topic = this.formatArn({ service: "sns", resource: "hireflux-production-operational-alerts" });
      const ruleArn = arn("events", "rule", ruleName);
      const publish = new Role(this, "AlertPublishRole", {
        assumedBy: new ServicePrincipal("events.amazonaws.com", {
          conditions: { StringEquals: { "aws:SourceAccount": this.account }, ArnEquals: { "aws:SourceArn": ruleArn } },
        }),
      });
      publish.addToPolicy(new PolicyStatement({ actions: ["sns:Publish"], resources: [topic] }));
      new CfnAlarm(this, "AdmissionPressure", {
        alarmName, alarmDescription: "Review repeated rejects or provider failures in HireFlux Personal Account registration and email.",
        comparisonOperator: "GreaterThanOrEqualToThreshold", evaluationPeriods: 2, datapointsToAlarm: 2,
        metrics: [{
          id: "pressure", expression: "SUM([errors,throttles])", returnData: true,
        }, ...["Errors", "Throttles"].map(metricName => ({
          id: metricName.toLowerCase(), returnData: false,
          metricStat: {
            metric: { namespace: "AWS/Lambda", metricName, dimensions: [{ name: "FunctionName", value: trigger.functionName }] },
            period: 300, stat: "Sum",
          },
        }))],
        threshold: 5, treatMissingData: "notBreaching",
      });
      new CfnRule(this, "AdmissionPressureNotification", {
        name: ruleName,
        eventPattern: {
          source: ["aws.cloudwatch"], "detail-type": ["CloudWatch Alarm State Change"],
          detail: { alarmName: [alarmName], state: { value: ["ALARM"] } },
        },
        targets: [{ arn: topic, id: "OperationalInbox", roleArn: publish.roleArn, input: JSON.stringify({
          message: "HireFlux Personal Account provider checks are rejecting requests. Review admission pressure, Cognito email headroom and recovery. Close new registration if the concern is material.",
        }) }],
      });
    }
    Tags.of(this).add("Project", "HireFlux");
    Tags.of(this).add("Environment", stage);
    new CfnOutput(this, "ProviderTriggerArn", { value: trigger.functionArn });
    new CfnOutput(this, "ProviderTriggerRoleArn", { value: role.roleArn });
  }
}
