import type { MenuIcon } from '@awdlab/shared';

/** The "?" block (and the hit, empty one) for the projects menu item, drawn in Tabler's style. */
const tabler = (d: string): MenuIcon => ({
  width: 24,
  height: 24,
  body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${d}"/>`,
});

const block =
  'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2zM6.5 6.5v.01M17.5 6.5v.01M6.5 17.5v.01M17.5 17.5v.01';

export const blockIcon = tabler(block);
export const blockQuestionIcon = tabler(`${block}M12 16.5v.01M12 13.5a2.5 2.5 0 1 0-2.5-2.5`);
