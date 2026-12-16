const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const app = fs.readFileSync('app.js','utf8');
const news = require('./news.json');
const coordinates = require('./map-coordinates.json');
const stations = vm.runInNewContext(app.slice(0,app.indexOf('const $ ='))+'\nstations');
assert.deepEqual(Array.from(stations),coordinates.stations.map(([name])=>name),'駅の並び順');

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'id の重複');
for (const [,refs] of html.matchAll(/(?:href="#|aria-(?:labelledby|describedby|controls)=")([^"]+)"/g)) {
  for (const id of refs.split(' ')) assert(ids.includes(id),'参照先がありません #'+id);
}
for (const [,file] of html.matchAll(/(?:src|href)="([^":#?]+)(?:\?[^"]*)?"/g)) {
  assert(fs.existsSync(file),file);
}
const buttons = [...html.matchAll(/data-station="(\d+)"[^>]*>[\s\S]*?<b>([^<]+)<\/b>/g)];
const labels = [...html.matchAll(/data-map-node="station-(\d+)"[^>]*>[\s\S]*?class="geo-label">([^<]+)<\/text>/g)];
assert.equal(buttons.length,stations.length);
assert.equal(labels.length,stations.length);
stations.forEach((name,i)=>{
  const number = String(i+1).padStart(2,'0');
  assert.deepEqual(buttons[i].slice(1),[String(i),name]);
  assert.deepEqual(labels[i].slice(1),[String(i),number+' '+name]);
});

const places = new Map();
for (const [,id,indices,body] of html.matchAll(/data-cafe="([^"]+)" data-stations="([\d ]+)">([\s\S]*?)<\/details>/g)) {
  const name = body.match(/<strong>([^<]+)<\/strong>/)[1];
  const entry = coordinates.cafes.find(c=>c[0]===name);
  assert(entry && !places.has(name),name);
  assert.equal(indices,[entry[3]].flat().join(' '),name+' の関連駅');
  assert(ids.includes('place-'+id) && html.includes('data-map-node="cafe-'+id+'"'),id);
  const address = body.match(/<dt>住所<\/dt><dd>([^<]+)<\/dd>/)[1];
  const urls = [...body.matchAll(/href="(https:[^"]+)"/g)].map(m=>new URL(m[1].replaceAll('&amp;','&')));
  const directions = urls.filter(url=>url.hostname==='www.google.com');
  assert.equal(directions.length,1,name);
  assert.equal(directions[0].searchParams.get('destination'),address,name);
  const official = body.match(/class="external official" href="(https:[^"]+)"/);
  assert.equal(urls.length,official ? 2 : 1,name+' の重複リンク');
  places.set(name,id);
}
assert.equal(places.size,coordinates.cafes.length);
assert.equal([...html.matchAll(/data-map-node="cafe-/g)].length,places.size);

// 施設ごとの最新記事と JavaScript が無効な場合の初期表示を照合する。
const latest = new Map();
for (const item of news) {
  assert(places.has(item.location),item.location);
  assert.equal(new Date(item.date).toISOString().slice(0,10),item.date);
  assert(item.title.trim() && item.body.trim());
  if (item.sourceUrl) assert(['https:','http:'].includes(new URL(item.sourceUrl).protocol));
  if (!latest.has(item.location) || latest.get(item.location).date < item.date) latest.set(item.location,item);
}
const list = html.match(/<ul id="cafe-news-list">([\s\S]*?)<\/ul>/);
assert(list && latest.size);
const rows = list[1].match(/<li>[\s\S]*?<\/li>/g) || [];
assert.equal(rows.length,latest.size);
const escapeHtml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
[...latest.values()].sort((a,b)=>b.date.localeCompare(a.date)).forEach(({date,location,title,sourceUrl},i)=>{
  const row = rows[i];
  assert(row.includes('<time datetime="'+date+'">'+date+'</time>'),date);
  assert(row.includes('href="#place-'+places.get(location)+'"') && row.includes('>'+escapeHtml(location)+'</a>'),location);
  assert(row.includes('>'+escapeHtml(title)+'<'),title);
  assert(sourceUrl ? row.includes('href="'+escapeHtml(sourceUrl)+'"') && row.includes('target="_blank"') : !row.includes('target='),location);
});
console.log(stations.length+'駅、'+places.size+'施設、最新記事'+latest.size+'件、リンクと初期表示を確認しました。');
