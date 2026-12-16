# GREEN RAIL BELT

GitHub Pages 公開 URL は https://codeforhodogaya.github.io/green-rail-belt/ です。main ブランチのルートから配信します。

ChatGPT Sites 第12版（7465d67c46aa68c1bc1dbbc23dc0d65116892d9e）を基にした静的サイトです。ビルド、環境変数、外部 API は不要です。出典リンクの閲覧にはインターネット接続が必要です。

- index.html に本文、操作可能な SVG 地図、駅一覧、施設詳細、お知らせの初期表示があります。
- style.css が画面幅ごとのレイアウトを定義します。幅1000px以下では駅と施設を選べる縦の路線図に切り替わります。
- app.js に駅の情報、路線図の生成、詳細の選択、お知らせの更新処理があります。
- area-map.png は SVG 地図を選択表示なしで書き出した参照用の概略地図です。
- map-coordinates.json は駅とサードプレイスの座標資料です。

## サードプレイスの掲載方針と出典

GREEN RAIL BELT は沿線の既存のサードプレイスを独自に調べ、運営者の事前許諾を掲載の条件とせず、実名で紹介します。各施設の参加や連携は別途確認します。

| 駅・エリア | 名称と住所の出典 | 地図の表示 |
| --- | --- | --- |
| 橋本駅 | [コミュニティカフェより道](https://www.sagamiharashishakyo.or.jp/activity/chikushakyo/hashimoto/index.html) | 所在地 |
| 橋本駅 | [まきばカフェ](https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7/) | 所在地 |
| 町田方面 | [陽だまりカフェ](https://narusedai1234.com/) | 所在地 |
| 長津田駅 | カフェ みなみ（みどりいっぽの既存資料。現在のページは未確認） | 所在地 |
| 霧が丘（十日市場・中山） | [ぷらっとkiricafe](https://www.kirigaokaplatform.com/cafe) | 所在地 |
| 中山駅 | [TamaCafe](https://tama-cafe-nakayama.jimdofree.com/) | 所在地 |
| 中山駅 | [多世代交流カフェ レモンの庭](https://www.flatgarden-yokohama.com/lemongarden) | 所在地 |
| 小机駅 | [町カフェ城郷ノスタルジア](https://machi-ful.net/archives/group/87) | 所在地 |

橙色のひし形はサードプレイス8件の所在地です。より道、まきばカフェ、陽だまりカフェ、カフェ みなみ、レモンの庭の座標は2026年12月15日の殿承認済み指定値です。残る3件は第12版の dist/map-coordinates.json の座標を維持しています。

## お知らせ

ジェット・アローン（OpenAI dot）が週1回、各サードプレイスの公式情報の更新を検知し、みぜが裏取りします。殿の承認後にGitHubへ反映します。自動更新は行いません。

news.json に location（一覧の施設名）、date（YYYY-MM-DD）、title、body を記入します。sourceUrl は HTTP または HTTPS の記事 URL、sourceName は掲載元です。公式出典を確認した内容のみ掲載します。施設ごとの最新1件を日付降順に表示し、同日はファイル順です。施設名からその施設の詳細を開き、記事名から掲載元を別タブで開きます。記事 URL がない場合はタイトルにリンクを付けません。

更新時は index.html の cafe-news-list にも最新記事を反映します。HTML とスクリプトの互換性が変わる場合は参照 URL の v を更新します。

## サードプレイス情報の更新

- index.html の施設ごとの details に名称、駅またはエリア、紹介文、住所、経路を記載します。時間や運営者は確認できた場合に追加します。
- 施設または運営者のページと確認できた場合に限り、公式サイトを1件掲載します。まきばカフェ、陽だまりカフェ、ぷらっとkiricafe、TamaCafe、レモンの庭の5件は公式サイトを確認済みです。
- details の id は place-施設ID、data-cafe は施設IDです。data-stations は橋本を 0 とする駅番号で、複数の駅は空白で区切ります。小画面の路線図には最初の駅で一度だけ掲載し、各駅の詳細には該当施設をすべて表示します。
- 地図の data-map-node は cafe-施設ID にします。地図の表示名、読み上げラベル、件数も確認します。
- map-coordinates.json の cafes は表示名、緯度、経度、駅の配列番号（複数の場合は配列）、ラベル座標の資料です。地図を変更した場合は SVG と area-map.png の両方を更新します。乗り換え表示の描画後、選択表示を外し、地図の凡例（.map-key）を表示して #hero-map を 1200×990、倍率2で書き出し、画像リンクの v を更新します。

## ローカル確認

green-rail-belt ディレクトリの親で次のコマンドを実行し、http://127.0.0.1:8000/green-rail-belt/ を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Chromium の 1440×900 と 390×844（タッチ操作のエミュレーション）で、9駅、施設8件、最新記事、公式サイト、地図への戻り、キーボード操作、概略地図の原寸表示を確認します。JavaScript が無効でも、お知らせ、施設一覧、施設の開閉、原寸地図、経路、公式サイトを利用できます。

## 駅と経路

- Google マップの目的地は駅の所在地と駅名、施設の住所です。
- stationBasics の記載順が駅一覧と地図の番号に対応します。座標資料、駅一覧、地図と同じ順に保ちます。
- 路線の照合資料は [TrainLCD StationAPI の駅・路線データ](https://github.com/TrainLCD/StationAPI/tree/bc5c30c26e8ddf0efb7c82a4749cb3d2dd974560/data) です。十日市場と小机は横浜線のみです。橋本付近の建設中の駅は営業路線とは区別しています。

更新後は `node --check app.js && node validate.cjs` で構文と初期表示の一致を確認します。
