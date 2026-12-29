// Validate the adopted repository policy before downloading scanner tools or databases.
import { readFileSync } from 'node:fs';
import { parseYaml } from 'workflow-rules/load';
import { validateSecurityArtifact } from './schema.mjs';
import { validateExecutionArtifact } from 'workflow-execution/schema';
import { hash, matches, catalog } from './core.mjs';

function checkPolicy() {
  const profile = parseYaml(readFileSync('.ai-workflow/security/profile.yaml', 'utf8'));
  const executionProfile = parseYaml(readFileSync('.ai-workflow/security/execution-profile.yaml', 'utf8'));
  if (!validateSecurityArtifact('profile', profile).valid ||
      !validateExecutionArtifact('profile', executionProfile).valid) {
    return { policy: 'blocked', code: 'policy_not_admitted' };
  }

  const repository = process.env.GITHUB_REPOSITORY;
  if (repository && (profile.repository !== repository || executionProfile.repository !== repository)) {
    return {
      policy: 'blocked',
      code: 'policy_repository_mismatch',
      message: 'Security Validation did not run. Adopt the two .ai-workflow/security profiles for this repository before retrying. See .ai-workflow/security/README.md.'
    };
  }

  const now = Date.now();
  const reviewedAt = Date.parse(profile.reviewed_at);
  const expiresAt = Date.parse(profile.expires_at);
  if (!matches(profile.execution_profile, executionProfile) ||
      profile.catalog_digest !== hash(catalog) ||
      profile.repository !== executionProfile.repository ||
      profile.human_owner !== executionProfile.human_owner ||
      !Number.isFinite(reviewedAt) || reviewedAt > now ||
      !Number.isFinite(expiresAt) || expiresAt <= now) {
    return { policy: 'blocked', code: 'policy_not_admitted' };
  }

  return { policy: 'consistent', approval_authenticity: 'not_evaluated' };
}

let result;
try {
  result = checkPolicy();
} catch {
  result = { policy: 'blocked', code: 'policy_not_admitted' };
}
console.log(JSON.stringify(result));
if (result.policy === 'blocked') {
  if (result.code === 'policy_repository_mismatch' && process.env.GITHUB_ACTIONS === 'true') {
    console.error(`::error title=Security Validation repository setup::${result.message}`);
  }
  process.exitCode = 1;
}
