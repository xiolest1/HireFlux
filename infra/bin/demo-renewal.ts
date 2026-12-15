#!/usr/bin/env node
import { App } from 'aws-cdk-lib';
import { DemoRenewalStack } from '../lib/operations/demo-renewal-stack';

const app = new App({ analyticsReporting: false, outdir: process.env.CDK_OUTDIR ?? 'cdk.out/demo-renewal' });
new DemoRenewalStack(app, 'HireFluxDemoRenewal', { stackName: 'hireflux-production-demo-renewal', terminationProtection: true });
app.synth();
