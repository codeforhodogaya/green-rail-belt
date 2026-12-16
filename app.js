'use strict';
const concepts = {
  consortium:{
    status:'共同体構想',code:'宇宙の流れ / CONSORTIUM',title:'宇宙つながり共同体',
    lead:'Space Bridge Consortium. — 宇宙をきっかけに市民団体、教育、地域などの人と活動をつなぐ構想。',
    body:'宇宙データや宇宙をめぐる問いを、地上の暮らしや文化、産業、学びに接続する。NASA Space Apps Challengeへの参加・運営などを共同体の活動の一つとして位置づけ、継続的な交流の機会とする構想。',
    relation:'宇宙の交流・学びを継続する接点として、橋本のKANAGAWA Space Villageとの関わりを構想している。施設との公式な連携は未確定。'
  },
  hub:{
    destination:'ミウィ橋本 相模原市緑区',
    status:'既存施設＋接点構想',code:'SPACE × COMMUNITY / NODE01',title:'KANAGAWA Space Village',
    lead:'神奈川県が2025年12月23日に開設した宇宙関連企業等の交流拠点。橋本駅前のミウィ橋本2階にある。',
    body:'県の拠点は、宇宙関連企業・団体等の交流と共創を促進する施設。GREEN RAIL BELTでは接点のNode01/HUB、宇宙つながり共同体では宇宙関連の活動の接点候補という位置づけ。施設利用や連携の可能性は運営側と確認する必要がある。',
    relation:'二つの構想の交差点。宇宙関連活動と地域の居場所ネットワークを、橋本でつなぐ構想。県の承認・協定・利用確定を示すものではない。',
    source:['神奈川県公式案内（利用対象・登録条件等）','https://www.pref.kanagawa.jp/osirase/0604/spacevillage/index.html']
  },
  origin:{
    status:'構想の原点',code:'地域の流れ / 2018',title:'GREEN LABEL',
    lead:'2018年のGREEN LABEL「一帯一路構想」が、GREEN RAIL BELTの原点。',
    body:'鉄道沿線を軸に地域を捉え、離れたサードプレイスと生活圏を関係づける考え方を、居場所づくりの視点から再構成する。',
    relation:'GREEN RAIL BELTでは橋本から関内までの9駅のネットワークに焦点を当てる。'
  },
  belt:{
    status:'地域ネットワーク構想',code:'地域の流れ / NETWORK',title:'GREEN RAIL BELT',
    lead:'沿線の既存・新設の居場所を、9駅を軸にネットワーク化する構想。',
    body:'暮らしの中にある居場所、そこで活動する人、そして地域間の回遊。施設の新設を前提とせず、既存の場所の発見・可視化・緩やかな接続を重視する。',
    relation:'GREEN LABELの一帯一路構想をもとに、沿線の居場所と人のつながりに焦点を当てた構想。HUBである橋本のNode01で宇宙の構想との接点を持つ。'
  }
};
const stations = [
  {name:'橋本',role:'Node01 / HUB構想'},
  {name:'町田',role:'地域ノード候補'},
  {name:'長津田',role:'地域ノード候補'},
  {name:'十日市場',role:'地域ノード候補'},
  {name:'中山',role:'実証候補'},
  {name:'小机',role:'地域ノード候補'},
  {name:'新横浜',role:'地域ノード候補'},
  {name:'横浜',role:'地域ノード候補'},
  {name:'関内',role:'起点ノード'}
];
const linearStation={name:'神奈川県駅',line:'リニア中央新幹線',status:'建設中'};
const stationBasics = {
  橋本: {"area": "神奈川県相模原市緑区", "lines": `JR横浜線・相模線、京王相模原線。${linearStation.status}（乗換不可）：${linearStation.line}「${linearStation.name}（仮称）」`, construction:linearStation, "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  町田: {"area": "東京都町田市", "lines": "JR横浜線、小田急小田原線", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  長津田: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、東急田園都市線・こどもの国線", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  十日市場: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線（他路線への乗り換えなし）", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  中山: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、横浜市営地下鉄グリーンライン", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  小机: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線（他路線への乗り換えなし）", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  新横浜: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線・東海道新幹線、横浜市営地下鉄ブルーライン、東急新横浜線・相鉄新横浜線", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  横浜: {"area": "神奈川県横浜市西区", "lines": "JR東海道線・横須賀線・京浜東北線・根岸線・湘南新宿ライン（横浜線・上野東京ライン直通あり）、東急東横線、京急本線、相鉄本線、横浜市営地下鉄ブルーライン、みなとみらい線", "sources": [["JR東日本・駅情報", "https://www.jreast.co.jp/estation/station/info.aspx?StationCD=1638"]]},
  関内: {"area": "神奈川県横浜市中区", "lines": "JR根岸線（京浜東北線・横浜線直通あり）、横浜市営地下鉄ブルーライン", "sources": [["JR東日本・所在地資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]}
};
const cafeDetails = {
  yorimichi: {
    name:'コミュニティカフェより道', area:'橋本駅', stations:[0],
    address:'相模原市緑区元橋本町2-33', hours:'火曜 13:30〜16:00',
    intro:'元橋本町で火曜日に開かれる、世代や属性を超えて交流できる居場所です。',
    sources:[['相模原市社会福祉協議会・橋本地区','https://www.sagamihara-shakyo.or.jp/hashimoto/']]
  },
  makiba: {
    official:'https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7',
    name:'まきばカフェ', area:'橋本駅', stations:[0],
    address:'相模原市中央区小山3-31-3',
    intro:'赤ちゃんから高齢の方までくつろげる、小山のサードプレイスです。橋本駅からの送迎も相談できます。',
    sources:[['まきばカフェの案内','https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7/']]
  },
  hidamari: {
    official:'https://narusedai1234.com/',
    name:'陽だまりカフェ', area:'町田方面', stations:[1],
    address:'町田市成瀬台3-8-1', hours:'月〜金曜 9:00〜17:00',
    intro:'町田市成瀬台で多世代が交流するサードプレイスです。「きんじょの本棚」があります。',
    sources:[]
  },
  minami: {
    name:'カフェ みなみ', area:'長津田駅', stations:[2],
    address:'横浜市緑区長津田町3016-1', hours:'月〜金曜 10:00〜15:00、日曜 10:00〜12:00',
    intro:'長津田駅から徒歩13分。南長津田団地で、100円の飲み物を楽しみながら世代を超えて交流できる場です。',
    sources:[['みどりいっぽ・カフェ みなみ','https://www.midori-ippo.com/tenpo/tenpo-1153/']]
  },
  tama: {
    official:'https://tama-cafe-nakayama.jimdofree.com/',
    name:'TamaCafe', area:'中山駅', stations:[4],
    address:'横浜市緑区台村町186 1階',
    intro:'中山駅から徒歩4分。かつての寿司店「玉寿司」から一文字を受け継ぎ、2023年からは曜日ごとに異なる運営者がスペースをシェアしています。',
    sources:[
      ['TamaCafe・アクセス','https://tamacafe-nakayama.jimdofree.com/access/'],
      ['紹介文の出典','https://tama-cafe-nakayama.jimdofree.com/']
    ]
  },
  lemon: {
    official:'https://www.flatgarden-yokohama.com/lemongarden',
    name:'多世代交流カフェ レモンの庭', area:'中山駅', stations:[4],
    address:'横浜市緑区中山5-4-7',
    intro:'中山駅から徒歩9分。赤ちゃんも障がいのある子もふらっと立ち寄れる、多世代の居場所です。',
    sources:[['レモンの庭の案内','https://flatgarden-yokohama.com/lemongarden/']]
  },
  kiricafe: {
    official:'https://www.kirigaokaplatform.com/cafe',
    name:'ぷらっとkiricafe', area:'霧が丘', stations:[3,4],
    address:'横浜市緑区霧が丘3-26-1 霧が丘グリーンタウン商店街 205号室',
    operator:'NPO法人霧が丘ぷらっとほーむ', hours:'月・火・木・金曜 9:30〜16:00、土曜 7:00〜9:00',
    intro:'2023年1月に霧が丘グリーンタウン内にオープンした地域のサードプレイスです。世代や国籍を超えて人が集います。',
    sources:[['霧が丘ぷらっとほーむ・カフェの案内','https://kirigaokaplatform.com/cafe/']]
  },
  nostalgia: {
    name:'町カフェ城郷ノスタルジア', area:'小机駅', stations:[5],
    address:'横浜市港北区鳥山町1013', operator:'一般社団法人 居場所づくり濱なかま',
    intro:'2024年1月にオープンしたサードプレイスです。シニアサロン「とりやまの郷」を運営し、地域の団体と一緒にイベントを開いています。',
    sources:[
      ['横浜市港北区の案内','https://www.city.yokohama.lg.jp/kohoku/kusei/kohoku-press/20221130_jonof.html'],
      ['紹介文・所在地の出典','https://machi-ful.net/archives/group/87']
    ]
  }
};
function cafesAt(index) {
  return Object.keys(cafeDetails).filter(id=>cafeDetails[id].stations.includes(index));
}
function cafeLines(cafe) {
  return cafe.stations.map(index=>stationLines(stations[index].name)).join(' ／ ');
}
function cafeLabel(cafe) {
  return cafe.stations.length>1 ? cafe.area+'の'+cafe.name : cafe.name;
}
const $ = (id) => document.getElementById(id);
const conceptButtons = Array.from(document.querySelectorAll('[data-concept]'));
const stationButtons = Array.from(document.querySelectorAll('[data-station]'));
const mapPoints = Array.from(document.querySelectorAll('[data-map-node]'));
const mapSpecial = {
  'tokaido-shinagawa':{name:'品川',code:'東海道新幹線',description:'新横浜・新大阪を結ぶ東海道新幹線の駅。リニア中央新幹線の品川駅と接続する計画。',color:'#66b9ff'},
  'tokaido-shinosaka':{name:'新大阪',code:'東海道新幹線',description:'新横浜・品川とつながる東海道新幹線の駅。将来のリニアとの接続を概念図に表示。',color:'#66b9ff'},
  space:{name:'宇宙つながり共同体',code:'SPACE / CONSORTIUM',description:'宇宙を通じて人と活動をつなぐ構想。橋本HUBと接続する。',color:'#c8dde0',href:'#story',link:'共同体の詳細を見る'},
  shinagawa:{name:'品川',code:'リニア中央新幹線（計画）',description:'品川から神奈川県駅（仮称）を経由する広域鉄道の計画路線。',color:'#f0b971'},
  kanagawa:{name:'神奈川県駅（仮称）',code:'リニア中央新幹線（計画）',description:'橋本駅に近接する計画駅。広域交通とGREEN RAIL BELTの接点となる可能性。',color:'#f0b971',href:'#route',link:'橋本HUBの詳細を見る'},
  shinosaka:{name:'新大阪',code:'リニア中央新幹線（計画）',description:'将来の大阪側の接続先として描いた構想上の地点。中間駅は省略。',color:'#f0b971'}
};
function renderActions(container,key,destination) {
  container.replaceChildren();
  if(destination){
    const route=document.createElement('a');
    route.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(destination);
    route.textContent='Google マップで経路を見る';
    route.target='_blank';
    route.rel='noopener noreferrer';
    container.append(route);
  }
  if(!key) return;
  const back=document.createElement('a');
  back.href='#interactive-map';
  back.textContent='INTERACTIVE MAP';
  back.addEventListener('click',event=>{
    event.preventDefault();
    renderMapSelection(key);
    const point=mapPoints.find(node=>node.dataset.mapNode===key);
    point.focus({preventScroll:true});
    point.scrollIntoView({block:'center',inline:'center'});
  });
  container.append(back);
}

function renderMapSelection(key) {
  const point=mapPoints.find(node=>node.dataset.mapNode===key); if(!point) return;
  const cafe=key.startsWith('cafe-')?cafeDetails[key.slice(5)]:null;
  const index=key.startsWith('station-')?Number(key.slice(8)):null;
  const station=stations[index];
  let data=mapSpecial[key];
  if(cafe){
    data={
      name:cafe.name, code:cafe.area,
      description:cafe.intro,
      color:'#ce752c',href:'#cafe-detail',link:'サードプレイスの詳細を見る'
    };
  }else if(station){
    const names=cafesAt(index).map(id=>cafeLabel(cafeDetails[id]));
    const description=stationBasics[station.name].area+'。';
    data={
      name:station.name,
      code:'NODE '+String(index+1).padStart(2,'0')+' / '+(index===0?'HUB構想':index===4?'実証候補':index===8?'起点':'地域ノード候補'),
      description:description+(names.length?' '+names.join('、')+'を紹介しています。':''),
      color:'#207254',href:'#route',link:'駅の詳細を見る'
    };
  }
  if(!data) return;
  // 狭い画面でも選択地点とラベルをまとめて表示する。
  const viewport=point.closest('.geo-scroll');
  if(viewport.scrollWidth>viewport.clientWidth){
    const bounds=point.getBoundingClientRect();
    viewport.scrollLeft+=bounds.left+bounds.width/2-viewport.getBoundingClientRect().left-viewport.clientWidth/2;
  }
  mapPoints.forEach(node=>node.setAttribute('aria-pressed',String(node===point)));
  const area=$('map-area');area.setAttribute('transform','translate('+point.dataset.x+' '+point.dataset.y+')');area.style.color=data.color;
  $('map-selection-name').textContent=data.name;
  $('map-selection-code').textContent=data.code;
  $('map-selection-description').textContent=data.description;
  const link=$('map-selection-link');
  link.onclick=()=>{
    if(station) selectStation(index,false);
    if(cafe) selectMapPoint(key);
    if(key==='space') selectConcept('consortium',false);
  };link.hidden=!data.href;
  if(data.href){link.setAttribute('href',data.href);link.textContent=data.link;}
}
function selectMapPoint(key){
  if(key.startsWith('cafe-')){
    const id=key.slice(5);
    const indices=cafeDetails[id].stations;
    const current=stationButtons.findIndex(btn=>btn.getAttribute('aria-pressed')==='true');
    selectStation(indices.includes(current)?current:indices[0],false,id);
    renderMapSelection(key);
    $('cafe-detail').focus({preventScroll:true});
    $('cafe-detail').scrollIntoView({behavior:'instant',block:'start'});
    return;
  }
  if(key.startsWith('station-')){
    const index=Number(key.slice(8));
    selectStation(index,false);
    if(index===0)selectConcept('hub',false);
  }else if(key==='space'){
    selectConcept('consortium',false);
  }else if(key==='kanagawa'){
    selectStation(0,false);
    selectConcept('hub',false);
  }
  renderMapSelection(key);
  if(key.startsWith('station-'))$('route').scrollIntoView({behavior:'instant',block:'start'});
}

function selectConcept(key,syncMap=true) {
  const item=concepts[key]; if (!item) return;
  conceptButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.concept===key)));
  $('concept-status').textContent=item.status;
  $('concept-code').textContent=item.code;
  $('concept-title').textContent=item.title;
  $('concept-lead').textContent=item.lead;
  $('concept-body').textContent=item.body;
  $('concept-relation').textContent=item.relation;
  const source=$('concept-source'); source.replaceChildren();
  if(item.source){const link=document.createElement('a');link.textContent=item.source[0];link.href=item.source[1];link.target='_blank';link.rel='noopener noreferrer';link.className='source-link';source.append(link);}
  renderActions($('concept-actions'),key==='hub'?'station-0':key==='consortium'?'space':null,item.destination);
  if(syncMap&&key==='consortium')renderMapSelection('space');
  if(syncMap&&key==='hub'){selectStation(0,false);renderMapSelection('station-0');}
}
function renderSources(id,sources){const box=$(id);box.replaceChildren();sources.forEach(([label,url])=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);});}
function renderStationFacts(name) {
  const info=stationBasics[name];
  $('station-area').textContent=info.area;
  renderSources('station-sources',info.sources);
}

function renderCafe(id) {
  const cafe=cafeDetails[id];
  $('cafe-detail').hidden=!cafe;
  if(!cafe) return;
  $('cafe-area').textContent=cafe.area;
  $('cafe-name').textContent=cafe.name;
  $('cafe-intro').textContent=cafe.intro;
  $('cafe-address').textContent=cafe.address;
  $('cafe-hours-row').hidden=!cafe.hours;
  $('cafe-hours').textContent=cafe.hours||'';
  $('cafe-operator-row').hidden=!cafe.operator;
  $('cafe-operator').textContent=cafe.operator||'';
  renderActions($('cafe-actions'),'cafe-'+id,cafe.address);
  const sources=[...cafe.sources];
  if(cafe.official) sources.push(['公式サイト',cafe.official]);
  renderSources('cafe-sources',sources);
}

function selectStation(index,syncMap=true,cafeId) {
  const item=stations[index]; if (!item) return;
  stationButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.station)===index)));
  $('station-code').textContent='NODE '+String(index+1).padStart(2,'0');
  $('station-name').textContent=item.name;renderStationFacts(item.name);
  renderActions($('station-actions'),'station-'+index,stationBasics[item.name].area+' '+item.name+'駅');
  $('station-role').textContent=item.role;
  const ids=cafesAt(index);
  const places=$('station-place');
  places.hidden=!ids.length;
  places.replaceChildren();
  ids.forEach(id=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cafe-link';
    button.textContent=cafeLabel(cafeDetails[id]);
    button.addEventListener('click',()=>selectMapPoint('cafe-'+id));
    places.append(button);
  });
  renderCafe(cafeId||ids[0]);
  $('hub-link').hidden=item.name!=='橋本';
  if(syncMap)renderMapSelection('station-'+index);
}
conceptButtons.forEach(btn=>btn.addEventListener('click',()=>selectConcept(btn.dataset.concept)));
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

function stationLines(name) {
  return name+'駅の路線・乗り換え：'+stationBasics[name].lines;
}
stationButtons.forEach(btn=>{
  const index=Number(btn.dataset.station);
  btn.addEventListener('click',()=>selectStation(index));
});
document.querySelectorAll('.network-places [data-cafe]').forEach(button=>{
  const id=button.dataset.cafe;
  button.addEventListener('click',()=>selectMapPoint('cafe-'+id));
});
mapPoints.forEach(point=>{
  const key=point.dataset.mapNode;
  const cafe=key.startsWith('cafe-')?cafeDetails[key.slice(5)]:null;
  if(cafe||key.startsWith('station-')){
    const name=cafe?null:stations[Number(key.slice(8))].name;
    const lines=cafe?cafeLines(cafe):stationLines(name);
    if(!cafe) addMapTransfers(point,name);
    point.querySelector('title').textContent+='｜'+lines;
    point.setAttribute('aria-label',point.getAttribute('aria-label')+'。'+lines);
  }
  point.addEventListener('click',()=>selectMapPoint(point.dataset.mapNode));
  point.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();selectMapPoint(point.dataset.mapNode);}
  });
});

$('hub-link').addEventListener('click',()=>{
  selectConcept('hub');
  const hubButton=conceptButtons.find(btn=>btn.dataset.concept==='hub');
  hubButton.focus({preventScroll:true});
  $('story').scrollIntoView({behavior:'instant',block:'start'});
});
selectConcept('consortium',false);
selectStation(4);

// The fragment also targets the static list when JavaScript is unavailable.
function openNewsPlace(){
  const target=document.getElementById(location.hash.slice(1));
  if(target?.matches('.network-places [data-cafe]')) selectMapPoint('cafe-'+target.dataset.cafe);
}
window.addEventListener('hashchange',openNewsPlace);
window.addEventListener('load',openNewsPlace);
$('cafe-news-list').addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#place-"]');
  if(link && link.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey){
    event.preventDefault();
    openNewsPlace();
  }
});

async function loadNews(){
  const cafeIds=new Map(Object.entries(cafeDetails).map(([id,cafe])=>[cafe.name,id]));

  function isPublishable(item){
    if(typeof item?.location!=='string' || !item.location.trim()) return false;
    if(!cafeIds.has(item.location) && item.category!=='イベント・集まり') return false;
    if(!['title','body','date'].every(key=>typeof item[key]==='string' && item[key].trim())) return false;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return false;
    try {
      if(new Date(item.date).toISOString().slice(0,10)!==item.date) return false;
      if(item.sourceUrl==null || item.sourceUrl.trim()==='') return true;
      return ['https:','http:'].includes(new URL(item.sourceUrl).protocol);
    } catch { return false; }
  }

  function appendNewsContent(container,item,content){
    container.append('「'+content+'」');
    if(!item.sourceUrl?.trim()) return;
    const link=document.createElement('a');
    link.href=item.sourceUrl;
    link.textContent='LINK';
    link.target='_blank';
    link.rel='noopener noreferrer';
    const source=item.sourceName || new URL(item.sourceUrl).hostname;
    link.setAttribute('aria-label','LINK：'+item.title+'（出典：'+source+'、新しいタブで開く）');
    container.append(link);
  }

  function renderLatestCafeNews(items){
    const rows=document.createDocumentFragment();
    const remaining=new Set(items.map(item=>item.location));
    // 公開条件を満たす日付降順の一覧から、各サードプレイスの最初の1件を掲載する。
    for(const item of items){
      if(!remaining.delete(item.location)) continue;
      const row=document.createElement('li');
      const time=document.createElement('time');
      time.dateTime=item.date;
      time.textContent=item.date;
      const summary=document.createElement('span');
      appendNewsContent(summary,item,item.title);
      const id=cafeIds.get(item.location);
      row.append(time);
      if(id){
        const link=document.createElement('a');
        link.href='#place-'+id;
        link.textContent=item.location;
        row.append(link);
      }else{
        row.append(item.location);
      }
      row.append(summary);
      rows.append(row);
    }
    if(!rows.childElementCount) throw new Error('No publishable cafe news');
    $('cafe-news-list').replaceChildren(rows);
  }

  try {
    const response=await fetch('news.json?v=places-2',{cache:'no-cache'});
    if(!response.ok) throw new Error(response.status);
    const items=(await response.json()).filter(isPublishable).sort((a,b)=>b.date.localeCompare(a.date));
    renderLatestCafeNews(items);
  } catch {
    $('news-error').hidden=false;
  }
}
loadNews();
