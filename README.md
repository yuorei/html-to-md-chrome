# HTML to Markdown Copier

[日本語](README.ja.md)

Copy readable page content as Markdown from a Chrome tab.

## Quick Start

```sh
npm install
npm run build
open chrome://extensions
```

## Overview

HTML to Markdown Copier is a Chrome extension that converts the active page content to Markdown. It exists to move web articles, documentation, and reference pages into Markdown-based notes or editors without manual cleanup. It targets developers, writers, researchers, and anyone who keeps web content in Markdown.

## Features

- Convert active tab HTML to Markdown
- Prefer semantic page content from `main` or a single `article`
- Remove scripts, styles, images, SVG, and noscript content before conversion
- Preview generated Markdown in the extension popup
- Copy Markdown to the clipboard with one click
- Inject the content script when a page has not loaded it yet

## Installation

Requirements:

- Node.js 18 or later
- npm
- Google Chrome or another Chromium browser that supports Manifest V3

```sh
npm install
npm run build
```

Load the extension in Chrome:

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select the `dist` directory.

## Usage

Build the extension:

```sh
npm run build
```

Run a development build that rebuilds on file changes:

```sh
npm run dev
```

Use the extension:

1. Open a web page in Chrome.
2. Click the `HTML to Markdown Copier` extension icon.
3. Review the Markdown in the popup.
4. Click `Copy`.

Input:

```html
<main>
  <h1>Release Notes</h1>
  <p>Version 1.0 is available.</p>
</main>
```

Output:

```md
# Release Notes

Version 1.0 is available.
```

## Examples

Convert a documentation page into Markdown for a project note:

1. Open the documentation page.
2. Click the extension icon.
3. Click `Copy`.
4. Paste the Markdown into `NOTES.md`, Obsidian, Notion, or a pull request comment.

## Contributing

1. Fork the repository.
2. Create a branch:

```sh
git checkout -b fix/readme-or-extension
```

3. Install dependencies and build:

```sh
npm install
npm run build
```

4. Commit your change and open a pull request.

## License

MIT
