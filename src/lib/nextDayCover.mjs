// The one place that says where the next-day guarantee applies. Used by the page templates and by the copy guard in
// astro.config.mjs (plain .mjs so the config can load it).
//
// Cover: every excavator, 0.8T to 14.5T, across Sydney (Murphy, 20 Dec 2026; the guarantee is true and is not softened,
// Murphy, 30 Nov 2026). Wollongong and the Blue Mountains carry it for the 0.8T to 5.5T only (Will, 6 Dec 2026, portal
// 405c4ccf). Other regional towns stay subject to availability. The mini dumper is not in the guarantee.

// Their area pages keep the older sizes, and no "Book by 12pm" line, until Will confirms them (portal d1f0c703).
const UNCONFIRMED_TOWNS = ['appin', 'picton', 'richmond', 'windsor'];
const UP_TO_5T5_TOWNS = ['wollongong', 'blue-mountains'];
const OUTER_REGIONS = ['Hawkesbury', 'Macarthur', 'Illawarra', 'Blue Mountains', 'Central West', 'Mid North Coast', 'New England', 'Riverina', 'South Coast'];

/** @param {string} region */
export const isOuterRegion = (region) => OUTER_REGIONS.includes(region);

/** @param {string} machineSlug */
export const isCoveredMachine = (machineSlug) => machineSlug.endsWith('excavator');

/**
 * Machine and town pages (/hire/<machine>/<town>/).
 * @param {string} machineSlug
 * @param {{ slug: string; region: string }} location
 */
export const hasNextDay = (machineSlug, location) =>
  isCoveredMachine(machineSlug) &&
  ((UP_TO_5T5_TOWNS.includes(location.slug) && machineSlug !== '14-5t-excavator') || !OUTER_REGIONS.includes(location.region));

/**
 * The sizes named on an area page (/service-areas/<area>/).
 * @param {string} areaSlug
 */
export const nextDaySizes = (areaSlug) =>
  UNCONFIRMED_TOWNS.includes(areaSlug) ? '1.7T, 3.5T or 5.5T'
    : UP_TO_5T5_TOWNS.includes(areaSlug) ? '0.8T to 5.5T excavator'
    : '0.8T to 14.5T excavator';

// Built pages whose own copy already follows the cover above, so the copy guard leaves "next-day delivery" in them.
// On any other page the guard changes it to "delivery subject to availability": add a new page type here first.
const KEEPS_NEXT_DAY = [
  /^\/$/,
  /^\/(service-areas|blog|faq|answers|industries|about-us)\/([^/]+\/)?$/,
  // The mini excavator hub lists only the 0.8T, 1.7T and 3.5T.
  /^\/equipment\/(08t-mini|1t-mini|17t-mini|35t|55t|145t|mini)-excavator-hire-sydney\/$/,
  /^\/hire\/[^/]+\/[^/]+\/$/, // the template leaves it off for towns outside the cover
  /^\/hire\/[^/]*excavator\/use-case\/[^/]+\/$/,
  /^\/category\/(mini-)?excavators\/$/,
];

/** @param {string} path the page path, "/blog/" style */
export const keepsNextDay = (path) => KEEPS_NEXT_DAY.some((page) => page.test(path));

/**
 * "Book by 12pm for next-day delivery to <suburb>" stays on the area pages, bar the unconfirmed towns.
 * @param {string} path
 */
export const keepsDeadline = (path) => {
  const area = path.match(/^\/service-areas\/([^/]+)\/$/)?.[1];
  return !!area && !UNCONFIRMED_TOWNS.some((town) => area.startsWith(town));
};
