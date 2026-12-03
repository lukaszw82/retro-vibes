import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const lockfilePath = join(process.cwd(), 'package-lock.json');
const lockfile = JSON.parse(readFileSync(lockfilePath, 'utf8'));
const packages = lockfile.packages ?? {};

const requiredLinuxBindings = [
  { trigger: 'node_modules/rolldown', binding: 'node_modules/@rolldown/binding-linux-x64-gnu' },
];

const missing = requiredLinuxBindings.filter(
  ({ trigger, binding }) => trigger in packages && !(binding in packages)
);

if (missing.length > 0) {
  console.error(
    `Lockfile is missing Linux CI optional bindings: ${missing.map((m) => m.binding).join(', ')}.`
  );
  console.error('Regenerate package-lock.json cleanly (npm/cli#4828) before committing.');
  process.exit(1);
}
