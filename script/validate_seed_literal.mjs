#!/usr/bin/env node
/**
 * Data-only check for breed seed files (prisma/seeds/breeds/<slug>/index.ts and drafts).
 *
 * Seed files are imported and executed by the seed loader, so they must never carry
 * code. A file passes only if every top-level statement is
 * `export default { ... };` or `export const name = { ... };` and those literals contain
 * nothing but object literals with identifier/string keys, array literals, string /
 * no-substitution template / numeric literals, true, false, null and negative numbers.
 * String values of `slug` / `*Slug` / `*Slugs` properties must match ^[a-z0-9-]+$ and
 * `fciNumber` must match ^[0-9]{3}[a-z]?$ (an FCI number padded to three digits, with an optional variety letter);
 * `updatedAt` must be a YYYY-MM-DD date.
 *
 * Usage:
 *   node script/validate_seed_literal.mjs <file.ts> [...]   # check files
 *   node script/validate_seed_literal.mjs --stdin [name]    # check source from stdin
 * Exits 0 when every input passes, 1 otherwise (errors on stderr).
 *
 * prisma/seeds/__tests__/seed-integrity.test.ts runs it over every committed breed file.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const describeNode = (sourceFile, node) => {
  const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
  return `line ${line + 1}:${character + 1} ${ts.SyntaxKind[node.kind]}`;
};

const SLUG = /^[a-z0-9-]+$/;
// FCI standard numbers, optionally with a variety letter ('015a', '059B').
const FCI_NUMBER = /^[0-9]{3}[a-z]?$/;

const ISO_DATE = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;

/** Pattern a string under this property name must match, if any. */
const patternFor = (key) => {
  if (key === "fciNumber") return FCI_NUMBER;
  if (key === "updatedAt") return ISO_DATE;
  if (key === "slug" || key.endsWith("Slug") || key.endsWith("Slugs")) return SLUG;
  return null;
};

const isStringLiteral = (node) =>
  node.kind === ts.SyntaxKind.StringLiteral ||
  node.kind === ts.SyntaxKind.NoSubstitutionTemplateLiteral;

/** Returns a list of problems; an empty list means the source is plain data. */
export function validateSeedSource(source, fileName = "seed.ts") {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const errors = sourceFile.parseDiagnostics.map(
    (d) => `syntax error: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`,
  );
  if (errors.length > 0) return errors;

  const checkValue = (node) => {
    switch (node.kind) {
      case ts.SyntaxKind.StringLiteral:
      case ts.SyntaxKind.NoSubstitutionTemplateLiteral:
      case ts.SyntaxKind.NumericLiteral:
      case ts.SyntaxKind.TrueKeyword:
      case ts.SyntaxKind.FalseKeyword:
      case ts.SyntaxKind.NullKeyword:
        return;
      case ts.SyntaxKind.PrefixUnaryExpression:
        if (
          node.operator === ts.SyntaxKind.MinusToken &&
          node.operand.kind === ts.SyntaxKind.NumericLiteral
        )
          return;
        break;
      case ts.SyntaxKind.ArrayLiteralExpression:
        node.elements.forEach(checkValue);
        return;
      case ts.SyntaxKind.ObjectLiteralExpression:
        for (const property of node.properties) {
          if (
            property.kind !== ts.SyntaxKind.PropertyAssignment ||
            (property.name.kind !== ts.SyntaxKind.Identifier &&
              property.name.kind !== ts.SyntaxKind.StringLiteral)
          ) {
            errors.push(`not a plain property: ${describeNode(sourceFile, property)}`);
            continue;
          }
          checkValue(property.initializer);
          checkFormat(property.name.text, property.initializer);
        }
        return;
      default:
        break;
    }
    errors.push(`not a data literal: ${describeNode(sourceFile, node)}`);
  };

  const checkFormat = (key, value) => {
    const pattern = patternFor(key);
    if (!pattern) return;
    const values = value.kind === ts.SyntaxKind.ArrayLiteralExpression ? value.elements : [value];
    for (const item of values) {
      if (isStringLiteral(item) && !pattern.test(item.text))
        errors.push(`${key} does not match ${pattern}: ${describeNode(sourceFile, item)}`);
    }
  };

  const checkRoot = (node) => {
    if (node.kind !== ts.SyntaxKind.ObjectLiteralExpression) {
      errors.push(`export is not an object literal: ${describeNode(sourceFile, node)}`);
      return;
    }
    checkValue(node);
  };

  let exports = 0;
  for (const statement of sourceFile.statements) {
    if (statement.kind === ts.SyntaxKind.ExportAssignment && !statement.isExportEquals) {
      exports += 1;
      checkRoot(statement.expression);
      continue;
    }
    if (statement.kind === ts.SyntaxKind.VariableStatement) {
      const modifiers = statement.modifiers ?? [];
      const exported = modifiers.length === 1 && modifiers[0].kind === ts.SyntaxKind.ExportKeyword;
      const isConst = (statement.declarationList.flags & ts.NodeFlags.Const) !== 0;
      const [declaration, ...rest] = statement.declarationList.declarations;
      if (
        exported &&
        isConst &&
        rest.length === 0 &&
        declaration.name.kind === ts.SyntaxKind.Identifier &&
        !declaration.type &&
        declaration.initializer
      ) {
        exports += 1;
        checkRoot(declaration.initializer);
        continue;
      }
    }
    errors.push(`statement not allowed: ${describeNode(sourceFile, statement)}`);
  }
  if (exports === 0) errors.push("no `export default {...}` or `export const x = {...}`");
  return errors;
}

const main = (argv) => {
  const inputs =
    argv[0] === "--stdin"
      ? [[argv[1] ?? "<stdin>", readFileSync(0, "utf-8")]]
      : argv.map((file) => [file, readFileSync(file, "utf-8")]);
  if (inputs.length === 0) {
    console.error("usage: validate_seed_literal.mjs <file.ts>... | --stdin [name]");
    return 2;
  }
  let failed = false;
  for (const [name, source] of inputs) {
    const errors = validateSeedSource(source, name);
    for (const error of errors) console.error(`${name}: ${error}`);
    failed ||= errors.length > 0;
  }
  return failed ? 1 : 0;
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = main(process.argv.slice(2));
}
