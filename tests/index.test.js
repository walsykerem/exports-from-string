'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const requireFromString = require('../dist/index.js');

function tmpdir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'exports-from-string-'));
}

function fixturePackage(root, name, value) {
  const modules = path.join(root, 'node_modules');
  const dir = path.join(modules, name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, 'index.js'),
    'module.exports = ' + JSON.stringify(value) + ';',
  );
  return modules;
}

test('returns the value assigned to module.exports', () => {
  assert.strictEqual(requireFromString('module.exports = 1'), 1);
});

test('returns the exports object', () => {
  assert.deepStrictEqual(requireFromString('exports.a = 1; exports.b = 2;'), {
    a: 1,
    b: 2,
  });
});

test('returns an empty object for empty code', () => {
  assert.deepStrictEqual(requireFromString(''), {});
});

test('supports a function as module.exports', () => {
  const fn = requireFromString(
    'module.exports = function (x) { return x + 1; };',
  );
  assert.strictEqual(fn(1), 2);
});

test('throws when code is not a string', () => {
  assert.throws(
    () => requireFromString(42),
    /code must be a string, not number/,
  );
  assert.throws(
    () => requireFromString({}),
    /code must be a string, not object/,
  );
  assert.throws(
    () => requireFromString(null),
    /code must be a string, not object/,
  );
});

test('accepts options as the second argument', () => {
  const root = fixturePackage(tmpdir(), 'exports-fixture-dep', 'from-append');
  const value = requireFromString(
    'module.exports = require("exports-fixture-dep");',
    { appendPaths: [root] },
  );
  assert.strictEqual(value, 'from-append');
});

test('resolves relative requires from the filename directory', () => {
  const dir = tmpdir();
  fs.writeFileSync(
    path.join(dir, 'sibling.js'),
    'module.exports = "sibling";',
  );
  const value = requireFromString(
    'module.exports = require("./sibling");',
    path.join(dir, 'entry.js'),
  );
  assert.strictEqual(value, 'sibling');
});

test('prependPaths take precedence over appendPaths', () => {
  const first = fixturePackage(tmpdir(), 'exports-fixture-order', 'first');
  const second = fixturePackage(tmpdir(), 'exports-fixture-order', 'second');
  const value = requireFromString(
    'module.exports = require("exports-fixture-order");',
    { prependPaths: [first], appendPaths: [second] },
  );
  assert.strictEqual(value, 'first');
});

test('exposes __filename and __dirname of the given filename', () => {
  const filename = path.join(tmpdir(), 'virtual.js');
  const value = requireFromString(
    'module.exports = [__filename, __dirname];',
    filename,
  );
  assert.deepStrictEqual(value, [filename, path.dirname(filename)]);
});

test('writes default paths back onto the options object', () => {
  const opts = {};
  requireFromString('module.exports = 1', opts);
  assert.deepStrictEqual(opts.appendPaths, []);
  assert.deepStrictEqual(opts.prependPaths, []);
});

test('does not leak the temporary module into parent.children', () => {
  const before = module.children.length;
  requireFromString('module.exports = 1');
  assert.strictEqual(module.children.length, before);
});

test('does not leak the temporary module when the code throws', () => {
  const before = module.children.length;
  assert.throws(() => requireFromString('throw new Error("boom")'), /boom/);
  assert.strictEqual(module.children.length, before);
});

test('exports the function directly, without a default wrapper', () => {
  assert.strictEqual(typeof requireFromString, 'function');
  assert.strictEqual(requireFromString.default, undefined);
  assert.strictEqual(
    require.cache[require.resolve('../dist/index.js')].exports,
    requireFromString,
  );
});

test('function arity is 3 like the original', () => {
  assert.strictEqual(requireFromString.length, 3);
});

test('error format is a plain Error with the exact message', () => {
  assert.throws(
    () => requireFromString(42),
    (error) => {
      assert.ok(error instanceof Error);
      assert.strictEqual(error.name, 'Error');
      assert.strictEqual(error.message, 'code must be a string, not number');
      return true;
    },
  );
  assert.throws(
    () => requireFromString(undefined),
    /code must be a string, not undefined/,
  );
});

test('keeps caller-provided path arrays by reference', () => {
  const appendPaths = ['/append'];
  const prependPaths = ['/prepend'];
  const opts = { appendPaths, prependPaths };
  requireFromString('module.exports = 1', opts);
  assert.strictEqual(opts.appendPaths, appendPaths);
  assert.strictEqual(opts.prependPaths, prependPaths);
});

test('accepts options as the third argument', () => {
  const modules = fixturePackage(tmpdir(), 'exports-fixture-third', 'third');
  const value = requireFromString(
    'module.exports = require("exports-fixture-third");',
    path.join(tmpdir(), 'entry.js'),
    { appendPaths: [modules] },
  );
  assert.strictEqual(value, 'third');
});

test('null filename keeps the third options argument', () => {
  const modules = fixturePackage(tmpdir(), 'exports-fixture-null', 'null-name');
  const value = requireFromString(
    'module.exports = require("exports-fixture-null");',
    null,
    { appendPaths: [modules] },
  );
  assert.strictEqual(value, 'null-name');
});

test('module.exports reassignment wins over exports aliases', () => {
  assert.deepStrictEqual(
    requireFromString('exports.only = 1; module.exports = { other: 2 };'),
    { other: 2 },
  );
  assert.deepStrictEqual(requireFromString('exports.alias = 1;'), {
    alias: 1,
  });
  assert.deepStrictEqual(
    requireFromString('module.exports = exports = { replaced: true };'),
    { replaced: true },
  );
});

test('this inside the module is module.exports', () => {
  assert.strictEqual(
    requireFromString('module.exports = this === exports;'),
    true,
  );
});

test('defaults filename to an empty string', () => {
  assert.deepStrictEqual(
    requireFromString('module.exports = [__filename, __dirname, module.id];'),
    ['', '.', ''],
  );
});

test('does not register the temporary module in require.cache', () => {
  const filename = path.join(tmpdir(), 'uncached.js');
  requireFromString('module.exports = 1', filename);
  assert.strictEqual(require.cache[filename], undefined);
});
