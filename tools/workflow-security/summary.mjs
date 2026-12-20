import { messages } from './messages.mjs';
import { readFileSync } from 'node:fs';

try {
  const report = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  if (!['pass', 'blocked'].includes(report.status) || !Array.isArray(report.checks)) throw Error();
  const lines = ['## ' + messages.title, '', messages.status + ': ' + report.status, '', messages.table];
  for (const row of report.checks) {
    // Only render schema IDs, never arbitrary text in GitHub Markdown.
    if (typeof row.check_id !== 'string' || row.check_id.length > 128 ||
        !/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(row.check_id) ||
        !['passed', 'failed', 'not_evaluated', 'error'].includes(row.status) ||
        !Number.isSafeInteger(row.finding_count) || row.finding_count < 0) throw Error();
    lines.push('| ' + row.check_id + ' | ' + row.status + ' | ' + row.finding_count + ' |');
  }
  console.log([...lines, '', messages.limits].join('\n'));
} catch {
  console.log('## ' + messages.title + '\n\n' + messages.unavailable);
}
