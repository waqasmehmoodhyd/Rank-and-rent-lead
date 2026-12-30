export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  urgencyBadge: string;
  estimatedArrival: string;
  checklist: string[];
  faq: { q: string; a: string }[];
}

export interface NeighborhoodItem {
  slug: string;
  name: string;
  zipCodes: string[];
  localNote: string;
  faqs?: { q: string; a: string }[];
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    slogan: string;
    domain: string;
    phoneDisplay: string;
    phoneE164: string;
    email: string;
    responseTime: string;
    trustBadge: string;
    yearsLocalExperience: string;
  };
  location: {
    city: string;
    state: string;
    stateFull: string;
    country: "US" | "UK" | "AU";
    serviceRadiusMiles: number;
    neighborhoods: NeighborhoodItem[];
  };
  niche: {
    id: "water-damage" | "emergency-hvac" | "roofing";
    primaryService: string;
    emergencyHeadline: string;
    emergencySubheadline: string;
    insuranceSupported: boolean;
  };
  services: ServiceItem[];
  globalFaqs: { q: string; a: string }[];
  tcpaConsentText: string;
}

/**
 * MASTER RANK & RENT CONFIGURATION — BOISE, IDAHO (TREASURE VALLEY)
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: "DryBoise",
    shortName: "DryBoise",
    slogan: "24/7 Emergency Water Extraction & Structural Drying",
    domain: "dryboise.com",
    phoneDisplay: "(208) 555-0194",
    phoneE164: "+12085550194",
    email: "contact@dryboise.com",
    responseTime: "45 Minutes or Less",
    trustBadge: "IICRC Certified Standards • Licensed & Insured • Direct Insurance Docs",
    yearsLocalExperience: "Serving Boise & the Treasure Valley",
  },
  location: {
    city: "Boise",
    state: "ID",
    stateFull: "Idaho",
    country: "US",
    serviceRadiusMiles: 35,
    neighborhoods: [
      {
        slug: "meridian",
        name: "Meridian",
        zipCodes: ["83642", "83646"],
        localNote:
          "Fast-growing Meridian subdivisions frequently face winter exterior hose-bib freeze bursts and crawlspace moisture buildup requiring rapid thermal drying.",
      },
      {
        slug: "eagle",
        name: "Eagle",
        zipCodes: ["83616"],
        localNote:
          "Custom homes along the Boise River corridor in Eagle require precision hardwood floor drying and non-invasive infrared moisture mapping.",
      },
      {
        slug: "nampa",
        name: "Nampa",
        zipCodes: ["83651", "83686", "83687"],
        localNote:
          "Rapid water extraction and basement seepage mitigation across Nampa and Canyon County for burst supply lines and water heater failures.",
      },
      {
        slug: "caldwell",
        name: "Caldwell",
        zipCodes: ["83605", "83607"],
        localNote:
          "24/7 emergency water removal, winter freeze pipe cleanup, and insurance-ready Xactimate documentation for Caldwell homeowners.",
      },
      {
        slug: "garden-city",
        name: "Garden City",
        zipCodes: ["83714"],
        localNote:
          "Boise River proximity increases groundwater seepage risk—matched specialists stabilize crawlspaces and commercial slabs fast.",
      },
      {
        slug: "kuna",
        name: "Kuna",
        zipCodes: ["83634"],
        localNote:
          "Quick local matching in Kuna for appliance overflows, slab leaks, and commercial-grade LGR dehumidification.",
        faqs: [
          {
            q: "Are water damage specialists available in Kuna (83634)?",
            a: "Yes. Vetted Treasure Valley restoration teams service all of Kuna for burst pipes, water heater leaks, and crawlspace drying.",
          },
        ],
      },
      {
        slug: "boise-bench",
        name: "Boise Bench",
        zipCodes: ["83705"],
        localNote:
          "Mid-century 1940s–1970s Boise Bench homes often have aging galvanized or cast-iron plumbing and finished basements prone to hidden wall seepage.",
        faqs: [
          {
            q: "Why are Boise Bench basements prone to water damage?",
            a: "Older foundation drainage and aging supply lines on the Bench can cause sudden basement or crawlspace flooding during heavy snowmelt or pipe failures.",
          },
        ],
      },
      {
        slug: "north-end-boise",
        name: "North End Boise",
        zipCodes: ["83702"],
        localNote:
          "Historic North End Craftsman and Victorian homes require delicate drying protocols to preserve original hardwood floors and plaster walls.",
        faqs: [
          {
            q: "Can original hardwood floors in North End Boise be saved after a leak?",
            a: "Often yes—if standing water is extracted quickly and specialized floor-mat drying systems are applied before cupping becomes permanent.",
          },
        ],
      },
      {
        slug: "southeast-boise",
        name: "Southeast Boise",
        zipCodes: ["83706", "83716"],
        localNote:
          "Barber Valley and Southeast Boise properties near the Boise River benefit from rapid crawlspace moisture mapping and structural dehumidification.",
        faqs: [
          {
            q: "Do you handle crawlspace water removal in Southeast Boise?",
            a: "Yes. Matched contractors extract standing crawlspace water, replace wet vapor barriers if needed, and dry floor joists to prevent mold.",
          },
        ],
      },
      {
        slug: "west-boise",
        name: "West Boise",
        zipCodes: ["83704", "83713"],
        localNote:
          "1970s–1990s West Boise ranch and split-level homes commonly experience garage water heater ruptures and washing machine hose failures.",
        faqs: [
          {
            q: "How fast can a West Boise specialist inspect a water heater leak?",
            a: "Submit your 83704 or 83713 ZIP code above and a local restoration pro will contact you directly for same-day moisture assessment.",
          },
        ],
      },
      {
        slug: "star",
        name: "Star",
        zipCodes: ["83669"],
        localNote:
          "Rapidly growing Star subdivisions face winter freeze bursts in exterior walls and garage plumbing—matched pros arrive with thermal cameras.",
        faqs: [
          {
            q: "Does Idaho homeowners insurance cover winter pipe bursts in Star?",
            a: "Most standard policies cover sudden freeze-related pipe bursts. Matched specialists provide full Xactimate documentation for your adjuster.",
          },
        ],
      },
      {
        slug: "middleton",
        name: "Middleton",
        zipCodes: ["83644"],
        localNote:
          "Canyon County properties in Middleton near the Boise River require fast water extraction for pressure-tank failures and storm intrusion.",
        faqs: [
          {
            q: "Do Boise restoration teams service Middleton (83644)?",
            a: "Yes. Our Treasure Valley network covers Middleton and Canyon County with zero extra travel-quote fees.",
          },
        ],
      },
    ],
  },
  niche: {
    id: "water-damage",
    primaryService: "Water Damage Restoration",
    emergencyHeadline: "Water Damage Restoration Boise, ID — Fast Local Matching",
    emergencySubheadline:
      "Need water damage repair or flood damage restoration in Boise, ID? Get matched with a vetted local water mitigation specialist for water removal, structural drying, and direct insurance claim documentation.",
    insuranceSupported: true,
  },
  services: [
    {
      slug: "emergency-water-extraction",
      title: "Emergency Water Extraction",
      shortDesc:
        "Truck-mounted water removal for burst pipes, flooded basements, and appliance overflows in Boise.",
      longDesc:
        "Standing water penetrates drywall, baseboards, and subflooring within minutes. Vetted Boise specialists use truck-mounted extractors and thermal imaging cameras to remove 100% of standing water and prevent secondary structural damage.",
      urgencyBadge: "Rapid Response",
      estimatedArrival: "Same-Day Match",
      checklist: [
        "Thermal imaging & pinless moisture meter inspection",
        "High-powered truck-mounted & submersible water extraction",
        "Carpet, pad, and hardwood floor salvage assessment",
        "Direct photo & Xactimate documentation for your insurance adjuster",
      ],
      faq: [
        {
          q: "How quickly can a Boise restoration specialist contact me?",
          a: "Once you submit your ZIP code and issue, your inquiry is routed immediately to a vetted local specialist serving Boise and the Treasure Valley.",
        },
        {
          q: "Will Idaho homeowners insurance cover emergency water extraction?",
          a: "Sudden and accidental water events (like frozen burst pipes, water heater failures, or appliance leaks) are typically covered. Matched pros document everything using insurance-standard Xactimate pricing.",
        },
      ],
    },
    {
      slug: "burst-pipe-flood-cleanup",
      title: "Burst Pipe & Freeze Cleanup",
      shortDesc:
        "Rapid water removal and structural drying for Idaho winter freeze & burst supply lines.",
      longDesc:
        "Idaho winter freezes frequently cause pipe ruptures in exterior walls, crawlspaces, and attics across Boise and Meridian. Matched contractors handle immediate water removal, antimicrobial treatment, and complete structural drying.",
      urgencyBadge: "Winter Freeze Ready",
      estimatedArrival: "Same-Day Match",
      checklist: [
        "Cavity & behind-the-wall moisture detection",
        "Controlled removal of unsalvageable wet drywall",
        "Industrial LGR dehumidifiers & HEPA air scrubbers",
        "Antimicrobial sanitization to block mold colonization",
      ],
      faq: [
        {
          q: "What should I do right after a pipe bursts in Boise?",
          a: "Shut off your main water valve if safe, turn off breakers to affected rooms, and submit your ZIP code here so a local restoration specialist can inspect right away.",
        },
      ],
    },
    {
      slug: "sewage-backup-cleanup",
      title: "Sewage Backup & Biohazard Cleanup",
      shortDesc:
        "Safe Category 3 black-water extraction, disinfection, and odor neutralization.",
      longDesc:
        "Sewage backups carry dangerous pathogens and require strict containment. Certified Treasure Valley technicians isolate the affected zone, extract contaminated water, safely dispose of porous materials, and hospital-grade sanitize your home.",
      urgencyBadge: "Biohazard Certified",
      estimatedArrival: "Priority Match",
      checklist: [
        "Negative-air containment & HEPA filtration",
        "Category 3 black-water extraction & disposal",
        "EPA-registered hospital-grade disinfection",
        "Subfloor & crawlspace odor elimination",
      ],
      faq: [
        {
          q: "Who is responsible for a sewage backup in Boise, ID (Homeowner vs. City)?",
          a: "In Boise, Garden City, and Meridian, the homeowner is typically responsible for the private sewer lateral line running from the house to the city main at the property line or street tap. If a blockage occurs in the city main sewer line, contact Boise Public Works (or your local utility) immediately to verify municipal responsibility and document it for insurance.",
        },
        {
          q: "Is sewage backup safe to clean up myself?",
          a: "No. Category 3 black water contains bacteria, viruses, and parasites that aerosolize quickly. Professional containment and PPE are essential.",
        },
      ],
    },
    {
      slug: "mold-remediation-prevention",
      title: "Mold Remediation & Drying",
      shortDesc:
        "Stop hidden mold growth after leaks with HEPA air scrubbing and moisture control.",
      longDesc:
        "Even in Idaho's dry climate, trapped moisture inside wall cavities and crawlspaces can trigger mold growth within 24 to 48 hours. Vetted specialists locate hidden moisture pockets, remove active mold under containment, and restore clean indoor air.",
      urgencyBadge: "Free Inspection",
      estimatedArrival: "Same-Day Match",
      checklist: [
        "Moisture source identification & leak verification",
        "Polyethylene containment barriers & negative air",
        "HEPA vacuuming & antimicrobial encapsulation",
        "Post-remediation clearance verification",
      ],
      faq: [
        {
          q: "How do I know if I have hidden mold after a leak?",
          a: "Musty odors, bubbling paint, warped baseboards, or unexplained allergy symptoms indoors are common signs. Infrared cameras detect hidden dampness behind walls non-invasively.",
        },
      ],
    },
    {
      slug: "basement-crawlspace-water-removal",
      title: "Basement & Crawlspace Flood Cleanup",
      shortDesc:
        "Sump extraction, wet insulation removal, and vapor barrier restoration for Boise basements & crawlspaces.",
      longDesc:
        "Spring snowmelt, Boise River water-table seepage, and foundation leaks frequently flood Boise basements and crawlspaces. Matched Treasure Valley specialists pump standing water, remove soaked insulation, replace damaged vapor barriers, and sanitize subfloors.",
      urgencyBadge: "Crawlspace & Basement",
      estimatedArrival: "Same-Day Match",
      checklist: [
        "Submersible pumping & deep crawlspace water extraction",
        "Wet fiberglass insulation removal & vapor barrier replacement",
        "Floor joist & subfloor antimicrobial treatment",
        "Desiccant & LGR dehumidification to stop upward mold migration",
      ],
      faq: [
        {
          q: "Why does Boise spring snowmelt flood crawlspaces?",
          a: "Rapid foothill snowmelt and rising Boise River groundwater raise local water tables around Ada and Canyon County foundations, pushing seepage into unsealed crawlspaces and basements.",
        },
      ],
    },
    {
      slug: "hardwood-floor-water-damage",
      title: "Hardwood Floor & Structural Drying",
      shortDesc:
        "Specialized wood-floor rescue mats and thermal drying to save cupping or warped hardwood in Boise.",
      longDesc:
        "Hardwood floors in Boise's North End, Bench, and Eagle homes buckle quickly when water gets trapped beneath planks. Certified specialists use negative-pressure rescue mat systems to pull moisture out from under hardwood without immediate tear-out.",
      urgencyBadge: "Hardwood Rescue",
      estimatedArrival: "Same-Day Match",
      checklist: [
        "Pin-type & pinless subfloor moisture mapping",
        "Negative-pressure wood floor drying rescue mats",
        "Cabinet, toe-kick, and baseboard cavity drying",
        "Daily moisture logs for homeowner & insurance verification",
      ],
      faq: [
        {
          q: "What are the signs of water damage in hardwood floors in Boise, ID?",
          a: "Early signs of hardwood water damage include cupping (edges higher than the center), crowning, dark moisture staining around seams, soft or bouncy planks, and peeling finish. Thermal moisture meters confirm hidden subfloor water before buckling becomes permanent.",
        },
        {
          q: "Can cupped hardwood floors in Boise be saved without replacing them?",
          a: "Yes—when extraction and rescue-mat drying begin within 24 to 48 hours, many solid hardwood floors flatten back out as subfloor moisture returns to normal.",
        },
      ],
    },
    {
      slug: "commercial-water-damage",
      title: "Commercial Water Damage Restoration",
      shortDesc:
        "Large-loss water mitigation, desiccant drying, and minimal-downtime recovery for Boise offices, retail & warehouses.",
      longDesc:
        "Commercial water losses from sprinkler discharges, roof leaks, or plumbing failures in Boise, Meridian, and Garden City threaten inventory and daily revenue. Vetted large-loss contractors deploy commercial desiccant dehumidifiers, containment barriers, and commercial insurance documentation.",
      urgencyBadge: "Commercial Large-Loss",
      estimatedArrival: "Priority Match",
      checklist: [
        "High-capacity commercial extraction & desiccant dehumidification",
        "After-hours & low-disruption containment for open businesses",
        "Commercial inventory, server-room & document moisture protection",
        "Complete Xactimate documentation for commercial property carriers",
      ],
      faq: [
        {
          q: "Can my Boise office or retail store stay open during commercial drying?",
          a: "In many cases yes. Certified commercial crews set up poly containment barriers and low-noise equipment so unaffected workspaces remain operational.",
        },
      ],
    },
  ],
  globalFaqs: [
    {
      q: "How fast should I act after noticing water damage in my Boise home?",
      a: "Immediately. Even in Idaho's drier air, trapped moisture behind drywall, under hardwood, and inside crawlspaces can trigger mold growth within 24 to 48 hours. Submitting your request right away connects you with a local specialist to limit repair costs.",
    },
    {
      q: "Will my homeowners insurance cover water damage restoration in Boise, ID?",
      a: "Most Idaho homeowners policies cover sudden and accidental water events—such as winter freeze burst pipes, water heater failures, and appliance overflows. Matched specialists document moisture logs and Xactimate estimates directly for your adjuster.",
    },
    {
      q: "Can I dry out water damage myself with a household fan?",
      a: "No. Household fans only move surface air and cannot remove moisture trapped behind drywall, under flooring, or inside crawlspaces. Without commercial LGR dehumidifiers and thermal moisture meters, hidden dampness leads to warping and mold.",
    },
    {
      q: "How much does water damage restoration cost in Boise, ID?",
      a: "Single-room clean-water extraction typically ranges from $1,200 to $2,800, gray-water appliance leaks average $2,800 to $5,500, and Category 3 sewage backups range from $4,500 to $9,500+. Covered claims usually only require your policy deductible.",
    },
    {
      q: "How long does structural drying take?",
      a: "With industrial air movers and commercial dehumidifiers, most residential structures reach safe dry-standard moisture targets within 3 to 5 days, depending on affected square footage and materials.",
    },
    {
      q: "What causes most residential water damage in Boise & Treasure Valley?",
      a: "Common causes in Boise include winter freeze pipe bursts, irrigation backflow leaks, water heater ruptures, crawlspace groundwater seepage near the Boise River, and washing machine hose failures.",
    },
    {
      q: "Does this cover commercial water damage in Boise?",
      a: "Yes. Vetted local restoration contractors handle offices, retail spaces, warehouses, and multi-family properties across Boise, Meridian, Eagle, Nampa, Caldwell, and Garden City.",
    },
    {
      q: "What happens after I submit the quote request form?",
      a: "Your inquiry and ZIP code are matched immediately with a vetted local water damage contractor serving your neighborhood. They contact you directly to schedule a free moisture inspection and estimate—with zero obligation.",
    },
  ],
  tcpaConsentText:
    "By submitting this form, you agree that DryBoise and its local vetted restoration partners may contact you at the phone number provided via call or SMS regarding your service request. Consent is not a condition of purchase.",
};
