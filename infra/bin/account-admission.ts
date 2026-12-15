#!/usr/bin/env node
import { App } from "aws-cdk-lib";
import { AccountAdmissionStack } from "../lib/operations/account-admission-stack";

const stage = process.env.HIREFLUX_ACCOUNT_ADMISSION_STAGE;
if (stage !== "staging" && stage !== "production") throw new Error("Select one HireFlux account-admission environment.");
const app = new App({ analyticsReporting: false, outdir: process.env.CDK_OUTDIR ?? `cdk.out/account-admission-${stage}` });
new AccountAdmissionStack(app, "HireFluxAccountAdmission", stage, {
  stackName: `hireflux-${stage}-account-admission`,
  terminationProtection: true,
});
app.synth();
