# HTML to Markdown Copier

Chromeタブの読み取りやすい本文をMarkdownとしてコピーします。

## Quick Start

```sh
npm install
npm run build
open chrome://extensions
```

## Overview

HTML to Markdown Copierは、アクティブなChromeタブのページ内容をMarkdownに変換するChrome拡張です。Web記事、ドキュメント、参考ページをMarkdownベースのメモやエディタへ移すために作られています。MarkdownでWebコンテンツを保存する開発者、ライター、リサーチャー向けです。

## Features

- アクティブタブのHTMLをMarkdownに変換する
- `main`または単一の`article`から本文を優先して取得する
- 変換前にscript、style、画像、SVG、noscriptを除去する
- 生成したMarkdownを拡張機能のポップアップで確認する
- 1クリックでMarkdownをクリップボードへコピーする
- 未読み込みのページへcontent scriptを注入する

## Installation

必要なもの:

- Node.js 18以降
- npm
- Manifest V3をサポートするGoogle ChromeまたはChromiumブラウザ

```sh
npm install
npm run build
```

Chromeに拡張機能を読み込む:

1. `chrome://extensions`を開く。
2. `Developer mode`を有効にする。
3. `Load unpacked`をクリックする。
4. `dist`ディレクトリを選択する。

## Usage

拡張機能をビルドする:

```sh
npm run build
```

ファイル変更時に再ビルドする開発用ビルドを起動する:

```sh
npm run dev
```

拡張機能を使う:

1. ChromeでWebページを開く。
2. `HTML to Markdown Copier`の拡張機能アイコンをクリックする。
3. ポップアップでMarkdownを確認する。
4. `Copy`をクリックする。

入力:

```html
<main>
  <h1>Release Notes</h1>
  <p>Version 1.0 is available.</p>
</main>
```

出力:

```md
# Release Notes

Version 1.0 is available.
```

## Examples

ドキュメントページをMarkdownに変換してプロジェクトメモに貼り付ける:

1. ドキュメントページを開く。
2. 拡張機能アイコンをクリックする。
3. `Copy`をクリックする。
4. `NOTES.md`、Obsidian、Notion、Pull RequestコメントへMarkdownを貼り付ける。

## Contributing

1. リポジトリをforkする。
2. ブランチを作成する。

```sh
git checkout -b fix/readme-or-extension
```

3. 依存関係をインストールしてビルドする。

```sh
npm install
npm run build
```

4. 変更をcommitしてPull Requestを開く。

## License

MIT
