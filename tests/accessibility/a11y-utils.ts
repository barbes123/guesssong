import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const WCAG_22_AA_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22a',
  'wcag22aa',
];

type AxeViolation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number];

export interface AccessibilityScanOptions {
  include?: string[];
}

function formatViolations(violations: AxeViolation[]): string {
  return violations
    .map((violation) => {
      const nodes = violation.nodes
        .map((node) => [
          `  target: ${node.target.join(', ')}`,
          `  summary: ${node.failureSummary ?? node.any.map((check) => check.message).join('; ')}`,
          `  html: ${node.html}`,
        ].join('\n'))
        .join('\n');

      return [
        `${violation.id} (${violation.impact ?? 'unknown'}): ${violation.help}`,
        `Help: ${violation.helpUrl}`,
        nodes,
      ].join('\n');
    })
    .join('\n\n');
}

export async function expectNoAccessibilityViolations(
  page: Page,
  options: AccessibilityScanOptions = {},
): Promise<void> {
  let axe = new AxeBuilder({ page }).withTags(WCAG_22_AA_TAGS).disableRules(['color-contrast']);;

  if (options.include?.length) {
    axe = axe.include(options.include);
  }

  const { violations } = await axe.analyze();
  const details = formatViolations(violations);

  expect(
    violations,
    details
      ? `Accessibility violations found:\n\n${details}`
      : 'Expected no WCAG 2.2 Level AA accessibility violations.',
  ).toEqual([]);
}
