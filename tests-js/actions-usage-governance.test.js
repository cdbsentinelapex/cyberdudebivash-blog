'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {POLICY,validate,readInventory}=require('../scripts/actions-usage-governance.cjs');
function fixture(policy){return Object.fromEntries(Object.entries(policy).map(([name,p])=>[name,{on:Object.fromEntries(p.events.map(e=>[e,e==="schedule"?[{cron:p.cron}]:null])),jobs:Object.fromEntries(Array.from({length:p.jobs},(_,i)=>["job"+i,{"runs-on":"ubuntu-latest","timeout-minutes":1}]))}]));}
test('all actual workflow definitions match policy',()=>{const r=validate(readInventory(),POLICY);assert.deepEqual(r.errors,[]);assert.equal(r.workflowCount,31);assert.equal(r.scheduledPeakDay,232);assert.equal(r.conditionalTargetPeakDay,33);assert.equal(r.holds.length,6);assert.equal(r.activation,'HOLD');});
test('synthetic baseline passes without approval',()=>{const r=validate(fixture(POLICY),POLICY);assert.deepEqual(r.errors,[]);assert.equal(r.activation,'HOLD');});
test("reject faster cron",()=>{const f=fixture(POLICY);(f=>f["ai-security-intel.yml"].on.schedule[0].cron="*/5 * * * *")(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject new event",()=>{const f=fixture(POLICY);(f=>f["alert-delivery.yml"].on.push={})(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject timeout growth",()=>{const f=fixture(POLICY);(f=>f["test.yml"].jobs.job0["timeout-minutes"]=999)(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject matrix growth",()=>{const f=fixture(POLICY);(f=>f["test.yml"].jobs.job0.strategy={matrix:{node:[22,24]}})(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject missing workflow",()=>{const f=fixture(POLICY);(f=>delete f["security-audit.yml"])(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject new workflow",()=>{const f=fixture(POLICY);(f=>f["unexpected.yml"]={})(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject runner change",()=>{const f=fixture(POLICY);(f=>f["sentinel-apex.yml"].jobs.job0["runs-on"]="ubuntu-24.04")(f);assert.ok(validate(f,POLICY).errors.length);});
test("reject extra cron",()=>{const f=fixture(POLICY);(f=>f["ai-security-intel.yml"].on.schedule.push({cron:"0 * * * *"}))(f);assert.ok(validate(f,POLICY).errors.length);});

test('nine-hour calendar profile has three UTC triggers, protected schedules remain held',()=>{const r=validate(fixture(POLICY),POLICY);assert.equal(r.profile,'PRE_REVENUE_NINE_HOUR_UTC');for(const n of ['ai-security-intel.yml','cve-pages.yml','intelligence-hub.yml','pipeline-health-certification.yml'])assert.equal(POLICY[n].maxRuns,3);for(const n of ['sentinel-apex.yml','freshness-check.yml','soc-runtime-feed-publisher.yml','alert-delivery.yml'])assert.equal(POLICY[n].maxRuns,48);assert.equal(POLICY['blogger-syndication.yml'].maxRuns,24);assert.equal(POLICY['backup-customer-data.yml'].maxRuns,1);assert.equal(POLICY['security-audit.yml'].cron,'39 6 * * 1');assert.equal(POLICY['production-drift-reconcile.yml'].cron,'41 4 * * *');assert.equal(r.holds.length,6);assert(r.holds.every(h=>h.targetMaxRuns===3));assert.equal(r.activation,'HOLD');});
