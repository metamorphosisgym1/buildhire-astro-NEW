const OUTER_REGIONS = ['Hawkesbury', 'Macarthur', 'Illawarra', 'Blue Mountains', 'Central West', 'Mid North Coast', 'New England', 'Riverina', 'South Coast'];

// Next-day guarantee: every excavator, 0.8T to 14.5T, across Sydney (Murphy, 20 Dec 2026). Wollongong and the Blue Mountains
// carry it for the 0.8T to 5.5T only (Will, 6 Dec 2026, portal 405c4ccf). Other regional towns and the four outer towns
// Will has not confirmed (portal d1f0c703) stay subject to availability. The mini dumper is not in the guarantee.
export const hasNextDay = (machineSlug: string, location: { slug: string; region: string }): boolean =>
  machineSlug.endsWith('excavator') &&
  ((['wollongong', 'blue-mountains'].includes(location.slug) && machineSlug !== '14-5t-excavator') || !OUTER_REGIONS.includes(location.region));
