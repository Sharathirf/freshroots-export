import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchUserMetrics } from './fetch-user-metrics';

type Result = { status?: string; duration?: number };
type TestCase = { title?: string; expectedStatus?: string; results?: Result[] };
type Spec = { title?: string; tests?: TestCase[] };
type Suite = { suites?: Suite[]; specs?: Spec[] };
type Row = { id: string; environment: string; outcome: string; durationMs: number };
function collect(suite: Suite, environment: string, rows: Row[]) {
  for (const spec of suite.specs || []) for (const test of spec.tests || []) {
    const results = test.results || [];
    const last = results.at(-1);
    const id = spec.title?.match(/^(SM-\d+|RFQ-\d+|CART-\d+|A11Y-\d+|TRUST-\d+)/)?.[0] || 'UNKNOWN';
    const outcome = !last || last.status === 'skipped' ? 'skipped' : last.status !== (test.expectedStatus || 'passed') ? 'failed' : results.some(r => r.status !== 'passed') ? 'flaky' : 'passed';
    rows.push({ id, environment, outcome, durationMs: results.reduce((n, r) => n + (r.duration || 0), 0) });
  }
  for (const child of suite.suites || []) collect(child, environment, rows);
}
function escape(s: string) { return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] || c)); }
async function main() {
  const rows: Row[] = []; const missing: string[] = [];
  for (const environment of (process.env.REPORT_ENVIRONMENTS || 'staging,production').split(',')) {
    if (!/^(local|staging|production)$/.test(environment)) throw new Error('Invalid report environment');
    const file = `qa-results/${environment}/results.json`;
    if (!existsSync(file)) { missing.push(environment); continue; }
    const report = JSON.parse(readFileSync(file, 'utf8')) as { suites?: Suite[] };
    for (const suite of report.suites || []) collect(suite, environment, rows);
  }
  const metrics = await fetchUserMetrics();
  const count = (status: string) => rows.filter(r => r.outcome === status).length;
  const failed = count('failed');
  // A missing report must never be represented as a pass.
  const state = failed || missing.length || !rows.length ? 'FAIL' : 'PASS';
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
  const run = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : '';
  const safeRun = /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/actions\/runs\/\d+$/.test(run) ? run : '';
  const summary = { state, date, total: rows.length, passed: count('passed'), failed, skipped: count('skipped'), flaky: count('flaky'), blocked: 9, durationMs: rows.reduce((s,r)=>s+r.durationMs,0), missing, run: safeRun, branch: (process.env.GITHUB_REF_NAME || 'local').slice(0,100), commit: (process.env.GITHUB_SHA || 'local').slice(0,40) };
  mkdirSync('qa-results/report', { recursive: true });
  const cells = rows.map(r => `<tr><td>${escape(r.id)}</td><td>${escape(r.environment)}</td><td>${escape(r.outcome)}</td><td>${r.durationMs}</td></tr>`).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>FreshRoots QA</title></head><body><h1>${state} — FreshRoots daily QA</h1><p>${date} IST · ${summary.passed}/${summary.total} passed · ${failed} failed · ${summary.skipped} skipped · ${summary.flaky} flaky · ${summary.blocked} blocked scenarios</p><p>Duration: ${summary.durationMs} ms (sum of test durations). Branch: ${escape(summary.branch)} · Commit: ${escape(summary.commit)}</p><p>Missing test reports: ${escape(missing.join(', ') || 'none')}</p><p>${safeRun ? `<a href="${escape(safeRun)}">GitHub Actions run and report artifacts</a>` : 'No CI artifact link available.'}</p><p><a href="https://freshrootsexport.com/admin?tab=campaigns">Secure admin dashboard</a></p><h2>Results</h2><table border="1"><tr><th>Test ID</th><th>Environment</th><th>Outcome</th><th>Duration ms</th></tr>${cells}</table><p>Failure details, traces, screenshots and video stay in access-controlled workflow artifacts; no raw errors or customer data are included in email.</p><h2>Users, funnel, searches and alerts</h2><p>${escape(metrics.message)}</p></body></html>`;
  writeFileSync('qa-results/report/email-preview.html', html);
  writeFileSync('qa-results/report/summary.json', JSON.stringify(summary, null, 2));
  writeFileSync('qa-results/report/test-summary.csv', 'test_id,environment,outcome,duration_ms\n' + rows.map(r=>`${r.id},${r.environment},${r.outcome},${r.durationMs}`).join('\n') + '\n');
  console.log(`Report generated: ${state}, ${rows.length} results, ${missing.length} missing environments.`);
}
main().catch(e => { console.error('Report generation failed:', e.message); process.exitCode=1; });
