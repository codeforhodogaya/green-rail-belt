const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync('app.js','utf8');
const data = app.slice(app.indexOf('const linearStation='),app.indexOf('function cafesAt'));
const {stations,cafeDetails} = vm.runInNewContext(
  data + '\n({stations,cafeDetails})'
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
const coordinates = require('./map-coordinates.json');
assert.deepEqual(Array.from(stations),coordinates.stations.map(([name])=>name), '駅の並び順');

const names = new Set(Object.values(cafeDetails).map(cafe => cafe.name));
const seen = new Set();
const latest = news.filter(item => names.has(item.location) || item.category==='イベント・集まり')
  .sort((a,b) => b.date.localeCompare(a.date))
  .filter(item => !seen.has(item.location) && seen.add(item.location));
const html = fs.readFileSync('index.html','utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'id の重複');
for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(ids.includes(id),'リンク先がありません #'+id);
}
const buttons = [...html.matchAll(/data-station="(\d+)"[^>]*>[\s\S]*?<b>([^<]+)<\/b>/g)];
const labels = [...html.matchAll(/data-map-node="station-(\d+)"[^>]*>[\s\S]*?class="geo-label">([^<]+)<\/text>/g)];
assert.equal(buttons.length,stations.length);
assert.equal(labels.length,stations.length);
stations.forEach((name,i)=>{
  const number = String(i+1).padStart(2,'0');
  assert.equal(buttons[i][1],String(i));
  assert.equal(buttons[i][2],name);
  assert.equal(labels[i][1],String(i));
  assert.equal(labels[i][2],number+' '+name);
});
const list = html.match(/<ul id="cafe-news-list">([\s\S]*?)<\/ul>/);
assert(list, 'cafe-news-list がありません');
const rows = list[1].match(/<li>[\s\S]*?<\/li>/g) || [];
assert(latest.length && rows.length === latest.length, '最新お知らせの件数を確認してください');
const escapeHtml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
latest.forEach(({date,location,title,sourceUrl}, i) => {
  const row = rows[i];
  const id = Object.keys(cafeDetails).find(key => cafeDetails[key].name===location);
  const label = id ? '<a href="#place-'+id+'">'+escapeHtml(location)+'</a>' : escapeHtml(location);
  assert(row.includes('>'+date+'</time>'+label+'<span>「'+escapeHtml(title)+'」'),
    location+' の初期表示を更新してください');
  assert(sourceUrl ? row.includes('href="'+escapeHtml(sourceUrl)+'"') : !row.includes('target='),
    location+' のリンクを確認してください');
});
for (const [id,cafe] of Object.entries(cafeDetails)) {
  assert(html.includes('id="place-'+id+'" data-cafe="'+id+'"'), id);
  if (cafe.official) assert.equal(new URL(cafe.official).protocol, 'https:');
}
