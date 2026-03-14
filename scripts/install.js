const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const hasNodeModules = (dir) => {
  const nodeModulesPath = path.join(dir, 'node_modules');
  try {
    return fs.existsSync(nodeModulesPath) && fs.statSync(nodeModulesPath).isDirectory();
  } catch {
    return false;
  }
};

const run = (cwd, args) => {
  const result = spawnSync(npmCmd, args, {
    cwd,
    stdio: 'inherit',
    env: process.env,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

const installIfMissing = (name) => {
  const projectDir = path.join(rootDir, name);
  if (hasNodeModules(projectDir)) {
    console.log(`[root] skip ${name}: node_modules already present`);
    return;
  }
  console.log(`[root] install ${name} dependencies...`);
  run(rootDir, ['--prefix', name, 'install', '--no-audit', '--no-fund']);
};

installIfMissing('backend');
installIfMissing('frontend');

