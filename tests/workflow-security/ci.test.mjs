import test from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import{parseYaml}from'../../tools/workflow-rules/load.mjs';
test('separate real scanner CI is read-only, pinned, periodic and never uploads raw findings',()=>{const text=readFileSync(new URL('../../.github/workflows/security-validation.yml',import.meta.url),'utf8'),w=parseYaml(text);assert.deepEqual(w.permissions,{contents:'read'});assert.ok(w.on.pull_request&&w.on.push&&w.on.workflow_dispatch===null&&w.on.schedule);assert.ok(!text.includes('pull_request_target'));assert.ok(!/secrets\.|upload-artifact|security-events:|continue-on-error/.test(text));const j=w.jobs.security;assert.equal(j['runs-on'],'ubuntu-24.04');assert.equal(j['timeout-minutes'],30);for(const s of j.steps.filter(s=>s.uses))assert.match(s.uses,/@[0-9a-f]{40}$/);assert.equal(j.steps[0].with['persist-credentials'],false);assert.ok(j.steps.findIndex(s=>s.run?.includes('admission.mjs'))<j.steps.findIndex(s=>s.run?.includes('acquire.py')));assert.ok(j.steps.some(s=>s.run?.includes('acquire.py')));assert.ok(j.steps.some(s=>s.run?.includes('live.mjs')));assert.ok(j.steps.some(s=>s.if==='always()'&&s.run?.includes('cleanup.mjs')));assert.ok(j.steps.some(s=>s.if==='always()'&&s.run?.includes('summary.mjs')));});
test('offline regression adds the ninth package without running live scanners',()=>{const w=parseYaml(readFileSync(new URL('../../.github/workflows/workflow-validation.yml',import.meta.url),'utf8')),commands=w.jobs.validate.steps.map(s=>s.run??'').join('\n');assert.ok(commands.includes('npm ci --prefix tools/workflow-security --ignore-scripts --no-audit --no-fund'));assert.ok(commands.includes('npm test --prefix tools/workflow-security'));assert.ok(!/live\.mjs|acquire\.py|docker pull/.test(commands));});
test('preparation timing is enabled only for acquisition and does not change scanner execution',()=>{const text=readFileSync(new URL('../../.github/workflows/security-validation.yml',import.meta.url),'utf8'),w=parseYaml(text),j=w.jobs.security,steps=j.steps,acquire=steps.find(s=>s.run?.includes('acquire.py'));assert.equal(acquire.env.WORKFLOW_SECURITY_TIMING,'1');assert.equal(acquire['timeout-minutes'],10);assert.equal((text.match(/WORKFLOW_SECURITY_TIMING/g)||[]).length,1);assert.equal((acquire.run.match(/acquire\.py/g)||[]).length,1);assert.match(acquire.run,/python3 tools\/workflow-security\/acquire.py "\$RUNNER_TEMP\/security-tools" npm\n\s*docker pull --platform=linux\/amd64 semgrep\/semgrep@sha256:[a-f0-9]{64}/);assert.equal(steps.filter(s=>s.run?.includes('live.mjs')).length,1);assert.equal(steps.filter(s=>s.run?.includes('tools/workflow-security/cli.mjs')).length,1);assert.ok(!/actions\/cache|restore-keys|continue-on-error/.test(text));});

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

test('summary shows custom IDs and rejects Markdown injection', () => {
  const dir = mkdtempSync(join(tmpdir(), 'security-summary-'));
  try {
    const file = join(dir, 'report.json');
    const render = check_id => {
      writeFileSync(file, JSON.stringify({status: 'pass', checks: [{check_id, status: 'passed', finding_count: 0}]}));
      return execFileSync(process.execPath, [
        fileURLToPath(new URL('../../tools/workflow-security/summary.mjs', import.meta.url)), file
      ], {encoding: 'utf8'});
    };
    assert.match(render('secrets-app'), /\| secrets-app \| passed \| 0 \|/);
    assert.doesNotMatch(render('secrets|CANARY'), /CANARY|Status: pass/);
  } finally {
    rmSync(dir, {recursive: true});
  }
});
