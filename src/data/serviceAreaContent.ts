// Service area content: unique copy, case studies, FAQs and local context per location
// Used by src/pages/service-areas/[locationSlug].astro

export interface ServiceAreaContent {
  slug: string;
  name: string;
  region: string;
  state: string;
  suburbs: string[];
  intro: string;
  bodyParagraph1: string;
  bodyParagraph2: string;
  bodyParagraph3: string;
  faqs: { q: string; a: string }[];
  nearbyAreas: string[];
  nearbyAreaSlugs: string[];
  coordinates: { lat: number; lng: number };
  /** Optional title tag, when the standard one repeats another page. */
  title?: string;
  /** H1 place name, when the plain name is also a suburb in another state. */
  h1Name?: string;
  /** Optional local section: facts for this area only. */
  local?: { heading: string; paragraphs: string[] };
  /** Optional machine picks, linked to the machine pages. */
  machines?: { name: string; href: string; why: string }[];
}

export const serviceAreaContent: ServiceAreaContent[] = [
  {
    slug: "sydney",
    name: "Sydney CBD",
    region: "City of Sydney",
    state: "NSW",
    suburbs: ["CBD", "Surry Hills", "Newtown", "Redfern", "Alexandria", "Zetland", "Waterloo", "Pyrmont"],
    intro: "Dry hire excavators for the Sydney CBD and city suburbs, from Surry Hills and Redfern to Alexandria, Zetland and Pyrmont. Machines come from our Arncliffe yard, and you or your operator run them.",
    bodyParagraph1: "City jobs are short on room: a terrace yard behind a side passage, a lane, or a basement with a ramp. Measure the narrowest point before you book, because that decides the machine. Book a 0.8T to 14.5T excavator before 12pm and we guarantee next-day delivery to the CBD and city suburbs.",
    bodyParagraph2: "For a terrace in Surry Hills, Newtown or Redfern, start with the 0.8T. Its tracks pull in to about 680mm. The 1T pulls in to about 750mm and the 1.7T to about 950mm. On open sites in Alexandria, Zetland and Waterloo, the 3.5T and 5.5T move more soil in a day, and the 14.5T Case is there for bulk earthworks.",
    bodyParagraph3: "Daily rates are shown online, plus GST, and delivery and collection are quoted for your site. Our online booking tool shows the hire price straight away, and our team takes same-day enquiries on 1300 157 882.",
    faqs: [
      { q: "Do you deliver excavators to the Sydney CBD?", a: "Yes. BuildHire delivers to the CBD, Surry Hills, Newtown, Redfern, Alexandria, Zetland, Waterloo and Pyrmont. Book a 0.8T to 14.5T excavator before 12pm for guaranteed next-day delivery." },
      { q: "What is the minimum hire period in the city?", a: "Our minimum hire period is one day. A week costs less than seven daily rates." },
      { q: "Do I need a licence to operate a mini excavator in Sydney?", a: "No licence is needed to operate an excavator in NSW. On a construction site you need a White Card. Our team provides a full machine induction on delivery so you're confident and safe from the first dig." }
    ],
    nearbyAreas: ["Parramatta", "Inner West", "Eastern Suburbs", "North Sydney", "Sutherland"],
    nearbyAreaSlugs: ["parramatta", "inner-west", "eastern-suburbs", "north-sydney", "sutherland"],
    coordinates: { lat: -33.8688, lng: 151.2093 },
    title: "Excavator Hire Sydney CBD & City Suburbs | BuildHire",
    local: {
      heading: "Street Work Hours and Unloading in the City",
      paragraphs: [
        "For work on its streets, the City of Sydney's standard hours in the city centre are 7am to 7pm Monday to Friday and 7am to 5pm Saturday. In Pyrmont they are 7.30am to 5pm on weekdays and 7am to 3.30pm on Saturday. In the other City suburbs they are 7.30am to 5.30pm on weekdays and 7.30am to 3.30pm on Saturday. There is no work on Sundays or public holidays without the City's written approval. On a private site, your development consent sets the hours, so check it first.",
        "Tell us where the truck can stop when you book. If the only spot is the street, ask the council whether you need approval to unload there.",
      ]
    },
    machines: [
      { name: "0.8T mini excavator", href: "/equipment/08t-mini-excavator-hire-sydney/", why: "Terraces and side passages. Tracks pull in to about 680mm." },
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Small yards and service trenches. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Footings and drainage where the gap is wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Open sites that need more reach. Digs to about 3.25m." },
    ]
  },
  {
    slug: "parramatta",
    name: "Parramatta",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Parramatta", "North Parramatta", "Westmead", "Harris Park", "Rosehill", "Woodville", "Granville", "South Granville"],
    intro: "BuildHire delivers excavators and construction equipment to Parramatta and all of Western Sydney: next-day arrival and transparent pricing.",
    bodyParagraph1: "Parramatta is the engine room of Western Sydney's construction boom. From high-density residential development along Church Street and Church Street North to infrastructure upgrades around Westmead and the Parramatta Light Rail corridor, demand for reliable plant hire has never been higher. BuildHire services Parramatta and the surrounding Western Sydney suburbs with a full fleet of dry hire excavators, mini dumpers and attachments.",
    bodyParagraph2: "For residential builders and landscapers working in Parramatta's established suburbs, our 1T and 1.7T mini excavators are a good fit, compact enough for side access and residential lots, powerful enough to handle pool excavations, retaining walls, and drainage work. Commercial builders and civil contractors in the Parramatta CBD and Westmead precinct rely on our 5.5T and 14.5T machines for bulk earthworks, footing excavations, and site preparation on larger projects.",
    bodyParagraph3: "BuildHire's delivery zone covers all of Parramatta LGA and the broader Western Sydney region including Granville, Merrylands, Wentworthville, Auburn, and Woodville. Book online for an instant price, or call our team for a same-day quote. Book a 0.8T to 14.5T excavator before 12pm and next-day delivery is guaranteed.",
    faqs: [
      { q: "Do you deliver excavators to Parramatta and Western Sydney?", a: "Yes. BuildHire delivers to all Parramatta suburbs and the wider Western Sydney region including Granville, Merrylands, Wentworthville, Auburn, and Woodville. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm." },
      { q: "What excavator sizes are available for hire in Parramatta?", a: "We offer excavators from 0.8T to 14.5T in Parramatta. The 1T and 1.7T mini excavators are a good fit for residential work, while the 3.5T to 5.5T range suits pool builds and drainage. Our 14.5T machine handles large commercial and civil projects." },
      { q: "How quickly can BuildHire deliver to Parramatta?", a: "Book a 0.8T to 14.5T excavator by 12pm and it is on site the next day, guaranteed. For anything urgent, call 1300 157 882." }
    ],
    nearbyAreas: ["Blacktown", "Merrylands", "Granville", "Auburn", "Seven Hills"],
    nearbyAreaSlugs: ["blacktown", "merrylands", "granville", "auburn", "seven-hills"],
    coordinates: { lat: -33.8150, lng: 151.0011 },
    local: {
      heading: "Site Hours and Heritage Ground in Parramatta",
      paragraphs: [
        "City of Parramatta says most building sites in its area can do noisy work from 7am to 5pm Monday to Friday and 8am to 5pm Saturday, with no work on Sundays or public holidays. Your own approval sets the hours for your site, so check it before you book a weekend dig.",
        "Some land in the old centre is protected. 45 Macquarie Street is one listed archaeological site, and the council's planning rules list others on Church Street and George Street. In NSW you need Heritage Council approval before you dig land that is likely to hold archaeological relics, with some exceptions. Ask the council about your address before you book a machine.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Back yards in Harris Park and Granville. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Pool digs, footings and drains behind a house. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "House and duplex sites with a driveway. About 1,740mm wide." },
      { name: "14.5T excavator", href: "/equipment/145t-excavator-hire-sydney/", why: "Bulk digging on commercial sites. Call 1300 157 882 about truck access." },
    ]
  },
  {
    slug: "penrith",
    name: "Penrith",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Penrith", "Kingswood", "St Marys", "Werrington", "Emu Plains", "Glenmore Park", "Jamisontown", "South Penrith"],
    intro: "BuildHire provides next-day excavator hire to Penrith and the greater Western Sydney region: late-model machines, transparent pricing, and a team that understands the demands of construction in Greater Western Sydney.",
    bodyParagraph1: "Penrith's construction sector is one of the fastest-growing in NSW, driven by the Western Sydney Airport at Badgerys Creek, the Penrith CBD renewal, and the ongoing residential expansion across Glenmore Park, Jordan Springs, and the Penrith Lakes precinct. BuildHire dry hires excavators, mini dumpers and attachments to Penrith builders, landscapers, plumbers and civil contractors.",
    bodyParagraph2: "The terrain around Penrith presents unique challenges, from the clay-heavy soils of the Nepean floodplain to the rocky ground common in Emu Plains and the Blue Mountains foothills. The 3.5T and 5.5T Yanmar excavators are the workhorse choice for Penrith residential builds, while the 14.5T Case excavator is built for the heavy earthworks that large-scale Western Sydney infrastructure projects demand.",
    bodyParagraph3: "BuildHire delivers to all Penrith suburbs including Kingswood, St Marys, Werrington, Emu Plains, Glenmore Park, and Jamisontown. Book a 0.8T to 14.5T excavator online or on 1300 157 882 before 12pm for guaranteed next-day delivery to your Penrith site. For Penrith operators who need equipment hire that keeps pace with Western Sydney's growth, BuildHire is the call to make.",
    faqs: [
      { q: "Do you deliver excavators to Penrith and the Blue Mountains?", a: "Yes. BuildHire delivers to Penrith and all surrounding suburbs including Kingswood, St Marys, Emu Plains, and Glenmore Park. We also service the Blue Mountains and Hawkesbury regions." },
      { q: "What is the best excavator size for residential work in Penrith?", a: "For most Penrith residential projects (pools, retaining walls, drainage, footings) the 3.5T or 5.5T Yanmar excavator is the ideal choice. For tight access, the 1T or 1.7T mini excavator is the right fit." },
      { q: "Can I hire an excavator in Penrith for just one day?", a: "Yes, our minimum hire period is one day. We also offer weekly rates that cost less than daily rates for projects running 6 to 7 days." }
    ],
    nearbyAreas: ["Blacktown", "Windsor", "Richmond", "Blue Mountains", "Liverpool"],
    nearbyAreaSlugs: ["blacktown", "windsor", "richmond", "blue-mountains", "liverpool"],
    coordinates: { lat: -33.7510, lng: 150.6942 }
  },
  {
    slug: "liverpool",
    name: "Liverpool",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Liverpool", "Moorebank", "Casula", "Prestons", "Warwick Farm", "Chipping Norton", "Miller", "Heckenberg"],
    intro: "BuildHire delivers excavators and construction equipment to Liverpool and South Western Sydney: owned fleet, next-day delivery, and pricing that's clear from the first click.",
    bodyParagraph1: "Liverpool is South Western Sydney's commercial and construction hub, with major residential development underway across Moorebank, Casula, Prestons, and the broader Liverpool LGA. The area's mix of established residential streets, new land releases, and industrial precincts creates demand for excavators across a wide range of project types, from pool builds and landscaping in established suburbs to bulk earthworks on new estates and drainage work in the Moorebank Intermodal precinct.",
    bodyParagraph2: "BuildHire's Liverpool delivery zone covers the full LGA and extends to Fairfield, Cabramatta, Chipping Norton, and Warwick Farm. Our fleet includes the compact 0.8T and 1T mini excavators for tight residential access, the versatile 3.5T and 5.5T machines for mid-size projects, and the 14.5T Case excavator for civil and commercial earthworks. If a machine breaks down, we have on call diesel mechanics. Our own drivers deliver every excavator except the 14.5T, which goes by third-party transport quoted for your site.",
    bodyParagraph3: "Booking excavator hire in Liverpool is straightforward with BuildHire. Get an instant online price in under 60 seconds, book your dates, and a 0.8T to 14.5T excavator booked by 12pm is on site the next day, guaranteed. Our team is also on 1300 157 882 for same-day enquiries and urgent requirements.",
    faqs: [
      { q: "Do you deliver excavators to Liverpool and South Western Sydney?", a: "Yes. BuildHire delivers to Liverpool and all surrounding suburbs including Moorebank, Casula, Prestons, Fairfield, Cabramatta, and Warwick Farm." },
      { q: "What excavator sizes are best for Liverpool residential projects?", a: "The 3.5T Yanmar is a good fit for Liverpool residential work: pool excavations, retaining walls, drainage. For tight access, the 1T or 1.7T mini excavator is ideal." },
      { q: "How do I get a quote for excavator hire in Liverpool?", a: "Use our online booking tool for an instant price in under 60 seconds, or call our team for a personalised quote. Prices are plus GST, and delivery and collection are quoted for your site." }
    ],
    nearbyAreas: ["Campbelltown", "Fairfield", "Bankstown", "Cabramatta", "Edmondson Park"],
    nearbyAreaSlugs: ["campbelltown", "fairfield", "bankstown", "cabramatta", "edmondson-park"],
    coordinates: { lat: -33.9200, lng: 150.9240 }
  },
  {
    slug: "campbelltown",
    name: "Campbelltown",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Campbelltown", "Macquarie Fields", "Ingleburn", "Minto", "Leumeah", "Bradbury", "Airds", "Ruse"],
    intro: "BuildHire delivers excavators and equipment to Campbelltown and the Macarthur region: next-day delivery, late-model machines, and pricing that's always transparent.",
    bodyParagraph1: "Campbelltown and the Macarthur region are at the centre of South Western Sydney's most significant residential and infrastructure growth. From the new estates of Oran Park and Gregory Hills to the established suburbs of Minto, Ingleburn, and Macquarie Fields, construction activity is constant, and the demand for reliable, well-maintained plant hire is high. BuildHire delivers late-model Yanmar and Case machines to Campbelltown from our Arncliffe yard, with day and week rates shown online.",
    bodyParagraph2: "The Campbelltown area's geology, predominantly shale and clay, requires excavators with the torque and bucket force to handle tough ground conditions. Our Yanmar ViO35 and ViO55 machines are well-suited to the conditions common across Campbelltown, Minto, and Ingleburn, while the 14.5T Case excavator handles the heavy earthworks required on larger Macarthur developments. For residential landscaping and pool builds in established Campbelltown suburbs, the compact 1T and 1.7T mini excavators provide the access and precision needed in tight residential lots.",
    bodyParagraph3: "BuildHire delivers to all Campbelltown suburbs and the broader Macarthur region including Picton, Appin, Camden, and Narellan. Book online for an instant price or call our team for a same-day quote. Book a 0.8T to 14.5T excavator before 12pm and next-day delivery to Campbelltown is guaranteed.",
    faqs: [
      { q: "Do you deliver excavators to Campbelltown and the Macarthur region?", a: "Yes. BuildHire delivers to Campbelltown and all surrounding areas including Minto, Ingleburn, Macquarie Fields, Oran Park, Gregory Hills, Camden, and Narellan." },
      { q: "What excavator is best for the clay and shale soils around Campbelltown?", a: "The 3.5T Yanmar ViO35 and 5.5T Yanmar ViO55 are the best choices for Campbelltown's soil conditions. Both have the bucket force and torque to handle heavy clay and shale efficiently." },
      { q: "Can I hire an excavator in Campbelltown for a weekend?", a: "Yes, we offer weekend hire. Book by 12pm Friday for Saturday delivery, or call our team to arrange weekend collection." }
    ],
    nearbyAreas: ["Liverpool", "Minto", "Camden", "Narellan", "Picton"],
    nearbyAreaSlugs: ["liverpool", "minto", "camden", "narellan", "picton"],
    coordinates: { lat: -34.0658, lng: 150.8143 }
  },
  {
    slug: "blacktown",
    name: "Blacktown",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Blacktown", "Seven Hills", "Kings Langley", "Quakers Hill", "Stanhope Gardens", "Marayong", "Lalor Park", "Kings Park"],
    intro: "BuildHire delivers excavators and construction equipment to Blacktown and the greater Western Sydney region: owned fleet, next-day delivery.",
    bodyParagraph1: "Blacktown is one of the most active construction markets in NSW. The LGA spans from the established suburbs of Seven Hills and Kings Langley through to the rapidly developing precincts of Stanhope Gardens, Quakers Hill, and the North West Growth Area. BuildHire dry hires excavators, mini dumpers and attachments to Blacktown builders, landscapers, pool contractors and civil operators.",
    bodyParagraph2: "Blacktown LGA has a wide mix of jobs, so the right size depends on the site. Compact 1T and 1.7T mini excavators handle the residential landscaping and pool work common in established Blacktown suburbs. The 3.5T and 5.5T Yanmar machines are the backbone of the residential construction trade: footings, drainage, retaining walls and site clearing. For the large-scale civil and infrastructure projects across the North West Growth Area, our 14.5T Case excavator delivers the capacity and reliability that major projects demand.",
    bodyParagraph3: "BuildHire delivers to all Blacktown suburbs including Seven Hills, Kings Langley, Quakers Hill, Stanhope Gardens, Marayong, Lalor Park, and Kings Park. Get an instant online price in under 60 seconds, or call our team for urgent requirements. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Blacktown and surrounding suburbs?", a: "Yes. BuildHire delivers to all Blacktown suburbs including Seven Hills, Kings Langley, Quakers Hill, Stanhope Gardens, and Marayong. We also service the broader Hills District and North West Sydney." },
      { q: "What is the best excavator for residential work in Blacktown?", a: "The 3.5T Yanmar ViO35 is a good fit for Blacktown residential projects: pools, footings, drainage, and retaining walls. For tight access, the 1T or 1.7T mini excavator is ideal." },
      { q: "How do I book excavator hire in Blacktown?", a: "Book online at buildhire.com.au for an instant price in under 60 seconds, or call our team. Book by 12pm for next-day delivery to Blacktown." }
    ],
    nearbyAreas: ["Parramatta", "Castle Hill", "Seven Hills", "Baulkham Hills", "Rouse Hill"],
    nearbyAreaSlugs: ["parramatta", "castle-hill", "seven-hills", "baulkham-hills", "rouse-hill"],
    coordinates: { lat: -33.7700, lng: 150.9060 }
  },
  {
    slug: "castle-hill",
    name: "Castle Hill",
    region: "Hills District",
    state: "NSW",
    suburbs: ["Castle Hill", "Baulkham Hills", "Norwest", "Bella Vista", "Kellyville", "Rouse Hill", "Winston Hills", "Pennant Hills"],
    intro: "BuildHire delivers excavators and construction equipment to Castle Hill and the Hills District: late-model machines, next-day delivery, and pricing that's always clear.",
    bodyParagraph1: "The Hills District is one of Sydney's most consistently active residential construction markets. Castle Hill, Baulkham Hills, Norwest, Bella Vista, and Kellyville are home to a high concentration of pool builders, landscapers, residential builders, and renovation contractors, all of whom need reliable plant hire that keeps pace with the Hills District's premium expectations. BuildHire delivers late-model Yanmar and Case machines to the Hills District, with day and week rates shown online.",
    bodyParagraph2: "The Hills District's residential lots, typically larger than inner-Sydney properties, are well-suited to the 3.5T and 5.5T Yanmar excavators, which provide the reach and bucket capacity needed for pool excavations, retaining walls, and drainage work on Hills District blocks. For projects with tight access or established gardens, the 1T and 1.7T mini excavators are the right choice. Our mini dumpers also handle spoil removal in the Hills District on pool and landscaping projects where truck access is limited.",
    bodyParagraph3: "BuildHire delivers to all Hills District suburbs including Castle Hill, Baulkham Hills, Norwest, Bella Vista, Kellyville, Rouse Hill, Winston Hills, and Pennant Hills. Book online for an instant price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Castle Hill and the Hills District?", a: "Yes. BuildHire delivers to all Hills District suburbs including Castle Hill, Baulkham Hills, Norwest, Bella Vista, Kellyville, Rouse Hill, and Pennant Hills." },
      { q: "What excavator is best for pool excavation in the Hills District?", a: "The 3.5T Yanmar ViO35 is a good fit for Hills District pool excavations. It has the reach and bucket capacity for most residential pools while remaining manoeuvrable on standard residential lots." },
      { q: "Do you also hire mini dumpers in Castle Hill?", a: "Yes. Our mini dumpers are available alongside excavator hire and are ideal for spoil removal on Hills District pool and landscaping projects where truck access is restricted." }
    ],
    nearbyAreas: ["Blacktown", "Baulkham Hills", "Kellyville", "Rouse Hill", "Hornsby"],
    nearbyAreaSlugs: ["blacktown", "baulkham-hills", "kellyville", "rouse-hill", "hornsby"],
    coordinates: { lat: -33.7300, lng: 151.0040 },
    local: {
      heading: "Early Starts and Late Finishes in the Hills",
      paragraphs: [
        "Your development consent sets the hours you can dig. The Hills Shire Council says it only lets a job run outside those hours in exceptional or unforeseen cases, and you have to apply first. It will not approve early morning starts, and even an approved job must stop by 8pm.",
        "If you do get approval, the council's conditions include telling the neighbours and giving them the site manager's contact details. Book the machine for enough days to finish inside your normal hours. A 7 day week costs less than seven single days.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Side access and small yards. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Yards where the gap is wider than about 950mm. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Retaining walls, drainage and bigger digs with driveway access. About 1,740mm wide." },
      { name: "Mini dumper", href: "/equipment/mini-dumper-hire-sydney/", why: "Moves soil out to the street when a truck cannot get in." },
    ]
  },
  {
    slug: "hornsby",
    name: "Hornsby",
    region: "Upper North Shore",
    state: "NSW",
    suburbs: ["Hornsby", "Waitara", "Normanhurst", "Thornleigh", "Pennant Hills", "Beecroft", "Cheltenham", "Asquith"],
    intro: "BuildHire delivers excavators and construction equipment to Hornsby and the Upper North Shore: late-model Yanmar machines, next-day delivery, and transparent pricing.",
    bodyParagraph1: "Hornsby and the Upper North Shore present some of Sydney's most challenging excavation conditions. Steep blocks, sandstone bedrock, and established trees are common across the area's residential lots. Whether you're excavating a pool on a sloping Hornsby block, installing drainage in Pennant Hills, or preparing footings in Beecroft, we have the right machine for the job.",
    bodyParagraph2: "The 1.7T and 3.5T Yanmar mini excavators are a good fit for Hornsby residential work, with the reach and bucket force needed for sandstone and clay conditions. The 1.7T pulls its tracks in to about 950mm for the tight access common on Upper North Shore properties; the 3.5T is about 1,740mm wide, so it needs a gate wider than that. For larger projects, the 5.5T Yanmar provides additional capacity without sacrificing the precision needed on sloping or constrained sites. Our mini dumpers also handle spoil removal in Hornsby where truck access is limited by steep driveways or narrow streets.",
    bodyParagraph3: "BuildHire delivers to all Hornsby suburbs and the broader Upper North Shore including Waitara, Normanhurst, Thornleigh, Pennant Hills, Beecroft, Cheltenham, and Asquith. Get an instant online price in under 60 seconds, or call our team for a same-day quote. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Hornsby and the Upper North Shore?", a: "Yes. BuildHire delivers to Hornsby and all Upper North Shore suburbs including Waitara, Normanhurst, Thornleigh, Pennant Hills, Beecroft, and Cheltenham." },
      { q: "What excavator is best for sandstone and steep blocks in Hornsby?", a: "The 1.7T Yanmar ViO17 and 3.5T Yanmar ViO35 are the best choices for Hornsby's sandstone and sloping block conditions. Both have the precision and bucket force needed for these challenging sites." },
      { q: "Can you deliver a mini dumper alongside an excavator in Hornsby?", a: "Yes. You can book an excavator and a mini dumper together for Hornsby and Upper North Shore sites where spoil removal by truck is not practical due to steep or narrow access." }
    ],
    nearbyAreas: ["Castle Hill", "Pymble", "Gordon", "Turramurra", "Chatswood"],
    nearbyAreaSlugs: ["castle-hill", "pymble", "gordon", "turramurra", "chatswood"],
    coordinates: { lat: -33.7030, lng: 151.0990 }
  },
  {
    slug: "sutherland",
    name: "Sutherland",
    region: "Sutherland Shire",
    state: "NSW",
    suburbs: ["Sutherland", "Jannali", "Loftus", "Kirrawee", "Gymea", "Miranda", "Caringbah", "Cronulla"],
    intro: "BuildHire delivers excavators and construction equipment to Sutherland Shire: owned fleet, next-day delivery, and pricing that's always clear from the first quote.",
    bodyParagraph1: "Sutherland Shire is one of Sydney's most active residential renovation and construction markets. The area's mix of established homes on generous blocks, coastal properties, and new infill development creates consistent demand for reliable excavator hire across pool builds, landscaping, drainage, and residential construction. BuildHire dry hires excavators and mini dumpers to Sutherland Shire builders, pool contractors and landscapers.",
    bodyParagraph2: "The Sutherland Shire's terrain (sandstone, clay, and coastal sand depending on the suburb) requires a versatile fleet. Our 1T and 1.7T mini excavators handle the tight access common in established Sutherland Shire residential lots, while the 3.5T and 5.5T Yanmar machines are the workhorses for pool excavations, retaining walls, and drainage work. For coastal properties in Cronulla and Caringbah, our team understands the specific challenges of working near the water table and in sandy soils.",
    bodyParagraph3: "BuildHire delivers to all Sutherland Shire suburbs including Jannali, Loftus, Kirrawee, Gymea, Miranda, Caringbah, Cronulla, and Engadine. Book online for an instant price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Sutherland Shire?", a: "Yes. BuildHire delivers to all Sutherland Shire suburbs including Sutherland, Miranda, Caringbah, Cronulla, Engadine, Kirrawee, and Gymea." },
      { q: "What excavator is best for pool excavation in the Sutherland Shire?", a: "The 3.5T Yanmar ViO35 is a good fit for Sutherland Shire pool excavations. It handles the area's sandstone and clay conditions well and fits most residential lots." },
      { q: "Do you deliver to Cronulla and coastal Sutherland Shire suburbs?", a: "Yes. We deliver to all coastal Sutherland Shire suburbs including Cronulla, Caringbah, and Gymea. Our team is familiar with the specific challenges of coastal and sandy-soil sites." }
    ],
    nearbyAreas: ["Cronulla", "Miranda", "Caringbah", "St George", "Hurstville"],
    nearbyAreaSlugs: ["cronulla", "miranda", "caringbah", "st-george", "hurstville"],
    coordinates: { lat: -34.0300, lng: 151.0560 },
    local: {
      heading: "Digging Past Your Front Boundary in Sutherland Shire",
      paragraphs: [
        "The strip between your boundary and the road is council land. You need a Road Opening Permit from Sutherland Shire Council before you excavate there, because pipes and cables run under it. You also apply for a road opening to connect your drains to the council's stormwater drain in the street.",
        "A skip bin on the road or nature strip needs council approval too. It can stay up to 14 days on the nature strip or footpath, or 7 days on the road. A skip on your own land does not need a permit. If the skip sits out the front, a mini dumper can bring the soil to it from the back yard.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Garden and drainage work down a side path. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Trenches and footings where the gap is wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Pools, retaining walls and drainage. About 1,740mm wide." },
      { name: "Mini dumper", href: "/equipment/mini-dumper-hire-sydney/", why: "Fits narrow side access and tips straight into a skip or trailer." },
    ]
  },
  {
    slug: "chatswood",
    name: "Chatswood",
    region: "Lower North Shore",
    state: "NSW",
    suburbs: ["Chatswood", "Willoughby", "Artarmon", "St Leonards", "Crows Nest", "Lane Cove", "Lindfield", "Roseville"],
    intro: "BuildHire delivers excavators and construction equipment to Chatswood and the Lower North Shore: late-model machines, next-day delivery, and pricing that's always transparent.",
    bodyParagraph1: "Chatswood and the Lower North Shore represent some of Sydney's most premium residential and mixed-use construction markets. From the high-density apartment and commercial development along the Chatswood CBD corridor to the established residential renovation market in Willoughby, Artarmon, and Lane Cove, demand for reliable, professional plant hire is constant. BuildHire delivers to the Lower North Shore with the same next-day reliability and transparent pricing we bring to every Sydney job.",
    bodyParagraph2: "Lower North Shore projects often involve constrained sites: narrow streets, established gardens, and tight residential lots where machine selection is critical. Our 0.8T and 1T mini excavators are specifically suited to these conditions, providing the access and precision needed for inner-suburban residential work. For larger projects (basement excavations, retaining walls, and drainage upgrades) the 3.5T and 5.5T Yanmar machines deliver the capacity needed while remaining manoeuvrable on Lower North Shore sites.",
    bodyParagraph3: "BuildHire delivers to all Lower North Shore suburbs including Chatswood, Willoughby, Artarmon, St Leonards, Crows Nest, Lane Cove, Lindfield, and Roseville. Get an instant online price in under 60 seconds, or call our team for a same-day quote. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Tree Roots and Street Space in Chatswood",
      paragraphs: [
        "Before you dig near a tree in Chatswood, check Willoughby Council's tree guide. It sets a protection zone out from the trunk of 12 times the trunk's width, measured at chest height. A trunk 500mm wide gets a zone 6m out in every direction. The guide says no machine digging or trenching, no parked plant and no piled soil inside it. You also need a permit to remove or prune most trees over 4 metres tall, and a wide trunk or crown can trigger it on a shorter tree.",
        "If the truck or machine has to stand on the road or footpath, you need an occupation permit. The council takes at least 10 business days to process it and wants a traffic plan with the form. Within 100 metres of traffic lights, or on a state or regional road, you may need state transport approval as well. Parts of North Chatswood and South Chatswood are heritage conservation areas, so ask the council about your address before you dig.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Chatswood and the Lower North Shore?", a: "Yes. BuildHire delivers to all Lower North Shore suburbs including Chatswood, Willoughby, Artarmon, St Leonards, Crows Nest, and Lane Cove." },
      { q: "What is the best excavator for tight residential sites in Chatswood?", a: "The 0.8T and 1T mini excavators are ideal for tight Lower North Shore residential sites. For larger projects, the 1.7T (tracks pull in to about 950mm) or the 3.5T (about 1,740mm wide, so it needs a gate wider than that) provides more capacity." },
      { q: "Do you deliver to North Sydney and Crows Nest?", a: "Yes. North Sydney, Crows Nest, St Leonards, and Artarmon are all within our Lower North Shore delivery zone. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm." }
    ],
    nearbyAreas: ["North Sydney", "Lane Cove", "Mosman", "Hornsby", "Ryde"],
    nearbyAreaSlugs: ["north-sydney", "lane-cove", "mosman", "hornsby", "ryde"],
    coordinates: { lat: -33.7980, lng: 151.1810 }
  },
  {
    slug: "st-george",
    name: "St George",
    region: "Southern Sydney",
    state: "NSW",
    suburbs: ["Arncliffe", "Kogarah", "Hurstville", "Rockdale", "Bexley", "Penshurst", "Mortdale", "Oatley", "Beverly Hills"],
    intro: "St George is our home patch. The BuildHire yard is on the Princes Highway in Arncliffe, and we dry hire excavators and mini dumpers to every St George suburb.",
    bodyParagraph1: "The St George area (spanning Kogarah, Hurstville, Rockdale, and the surrounding Southern Sydney suburbs) is one of the most densely developed residential markets in Sydney. The area's established housing stock, combined with significant infill development and unit construction, creates consistent demand for reliable excavator hire across drainage upgrades, pool builds, retaining walls, and residential construction. BuildHire services the St George area with the same next-day reliability and transparent pricing we bring to every Sydney job.",
    bodyParagraph2: "St George's residential lots are typically compact by Sydney standards, which means machine selection is critical. Our 0.8T and 1T mini excavators are purpose-built for tight urban residential access: narrow side gates, established gardens, and constrained backyards where a full-size machine simply won't fit. For pool excavations and larger drainage projects in Hurstville, Rockdale, and Bexley, the 1.7T and 3.5T Yanmar machines provide the right balance of capacity and manoeuvrability. Our mini dumpers also handle spoil removal in the St George area where truck access is restricted.",
    bodyParagraph3: "BuildHire delivers to all St George suburbs including Arncliffe, Kogarah, Hurstville, Rockdale, Bexley, Penshurst, Mortdale, Oatley, and Beverly Hills. Get an instant online price in under 60 seconds, or call our team for a same-day quote. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Kogarah, Hurstville, and Rockdale?", a: "Yes. BuildHire delivers to all St George suburbs including Kogarah, Hurstville, Rockdale, Bexley, Penshurst, Mortdale, and Oatley." },
      { q: "What is the best excavator for tight residential sites in the St George area?", a: "The 0.8T and 1T mini excavators are ideal for the compact residential lots common in the St George area. For pool excavations and larger drainage work, the 1.7T or 3.5T Yanmar is the right choice." },
      { q: "Do you also hire mini dumpers in the St George area?", a: "Yes. Mini dumpers are available alongside excavator hire and are a good fit in the St George area for spoil removal where truck access is restricted by tight residential access." }
    ],
    nearbyAreas: ["Sutherland", "Hurstville", "Kogarah", "Rockdale", "Bankstown"],
    nearbyAreaSlugs: ["sutherland", "hurstville", "kogarah", "rockdale", "bankstown"],
    coordinates: { lat: -33.9700, lng: 151.1200 },
    local: {
      heading: "Pick Up From the Arncliffe Yard",
      paragraphs: [
        "We deliver to every St George suburb. You can also collect the machine from 178 Princes Hwy, Arncliffe, by arrangement. A plant trailer for the 1.7T is $50 a day, plus GST. Call 1300 157 882 to set a time.",
        "The yard answers the phone 5am to 8pm, 7 days.",
      ]
    },
    machines: [
      { name: "0.8T mini excavator", href: "/equipment/08t-mini-excavator-hire-sydney/", why: "Side gates in Bexley, Kogarah and Rockdale. Tracks pull in to about 680mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Footings, drainage and yard levelling. Needs a gap wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Bigger digs with driveway access. About 1,740mm wide." },
      { name: "Mini dumper", href: "/equipment/mini-dumper-hire-sydney/", why: "Moves the soil out where a truck cannot reach." },
    ]
  },
  {
    slug: "wollongong",
    name: "Wollongong",
    region: "Illawarra",
    state: "NSW",
    suburbs: ["Wollongong CBD", "Figtree", "Fairy Meadow", "Thirroul", "Corrimal", "Unanderra", "Dapto", "Shellharbour"],
    intro: "BuildHire delivers excavators and construction equipment to Wollongong and the Illawarra region: late-model machines, transparent pricing, and reliable delivery.",
    bodyParagraph1: "Wollongong and the Illawarra region have a strong and diverse construction market, from residential development and renovation in the coastal suburbs of Thirroul and Fairy Meadow to industrial and infrastructure projects in the Port Kembla precinct and the Dapto growth corridor. BuildHire delivers to the Illawarra with the same equipment quality and service standards we bring to every Sydney job.",
    bodyParagraph2: "The Illawarra's coastal sand, clay and rocky escarpment ground need a versatile fleet. Our compact 1T and 1.7T mini excavators handle residential landscaping and pool work in the coastal suburbs, while the 3.5T and 5.5T Yanmar machines are the workhorses for residential construction and drainage work across the broader Wollongong area. For industrial and civil projects in Port Kembla and Unanderra, call us about the 14.5T Case.",
    bodyParagraph3: "BuildHire delivers to all Wollongong suburbs. Book a 0.8T to 5.5T excavator before 12pm for guaranteed next-day delivery, or call us for a delivery quote.",
    faqs: [
      { q: "Do you deliver excavators to Wollongong and the Illawarra?", a: "Yes. BuildHire delivers to Wollongong suburbs, including Dapto. Book a 0.8T to 5.5T excavator before 12pm for guaranteed next-day delivery." },
      { q: "What excavator is best for coastal Wollongong projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for coastal Wollongong residential work. Both handle the sandy and clay soils common in the Illawarra well." },
      { q: "Do you deliver to Kiama and Shellharbour?", a: "Yes. Kiama and Shellharbour are within our Illawarra delivery zone. Contact our team to confirm delivery lead times for these locations." }
    ],
    nearbyAreas: ["Kiama", "Shellharbour", "Nowra", "Sydney CBD"],
    nearbyAreaSlugs: ["kiama", "shellharbour", "nowra", "sydney"],
    coordinates: { lat: -34.4278, lng: 150.8931 },
    local: {
      heading: "Hiring From Sydney to the Illawarra",
      paragraphs: [
        "Your machine comes down from our Arncliffe yard by truck. For the 14.5T, call 1300 157 882 to set a day.",
        "Delivery and collection are quoted for your site, so a longer hire spreads that cost over more days. A week also costs less than seven daily rates.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Yards and garden work in Thirroul and Fairy Meadow. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Footings, trenches and landscaping. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "House sites and drainage. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Bigger house and civil sites around Dapto. Digs to about 3.9m." },
    ]
  },
  // --- Remaining 69 locations with concise but unique copy ---
  {
    slug: "manly",
    name: "Manly",
    region: "Northern Beaches",
    state: "NSW",
    suburbs: ["Manly", "Fairlight", "Balgowlah", "Seaforth", "Clontarf", "Brookvale", "Dee Why", "Curl Curl"],
    intro: "BuildHire delivers excavators and construction equipment to Manly and the Northern Beaches: next-day delivery, late-model machines, and transparent pricing for coastal Sydney projects.",
    bodyParagraph1: "Manly and the Northern Beaches combine some of Sydney's most desirable residential addresses with some of its most challenging excavation conditions. Sandy soils, coastal water tables, steep blocks, and established gardens are the norm across Manly, Fairlight, Balgowlah, and Seaforth.",
    bodyParagraph2: "The 1T and 1.7T mini excavators are a good fit for Manly and Northern Beaches residential work, compact enough for tight coastal access, with the precision needed for sandy and variable soil conditions. For larger projects, the 3.5T Yanmar provides additional capacity while remaining manoeuvrable on Northern Beaches sites. Our mini dumpers also handle spoil removal across the Northern Beaches where truck access is limited by narrow coastal streets.",
    bodyParagraph3: "BuildHire delivers to all Northern Beaches suburbs including Manly, Fairlight, Balgowlah, Seaforth, Dee Why, Brookvale, Curl Curl, and Frenchs Forest. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Manly and the Northern Beaches?", a: "Yes. BuildHire delivers to all Northern Beaches suburbs including Manly, Dee Why, Brookvale, Frenchs Forest, and Curl Curl." },
      { q: "What excavator handles sandy coastal soils best?", a: "The 1T and 1.7T mini excavators are ideal for sandy Northern Beaches soils. Their compact size and precise controls are well-suited to coastal residential conditions." },
      { q: "Do you deliver mini dumpers to the Northern Beaches?", a: "Yes. Mini dumpers are available alongside excavator hire across the Northern Beaches and are a good fit for spoil removal on coastal sites with restricted truck access." }
    ],
    nearbyAreas: ["Northern Beaches", "Dee Why", "Brookvale", "Frenchs Forest", "Chatswood"],
    nearbyAreaSlugs: ["northern-beaches", "dee-why", "brookvale", "frenchs-forest", "chatswood"],
    coordinates: { lat: -33.7969, lng: 151.2877 }
  },
  {
    slug: "bondi",
    name: "Bondi",
    region: "Eastern Suburbs",
    state: "NSW",
    suburbs: ["Bondi", "Bondi Junction", "Bondi Beach", "Tamarama", "Bronte", "Coogee", "Randwick", "Maroubra"],
    intro: "BuildHire delivers excavators and construction equipment to Bondi and the Eastern Suburbs: compact machines for tight urban sites, next-day delivery.",
    bodyParagraph1: "The Eastern Suburbs are among Sydney's most densely developed residential areas, with compact lots, narrow streets, and established gardens creating unique challenges for excavation work. BuildHire's compact fleet, particularly the 0.8T and 1T mini excavators, is purpose-built for Eastern Suburbs residential projects where access is tight and precision is essential. From pool builds in Bondi to drainage upgrades in Coogee and retaining walls in Randwick, we deliver the right machine for the job.",
    bodyParagraph2: "Eastern Suburbs projects often require the smallest possible machine footprint. Our 0.8T Yanmar SV08 is a good fit for the tightest Eastern Suburbs sites. It fits through a standard 900mm gate and can work in backyards where no other machine can operate. For slightly larger projects, the 1T Kubota U10-5 provides additional capacity while still fitting through most residential access points. Our mini dumpers also handle spoil removal in the Eastern Suburbs where truck access is impossible.",
    bodyParagraph3: "BuildHire delivers to all Eastern Suburbs including Bondi, Bondi Junction, Tamarama, Bronte, Coogee, Randwick, and Maroubra. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Bondi and the Eastern Suburbs?", a: "Yes. BuildHire delivers to all Eastern Suburbs including Bondi, Coogee, Randwick, Maroubra, and Bronte." },
      { q: "What is the smallest excavator you hire in the Eastern Suburbs?", a: "Our smallest machine is the 0.8T Yanmar SV08. It fits through a 900mm gate and can work in backyards where no other excavator can operate. It suits tight Eastern Suburbs sites." },
      { q: "Do you hire mini dumpers in the Eastern Suburbs?", a: "Yes. Mini dumpers are available alongside excavator hire and are essential for spoil removal on Eastern Suburbs sites where truck access is not possible." }
    ],
    nearbyAreas: ["Eastern Suburbs", "Inner West", "Sydney CBD", "St George"],
    nearbyAreaSlugs: ["eastern-suburbs", "inner-west", "sydney", "st-george"],
    coordinates: { lat: -33.8915, lng: 151.2767 }
  },
  {
    slug: "bankstown",
    name: "Bankstown",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Bankstown", "Punchbowl", "Yagoona", "Greenacre", "Condell Park", "Chester Hill", "Bass Hill", "Sefton"],
    intro: "BuildHire delivers excavators and construction equipment to Bankstown and South Western Sydney: owned fleet, next-day delivery, and pricing that's always upfront.",
    bodyParagraph1: "Bankstown and its surrounding South Western Sydney suburbs are home to a high concentration of residential builders, landscapers, pool contractors, and tradespeople who rely on consistent, reliable plant hire. The area's mix of established residential lots and newer infill development creates demand for excavators across a wide range of project types, from pool builds and drainage in Punchbowl and Greenacre to retaining walls and site preparation in Chester Hill and Bass Hill.",
    bodyParagraph2: "BuildHire's Bankstown delivery zone covers the full Canterbury-Bankstown LGA and extends to Yagoona, Condell Park, Sefton, and the surrounding suburbs. Our 1T and 1.7T mini excavators are a good fit for Bankstown residential work, while the 3.5T Yanmar handles larger pool excavations and drainage projects. If a machine breaks down, we have on call diesel mechanics.",
    bodyParagraph3: "BuildHire delivers to all Bankstown suburbs including Punchbowl, Yagoona, Greenacre, Condell Park, Chester Hill, Bass Hill, and Sefton. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Bankstown and Canterbury?", a: "Yes. BuildHire delivers to all Bankstown and Canterbury suburbs including Punchbowl, Yagoona, Greenacre, Condell Park, and Chester Hill." },
      { q: "What excavator is best for residential work in Bankstown?", a: "The 1.7T Yanmar ViO17 is a good fit for Bankstown residential projects, compact enough for residential access, with the capacity for pool excavations and drainage work." },
      { q: "How quickly can you deliver to Bankstown?", a: "Book by 12pm for next-day delivery to Bankstown and all Canterbury-Bankstown suburbs." }
    ],
    nearbyAreas: ["Liverpool", "Fairfield", "Cabramatta", "Strathfield", "Burwood"],
    nearbyAreaSlugs: ["liverpool", "fairfield", "cabramatta", "strathfield", "burwood"],
    coordinates: { lat: -33.9175, lng: 151.0340 },
    local: {
      heading: "Council Permits for Road and Footpath Work in Bankstown",
      paragraphs: [
        "You need a work permit from Canterbury-Bankstown Council to stand an excavator or other plant on the road or footpath. The property owner's consent has to go in with it, and a new online account can take two business days to set up. Sort that out before you pick a hire date.",
        "Digging up the road or footpath itself needs a separate road opening permit, and only licensed plumbers, builders and contractors can apply for one. A new stormwater connection to the council's drains needs its own approval too.",
      ]
    },
    machines: [
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Drains, footings and small pools. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Knock down rebuild and duplex sites with a driveway. About 1,740mm wide." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Site cuts and deeper drainage. Digs to about 3.9m." },
      { name: "Mini dumper", href: "/equipment/mini-dumper-hire-sydney/", why: "Moves soil from the back yard to a skip or truck out front." },
    ]
  },
  {
    slug: "inner-west",
    name: "Inner West",
    region: "Inner West Sydney",
    state: "NSW",
    suburbs: ["Newtown", "Marrickville", "Leichhardt", "Balmain", "Rozelle", "Annandale", "Glebe", "Petersham"],
    intro: "BuildHire delivers excavators and construction equipment to the Inner West: compact machines for tight urban sites, next-day delivery, and transparent pricing.",
    bodyParagraph1: "The Inner West is one of Sydney's most active renovation and residential construction markets. Terrace houses, narrow blocks, and tight street access are the norm across Newtown, Marrickville, Leichhardt, and Balmain, which means machine selection is critical. BuildHire's compact fleet is purpose-built for Inner West conditions: our 0.8T and 1T mini excavators fit through standard residential gates and can work in backyards where larger machines simply cannot operate.",
    bodyParagraph2: "Inner West projects typically involve drainage upgrades, pool builds in compact backyards, retaining walls, and underpinning work on terrace houses. Our 0.8T Yanmar SV08 and 1T Kubota U10-5 are the machines of choice for these projects: precise, compact, and powerful enough to handle the clay and sandstone soils common across the Inner West. Our mini dumpers are also essential in the Inner West for spoil removal where truck access is blocked by narrow streets and parked cars.",
    bodyParagraph3: "BuildHire delivers to all Inner West suburbs including Newtown, Marrickville, Leichhardt, Balmain, Rozelle, Annandale, Glebe, and Petersham. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to the Inner West?", a: "Yes. BuildHire delivers to all Inner West suburbs including Newtown, Marrickville, Leichhardt, Balmain, Rozelle, and Glebe." },
      { q: "What is the best excavator for tight Inner West terrace sites?", a: "The 0.8T Yanmar SV08 is the best choice for tight Inner West terrace sites. It fits through a 900mm gate and can work in the compact backyards common across the Inner West." },
      { q: "Do you hire mini dumpers in the Inner West?", a: "Yes. Mini dumpers are essential for Inner West projects where truck access is blocked by narrow streets. You can book an excavator and a mini dumper together." }
    ],
    nearbyAreas: ["Sydney CBD", "Strathfield", "Burwood", "Bankstown", "Eastern Suburbs"],
    nearbyAreaSlugs: ["sydney", "strathfield", "burwood", "bankstown", "eastern-suburbs"],
    coordinates: { lat: -33.9000, lng: 151.1500 },
    local: {
      heading: "Brick Footpaths and Rock Breaking Hours in the Inner West",
      paragraphs: [
        "Many Inner West streets have brick footpaths from the early 20th century. Inner West Council counts them as heritage, so you need its approval to open one. The bricks have to be lifted carefully, stored safely and laid again on 20mm of river sand. If your pipe or drain runs under an Inner West Council footpath or road, get a Road Opening Permit before you dig.",
        "Under that permit, work normally runs 7am to 6pm Monday to Friday and 8am to 1pm Saturday, with none on Sundays or public holidays. Rock breaking hours are shorter: 8am to 12pm Monday to Saturday, and 2pm to 5pm Monday to Friday, for no more than 3 hours at a stretch. Plan your hammer hire for street work around those hours. A skip bin on the road needs its own permit.",
      ]
    },
    machines: [
      { name: "0.8T mini excavator", href: "/equipment/08t-mini-excavator-hire-sydney/", why: "Terraces and side passages. Tracks pull in to about 680mm. It does not take attachments." },
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Small yards and service trenches. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Drains and footings where the gap is wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Sites with lane or driveway access. About 1,740mm wide." },
    ]
  },
  // Generic template for remaining locations
  {
    slug: "northern-beaches",
    name: "Northern Beaches",
    region: "Northern Beaches",
    state: "NSW",
    suburbs: ["Dee Why", "Brookvale", "Frenchs Forest", "Narrabeen", "Mona Vale", "Newport", "Avalon", "Palm Beach"],
    intro: "BuildHire delivers excavators and construction equipment across the Northern Beaches: next-day delivery, late-model machines, and transparent pricing for coastal Sydney projects.",
    bodyParagraph1: "The Northern Beaches stretch from Manly to Palm Beach, encompassing some of Sydney's most sought-after residential addresses and some of its most challenging excavation conditions. Sandy soils, coastal water tables, and steep blocks are common across Dee Why, Narrabeen, Mona Vale, and Newport. BuildHire's fleet is selected to handle these conditions, and our team delivers to all Northern Beaches suburbs with the same reliability and service standards that Sydney operators have come to expect.",
    bodyParagraph2: "For Northern Beaches residential work (pool builds, landscaping, drainage, and retaining walls) the 1T and 1.7T mini excavators are a good fit. For a mini excavator on a tight Northern Beaches side passage, the 0.8T pulls its tracks in to about 680mm, the 1T to about 750mm and the 1.7T to about 950mm. For larger projects, the 3.5T Yanmar provides additional capacity. Our mini dumpers handle spoil removal where truck access is limited by narrow coastal streets and steep driveways.",
    bodyParagraph3: "BuildHire delivers to all Northern Beaches suburbs from Manly to Palm Beach including Dee Why, Brookvale, Frenchs Forest, Narrabeen, Mona Vale, Newport, and Avalon. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators across the Northern Beaches?", a: "Yes. BuildHire delivers to all Northern Beaches suburbs from Manly to Palm Beach including Dee Why, Brookvale, Narrabeen, Mona Vale, and Newport." },
      { q: "What excavator is best for sandy Northern Beaches soils?", a: "The 1T and 1.7T mini excavators are ideal for sandy Northern Beaches conditions, compact and precise, with the bucket force needed for coastal residential work." },
      { q: "Do you deliver to Palm Beach and Avalon?", a: "Yes. Palm Beach and Avalon are within our Northern Beaches delivery zone. Book a 0.8T to 14.5T excavator before 12pm for guaranteed next-day delivery." }
    ],
    nearbyAreas: ["Manly", "Dee Why", "Brookvale", "Frenchs Forest", "Chatswood"],
    nearbyAreaSlugs: ["manly", "dee-why", "brookvale", "frenchs-forest", "chatswood"],
    coordinates: { lat: -33.7500, lng: 151.2800 },
    local: {
      heading: "Sandstone, Slopes and Wet Ground on the Northern Beaches",
      paragraphs: [
        "Most of the south and west of the Northern Beaches sits on Hawkesbury sandstone, often under shallow sandy soil. The northern peninsula and the Collaroy plateau sit on Narrabeen rock, which is less stable. A 2022 geotechnical review for Northern Beaches Council says landslides are relatively common on those slopes, especially where people have cut into them or stormwater collects.",
        "So on a sloping block, ask the council whether you need a geotechnical report before you dig. If you expect sandstone, add a hydraulic hammer to the hire. On low ground, the review says high groundwater and soft soil can be a problem, so plan for water in a deeper hole.",
      ]
    },
    machines: [
      { name: "0.8T mini excavator", href: "/equipment/08t-mini-excavator-hire-sydney/", why: "The tightest side paths. Tracks pull in to about 680mm. It does not take attachments." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Pools and retaining walls where the gap is wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Bigger digs with driveway access. Digs to about 3.25m." },
      { name: "Hydraulic hammer", href: "/equipment/excavator-attachment-hire-sydney/", why: "Breaks sandstone. We match it to machines from the 1T up." },
      { name: "Mini dumper", href: "/equipment/mini-dumper-hire-sydney/", why: "Carries soil and rock out to the street when a truck cannot get in." },
    ]
  },
  {
    slug: "eastern-suburbs",
    name: "Eastern Suburbs",
    region: "Eastern Suburbs",
    state: "NSW",
    suburbs: ["Bondi", "Coogee", "Randwick", "Maroubra", "Kingsford", "Kensington", "Paddington", "Woollahra"],
    intro: "BuildHire delivers compact excavators and construction equipment to the Eastern Suburbs: purpose-built for tight urban sites, next-day delivery.",
    bodyParagraph1: "The Eastern Suburbs demand the most compact machines in BuildHire's fleet. Narrow lots, established gardens, and tight street access across Bondi, Coogee, Randwick, and Maroubra mean that machine selection is the difference between a project that runs smoothly and one that stalls before it starts. Our 0.8T and 1T mini excavators are purpose-built for Eastern Suburbs conditions: small enough to fit through standard residential gates, precise enough for work in established gardens, and powerful enough to handle the clay and sandstone soils common across the area.",
    bodyParagraph2: "Pool builds, drainage upgrades, and retaining walls are the most common project types in the Eastern Suburbs, and BuildHire's compact fleet handles all three. The 0.8T Yanmar SV08 is a good fit for the tightest sites, while the 1T Kubota U10-5 provides additional capacity for slightly larger projects. Our mini dumpers are essential for Eastern Suburbs spoil removal where truck access is blocked by parked cars and narrow streets.",
    bodyParagraph3: "BuildHire delivers to all Eastern Suburbs including Bondi, Coogee, Randwick, Maroubra, Kingsford, Kensington, Paddington, and Woollahra. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to the Eastern Suburbs?", a: "Yes. BuildHire delivers to all Eastern Suburbs including Bondi, Coogee, Randwick, Maroubra, Kingsford, Paddington, and Woollahra." },
      { q: "What is the smallest excavator available for Eastern Suburbs projects?", a: "Our 0.8T Yanmar SV08 is the smallest machine in our fleet. It fits through a 900mm gate and is ideal for the tight residential sites common across the Eastern Suburbs." },
      { q: "How do I book an excavator for an Eastern Suburbs project?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to the Eastern Suburbs." }
    ],
    nearbyAreas: ["Bondi", "Sydney CBD", "Inner West", "St George"],
    nearbyAreaSlugs: ["bondi", "sydney", "inner-west", "st-george"],
    coordinates: { lat: -33.9000, lng: 151.2500 }
  },
  {
    slug: "hills-district",
    name: "Hills District",
    region: "Hills District",
    state: "NSW",
    suburbs: ["Castle Hill", "Baulkham Hills", "Kellyville", "Rouse Hill", "Norwest", "Bella Vista", "Winston Hills", "Cherrybrook"],
    intro: "BuildHire delivers excavators and construction equipment across the Hills District: late-model machines, next-day delivery, and pricing that's always transparent.",
    bodyParagraph1: "The Hills District is one of Sydney's most consistently active residential construction markets. Large blocks, premium residential builds, and a high concentration of pool builders and landscapers create strong and consistent demand for reliable plant hire. BuildHire delivers to all Hills District suburbs with late-model Yanmar and Case machines, next-day delivery, and transparent pricing, with delivery and collection quoted for your site.",
    bodyParagraph2: "Hills District residential lots are typically larger than inner-Sydney properties, which makes the 3.5T and 5.5T Yanmar excavators a good fit for pool excavations, retaining walls, and drainage work. For projects with tight access or established gardens, the 1T and 1.7T mini excavators provide the precision needed. Our mini dumpers also handle spoil removal across the Hills District on pool and landscaping projects.",
    bodyParagraph3: "BuildHire delivers to all Hills District suburbs including Castle Hill, Baulkham Hills, Kellyville, Rouse Hill, Norwest, Bella Vista, Winston Hills, and Cherrybrook. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators across the Hills District?", a: "Yes. BuildHire delivers to all Hills District suburbs including Castle Hill, Baulkham Hills, Kellyville, Rouse Hill, Norwest, and Bella Vista." },
      { q: "What excavator is best for pool excavation in the Hills District?", a: "The 3.5T Yanmar ViO35 is a good fit for Hills District pool excavations. It has the reach and capacity for most residential pools on Hills District blocks." },
      { q: "Do you also hire mini dumpers in the Hills District?", a: "Yes. Mini dumpers are available alongside excavator hire and are a good fit in the Hills District for spoil removal on pool and landscaping projects." }
    ],
    nearbyAreas: ["Castle Hill", "Baulkham Hills", "Kellyville", "Rouse Hill", "Blacktown"],
    nearbyAreaSlugs: ["castle-hill", "baulkham-hills", "kellyville", "rouse-hill", "blacktown"],
    coordinates: { lat: -33.7300, lng: 151.0000 }
  },
  {
    slug: "baulkham-hills",
    name: "Baulkham Hills",
    region: "Hills District",
    state: "NSW",
    suburbs: ["Baulkham Hills", "Winston Hills", "Bella Vista", "Norwest", "Crestwood", "Glenwood", "Parklea", "Stanhope Gardens"],
    intro: "BuildHire delivers excavators and construction equipment to Baulkham Hills and the Hills District: next-day delivery, late-model machines.",
    bodyParagraph1: "Baulkham Hills is at the heart of the Hills District's residential construction activity. The suburb's mix of established homes on generous blocks and newer infill development creates consistent demand for excavator hire across pool builds, retaining walls, drainage, and residential construction. BuildHire delivers to Baulkham Hills and all surrounding Hills District suburbs with the same reliability and service standards we bring to every Sydney job.",
    bodyParagraph2: "For Baulkham Hills residential projects, the 3.5T Yanmar ViO35 is a good fit. It has the reach and bucket capacity for pool excavations and retaining walls on standard Hills District blocks. For projects with tight access or established gardens, the 1.7T Yanmar provides the precision needed. Our mini dumpers also handle spoil removal in Baulkham Hills on pool and landscaping projects where truck access is restricted.",
    bodyParagraph3: "BuildHire delivers to Baulkham Hills and all surrounding Hills District suburbs including Winston Hills, Bella Vista, Norwest, Crestwood, and Stanhope Gardens. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Baulkham Hills?", a: "Yes. BuildHire delivers to Baulkham Hills and all surrounding Hills District suburbs including Winston Hills, Bella Vista, Norwest, and Stanhope Gardens." },
      { q: "What excavator is best for residential work in Baulkham Hills?", a: "The 3.5T Yanmar ViO35 is a good fit for Baulkham Hills residential projects: pool excavations, retaining walls, and drainage." },
      { q: "How do I book excavator hire in Baulkham Hills?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Baulkham Hills." }
    ],
    nearbyAreas: ["Castle Hill", "Kellyville", "Blacktown", "Parramatta", "Rouse Hill"],
    nearbyAreaSlugs: ["castle-hill", "kellyville", "blacktown", "parramatta", "rouse-hill"],
    coordinates: { lat: -33.7600, lng: 150.9800 }
  },
  {
    slug: "kellyville",
    name: "Kellyville",
    region: "Hills District",
    state: "NSW",
    suburbs: ["Kellyville", "Kellyville Ridge", "Beaumont Hills", "Rouse Hill", "Stanhope Gardens", "Parklea", "Glenwood", "Quakers Hill"],
    intro: "BuildHire delivers excavators and construction equipment to Kellyville and the Hills District: late-model machines, next-day delivery, and transparent pricing.",
    bodyParagraph1: "Kellyville and Kellyville Ridge are among the Hills District's most active residential construction areas, with a mix of established homes and newer estate development across Beaumont Hills, Stanhope Gardens, and the surrounding suburbs. BuildHire delivers to Kellyville and all Hills District suburbs with late-model machines, next-day delivery, and pricing with delivery and collection quoted for your site.",
    bodyParagraph2: "The 3.5T and 5.5T Yanmar excavators are a good fit for Kellyville residential work: pool excavations, retaining walls, drainage, and footing preparation. For projects with tight access, the 1.7T mini excavator provides the precision needed. Our mini dumpers also handle spoil removal in Kellyville on pool and landscaping projects.",
    bodyParagraph3: "BuildHire delivers to Kellyville and all surrounding Hills District suburbs including Kellyville Ridge, Beaumont Hills, Rouse Hill, and Stanhope Gardens. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Kellyville?", a: "Yes. BuildHire delivers to Kellyville and all surrounding Hills District suburbs including Kellyville Ridge, Beaumont Hills, Rouse Hill, and Stanhope Gardens." },
      { q: "What excavator is best for Kellyville residential projects?", a: "The 3.5T Yanmar ViO35 is a good fit for Kellyville residential work: pool excavations, retaining walls, and drainage." },
      { q: "How do I book excavator hire in Kellyville?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Kellyville." }
    ],
    nearbyAreas: ["Castle Hill", "Baulkham Hills", "Rouse Hill", "Blacktown", "Parramatta"],
    nearbyAreaSlugs: ["castle-hill", "baulkham-hills", "rouse-hill", "blacktown", "parramatta"],
    coordinates: { lat: -33.7200, lng: 150.9600 }
  },
  {
    slug: "rouse-hill",
    name: "Rouse Hill",
    region: "Hills District",
    state: "NSW",
    suburbs: ["Rouse Hill", "Box Hill", "Schofields", "Riverstone", "Marsden Park", "Stanhope Gardens", "Beaumont Hills", "Kellyville Ridge"],
    intro: "BuildHire delivers excavators and construction equipment to Rouse Hill and the North West Growth Area: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Rouse Hill and the surrounding North West Growth Area (Box Hill, Schofields, Riverstone, and Marsden Park) represent some of the fastest-growing residential precincts in NSW. New land releases, estate development, and infrastructure construction create constant demand for reliable plant hire. BuildHire delivers to Rouse Hill and the North West Growth Area with late-model machines and next-day delivery.",
    bodyParagraph2: "For new estate construction in Rouse Hill and Box Hill, the 5.5T and 14.5T excavators are the workhorses for bulk earthworks and footing preparation. For residential landscaping and pool work in established Rouse Hill streets, the 3.5T Yanmar is a good fit. Our full fleet is available across the North West Growth Area.",
    bodyParagraph3: "BuildHire delivers to Rouse Hill and all North West Growth Area suburbs including Box Hill, Schofields, Riverstone, and Marsden Park. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Rouse Hill and the North West Growth Area?", a: "Yes. BuildHire delivers to Rouse Hill, Box Hill, Schofields, Riverstone, and Marsden Park." },
      { q: "What excavator is best for new estate construction in Rouse Hill?", a: "The 5.5T Yanmar ViO55 is a good fit for Rouse Hill estate construction: bulk earthworks, footing excavation, and drainage." },
      { q: "How do I book excavator hire in Rouse Hill?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Rouse Hill." }
    ],
    nearbyAreas: ["Kellyville", "Box Hill", "Schofields", "Riverstone", "Marsden Park"],
    nearbyAreaSlugs: ["kellyville", "box-hill", "schofields", "riverstone", "marsden-park"],
    coordinates: { lat: -33.6900, lng: 150.9200 }
  },
  {
    slug: "marsden-park",
    name: "Marsden Park",
    region: "North West Sydney",
    state: "NSW",
    suburbs: ["Marsden Park", "Riverstone", "Schofields", "Box Hill", "Colebee", "Grantham Farm", "Bungarribee", "Blacktown"],
    intro: "BuildHire delivers excavators and construction equipment to Marsden Park and North West Sydney: next-day delivery, late-model machines, and transparent pricing for new estate construction.",
    bodyParagraph1: "Marsden Park and the surrounding North West Sydney growth corridor are among the most active construction precincts in NSW. New land releases, estate development, and infrastructure construction across Marsden Park, Riverstone, Schofields, and Box Hill create constant demand for reliable plant hire. BuildHire delivers to this corridor with late-model machines and next-day delivery.",
    bodyParagraph2: "For Marsden Park estate construction, the 5.5T and 14.5T excavators handle bulk earthworks and footing preparation on new lots. For residential landscaping and pool work in established streets, the 3.5T Yanmar is a good fit. Our full fleet is available across the North West Sydney growth corridor.",
    bodyParagraph3: "BuildHire delivers to Marsden Park and all North West Sydney growth area suburbs including Riverstone, Schofields, Box Hill, and Colebee. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Marsden Park?", a: "Yes. BuildHire delivers to Marsden Park and all surrounding North West Sydney suburbs including Riverstone, Schofields, and Box Hill." },
      { q: "What excavator is best for new estate construction in Marsden Park?", a: "The 5.5T Yanmar ViO55 and 14.5T Case are a good fit for Marsden Park estate construction, for bulk earthworks and footing excavation." },
      { q: "How do I book excavator hire in Marsden Park?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Marsden Park." }
    ],
    nearbyAreas: ["Rouse Hill", "Box Hill", "Schofields", "Riverstone", "Blacktown"],
    nearbyAreaSlugs: ["rouse-hill", "box-hill", "schofields", "riverstone", "blacktown"],
    coordinates: { lat: -33.7000, lng: 150.8600 }
  },
  {
    slug: "box-hill",
    name: "Box Hill",
    region: "North West Sydney",
    state: "NSW",
    suburbs: ["Box Hill", "Box Hill Industrial", "Rouse Hill", "Marsden Park", "Schofields", "Riverstone", "Kellyville Ridge", "Beaumont Hills"],
    intro: "BuildHire delivers excavators and construction equipment to Box Hill and North West Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Box Hill is one of the newest and most rapidly developing residential precincts in NSW. The Box Hill Priority Growth Area spans thousands of hectares of new residential, commercial, and industrial land, creating enormous demand for reliable plant hire. BuildHire delivers to Box Hill and the surrounding North West Sydney growth corridor with late-model machines and next-day delivery.",
    bodyParagraph2: "For Box Hill estate construction, the 5.5T and 14.5T excavators handle the bulk earthworks, drainage, and footing preparation required on new residential and commercial lots. Our full fleet is available across the Box Hill precinct, with delivery coordinated to meet the fast-paced construction schedules common in new estate development.",
    bodyParagraph3: "BuildHire delivers to Box Hill and all surrounding North West Sydney suburbs including Rouse Hill, Marsden Park, Schofields, and Riverstone. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Box Hill?", a: "Yes. BuildHire delivers to Box Hill and all surrounding North West Sydney suburbs including Rouse Hill, Marsden Park, Schofields, and Riverstone." },
      { q: "What excavator is best for Box Hill estate construction?", a: "The 14.5T Case and 5.5T Yanmar are a good fit for Box Hill estate construction, for bulk earthworks, drainage and footing excavation." },
      { q: "How do I book excavator hire in Box Hill?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Box Hill." }
    ],
    nearbyAreas: ["Rouse Hill", "Marsden Park", "Schofields", "Riverstone", "Kellyville"],
    nearbyAreaSlugs: ["rouse-hill", "marsden-park", "schofields", "riverstone", "kellyville"],
    coordinates: { lat: -33.6800, lng: 150.9000 }
  },
  {
    slug: "schofields",
    name: "Schofields",
    region: "North West Sydney",
    state: "NSW",
    suburbs: ["Schofields", "Riverstone", "Marsden Park", "Box Hill", "Rouse Hill", "Quakers Hill", "Colebee", "Grantham Farm"],
    intro: "BuildHire delivers excavators and construction equipment to Schofields and North West Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Schofields and Riverstone are at the centre of North West Sydney's residential growth corridor. New estates, infrastructure upgrades, and commercial development create constant demand for reliable plant hire. BuildHire delivers to Schofields and all surrounding North West Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Schofields estate construction, the 5.5T Yanmar and 14.5T Case are a good fit for bulk earthworks and footing preparation. For residential landscaping and pool work in established streets, the 3.5T Yanmar handles most project requirements. Our full fleet is available across the Schofields area.",
    bodyParagraph3: "BuildHire delivers to Schofields and all surrounding North West Sydney suburbs including Riverstone, Marsden Park, Box Hill, and Quakers Hill. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Cut, Fill and Salty Soil in Schofields",
      paragraphs: [
        "Blacktown Council's growth area plan covers the Schofields precinct. On house lots there, it limits digging and filling to 500mm from the level the ground is at now. The council will look at going past 500mm, but it weighs up how the work will look, so get your levels approved first. If you are bringing fill in, the council wants a validation report on it before it is placed.",
        "The plan's salinity guide says cutting into a slope can expose salty soil or groundwater, and that soil should go back in the order it came out. So keep topsoil and deeper clay in separate piles as you dig. To dig up a council road or footpath, for a pipe or a cable, lodge a road opening permit at least 10 business days before the work.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Schofields?", a: "Yes. BuildHire delivers to Schofields and all surrounding North West Sydney suburbs including Riverstone, Marsden Park, and Box Hill." },
      { q: "What excavator is best for Schofields residential construction?", a: "The 5.5T Yanmar ViO55 is a good fit for Schofields residential construction: bulk earthworks, footing excavation, and drainage." },
      { q: "How do I book excavator hire in Schofields?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Schofields." }
    ],
    nearbyAreas: ["Riverstone", "Marsden Park", "Box Hill", "Rouse Hill", "Blacktown"],
    nearbyAreaSlugs: ["riverstone", "marsden-park", "box-hill", "rouse-hill", "blacktown"],
    coordinates: { lat: -33.7100, lng: 150.8700 }
  },
  {
    slug: "riverstone",
    name: "Riverstone",
    region: "North West Sydney",
    state: "NSW",
    suburbs: ["Riverstone", "Schofields", "Marsden Park", "Quakers Hill", "Colebee", "Grantham Farm", "Box Hill", "Rouse Hill"],
    intro: "BuildHire delivers excavators and construction equipment to Riverstone and North West Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Riverstone is a key suburb in North West Sydney's growth corridor, with new residential estates, commercial development, and infrastructure upgrades creating consistent demand for reliable plant hire. BuildHire delivers to Riverstone and all surrounding North West Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Riverstone estate construction, the 5.5T Yanmar and 14.5T Case handle bulk earthworks and footing preparation. For residential landscaping and pool work, the 3.5T Yanmar is a good fit. Our full fleet is available across the Riverstone area.",
    bodyParagraph3: "BuildHire delivers to Riverstone and all surrounding North West Sydney suburbs including Schofields, Marsden Park, Box Hill, and Quakers Hill. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Riverstone?", a: "Yes. BuildHire delivers to Riverstone and all surrounding North West Sydney suburbs including Schofields, Marsden Park, and Box Hill." },
      { q: "What excavator is best for Riverstone estate construction?", a: "The 5.5T Yanmar ViO55 is a good fit for Riverstone estate construction." },
      { q: "How do I book excavator hire in Riverstone?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Riverstone." }
    ],
    nearbyAreas: ["Schofields", "Marsden Park", "Box Hill", "Rouse Hill", "Blacktown"],
    nearbyAreaSlugs: ["schofields", "marsden-park", "box-hill", "rouse-hill", "blacktown"],
    coordinates: { lat: -33.6900, lng: 150.8600 },
    local: {
      heading: "Check the Flood Map Before You Dig in Riverstone",
      paragraphs: [
        "Blacktown City Council adopted a flood study for Eastern Creek in 2023 and one for overland flow in 2024. It is now working on a flood risk plan for Riverstone itself, around the town centre in particular. So on a low block, look up your address before you book a machine.",
        "The council's online map shows the flooding it has mapped. Pick the Flooding Precincts layer. If you need flood levels for your own property, ask the council for a flood advice letter. It charges a fee for that. If your address shows on the map, plan where the dug soil will sit before the machine arrives.",
      ]
    },
    machines: [
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Drains, footings and back yards behind a house. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "House sites with a driveway. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Bigger house sites and site cuts. Digs to about 3.9m." },
      { name: "14.5T excavator", href: "/equipment/145t-excavator-hire-sydney/", why: "Bulk digging on estate and commercial sites. Call 1300 157 882 about truck access." },
    ]
  },
  {
    slug: "windsor",
    name: "Windsor",
    h1Name: "Windsor NSW",
    title: "Excavator Hire Windsor NSW | Next-Day Delivery | BuildHire",
    region: "Hawkesbury",
    state: "NSW",
    suburbs: ["Windsor", "Windsor Downs", "McGraths Hill", "Pitt Town", "Wilberforce", "Ebenezer", "Freemans Reach", "Cattai"],
    intro: "BuildHire delivers excavators and construction equipment to Windsor and the Hawkesbury region: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Windsor and the Hawkesbury region combine rural residential development with a growing construction market driven by the Western Sydney Airport and the North West Growth Area. From acreage properties in Pitt Town and Wilberforce to new residential estates in Windsor Downs and McGraths Hill, BuildHire delivers the right machine for every Hawkesbury project.",
    bodyParagraph2: "Hawkesbury projects often involve larger blocks and rural access conditions. The 3.5T and 5.5T Yanmar excavators are a good fit for Hawkesbury residential work, while the 14.5T handles larger civil and infrastructure projects.",
    bodyParagraph3: "BuildHire delivers to Windsor and all Hawkesbury suburbs including Windsor Downs, McGraths Hill, Pitt Town, and Wilberforce. Get an instant online price or call our team. Next-day delivery is guaranteed on the 1.7T, 3.5T and 5.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Windsor and the Hawkesbury?", a: "Yes. BuildHire delivers to Windsor and all Hawkesbury suburbs including Windsor Downs, McGraths Hill, Pitt Town, and Wilberforce." },
      { q: "What excavator is best for acreage properties in Windsor?", a: "The 5.5T Yanmar ViO55 is a good fit for Windsor acreage projects: site clearing, drainage, and earthworks on larger rural blocks." },
      { q: "Can I hire attachments with an excavator in Windsor?", a: "Yes. Hydraulic hammers, augers, rock grabs and sieve buckets can be hired by the day alongside your excavator." }
    ],
    nearbyAreas: ["Richmond", "Penrith", "Rouse Hill", "Box Hill", "Marsden Park"],
    nearbyAreaSlugs: ["richmond", "penrith", "rouse-hill", "box-hill", "marsden-park"],
    coordinates: { lat: -33.6100, lng: 150.8100 }
  },
  {
    slug: "richmond",
    name: "Richmond",
    h1Name: "Richmond NSW",
    title: "Excavator Hire Richmond NSW | Next-Day Delivery | BuildHire",
    region: "Hawkesbury",
    state: "NSW",
    suburbs: ["Richmond", "North Richmond", "Clarendon", "Kurmond", "Glossodia", "Yarramundi", "Agnes Banks", "Londonderry"],
    intro: "BuildHire delivers excavators and construction equipment to Richmond and the Hawkesbury region: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Richmond and North Richmond are the Hawkesbury's commercial and residential hub, with a growing construction market driven by the region's proximity to the Western Sydney Airport and the North West Growth Area. BuildHire delivers to Richmond and all Hawkesbury suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Richmond residential projects, the 3.5T and 5.5T Yanmar excavators are a good fit. For larger acreage and rural projects in Clarendon, Kurmond, and Glossodia, the 5.5T and 14.5T machines handle the bulk earthworks and site clearing required.",
    bodyParagraph3: "BuildHire delivers to Richmond and all Hawkesbury suburbs including North Richmond, Clarendon, Kurmond, and Glossodia. Get an instant online price or call our team. Next-day delivery is guaranteed on the 1.7T, 3.5T and 5.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Richmond and the Hawkesbury?", a: "Yes. BuildHire delivers to Richmond and all Hawkesbury suburbs including North Richmond, Clarendon, Kurmond, and Glossodia." },
      { q: "What excavator is best for Richmond residential projects?", a: "The 3.5T Yanmar ViO35 is a good fit for Richmond residential work: pool excavations, retaining walls, and drainage." },
      { q: "How do I book excavator hire in Richmond?", a: "Book online at buildhire.com.au to start a quote request, or call our team. Share your equipment, dates and site details to confirm availability and a delivery quote." }
    ],
    nearbyAreas: ["Windsor", "Penrith", "Rouse Hill", "Marsden Park", "Blue Mountains"],
    nearbyAreaSlugs: ["windsor", "penrith", "rouse-hill", "marsden-park", "blue-mountains"],
    coordinates: { lat: -33.5980, lng: 150.7510 }
  },
  {
    slug: "oran-park",
    name: "Oran Park",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Oran Park", "Gregory Hills", "Gledswood Hills", "Harrington Park", "Narellan", "Camden", "Elderslie", "Mount Annan"],
    intro: "BuildHire delivers excavators and construction equipment to Oran Park and the Camden growth corridor: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Oran Park and the surrounding Camden growth corridor (Gregory Hills, Gledswood Hills, Harrington Park, and Narellan) are among the fastest-growing residential precincts in NSW. New land releases and estate development create constant demand for reliable plant hire. BuildHire delivers to Oran Park and the Camden corridor with late-model machines and next-day delivery.",
    bodyParagraph2: "For Oran Park estate construction, the 5.5T Yanmar and 14.5T Case handle bulk earthworks and footing preparation. For residential landscaping and pool work in established streets, the 3.5T Yanmar is a good fit.",
    bodyParagraph3: "BuildHire delivers to Oran Park and all Camden corridor suburbs including Gregory Hills, Gledswood Hills, Harrington Park, Narellan, and Camden. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Hard Clay Over Shale in Oran Park",
      paragraphs: [
        "For a 2007 land study, done to plan the Oran Park estate, engineers recorded the ground in 175 test pits. Under a thin layer of topsoil they mostly found very stiff to hard clay, down to between 1.2m and more than 3m. Below that, most pits reached shale and some reached weak sandstone. Estate work may have changed the levels on your lot since, so go by your own soil report. If it shows rock at your dig depth, ask us about a hydraulic hammer when you book.",
        "The study also found that highly sodic soil looks widespread. In plain words, this clay can break up and wash away when it gets wet. Try not to leave a trench or a bare bank open through rain, and keep water running away from the dig.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Oran Park and the Camden corridor?", a: "Yes. BuildHire delivers to Oran Park, Gregory Hills, Gledswood Hills, Harrington Park, Narellan, and Camden." },
      { q: "What excavator is best for Oran Park estate construction?", a: "The 5.5T Yanmar ViO55 is a good fit for Oran Park estate construction: bulk earthworks and footing excavation." },
      { q: "How do I book excavator hire in Oran Park?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Oran Park." }
    ],
    nearbyAreas: ["Gregory Hills", "Narellan", "Camden", "Campbelltown", "Liverpool"],
    nearbyAreaSlugs: ["gregory-hills", "narellan", "camden", "campbelltown", "liverpool"],
    coordinates: { lat: -34.0100, lng: 150.7400 }
  },
  {
    slug: "leppington",
    name: "Leppington",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Leppington", "Austral", "Edmondson Park", "Oran Park", "Denham Court", "Rossmore", "Bringelly", "Catherine Field"],
    intro: "BuildHire delivers excavators and construction equipment to Leppington and the South West Growth Area: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Leppington and the South West Growth Area (Austral, Edmondson Park, Denham Court, and the surrounding precincts) are at the centre of Sydney's most significant residential expansion. New land releases and estate development across this corridor create enormous demand for reliable plant hire. BuildHire delivers to Leppington and the South West Growth Area with late-model machines and next-day delivery.",
    bodyParagraph2: "For Leppington estate construction, the 5.5T Yanmar and 14.5T Case handle bulk earthworks and footing preparation. For residential landscaping and pool work in established streets, the 3.5T Yanmar is a good fit.",
    bodyParagraph3: "BuildHire delivers to Leppington and all South West Growth Area suburbs including Austral, Edmondson Park, Denham Court, and Rossmore. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Easements and Cut Limits in Leppington",
      paragraphs: [
        "A gas pipeline and high voltage power lines cross parts of the Leppington area. Camden Council's growth area plan says any digging or filling inside their easements has to meet the rules of the company that runs the line. Check your title and site plan for an easement before you pick a machine or a spot for the truck. Lodge a free enquiry with Before You Dig Australia at byda.com.au too, and get the plans back before you dig.",
        "On house lots in the Camden Council part of Leppington, the growth area plan sets a maximum cut of 1m and a maximum fill of 1m. The council can allow a deeper cut for a basement garage or a split level home on a steep site. Part of the area is in Liverpool, which has its own plan, so check which council you are in.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Leppington and the South West Growth Area?", a: "Yes. BuildHire delivers to Leppington, Austral, Edmondson Park, Denham Court, and the surrounding South West Growth Area suburbs." },
      { q: "What excavator is best for Leppington estate construction?", a: "The 5.5T Yanmar ViO55 is a good fit for Leppington estate construction." },
      { q: "How do I book excavator hire in Leppington?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Leppington." }
    ],
    nearbyAreas: ["Edmondson Park", "Oran Park", "Liverpool", "Campbelltown", "Narellan"],
    nearbyAreaSlugs: ["edmondson-park", "oran-park", "liverpool", "campbelltown", "narellan"],
    coordinates: { lat: -33.9600, lng: 150.7900 }
  },
  {
    slug: "edmondson-park",
    name: "Edmondson Park",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Edmondson Park", "Leppington", "Austral", "Denham Court", "Oran Park", "Bardia", "Prestons", "Casula"],
    intro: "BuildHire delivers excavators and construction equipment to Edmondson Park and South Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Edmondson Park is a rapidly growing residential suburb in South Western Sydney, with new estates and infrastructure development creating consistent demand for reliable plant hire. BuildHire delivers to Edmondson Park and all surrounding South Western Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Edmondson Park estate construction, the 5.5T Yanmar and 14.5T Case handle bulk earthworks and footing preparation. For residential landscaping and pool work, the 3.5T Yanmar is a good fit.",
    bodyParagraph3: "BuildHire delivers to Edmondson Park and all surrounding South Western Sydney suburbs including Leppington, Austral, Denham Court, and Bardia. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Shale and Old Army Land in Edmondson Park",
      paragraphs: [
        "Rock can be close to the surface. A 2010 study of land at Edmondson Park South, done for Landcom, usually hit bedrock less than 2m down on the higher ground. It said normal machines should manage most of the digging, with bigger ones for cuts past 2m, and warned that bands of sandstone in the shale would be hard going. Tell us your dig depth when you book so we can match the machine.",
        "Part of Edmondson Park was the Ingleburn army camp. Search teams checked and cleared parts of the area for old ammunition between 2000 and 2016, and a 2021 review of one building site there rated the risk that was left as negligible. If you ever dig up something that looks like ammunition, the unexploded ordnance page on defence.gov.au sets out what to do.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Edmondson Park?", a: "Yes. BuildHire delivers to Edmondson Park and all surrounding South Western Sydney suburbs." },
      { q: "What excavator is best for Edmondson Park residential construction?", a: "The 5.5T Yanmar ViO55 is a good fit for Edmondson Park estate construction." },
      { q: "How do I book excavator hire in Edmondson Park?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Leppington", "Oran Park", "Liverpool", "Campbelltown", "Narellan"],
    nearbyAreaSlugs: ["leppington", "oran-park", "liverpool", "campbelltown", "narellan"],
    coordinates: { lat: -33.9800, lng: 150.8200 }
  },
  {
    slug: "gregory-hills",
    name: "Gregory Hills",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Gregory Hills", "Gledswood Hills", "Oran Park", "Harrington Park", "Narellan Vale", "Camden South", "Cobbitty", "Kirkham"],
    intro: "BuildHire delivers excavators and construction equipment to Gregory Hills and the Camden growth corridor: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Gregory Hills and Gledswood Hills are premium residential precincts in the Camden growth corridor, with a high concentration of new estate development and residential construction. BuildHire delivers to Gregory Hills and all Camden corridor suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Gregory Hills estate construction, the 5.5T Yanmar and 14.5T Case handle bulk earthworks and footing preparation. For residential landscaping and pool work in established streets, the 3.5T Yanmar is a good fit.",
    bodyParagraph3: "BuildHire delivers to Gregory Hills and all Camden corridor suburbs including Gledswood Hills, Oran Park, Harrington Park, and Narellan. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Gregory Hills?", a: "Yes. BuildHire delivers to Gregory Hills and all Camden corridor suburbs including Gledswood Hills, Oran Park, and Narellan." },
      { q: "What excavator is best for Gregory Hills residential projects?", a: "The 3.5T Yanmar ViO35 is a good fit for Gregory Hills residential work: pool excavations, retaining walls, and drainage." },
      { q: "How do I book excavator hire in Gregory Hills?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Oran Park", "Narellan", "Camden", "Campbelltown", "Liverpool"],
    nearbyAreaSlugs: ["oran-park", "narellan", "camden", "campbelltown", "liverpool"],
    coordinates: { lat: -34.0400, lng: 150.7700 }
  },
  {
    slug: "narellan",
    name: "Narellan",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Narellan", "Narellan Vale", "Mount Annan", "Harrington Park", "Currans Hill", "Camden South", "Elderslie", "Spring Farm"],
    intro: "Dry hire excavators delivered to Narellan, Mount Annan, Spring Farm and the Camden area. Book a 0.8T to 14.5T before 12pm for guaranteed next-day delivery.",
    bodyParagraph1: "Narellan is the commercial hub of the Camden growth corridor, surrounded by some of South Western Sydney's most active residential construction precincts. Mount Annan, Harrington Park, Currans Hill, and Elderslie all have strong demand for reliable plant hire. BuildHire delivers to Narellan and all Camden area suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Narellan area residential projects, the 3.5T and 5.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Camden growth corridor.",
    bodyParagraph3: "BuildHire delivers to Narellan and all Camden area suburbs including Narellan Vale, Mount Annan, Harrington Park, Currans Hill, and Elderslie. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Narellan and Camden?", a: "Yes. BuildHire delivers to Narellan and all Camden area suburbs including Narellan Vale, Mount Annan, Harrington Park, and Elderslie." },
      { q: "What excavator is best for Narellan residential projects?", a: "On a new house lot with driveway access, the 3.5T Yanmar ViO35. It digs to about 3.25m and is about 1,740mm wide. Behind a finished house with only a side gate, take the 1T, which pulls in to about 750mm, or the 1.7T if the gap is wider than about 950mm." },
      { q: "How do I book excavator hire in Narellan?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Camden", "Oran Park", "Gregory Hills", "Campbelltown", "Liverpool"],
    nearbyAreaSlugs: ["camden", "oran-park", "gregory-hills", "campbelltown", "liverpool"],
    coordinates: { lat: -34.0400, lng: 150.7300 },
    local: {
      heading: "New Lots and Finished Yards",
      paragraphs: [
        "Narellan has both: open lots in newer estates such as Spring Farm, and finished yards in Narellan Vale and Mount Annan where the machine has to go down the side of the house. Measure the side gap first. It decides which machine fits.",
        "Camden Council asks for a salinity assessment with a subdivision application. If your consent has a salinity or soil plan, read it before you move soil on or off the site.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Side access behind a finished house. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Footings and drainage where the gap is wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "House lots with open access. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Larger lots and bulk work. Digs to about 3.9m." },
    ]
  },
  {
    slug: "camden",
    name: "Camden",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Camden", "Camden South", "Elderslie", "Spring Farm", "Kirkham", "Cobbitty", "Grasmere", "Cawdor"],
    intro: "BuildHire delivers excavators and construction equipment to Camden and the Macarthur region: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Camden is the historic heart of the Macarthur region and the gateway to South Western Sydney's most significant growth corridors. From the heritage streetscapes of Camden town to the new residential estates of Spring Farm and Elderslie, BuildHire delivers reliable plant hire to the full Camden area with late-model machines and next-day delivery.",
    bodyParagraph2: "For Camden residential projects, the 3.5T and 5.5T Yanmar excavators are a good fit. For acreage and rural properties in Cobbitty, Grasmere, and Cawdor, the 5.5T and 14.5T machines handle larger earthworks requirements.",
    bodyParagraph3: "BuildHire delivers to Camden and all surrounding suburbs including Camden South, Elderslie, Spring Farm, Kirkham, Cobbitty, and Grasmere. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    local: {
      heading: "Flood Land, Main Roads and Trees in Camden",
      paragraphs: [
        "The Nepean River and its floodplain run through the Camden area. If your job needs consent and sits on flood prone land, Camden Council's flood policy applies, and it can ask for an engineer's report showing the work will not make flooding worse outside your site. You can apply to the council for a Flood Certificate, which gives flood levels for your property where it has them. Get that sorted before you book a machine for a low block.",
        "Work that affects a state road, or Argyle Street, Camden Valley Way or Burragorang Road, needs a Road Occupancy Licence from the state's Transport Management Centre. On other local streets, leaving a machine on the road or footpath needs a council permit. You also need a permit to remove most trees that are 3 metres or taller, or have branches that spread 3 metres or more. Trunk size can trigger it too. The council says it assesses a tree application in 28 days once your details and fees are in, so apply well before the dig.",
      ],
    },
    faqs: [
      { q: "Do you deliver excavators to Camden?", a: "Yes. BuildHire delivers to Camden and all surrounding suburbs including Camden South, Elderslie, Spring Farm, Cobbitty, and Grasmere." },
      { q: "What excavator is best for Camden residential projects?", a: "The 3.5T Yanmar ViO35 is a good fit for Camden residential work." },
      { q: "How do I book excavator hire in Camden?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Narellan", "Campbelltown", "Picton", "Oran Park", "Gregory Hills"],
    nearbyAreaSlugs: ["narellan", "campbelltown", "picton", "oran-park", "gregory-hills"],
    coordinates: { lat: -34.0540, lng: 150.6990 }
  },
  {
    slug: "picton",
    name: "Picton",
    region: "Macarthur",
    state: "NSW",
    suburbs: ["Picton", "Thirlmere", "Tahmoor", "Buxton", "Bargo", "Douglas Park", "Maldon", "Wilton"],
    intro: "BuildHire delivers excavators and construction equipment to Picton and Wollondilly Shire, with next-day delivery and prices shown online.",
    bodyParagraph1: "Picton and the surrounding Wollondilly Shire are experiencing significant growth driven by the Western Sydney Airport and the Wilton New Town development. From rural residential properties in Thirlmere and Buxton to the new Wilton estate, BuildHire delivers reliable plant hire to the Picton area with late-model machines and next-day delivery.",
    bodyParagraph2: "For Picton area projects, the 3.5T and 5.5T Yanmar excavators handle most residential and rural requirements. For the larger earthworks required in the Wilton New Town development, the 14.5T Case excavator provides the capacity needed.",
    bodyParagraph3: "BuildHire delivers to Picton and all Wollondilly Shire suburbs including Thirlmere, Tahmoor, Buxton, Bargo, Douglas Park, and Wilton. Get an instant online price or call our team. Next-day delivery is guaranteed on the 1.7T, 3.5T and 5.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Picton and Wollondilly?", a: "Yes. BuildHire delivers to Picton and all Wollondilly Shire suburbs including Thirlmere, Tahmoor, Buxton, Bargo, and Wilton." },
      { q: "What excavator is best for rural residential projects in Picton?", a: "The 5.5T Yanmar ViO55 is a good fit for Picton rural residential projects: site clearing, drainage, and earthworks on larger blocks." },
      { q: "How do I book excavator hire in Picton?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Camden", "Campbelltown", "Appin", "Wollongong", "Narellan", "Southern Highlands"],
    nearbyAreaSlugs: ["camden", "campbelltown", "appin", "wollongong", "narellan", "southern-highlands"],
    coordinates: { lat: -34.1700, lng: 150.6100 }
  },
  {
    slug: "appin",
    name: "Appin",
    region: "Macarthur",
    state: "NSW",
    suburbs: ["Appin", "Wedderburn", "Gilead", "Menangle", "Menangle Park", "Douglas Park", "Wilton", "Bargo"],
    intro: "BuildHire delivers excavators and construction equipment to Appin and the Macarthur region: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Appin and the surrounding Macarthur region are experiencing significant growth driven by the Western Sydney Airport and new residential development in Wilton and Menangle Park. BuildHire delivers reliable plant hire to the Appin area with late-model machines and next-day delivery.",
    bodyParagraph2: "For Appin area projects, the 3.5T and 5.5T Yanmar excavators handle most residential and rural requirements. For larger earthworks in the Wilton New Town development, the 14.5T Case excavator provides the capacity needed.",
    bodyParagraph3: "BuildHire delivers to Appin and all surrounding Macarthur suburbs including Wedderburn, Menangle, Wilton, and Douglas Park. Get an instant online price or call our team. Next-day delivery is guaranteed on the 1.7T, 3.5T and 5.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Appin?", a: "Yes. BuildHire delivers to Appin and all surrounding Macarthur suburbs including Wedderburn, Menangle, Wilton, and Douglas Park." },
      { q: "What excavator is best for Appin rural projects?", a: "The 5.5T Yanmar ViO55 is a good fit for Appin rural residential projects." },
      { q: "How do I book excavator hire in Appin?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Campbelltown", "Picton", "Camden", "Wollongong", "Liverpool"],
    nearbyAreaSlugs: ["campbelltown", "picton", "camden", "wollongong", "liverpool"],
    coordinates: { lat: -34.2000, lng: 150.7900 }
  },
  {
    slug: "minto",
    name: "Minto",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Minto", "Minto Heights", "Ingleburn", "Macquarie Fields", "Leumeah", "Claymore", "Raby", "Eagle Vale"],
    intro: "BuildHire delivers excavators and construction equipment to Minto and South Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Minto and Ingleburn are established residential suburbs in South Western Sydney with a strong construction and renovation market. BuildHire delivers to Minto and all surrounding South Western Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Minto residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Minto and Ingleburn area.",
    bodyParagraph3: "BuildHire delivers to Minto and all surrounding South Western Sydney suburbs including Minto Heights, Ingleburn, Macquarie Fields, and Leumeah. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Minto and Ingleburn?", a: "Yes. BuildHire delivers to Minto, Ingleburn, Macquarie Fields, and all surrounding South Western Sydney suburbs." },
      { q: "What excavator is best for Minto residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Minto residential work." },
      { q: "How do I book excavator hire in Minto?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Campbelltown", "Liverpool", "Narellan", "Camden", "Oran Park"],
    nearbyAreaSlugs: ["campbelltown", "liverpool", "narellan", "camden", "oran-park"],
    coordinates: { lat: -34.0200, lng: 150.8400 }
  },
  {
    slug: "fairfield",
    name: "Fairfield",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Fairfield", "Fairfield Heights", "Fairfield West", "Cabramatta", "Canley Vale", "Canley Heights", "Smithfield", "Wetherill Park"],
    intro: "BuildHire delivers excavators and construction equipment to Fairfield and South Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Fairfield and the surrounding suburbs (Cabramatta, Canley Vale, Smithfield, and Wetherill Park) are home to a high concentration of residential builders, landscapers, and tradespeople who rely on consistent plant hire. BuildHire delivers to Fairfield and all surrounding South Western Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Fairfield residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Fairfield area.",
    bodyParagraph3: "BuildHire delivers to Fairfield and all surrounding South Western Sydney suburbs including Cabramatta, Canley Vale, Smithfield, and Wetherill Park. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Fairfield and Cabramatta?", a: "Yes. BuildHire delivers to Fairfield, Cabramatta, Canley Vale, Smithfield, and all surrounding South Western Sydney suburbs." },
      { q: "What excavator is best for Fairfield residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Fairfield residential work." },
      { q: "How do I book excavator hire in Fairfield?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Liverpool", "Bankstown", "Cabramatta", "Parramatta", "Campbelltown"],
    nearbyAreaSlugs: ["liverpool", "bankstown", "cabramatta", "parramatta", "campbelltown"],
    coordinates: { lat: -33.8700, lng: 150.9500 },
    local: {
      heading: "Flood Land and Creeks Around Fairfield",
      paragraphs: [
        "Fairfield City Council says the city sits on a number of flood plains, and that many of its suburbs are prone to flooding. Eight major creek lines run through the area, about 80km in all, and they drain to the Georges River and the Hawkesbury-Nepean.",
        "The council has planning controls for flood prone land, set out in its development control plan. Its website has the flood studies and maps. Check your address there, or ask the council, before you change ground levels or book a machine for a low block.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Side access and small yards. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Drains, footings and back yards. Digs to about 2.21m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "House sites with a driveway. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Bigger sites and deeper digs, to about 3.9m." },
    ]
  },
  {
    slug: "cabramatta",
    name: "Cabramatta",
    region: "South Western Sydney",
    state: "NSW",
    suburbs: ["Cabramatta", "Cabramatta West", "Canley Vale", "Canley Heights", "Lansvale", "Carramar", "Villawood", "Leightonfield"],
    intro: "BuildHire delivers excavators and construction equipment to Cabramatta and South Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Cabramatta and the surrounding South Western Sydney suburbs are home to a busy residential construction and renovation market. BuildHire delivers to Cabramatta and all surrounding suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Cabramatta residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Cabramatta area, including Canley Vale, Canley Heights, and Villawood.",
    bodyParagraph3: "BuildHire delivers to Cabramatta and all surrounding South Western Sydney suburbs including Canley Vale, Canley Heights, Lansvale, Carramar, and Villawood. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Cabramatta?", a: "Yes. BuildHire delivers to Cabramatta, Canley Vale, Canley Heights, Villawood, and all surrounding South Western Sydney suburbs." },
      { q: "What excavator is best for Cabramatta residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Cabramatta residential work." },
      { q: "How do I book excavator hire in Cabramatta?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Fairfield", "Liverpool", "Bankstown", "Parramatta", "Campbelltown"],
    nearbyAreaSlugs: ["fairfield", "liverpool", "bankstown", "parramatta", "campbelltown"],
    coordinates: { lat: -33.8950, lng: 150.9350 }
  },
  {
    slug: "cronulla",
    name: "Cronulla",
    region: "Sutherland Shire",
    state: "NSW",
    suburbs: ["Cronulla", "Caringbah", "Miranda", "Gymea", "Woolooware", "Burraneer", "Kurnell", "Bundeena"],
    intro: "BuildHire delivers excavators and construction equipment to Cronulla and the Sutherland Shire: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Cronulla and the Sutherland Shire are home to a thriving residential construction market. Pool excavations, retaining walls, and landscaping projects are a daily occurrence across Caringbah, Miranda, and Gymea. BuildHire delivers to Cronulla and all surrounding Sutherland Shire suburbs. Book a 0.8T to 14.5T excavator before 12pm and next-day delivery is guaranteed.",
    bodyParagraph2: "The coastal terrain across Cronulla and the Shire often demands compact, manoeuvrable equipment. For a narrow side gate, take the 0.8T: its tracks pull in to about 680mm. The 1.7T is stronger and needs a gap wider than about 950mm. For pool excavations and larger earthworks, the 3.5T and 5.5T Yanmar excavators deliver the power and precision that Sutherland Shire projects demand.",
    bodyParagraph3: "BuildHire delivers to Cronulla and all surrounding Sutherland Shire suburbs including Caringbah, Miranda, Gymea, Woolooware, and Kurnell. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Cronulla and the Sutherland Shire?", a: "Yes. BuildHire delivers to Cronulla, Caringbah, Miranda, Gymea, and all surrounding Sutherland Shire suburbs." },
      { q: "What excavator is best for pool excavations in Cronulla?", a: "The 3.5T Yanmar ViO35-7 is a good fit for pool excavations in Cronulla and the Shire: powerful enough for the job, compact enough for residential access." },
      { q: "How do I book excavator hire in Cronulla?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Cronulla." }
    ],
    nearbyAreas: ["Sutherland", "St George", "Bankstown"],
    nearbyAreaSlugs: ["sutherland", "st-george", "bankstown"],
    coordinates: { lat: -34.0560, lng: 151.1520 },
    local: {
      heading: "Check for Acid Sulfate Soil Before You Dig in Cronulla",
      paragraphs: [
        "Parts of the Sutherland Shire have acid sulfate soil. The council says it is typically found in low-lying areas near the coast. Left alone, it is harmless. Dig it up or drain it and it can form sulfuric acid, which can kill plants and corrode concrete.",
        "The council's acid sulfate soils map puts land into five classes, by how likely the soil is and how deep. Look up your block on the map before you dig a pool or footings. Ask the council if you need a soil assessment first.",
      ]
    },
    machines: [
      { name: "0.8T mini excavator", href: "/equipment/08t-mini-excavator-hire-sydney/", why: "The tightest side gates. Digs to about 1.46m. It does not take attachments." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Footings and garden levels. Digs to about 2.2m." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Pools and retaining walls with driveway access. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Bigger earthworks on open blocks. Digs to about 3.9m." },
    ]
  },
  {
    slug: "ryde",
    name: "Ryde",
    region: "Northern Sydney",
    state: "NSW",
    suburbs: ["Ryde", "Meadowbank", "West Ryde", "Eastwood", "Ermington", "Shepherd's Bay", "Putney", "Gladesville"],
    intro: "BuildHire delivers excavators and construction equipment to Ryde and Northern Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Ryde and the surrounding Northern Sydney suburbs (Meadowbank, Eastwood, Ermington, and Gladesville) are experiencing significant residential densification. New townhouse developments, dual-occupancy builds, and major landscaping projects are driving strong demand for reliable plant hire. BuildHire delivers to Ryde and all surrounding suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Ryde residential and development projects, the 1.7T and 3.5T Yanmar excavators are a good fit. The compact machines handle tight residential sites with ease, while the 5.5T excavator is available for larger earthworks and civil projects across the Ryde LGA.",
    bodyParagraph3: "BuildHire delivers to Ryde and all surrounding Northern Sydney suburbs including Meadowbank, West Ryde, Eastwood, Ermington, and Gladesville. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Ryde and Meadowbank?", a: "Yes. BuildHire delivers to Ryde, Meadowbank, West Ryde, Eastwood, Ermington, and all surrounding Northern Sydney suburbs." },
      { q: "What excavator is best for Ryde townhouse developments?", a: "The 3.5T Yanmar ViO35-7 is ideal for Ryde townhouse and dual-occupancy sites: powerful enough for footing excavation, and about 1,740mm wide, so the site needs a gate or driveway wider than that." },
      { q: "How do I book excavator hire in Ryde?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Ryde." }
    ],
    nearbyAreas: ["Chatswood", "Parramatta", "Hornsby", "Northern Beaches", "Strathfield", "North Sydney"],
    nearbyAreaSlugs: ["chatswood", "parramatta", "hornsby", "northern-beaches", "strathfield", "north-sydney"],
    coordinates: { lat: -33.8170, lng: 151.1000 },
    local: {
      heading: "Street Permits for Plant in Ryde",
      paragraphs: [
        "To use an excavator on a public road or footpath, you need City of Ryde's consent. For construction, the council wants the application at least 10 business days before work starts. A work zone, which keeps kerb space free outside your site, normally runs 7am to 7pm Monday to Friday and 8am to 4pm Saturday.",
        "If there is room to unload in your driveway, tell us when you book. Ermington is on our Ryde delivery list, but it is in the City of Parramatta, so ask that council about street permits there.",
      ]
    },
    machines: [
      { name: "1T mini excavator", href: "/equipment/1t-mini-excavator-hire-sydney/", why: "Garden and drainage work behind a house. Tracks pull in to about 750mm." },
      { name: "1.7T mini excavator", href: "/equipment/17t-mini-excavator-hire-sydney/", why: "Trenches and small footings down a side path wider than about 950mm." },
      { name: "3.5T excavator", href: "/equipment/35t-excavator-hire-sydney/", why: "Townhouse and dual occupancy sites. Digs to about 3.25m." },
      { name: "5.5T excavator", href: "/equipment/55t-excavator-hire-sydney/", why: "Larger development sites. Digs to about 3.9m." },
    ]
  },
  {
    slug: "strathfield",
    name: "Strathfield",
    region: "Inner West",
    state: "NSW",
    suburbs: ["Strathfield", "Homebush", "Homebush West", "Flemington", "North Strathfield", "Redmyre", "Burwood", "Croydon"],
    intro: "BuildHire delivers excavators and construction equipment to Strathfield and the Inner West: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Strathfield and the surrounding Inner West suburbs (Homebush, Burwood, and Croydon) are among Sydney's most active residential renovation and development corridors. Heritage homes being extended, dual-occupancy sites being subdivided, and new townhouse projects are generating consistent demand for compact, reliable plant hire. BuildHire delivers to Strathfield and all surrounding suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Strathfield residential projects, measure the side access first. The 0.8T pulls its tracks in to about 680mm. The 1.7T is stronger and needs a gap wider than about 950mm. The 3.5T excavator is available for pool excavations, retaining walls, and larger earthworks across the Strathfield and Homebush area.",
    bodyParagraph3: "BuildHire delivers to Strathfield and all surrounding Inner West suburbs including Homebush, Homebush West, Flemington, North Strathfield, Burwood, and Croydon. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Strathfield and Homebush?", a: "Yes. BuildHire delivers to Strathfield, Homebush, Burwood, Croydon, and all surrounding Inner West suburbs." },
      { q: "What excavator is best for Strathfield residential projects?", a: "The 0.8T for a narrow side gate, because its tracks pull in to about 680mm. The 1.7T if the gap is wider than about 950mm. For larger works with driveway access, the 3.5T Yanmar, which is about 1,740mm wide." },
      { q: "How do I book excavator hire in Strathfield?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery to Strathfield." }
    ],
    nearbyAreas: ["Inner West", "Parramatta", "Bankstown", "Chatswood", "Eastern Suburbs"],
    nearbyAreaSlugs: ["inner-west", "parramatta", "bankstown", "chatswood", "eastern-suburbs"],
    coordinates: { lat: -33.8760, lng: 151.0820 }
  },
  {
    slug: "auburn",
    name: "Auburn",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Auburn", "Berala", "Lidcombe", "Regents Park", "Birrong", "Rookwood", "Clyde", "Granville"],
    intro: "BuildHire delivers excavators and construction equipment to Auburn and Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Auburn and the surrounding Western Sydney suburbs (Lidcombe, Berala, Regents Park, and Granville) are home to a high concentration of residential builders and tradespeople. BuildHire delivers to Auburn and all surrounding Western Sydney suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Auburn residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Auburn and Western Sydney area.",
    bodyParagraph3: "BuildHire delivers to Auburn and all surrounding Western Sydney suburbs including Lidcombe, Berala, Regents Park, Birrong, and Granville. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Auburn and Lidcombe?", a: "Yes. BuildHire delivers to Auburn, Lidcombe, Berala, Regents Park, and all surrounding Western Sydney suburbs." },
      { q: "What excavator is best for Auburn residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Auburn residential work." },
      { q: "How do I book excavator hire in Auburn?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Parramatta", "Bankstown", "Strathfield", "Liverpool", "Blacktown"],
    nearbyAreaSlugs: ["parramatta", "bankstown", "strathfield", "liverpool", "blacktown"],
    coordinates: { lat: -33.8490, lng: 151.0330 }
  },
  {
    slug: "seven-hills",
    name: "Seven Hills",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Seven Hills", "Toongabbie", "Old Toongabbie", "Girraween", "Wentworthville", "Pendle Hill", "Prospect", "Blacktown"],
    intro: "BuildHire delivers excavators and construction equipment to Seven Hills and Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Seven Hills and the surrounding Western Sydney suburbs (Toongabbie, Girraween, Wentworthville, and Pendle Hill) are home to a busy residential construction and renovation market. BuildHire delivers to Seven Hills and all surrounding suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Seven Hills residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Seven Hills and Western Sydney area.",
    bodyParagraph3: "BuildHire delivers to Seven Hills and all surrounding Western Sydney suburbs including Toongabbie, Old Toongabbie, Girraween, Wentworthville, and Pendle Hill. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Seven Hills and Toongabbie?", a: "Yes. BuildHire delivers to Seven Hills, Toongabbie, Girraween, Wentworthville, and all surrounding Western Sydney suburbs." },
      { q: "What excavator is best for Seven Hills residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Seven Hills residential work." },
      { q: "How do I book excavator hire in Seven Hills?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Blacktown", "Parramatta", "Castle Hill", "Baulkham Hills", "Penrith"],
    nearbyAreaSlugs: ["blacktown", "parramatta", "castle-hill", "baulkham-hills", "penrith"],
    coordinates: { lat: -33.7720, lng: 150.9380 }
  },
  {
    slug: "merrylands",
    name: "Merrylands",
    region: "Western Sydney",
    state: "NSW",
    suburbs: ["Merrylands", "Merrylands West", "Guildford", "Guildford West", "South Granville", "Woodville", "Granville", "Harris Park"],
    intro: "BuildHire delivers excavators and construction equipment to Merrylands and Western Sydney: next-day delivery, late-model machines, and transparent pricing.",
    bodyParagraph1: "Merrylands and the surrounding Western Sydney suburbs (Guildford, Granville, and Harris Park) are home to a busy residential construction and renovation market. BuildHire delivers to Merrylands and all surrounding suburbs with late-model machines and next-day delivery.",
    bodyParagraph2: "For Merrylands residential projects, the 1.7T and 3.5T Yanmar excavators are a good fit for pool excavations, retaining walls, drainage, and footing preparation. Our full fleet is available across the Merrylands and Western Sydney area.",
    bodyParagraph3: "BuildHire delivers to Merrylands and all surrounding Western Sydney suburbs including Guildford, Guildford West, South Granville, Woodville, and Granville. Get an instant online price or call our team. Next-day delivery is guaranteed on the 0.8T to 14.5T when you book by 12pm.",
    faqs: [
      { q: "Do you deliver excavators to Merrylands and Guildford?", a: "Yes. BuildHire delivers to Merrylands, Guildford, Granville, Harris Park, and all surrounding Western Sydney suburbs." },
      { q: "What excavator is best for Merrylands residential projects?", a: "The 1.7T and 3.5T Yanmar excavators are a good fit for Merrylands residential work." },
      { q: "How do I book excavator hire in Merrylands?", a: "Book online at buildhire.com.au for an instant price, or call our team. Book by 12pm for next-day delivery." }
    ],
    nearbyAreas: ["Parramatta", "Blacktown", "Auburn", "Liverpool", "Seven Hills"],
    nearbyAreaSlugs: ["parramatta", "blacktown", "auburn", "liverpool", "seven-hills"],
    coordinates: { lat: -33.8340, lng: 150.9930 }
  },
];

export function getServiceAreaBySlug(slug: string): ServiceAreaContent | undefined {
  return serviceAreaContent.find(area => area.slug === slug);
}
