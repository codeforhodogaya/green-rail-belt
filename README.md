# GREEN RAIL BELT

GitHub Pages 公開 URL は https://codeforhodogaya.github.io/green-rail-belt/ です。main ブランチのルートから配信します。

ChatGPT Sites 第12版（7465d67c46aa68c1bc1dbbc23dc0d65116892d9e）を基にした静的サイトです。ビルド、環境変数、外部 API は不要です。出典リンクの閲覧にはインターネット接続が必要です。

- index.html に本文、一覧、操作可能な SVG 地図があります。
- style.css が画面幅ごとのレイアウトを定義します。スマートフォンでは地図を横にスクロールできます。
- app.js に駅・カフェのデータ、出典、選択処理があります。
- area-map.png は SVG 地図を選択表示なしで書き出した参照用の概略地図です。
- map-coordinates.json は駅とカフェの座標資料です。

## カフェの掲載方針と出典

GREEN RAIL BELT は沿線の既存のサードプレイスを独自に調べ、運営者の事前許諾を掲載の条件とせず、実名で紹介します。各施設の参加や連携は別途確認します。

| 駅・エリア | 店名と住所の出典 | 地図の表示 |
| --- | --- | --- |
| 橋本駅 | [コミュニティカフェより道](https://www.sagamihara-shakyo.or.jp/hashimoto/) | 店舗位置 |
| 橋本駅 | [まきばカフェ](https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7/) | 店舗位置 |
| 町田方面 | [陽だまりカフェ](https://www.narusedai1234.com/shop/陽だまりカフェ/) | 店舗位置 |
| 長津田駅 | [カフェ みなみ](https://www.midori-ippo.com/tenpo/tenpo-1153/)（みどりいっぽ） | 店舗位置 |
| 霧が丘（十日市場・中山） | [ぷらっとkiricafe](https://kirigaokaplatform.com/cafe/) | 店舗位置 |
| 中山駅 | [TamaCafe](https://tamacafe-nakayama.jimdofree.com/access/) | 店舗位置 |
| 中山駅 | [多世代交流カフェ レモンの庭](https://flatgarden-yokohama.com/lemongarden/) | 店舗位置 |
| 小机駅 | [町カフェ城郷ノスタルジア](https://www.city.yokohama.lg.jp/kohoku/kusei/kohoku-press/20221130_jonof.html) | 店舗位置 |

橙色の丸は8店の店舗位置です。より道、まきばカフェ、陽だまりカフェ、カフェ みなみ、レモンの庭の座標は2026年12月15日の殿承認済み指定値です。残る3店は第12版の dist/map-coordinates.json の座標を維持しています。

## お知らせ

ジェット・アローン（OpenAI dot）が週1回、各拠点の公式情報の更新を検知し、みぜが裏取りします。殿の承認後にGitHubへ反映します。自動更新は行いません。

news.json に location（cafeDetails の店名、KANAGAWA Space Village、またはサイト更新）、date（YYYY-MM-DD）、title、body、sourceUrl（HTTP/HTTPS）を記入します。category と sourceName は任意です。個別情報は公式出典を確認したものだけを掲載します。出典URLのない項目は表示されません。表示順は日付の降順、同日はファイル順です。

## カフェ情報の更新

- app.js の cafeDetails に店名、エリア、関連駅、紹介文、住所、出典を記載します。営業時間や運営者は確認できた場合に追加します。stations は橋本を 0 とする駅番号の配列です。霧が丘のように複数の駅から参照する場合も店舗は1件にまとめます。
- index.html の一覧の data-cafe と地図の data-map-node（cafe- に続く部分）に同じ ID を使います。地図の表示名、読み上げラベル、店舗数も確認します。
- map-coordinates.json の cafes は表示名、緯度、経度、駅の配列番号（複数の場合は配列）、ラベルの X、Y の順です。地図を変更した場合は SVG と area-map.png の両方を更新します。

## ローカル確認

green-rail-belt ディレクトリの親で次のコマンドを実行し、http://127.0.0.1:8000/green-rail-belt/ を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Chromium の 1440×900 と 390×844（タッチ操作のエミュレーション）で、構想4項目、9駅、カフェ8件、SPACE、橋本からの構想への移動、概略地図の展開を確認します。

## ポータルの設定

- カレンダーは app.js の `CALENDAR_EMBED_URL` に、一般公開したカレンダーの埋め込み用 HTTPS URL（iframe の src の値）を設定します。空文字ではお知らせへの案内を表示します。共通の表示先は `[data-calendar]` です。
- 経路は renderActions で Google マップの目的地を指定します。駅は stationBasics の所在地と駅名、カフェは cafeDetails の住所、KANAGAWA Space Village は concepts.hub.destination の入居施設を使用します。
- スタンプは stations から生成する spots の ID を使います。参加状態と取得 ID を localStorage の `green-rail-belt:rally:v1` に保存します。駅名変更時は旧 ID を維持するか移行してください。保存できない環境ではページ内のみ有効です。自己申告式で、訪問証明には使えません。認証や QR 導入時は collectStamp で取得可否をサーバーに問い合わせ、readRally と saveRally の保存先を変更します。
- 路線の照合資料は [TrainLCD StationAPI の駅・路線データ](https://github.com/TrainLCD/StationAPI/tree/bc5c30c26e8ddf0efb7c82a4749cb3d2dd974560/data) です。十日市場と小机は横浜線のみです。橋本付近の建設中の駅は営業路線とは区別しています。
