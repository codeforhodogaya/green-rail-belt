const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync('app.js','utf8');
const data = app.slice(app.indexOf('const cafeDetails ='),app.indexOf('function cafesAt'));
const {cafeDetails, sourceRegistry, categories} = vm.runInNewContext(
  data + '\n({cafeDetails, sourceRegistry, categories})'
);
function check(items, allowed) {
  assert(items.length);
  for (const item of items) {
    const label = item.name || item.title;
    if ('category' in item) assert(allowed.includes(item.category), label+' category');
    const {tags=[]} = item;
    assert(Array.isArray(tags) && tags.every(t=>typeof t==='string' && t && t===t.trim())
      && new Set(tags).size===tags.length, label+' tags');
  }
}
check(Object.values(cafeDetails), [categories[0]]);
check(require('./news.json'), categories.slice(1,3));
check(sourceRegistry, [categories[3]]);
JSON.parse(fs.readFileSync('map-coordinates.json','utf8'));
