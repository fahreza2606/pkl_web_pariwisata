import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

async function build() {
  await fs.rm(distDir, { recursive: true, force: true });
  await fs.mkdir(distDir, { recursive: true });

  await fs.copyFile(
    path.join(__dirname, 'index.html'),
    path.join(distDir, 'index.html')
  );

  await fs.cp(
    path.join(__dirname, 'src'),
    path.join(distDir, 'src'),
    { recursive: true }
  );

  // Sanity check output files
  await fs.access(path.join(distDir, 'index.html'));
  await fs.access(path.join(distDir, 'src', 'app.js'));

  console.log('Build selesai: dist/index.html dan dist/src/ siap di-deploy.');
}

build().catch((err) => {
  console.error('Build gagal:', err);
  process.exit(1);
});
