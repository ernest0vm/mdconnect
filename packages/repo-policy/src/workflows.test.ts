import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { readRootFile, repoRoot } from './repo';

const WORKFLOWS = '.github/workflows';
const files = readdirSync(join(repoRoot, WORKFLOWS));

/** The jobs of a workflow by name, each as its own text. */
function jobsOf(workflow: string): Map<string, string> {
  const [, jobs = ''] = workflow.split(/^jobs:\n/mu);
  const parts = jobs.split(/^ {2}([\w-]+):\n/mu).slice(1);
  const pairs = Array.from({ length: parts.length / 2 }, (_, index): [string, string] => [
    parts[index * 2] ?? '',
    parts[index * 2 + 1] ?? '',
  ]);
  return new Map(pairs);
}

describe('workflows', () => {
  it.each(files)('%s pins every action to a commit', (file) => {
    const actions = [...readRootFile(`${WORKFLOWS}/${file}`).matchAll(/uses: (.+)$/gmu)];
    expect(actions.length).toBeGreaterThan(0);
    for (const [, action] of actions) expect(action).toMatch(/^[\w./-]+@[0-9a-f]{40} # v\d/u);
  });

  it.each(files)('%s only reads the repository unless a job says otherwise', (file) => {
    const [head = ''] = readRootFile(`${WORKFLOWS}/${file}`).split(/^jobs:\n/mu);
    expect(head).toMatch(/^permissions:\n {2}contents: read\n(?! )/mu);
    expect(head).not.toContain('pull_request_target');
  });
});

describe('release.yml (desktop-releases: "Pull request from a fork")', () => {
  const jobs = jobsOf(readRootFile(`${WORKFLOWS}/release.yml`));
  const publish = jobs.get('publish') ?? '';

  it('can write only from the publishing job', () => {
    expect([...jobs.keys()]).toEqual(['prepare', 'build', 'publish']);
    const writers = [...jobs].filter(([, job]) => /: write|write-all|secrets\./u.test(job));
    expect(writers.map(([name]) => name)).toEqual(['publish']);
  });

  it('publishes only for a tag, after every build', () => {
    expect(publish).toMatch(
      /^ {4}if: github\.event_name == 'push' && github\.ref_type == 'tag'$/mu,
    );
    expect(publish).toMatch(/^ {4}needs: \[prepare, build\]$/mu);
    expect(publish).toContain('--draft');
  });

  it('runs none of the project in the job that can write', () => {
    expect(publish).not.toMatch(/checkout|yarn|node /u);
  });

  it('keeps electron-builder from publishing by itself', () => {
    expect(jobs.get('build')).toContain('--publish never');
  });
});
