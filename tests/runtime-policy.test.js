const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const projectRoot = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(projectRoot, relativePath), 'utf8');
}

test('the build uses maintained, script-free tooling', () => {
  const packageJson = JSON.parse(read('package.json'));

  assert.equal(packageJson.devDependencies['node-sass'], undefined);
  assert.equal(packageJson.devDependencies['sw-precache-webpack-plugin'], undefined);
  assert.equal(packageJson.packageManager, 'npm@11.16.0');
});

test('the game source contains no remote services or navigation', () => {
  const runtimeSources = [
    'public/index.html',
    'src/index.js',
    'src/layouts/index.js',
    'src/store.js',
    'src/reducers/index.js',
    'src/containers/GameOver/index.js',
    'webpack.config.js'
  ].map(read).join('\n');

  assert.doesNotMatch(runtimeSources, /https?:\/\//i);
  assert.doesNotMatch(runtimeSources, /registerServiceWorker|serviceWorker/i);
  assert.doesNotMatch(runtimeSources, /gitalk|googletagmanager|gtag\s*\(/i);
  assert.doesNotMatch(runtimeSources, /\bfetch\s*\(/i);
  assert.doesNotMatch(runtimeSources, /\bexternals\s*:/i);
});

test('the production package is self-contained', () => {
  const html = read('build/index.html');

  assert.doesNotMatch(html, /(?:href|src)=["']https?:\/\//i);
  assert.equal(fs.existsSync(path.join(projectRoot, 'build', 'service-worker.js')), false);
});

test('compiled styles do not depend on build-time randomness', () => {
  assert.doesNotMatch(read('src/components/Firework/firework.scss'), /\brandom\s*\(/);
});
