'use strict';
const concepts = {
  consortium:{
    status:'共同体構想',code:'宇宙の流れ / CONSORTIUM',title:'宇宙つながり共同体',
    lead:'Space Bridge Consortium. — 宇宙をきっかけに市民団体、教育、地域などの人と活動をつなぐ構想。',
    body:'宇宙データや宇宙をめぐる問いを、地上の暮らしや文化、産業、学びに接続する。NASA Space Apps Challengeへの参加・運営などを共同体の活動の一つとして位置づけ、つながりを継続的な取り組みに育てる。',
    relation:'宇宙の交流・学びを継続する接点として、橋本のKANAGAWA Space Villageとの関わりを構想している。施設との公式な連携は未確定。'
  },
  hub:{
    destination:'ミウィ橋本 相模原市緑区',
    status:'既存施設＋接点構想',code:'SPACE × COMMUNITY / NODE01',title:'KANAGAWA Space Village',
    lead:'神奈川県が2025年12月23日に開設した宇宙関連企業等の交流拠点。橋本駅前のミウィ橋本2階にある。',
    body:'県の拠点は、宇宙関連企業・団体等の交流と共創を促進する施設。GREEN RAIL BELTでは接点のNode01/HUB、宇宙つながり共同体では宇宙の活動を育てる接点候補として位置づけたい。施設利用や連携の可能性は運営側と確認する必要がある。',
    relation:'二つの構想の交差点。宇宙関連活動と地域の居場所ネットワークを、橋本でつなぐ構想。県の承認・協定・利用確定を示すものではない。',
    source:['神奈川県公式案内（利用対象・登録条件等）','https://www.pref.kanagawa.jp/osirase/0604/spacevillage/index.html']
  },
  origin:{
    status:'構想の原点',code:'地域の流れ / 2018',title:'GREEN LABEL',
    lead:'2018年のGREEN LABEL「一帯一路構想」が、GREEN RAIL BELTの原点。',
    body:'鉄道沿線を軸に地域を捉え、離れたサードプレイスと生活圏を関係づける考え方を、居場所づくりの視点から再構成する。',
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
  {name:'長津田',role:'地域ノード候補',description:'長津田駅周辺の既存のサードプレイスや活動の場を探し、他の沿線ノードへの接続方法を検討する。',question:'沿線の複数地域をまたいだ交流の起点になれるか。'},
  {name:'十日市場',role:'地域ノード候補',description:'十日市場駅周辺の生活圏にある居場所を探索し、中山や長津田などのノードとの情報交換の可能性を考える。',question:'隣接する生活圏で、活動や居場所を紹介し合えるか。'},
  {name:'中山',role:'スモールスタート候補',description:'中山周辺の既存の居場所を調べ、運営者の意向や使い方を確認する。地域の居場所をつなぐ小さなネットワーク実証の候補。',question:'異なる居場所の情報をつなぐと、人が次の場所を知り、訪れるきっかけが生まれるか。'},
  {name:'小机',role:'地域ノード候補',description:'小机駅周辺で日常生活に近い居場所や小規模な集まりを探し、緩やかな接続の可能性を考える。',question:'普段の暮らしの中にある場を無理なく見つけられるか。'},
  {name:'新横浜',role:'地域ノード候補',description:'東海道新幹線の品川・新大阪方面との接点。新横浜駅周辺の居場所について、地域住民だけでなく他地域から来る人との接点になり得るかを調べる。',question:'立ち寄りやすさと継続的な地域交流を両立できるか。'},
  {name:'横浜',role:'地域ノード候補',description:'横浜駅周辺で、沿線の他地域から来る人が立ち寄れる交流の場や既存の活動を調べる。',question:'他の地域へ向かう人の入口となれるか。'},
  {name:'関内',role:'起点ノード',description:'GREEN RAIL BELTの起点。関内周辺の既存の居場所を発見し、地域を訪れる人とそこで活動する人をつなぐ可能性を調べる。',question:'地域活動の情報を他の沿線ノードに共有できるか。'}
];
const linearStation={name:'神奈川県駅',line:'リニア中央新幹線',status:'建設中'};
const stationBasics = {
  橋本: {"area": "神奈川県相模原市緑区", "lines": `JR横浜線・相模線、京王相模原線。${linearStation.status}（乗換不可）：${linearStation.line}「${linearStation.name}（仮称）」`, construction:linearStation, "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.keio.co.jp/train/station/ko45_hashimoto/"]]},
  町田: {"area": "東京都町田市", "lines": "JR横浜線、小田急小田原線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.odakyu.jp/station/machida/"]]},
  長津田: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、東急田園都市線・こどもの国線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.tokyu.co.jp/area/nagatsuta/station/"]]},
  十日市場: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線（他路線への乗り換えなし）", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  中山: {"area": "神奈川県横浜市緑区", "lines": "JR横浜線、横浜市営地下鉄グリーンライン", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.city.yokohama.lg.jp/kotsu/sub/norikata/eki.html"]]},
  小机: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線（他路線への乗り換えなし）", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"]]},
  新横浜: {"area": "神奈川県横浜市港北区", "lines": "JR横浜線・東海道新幹線、横浜市営地下鉄ブルーライン、東急新横浜線・相鉄新横浜線", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.tokyu.co.jp/area/shin-yokohama/station/"]]},
  横浜: {"area": "神奈川県横浜市西区", "lines": "JR東海道線・横須賀線・京浜東北線・根岸線・湘南新宿ライン（横浜線・上野東京ライン直通あり）、東急東横線、京急本線、相鉄本線、横浜市営地下鉄ブルーライン、みなとみらい線", "sources": [["JR東日本・駅情報", "https://www.jreast.co.jp/estation/station/info.aspx?StationCD=1638"], ["JR東日本・路線案内", "https://www.jreast.co.jp/estation/stations/1638.html"], ["東急・乗換路線案内", "https://www.tokyu.co.jp/area/yokohama/station/"]]},
  関内: {"area": "神奈川県横浜市中区", "lines": "JR根岸線（京浜東北線・横浜線直通あり）、横浜市営地下鉄ブルーライン", "sources": [["JR東日本・所在地／路線資料", "https://www.jreast.co.jp/id/company/csr/barrier_free/pdf/barrier_free2022_station.pdf#page=9"], ["鉄道事業者の駅・路線案内", "https://www.city.yokohama.lg.jp/kotsu/sub/norikata/eki.html"]]}
};
const cafeDetails = {
  yorimichi: {
    name:'コミュニティカフェより道', area:'橋本駅', stations:[0],
    address:'相模原市緑区元橋本町2-33', hours:'火曜 13:30〜16:00',
    category:'サードプレイス', tags:['カフェ','居場所'],
    intro:'元橋本町で火曜日に開かれる、世代や属性を超えて交流できる居場所です。',
    sources:[['相模原市社会福祉協議会・橋本地区','https://www.sagamihara-shakyo.or.jp/hashimoto/']]
  },
  makiba: {
    name:'まきばカフェ', area:'橋本駅', stations:[0],
    address:'相模原市中央区小山3-31-3',
    category:'サードプレイス', tags:['カフェ','送迎相談'],
    intro:'赤ちゃんから高齢の方までくつろげる、小山のサードプレイスです。橋本駅からの送迎も相談できます。',
    sources:[['まきばカフェの案内','https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7/']]
  },
  hidamari: {
    name:'陽だまりカフェ', area:'町田方面', stations:[1],
    address:'町田市成瀬台3-8-1', hours:'月〜金曜 9:00〜17:00',
    category:'サードプレイス', tags:['カフェ','多世代交流'],
    intro:'町田市成瀬台で多世代が交流するサードプレイスです。「きんじょの本棚」があります。',
    sources:[['成瀬台・陽だまりカフェの案内','https://www.narusedai1234.com/shop/陽だまりカフェ/']]
  },
  minami: {
    name:'カフェ みなみ', area:'長津田駅', stations:[2],
    address:'横浜市緑区長津田町3016-1', hours:'月〜金曜 10:00〜15:00、日曜 10:00〜12:00',
    category:'サードプレイス', tags:['カフェ','多世代交流'],
    intro:'長津田駅から徒歩13分。南長津田団地で、100円の飲み物を楽しみながら世代を超えて交流できる場です。',
    sources:[['みどりいっぽ・カフェ みなみ','https://www.midori-ippo.com/tenpo/tenpo-1153/']]
  },
  tama: {
    name:'TamaCafe', area:'中山駅', stations:[4],
    address:'横浜市緑区台村町186 1階',
    category:'サードプレイス', tags:['カフェ','曜日別運営'],
    intro:'中山駅から徒歩4分。かつての寿司店「玉寿司」から一文字を受け継ぎ、2023年からは曜日ごとに異なる運営者がスペースをシェアしています。',
    sources:[
      ['TamaCafe・アクセス','https://tamacafe-nakayama.jimdofree.com/access/'],
      ['紹介文の出典','https://tama-cafe-nakayama.jimdofree.com/']
    ]
  },
  lemon: {
    name:'多世代交流カフェ レモンの庭', area:'中山駅', stations:[4],
    address:'横浜市緑区中山5-4-7',
    category:'サードプレイス', tags:['カフェ','居場所'],
    intro:'中山駅から徒歩9分。赤ちゃんも障がいのある子もふらっと立ち寄れる、多世代の居場所です。',
    sources:[['レモンの庭の案内','https://flatgarden-yokohama.com/lemongarden/']]
  },
  kiricafe: {
    name:'ぷらっとkiricafe', area:'霧が丘', stations:[3,4],
    address:'横浜市緑区霧が丘3-26-1 霧が丘グリーンタウン商店街 205号室',
    operator:'NPO法人霧が丘ぷらっとほーむ', hours:'月・火・木・金曜 9:30〜16:00、土曜 7:00〜9:00',
    category:'サードプレイス', tags:['カフェ','多世代交流'],
    intro:'2023年1月に霧が丘グリーンタウン内にオープンした地域のサードプレイスです。世代や国籍を超えて人が集います。',
    sources:[['霧が丘ぷらっとほーむ・カフェの案内','https://kirigaokaplatform.com/cafe/']]
  },
  nostalgia: {
    name:'町カフェ城郷ノスタルジア', area:'小机駅', stations:[5],
    address:'横浜市港北区鳥山町1013', operator:'一般社団法人 居場所づくり濱なかま',
    category:'サードプレイス', tags:['カフェ','シニアサロン'],
    intro:'2024年1月にオープンしたサードプレイスです。シニアサロン「とりやまの郷」を運営し、地域の団体と一緒にイベントを開いています。',
    sources:[
      ['横浜市港北区の案内','https://www.city.yokohama.lg.jp/kohoku/kusei/kohoku-press/20221130_jonof.html'],
      ['紹介文・所在地の出典','https://machi-ful.net/archives/group/87']
    ]
  }
};
const categories=['サードプレイス','イベント・集まり','お知らせ','情報源'];
const sourceRegistry=[{
  category:'情報源', tags:['コミュニティカフェ','居場所','イベント・セミナー','全国ネットワーク'],
  title:'全国コミュニティカフェ・ネットワーク（コミカフェ・ネット）',
  body:'公益社団法人長寿社会文化協会（WAC）が運営するブログ。地域の「たまり場」「居場所」であるコミュニティカフェの情報を交換し、ゆるやかな全国ネットワークづくりを目指しています。イベント・セミナー情報、コミカフェ紹介、講座案内を掲載しています。',
  sourceUrl:'https://blog.canpan.info/com-cafe/'
}];

const sources=sourceRegistry.map(item=>({category:'情報源',tags:[],...item}));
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
  back.textContent='地図で位置を見る';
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
    const description=index===0?'宇宙つながり共同体と地域ネットワークが交差するHUB・接点候補。':index===4?'周辺の生活圏にある居場所をつなぐ小規模実証の候補。':station.description;
    data={
      name:station.name,
      code:'NODE '+String(index+1).padStart(2,'0')+' / '+(index===0?'HUB構想':index===4?'実証候補':index===8?'起点':'地域ノード候補'),
      description:description+(names.length?' '+names.join('、')+'を紹介しています。':''),
      color:'#207254',href:'#route',link:'駅の詳細を見る'
    };
  }
  if(!data) return;
  mapPoints.forEach(node=>node.setAttribute('aria-pressed',String(node===point)));
  const area=$('map-area');area.setAttribute('transform','translate('+point.dataset.x+' '+point.dataset.y+')');area.style.color=data.color;
  $('map-lines').hidden=!station&&!cafe;
  $('map-lines').textContent=cafe?cafeLines(cafe):station?stationLines(station.name):'';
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
  $('station-lines').textContent=info.lines;
  renderSources('station-sources',info.sources);
}

function renderCafe(id) {
  const cafe=cafeDetails[id];
  $('cafe-detail').hidden=!cafe;
  if(!cafe) return;
  $('cafe-area').textContent=cafe.area;
  $('cafe-lines').textContent=cafeLines(cafe);
  $('cafe-name').textContent=cafe.name;
  $('cafe-intro').textContent=cafe.intro;
  $('cafe-address').textContent=cafe.address;
  $('cafe-hours-row').hidden=!cafe.hours;
  $('cafe-hours').textContent=cafe.hours||'';
  $('cafe-operator-row').hidden=!cafe.operator;
  $('cafe-operator').textContent=cafe.operator||'';
  renderActions($('cafe-actions'),'cafe-'+id,cafe.address);
  renderSources('cafe-sources',cafe.sources);
}

function selectStation(index,syncMap=true,cafeId) {
  const item=stations[index]; if (!item) return;
  stationButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.station)===index)));
  $('station-code').textContent='NODE '+String(index+1).padStart(2,'0');
  $('station-name').textContent=item.name;renderStationFacts(item.name);
  renderActions($('station-actions'),'station-'+index,stationBasics[item.name].area+' '+item.name+'駅');
  $('station-role').textContent=item.role;
  $('station-description').textContent=item.description;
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
  $('station-question').textContent=item.question;
  $('hub-link').hidden=item.name!=='橋本';
  if(syncMap)renderMapSelection('station-'+index);
}
conceptButtons.forEach(btn=>btn.addEventListener('click',()=>selectConcept(btn.dataset.concept)));
// 駅詳細と同じ路線情報から、横浜線本線と直通の注記を除いて改行する。
function mapTransferRows(name){
  const {lines,construction}=stationBasics[name];
  const [service]=lines.split('。');
  const rows=service.replace(/（[^）]*）/g,'')
    .replace(/^JR横浜線・/,'JR').replace(/^JR横浜線、?/,'')
    .split('、').filter(Boolean)
    .flatMap(group=>group.split(/・(?=京浜東北線|湘南新宿ライン|相鉄新横浜線)/))
    .flatMap(group=>group.replace('横浜市営地下鉄','横浜市営地下鉄\n').split('\n'));
  if(construction){
    rows.push(`${construction.name}（${construction.line}・${construction.status}）`);
  }
  return rows;
}

function addMapTransfers(point,name){
  const label=point.querySelector('.geo-label');
  mapTransferRows(name).forEach((row,index)=>{
    const text=document.createElementNS(label.namespaceURI,'text');
    text.setAttribute('class','geo-label map-transfer');
    text.setAttribute('x',label.getAttribute('x'));
    text.setAttribute('y',Number(label.getAttribute('y'))+24*(index+1));
    text.textContent=row;
    point.append(text);
  });
}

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
document.querySelectorAll('.network-places [data-cafe]').forEach(button=>{
  const id=button.dataset.cafe;
  const lines=document.createElement('span');
  lines.className='place-lines';
  lines.textContent=cafeLines(cafeDetails[id]);
  button.after(lines);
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
selectConcept('belt');
selectStation(4);

async function loadNews(){
  const filter=$('news-filter');
  const list=$('news-list');
  const cafeNames=Object.values(cafeDetails).map(cafe=>cafe.name);
  const locations=['サイト更新','KANAGAWA Space Village',...cafeNames];
  for(const name of locations) filter.add(new Option(name,name));

  function isPublishable(item){
    if(!locations.includes(item?.location)) return false;
    if(!['title','body','date','sourceUrl'].every(key=>typeof item[key]==='string' && item[key].trim())) return false;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return false;
    try {
      return ['https:','http:'].includes(new URL(item.sourceUrl).protocol)
        && new Date(item.date).toISOString().slice(0,10)===item.date;
    } catch { return false; }
  }

  function renderLatestCafeNews(items){
    const latest=$('cafe-news-list');
    const remaining=new Set(cafeNames);
    // 公開条件を満たす日付降順の一覧から、各サードプレイスの最初の1件を掲載する。
    for(const item of items){
      if(!remaining.delete(item.location)) continue;
      const row=document.createElement('li');
      const time=document.createElement('time');
      time.dateTime=item.date;
      time.textContent=item.date;
      const link=document.createElement('a');
      link.href=item.sourceUrl;
      link.textContent=item.title+'（出典：'+(item.sourceName || new URL(item.sourceUrl).hostname)+'）';
      row.append(time,item.location,link);
      latest.append(row);
    }
    $('cafe-news').hidden=!latest.childElementCount;
  }

  const category=$('category');
  const tag=$('tag');
  for(const value of categories) category.add(new Option(value,value));

  function card(item){
    const article=document.createElement('article');
    const badges=document.createElement('div');
    badges.className='badges';
    for(const label of [item.category,...item.tags]){
      const badge=document.createElement('span');
      badge.textContent=label;
      badges.append(badge);
    }
    article.append(badges);
    if(item.location){
      const meta=document.createElement('div');
      if(item.date){
        const time=document.createElement('time');
        time.dateTime=item.date;
        time.textContent=item.date;
        meta.append(time,'　');
      }
      meta.append(item.area || item.location);
      article.append(meta);
    }
    const title=document.createElement('h3');
    title.textContent=item.title;
    const body=document.createElement('p');
    body.textContent=item.body;
    article.append(title,body);
    if(item.placeId){
      const button=document.createElement('button');
      button.className='text-button';
      button.textContent='詳細を見る';
      button.setAttribute('aria-label',item.title+'の詳細を見る');
      button.onclick=()=>selectMapPoint('cafe-'+item.placeId);
      article.append(button);
    }else{
      const link=document.createElement('a');
      link.href=item.sourceUrl;
      link.textContent=item.category==='情報源'?'ブログを開く':'出典：'+(item.sourceName || new URL(item.sourceUrl).hostname);
      article.append(link);
    }
    return article;
  }

  $('source-list').replaceChildren(...sources.map(card));
  const places=Object.entries(cafeDetails).map(([placeId,place])=>({
    category:'サードプレイス',tags:[],...place,placeId,
    location:place.name,title:place.name,body:place.intro
  }));

  function render(items){
    // 旧形式のうち、イベントの案内と確認できた記事だけを分類する。
    const news=items.map(item=>{
      const event=(item.location==='ぷらっとkiricafe' && item.title==='kiricafeカレンダー2026年12月')
        || (item.location==='KANAGAWA Space Village' && item.title==='2026年9月・10月開催のイベント');
      return {category:event?'イベント・集まり':'お知らせ',tags:event?['開催案内']:[],...item};
    });
    const entries=[...news,...places,...sources];
    const tags=new Set(entries.flatMap(item=>item.tags));
    for(const value of tags) tag.add(new Option(value,value));

    function update(){
      const matches=entries.filter(item=>
        (!filter.value || item.location===filter.value) &&
        (!category.value || category.value===item.category) &&
        (!tag.value || item.tags.includes(tag.value)));
      list.replaceChildren(...matches.map(card));
      $('count').textContent=matches.length?matches.length+'件 / 全'+entries.length+'件':'0件：該当する情報はありません。';
    }
    for(const control of [filter,category,tag]) control.addEventListener('change',update);
    update();
  }

  try {
    const response=await fetch('news.json');
    if(!response.ok) throw new Error(response.status);
    const items=(await response.json()).filter(isPublishable).sort((a,b)=>b.date.localeCompare(a.date));
    renderLatestCafeNews(items);
    render(items);
  } catch {
    render([]);
    $('news-error').hidden=false;

  }
}
loadNews();

const CALENDAR_EMBED_URL = '';
function mountCalendar(panel) {
  if(!CALENDAR_EMBED_URL) return;
  const frame=document.createElement('iframe');
  frame.title='GREEN RAIL BELT 沿線の予定';
  frame.loading='lazy';
  frame.src=CALENDAR_EMBED_URL;
  panel.replaceChildren(frame);
}
document.querySelectorAll('[data-calendar]').forEach(mountCalendar);
