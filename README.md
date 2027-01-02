# REKICK 公式サイト

公開URL: https://rekick.site/ （Cloudflareのアカウント: Rekick.ht@gmail.com）

元プロサッカー選手・畠中佑樹による、1対1のメンタルパフォーマンスコーチング「REKICK」のサイトです（トップ／プログラム／代表について／note の4ページ）。
静的HTML／CSS／JavaScriptだけで作っています。ビルド不要、バックエンドなし。Cloudflare Workers（静的アセット配信）で公開します。

```
public/index.html          トップページ（文章はここを直接編集）
public/program/index.html  2ページ目：伴走の中身とアスリート向けプラン
public/profile/index.html  代表について：これまでの歩みと経歴
public/note/index.html     noteの記事一覧ページ
public/assets/note-data.js noteページに並べる記事のリスト（ここに書き足す）
public/assets/note/        noteカードのイメージ画像を置くフォルダ
public/assets/style.css    デザイン（色は先頭の :root と、末尾の [data-theme="navy"] にまとめてある）
public/assets/main.js      LINEのURL・メニュー開閉・スクロール表示
public/assets/hatanaka-v4.webp  代表の写真
public/assets/photos/      トップの一番上の写真（chokai：鳥海山）と、「0円提示」の背景（pitch）・対象の方の写真（athlete・business）。pitch・athlete・business は仮の素材なので同じ名前で差し替え
public/assets/r-mark.svg   名刺の「R」をもとにした透かし
public/assets/og.png       SNS・LINEで共有したときの画像（1200×630）
public/assets/logo/         正式ロゴ（PUL.DESIGN制作）。横組ネイビー（ヘッダー）・縦組白（フッター）・背景のRマーク
public/favicon.png          タブのアイコン（盾のRマーク）。public/apple-touch-icon.png はスマホのホーム画面用
public/_headers            キャッシュとセキュリティヘッダー
wrangler.jsonc             Cloudflareの設定（public/ を配信するだけ）
```

## 公開前に埋めるところ（`TODO` で検索）

- [ ] **代表紹介の具体的なエピソード** — `public/index.html` の代表紹介にある仮の一文（「練習ではできることが、本番になるとできなくなる。…」）を、畠中さん本人の実際の体験に差し替える
- [ ] **noteのプロフィールURLと記事** — `public/assets/note-data.js`（下の「noteの記事を足す」）
- [ ] **料金** — 載せると決まったら、`public/program/index.html` の各プランの回数の下に `<p class="plan-price">…<small>円（税込）</small></p>` を追加（デザインは用意済み）
- [ ] **トップの写真** — 今は仮の素材（Unsplash、白黒に加工）。ご本人の写真が届いたら `public/assets/photos/` の `pitch`（「0円提示」の背景。横2000px と スマホ用 `-sm` 横1000px の webp）、`athlete`・`business`（縦960×1200のwebp）を差し替え
- [ ] **経営者・一般向けプラン** — 決まったら `public/program/index.html` の「アスリート向けプラン」の下に追加

住所と電話番号は、方針どおりサイトには載せていません（メールのみ）。

## noteの記事を足す

1. イメージ画像を `public/assets/note/` に置く（横長 1280×670 くらい。noteの見出し画像と同じ比率）
2. `public/assets/note-data.js` の `NOTE_ARTICLES` に1件足す（新しい記事を上に）

```js
{
  url: "https://note.com/xxxx/n/xxxxxxxx",
  image: "/assets/note/2026-12-01.jpg",
  text: "ここにひと言",
  date: "2026.12.01",
},
```

記事が0件のあいだは「記事を準備しています。」と表示されます。
`NOTE_PROFILE_URL` を入れると「noteですべての記事を見る」ボタンが出ます。

## ヘッダー・フッターを直すとき

4ページとも同じヘッダー・フッターをそれぞれのHTMLに書いています。メニューやフッターを変えるときは、
`index.html`・`program/index.html`・`profile/index.html`・`note/index.html` の4つを同じように直してください。

## CSS・JSを変えたとき

各HTMLは `style.css?v=20261217a` のように版番号付きで読み込んでいます。
CSSやJSを変えたら、4つのHTMLの `?v=` の数字を新しい日付に変えてください
（古いCSSがブラウザに残って崩れて見えるのを防ぐため）。

## 表記のルール（事業説明より）

- VISION は「。」で終える：才能が、逆境から輝き出す世界。
- MISSION は「。」を付けない：揺らいでも、ブレない人をつくる（事業説明では前後を「-」で囲んでいるが、サイトでは付けない）
- 「強くなる」「負けないメンタル」のような力んだ表現は使わない

## ローカルで確認する

```bash
cd public && python3 -m http.server 8080
```

## Cloudflareで公開する（初回のみ）

1. Cloudflareダッシュボード → **Workers & Pages** → **Create** → Gitリポジトリを接続し、このリポジトリを選ぶ
2. Build command は空のまま、Deploy command は `npx wrangler deploy`
3. **Deploy**
4. Worker の **Domains → Add Domain** で `rekick.site` を追加（ドメインと同じCloudflareアカウントで作ること）

以降は `git push` するたびに自動で反映されます。

## 改行について

見出しや短い文は、文節の切れ目（`<wbr>`）と句読点でだけ改行する設定です（iPhoneのSafariでも有効）。
文章を足すときは、改行してよい位置に `<wbr>` を入れてください。

## HP経由のLINE友だち追加を計測する

サイト内のLINEボタンは `https://87a470053628.lharness.cloud/r/hp` に統一しています。
`public/assets/rekick-hp-line-qr.png` は、同じHP用refを付けたLIFF URLを格納したQRです。
PCでは各ページの申込欄に表示し、スマートフォンではLINEボタンから進みます。
HTMLのリンク先と `public/assets/main.js` の `LINE_URL` は同じ値に保ってください。

LINEハーネスの「リファラルリンク」→「HP｜公式サイト」でクリック数・友だち追加数を確認します。
このリンクをHP以外へ掲載すると同じHP用refに集計されるため、ほかの媒体は別のrefを作成してください。
この導線には起動シナリオ・即時pushを設定していません。LINE標準のあいさつ等は別設定です。
