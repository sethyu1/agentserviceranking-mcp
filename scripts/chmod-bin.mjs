import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(root, 'dist', 'stdio.js');
if (fs.existsSync(bin)) {
  const src = fs.readFileSync(bin, 'utf8');
  if (!src.startsWith('#!')) {
    fs.writeFileSync(bin, `#!/usr/bin/env node\n${src}`);
  }
  try {
    fs.chmodSync(bin, 0o755);
  } catch {
    // Windows may ignore chmod; npm bin still works.
  }
}
