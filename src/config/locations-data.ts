export type TreasureValleyRegion = "Ada County" | "Canyon County";

export interface LocationFaq {
  q: string;
  a: string;
}

export interface LocationData {
  slug: string;
  city: string;
  state: string;
  region: TreasureValleyRegion;
  focusKeyword: string;
  metaTitle: string; // 50-60 chars
  metaDescription: string; // 140-155 chars
  zipCodes: string[];
  timezone: string;
  workingHours: string;
  localPricingNote: string;
  localRegulationNote: string;
  nearbyNeighborhoods: string[];
  uniqueRiskSummary: string;
  faqs: LocationFaq[];
}

export const SERVICE_SLUG = "water-damage-restoration";

export const locationsData: LocationData[] = [
  {
    slug: "meridian",
    city: "Meridian",
    state: "ID",
    region: "Ada County",
    focusKeyword: "Meridian restoration & water damage repair",
    metaTitle: "Water Damage Restoration Meridian, ID | Fast Local DryBoise",
    metaDescription:
      "Need Meridian restoration or water damage repair in 83642 & 83646? Get matched with vetted local water mitigation pros for free inspection today.",
    zipCodes: ["83642", "83646"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Meridian single-room water extraction averages $1,250–$2,800; crawlspace & multi-room drying ranges $2,900–$5,800 with direct Idaho insurance billing.",
    localRegulationNote:
      "Contractors serving Meridian follow Ada County building standards, Idaho DOPL contractor registration rules, and IICRC S500 structural drying protocols.",
    nearbyNeighborhoods: ["Paramount", "Spurwing", "Ten Mile Crossing", "Bridgetower", "Tuscany"],
    uniqueRiskSummary:
      "Rapidly built Meridian subdivisions experience frequent winter exterior hose-bib freeze bursts, garage water heater ruptures, and pressurized crawlspace plumbing leaks.",
    faqs: [
      {
        q: "How much does Meridian restoration cost for a burst pipe?",
        a: "Most Meridian clean-water pipe bursts range between $1,250 and $2,800 for extraction and drying, or $2,900+ if crawlspace insulation is affected. Covered claims typically only require your deductible.",
      },
      {
        q: "Do you cover both 83642 and 83646 ZIP codes in Meridian?",
        a: "Yes. Every Meridian neighborhood—including Paramount, Spurwing, and Ten Mile—is covered for same-day local specialist matching.",
      },
      {
        q: "Why do Meridian crawlspaces trap moisture in winter?",
        a: "Uninsulated exterior foundation vents and frozen hose-bib lines leak beneath subfloors unseen until musty odors appear. Thermal cameras detect hidden dampness immediately.",
      },
      {
        q: "Can I choose my own restoration company in Meridian, ID?",
        a: "Yes. Under Idaho insurance guidelines, homeowners have the legal right to choose an independent local restoration specialist rather than an insurer's preferred vendor.",
      },
    ],
  },
  {
    slug: "eagle",
    city: "Eagle",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage restoration Eagle ID",
    metaTitle: "Water Damage Restoration Eagle, ID | Hardwood & DryBoise",
    metaDescription:
      "Water damage restoration in Eagle, ID (83616) for custom homes and hardwood floors. Request a free moisture inspection and insurance claim docs.",
    zipCodes: ["83616"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Eagle custom-home water mitigation averages $1,500–$3,400 for targeted extraction; specialty hardwood rescue-mat drying ranges $3,200–$7,500+.",
    localRegulationNote:
      "Eagle River-corridor properties adhere to City of Eagle floodplain setback rules, Idaho DOPL licensing, and IICRC S500 hardwood drying targets.",
    nearbyNeighborhoods: ["BanBury", "Two Rivers", "Lakemoor", "Eagle Hills", "Island Woods"],
    uniqueRiskSummary:
      "Custom homes near the Boise River in Eagle feature wide-plank hardwood flooring, radiant subfloor heating, and finished basements sensitive to spring runoff.",
    faqs: [
      {
        q: "Can wide-plank hardwood floors in Eagle be saved after water damage?",
        a: "Yes. When water extraction and negative-pressure wood floor rescue mats begin within 24–48 hours, solid hardwood often flattens without full replacement.",
      },
      {
        q: "Does Eagle riverfront groundwater seepage qualify for insurance?",
        a: "Sudden interior pipe or sump failures are typically covered under homeowners policies, while rising exterior river water requires separate flood coverage.",
      },
      {
        q: "How do specialists inspect custom Eagle cabinetry without damage?",
        a: "Certified technicians use non-invasive infrared thermal cameras and pinless moisture meters to trace water behind toe-kicks and islands.",
      },
      {
        q: "Are Eagle commercial offices and retail spaces covered?",
        a: "Yes. Vetted Treasure Valley specialists handle both luxury residences and commercial properties across 83616.",
      },
    ],
  },
  {
    slug: "boise-bench",
    city: "Boise Bench",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage restoration Boise Bench",
    metaTitle: "Water Damage Restoration Boise Bench, ID (83705) | DryBoise",
    metaDescription:
      "Fast water damage restoration on the Boise Bench (83705) for basement flooding and aging pipes. Get matched with a local specialist today.",
    zipCodes: ["83705"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Boise Bench basement extraction averages $1,400–$3,200; finished basement drywall and carpet mitigation ranges $3,000–$6,800.",
    localRegulationNote:
      "Projects in 83705 follow City of Boise permitting rules for controlled drywall removal and EPA Lead-Safe practices for pre-1978 Bench homes.",
    nearbyNeighborhoods: ["Vista", "Depot Bench", "Central Bench", "Morris Hill", "Borah"],
    uniqueRiskSummary:
      "Mid-century 1940s–1970s Boise Bench homes have aging galvanized or cast-iron plumbing and finished basements prone to snowmelt seepage and sewer backups.",
    faqs: [
      {
        q: "Why do Boise Bench basements flood during spring snowmelt?",
        a: "Older perimeter foundation drains and clay soil around 83705 direct snowmelt toward basement walls, causing hydrostatic seepage.",
      },
      {
        q: "Do pre-1978 Boise Bench homes need special mitigation care?",
        a: "Yes. When controlled drywall or plaster removal is needed in older Bench homes, EPA Lead-Safe containment protocols protect your household.",
      },
      {
        q: "How long does basement structural drying take in 83705?",
        a: "With commercial LGR dehumidifiers and high-velocity air movers, most Boise Bench basements dry to safe targets in 3 to 5 days.",
      },
      {
        q: "Will my insurance cover a sudden cast-iron pipe leak on the Bench?",
        a: "Sudden pipe ruptures and resulting water damage are usually covered; matched specialists provide full Xactimate documentation for adjusters.",
      },
    ],
  },
  {
    slug: "north-end-boise",
    city: "North End Boise",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage repair North End Boise",
    metaTitle: "Water Damage Repair North End Boise, ID (83702) | DryBoise",
    metaDescription:
      "Historic home water damage repair in North End Boise (83702). Protect original hardwood and plaster walls—request a free local inspection.",
    zipCodes: ["83702"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "North End historic-home mitigation averages $1,600–$3,800 due to careful lath-and-plaster cavity drying and hardwood preservation.",
    localRegulationNote:
      "North End restoration follows Boise Historic Preservation sensitivity, EPA Lead-Safe standards, and IICRC S500 precision drying.",
    nearbyNeighborhoods: ["Hyde Park", "Harrison Boulevard", "Camel's Back", "Sunset", "Highlands"],
    uniqueRiskSummary:
      "Historic Victorian and Craftsman homes in 83702 contain original oak/fir flooring, lath-and-plaster walls, and tight stone-foundation basements.",
    faqs: [
      {
        q: "How do specialists dry lath-and-plaster walls in North End Boise?",
        a: "Instead of tearing out historic plaster, pros use targeted wall-cavity air injection and thermal monitoring to dry framing safely.",
      },
      {
        q: "Can original North End hardwood floors be saved after an upstairs leak?",
        a: "Yes, if extraction and rescue-mat drying start quickly before prolonged moisture causes severe board cupping.",
      },
      {
        q: "Why do North End cellars get damp in spring?",
        a: "Foothills runoff from Camel's Back and older stone/brick foundations increase seasonal moisture intrusion in 83702.",
      },
      {
        q: "How fast can a specialist inspect my 83702 property?",
        a: "Submit your request anytime—local North End-area contractors contact you directly for same-day moisture mapping.",
      },
    ],
  },
  {
    slug: "southeast-boise",
    city: "Southeast Boise",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water mitigation Southeast Boise",
    metaTitle: "Water Mitigation Southeast Boise, ID (83706) | DryBoise",
    metaDescription:
      "Emergency water mitigation in Southeast Boise & Barber Valley (83706, 83716). Fast crawlspace & flood cleanup—request free local quote.",
    zipCodes: ["83706", "83716"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Southeast Boise water extraction averages $1,200–$2,900; Barber Valley crawlspace vapor-barrier and drying projects range $2,500–$5,400.",
    localRegulationNote:
      "Contractors adhere to Boise River floodplain guidelines, Idaho DOPL registration, and IICRC S500 antimicrobial standards.",
    nearbyNeighborhoods: ["Barber Valley", "Harris Ranch", "Warm Springs Mesa", "Bown Crossing", "Columbia Village"],
    uniqueRiskSummary:
      "Southeast Boise and Barber Valley homes sit close to the Boise River and foothills, facing spring runoff, irrigation leaks, and crawlspace humidity.",
    faqs: [
      {
        q: "Do specialists handle crawlspace flooding in Barber Valley (83716)?",
        a: "Yes. Matched teams pump standing water, remove soaked fiberglass insulation, treat joists, and install fresh vapor barriers.",
      },
      {
        q: "Does Southeast Boise irrigation canal seepage affect foundations?",
        a: "Seasonal canal surges can raise local water tables near Warm Springs and Barber Valley, requiring sump pumping and LGR dehumidification.",
      },
      {
        q: "How quickly can mold start in a damp Southeast Boise crawlspace?",
        a: "Mold can begin colonizing damp wood joists and subfloors within 24 to 48 hours unless commercial dehumidifiers dry the space.",
      },
      {
        q: "Are both 83706 and 83716 covered for free inspections?",
        a: "Yes. Submit your ZIP code to be matched directly with an active Southeast Boise restoration specialist.",
      },
    ],
  },
  {
    slug: "west-boise",
    city: "West Boise",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage cleanup West Boise",
    metaTitle: "Water Damage Cleanup West Boise, ID (83704) | DryBoise",
    metaDescription:
      "24/7 water damage cleanup in West Boise (83704, 83713) for leaking appliances and burst pipes. Request your free local estimate now.",
    zipCodes: ["83704", "83713"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "West Boise appliance and water-heater leak cleanup ranges $1,100–$2,600; multi-room split-level drying averages $2,800–$5,200.",
    localRegulationNote:
      "Work follows City of Boise plumbing/mechanical dry-out standards and direct Xactimate insurance documentation.",
    nearbyNeighborhoods: ["Ustick", "Winstead Park", "Maple Grove", "Cloverdale", "Fairview Corridor"],
    uniqueRiskSummary:
      "1970s–1990s ranch and split-level homes in West Boise frequently experience garage water heater ruptures, dishwasher leaks, and lower-level flooding.",
    faqs: [
      {
        q: "What should I do if my West Boise water heater bursts?",
        a: "Shut off the cold-water supply valve above the tank, turn off power/gas to the heater, and submit your 83704/83713 request for rapid extraction.",
      },
      {
        q: "Do split-level homes in West Boise trap water under lower floors?",
        a: "Yes. Water from upper kitchens or baths travels down framing into lower-level drywall and carpet, requiring thermal moisture checks.",
      },
      {
        q: "Will insurance cover a leaking dishwasher in West Boise?",
        a: "Sudden supply-line or valve failures are usually covered, whereas long-term slow drips may be excluded—fast documentation helps your claim.",
      },
      {
        q: "How long does West Boise carpet and pad drying take?",
        a: "Clean-water carpet extraction and drying typically takes 2 to 4 days depending on padding saturation.",
      },
    ],
  },
  {
    slug: "garden-city",
    city: "Garden City",
    state: "ID",
    region: "Ada County",
    focusKeyword: "flood damage restoration Garden City ID",
    metaTitle: "Flood Damage Restoration Garden City, ID (83714) | DryBoise",
    metaDescription:
      "Flood damage restoration in Garden City, ID (83714) for homes and commercial spaces near Boise River. Request free inspection today.",
    zipCodes: ["83714"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Garden City residential extraction averages $1,300–$3,100; commercial slab and warehouse desiccant drying is quoted by square footage.",
    localRegulationNote:
      "Garden City properties follow Boise River FEMA flood-zone compliance, Ada County standards, and OSHA/IICRC commercial drying rules.",
    nearbyNeighborhoods: ["Chinden Corridor", "Riverfront", "Plantation", "Glenwood", "State Street"],
    uniqueRiskSummary:
      "Positioned directly along the Boise River, Garden City homes, townhomes, and commercial shops face elevated groundwater tables and slab seepage.",
    faqs: [
      {
        q: "Do Garden City specialists handle commercial flood cleanup?",
        a: "Yes. Vetted local teams deploy high-capacity desiccant dehumidifiers for Chinden and Glenwood commercial buildings.",
      },
      {
        q: "Why is groundwater seepage common in Garden City (83714)?",
        a: "Proximity to the Boise River raises seasonal water tables, pushing moisture through crawlspaces and concrete slabs.",
      },
      {
        q: "Can wet commercial drywall be dried without shutting down business?",
        a: "In many cases yes—quiet LGR dehumidifiers and targeted containment keep unaffected areas operational.",
      },
      {
        q: "How do I request emergency water extraction in Garden City?",
        a: "Enter your 83714 ZIP code in our form for immediate matching with an active local contractor.",
      },
    ],
  },
  {
    slug: "kuna",
    city: "Kuna",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage restoration Kuna ID",
    metaTitle: "Water Damage Restoration Kuna, ID (83634) | Local DryBoise",
    metaDescription:
      "Reliable water damage restoration in Kuna, ID (83634) for burst pipes, appliance leaks & crawlspaces. Request your free local quote now.",
    zipCodes: ["83634"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Kuna residential mitigation averages $1,200–$2,700 for single-zone leaks and $2,800–$5,500 for multi-room or crawlspace drying.",
    localRegulationNote:
      "Service follows Ada County residential codes, Idaho DOPL licensing, and IICRC S500 moisture-verification standards.",
    nearbyNeighborhoods: ["Crimson Point", "Arbor Ridge", "Paloma Ridge", "Indian Creek", "Downtown Kuna"],
    uniqueRiskSummary:
      "Rapidly expanding Kuna subdivisions experience new-build supply-line fittings failures, winter pipe freezes, and washing machine overflows.",
    faqs: [
      {
        q: "Do Treasure Valley restoration crews travel to Kuna (83634)?",
        a: "Yes. Vetted Ada County specialists service all Kuna neighborhoods with zero extra travel-quote charges.",
      },
      {
        q: "What causes sudden water leaks in newer Kuna homes?",
        a: "Braided supply-line failures under sinks, loose PEX fittings, and winter exterior faucet freezes are the most common culprits.",
      },
      {
        q: "How fast can mold grow in a Kuna crawlspace?",
        a: "Trapped moisture in enclosed crawlspaces can trigger mold growth within 24 to 48 hours without commercial dehumidification.",
      },
      {
        q: "Does homeowners insurance cover Kuna pipe bursts?",
        a: "Yes, sudden and accidental interior pipe bursts are typically covered minus your deductible.",
      },
    ],
  },
  {
    slug: "star",
    city: "Star",
    state: "ID",
    region: "Ada County",
    focusKeyword: "water damage restoration Star ID",
    metaTitle: "Water Damage Restoration Star, ID (83669) | Fast DryBoise",
    metaDescription:
      "Water damage restoration in Star, ID (83669) for winter freeze bursts and crawlspace flooding. Get matched with a local pro today.",
    zipCodes: ["83669"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Star residential extraction averages $1,250–$2,900; larger multi-room or hardwood rescue projects range $3,000–$6,200.",
    localRegulationNote:
      "Contractors follow Ada/Canyon border county standards, Idaho DOPL registration, and direct Xactimate insurance documentation.",
    nearbyNeighborhoods: ["Heron River", "Riverstone", "Canvasback", "The Lakes", "Downtown Star"],
    uniqueRiskSummary:
      "Star neighborhoods near the Boise River and State Street corridor face winter freeze bursts in garage/exterior walls and high crawlspace humidity.",
    faqs: [
      {
        q: "Flooded garage in Star, ID — what should I do first?",
        a: "First, avoid stepping into standing water near garage outlets or water heaters. Shut off your main water valve or garage appliance line, open the garage door for ventilation, take photos for insurance, and submit your 83669 ZIP code for rapid extraction before water wicks into interior drywall.",
      },
      {
        q: "Are Star, ID (83669) subdivisions covered for same-day matching?",
        a: "Yes. Heron River, Riverstone, and all 83669 neighborhoods are matched directly with local restoration pros.",
      },
      {
        q: "Why do garage and exterior-wall pipes burst in Star winters?",
        a: "Sub-zero Treasure Valley cold snaps freeze uninsulated supply lines in garages and exterior kitchen walls.",
      },
      {
        q: "Do matched Star contractors work with State Farm and Allstate?",
        a: "Yes. Specialists prepare complete thermal photos and Xactimate logs for all major Idaho insurance carriers.",
      },
      {
        q: "Is the initial moisture inspection in Star free?",
        a: "Yes. Requesting a quote and initial local moisture assessment carries zero obligation.",
      },
    ],
  },
  {
    slug: "nampa",
    city: "Nampa",
    state: "ID",
    region: "Canyon County",
    focusKeyword: "water damage restoration Nampa ID",
    metaTitle: "Water Damage Restoration Nampa, ID (83651, 83686) | DryBoise",
    metaDescription:
      "24/7 water damage restoration in Nampa, ID (83651, 83686, 83687) for burst pipes, sewage & basements. Request your free local quote.",
    zipCodes: ["83651", "83686", "83687"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Nampa water mitigation averages $1,200–$2,800 for single-room extraction; Category 3 sewage or basement floods range $3,800–$9,200+.",
    localRegulationNote:
      "Contractors serving Nampa comply with Canyon County building standards, Idaho DOPL licensing, and IICRC S500 sanitization protocols.",
    nearbyNeighborhoods: ["Lake Lowell", "Downtown Nampa", "Garrity", "Midway", "Karcher Corridor"],
    uniqueRiskSummary:
      "Nampa properties span historic downtown plumbing, irrigation-adjacent foundations near Lake Lowell, and newer Canyon County subdivisions.",
    faqs: [
      {
        q: "How do I find and fix water in a crawl space in Nampa, ID?",
        a: "Check for standing water on top of the vapor barrier, damp fiberglass insulation, or elevated irrigation canal groundwater. A Nampa specialist uses thermal imaging to trace whether the source is a leaking supply line or seasonal seepage, then extracts water and installs LGR dehumidification.",
      },
      {
        q: "Do you cover all three Nampa ZIP codes (83651, 83686, 83687)?",
        a: "Yes. From Lake Lowell to Garrity and Downtown Nampa, your request routes directly to local Canyon County specialists.",
      },
      {
        q: "How is sewage backup cleanup handled in Nampa?",
        a: "Category 3 black-water losses require negative-air containment, safe disposal of porous materials, and EPA-registered hospital-grade disinfection.",
      },
      {
        q: "Does irrigation seepage near Nampa affect crawlspaces?",
        a: "Yes. Seasonal irrigation surges can raise shallow groundwater, making sump extraction and vapor barriers essential.",
      },
      {
        q: "How fast does structural drying take in Nampa homes?",
        a: "Most residential drying projects finish in 3 to 5 days using commercial LGR dehumidifiers.",
      },
    ],
  },
  {
    slug: "caldwell",
    city: "Caldwell",
    state: "ID",
    region: "Canyon County",
    focusKeyword: "water damage restoration Caldwell ID",
    metaTitle: "Water Damage Restoration Caldwell, ID (83605) | DryBoise",
    metaDescription:
      "Fast water damage restoration in Caldwell, ID (83605, 83607) for burst pipes & flood cleanup. Get matched with a local pro today.",
    zipCodes: ["83605", "83607"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Caldwell water removal averages $1,150–$2,700; larger multi-room or crawlspace dry-outs range $2,800–$5,600.",
    localRegulationNote:
      "Mitigation in Caldwell follows Canyon County standards, EPA Lead-Safe rules for older homes, and IICRC S500 drying guidelines.",
    nearbyNeighborhoods: ["Indian Creek", "College of Idaho Area", "Purple Sage", "Ustick West", "Downtown Caldwell"],
    uniqueRiskSummary:
      "Caldwell's mix of historic neighborhoods near Indian Creek and rural Canyon County homes faces winter pipe freezes and water-heater failures.",
    faqs: [
      {
        q: "Are Canyon County restoration pros available in Caldwell (83605, 83607)?",
        a: "Yes. Local specialists cover all of Caldwell and surrounding Canyon County communities.",
      },
      {
        q: "What should I do if a pipe freezes and bursts in Caldwell?",
        a: "Shut off your main water valve, turn off nearby breakers, take photos for insurance, and submit our quick form for matching.",
      },
      {
        q: "Can Caldwell contractors bill my insurance company directly?",
        a: "Yes. Matched pros prepare Xactimate estimates and daily moisture logs directly for your adjuster.",
      },
      {
        q: "Why shouldn't I use box fans for a Caldwell basement leak?",
        a: "Box fans cannot pull trapped water out of drywall cavities or subfloors, leaving hidden moisture that grows mold in 24–48 hours.",
      },
    ],
  },
  {
    slug: "middleton",
    city: "Middleton",
    state: "ID",
    region: "Canyon County",
    focusKeyword: "water damage restoration Middleton ID",
    metaTitle: "Water Damage Restoration Middleton, ID (83644) | DryBoise",
    metaDescription:
      "Emergency water damage restoration in Middleton, ID (83644) for well-pump leaks & flooding. Request your free local inspection now.",
    zipCodes: ["83644"],
    timezone: "America/Boise (MST/MDT)",
    workingHours: "24/7 Inquiry Routing • Same-Day Local Contact",
    localPricingNote:
      "Middleton water extraction averages $1,200–$2,800; crawlspace and rural pressure-tank flood cleanup ranges $2,700–$5,500.",
    localRegulationNote:
      "Work adheres to Canyon County residential rules, Idaho DOPL registration, and IICRC S500 moisture-target verification.",
    nearbyNeighborhoods: ["Mill Creek", "Boise River North", "Highway 44 Corridor", "Piccadilly Park", "Downtown Middleton"],
    uniqueRiskSummary:
      "Middleton homes along the Boise River and rural Canyon County lots face well/pressure-tank ruptures, crawlspace seepage, and winter pipe bursts.",
    faqs: [
      {
        q: "How can I find a hidden water leak in a wall in Middleton, ID?",
        a: "Watch for warm or soft drywall spots, bubbling paint, musty odors, or a spinning water meter when all faucets are off. Matched Middleton specialists use non-invasive infrared thermal cameras to pinpoint wall leaks without tearing out dry sheetrock.",
      },
      {
        q: "Do Boise & Canyon County crews service Middleton (83644)?",
        a: "Yes. Middleton is fully covered by our Treasure Valley specialist network with free initial estimates.",
      },
      {
        q: "Are well pressure-tank leaks in Middleton covered by insurance?",
        a: "Sudden interior tank or supply-line ruptures and resulting water damage are commonly covered under standard homeowners policies.",
      },
      {
        q: "How do pros dry damp crawlspaces near the Boise River in Middleton?",
        a: "Technicians extract standing water, remove wet insulation, sanitize joists, and run commercial LGR dehumidifiers.",
      },
      {
        q: "How soon will a contractor contact me after submitting the form?",
        a: "Your 83644 request is routed immediately so an active local specialist can reach out directly.",
      },
    ],
  },
];

export function getLocationsByRegion(): Record<TreasureValleyRegion, LocationData[]> {
  return {
    "Ada County": locationsData.filter((l) => l.region === "Ada County"),
    "Canyon County": locationsData.filter((l) => l.region === "Canyon County"),
  };
}
