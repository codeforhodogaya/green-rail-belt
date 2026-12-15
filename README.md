# GREEN RAIL BELT

GitHub Pages 公開 URL は https://codeforhodogaya.github.io/green-rail-belt/ です。

ChatGPT Sites の第12版（7465d67c46aa68c1bc1dbbc23dc0d65116892d9e）の静的サイトを基に、カフェ3件をエリア表記へ変更しています。ビルド、環境変数、外部 API は不要です。出典リンクの閲覧にはインターネット接続が必要です。

- index.html に本文と操作可能な SVG 地図があります。
- style.css が画面幅ごとのレイアウトを定義します。スマートフォンでは地図を横にスクロールできます。
- app.js に駅・カフェのデータ、出典、選択処理があります。
- area-map.png は参照用の概略地図です。
- map-coordinates.json は駅と候補エリアの座標資料です。座標変更時は HTML 内の SVG も確認してください。

## ローカル確認

green-rail-belt ディレクトリの親で次のコマンドを実行し、http://127.0.0.1:8000/green-rail-belt/ を開きます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Chromium の 1440×900 と 390×844（タッチ操作のエミュレーション）で、構想4項目、9駅、カフェ3件、SPACE、橋本からの構想への移動、概略地図の展開を確認しました。

## カフェ情報の更新

掲載調整中は店舗名、住所、運営者、出典、店舗座標を公開ファイルや Git 履歴に含めません。地図の橙色の点は駅を基準にした模式表示です。

承諾後は許可された範囲で app.js の cafeDetails と networkPlaces、index.html の一覧・地図・読み上げラベル・注意書き、map-coordinates.json の cafes、静的な area-map.png を合わせて更新します。cafes の各行は表示名、緯度、経度、駅の配列番号、ラベルの X、Y の順です。

GitHub Pages は main ブランチのルートから配信します。
