import { readdir, stat } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const contentRoot = resolve(fileURLToPath(new URL('../src/content', import.meta.url)));
const videoExtensions = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogv']);
const maxBytes = 10 * 1024 * 1024;

async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await scan(path);
    } else if (videoExtensions.has(path.slice(path.lastIndexOf('.')).toLowerCase())) {
      const { size } = await stat(path);
      if (size > maxBytes) {
        console.warn(
          'Media exceeds 10 MB: ' +
            relative(contentRoot, path) +
            ' (' +
            (size / 1024 / 1024).toFixed(1) +
            ' MB)',
        );
      }
    }
  }
}

await scan(contentRoot);
