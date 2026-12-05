'use strict';
// CDB-GAUP-002 static audit only. No writes or activation authority.
const fs=require('node:fs');
const path=require('node:path');
// Pre-revenue nine-hour profile: UTC calendar schedule, not a rolling timer.
const POLICY={
  "ai-security-intel.yml": {
    "events": [
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "7 */9 * * *",
    "maxRuns": 3,
    "jobs": 1,
    "maxTimeout": 8
  },
  "alert-delivery.yml": {
    "events": [
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "27,57 * * * *",
    "maxRuns": 48,
    "jobs": 1,
    "maxTimeout": 15,
    "target": "27 */9 * * *",
    "hold": "Prove Cloudflare Cron and customer delivery",
    "targetMaxRuns": 3
  },
  "backup-customer-data.yml": {
    "events": [
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "14 3 * * *",
    "maxRuns": 1,
    "jobs": 1,
    "maxTimeout": 10
  },
  "blogger-integrity-ci.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 10
  },
  "blogger-legacy-quality.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 15
  },
  "blogger-oauth-readonly-certification.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 3
  },
  "blogger-provider-delivery-readonly.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 4
  },
  "blogger-syndication.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "17 * * * *",
    "maxRuns": 24,
    "jobs": 1,
    "maxTimeout": 20,
    "target": "17 */9 * * *",
    "hold": "Prove hourly publication replacement",
    "targetMaxRuns": 3
  },
  "cloudflare-production-deploy.yml": {
    "events": [
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 30
  },
  "continuous-assurance.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 15
  },
  "customer-release-certification.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 55
  },
  "cve-pages.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "19 */9 * * *",
    "maxRuns": 3,
    "jobs": 1,
    "maxTimeout": 10
  },
  "detection-engine-node-ci.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 10
  },
  "freshness-check.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "13,43 * * * *",
    "maxRuns": 48,
    "jobs": 2,
    "maxTimeout": 35,
    "target": "13 */9 * * *",
    "hold": "Prove independent 90/180-minute and 75-minute monitors",
    "targetMaxRuns": 3
  },
  "generate-rss.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 5
  },
  "intelligence-engine-ci.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 10
  },
  "intelligence-hub.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "47 */9 * * *",
    "maxRuns": 3,
    "jobs": 1,
    "maxTimeout": 10
  },
  "pipeline-health-certification.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "49 2,11,20 * * *",
    "maxRuns": 3,
    "jobs": 1,
    "maxTimeout": 15
  },
  "pricing-integrity.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 5
  },
  "production-drift-preflight.yml": {
    "events": [
      "pull_request"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 10
  },
  "production-drift-reconcile.yml": {
    "events": [
      "schedule",
      "workflow_dispatch",
      "workflow_run"
    ],
    "cron": "41 4 * * *",
    "maxRuns": 1,
    "jobs": 1,
    "maxTimeout": 10,
    "target": "41 */9 * * *",
    "hold": "Preserve failed/cancelled producer drift assessment before batching",
    "targetMaxRuns": 3
  },
  "report-renderer-ci.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 10
  },
  "security-audit.yml": {
    "events": [
      "pull_request",
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "39 6 * * 1",
    "maxRuns": 1,
    "jobs": 1,
    "maxTimeout": 8
  },
  "sentinel-apex.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "3,33 * * * *",
    "maxRuns": 48,
    "jobs": 1,
    "maxTimeout": 7,
    "target": "3 */9 * * *",
    "hold": "Prove replacement ingestion within 90/180-minute gates",
    "targetMaxRuns": 3
  },
  "sentinel-branding-check.yml": {
    "events": [
      "pull_request",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 5
  },
  "smoke-test.yml": {
    "events": [
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 8
  },
  "soc-historical-backup-offline-proof.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 5
  },
  "soc-owner-release-evidence.yml": {
    "events": [
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 1,
    "maxTimeout": 6
  },
  "soc-runtime-feed-publisher.yml": {
    "events": [
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "21,51 * * * *",
    "maxRuns": 48,
    "jobs": 1,
    "maxTimeout": 10,
    "target": "21 */9 * * *",
    "hold": "Prove R2 freshness margin and replacement for suppressed bot push events",
    "targetMaxRuns": 3
  },
  "test.yml": {
    "events": [
      "pull_request",
      "push",
      "workflow_dispatch"
    ],
    "cron": null,
    "maxRuns": 0,
    "jobs": 7,
    "maxTimeout": 205
  },
  "workflow-security-gate.yml": {
    "events": [
      "pull_request",
      "push",
      "schedule",
      "workflow_dispatch"
    ],
    "cron": "23 5 * * *",
    "maxRuns": 1,
    "jobs": 2,
    "maxTimeout": 17
  }
};
function validate(inventory,policy){
 const errors=[],expected=Object.keys(policy).sort(),actual=Object.keys(inventory).sort();
 if(JSON.stringify(expected)!==JSON.stringify(actual))errors.push("Unreviewed workflow inventory");
 for(const name of expected){
  const p=policy[name],w=inventory[name],on=w?.on??w?.[true];
  if(!on||typeof on!=="object"||Array.isArray(on)){errors.push(name+": missing explicit events");continue;}
  if(JSON.stringify(Object.keys(on).sort())!==JSON.stringify(p.events))errors.push(name+": unreviewed events");
  const s=on.schedule;
  if(p.cron===null?s!==undefined:!Array.isArray(s)||s.length!==1||Object.keys(s[0]||{}).length!==1||s[0]?.cron!==p.cron)errors.push(name+": unreviewed cron");
  const jobs=Object.values(w.jobs||{});let timeout=0;
  if(jobs.length!==p.jobs)errors.push(name+": unreviewed job count");
  for(const j of jobs){
   if(j["runs-on"]!=="ubuntu-latest")errors.push(name+": unreviewed runner");
   if(!Number.isInteger(j["timeout-minutes"])||j["timeout-minutes"]<=0)errors.push(name+": unbounded job timeout");else timeout+=j["timeout-minutes"];
   if(j.strategy?.matrix||j.uses)errors.push(name+": unreviewed matrix/reusable workflow");
  }
  if(timeout>p.maxTimeout)errors.push(name+": job timeout sum exceeds ceiling");
 }
 const entries=Object.entries(policy);
 return {errors,workflowCount:actual.length,profile:'PRE_REVENUE_NINE_HOUR_UTC',scheduledPeakDay:entries.reduce((n,[,p])=>n+p.maxRuns,0),conditionalTargetPeakDay:entries.reduce((n,[,p])=>n+(p.target?p.targetMaxRuns:p.maxRuns),0),holds:entries.filter(([,p])=>p.hold).map(([name,p])=>({name,target:p.target,targetMaxRuns:p.targetMaxRuns,reason:p.hold})),activation:"HOLD",note:"Static configuration audit, not account budget or runtime hard cap or continuity certification"};
}
function readInventory(root=path.resolve(__dirname,'..')){const yaml=require('js-yaml');const dir=path.join(root,'.github','workflows');return Object.fromEntries(fs.readdirSync(dir).filter(n=>/\.ya?ml$/.test(n)).sort().map(n=>[n,yaml.load(fs.readFileSync(path.join(dir,n),'utf8'))]));}
module.exports={POLICY,validate,readInventory};
if(require.main===module){try{const report=validate(readInventory(),POLICY);console.log(JSON.stringify(report,null,2));if(report.errors.length)process.exitCode=1;else if(process.argv.includes('--admission'))process.exitCode=2;}catch(e){console.error('ACTIONS_POLICY_HOLD: '+e.message);process.exitCode=1;}}
