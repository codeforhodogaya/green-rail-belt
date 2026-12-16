'use strict';
const linearStation={name:'神奈川県駅',line:'リニア中央新幹線',status:'建設中'};
const stationBasics = {
  橋本: {"area": "神奈川県相模原市緑区", "lines": `JR横浜線・相模線、京王相模原線。${linearStation.status}（乗換不可）：${linearStation.line}「${linearStation.name}（仮称）」`, construction:linearStation},
  町田: {"area": "東京都町田市", "lines": "JR横浜線、小田急小田原線"},
  長津田: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、東急田園都市線・こどもの国線"},
  十日市場: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線（他路線への乗り換えなし）"},
  中山: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、横浜市営地下鉄グリーンライン"},
  小机: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線（他路線への乗り換えなし）"},
  新横浜: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線・東海道新幹線、横浜市営地下鉄ブルーライン、東急新横浜線・相鉄新横浜線"},
  横浜: {"area": "神奈川県横浜市西区", "lines": "JR東海道線・横須賀線・京浜東北線・根岸線・湘南新宿ライン（横浜線・上野東京ライン直通あり）、東急東横線、京急本線、相鉄本線、横浜市営地下鉄ブルーライン、みなとみらい線"},
  関内: {"area": "神奈川県横浜市中区", "lines": "JR根岸線（京浜東北線・横浜線直通あり）、横浜市営地下鉄ブルーライン"}
};
const stations = Object.keys(stationBasics);
const $ = id => document.getElementById(id);
const stationButtons = [...document.querySelectorAll('[data-station]')];
const mapPoints = [...document.querySelectorAll('[data-map-node]')];
const places = [...document.querySelectorAll('[data-cafe]')].map(detail => ({
  id: detail.dataset.cafe,
  name: detail.querySelector('strong').textContent,
  stations: detail.dataset.stations.split(' ').map(Number),
  detail
}));

function placesAt(index) {
  return places.filter(place => place.stations.includes(index));
}

function placeLink(place) {
  const link = document.createElement('a');
  link.href = '#'+place.detail.id;
  link.textContent = place.name;
  return link;
}

function markSelection(key) {
  const point = mapPoints.find(node => node.dataset.mapNode === key);
  if (key.startsWith('cafe-')) $('station-detail').hidden = true;
  for (const node of mapPoints) node.setAttribute('aria-pressed', String(node === point));
  for (const button of stationButtons) {
    button.setAttribute('aria-pressed', String(key === 'station-'+button.dataset.station));
  }
  for (const link of document.querySelectorAll('.rail-places a')) {
    if (key.startsWith('cafe-') && link.hash === '#place-'+key.slice(5)) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  const area = $('map-area');
  area.setAttribute('visibility',point ? 'visible' : 'hidden');
  if (point) {
    area.setAttribute('transform',point.getAttribute('transform'));
    area.style.color = getComputedStyle(point).color;
  }
}

function showDetail(element) {
  element.focus({preventScroll:true});
  element.scrollIntoView({block:'start'});
}

function selectStation(index) {
  const name = stations[index];
  const info = stationBasics[name];
  markSelection('station-'+index);
  $('station-name').textContent = name+'駅';
  $('station-area').textContent = info.area;
  $('station-lines').textContent = info.lines;
  const directions = $('station-directions');
  directions.href = 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(info.area+' '+name+'駅');
  directions.setAttribute('aria-label','Google マップで'+name+'駅への経路を見る（新しいタブで開く）');
  const links = placesAt(index).map(placeLink);
  $('station-place').replaceChildren(...links);
  if (!links.length) $('station-place').textContent = 'この駅の周辺で紹介している施設はまだありません。';
  $('village').hidden = index !== 0;
  $('station-detail').hidden = false;
  $('station-detail').dataset.index = index;
  showDetail($('station-detail'));
}

function selectPlace(place) {
  markSelection('cafe-'+place.id);
  place.detail.open = true;
  showDetail(place.detail.querySelector('summary'));
}

function returnToMap(key) {
  markSelection(key);
  const point = mapPoints.find(node => node.dataset.mapNode === key);
  const target = point.getClientRects().length ? point : key.startsWith('station-')
    ? stationButtons[Number(key.slice(8))]
    : document.querySelector('.rail-places a[href="#place-'+key.slice(5)+'"]');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center'});
}

// 狭い画面では、同じ駅と施設を縦の路線図から選べるようにする。
stationButtons.forEach((button,index) => {
  button.addEventListener('click',() => selectStation(index));
  // 複数の駅に関連する施設も路線図には一度だけ掲載する。
  const nearby = placesAt(index).filter(place => place.stations[0] === index);
  if (!nearby.length) return;
  const list = document.createElement('div');
  list.className = 'rail-places';
  for (const place of nearby) list.append(placeLink(place));
  button.after(list);
});

for (const place of places) {
  const key = 'cafe-'+place.id;
  place.detail.addEventListener('toggle',() => {
    if (place.detail.open) {
      markSelection(key);
      if (place.detail.getBoundingClientRect().top < document.querySelector('.topbar').offsetHeight) {
        place.detail.scrollIntoView({block:'start'});
      }
    }
    else if (document.querySelector('[data-map-node="'+key+'"]').getAttribute('aria-pressed') === 'true') markSelection('');
  });
  place.detail.querySelector('.map-return').addEventListener('click',event => {
    event.preventDefault();
    returnToMap(key);
  });
}
$('station-detail').querySelector('.map-return').addEventListener('click',event => {
  event.preventDefault();
  returnToMap('station-'+$('station-detail').dataset.index);
});

// 地図の乗り換え表示では、横浜線本線と直通の注記を除いて改行する。
function mapTransferRows(name){
  const {lines,construction}=stationBasics[name];
  const [service]=lines.split('。');
  const rows=service.replace(/（[^）]*）/g,'')
    .replace(/^JR横浜線・/,'JR').replace(/^JR横浜線、?/,'')
    .split('、').filter(Boolean)
    .flatMap(group=>group.split(/・(?=こどもの国線|京浜東北線|湘南新宿ライン|相鉄新横浜線)/))
    .flatMap(group=>group.replace('横浜市営地下鉄','横浜市営地下鉄\n').split('\n'));
  if(construction){
    rows.push(`${construction.name}（${construction.status}）`,construction.line);
  }
  return rows;
}

function addMapTransfers(point,name){
  const label=point.querySelector('.geo-label');
  mapTransferRows(name).forEach((row,index)=>{
    const text=document.createElementNS(label.namespaceURI,'text');
    text.setAttribute('class','geo-label map-transfer');
    text.setAttribute('x',label.getAttribute('x'));
    text.setAttribute('y',Number(label.getAttribute('y'))+26+24*index);
    text.textContent=row;
    point.append(text);
  });
}

for (const point of mapPoints) {
  const key = point.dataset.mapNode;
  const place = places.find(item => 'cafe-'+item.id === key);
  const index = place ? null : Number(key.slice(8));
  if (!place) addMapTransfers(point,stations[index]);
  const label = place ? place.name : stations[index]+'駅';
  const lines = place ? place.detail.querySelector('.place-area').textContent : stationBasics[stations[index]].lines;
  point.querySelector('title').textContent = label+'｜'+lines;
  point.setAttribute('aria-controls',place ? place.detail.id : 'station-detail');
  point.setAttribute('aria-label',label+'の詳細を開く。'+lines);
  const open = () => place ? selectPlace(place) : selectStation(index);
  point.addEventListener('click',open);
  point.addEventListener('keydown',event => {
    if (event.key==='Enter' || event.key===' ') {
      event.preventDefault();
      if (!event.repeat) open();
    }
  });
}

// URL に施設 ID があれば、施設一覧の該当箇所を開く。
function openLinkedPlace() {
  const place = places.find(item => '#'+item.detail.id === location.hash);
  if (place) selectPlace(place);
}
window.addEventListener('hashchange',openLinkedPlace);
window.addEventListener('load',openLinkedPlace);
document.addEventListener('click',event => {
  const link = event.target.closest('a[href^="#place-"]');
  if (link && link.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openLinkedPlace();
  }
});

async function loadNews() {
  try {
    const response = await fetch('news.json?v=guide-2',{cache:'no-cache'});
    if (!response.ok) throw new Error(response.status);
    const items = await response.json();
    const latest = new Map();
    for (const item of items) {
      const place = places.find(p => p.name === item?.location);
      if (!place || !['title','body'].every(field => typeof item[field] === 'string' && item[field].trim())) continue;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !Number.isFinite(Date.parse(item.date))
        || new Date(item.date).toISOString().slice(0,10) !== item.date) continue;
      if (item.sourceUrl && (!URL.canParse(item.sourceUrl) || !/^https?:$/.test(new URL(item.sourceUrl).protocol))) continue;
      if (!latest.has(place) || latest.get(place).date < item.date) latest.set(place,item);
    }
    if (!latest.size) throw new Error('No news');
    const rows = document.createDocumentFragment();
    for (const [place,item] of [...latest].sort((a,b) => b[1].date.localeCompare(a[1].date))) {
      const row = document.createElement('li');
      const date = document.createElement('time');
      date.dateTime = date.textContent = item.date;
      const link = placeLink(place);
      link.setAttribute('aria-label',place.name+'の施設詳細');
      const title = document.createElement(item.sourceUrl ? 'a' : 'span');
      title.textContent = item.title;
      if (item.sourceUrl) {
        title.href = item.sourceUrl;
        title.className = 'external';
        title.target = '_blank';
        title.rel = 'noopener noreferrer';
        title.setAttribute('aria-label',item.title+'（'+place.name+'のお知らせ、新しいタブで開く）');
      }
      row.append(date,link,title);
      rows.append(row);
    }
    $('cafe-news-list').replaceChildren(rows);
  } catch {
    $('news-error').hidden = false;
  }
}
loadNews();
