# GREEN RAIL BELT

GitHub Pages 公開 URL は https://codeforhodogaya.github.io/green-rail-belt/ です。main ブランチのルートから配信します。

ChatGPT Sites 第12版（7465d67c46aa68c1bc1dbbc23dc0d65116892d9e）を基にした静的サイトです。ビルド、環境変数、外部 API は不要です。出典リンクの閲覧にはインターネット接続が必要です。

- index.html に本文、一覧、操作可能な SVG 地図があります。
- style.css が画面幅ごとのレイアウトを定義します。スマートフォンでは地図を横にスクロールできます。
- app.js に駅・サードプレイスのデータ、出典、選択処理があります。
- area-map.png は SVG 地図を選択表示なしで書き出した参照用の概略地図です。
- map-coordinates.json は駅とサードプレイスの座標資料です。

## サードプレイスの掲載方針と出典

GREEN RAIL BELT は沿線の既存のサードプレイスを独自に調べ、運営者の事前許諾を掲載の条件とせず、実名で紹介します。各施設の参加や連携は別途確認します。

| 駅・エリア | 名称と住所の出典 | 地図の表示 |
| --- | --- | --- |
| 橋本駅 | [コミュニティカフェより道](https://www.sagamihara-shakyo.or.jp/hashimoto/) | 所在地 |
| 橋本駅 | [まきばカフェ](https://www.bubethels.com/%E3%81%BE%E3%81%8D%E3%81%B0%E3%82%AB%E3%83%95%E3%82%A7/) | 所在地 |
| 町田方面 | [陽だまりカフェ](https://www.narusedai1234.com/shop/陽だまりカフェ/) | 所在地 |
| 長津田駅 | [カフェ みなみ](https://www.midori-ippo.com/tenpo/tenpo-1153/)（みどりいっぽ） | 所在地 |
| 霧が丘（十日市場・中山） | [ぷらっとkiricafe](https://kirigaokaplatform.com/cafe/) | 所在地 |
| 中山駅 | [TamaCafe](https://tamacafe-nakayama.jimdofree.com/access/) | 所在地 |
| 中山駅 | [多世代交流カフェ レモンの庭](https://flatgarden-yokohama.com/lemongarden/) | 所在地 |
| 小机駅 | [町カフェ城郷ノスタルジア](https://www.city.yokohama.lg.jp/kohoku/kusei/kohoku-press/20221130_jonof.html) | 所在地 |

橙色の丸はサードプレイス8件の所在地です。より道、まきばカフェ、陽だまりカフェ、カフェ みなみ、レモンの庭の座標は2026年12月15日の殿承認済み指定値です。残る3件は第12版の dist/map-coordinates.json の座標を維持しています。

## お知らせ

ジェット・アローン（OpenAI dot）が週1回、各サードプレイスの公式情報の更新を検知し、みぜが裏取りします。殿の承認後にGitHubへ反映します。自動更新は行いません。

news.json に location（cafeDetails の名称、KANAGAWA Space Village、またはサイト更新）、date（YYYY-MM-DD）、title、body、sourceUrl（HTTP/HTTPS）を記入します。category、tags、sourceName は任意です。個別情報は公式出典を確認したものだけを掲載します。最新欄は「タイトル」LINK、一覧は「本文」LINK の形式で表示します。出典URLがない場合はリンクを付けません。表示順は日付の降順、同日はファイル順です。

## サードプレイス情報の更新

- app.js の cafeDetails に名称、エリア、関連駅、紹介文、住所、出典を記載します。営業時間や運営者は確認できた場合に追加します。stations は橋本を 0 とする駅番号の配列です。霧が丘のように複数の駅から参照する場合もサードプレイスは1件にまとめます。
- index.html の一覧の data-cafe と地図の data-map-node（cafe- に続く部分）に同じ ID を使います。地図の表示名、読み上げラベル、件数も確認します。
- map-coordinates.json の cafes は表示名、緯度、経度、駅の配列番号（複数の場合は配列）、ラベルの X、Y の順です。地図を変更した場合は SVG と area-map.png の両方を更新します。

## ローカル確認

green-rail-belt ディレクトリの親で次のコマンドを実行し、http://127.0.0.1:8000/green-rail-belt/ を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Chromium の 1440×900 と 390×844（タッチ操作のエミュレーション）で、構想4項目、9駅、サードプレイス8件、SPACE、橋本からの構想への移動、概略地図の展開を確認します。

## ポータルの設定

- カレンダーは app.js の `CALENDAR_EMBED_URL` に、一般公開したカレンダーの埋め込み用 HTTPS URL（iframe の src の値）を設定します。空文字ではお知らせへの案内を表示します。共通の表示先は `[data-calendar]` です。
- 経路は renderActions で Google マップの目的地を指定します。駅は stationBasics の所在地と駅名、サードプレイスは cafeDetails の住所、KANAGAWA Space Village は concepts.hub.destination の入居施設を使用します。
- 路線の照合資料は [TrainLCD StationAPI の駅・路線データ](https://github.com/TrainLCD/StationAPI/tree/bc5c30c26e8ddf0efb7c82a4749cb3d2dd974560/data) です。十日市場と小机は横浜線のみです。橋本付近の建設中の駅は営業路線とは区別しています。

## カテゴリーとタグ

主分類 category は cafeDetails では「サードプレイス」、news.json では「イベント・集まり」または「お知らせ」、app.js の sourceRegistry では「情報源」です。省略時は順に「サードプレイス」「お知らせ」「情報源」として扱います。旧記事のうち確認済みのイベント案内2件は掲載先とタイトルで判定し、「開催案内」タグを補います。日付は記事の公開日です。

tags は出典で確認できる特徴を文字列配列で複数指定します。省略時は空配列です。空文字や重複を避け、同じ意味には既存の表記を使います。カテゴリー、タグ、掲載先はすべての条件に一致するものを表示します。情報源の更新は手動です。

以下は架空の入力例です。掲載前に名称、住所、出典などを確認済みの値に置き換えます。

```js
// app.js の cafeDetails に追加
example: {
  name:'沿線広場', area:'橋本駅', stations:[0], address:'所在地',
  category:'サードプレイス', tags:['居場所'], intro:'地域の居場所です。',
  sources:[['公式案内','https://example.org/']]
}
```

```json
[
  {"location":"沿線広場","date":"2026-12-01","category":"イベント・集まり","tags":["交流会"],"title":"交流会の案内","body":"12月20日に交流会を開きます。","sourceUrl":"https://example.org/events"},
  {"location":"沿線広場","date":"2026-12-02","category":"お知らせ","tags":["開館時間"],"title":"冬季の開館時間","body":"12月は17時に閉館します。","sourceUrl":"https://example.org/hours"}
]
```

変更後に `node --check app.js && node validate.cjs` で構文と分類を確認します。
