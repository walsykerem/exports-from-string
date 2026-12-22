import Module = require('node:module');
import path = require('node:path');

type ModuleInternals = typeof Module & {
  _nodeModulePaths(from: string): string[];
};

interface CompilableModule extends Module {
  _compile(content: string, filename: string): unknown;
}

/**
 * Loads a CommonJS module from a string and returns its exports.
 *
 * Behavior mirrors require-from-string 2.0.2.
 */
function requireFromString(
  code: string,
  opts?: requireFromString.Options,
): any;
function requireFromString(
  code: string,
  filename?: string,
  opts?: requireFromString.Options,
): any;
function requireFromString(
  code: string,
  filename?: string | requireFromString.Options,
  opts?: requireFromString.Options,
): any {
  if (filename !== null && typeof filename === 'object') {
    opts = filename;
    filename = undefined;
  }

  opts = opts || {};
  filename = filename || '';

  opts.appendPaths = opts.appendPaths || [];
  opts.prependPaths = opts.prependPaths || [];

  if (typeof code !== 'string') {
    throw new Error('code must be a string, not ' + typeof code);
  }

  const paths = (Module as ModuleInternals)._nodeModulePaths(
    path.dirname(filename),
  );

  const parent = module.parent ?? undefined;
  const m = new Module(filename, parent) as CompilableModule;
  m.filename = filename;
  m.paths = ([] as string[])
    .concat(opts.prependPaths)
    .concat(paths)
    .concat(opts.appendPaths);
  try {
    m._compile(code, filename);
    return m.exports;
  } finally {
    if (parent) {
      const index = parent.children.indexOf(m);
      if (index !== -1) parent.children.splice(index, 1);
    }
  }
}

namespace requireFromString {
  export interface Options {
    /** Extra resolution paths appended after Node's default paths. */
    appendPaths?: string[];
    /** Extra resolution paths tried before Node's default paths. */
    prependPaths?: string[];
  }
}

export = requireFromString;
