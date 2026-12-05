# P0 Actions usage governance — Blog/SOC
Repository cdbsentinelapex/cyberdudebivash-blog, ID 1216849478. Baseline c40f36e1676bbd2a1c9c1a8940aca0a3daa48dad. Candidate only, no workflow enablement, paid usage, dispatch, production publication or deployment authority.

## Configuration
31 workflows. Owner-selected pre-revenue nine-hour UTC calendar profile: AI intelligence, CVE pages, Intelligence Hub and pipeline-health certification each move from four to three scheduled executions/day. Original peak configured cron day 244; prior six-hour profile 236; candidate 232; conditional target 33 (weekly audit included on its scheduled day). `*/9` triggers at hours 0,9,18 UTC with 9/9/6-hour gaps; health certification is offset to 2,11,20 UTC. This is not a true rolling nine-hour timer. The conditional target is not an approved repo allocation or a live cap. These exclude event, manual and retry traffic. The 60/day target is ecosystem-wide, NOT a repo allocation. Six unresolved conditional changes: Sentinel ingestion, Blogger, freshness, alert delivery, R2 publication and drift reconciliation. Their proposed cron and blockers are in the policy report. Never weaken the 90/180-minute runtime thresholds, hourly Blogger SLO, 75-minute recovery window, six-hour R2 serving age, immediate failed/cancelled producer drift checks, payment or security CI. GitHub token commits may suppress push-triggered publication.

The existing workflow-security-gate invokes this policy in its existing offline customer-asset job after locked npm dependencies. No new workflow or recurring job. It verifies exact event sets and schedules, job counts, runner types and cumulative timeout ceilings, not runtime spend, path filters, all job steps or a global execution cap.

## Offline test
In a clean detached worktree of the exact candidate with locked dependencies already installed:
```powershell
node --test tests-js/actions-usage-governance.test.js tests-js/soc-release-freeze-inventory.test.js
node scripts/actions-usage-governance.cjs
node scripts/actions-usage-governance.cjs --admission
```
Last command intentionally exits 2 on clean audit (HOLD); mismatch exits 1. Run existing security, full regression and build tests before merging. Synthetic tests do not certify live workflows.

## Activation gate
1. Verify actual GitHub account eligibility, billing/usage and storage, zero unapproved spend and assigned account-wide budget; confirm repository permissions and states. Use a stop-usage budget where supported. Never bypass account restrictions.
2. Prove replacements on isolated local worker: exact reviewed source, exclusive writer fencing, secret scope, no paid provider, provenance, real publication receipts, bounded retries, independent alarms and rollback. Require two successful scheduled cycles and live source/edge parity. Alert delivery requires proven Cloudflare Cron, D1 capacity and real delivery. R2 requires scoped authorization and freshness margin.
3. Only after the above, implement conditional nine-hour backstops and reconcile drift batching with immediate failure detection. Never run competing writers without fencing. Preserve security and payment checks.
4. Authenticated owner read-only checks:
```powershell
$R = 'cdbsentinelapex/cyberdudebivash-blog'
gh api "repos/$R/actions/permissions"
gh workflow list --all --limit 100 -R $R
gh run list --limit 20 -R $R
```
Legacy runbooks still name the old organization; do not execute legacy write commands without migration review.
5. Merge only exact tested candidate after admission, enable only budgeted allowlist with one read-only canary first, monitor actual job duration and run/storage usage. Stop on unapproved runs, stale feeds, failed credential checks or budget breach. Revert candidate via reviewed rollback and restore previously certified execution lane, not uncontrolled scheduling.
6. Production hardening requires separate exact deployed SHA, SOC/blog route and API parity, pricing and checkout read-only verification, source freshness, provider receipts, release authority and rollback. No customer GO or deploy is authorized by this policy.

## Pre-revenue profile review
Keep this profile until the owner approves a revenue/capacity-backed revision; no automatic transition on a sale. Preserve immediate event-based checks, manual release gates, daily backups and weekly audits. Nine-hour GitHub fallback alone cannot satisfy the 180-minute customer freshness requirement or the six-hour R2 expiry: independent certified execution remains mandatory. The 232/33 estimates exclude push, PR, workflow_run, retry and manual executions. The drift target assumes a separately certified immediate detector and removal of redundant event amplification; the current daily/event trigger is unchanged.
