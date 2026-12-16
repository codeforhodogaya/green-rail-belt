const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync('app.js','utf8');
const data = app.slice(app.indexOf('const cafeDetails ='),app.indexOf('function cafesAt'));
const {cafeDetails} = vm.runInNewContext(
  data + '\n({cafeDetails})'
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
check(Object.values(cafeDetails), ["サードプレイス"]);
const news = require("./news.json");
check(news, ["イベント・集まり","お知らせ"]);
JSON.parse(fs.readFileSync('map-coordinates.json','utf8'));

const names = new Set(Object.values(cafeDetails).map(cafe => cafe.name));
const latest = news.filter(item => names.has(item.location))
  .sort((a,b) => b.date.localeCompare(a.date))
  .filter(item => names.delete(item.location));
const html = fs.readFileSync('index.html','utf8');
const list = html.match(/<ul id="cafe-news-list">([\s\S]*?)<\/ul>/);
assert(list, 'cafe-news-list がありません');
const rows = list[1].match(/<li>[\s\S]*?<\/li>/g) || [];
assert(latest.length && rows.length === latest.length, '最新お知らせの件数を確認してください');
const escapeHtml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
latest.forEach(({date,location,title,sourceUrl}, i) => {
  const row = rows[i];
  assert(row.includes('>'+date+'</time>'+escapeHtml(location)+'<span>「'+escapeHtml(title)+'」'),
    location+' の初期表示を更新してください');
  assert(sourceUrl ? row.includes('href="'+escapeHtml(sourceUrl)+'"') : !row.includes('href='),
    location+' のリンクを確認してください');
});
