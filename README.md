# Jai Highlight

![Jai Highlight preview on the Jai Community wiki](demo.svg)

Jai Highlight finds unhighlighted Jai code blocks and colors them with a selectable theme. It works on GitHub and other websites.

## What it does

- Detects likely Jai code in `<pre>` blocks and highlights it with a custom Jai grammar.
- Leaves code blocks that already contain syntax highlighting untouched.
- Ignores other programming languages.
- Offers 12 theme palettes, including GitHub, Dracula, Nord, Monokai, Solarized, and Tokyo Night.
- Can follow GitHub's light or dark appearance and can apply the selected theme's code block design.

The content script runs locally on web pages. It does not send page content to a server. The extension requests access to all websites so it can find Jai examples outside the Jai Community wiki.

## Install a release

Download the ZIP for your browser from the [GitHub Releases page](https://github.com/saeidex/jai-highlight-extension/releases), then install the unpacked extension from the extracted folder if your browser does not accept the ZIP directly.

## Build from source

Requires Bun.

```sh
bun install
bun run build
```

The Chromium build is written to `dist/chromium`. To create Chrome and Firefox ZIPs:

```sh
bunx extension build --browser=chrome,firefox --zip
```

## Jai detection

Jai is not a built-in language in speed-highlight, so the extension supplies a small Jai grammar and detects likely Jai syntax. Explicit `language-jai` blocks are also supported. Syntax detection is heuristic and may miss unfamiliar Jai constructs.
