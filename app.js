'use strict';
const concepts = {
  consortium:{
    status:'共同体構想',code:'宇宙の流れ / CONSORTIUM',title:'宇宙つながり共同体',
    lead:'Space Bridge Consortium. — 宇宙をきっかけに市民団体、教育、地域などの人と活動をつなぐ構想。',
    body:'宇宙データや宇宙をめぐる問いを、地上の暮らしや文化、産業、学びに接続する。NASA Space Apps Challengeへの参加・運営などを共同体の活動の一つとして位置づけ、つながりを継続的な取り組みに育てる。',
    relation:'宇宙の交流・学びを継続する接点として、橋本のKANAGAWA Space Villageとの関わりを構想している。施設との公式な連携は未確定。'
  },
  hub:{
    status:'既存施設＋接点構想',code:'SPACE × COMMUNITY / NODE01',title:'KANAGAWA Space Village',
    lead:'神奈川県が2025年12月23日に開設した宇宙関連企業等の交流拠点。橋本駅前のミウィ橋本2階にある。',
    body:'県の拠点は、宇宙関連企業・団体等の交流と共創を促進する施設。GREEN RAIL BELTでは接点のNode01/HUB、宇宙つながり共同体では宇宙の活動を育てる接点候補として位置づけたい。施設利用や連携の可能性は運営側と確認する必要がある。',
    relation:'二つの構想の交差点。宇宙関連活動と地域の居場所ネットワークを、橋本で接続できるかを今後検証する。県の承認・協定・利用確定を示すものではない。',
    source:['神奈川県公式案内（利用対象・登録条件等）','https://www.pref.kanagawa.jp/osirase/0604/spacevillage/index.html']
  },
  origin:{
    status:'構想の原点',code:'地域の流れ / 2018',title:'GREEN LABEL',
    lead:'2018年のGREEN LABEL「一帯一路構想」が、GREEN RAIL BELTの原点。',
    body:'鉄道沿線を軸に地域を捉え、離れた拠点と生活圏を関係づける考え方を、居場所づくりの視点から再構成する。',
    relation:'鉄道をつなぐ構想から、鉄道沿線の居場所と人をつなぐ構想へ。GREEN RAIL BELTでは橋本から関内までの9駅のネットワークに焦点を当てる。'
  },
  belt:{
    status:'地域ネットワーク構想',code:'地域の流れ / NETWORK',title:'GREEN RAIL BELT',
    lead:'沿線の既存・新設の居場所を、9駅を軸にネットワーク化する構想。',
    body:'暮らしの中にある居場所、そこで活動する人、そして地域間の回遊。施設の新設を前提とせず、既存の場所の発見・可視化・緩やかな接続を重視する。',
    relation:'GREEN LABELの一帯一路構想を、沿線の居場所と人をつなぐ実装へ更新。HUBである橋本のNode01で宇宙の構想との接点を持つ。'
  }
};
const stations = [
  {name:'橋本',role:'Node01 / HUB構想',description:'GREEN RAIL BELTのHUBノードであり、宇宙つながり共同体の接点候補。橋本駅前のKANAGAWA Space Villageとの関係を検討する。ただし、施設の利用・協働は未確定。',question:'宇宙をきっかけとする交流と、地域の居場所ネットワークを無理なく接続できるか。'},
  {name:'町田',role:'地域ノード候補',description:'町田駅周辺もネットワークの対象に含め、自治体の境界を越えて居場所や人をつなぐ可能性を検討する。',question:'自治体を越えた緩やかな関係づくりは成立するか。'},
  {name:'長津田',role:'地域ノード候補',description:'長津田駅周辺の既存の交流拠点や活動の場を探し、他の沿線ノードへの接続方法を検討する。',question:'沿線の複数地域をまたいだ交流の起点になれるか。'},
  {name:'十日市場',role:'地域ノード候補',description:'十日市場駅周辺の生活圏にある居場所を探索し、中山や長津田などのノードとの情報交換の可能性を考える。',question:'隣接する生活圏で、活動や居場所を紹介し合えるか。'},
  {name:'中山',role:'スモールスタート候補',description:'中山周辺の既存の居場所を調べ、運営者の意向や使い方を確認する。地域の居場所をつなぐ小さなネットワーク実証の候補。',question:'異なる居場所の情報をつなぐと、人が次の場所を知り、訪れるきっかけが生まれるか。'},
  {name:'小机',role:'地域ノード候補',description:'小机駅周辺で日常生活に近い居場所や小規模な集まりを探し、緩やかな接続の可能性を考える。',question:'普段の暮らしの中にある場を無理なく見つけられるか。'},
  {name:'新横浜',role:'地域ノード候補',description:'東海道新幹線の品川・新大阪方面との接点。新横浜駅周辺の居場所について、地域住民だけでなく他地域から来る人との接点になり得るかを調べる。',question:'立ち寄りやすさと継続的な地域交流を両立できるか。'},
  {name:'横浜',role:'地域ノード候補',description:'横浜駅周辺で、沿線の他地域から来る人が立ち寄れる交流の場や既存の活動を調べる。',question:'他の地域へ向かう人の入口となれるか。'},
  {name:'関内',role:'起点ノード',description:'GREEN RAIL BELTの起点。関内周辺の既存の居場所を発見し、地域を訪れる人とそこで活動する人をつなぐ可能性を調べる。',question:'地域活動の情報を他の沿線ノードに共有できるか。'}
];
const networkPlaces = [
  {
    "station": "小机",
    "place": "小机エリアのコミュニティカフェ（掲載調整中）",
    "status": "provisional",
    "consent": "pending"
  },
  {
    "station": "中山",
    "place": "中山エリアのコミュニティカフェ（掲載調整中）",
    "status": "provisional",
    "consent": "pending"
  },
  {
    "station": "十日市場",
    "place": "十日市場エリアのコミュニティカフェ（掲載調整中）",
    "status": "provisional",
    "consent": "pending"
  }
];
const stationBasics = {"橋本": {"area": "神奈川県相模原市緑区", "lines": "JR横浜線・相模線、京王相模原線、リニア（神奈川県駅・建設中）", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.keio.co.jp/train/station/ko45_hashimoto/"]]}, "町田": {"area": "東京都町田市", "lines": "JR横浜線、小田急小田原線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.odakyu.jp/station/machida/"]]}, "長津田": {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、東急田園都市線・こどもの国線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.tokyu.co.jp/area/nagatsuta/station/"]]}, "十日市場": {"area": "神奈川県横浜市緑区", "lines": "JR横浜線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]}, "中山": {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、横浜市営地下鉄グリーンライン", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.city.yokohama.lg.jp/kotsu/sub/norikata/eki.html"]]}, "小机": {"area": "神奈川県横浜市港北区", "lines": "JR横浜線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]}, "新横浜": {"area": "神奈川県横浜市港北区", "lines": "JR横浜線・東海道新幹線、横浜市営地下鉄ブルーライン、東急新横浜線・相鉄新横浜線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.tokyu.co.jp/area/shin-yokohama/station/"]]}, "横浜": {"area": "神奈川県横浜市西区", "lines": "JR各線、東急東横線、京急本線、相鉄本線、横浜市営地下鉄ブルーライン、みなとみらい線", "sources": [["JR東日本・駅情報", "https://www.jreast.co.jp/estation/station/info.aspx?StationCD=1638"], ["JR東日本・路線案内", "https://www.jreast.co.jp/estation/stations/1638.html"], ["東急・乗換路線案内", "https://www.tokyu.co.jp/area/yokohama/station/"]]}, "関内": {"area": "神奈川県横浜市中区", "lines": "JR根岸線、横浜市営地下鉄ブルーライン", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.city.yokohama.lg.jp/kotsu/sub/norikata/eki.html"]]}};
const cafeDetails = {
  "十日市場": {
    "name": "十日市場エリアのコミュニティカフェ（掲載調整中）",
    "operator": "",
    "address": "",
    "intro": "店舗情報は運営者の承諾後に掲載します。地図の印はエリアを示し、店舗の所在地とは異なります。",
    "sources": []
  },
  "中山": {
    "name": "中山エリアのコミュニティカフェ（掲載調整中）",
    "address": "",
    "intro": "店舗情報は運営者の承諾後に掲載します。地図の印はエリアを示し、店舗の所在地とは異なります。",
    "sources": [],
    "operator": ""
  },
  "小机": {
    "name": "小机エリアのコミュニティカフェ（掲載調整中）",
    "operator": "",
    "address": "",
    "intro": "店舗情報は運営者の承諾後に掲載します。地図の印はエリアを示し、店舗の所在地とは異なります。",
    "sources": []
  }
};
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
function renderMapSelection(key) {
  const point=mapPoints.find(node=>node.dataset.mapNode===key); if(!point) return;
  const isCafe=key.startsWith('cafe-');
  const index=isCafe?Number(key.slice(5)):key.startsWith('station-')?Number(key.slice(8)):null;
  const station=index!==null?stations[index]:null;
  const data=station?{
    name:station.name,
    code:'NODE '+String(index+1).padStart(2,'0')+' / '+(index===0?'HUB構想':index===4?'実証候補':index===8?'起点':'地域ノード候補'),
    description:index===0?'宇宙つながり共同体と地域ネットワークが交差するHUB・接点候補。':index===4?'周辺の生活圏にある居場所をつなぐ小規模実証の候補。':station.description,
    color:'#207254',href:'#route',link:'駅の詳細を見る'
  }:mapSpecial[key];
  if(!data) return;
  if(isCafe){data.name=cafeDetails[station.name].name;data.code='NODE '+String(index+1).padStart(2,'0')+' / '+station.name;data.description=cafeDetails[station.name].intro;data.color='#ce752c';data.href='#cafe-detail';data.link='カフェの詳細を見る';}
  mapPoints.forEach(node=>node.setAttribute('aria-pressed',String(node===point)));
  const area=$('map-area');area.setAttribute('transform','translate('+point.dataset.x+' '+point.dataset.y+')');area.style.color=data.color;
  $('map-lines').hidden=!station;
  $('map-lines').textContent=station?stationLines(station.name):'';
  $('map-selection-name').textContent=data.name;
  $('map-selection-code').textContent=data.code;
  const place=station&&networkPlaces.find(place=>place.station===station.name);
  $('map-selection-description').textContent=data.description+(place&&!isCafe?' 先行仮登録：'+place.place+'。':'');
  const link=$('map-selection-link');link.hidden=!data.href;
  if(data.href){link.setAttribute('href',data.href);link.textContent=data.link;}
}
function selectMapPoint(key){
  if(key.startsWith('cafe-')){selectStation(Number(key.slice(5)),false);renderMapSelection(key);$('cafe-detail').scrollIntoView({behavior:'instant',block:'start'});return;}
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
  if(syncMap&&key==='consortium')renderMapSelection('space');
  if(syncMap&&key==='hub'){selectStation(0,false);renderMapSelection('station-0');}
}
function renderSources(id,sources){const box=$(id);box.replaceChildren();sources.forEach(([label,url])=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);});}
function renderStationFacts(name){const info=stationBasics[name];$('station-area').textContent=info.area;$('station-lines').textContent=info.lines;renderSources('station-sources',info.sources);const cafe=cafeDetails[name];$('cafe-detail').hidden=!cafe;if(cafe){$('cafe-lines').textContent=stationLines(name);$('cafe-address').parentElement.hidden=!cafe.address;$('cafe-sources').hidden=!cafe.sources.length;$('cafe-name').textContent=cafe.name;$('cafe-intro').textContent=cafe.intro;$('cafe-address').textContent=cafe.address;$('cafe-operator-row').hidden=!cafe.operator;$('cafe-operator').textContent=cafe.operator||'';renderSources('cafe-sources',cafe.sources);}}
function selectStation(index,syncMap=true) {
  const item=stations[index]; if (!item) return;
  stationButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.station)===index)));
  $('station-code').textContent='NODE '+String(index+1).padStart(2,'0');
  $('station-name').textContent=item.name;renderStationFacts(item.name);
  $('station-role').textContent=item.role;
  $('station-description').textContent=item.description;
  const place=networkPlaces.find(place=>place.station===item.name);
  $('station-place').hidden=!place;
  $('station-place').textContent=place?'先行仮登録：'+place.place:'';
  $('station-question').textContent='検証の問い：'+item.question;
  $('hub-link').hidden=item.name!=='橋本';
  if(syncMap)renderMapSelection('station-'+index);
}
conceptButtons.forEach(btn=>btn.addEventListener('click',()=>selectConcept(btn.dataset.concept)));
function stationLines(name) {
  return name+'駅の路線・乗り換え：'+stationBasics[name].lines;
}
stationButtons.forEach(btn=>{
  const index=Number(btn.dataset.station);
  const {name}=stations[index];
  btn.title=stationLines(name);
  const card=document.createElement('div');
  const heading=document.createElement('dt');
  const lines=document.createElement('dd');
  heading.textContent=name+'駅';
  lines.textContent=stationBasics[name].lines;
  lines.id='lines-'+index;
  btn.setAttribute('aria-describedby',lines.id);
  card.append(heading,lines);
  $('transfer-list').append(card);
  btn.addEventListener('click',()=>selectStation(index));
});
document.querySelectorAll('.network-places li').forEach(item=>{
  const place=networkPlaces.find(p=>item.textContent.startsWith(p.station));
  if(place){
    const lines=document.createElement('span');
    lines.className='place-lines';
    lines.textContent=stationLines(place.station);
    item.append(lines);
  }
});
mapPoints.forEach(point=>{
  const match=point.dataset.mapNode.match(/^(?:station|cafe)-(\d+)$/);
  if(match){
    const lines=stationLines(stations[Number(match[1])].name);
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
selectConcept('belt');
selectStation(4);
