<div align="center">
  <img src="https://peisar.suseejs.org/peisar.svg" width="128" height="128" alt="Peisar" />
  <h1>Peisar SASS</h1>
  <p>Compile Sass and SCSS files to CSS for Node.js</p>
</div>

Peisar SASS is a Node.js binding for compiling Sass and SCSS. It provides
asynchronous functions to compile a file or an in-memory source string and
returns the generated CSS, a Source Map v3 document, and the source files used.

## Install

```sh
npm install peisar-sass
```

## Usage

### Compile a file

```js
import { compileSassFile } from "peisar-sass";

const result = await compileSassFile("./styles/main.scss");

console.log(result.css);
```

`compileSassFile` resolves imports from the entry file's directory. It infers
indented Sass syntax for `.sass` files and SCSS syntax for other extensions.

### Compile a source string

```js
import { compileSassSource } from "@peisar/peisar-sass";

const result = await compileSassSource(".button { color: red; }");

console.log(result.css);
```

In-memory source uses SCSS syntax by default. Imports can be resolved from
directories supplied through `loadPaths`.

### Options

Both functions accept an optional options object:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `string` | `"expanded"` | Set to `"compressed"` for compressed CSS. |
| `loadPaths` | `string[]` | `[]` | Additional directories to search for `@use` and `@import`. For file compilation, the entry file's directory is searched first. |
| `indented` | `boolean` | Inferred for files; `false` for source strings | Parse input as indented `.sass` syntax when `true`. |
| `sourceMapIncludeSources` | `boolean` | `true` | Include original source text in the source map's `sourcesContent`. |
| `sourceMapUrl` | `string` | Not set | Append a source-map URL comment to the generated CSS. |

Example:

```js
const result = await compileSassFile("./styles/main.scss", {
  style: "compressed",
  loadPaths: ["./styles/shared"],
  sourceMapUrl: "main.css.map",
});
```

### Result

Both functions return a promise for an object with:

- `css`: compiled CSS, optionally with a source-map URL comment.
- `sourceMap`: serialized Source Map v3 JSON.
- `loadedFiles`: sorted, deduplicated paths to source files represented by the
  source map. This is empty for source-string input without loaded files.

Compilation errors reject the promise.

## Development

Requirements: Node.js, npm, and the stable Rust toolchain.

```sh
npm ci
npm run build
npm test
```

`npm test` builds the native module, runs Rust tests with `cargo test`, and then
runs the Node.js tests.
