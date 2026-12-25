import { hirePath } from "./foldedHirePages";
export interface Equipment {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  longDescription: string;
  price: string;
  priceNum: string;
  weeklyPrice?: string;
  delivery: string;
  specs: { label: string; value: string }[];
  useCases: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const equipmentCatalog: Equipment[] = [
  {
    slug: "0-8t-mini-excavator",
    name: "0.8T Mini Excavator (SV08 Yanmar)",
    shortName: "0.8T Mini Excavator",
    category: "Excavators",
    description: "Ultra-compact mini excavator perfect for tight access residential jobs, backyard renovations, and narrow side passages.",
    longDescription: "The Yanmar SV08 is our smallest and most nimble machine, ideal for jobs where space is at a premium. With retractable tracks that narrow to under 700mm, it can access virtually any residential property.",
    price: "$220/day",
    priceNum: "220",
    weeklyPrice: "$1,100/week",
    delivery: "Quoted for your site",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "1,035 kg" },
      { label: "Max Digging Depth", value: "1,460 mm" },
      { label: "Track Width (retracted)", value: "680 mm" },
      { label: "Engine", value: "402J-05, 7.7 kW" }
    ],
    useCases: [
      { title: "Tight Access Excavation", desc: "Fits through standard gates and narrow side passages." },
      { title: "Landscaping", desc: "Ideal for garden beds, levelling, and small earthworks." },
      { title: "Plumbing Trenches", desc: "Precise trenching for sewer and stormwater pipes." },
      { title: "Pool Surrounds", desc: "Works in confined pool areas where larger machines can't access." }
    ],
    faqs: [
      { q: "What is the minimum access width for the 0.8T mini excavator?", a: "The Yanmar SV08 tracks can retract to approximately 680mm, allowing it to pass through most standard residential gates and narrow side passages." },
      { q: "Do I need a licence to operate a 0.8T mini excavator in NSW?", a: "No. No licence is needed to operate a mini excavator in NSW. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may also ask for an excavator ticket or verification of competency." },
      { q: "How much does it cost to hire a 0.8T mini excavator?", a: "BuildHire's 0.8T Yanmar SV08 starts from $220/day (incl GST). Weekly rate is $1,100/week (incl GST). Delivery and collection are quoted for your site and hire dates." }
    ]
  },
  {
    slug: "1t-mini-excavator",
    name: "1T Mini Excavator (Kubota U10-5)",
    shortName: "1T Mini Excavator",
    category: "Excavators",
    description: "Versatile 1-tonne mini excavator offering excellent digging power in confined spaces. Zero tail swing design.",
    longDescription: "The Kubota U10-5 combines compact dimensions with impressive digging capability. Its zero tail swing design means the rear of the machine stays within the track width with the tracks out, making it perfect for working in tight spaces.",
    price: "$220/day",
    priceNum: "220",
    weeklyPrice: "$1,100/week",
    delivery: "Quoted for your site",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "1,200 kg" },
      { label: "Max Digging Depth", value: "1,800 mm" },
      { label: "Track Width (retracted)", value: "750 mm" },
      { label: "Engine", value: "Kubota D722" }
    ],
    useCases: [
      { title: "Landscaping", desc: "Site preparation, levelling, and earthmoving for landscape construction." },
      { title: "Trenching", desc: "Fast and accurate trenching for utilities and drainage." },
      { title: "Site Clearing", desc: "Removing vegetation, topsoil, and debris from residential blocks." },
      { title: "Driveway Preparation", desc: "Excavating and levelling ground for new driveways." }
    ],
    faqs: [
      { q: "How much does it cost to hire a 1T mini excavator?", a: "BuildHire's 1T Kubota U10-5 starts from $220/day (incl GST). Weekly rate is $1,100/week (incl GST). Delivery and collection are quoted for your site and hire dates." },
      { q: "What is zero tail swing?", a: "Zero tail swing means the rear counterweight of the excavator does not extend beyond the track width when rotating. That holds with the tracks out. With the tracks pulled in, the rear can swing past them, so leave room beside walls and fences." },
      { q: "Do I need a licence to operate a 1T mini excavator in NSW?", a: "No. No licence is needed to operate a mini excavator in NSW. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may also ask for an excavator ticket or verification of competency." }
    ]
  },
  {
    slug: "1-7t-mini-excavator",
    name: "1.7T Mini Excavator (ViO17 Yanmar)",
    shortName: "1.7T Mini Excavator",
    category: "Excavators",
    description: "Our most popular mini excavator. Ideal for plumbing trenches, landscaping, and general earthmoving with true zero tail swing.",
    longDescription: "The Yanmar ViO17 is a 1.7T mini excavator for landscaping, trenching and residential earthworks across Sydney.",
    price: "$225.50/day",
    priceNum: "225.50",
    weeklyPrice: "$1,210/week",
    delivery: "Quoted for your site",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "1,785 kg" },
      { label: "Max Digging Depth", value: "2,210 mm" },
      { label: "Track Width (retracted)", value: "950 mm" },
      { label: "Engine", value: "Yanmar 3TNV70" }
    ],
    useCases: [
      { title: "Pool Excavation", desc: "Dig pool shells in residential backyards with precision and minimal disruption." },
      { title: "Deep Trench Digging", desc: "Lay sewer, stormwater, and electrical conduit at depth." },
      { title: "Retaining Walls", desc: "Excavate footings and prepare sites for retaining wall construction." },
      { title: "Demolition", desc: "Break up concrete slabs, driveways, and small structures." }
    ],
    faqs: [
      { q: "How much does it cost to hire a 1.7T mini excavator?", a: "BuildHire's 1.7T Yanmar ViO17 starts from $225.50/day (incl GST). Weekly rate is $1,210/week (incl GST). Delivery and collection are quoted for your site and hire dates." },
      { q: "What is the difference between a 0.8T and 1.7T mini excavator?", a: "The 1.7T excavator is larger and more powerful, offering greater digging depth (up to 2,210mm) and bucket capacity. It handles heavier earthworks and deeper trenches, and its tracks pull in to approximately 950mm for side access." },
      { q: "Do I need a licence to operate a 1.7T mini excavator in NSW?", a: "No. No licence is needed to operate a mini excavator in NSW. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may also ask for an excavator ticket or verification of competency." },
      { q: "Can the 1.7T excavator fit through a standard gate?", a: "It needs a clear opening wider than its tracks, which pull in to approximately 950mm. Measure the narrowest point on the way in before you book. If yours is tighter than that, call 1300 157 882 and we will help you pick a smaller machine." }
    ]
  },
  {
    slug: "3-5t-excavator",
    name: "3.5T Excavator (ViO35-7 Yanmar)",
    shortName: "3.5T Excavator",
    category: "Excavators",
    description: "Mid-size excavator delivering serious power for larger residential projects, pool excavations, and commercial site prep.",
    longDescription: "When the job demands more than a mini excavator can deliver, the Yanmar ViO35-7 steps up. This mid-size machine is the workhorse of residential construction: powerful enough for deep pool excavations and large earthworks, yet compact enough to access most suburban sites.",
    price: "$374/day",
    priceNum: "374",
    weeklyPrice: "$1,705/week",
    delivery: "Quoted for your site",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "3,490 kg" },
      { label: "Max Digging Depth", value: "3,250 mm" },
      { label: "Machine Width", value: "1,740 mm" },
      { label: "Engine", value: "Yanmar 3TNV88" }
    ],
    useCases: [
      { title: "Pool Excavation", desc: "Fast and efficient pool shell excavation for residential and commercial pools." },
      { title: "Large Earthworks", desc: "Site preparation, bulk earthmoving, and levelling for construction projects." },
      { title: "Commercial Trenching", desc: "Deep trenching for commercial utilities and drainage infrastructure." },
      { title: "Demolition", desc: "Structural demolition and concrete removal on larger sites." }
    ],
    faqs: [
      { q: "How much does it cost to hire a 3.5T excavator?", a: "BuildHire's 3.5T Yanmar ViO35-7 starts from $374/day (incl GST). Weekly rate is $1,705/week (incl GST). Delivery and collection are quoted for your site and hire dates." },
      { q: "What size jobs is the 3.5T excavator suited for?", a: "The 3.5T is ideal for mid-to-large residential projects including pool excavations, large landscaping jobs, and commercial site preparation. It offers significantly more power and reach than a mini excavator." },
      { q: "Do I need a licence to operate a 3.5T excavator in NSW?", a: "No. There is no NSW licence for operating an excavator, including the 3.5T. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may ask for an excavator ticket or verification of competency. If you are unsure, call us on 1300 157 882 before you book." }
    ]
  },
  {
    slug: "5-5t-excavator",
    name: "5.5T Excavator (ViO55 Yanmar)",
    shortName: "5.5T Excavator",
    category: "Excavators",
    description: "Heavy-duty 5.5-tonne excavator built for serious earthmoving, deep trenching, and civil construction projects.",
    longDescription: "The Yanmar ViO55 is BuildHire's 5.5 tonne excavator, designed for demanding civil and commercial construction projects. With exceptional digging depth and bucket capacity, it handles the jobs that smaller machines simply can't.",
    price: "$407/day",
    priceNum: "407",
    weeklyPrice: "$1,815/week",
    delivery: "Delivery & Collection* (third party transport, pricing on enquiry)",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "5,490 kg" },
      { label: "Max Digging Depth", value: "3,900 mm" },
      { label: "Machine Width", value: "1,990 mm" },
      { label: "Engine", value: "Yanmar 4TNV84T" }
    ],
    useCases: [
      { title: "Civil Construction", desc: "Road works, civil infrastructure, and large-scale earthmoving." },
      { title: "Deep Trenching", desc: "Deep utility trenches for commercial and civil projects." },
      { title: "Large Pool Excavation", desc: "Commercial pool and water feature excavation." },
      { title: "Site Clearing", desc: "Large-scale site clearing and preparation for major construction." }
    ],
    faqs: [
      { q: "How much does it cost to hire a 5.5T excavator?", a: "BuildHire's 5.5T Yanmar ViO55 starts from $407/day (incl GST). Weekly rate is $1,815/week (incl GST). Delivery is via third party transport. Call 1300 157 882 for a quote." },
      { q: "What is the maximum digging depth of the 5.5T excavator?", a: "The Yanmar ViO55 has a maximum digging depth of about 3,900mm (3.9 metres), making it suitable for deep utility trenches and civil construction." },
      { q: "Do I need a licence to operate a 5.5T excavator in NSW?", a: "No. There is no NSW licence for operating an excavator, including the 5.5T. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may ask for an excavator ticket or verification of competency. If you are unsure, call us on 1300 157 882 before you book." }
    ]
  },
  {
    slug: "14-5t-excavator",
    name: "14.5T Excavator (Case CX145C)",
    shortName: "14.5T Excavator",
    category: "Excavators",
    description: "Large 14.5-tonne excavator for major civil, commercial, and infrastructure projects.",
    longDescription: "The Case CX145C is a high-performance 14.5-tonne excavator built for demanding civil and commercial construction. Exceptional digging depth and bucket capacity for major earthworks.",
    price: "$539/day",
    priceNum: "539",
    weeklyPrice: "$2,200/week",
    delivery: "Delivery & Collection* (third party transport, pricing on enquiry)",
    specs: [
      { label: "Included", value: "Mud bucket, GP bucket and ripper" },
      { label: "Operating Weight", value: "14,900 kg" },
      { label: "Max Digging Depth", value: "5,510 mm" },
      { label: "Bucket Capacity", value: "0.50 m\u00b3" },
      { label: "Engine", value: "Isuzu GJ-A4JJ1X, 70.9 kW" }
    ],
    useCases: [
      { title: "Major Civil Construction", desc: "Road works, civil infrastructure, and large-scale earthmoving projects." },
      { title: "Deep Trenching", desc: "Deep utility trenches for commercial and civil infrastructure." },
      { title: "Large Pool & Dam Excavation", desc: "Commercial pool and water feature excavation at scale." },
      { title: "Bulk Earthworks", desc: "High-volume site preparation and bulk earthmoving for major construction." }
    ],
    faqs: [
      { q: "How much does it cost to hire a 14.5T excavator?", a: "BuildHire's 14.5T Case CX145C starts from $539/day. Weekly rate is $2,200/week (incl GST). Delivery and collection are quoted for your site. Call 1300 157 882 for a quote." },
      { q: "What is the maximum digging depth of the 14.5T excavator?", a: "The Case CX145C has a maximum digging depth of 5,510mm, making it suitable for deep civil trenches and major earthworks." },
      { q: "Do I need a licence to operate a 14.5T excavator in NSW?", a: "No. There is no NSW licence for operating an excavator, including the 14.5T. You must be able to run it safely, and on a construction site you need a White Card. The head contractor may ask for an excavator ticket or verification of competency. If you are unsure, call us on 1300 157 882 before you book." }
    ]
  },
  {
    slug: "mini-dumper-700kg",
    name: "Cormidi C7X 700kg Petrol High Tip",
    shortName: "700kg Mini Dumper",
    category: "Dumpers",
    description: "Tracked mini dumper with high-tip capability. Perfect for moving soil and materials across difficult terrain.",
    longDescription: "The Cormidi C7X tracked mini dumper is the perfect companion for moving materials in tight spaces and across difficult terrain. Its high-tip capability allows it to tip directly into skips and trailers.",
    price: "$220/day",
    priceNum: "220",
    weeklyPrice: "$1,100/week",
    delivery: "Quoted for your site",
    specs: [
      { label: "Payload", value: "700 kg" },
      { label: "Skip Volume", value: "0.35 m³" },
      { label: "Track Width", value: "600 mm" },
      { label: "High Tip Height", value: "1,600 mm" }
    ],
    useCases: [
      { title: "Tight Access Material Moving", desc: "Move soil and materials in confined spaces where wheelbarrows are too slow." },
      { title: "Landscaping", desc: "Transport mulch, soil, and aggregate across garden areas." },
      { title: "Pool Excavation", desc: "Remove excavated material from pool sites with limited access." },
      { title: "Slope Work", desc: "Tracked drive handles slopes and uneven terrain with ease." }
    ],
    faqs: [
      { q: "How much does it cost to hire the mini dumper?", a: "BuildHire's Cormidi C7X mini dumper starts from $220/day (incl GST). Weekly rate is $1,100/week (incl GST). Delivery and collection are quoted for your site and hire dates." },
      { q: "Can the mini dumper tip into a skip bin?", a: "Yes. The Cormidi C7X has a high-tip capability of 1,600mm, allowing it to tip directly into most standard skip bins and trailers." },
      { q: "Do I need a licence to operate the mini dumper?", a: "No licence is required to operate the mini dumper on private property in NSW." }
    ]
  }
];

export const equipment: Equipment[] = equipmentCatalog.map((item) => ({
  ...item,
  delivery: item.delivery === "Pick up only" ? item.delivery : "Price on request",
  faqs: item.faqs.map((faq) => ({
    ...faq,
    a: faq.a
      .replace(
        /Delivery & collection (?:starts from|is) \$\d+\./,
        "Delivery and collection are quoted for your site and hire dates."
      )
      .replace(
        /Delivery is via third party transport[.,]? [Cc]all 1300 157 882 for (?:a (?:delivery )?)?quote(?: to your site)?\./,
        "Delivery and collection are quoted for your site and hire dates."
      ),
  })),
}));

// The mini dumper has one page, /equipment/mini-dumper-hire-sydney/. Its /hire/ suburb pages were
// folded into it on 24 Dec 2026 (301s in public/_redirects), so /hire/ no longer builds them.
const MINI_DUMPER = "mini-dumper-700kg";
export const hirePageEquipment: Equipment[] = equipment.filter((item) => item.slug !== MINI_DUMPER);
// The main Sydney page for each machine. Links to "<machine> in Sydney" go here, not to the /hire/<machine>/sydney/ copy.
export const MACHINE_PAGES: Record<string, string> = {
  "0-8t-mini-excavator": "/equipment/08t-mini-excavator-hire-sydney/",
  "1t-mini-excavator": "/equipment/1t-mini-excavator-hire-sydney/",
  "1-7t-mini-excavator": "/equipment/17t-mini-excavator-hire-sydney/",
  "3-5t-excavator": "/equipment/35t-excavator-hire-sydney/",
  "5-5t-excavator": "/equipment/55t-excavator-hire-sydney/",
  "14-5t-excavator": "/equipment/145t-excavator-hire-sydney/",
  [MINI_DUMPER]: "/equipment/mini-dumper-hire-sydney/",
};
export const sydneyHirePath = (slug: string) =>
  MACHINE_PAGES[slug] ?? hirePath(slug, "sydney");
