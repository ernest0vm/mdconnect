import ts from 'typescript';

/** Attributes whose value the user reads or hears. */
const TEXT_ATTRIBUTES = new Set([
  'alt',
  'aria-description',
  'aria-label',
  'aria-valuetext',
  'closeLabel',
  'dismissLabel',
  'heading',
  'hint',
  'label',
  'legend',
  'placeholder',
  'saveLabel',
  'title',
  'valueText',
]);

/** Two letters in a row: symbols such as "#" and "·" need no translation. */
const WORD = /\p{L}{2}/u;

/**
 * The text written directly in a component instead of in the language catalogs: what is between
 * tags, and what is given to an attribute that holds text. Each entry is `line: text`.
 */
export function literalUiText(source: string): string[] {
  const file = ts.createSourceFile('component.tsx', source, ts.ScriptTarget.Latest, true);
  const found: string[] = [];

  /** Keeps a text that has words, with its line. */
  const report = (node: ts.Node, text: string) => {
    if (!WORD.test(text)) return;
    const { line } = file.getLineAndCharacterOfPosition(node.getStart(file));
    found.push(`${String(line + 1)}: ${text.replace(/\s+/gu, ' ').trim()}`);
  };

  /** The strings an expression can show: itself, the branches of a condition, a template's text. */
  const reportStrings = (node: ts.Expression) => {
    if (ts.isStringLiteralLike(node)) report(node, node.text);
    else if (ts.isTemplateExpression(node)) {
      report(
        node,
        [node.head.text, ...node.templateSpans.map((span) => span.literal.text)].join(' '),
      );
      for (const span of node.templateSpans) reportStrings(span.expression);
    } else if (ts.isParenthesizedExpression(node)) reportStrings(node.expression);
    else if (ts.isConditionalExpression(node)) {
      reportStrings(node.whenTrue);
      reportStrings(node.whenFalse);
    } else if (ts.isBinaryExpression(node)) {
      // Both sides of `a ?? b`, `a || b` and `a + b` can be shown, but only the right one of
      // `shown && 'text'`, and neither of a comparison.
      const { kind } = node.operatorToken;
      const shown = [
        ts.SyntaxKind.QuestionQuestionToken,
        ts.SyntaxKind.BarBarToken,
        ts.SyntaxKind.AmpersandAmpersandToken,
        ts.SyntaxKind.PlusToken,
      ];
      if (!shown.includes(kind)) return;
      if (kind !== ts.SyntaxKind.AmpersandAmpersandToken) reportStrings(node.left);
      reportStrings(node.right);
    }
  };

  const visit = (node: ts.Node) => {
    if (ts.isJsxText(node)) report(node, node.text);
    else if (ts.isJsxAttribute(node)) {
      const value = node.initializer;
      if (TEXT_ATTRIBUTES.has(node.name.getText(file)) && value !== undefined) {
        if (ts.isStringLiteral(value)) report(value, value.text);
        else if (ts.isJsxExpression(value) && value.expression) reportStrings(value.expression);
      }
    } else if (ts.isJsxExpression(node) && node.expression && !ts.isJsxAttribute(node.parent)) {
      reportStrings(node.expression);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return found;
}
