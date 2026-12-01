const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const exportsForTest = {};
new Function('exports', ts.transpileModule(fs.readFileSync('src/update-versions.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText)(exportsForTest);
const { availableAPK, newerVersion, latestReleaseUrl, latestTagsUrl } = exportsForTest;
assert.equal(latestReleaseUrl, 'https://api.github.com/repos/tdavor/MinneTrail/releases/latest');
assert.equal(latestTagsUrl, 'https://api.github.com/repos/tdavor/MinneTrail/tags?per_page=100');
const tag = 'v1.7.10', filename = `Vastkustbus-${tag}.apk`;
// Real v1.7.10 release metadata reproduces the rename regression.
const asset = { name: filename, state: 'uploaded', size: 89022962,
  digest: 'sha256:2500cee2e9034ca8f52f662ee63bcd66bfb5b7fac43dbbdb27da88627720aaec',
  browser_download_url: `https://github.com/tdavor/MinneTrail/releases/download/${tag}/${filename}` };
const release = { tag_name: tag, draft: false, prerelease: false, assets: [asset] };
const withAsset = changes => ({ ...release, assets: [{ ...asset, ...changes }] });
for (const repo of ['tdavor/MinneTrail', 'tdavor/Vastkustbus']) {
  const url = `https://github.com/${repo}/releases/download/${tag}/${filename}`;
  assert.deepEqual(availableAPK('1.7.9', withAsset({ browser_download_url: url })), {
    version: '1.7.10', filename, url, size: asset.size, sha256: asset.digest.slice(7),
  });
}
assert.equal(availableAPK('1.7.10', release), undefined);
assert.equal(availableAPK('1.7.11', release), undefined);
assert.equal(newerVersion('1.7.9', [{name:'v1.7.10'},{name:'v1.7.8'}]), '1.7.10');
for (const changes of [{ draft:true }, { prerelease:true }, { assets:[] }, { tag_name:'v1.7.10/evil' }]) {
  assert.equal(availableAPK('1.7.9', { ...release, ...changes }), undefined);
}
for (const changes of [
  { name:'MinneTrail-v1.7.10.aab' }, { state:'new' }, { size:0 }, { size:121*1024*1024 },
  { digest:undefined }, { digest:'sha256:wrong' },
  { browser_download_url: asset.browser_download_url.replace('https:', 'http:') },
  { browser_download_url: asset.browser_download_url.replace('github.com/', 'github.com.evil/') },
  { browser_download_url: asset.browser_download_url.replace('tdavor/', 'someone/') },
  { browser_download_url: asset.browser_download_url.replace('v1.7.10/', 'v1.7.8/') },
  { browser_download_url: asset.browser_download_url + '?redirect=evil' },
]) assert.equal(availableAPK('1.7.9', withAsset(changes)), undefined);
assert.equal(availableAPK('1.7.9', { ...release, assets:[{...asset,name:'bad.apk'},asset] }).url, asset.browser_download_url);
console.log('Update checks passed: canonical/legacy repo URLs, published APK metadata, semantic versions, and URL/checksum/size validation.');
