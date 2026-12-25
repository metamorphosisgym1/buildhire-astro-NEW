import { sydneyHirePath } from "../data/equipment";

const MACHINES: Record<string, { slug: string; name: string }> = {
  "0.8T": { slug: "0-8t-mini-excavator", name: "0.8T mini excavator" },
  "1.7T": { slug: "1-7t-mini-excavator", name: "1.7T mini excavator" },
  "3.5T": { slug: "3-5t-excavator", name: "3.5T excavator" },
  "5.5T": { slug: "5-5t-excavator", name: "5.5T excavator" },
  "14.5T": { slug: "14-5t-excavator", name: "14.5T excavator" },
};

// Makes a function that turns machine sizes in a line ("1.7T or 3.5T") into links to the machine pages.
// Make one per page: only the first mention of each size becomes a link. Use with set:html.
export const machineLinks = () => {
  const linked = new Set<string>();
  return (text: string): string =>
    text.replace(/\b(?:0\.8|1\.7|3\.5|5\.5|14\.5)T\b(?: (?:Mini )?Excavator)?/g, (match) => {
      const size = match.split(" ")[0];
      if (linked.has(size)) return match;
      linked.add(size);
      const { slug, name } = MACHINES[size];
      return `<a href="${sydneyHirePath(slug)}" class="underline font-semibold">${match === size ? name : match}</a>`;
    });
};
