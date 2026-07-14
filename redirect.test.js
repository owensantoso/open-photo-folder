const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

assert.ok(fs.existsSync("redirect.js"), "redirect.js must exist");

const context = { URL, decodeURIComponent, encodeURIComponent };
vm.createContext(context);
vm.runInContext(fs.readFileSync("redirect.js", "utf8"), context);

const { getPath, buildShortcutsUrl } = context.OpenPhotoFolder;

const cases = [
  "/Volumes/T7/Photos/Folder With Spaces",
  "/Volumes/T7/Photos/A+B",
  "/Users/owen/Pictures/Family (2025)",
  "/Volumes/T7/Photos/A > B",
  "/Users/owen/Pictures/東京/📷",
];

for (const path of cases) {
  const encoded = encodeURIComponent(path);
  assert.equal(getPath(`https://example.test/#path=${encoded}`), path);
  assert.equal(
    buildShortcutsUrl(path),
    `shortcuts://run-shortcut?name=Open%20Photo%20Folder&input=text&text=${encoded}`,
  );
}

assert.equal(
  getPath("https://example.test/?path=%2FUsers%2Fowen%2FPictures"),
  "/Users/owen/Pictures",
);
assert.equal(getPath("https://example.test/#path=%2FVolumes%2Ffragment?path=%2FUsers%2Fquery"), "/Volumes/fragment?path=/Users/query");
assert.equal(getPath("https://example.test/"), null);
assert.equal(getPath("https://example.test/#path=relative%2Ffolder"), null);
assert.equal(getPath("https://example.test/#path=%20%20"), null);
assert.equal(getPath("https://example.test/#path=%252FUsers%252Fencoded-twice"), null);
assert.equal(getPath("https://example.test/#path=%E0%A4%A"), null);

console.log(`Passed ${cases.length + 7} redirect checks.`);
