import test from'node:test';import assert from'node:assert/strict';import{fixture}from'./fixture.mjs';import{planSecurityChecks}from'../../tools/workflow-security/plan.mjs';
test('bounded large declared inventory is deterministic without mutable clocks',()=>{const s=fixture();s.context.targets=Array.from({length:5000},(_,i)=>({path:'src/file-'+i+'.js',digest:'a'.repeat(64),format:'javascript'}));const start=performance.now(),r=planSecurityChecks(s);assert.equal(r.status,'pass',JSON.stringify(r.diagnostics));assert.ok(Buffer.byteLength(JSON.stringify(r))<=1024*1024);assert.deepEqual(r,planSecurityChecks(s));assert.ok(performance.now()-start<10000);});
test('excess size and depth cannot cause a successful plan or stack overflow',()=>{let nested={};for(let i=0;i<40;i++)nested={nested};for(const s of [nested,{raw:'x'.repeat(5*1024*1024+1)}])assert.equal(planSecurityChecks(s).status,'blocked');});

import { scannerFixture, rawFor, receipt } from './fixture.mjs';
import { normalizeScanResult } from '../../tools/workflow-security/normalize.mjs';
import { validateSecurityArtifact } from '../../tools/workflow-security/schema.mjs';
import { checkSecurityEvidence } from '../../tools/workflow-security/check.mjs';
import { scannerArgv } from '../../tools/workflow-security/commands.mjs';

function scan(toolId, size, change = () => {}, detected = false) {
  const s = scannerFixture(toolId);
  const original = s.context.targets[0];
  s.context.targets = Array.from({ length: size }, (_, i) =>
    i ? { ...original, path: 'src/file-' + i + '.js' } : original);
  const plan = planSecurityChecks(s);
  assert.equal(plan.status, 'pass');
  const raw = rawFor(toolId, detected);
  if (toolId === 'semgrep') raw.paths.scanned = plan.checks[0].targets.map(p => '/src/' + p);
  change(raw);
  const result = normalizeScanResult({
    toolId, rawResult: JSON.stringify(raw),
    receipt: { ...receipt(s, toolId, detected), target_count: size },
    context: { ...s.context, plan, check_id: 'secrets' }
  });
  return { s, plan, result };
}

for (const [tool, sizes] of [['gitleaks', [1000, 1001, 1038]], ['semgrep', [246, 247, 260]]]) {
  for (const size of sizes) test(tool + ' complete evidence for ' + size + ' targets', () => {
    const { s, plan, result } = scan(tool, size);
    assert.equal(validateSecurityArtifact('result', result).valid, true);
    assert.deepEqual(result.verification.scope, plan.checks[0].targets);
    assert.deepEqual(result.verification.argv_redacted, scannerArgv(tool, plan.checks[0].targets));
    const report = checkSecurityEvidence({ ...s, plan, results: [result] });
    assert.equal(report.status, 'pass', JSON.stringify(report.diagnostics));
  });
}

test('Semgrep rejects incomplete or substituted scans even with a full receipt', () => {
  for (const change of [p => p.pop(), p => p[0] = p[1], p => p[0] = 'src/unexpected.js']) {
    const { result } = scan('semgrep', 260, raw => change(raw.paths.scanned));
    assert.equal(result.status, 'error');
  }
});

test('a high finding at the last target still blocks the large scan', () => {
  const { s, plan, result } = scan('semgrep', 260, raw => {
    raw.results[0].path = raw.paths.scanned.at(-1);
  }, true);
  assert.equal(result.findings[0].path, 'src/file-259.js');
  assert.equal(checkSecurityEvidence({ ...s, plan, results: [result] }).status, 'blocked');
});

test('verification covers the catalog ceiling and rejects overflow and unsafe paths', () => {
  const { s, result } = scan('semgrep', 1);
  const paths = Array.from({length: s.catalog.max_source_files}, (_, i) => 'src/file-' + i + '.js');
  const v = result.verification;
  v.scope = paths;
  v.argv_redacted = scannerArgv('semgrep', paths);
  assert.equal(validateSecurityArtifact('result', result).valid, true);
  v.argv_redacted.push('extra');
  assert.equal(validateSecurityArtifact('result', result).valid, false);
  v.argv_redacted.pop();
  paths.push('src/extra.js');
  assert.equal(validateSecurityArtifact('result', result).valid, false);
  for (const path of ['/src/a', 'src/../a', 'src/./b', 'src//a', 'src/a b', 'src/@a\n']) {
    v.scope = [path];
    assert.equal(validateSecurityArtifact('result', result).valid, false, path);
  }
  v.scope = ['src/Icon-App-20x20@1x.png'];
  assert.equal(validateSecurityArtifact('result', result).valid, true);
});

import { verificationLimit } from '../../tools/workflow-security/plan.mjs';
test('diagnose the scanner, field and counts without file names', () => {
  const check = {check_id: 'static', tool_id: 'semgrep'};
  assert.equal(verificationLimit(check, 10000, 10010), undefined);
  for (const [field, limit] of [['scope', 10000], ['argv_redacted', 10010]]) {
    assert.deepEqual(verificationLimit(check, field === 'scope' ? 10001 : 10000, 10011),
      {check_id: 'static', tool: 'semgrep', field: 'verification.' + field, actual: limit + 1, limit});
  }
});

test('oversized plan reports bytes before execution, without exposing the target list', () => {
  const s = fixture();
  s.context.targets = Array.from({length: 8000}, (_, i) =>
    ({...s.context.targets[0], path: 'src/long-private-filename-' + i + '.js'}));
  const details = [];
  const plan = planSecurityChecks(s, d => details.push(d));
  assert.equal(plan.status, 'blocked');
  assert.equal(details[0].field, 'plan_bytes');
  assert.ok(details[0].actual > details[0].limit);
  assert.ok(!JSON.stringify(details).includes('private'));
});
