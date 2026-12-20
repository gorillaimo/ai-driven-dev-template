import test from 'node:test';import assert from 'node:assert/strict';import{mkdtempSync,writeFileSync,readFileSync,rmSync}from'node:fs';import{tmpdir}from'node:os';import{join}from'node:path';import{execFileSync}from'node:child_process';
import{createSnapshot}from'../../tools/workflow-security/source.mjs';
test('snapshot reads exact commit objects; export-ignore and dirty files cannot hide content',async()=>{const root=mkdtempSync(join(tmpdir(),'security-source-')),repo=join(root,'repo');const git=(...a)=>execFileSync('git',['-C',repo,...a],{encoding:'utf8'});try{execFileSync('git',['init',repo],{stdio:'ignore'});writeFileSync(join(repo,'source.js'),'const answer = 42;');writeFileSync(join(repo,'hidden.js'),'const original = 1;');writeFileSync(join(repo,'.gitattributes'),'hidden.js export-ignore\n');writeFileSync(join(repo,'Icon-App-20x20@1x.png'),Buffer.from([0,255,128,1]));git('add','.');git('-c','user.name=fixture','-c','user.email=fixture@example.invalid','commit','--no-gpg-sign','-m','fixture');const head=git('rev-parse','HEAD').trim();writeFileSync(join(repo,'source.js'),'MODIFIED');const s=await createSnapshot({repo,head,destination:join(root,'snapshot')});assert.equal(readFileSync(join(root,'snapshot/source.js'),'utf8'),'const answer = 42;');assert.ok(s.targets.some(t=>t.path==='hidden.js'));assert.deepEqual(readFileSync(join(root,'snapshot/Icon-App-20x20@1x.png')),Buffer.from([0,255,128,1]));assert.equal(s.head_sha,head);}finally{rmSync(root,{recursive:true});}});

test('CLI reports snapshot count overflow before reading blobs, without paths', () => {
  const root = mkdtempSync(join(tmpdir(), 'security-limit-'));
  try {
    const repo = join(root, 'repo');
    execFileSync('git', ['init', repo], {stdio: 'ignore'});
    const gitInput = (args, input) => execFileSync('git', ['-C', repo, ...args], {input, encoding: 'utf8'}).trim();
    const blob = gitInput(['hash-object', '-w', '--stdin'], 'sample');
    const tree = gitInput(['mktree'], Array.from({length: 10001}, (_, i) =>
      '100644 blob ' + blob + '\tPRIVATE-' + i + '\n').join(''));
    const head = gitInput(['-c', 'user.name=fixture', '-c', 'user.email=fixture@example.invalid',
      'commit-tree', tree], 'fixture');
    const base = new URL('../../.ai-workflow/security/', import.meta.url);
    for (const name of ['profile.yaml', 'execution-profile.yaml'])
      writeFileSync(join(repo, name), readFileSync(new URL(name, base)));
    assert.throws(() => execFileSync(process.execPath, [
      new URL('../../tools/workflow-security/cli.mjs', import.meta.url).pathname,
      '--repo', repo, '--tool-root', root, '--head', head, '--issue', '1',
      '--profile', 'profile.yaml', '--execution-profile', 'execution-profile.yaml',
      '--output', join(root, 'output')
    ], {stdio: 'pipe'}), error => {
      assert.equal(error.status, 1);
      assert.deepEqual(JSON.parse(error.stderr.toString()), {
        status: 'blocked', code: 'security_limit', check_id: 'snapshot',
        field: 'source_files', actual: 10001, limit: 10000
      });
      return true;
    });
  } finally {
    rmSync(root, {recursive: true});
  }
});
