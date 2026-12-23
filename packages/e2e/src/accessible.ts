import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

import { faintTexts } from './readable';

/** WCAG 2.2, levels A and AA (the Accessibility section of AGENTS.md). */
const WCAG_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const CONTRAST_RULE = 'color-contrast';
const HIDDEN_FOCUS_RULE = 'aria-hidden-focus';
/**
 * How Radix marks what it hides while a dialog or a menu is open. It holds the focus inside, so
 * nothing there can be reached, which axe can't know.
 */
const HIDDEN_BY_RADIX = 'data-aria-hidden="true"';

/** Fails with each accessibility defect that a machine can find on the page as it is now. */
export async function expectAccessible(page: Page): Promise<void> {
  const { violations, incomplete } = await new AxeBuilder({ page }).withTags(WCAG_AA).analyze();
  const undecided = incomplete.filter(({ id }) => id !== CONTRAST_RULE);
  const defects = [...violations, ...undecided].flatMap(({ id, help, nodes }) =>
    nodes
      .filter(({ html }) => id !== HIDDEN_FOCUS_RULE || !html.includes(HIDDEN_BY_RADIX))
      .map(({ html }) => `${id}: ${help} ${html}`),
  );
  const overGlass = incomplete
    .filter(({ id }) => id === CONTRAST_RULE)
    .flatMap(({ nodes }) => nodes.map(({ target }) => String(target[0])));
  expect([...defects, ...(await faintTexts(page, overGlass))]).toEqual([]);
}
