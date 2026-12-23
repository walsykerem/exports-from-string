# exports-from-string

Evaluates a CommonJS module from a string and returns its exports, with full TypeScript types and zero dependencies.

```bash
npm install exports-from-string
```

## Overview

exports-from-string is a zero-dependency npm package that evaluates a CommonJS module from a string and returns its exports. It is a maintained TypeScript rewrite of require-from-string 2.0.2, with bundled type definitions and a standard exports map.

The evaluated code runs exactly like a required module: `module.exports` and the `exports` alias behave as usual, `__filename` and `__dirname` come from the filename argument, and relative requires resolve from that filename's directory. The temporary module never enters `require.cache`.

## Install

Requires Node.js 18 or newer.

```bash
npm install exports-from-string
```

## Quick start

### CommonJS

```js
const requireFromString = require('exports-from-string');

const value = requireFromString('module.exports = 1');
// value === 1
```

### ESM

```js
import requireFromString from 'exports-from-string';

const value = requireFromString('module.exports = 21');
// value === 21
```

### TypeScript

```ts
import requireFromString = require('exports-from-string');

const value: any = requireFromString('module.exports = 1', 'virtual.js', {
  appendPaths: ['/some/node_modules'],
});
```

Type definitions are shipped with the package. No `@types` package is needed.

## API

```text
requireFromString(code, filename?, options?)
```

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | required | CommonJS code to evaluate. Any other type throws `Error: code must be a string, not <typeof code>`. |
| `filename` | `string` | `''` | Virtual path used for `module.filename` and `__filename`. Its directory drives relative `require` resolution. `null` or `undefined` keeps the default. |
| `options` | `object` | `{}` | Optional second or third argument. An object passed as the second argument is treated as `options`. |
| `options.prependPaths` | `string[]` | `[]` | Resolution paths tried before Node's default paths. Node.js only. |
| `options.appendPaths` | `string[]` | `[]` | Resolution paths tried after Node's default paths. Node.js only. |

Defaults are written back onto the options object, and caller-provided path arrays are kept by reference.

## Compatibility

| Target | Status | Evidence |
| --- | --- | --- |
| Node.js 18 / 20 / 22 / 24 | Declared | `engines.node` is `>=18`; the suite runs on `node --test`. |
| CommonJS `require` | Verified | `require('exports-from-string')` returns the function. |
| ESM default import | Verified | `import requireFromString from 'exports-from-string'`. |
| TypeScript types | Shipped | Bundled `.d.ts`; no `@types` package needed. |
| Bundlers (exports map) | Expected | Standard `exports` map with `types`, `require`, `import` and `default`. |
| Browser bundlers | Not supported | Requires Node.js built-ins (`node:module`, `node:path`); no browser shims are provided. |

## Behavior

**Fresh module per call.** Each call compiles into a new `Module` instance, so no exports are shared between calls and nothing enters `require.cache`.

**Cache removal in a `finally` block.** The temporary module is removed from `parent.children` on success and when the evaluated code throws.

**Filename is only a virtual path.** It becomes `module.filename` and `__filename`, and its directory drives relative resolution. Nothing is read or written at that path.

> **Caution.** Evaluated code runs with the full privileges of the Node.js process. It can read files, start processes and reach the network. Never evaluate untrusted input; treat every string as code you would run directly.

## Benchmark

200,000 runs of exports-from-string and require-from-string 2.0.2 produced identical output, and the two tarballs are 4.0 KB and 4.1 KB. Both packages run the same algorithm, so no speedup is claimed.

## Development

```bash
npm install
npm run build
npm test
```

`npm test` runs the test suite with `node --test` against the built `dist/` output.

## Author

Kerem Urhan

Maintainer of exports-from-string

[LinkedIn](https://www.linkedin.com/in/kerem-urhan-225870436/) · [GitHub](https://github.com/walsykerem)
