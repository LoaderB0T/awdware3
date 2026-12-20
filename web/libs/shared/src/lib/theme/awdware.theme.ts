import { createTheme, createThemePart, createVariableTemplate, css } from '@awdlab/jig/themes/api';
import { baseStyles } from '@awdlab/jig/themes/base';
import { buttonControlTemplate } from '@awdlab/jig/themes/templates/button';
import { globalControlTemplate } from '@awdlab/jig/themes/templates/global';
import { iconControlTemplate } from '@awdlab/jig/themes/templates/icon';
import { tooltipControlTemplate } from '@awdlab/jig/themes/templates/tooltip';

import type {} from '@awdlab/jig/custom-types';

/**
 * The awdware look as a standalone jig theme, built only on jig's functional `base` parts.
 * Tokens and visuals come from the pre-jig awdware styles; only the controls the site uses
 * (button, icon, tooltip) are styled.
 */

// ---------------------------------------------------------------------------------- tokens

const colorsTemplate = createVariableTemplate({
  scope: 'color',
  variables: {
    background: { base: null, alt: null },
    border: null,
    highlight: { base: null, faint: null, medium: null, strong: null },
    text: { base: null, muted: null, subtle: null },
    primary: null,
    secondary: null,
    error: null,
  },
});

const colors = createThemePart({
  scope: 'color',
  variables: [colorsTemplate],
  root: {
    values: {
      background: { base: 'rgb(230, 232, 240)', alt: 'rgb(215, 218, 222)' },
      border: 'rgb(200, 205, 210)',
      highlight: {
        base: 'rgb(255 255 255)',
        faint: 'rgba(0, 0, 0, 0.01)',
        medium: 'rgba(255, 255, 255, 0.35)',
        strong: 'rgba(255, 255, 255, 0.6)',
      },
      text: { base: 'rgb(13, 13, 18)', muted: 'rgb(34, 34, 48)', subtle: 'rgb(67, 67, 108)' },
      primary: 'rgb(255, 0, 82)',
      secondary: 'rgb(255, 160, 30)',
      error: 'rgb(238, 31, 16)',
    },
  },
  dark: {
    values: {
      background: { base: 'rgb(18, 18, 18)', alt: 'rgb(25, 25, 25)' },
      border: 'rgb(35, 35, 35)',
      highlight: {
        base: 'rgb(0, 1, 20)',
        faint: 'rgba(255, 255, 255, 0.03)',
        medium: 'rgba(0, 0, 0, 0.2)',
        strong: 'rgba(0, 0, 0, 0.4)',
      },
      text: {
        base: 'rgb(242, 239, 234)',
        muted: 'rgb(190, 190, 200)',
        subtle: 'rgb(120, 120, 130)',
      },
      primary: 'rgb(255, 0, 82)',
      secondary: 'rgb(255, 190, 48)',
      error: 'rgb(238, 31, 16)',
    },
  },
});

const sizesTemplate = createVariableTemplate({
  scope: 'size',
  variables: { rounded: { sm: null, md: null } },
});

const sizes = createThemePart({
  scope: 'size',
  variables: [sizesTemplate],
  root: { values: { rounded: { sm: '2px', md: '10px' } } },
});

// ------------------------------------------------------------------------------- controls

/**
 * jig emits the global part with every control and resolves its dependencies, so the tokens are
 * on the page for the app's own styles too, not only for controls that read them.
 */
const globalStyles = createThemePart({
  controlTemplate: globalControlTemplate,
  base: baseStyles.global,
  dependencies: [colorsTemplate, sizesTemplate],
  root: {
    css: ({ v }) => css`
      --jig-color-scrollbar-thumb: ${v('color.border')};
    `,
  },
});

/**
 * - `gradient` the old `.button.fancy-button`: accent gradient that turns on hover, scale-up and
 *   a blur sweep.
 * - `action` a bare icon button whose glyph is painted with the accent gradient
 *   (`#awd-gradient`, defined once in the app shell) and grows on hover.
 */
const buttonStyles = createThemePart({
  controlTemplate: buttonControlTemplate,
  base: baseStyles.button,
  dependencies: [colorsTemplate, sizesTemplate],
  root: {
    css: ({ v, c }) => css`
      ${c('root')} {
        cursor: pointer;
        font-size: inherit;
        text-decoration: none;
        border: none;
        transform: scale(1);
      }

      ${c('root')}${c('kind-gradient')} {
        position: relative;
        display: inline-block;
        padding: 10px 15px;
        border-radius: ${v('size.rounded.sm')};
        font-weight: bold;
        text-align: center;
        color: ${v('color.background.base')};
        background: linear-gradient(
          var(--rotation),
          ${v('color.primary')},
          ${v('color.secondary')}
        );
        transition:
          --rotation 0.2s ease-in-out,
          transform 0.2s linear;
        &:hover,
        &:active,
        &:focus {
          --rotation: 200deg;
        }
        &:hover {
          transform: scale(1.1);
        }
        &::after {
          content: '';
          position: absolute;
          backdrop-filter: blur(3px);
          transform: scale(1.25);
          left: 0;
          top: 0;
          height: 100%;
          mask-image:
            linear-gradient(180deg, transparent 0%, black 10%, black 80%, transparent 100%),
            linear-gradient(90deg, transparent 0%, black 30%, black 90%, transparent 100%);
          mask-composite: intersect;
        }
        &:hover::after,
        &:focus-visible::after {
          animation: awd-blur-over 0.3s ease-in-out;
        }
      }

      ${c('root')}${c('kind-action')} {
        padding: 0;
        background: none;
        transition: transform 0.2s linear;
        svg * {
          stroke: url(#awd-gradient);
        }
        &:hover,
        &:focus-visible {
          transform: scale(var(--scale, 1.1));
          svg * {
            stroke: url(#awd-gradient-hover);
          }
        }
        &:focus-visible svg * {
          stroke: ${v('color.secondary')};
        }
      }

      @keyframes awd-blur-over {
        0% {
          width: 0;
          left: 0;
        }
        50% {
          width: 100%;
          left: 0;
        }
        100% {
          width: 0;
          left: 100%;
        }
      }
    `,
  },
});

/** The old skewed tooltip: framed top and bottom in the text color, slanted ends, no arrow. */
const tooltipStyles = createThemePart({
  controlTemplate: tooltipControlTemplate,
  base: baseStyles.tooltip,
  dependencies: [colorsTemplate],
  root: {
    css: ({ v, c }) => css`
      ${c('content')} {
        --frame: 5px solid ${v('color.text.base')};
        isolation: isolate;
        background: ${v('color.background.base')};
        color: ${v('color.text.base')};
        font-size: var(--tooltipFontSize, 32px);
        padding: var(--tooltipPadding, 10px);
        border-top: var(--frame);
        border-bottom: var(--frame);
        white-space: pre-line;
        &::before,
        &::after {
          content: '!';
          position: absolute;
          top: -5px;
          padding: var(--tooltipPadding, 10px);
          border-top: var(--frame);
          border-bottom: var(--frame);
          background: ${v('color.background.base')};
          color: ${v('color.background.base')};
          transform: skewX(-12deg) translateZ(-1px);
          z-index: -1;
        }
        &::before {
          left: -8px;
          border-left: var(--frame);
        }
        &::after {
          right: -8px;
          border-right: var(--frame);
        }
      }

      ${c('root')}:popover-open {
        animation: awd-tooltip-fade 0.2s linear forwards;
      }
      ${c('closing')}:popover-open {
        animation: awd-tooltip-fade 0.2s linear reverse forwards;
      }
      @keyframes awd-tooltip-fade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
    `,
  },
});

/** Tabler draws at stroke 2 and 1em; the old Font Awesome "light" glyphs were thinner and 1.25em. */
const iconStyles = createThemePart({
  controlTemplate: iconControlTemplate,
  base: baseStyles.icon,
  dependencies: [],
  root: {
    css: ({ c }) => css`
      ${c('root')}, ${c('default')} {
        width: 1.25em;
        height: 1.25em;
      }
      ${c('root')} svg * {
        stroke-width: 1.5;
      }
    `,
  },
});

// ---------------------------------------------------------------------------------- theme

export const AWD_KINDS = {
  button: ['gradient', 'action'] as const,
};

declare module '@awdlab/jig/custom-types' {
  export interface JigCustomTypes {
    kind: typeof AWD_KINDS;
  }
}

export const awdware = createTheme(
  'awdware',
  [colors, sizes, globalStyles, buttonStyles, tooltipStyles, iconStyles],
  { kinds: AWD_KINDS }
);
