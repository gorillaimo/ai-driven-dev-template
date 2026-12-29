import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { fixture, refresh } from './fixture.mjs';

const admission = fileURLToPath(new URL('../../tools/workflow-security/admission.mjs', import.meta.url));

function run(change = () => {}, repository) {
  const policy = fixture();
  policy.profile.reviewed_at = new Date(Date.now() - 86_400_000).toISOString();
  policy.profile.expires_at = new Date(Date.now() + 86_400_000).toISOString();
  change(policy);
  const dir = mkdtempSync(join(tmpdir(), 'security-admission-'));
  try {
    const config = join(dir, '.ai-workflow/security');
    mkdirSync(config, { recursive: true });
    writeFileSync(join(config, 'profile.yaml'), JSON.stringify(policy.profile));
    writeFileSync(join(config, 'execution-profile.yaml'), JSON.stringify(policy.executionProfile));
    const env = { ...process.env, GITHUB_ACTIONS: 'true' };
    if (repository === null) delete env.GITHUB_REPOSITORY;
    else env.GITHUB_REPOSITORY = repository ?? policy.profile.repository;
    const result = spawnSync(process.execPath, [admission], { cwd: dir, env, encoding: 'utf8' });
    assert.ifError(result.error);
    return { status: result.status, log: JSON.parse(result.stdout), stderr: result.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('accepts the same valid policy in CI or a local run', () => {
  for (const result of [run(), run(undefined, null)]) {
    assert.equal(result.status, 0);
    assert.deepEqual(result.log, { policy: 'consistent', approval_authenticity: 'not_evaluated' });
    assert.equal(result.stderr, '');
  }
});

test('copied settings block CI with actionable diagnostics and no repository values', () => {
  const result = run(undefined, 'project/copied-template-canary');
  assert.equal(result.status, 1);
  assert.equal(result.log.policy, 'blocked');
  assert.equal(result.log.code, 'policy_repository_mismatch');
  assert.match(result.log.message, /Security Validation did not run/);
  assert.match(result.stderr, /::error title=Security Validation repository setup::.*\.ai-workflow\/security\/README\.md/);
  assert.doesNotMatch(JSON.stringify(result), /copied-template-canary/);
});

test('a profile pair with different repository values still blocks in CI and locally', () => {
  const change = policy => {
    policy.executionProfile.repository = 'project/different-repository';
    refresh(policy);
  };
  const ci = run(change);
  assert.equal(ci.status, 1);
  assert.equal(ci.log.code, 'policy_repository_mismatch');
  const local = run(change, null);
  assert.equal(local.status, 1);
  assert.equal(local.log.code, 'policy_not_admitted');
});

test('invalid, expired and unbound settings all keep the existing failure', () => {
  for (const change of [
    policy => { delete policy.profile.approval_refs; },
    policy => { policy.profile.expires_at = policy.profile.reviewed_at; },
    policy => { policy.executionProfile.revision++; }
  ]) {
    const result = run(change);
    assert.equal(result.status, 1);
    assert.deepEqual(result.log, { policy: 'blocked', code: 'policy_not_admitted' });
  }
});
