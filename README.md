# REKICK 公式サイト

公開URL: https://rekick.site/ （Cloudflareのアカウント: Rekick.ht@gmail.com）

元プロサッカー選手・畠中佑樹による、1対1のメンタルパフォーマンスコーチング「REKICK」の1ページサイトです。
静的HTML／CSS／JavaScriptだけで作っています。ビルド不要、バックエンドなし。Cloudflare Workers（静的アセット配信）で公開します。

```
public/index.html          ページ本体（文章はここを直接編集）
public/assets/style.css    デザイン（色は先頭の :root にまとめてある）
public/assets/main.js      LINEのURL・メニュー開閉・スクロール表示
public/assets/hatanaka.webp  代表の写真
public/assets/r-mark.svg   名刺の「R」をもとにした透かし
public/assets/og.png       SNS・LINEで共有したときの画像（1200×630）
public/favicon.svg         タブのアイコン
public/_headers            キャッシュとセキュリティヘッダー
wrangler.jsonc             Cloudflareの設定（public/ を配信するだけ）
```

## 公開前に埋めるところ（`TODO` で検索）

- [ ] **LINE公式アカウントのURL** — `public/assets/main.js` の先頭 `LINE_URL`。ここに入れるだけで、サイト内の申し込みボタンがすべてLINEにつながります
- [ ] **料金** — 載せると決まったら、各プランの回数の下に `<p class="plan-price">…<small>円（税込）</small></p>` を追加（デザインは用意済み）
- [ ] **経営者・一般向けプラン** — 決まったら「アスリート向けプラン」の下に追加

住所と電話番号は、方針どおりサイトには載せていません（メールのみ）。

## 表記のルール（事業説明より）

- VISION は「。」で終える：才能が、逆境から輝き出す世界。
- MISSION は前後を「-」で囲み「。」を付けない：-揺らいでも、ブレない人をつくる-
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
