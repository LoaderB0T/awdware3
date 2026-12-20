import type { MenuIcon } from '@awdlab/shared';

/** Costumed users for the About menu item, drawn in Tabler's style (24px grid, 2px round strokes). */
const tabler = (d: string): MenuIcon => ({
  width: 24,
  height: 24,
  body: `<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${d}"/>`,
});

const head = 'M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0';
const face = 'M8.5 8a3.5 3.5 0 0 0 7 0';
const body = 'M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2';

export const userIcons: MenuIcon[] = [
  // bounty hunter: helmet with T visor
  tabler(`M7.5 11.5v-5a4.5 4.5 0 0 1 9 0v5h-3l-1.5-1.5l-1.5 1.5zM9.5 6.5h5M12 6.5v2.5${body}`),
  // astronaut: helmet with visor
  tabler(
    `M7 7a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 6a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z${body}M10 18h4`
  ),
  // ninja: masked head with knot tails
  tabler(
    `M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M8.3 5.5h7.4M8.3 8.5h7.4M10.5 7h.01M13.5 7h.01M15.8 7l3-2M15.8 7l3 1${body}`
  ),
  // alien: big head, slanted eyes
  tabler(
    `M12 2c3 0 5 2 5 4.5s-2.5 5.5-5 5.5s-5-3-5-5.5s2-4.5 5-4.5M9.5 6.5l1.5 1M14.5 6.5l-1.5 1${body}`
  ),
  // secret agent: fedora and shades
  tabler(`M6 6h12M8.5 6l1-3h5l1 3M8 8a4 4 0 0 0 8 0M8.5 8.5h7${body}M10 15l2 3l2-3`),
  // robot: boxy head with antenna
  tabler(
    'M8 5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1zM12 4v-2M10.5 7v.01M13.5 7v.01M7 7.5h1M16 7.5h1M6 21v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M12 18v.01'
  ),
  // cowboy: wide brim hat and bandana
  tabler(
    `M4 6.5c2 1.5 14 1.5 16 0M8 6.8l1-3.8h6l1 3.8M8.5 8.5a3.5 3.5 0 0 0 7 0${body}M10 15l2 2.5l2-2.5`
  ),
  // suit: tie
  tabler(`M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0${body}M11 15l1 1.5l1-1.5M12 16.5l-1 3l1 1.5l1-1.5z`),
  // wizard: pointy hat and beard
  tabler(
    'M6.5 8h11M8.5 8l3.5-7l3.5 7M8.5 9a3.5 3.5 0 0 0 7 0M9.5 11.5l2.5 3.5l2.5-3.5M6 21v-2a4 4 0 0 1 4-4M18 21v-2a4 4 0 0 0-4-4'
  ),
  // chef: toque and buttons
  tabler(
    `M9 7v-2a2 2 0 1 1 1.2-3.6a2 2 0 0 1 3.6 0a2 2 0 1 1 1.2 3.6v2zM8.5 8.5a3.5 3.5 0 0 0 7 0${body}M12 17v.01M12 19.5v.01`
  ),
  // king: crown
  tabler(`M8 6.5l.5-4.5l2 2l1.5-2.5l1.5 2.5l2-2l.5 4.5zM8.5 8a3.5 3.5 0 0 0 7 0${body}`),
  // superhero: mask and cape
  tabler(
    `M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M8.5 6.5h7M10 6.5v1M14 6.5v1M4.5 21l2-6M19.5 21l-2-6${body}M11 18l1-1.5l1 1.5`
  ),
  // graduate: mortarboard
  tabler(`M5.5 4l6.5-2.5l6.5 2.5l-6.5 2.5zM17 4.5v3.5M8.5 7a3.5 3.5 0 0 0 7 0${body}`),
  // snorkeler: mask and snorkel
  tabler(
    `M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M8.5 5.5h7v2.5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zM17.5 2v7.5a1.5 1.5 0 0 1-1.5 1.5h-2${body}`
  ),
  // DJ: headphones
  tabler(`${head}M6.5 9v-2a5.5 5.5 0 0 1 11 0v2M5.5 8h2v3h-2zM16.5 8h2v3h-2z${body}`),
  // construction worker: hard hat and vest
  tabler(`M6.5 6.5h11M8 6.5a4 4 0 0 1 8 0M12 2.5v4${face}${body}M9.5 15v6M14.5 15v6`),
  // farmer: straw hat and overalls
  tabler(`M4.5 6.5h15M8.5 6.5l1-3.5h5l1 3.5${face}${body}M10 15v6M14 15v6`),
  // jester: belled hat
  tabler(
    `M8 6.5h8M8.3 6.5c-.3-2.5-2.3-4.5-5-4l1.5 4.5M15.7 6.5c.3-2.5 2.3-4.5 5-4l-1.5 4.5M10 6.5l2-5l2 5M4.8 7.5v.01M19.2 7.5v.01M12 .5v.01M8.5 7.5a3.5 3.5 0 0 0 7 0${body}`
  ),
  // samurai: horned kabuto and armor
  tabler(`M7 6.5h10M8 6.5a4 4 0 0 1 8 0M9 3l-2-2M15 3l2-2${face}${body}M9 15v3h6v-3`),
  // witch: crooked hat
  tabler(`M4.5 7h15M8.5 7l3.5-6.5l3.5 6.5M12 .5l3 1${face}${body}`),
  // mummy: bandages
  tabler(`${head}M8.2 5.5l7.6 1M8.2 8l7.6-1M9 9.5l6 .8${body}M6 18l12-2`),
  // devil: horns and tail
  tabler(`${head}M8.5 4.5l-1.5-3M15.5 4.5l1.5-3${body}M18 18l2.5 2l.5-2.5`),
  // angel: halo and wings
  tabler(`${head}M8.5 1.5a3.5 1 0 1 0 7 0a3.5 1 0 1 0-7 0${body}M6 16l-3-3M18 16l3-3`),
  // cat: ears and whiskers
  tabler(`${head}M8.5 5l-.5-3.5l2.5 2M15.5 5l.5-3.5l-2.5 2M10 8.5l-2.5.5M14 8.5l2.5.5${body}`),
  // deep sea diver: brass helmet
  tabler(
    'M6.5 9a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M9.5 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M12 3.5v-1.5M6 21v-1a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1'
  ),
  // gentleman: top hat, monocle and moustache
  tabler(
    `M8.5 1.5h7v4h-7zM6.5 5.5h11M8.5 7.5a3.5 3.5 0 0 0 7 0M10 9.5c1 0 1.5-.5 2-1c.5.5 1 1 2 1M13.5 7a1 1 0 1 0 2 0a1 1 0 1 0-2 0${body}`
  ),
  // sheriff: hat and star badge
  tabler(
    `M4 6.5c2 1.5 14 1.5 16 0M8 6.8l1-3.8h6l1 3.8M8.5 8.5a3.5 3.5 0 0 0 7 0${body}M14.5 16.5l.5 1l1 .2l-.7.7l.2 1l-1-.5l-1 .5l.2-1l-.7-.7l1-.2z`
  ),
  // sleepyhead: nightcap and a z
  tabler(`M8 6a4 4 0 0 1 8 0zM15.5 5c2 0 3 1.5 3 4M18.5 9.5v.01${face}${body}M18 1h2l-2 2h2`),
];
