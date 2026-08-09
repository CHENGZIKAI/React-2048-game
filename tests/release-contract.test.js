const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

test('production source exposes only the offline game route', () => {
  const entry = read('src/index.js');
  const header = read('src/layouts/Header/index.js');
  const layout = read('src/layouts/index.js');
  const main = read('src/layouts/Main/index.js');
  const store = read('src/store.js');

  assert.doesNotMatch(entry, /serviceWorker|registerServiceWorker/);
  assert.doesNotMatch(entry, /react-router|BrowserRouter/);
  assert.doesNotMatch(header, /https?:\/\/|target=["']_blank|\/ranking|\/comments/);
  assert.doesNotMatch(header, /react-router|NavLink/);
  assert.doesNotMatch(layout, /https?:\/\//);
  assert.doesNotMatch(main, /Comments|Ranking|\/comments|\/ranking/);
  assert.doesNotMatch(main, /react-router|Switch|Route/);
  assert.equal(fs.existsSync(path.join(root, 'src', 'sagas', 'index.js')), false);
  assert.doesNotMatch(store, /redux-saga|sagaMiddleware|rootSaga/);
});

test('production template and webpack config contain no remote or persistent runtime', () => {
  const template = read('public/index.html');
  const webpack = read('config/webpack.config.prod.js');
  const paths = read('config/paths.js');

  assert.doesNotMatch(template, /<(?:script|link)\b[^>]*(?:src|href)=["']https?:\/\//i);
  assert.doesNotMatch(webpack, /\bexternals\s*:/);
  assert.doesNotMatch(webpack, /SWPrecacheWebpackPlugin|service-worker\.js/);
  assert.doesNotMatch(webpack, /style-loader/);
  assert.match(paths, /appBuild:\s*resolveApp\(['"]build['"]\)/);
  assert.doesNotMatch(paths, /\.\.\/re2048/);
});

test('build metadata selects an immutable package-relative Yarn 1 build', () => {
  const packageJson = JSON.parse(read('package.json'));

  assert.equal(packageJson.homepage, '.');
  assert.match(packageJson.packageManager || '', /^yarn@1\./);
  assert.equal(packageJson.license, 'MIT');
  assert.equal(packageJson.devDependencies['sass-loader'], '7.3.1');
  assert.equal(packageJson.devDependencies.sass, '1.32.13');
  assert.equal(packageJson.devDependencies['node-sass'], undefined);
  assert.equal(packageJson.dependencies['redux-saga'], undefined);
});

test('repository build accepts native platform line endings', () => {
  const packageJson = JSON.parse(read('package.json'));

  assert.equal(packageJson.eslintConfig.rules['linebreak-style'], 0);
});

test('public package carries license provenance without stale deployment metadata', () => {
  const license = read('public/LICENSE.txt');
  const notice = read('public/NOTICE.txt');

  assert.match(license, /The MIT License \(MIT\)/);
  assert.match(license, /Copyright 2017, devrsion/);
  assert.match(notice, /devrsi0n\/React-2048-game/);
  assert.match(notice, /d348adece13e466a35bdfd37acf45486d39beec0/);
  assert.equal(fs.existsSync(path.join(root, 'public', 'sitemap.xml')), false);
});

test('production styles avoid compile-time randomness', () => {
  const firework = read('src/components/Firework/firework.scss');

  assert.doesNotMatch(firework, /\brandom\s*\(/);
  assert.match(firework, /\$i \* 73 % \$width/);
  assert.match(firework, /\$i \* 151 % \$height/);
  assert.match(firework, /\$i \* 47 % 360/);
});

test('restart controls expose a browser-reviewable accessible name', () => {
  for (const relative of [
    'src/containers/ControlPanel/ControlPanel.js',
    'src/containers/GameOver/index.js',
    'src/containers/MobileApp/MobileApp.js'
  ]) {
    assert.match(read(relative), /alt=["']restart game["']/i);
  }
});
