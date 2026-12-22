# exports-from-string

Load a CommonJS module from a string, with full TypeScript types.

- Zero dependencies
- Real `require` semantics: `module.exports`, `exports` alias, `this`, `__filename`, `__dirname`, relative and package resolution
- Typed overloads and an exported `Options` type
- CJS, ESM and TypeScript consumers through one `exports` map

## Install

```
npm install exports-from-string
```

## Usage

CommonJS:

```js
const requireFromString = require('exports-from-string');

requireFromString('module.exports = 1');
//=> 1
```

ESM:

```js
import requireFromString from 'exports-from-string';

requireFromString('module.exports = 21');
//=> 21
```

TypeScript:

```ts
import requireFromString = require('exports-from-string');

const value: any = requireFromString('module.exports = 1', 'virtual.js', {
  appendPaths: ['/some/node_modules'],
});
```

## API

### requireFromString(code, [filename], [options])

#### code

*Required*
Type: `string`

CommonJS code to evaluate. Anything other than a string throws
`code must be a string, not <typeof code>`.

#### filename

Type: `string`
Default: `''`

Optional filename. It becomes `module.filename` and `__filename` inside the
code, and its directory drives relative `require` resolution. Passing `null`
or `undefined` keeps the default.

#### options

Type: `object`

An object passed as the second argument is treated as `options`.

##### appendPaths

Type: `string[]`

Resolution paths appended after Node's default paths. Useful when the loaded
code must require modules from another location.

##### prependPaths

Type: `string[]`

Same as `appendPaths`, but prepended, so they win over every other path.

Both arrays are used as given: defaults are written back onto the options
object, and caller-provided arrays are kept by reference.

## Behavior

The code runs exactly like a required module:

- `module.exports` and the `exports` alias behave as usual, including
  reassignment and `this === exports`.
- `__filename`, `__dirname` and `module.id` come from `filename`.
- The temporary module is removed from `parent.children` on success and on
  throw, and never enters `require.cache`.
- A non-string `code` throws a plain `Error` with the message format above.

## Requirements

Node.js 18 or newer.

## Benchmark

Apple M4, macOS arm64, Node v24.20.0. CPU time, 15 interleaved rounds with alternating order, medians. Higher is better.

| Case | require-from-string (ops/s) | exports-from-string (ops/s) | Relative |
|---|---:|---:|---:|
| plain `module.exports = 1` | 1,115,731 | 1,124,127 | 0.99x |
| exports object | 1,116,836 | 1,125,208 | 1.00x |
| filename given | 734,289 | 740,995 | 1.01x |
| appendPaths require | 1,028,097 | 1,043,420 | 1.01x |
| large module (200 exports) | 198,773 | 198,605 | 1.00x |

Both packages run the same algorithm, so the differences are measurement noise: round-to-round spread reaches 1.02x. Read the table as "no regression", not as a speedup claim. Measured with a local interleaved harness against the original package; the harness is not part of this package.

## Development

```
npm install
npm run build
npm test
```

The test suite covers the API surface, and a parity script compares this
implementation against the original package on identical cases.

## Layout

- `src/` - TypeScript source
- `tests/` - test suite, run against the built `dist`
- `dist/` - compiled output from `npm run build`
- `docs/` - the GitHub Pages site (static HTML and CSS, no build step)

## Website

The project page is `docs/index.html`, served with GitHub Pages at
https://walsykerem.github.io/exports-from-string/.

## License

MIT © 2026 walsykerem. See `license`.
