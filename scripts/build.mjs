import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const sRootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sDistDir = join(sRootDir, 'dist');

const copyFileSafe = (sRelativePath) => {
  const sSourcePath = join(sRootDir, sRelativePath);
  if (!existsSync(sSourcePath)) {
    throw new Error(`Missing required runtime file: ${sRelativePath}`);
  }
  const sTargetPath = join(sDistDir, sRelativePath);
  mkdirSync(dirname(sTargetPath), { recursive: true });
  cpSync(sSourcePath, sTargetPath);
};

const runBuild = () => {
  rmSync(sDistDir, { recursive: true, force: true });
  mkdirSync(sDistDir, { recursive: true });

  copyFileSafe('index.html');
  copyFileSafe('apps.json');

  const aApps = JSON.parse(readFileSync(join(sRootDir, 'apps.json'), 'utf8'));
  if (!Array.isArray(aApps) || aApps.length === 0) {
    throw new Error('apps.json must contain a non-empty array of apps.');
  }

  aApps.forEach((oApp) => {
    if (!oApp.file) {
      throw new Error(`App "${oApp.name || oApp.id}" is missing a "file" path.`);
    }
    copyFileSafe(oApp.file);
    if (oApp.screenshot) {
      copyFileSafe(oApp.screenshot);
    }
  });

  console.log(`Built clean runtime directory at dist/ with ${aApps.length} apps.`);
};

runBuild();
