import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readLocal } from '../../../tools/workflow-rules/load.mjs';

const repo = fileURLToPath(new URL('../../../', import.meta.url));
const documents = {
  'AGENTS.md': '# Example project instructions\n',
  'docs/common/development-rules.md': '# Example development rules\n',
};

// Only the two committed examples use this isolated repository. Keep their
// saved resolutions independent of the code that checks them.
export function withExampleRoot(readExample) {
  const root = mkdtempSync(join(tmpdir(), 'workflow-example-'));
  try {
    const write = (path, text) => {
      const file = join(root, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, text, { flag: 'wx' });
    };
    for (const [path, text] of Object.entries(documents)) write(path, text);
    for (const path of [
      'docs/common/rules/legacy/rule.yaml',
      'docs/common/rules/legacy/rule.md',
      'tests/workflow-check/fixtures/plan.yaml',
      'tests/workflow-check/fixtures/state.yaml',
      'tests/workflow-check/fixtures/context.yaml',
      'tests/workflow-trace/fixtures/plan.yaml',
      'tests/workflow-trace/fixtures/state.yaml',
      'tests/workflow-trace/fixtures/context.yaml',
      'tests/workflow-trace/fixtures/traceability.yaml',
      'tests/workflow-trace/fixtures/changed.md',
      'tests/workflow-trace/fixtures/report.json',
    ]) write(path, readLocal(repo, path));
    return readExample(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
