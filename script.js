/* ==========================================================================
   Water and Water — Configuration & Dynamic Interactivity
   --------------------------------------------------------------------------
   1. SITE_CONFIG holds company details & IST business hours.
   2. Each service supports an `images` array for single or multi-photo
      galleries, e.g.:
        images: [
          { src: "assets/images/iron-removal-plant.jpg", caption: "Front view" },
          { src: "assets/images/iron-removal-2.jpg", caption: "Valve assembly" }
        ]
      Leave `images: []` until photographs are added.
   3. Inquiry form uses Netlify Forms (data-netlify="true"). Once deployed on
      Netlify, submissions go straight to your Netlify dashboard and can trigger
      email notifications to water.water.025440@gmail.com.
   ========================================================================== */

const SITE_CONFIG = {
  companyName: "Water and Water",
  companyTaglineShort: "Water Treatment Engineering",
  contactName: "Sourav Mukherjee",
  contactRole: "",
  email: "water.water.025440@gmail.com",
  phone: "+91 82408 02202",
  phoneHref: "+918240802202",
  whatsappNumber: "918240802202",
  address: "",
  hours: "Monday to Friday: 10:30 AM – 7:00 PM",
  hoursSecondary: "Saturday: 10:30 AM – 3:00 PM",
  timezone: "Asia/Kolkata",
  // Minutes from midnight IST
  schedule: {
    0: null, // Sunday: Closed
    1: { open: 630, close: 1140 }, // Mon: 10:30 – 19:00
    2: { open: 630, close: 1140 }, // Tue
    3: { open: 630, close: 1140 }, // Wed
    4: { open: 630, close: 1140 }, // Thu
    5: { open: 630, close: 1140 }, // Fri
    6: { open: 630, close: 900 }, // Sat: 10:30 – 15:00
  },
  heroImage: "assets/images/hero-facility.jpeg",
  heroImageTarget: "assets/images/hero-facility.jpeg",
  aboutImage: "",
  aboutImageTarget: "assets/images/about-team.jpg",
};

const ICONS = {
  iron: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 4H19L14 10.5V18L10 20V10.5L5 4Z"/>
    <path d="M8 7H16"/>
  </svg>`,
  ro: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="6" width="16" height="12" rx="3"/>
    <line x1="8" y1="6" x2="8" y2="18"/>
    <line x1="16" y1="6" x2="16" y2="18"/>
    <path d="M11 10.2C11.7 9.6 12.3 10.8 13 10.2"/>
    <path d="M11 13.8C11.7 13.2 12.3 14.4 13 13.8"/>
  </svg>`,
  pool: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 16C4.5 14.8 6 14.8 7.5 16C9 17.2 10.5 17.2 12 16C13.5 14.8 15 14.8 16.5 16C18 17.2 19.5 17.2 21 16"/>
    <path d="M3 19.5C4.5 18.3 6 18.3 7.5 19.5C9 20.7 10.5 20.7 12 19.5C13.5 18.3 15 18.3 16.5 19.5C18 20.7 19.5 20.7 21 19.5"/>
    <path d="M8 14V6.5C8 5.4 8.9 4.5 10 4.5C11.1 4.5 12 5.4 12 6.5"/>
    <path d="M15 14V6.5C15 5.4 15.9 4.5 17 4.5C18.1 4.5 19 5.4 19 6.5"/>
    <line x1="8" y1="9" x2="15" y2="9"/>
  </svg>`,
  fountain: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 15V7"/>
    <path d="M12 7C10.5 4.8 7.8 4.8 6.5 7"/>
    <path d="M12 7C13.5 4.8 16.2 4.8 17.5 7"/>
    <path d="M9.5 15C8.5 11.5 6.2 10.8 4.5 12.2"/>
    <path d="M14.5 15C15.5 11.5 17.8 10.8 19.5 12.2"/>
    <path d="M4 16H20C20 18.5 16.5 20.5 12 20.5C7.5 20.5 4 18.5 4 16Z"/>
  </svg>`,
  etp: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 20V9L9 12V9L14 12V5H20V20H4Z"/>
    <path d="M8 20V16H12V20"/>
    <line x1="16" y1="9" x2="18" y2="9"/>
    <line x1="16" y1="13" x2="18" y2="13"/>
  </svg>`,
  stp: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="8"/>
    <path d="M12 8C12 8 9 11.2 9 13.3C9 15 10.3 16.3 12 16.3C13.7 16.3 15 15 15 13.3C15 11.2 12 8 12 8Z"/>
    <path d="M4.5 9.5L6.5 11L5 12.8"/>
  </svg>`,
  dm: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="4" width="6.5" height="16" rx="2.2"/>
    <rect x="13.5" y="4" width="6.5" height="16" rx="2.2"/>
    <path d="M10.5 8H13.5"/>
    <path d="M10.5 16H13.5"/>
    <line x1="6.2" y1="11.5" x2="8.3" y2="11.5"/>
    <line x1="15.7" y1="11.5" x2="17.8" y2="11.5"/>
  </svg>`,
  hero: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="5" width="6" height="14" rx="2"/>
    <rect x="15" y="5" width="6" height="14" rx="2"/>
    <path d="M9 10H15"/>
    <path d="M9 14H15"/>
    <path d="M12 8V16"/>
  </svg>`,
  team: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="9" cy="8.5" r="3"/>
    <circle cx="16.5" cy="9.5" r="2.2"/>
    <path d="M3.5 19C4.2 15.8 6.4 14 9 14C11.6 14 13.8 15.8 14.5 19"/>
    <path d="M15 14.5C17.2 14.7 19.2 16 20 18.5"/>
  </svg>`,
};

/* All 7 services from Contents.txt */
const SERVICES = [
  {
    id: "iron-removal-plant",
    number: "01",
    title: "Iron Removal Plant",
    category: "purification",
    categoryLabel: "Purification",
    icon: "iron",
    images: [],
    imageTarget: "assets/images/iron-removal-plant.jpg",
    shortDesc:
      "Multi-stage oxidation and catalytic filtration systems that eliminate dissolved iron, rust discoloration, turbidity, and metallic taste.",
    fullDesc:
      "Iron-rich groundwater causes reddish staining on fixtures, clogged pipelines, scale inside appliances, and unpleasant odor. Our Iron Removal Plants combine aeration or controlled oxidation with specialized filter media to consistently reduce iron levels to potable standards.",
    tags: ["Borewell Water", "Housing Societies", "Commercial Use"],
    highlights: [
      "FRP or MS-epoxy pressure vessels sized to daily flow rate",
      "High-efficiency catalytic media for dissolved & suspended iron",
      "Simple manual or automated backwash valve configurations",
      "Protects plumbing, RO membranes, boilers, and sanitary fittings",
    ],
    applications: ["Apartments", "Hotels", "Hospitals", "Schools", "Industrial Feed Water"],
  },
  {
    id: "commercial-ro",
    number: "02",
    title: "Commercial Reverse Osmosis",
    category: "purification",
    categoryLabel: "Purification",
    icon: "ro",
    images: [],
    imageTarget: "assets/images/commercial-ro.jpg",
    shortDesc:
      "High-recovery commercial RO plants engineered to remove dissolved salts, heavy metals, and impurities for safe drinking and process water.",
    fullDesc:
      "Built for continuous commercial operation, our Reverse Osmosis systems pair balanced pre-treatment (sand, carbon, antiscalant dosing) with high-rejection spiral-wound membranes to deliver crisp, low-TDS water with dependable recovery rates and low operating cost.",
    tags: ["Low TDS", "High Recovery", "Skid Mounted"],
    highlights: [
      "Custom capacities from compact commercial units to high-flow skids",
      "Integrated pre-filtration, dosing, and pressure protection controls",
      "Stainless-steel high-pressure piping and instrumentation panel",
      "Low power consumption with easy membrane cleaning access",
    ],
    applications: ["Offices", "Beverage Units", "Resorts", "Hospitals", "Educational Campuses"],
  },
  {
    id: "swimming-pool",
    number: "03",
    title: "Swimming Pool",
    category: "features",
    categoryLabel: "Water Features",
    icon: "pool",
    images: [],
    imageTarget: "assets/images/swimming-pool.jpg",
    shortDesc:
      "Complete pool filtration, circulation, disinfection, and water-balancing installations designed for sparkling clarity and hygienic safety.",
    fullDesc:
      "Whether constructing a new pool or upgrading an existing plant room, we supply and install complete swimming pool mechanical and filtration packages — ensuring optimal turnover rates, balanced pH and chlorine levels, and crystal-clear water year-round.",
    tags: ["Filtration", "Circulation", "Water Hygiene"],
    highlights: [
      "High-rate sand filters paired with energy-efficient pool pumps",
      "Automated chemical dosing, chlorine, and pH balancing options",
      "Skimmer, overflow, and balancing-tank hydraulic engineering",
      "Complete fittings, underwater lighting, and maintenance accessories",
    ],
    applications: ["Private Villas", "Hotels & Resorts", "Clubs", "Residential Complexes"],
  },
  {
    id: "fountain",
    number: "04",
    title: "Fountain",
    category: "features",
    categoryLabel: "Water Features",
    icon: "fountain",
    images: [],
    imageTarget: "assets/images/fountain.jpg",
    shortDesc:
      "Precision hydraulic design, nozzle assemblies, recirculation filtration, and lighting systems for architectural and landscaped fountains.",
    fullDesc:
      "We engineer dependable decorative and architectural fountain systems that combine smooth water choreography with low-maintenance filtration. Balanced pump selection, rust-free manifolds, and efficient water recirculation keep features stunning and economical to operate.",
    tags: ["Architectural", "Recirculating", "LED Ready"],
    highlights: [
      "Custom nozzle layouts, flow balancing, and splash control design",
      "Dedicated recirculation pumps and compact debris filtration",
      "Corrosion-resistant SS/brass hardware and submersible fittings",
      "Optional programmable timer controls and underwater LED lighting",
    ],
    applications: ["Commercial Plazas", "Hotels", "Gardens & Parks", "Corporate Campuses"],
  },
  {
    id: "effluent-treatment-plant",
    number: "05",
    title: "Effluent Treatment Plant",
    category: "wastewater",
    categoryLabel: "Wastewater",
    icon: "etp",
    images: [],
    imageTarget: "assets/images/effluent-treatment-plant.jpg",
    shortDesc:
      "Industrial ETP systems tailored to neutralize chemical loads, reduce COD/BOD, and achieve compliant discharge or water recycling.",
    fullDesc:
      "Industrial effluent varies widely in pH, suspended solids, oils, and organic load. We design Effluent Treatment Plants combining equalization, physico-chemical coagulation, biological treatment, and tertiary polishing to meet environmental discharge standards reliably.",
    tags: ["Industrial", "Pollution Control", "Water Reuse"],
    highlights: [
      "Site-specific process selection based on effluent characterization",
      "Primary oil/grease separation, neutralization, and clarifier stages",
      "Secondary biological reactors and sludge handling systems",
      "Tertiary sand, activated carbon, and UF/RO polishing options",
    ],
    applications: ["Manufacturing", "Food Processing", "Textiles", "Automotive Workshops", "Pharma"],
  },
  {
    id: "sewage-treatment-plant",
    number: "06",
    title: "Sewage Treatment Plant",
    category: "wastewater",
    categoryLabel: "Wastewater",
    icon: "stp",
    images: [],
    imageTarget: "assets/images/sewage-treatment-plant.jpg",
    shortDesc:
      "Compact biological STP units that transform domestic sewage into odor-free, reusable water ideal for flushing, gardening, and cooling.",
    fullDesc:
      "Our Sewage Treatment Plants utilize proven aerobic technologies (such as MBBR/SBR) in space-saving civil or packaged FRP/MS configurations. Treated water is clear, disinfected, and ready for secondary non-potable reuse — significantly lowering freshwater consumption.",
    tags: ["MBBR / SBR", "Odor Control", "Zero Waste Focus"],
    highlights: [
      "Compact footprint suitable for basements and tight urban sites",
      "Low-odor aerobic biological treatment with quiet air blowers",
      "Tertiary pressure sand and carbon filtration with chlorination/UV",
      "Produces reusable water for landscape irrigation and toilet flushing",
    ],
    applications: ["Apartments", "IT Parks", "Hospitals", "Hotels", "Institutional Campuses"],
  },
  {
    id: "demineralised-plant",
    number: "07",
    title: "Demineralised Plant",
    category: "purification",
    categoryLabel: "Purification",
    icon: "dm",
    images: [],
    imageTarget: "assets/images/demineralised-plant.jpg",
    shortDesc:
      "Ion-exchange cation, anion, and mixed-bed DM plants producing ultra-low-conductivity water for boilers, laboratories, and manufacturing.",
    fullDesc:
      "When equipment or industrial processes demand virtually mineral-free water, our Demineralised (DM) Plants deliver dependable low-conductivity output using high-capacity ion-exchange resins in rubber-lined MS or FRP columns, complete with straightforward regeneration systems.",
    tags: ["Ion Exchange", "Boiler Feed", "Ultra Pure"],
    highlights: [
      "Two-bed (Cation–Anion) and Mixed-Bed polishing configurations",
      "Inline conductivity monitoring for continuous quality assurance",
      "Corrosion-resistant rubber-lined steel or FRP resin columns",
      "Engineered regeneration tanks for acid and alkali handling",
    ],
    applications: ["Steam Boilers", "Laboratories", "Power Units", "Battery Mfg.", "Chemical Plants"],
  },
];

/* Solution Finder scenarios */
const SOLUTION_SCENARIOS = [
  {
    id: "rusty-iron",
    title: "Rusty / Yellow Water",
    subtitle: "Stains on sinks, tiles, or metallic odor from borewell water",
    serviceIds: ["iron-removal-plant"],
    primaryService: "Iron Removal Plant",
    heading: "Recommended: Iron Removal Plant",
    summary:
      "An oxidation + catalytic media Iron Removal Plant eliminates dissolved iron, rust discoloration, and unpleasant odor before water enters your overhead tank or plumbing.",
    tip: "Tip: If your borewell water also has high TDS (> 500 ppm), pair Iron Removal as pre-treatment ahead of Commercial RO to protect membranes.",
  },
  {
    id: "high-tds",
    title: "High-TDS Drinking Water",
    subtitle: "Salty taste or hard water for offices, hotels, or schools",
    serviceIds: ["commercial-ro", "iron-removal-plant"],
    primaryService: "Commercial Reverse Osmosis",
    heading: "Recommended: Commercial Reverse Osmosis",
    summary:
      "A Commercial RO plant reduces dissolved salts, heavy metals, and impurities to produce crisp, safe drinking water at continuous commercial flow rates.",
    tip: "Tip: Pre-treatment filtration (or an Iron Removal Plant if iron is high) dramatically extends RO membrane lifespan.",
  },
  {
    id: "industrial-waste",
    title: "Industrial Wastewater",
    subtitle: "Process discharge needing COD/BOD & compliance treatment",
    serviceIds: ["effluent-treatment-plant"],
    primaryService: "Effluent Treatment Plant",
    heading: "Recommended: Effluent Treatment Plant (ETP)",
    summary:
      "Tailored physico-chemical and biological treatment neutralizes factory effluent, removes oils/solids, and helps meet pollution-control discharge or recycling norms.",
    tip: "Tip: Share your raw effluent pH, COD, BOD, and daily discharge volume (KLD) for accurate process design.",
  },
  {
    id: "sewage-reuse",
    title: "Domestic Sewage Reuse",
    subtitle: "Apartments, hotels, or campuses recycling grey/black water",
    serviceIds: ["sewage-treatment-plant"],
    primaryService: "Sewage Treatment Plant",
    heading: "Recommended: Sewage Treatment Plant (STP)",
    summary:
      "Compact aerobic STP systems (MBBR/SBR) convert domestic sewage into odor-free, disinfected water suitable for flushing, gardening, and cooling towers.",
    tip: "Tip: Reusing STP-treated water cuts daily freshwater tanker dependency substantially.",
  },
  {
    id: "boiler-lab",
    title: "Boiler / Lab Ultra-Pure",
    subtitle: "Mineral-free, low-conductivity process feed water",
    serviceIds: ["demineralised-plant"],
    primaryService: "Demineralised Plant",
    heading: "Recommended: Demineralised (DM) Plant",
    summary:
      "Ion-exchange Cation, Anion, and optional Mixed-Bed columns strip dissolved minerals to protect steam boilers, lab instruments, and precision manufacturing lines.",
    tip: "Tip: Target conductivity (µS/cm) and inlet TDS determine whether a two-bed or mixed-bed polisher is best.",
  },
  {
    id: "pool-clarity",
    title: "Swimming Pool Water",
    subtitle: "New pool plant room or upgrade for clear, hygienic water",
    serviceIds: ["swimming-pool"],
    primaryService: "Swimming Pool",
    heading: "Recommended: Swimming Pool System",
    summary:
      "Complete circulation pumps, high-rate sand filters, skimmers/balancing hydraulics, and chemical dosing keep pool water sparkling and hygienically safe.",
    tip: "Tip: Turnover rate depends on pool volume and whether the pool is private residential or high-use commercial.",
  },
  {
    id: "fountain-feature",
    title: "Garden / Plaza Fountain",
    subtitle: "Decorative water feature with reliable recirculation",
    serviceIds: ["fountain"],
    primaryService: "Fountain",
    heading: "Recommended: Fountain System",
    summary:
      "Custom nozzle layouts, corrosion-free manifolds, recirculating debris filtration, and optional LED lighting keep architectural fountains running smoothly.",
    tip: "Tip: Proper pump head sizing ensures clean spray height with minimal splashing loss.",
  },
];

/* Frequently Asked Questions */
const FAQS = [
  {
    q: "Do I need a raw water test report before getting a quotation?",
    a: "A recent water quality report (TDS, iron, hardness, pH — or COD/BOD for ETP/STP) helps us size the exact treatment stages and avoid overspending. If you don't have one yet, share your location and approximate daily usage and we can advise on the right testing step.",
  },
  {
    q: "Can an Iron Removal Plant be combined with a Commercial RO plant?",
    a: "Yes — in fact, it is strongly recommended whenever borewell water contains noticeable iron. Installing an Iron Removal Plant before the RO system prevents iron fouling on membranes, keeps output flow steady, and lowers replacement costs.",
  },
  {
    q: "How do you decide the right capacity (LPH or KLD) for my site?",
    a: "Sizing is based on peak hourly demand, total daily water consumption, storage tank volume, and operating hours per day. Try the Capacity Estimator tool above for an initial ballpark, then contact Sourav Mukherjee for final engineering sizing.",
  },
  {
    q: "Do you handle installation, commissioning, and after-sales maintenance?",
    a: "Yes. We provide turnkey delivery covering design, equipment supply, piping and installation, trial commissioning, operator handover, and ongoing servicing or Annual Maintenance Contracts (AMC) including spare parts and media/membrane changes.",
  },
  {
    q: "Can treated water from an STP or ETP be reused?",
    a: "Absolutely. Properly treated STP water is commonly reused for toilet flushing, landscape gardening, and cooling towers. ETP water can also be polished with tertiary filtration or RO depending on industrial reuse needs and local compliance guidelines.",
  },
  {
    q: "How quickly can I reach you for a site survey or urgent service call?",
    a: "You can call or message Sourav Mukherjee directly on WhatsApp at +91 82408 02202, email water.water.025440@gmail.com, or submit the inquiry form below. Our business hours are Monday to Friday (10:30 AM – 7:00 PM IST) and Saturday (10:30 AM – 3:00 PM IST).",
  },
];

/* ==========================================================================
   Media Helper
   ========================================================================== */

function createMediaMarkup({ image, imageTarget, title, iconKey, ratioLabel, dark = false, extraNote = "" }) {
  if (image) {
    return `
      <div class="media-frame">
        <img src="${image}" alt="${title}" loading="lazy" />
      </div>
    `;
  }

  return `
    <div class="media-placeholder ${dark ? "media-placeholder-dark" : ""}" role="img" aria-label="Reserved image space for ${title}">
      <div class="placeholder-frame-corners">
        <span class="placeholder-icon" aria-hidden="true">${ICONS[iconKey] || ICONS.hero}</span>
        <span class="placeholder-label">Image Space Reserved</span>
        <span class="placeholder-file">${imageTarget}</span>
        <span class="placeholder-ratio">Recommended: ${ratioLabel}${extraNote ? ` • ${extraNote}` : ""}</span>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Site Config Binding & Live IST Business Hours Status
   ========================================================================== */

function bindSiteConfig() {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (SITE_CONFIG[key]) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) emailLink.href = `mailto:${SITE_CONFIG.email}`;

  const phoneLink = document.getElementById("contact-phone-link");
  if (phoneLink) phoneLink.href = `tel:${SITE_CONFIG.phoneHref}`;

  const greeting = `Hello ${SITE_CONFIG.companyName}, I would like to inquire about your water treatment services.`;
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(greeting)}`;
  const whatsappLink = document.getElementById("contact-whatsapp-link");
  const floatingWa = document.getElementById("floating-whatsapp-btn");
  if (whatsappLink) whatsappLink.href = waUrl;
  if (floatingWa) floatingWa.href = waUrl;

  const roleEl = document.getElementById("contact-role-el");
  if (roleEl) roleEl.hidden = !SITE_CONFIG.contactRole;

  const addressItem = document.getElementById("contact-address-item");
  if (addressItem) addressItem.hidden = !SITE_CONFIG.address;

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.title = `${SITE_CONFIG.companyName} | Industrial & Commercial Water Treatment`;

  const heroSlot = document.getElementById("hero-media-slot");
  if (heroSlot) {
    heroSlot.innerHTML = createMediaMarkup({
      image: SITE_CONFIG.heroImage,
      imageTarget: SITE_CONFIG.heroImageTarget,
      title: `${SITE_CONFIG.contactName} — ${SITE_CONFIG.companyName}`,
      iconKey: "hero",
      ratioLabel: "1200 × 1600 px (3:4)",
      dark: true,
    });
  }

  const aboutSlot = document.getElementById("about-media-slot");
  if (aboutSlot) {
    aboutSlot.innerHTML = createMediaMarkup({
      image: SITE_CONFIG.aboutImage,
      imageTarget: SITE_CONFIG.aboutImageTarget,
      title: `${SITE_CONFIG.companyName} Team & Installations`,
      iconKey: "team",
      ratioLabel: "1200 × 900 px (4:3)",
    });
  }
}

function formatMinutes(totalMinutes) {
  const h24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, "0")} ${suffix}`;
}

function getISTNowParts() {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE_CONFIG.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  return {
    dayIndex: dayMap[map.weekday],
    minutes: hour * 60 + minute,
  };
}

function getNextOpeningText(dayIndex, minutes) {
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todaySlot = SITE_CONFIG.schedule[dayIndex];
  if (todaySlot && minutes < todaySlot.open) {
    return `Opens today ${formatMinutes(todaySlot.open)} IST`;
  }
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (dayIndex + offset) % 7;
    const slot = SITE_CONFIG.schedule[nextDay];
    if (slot) {
      const label = offset === 1 ? "tomorrow" : dayNames[nextDay];
      return `Opens ${label} ${formatMinutes(slot.open)} IST`;
    }
  }
  return "Closed";
}

function updateBusinessHoursStatus() {
  const { dayIndex, minutes } = getISTNowParts();
  const todaySlot = SITE_CONFIG.schedule[dayIndex];
  const isOpen = Boolean(todaySlot && minutes >= todaySlot.open && minutes < todaySlot.close);

  const label = isOpen
    ? `Open Now • Closes ${formatMinutes(todaySlot.close)} IST`
    : `Closed • ${getNextOpeningText(dayIndex, minutes)}`;

  ["header-status-pill", "contact-status-pill"].forEach((id) => {
    const pill = document.getElementById(id);
    if (!pill) return;
    pill.classList.toggle("is-open", isOpen);
    pill.classList.toggle("is-closed", !isOpen);
    const textEl = pill.querySelector(".status-text");
    if (textEl) textEl.textContent = label;
  });

  const detailEl = document.getElementById("hours-live-detail");
  if (detailEl) {
    detailEl.textContent = isOpen
      ? `Currently open until ${formatMinutes(todaySlot.close)} IST`
      : `Currently closed — ${getNextOpeningText(dayIndex, minutes)}`;
  }
}

/* ==========================================================================
   Services Grid & Category Filters
   ========================================================================== */

const servicesGrid = document.getElementById("services-grid");

function renderServices(filter = "all") {
  if (!servicesGrid) return;

  const filtered =
    filter === "all" ? SERVICES : SERVICES.filter((service) => service.category === filter);

  servicesGrid.classList.toggle("is-two-col", filtered.length === 2);

  const cardsHtml = filtered
    .map((service) => {
      const coverImage = service.images.length ? service.images[0].src : "";
      const photoBadge =
        service.images.length > 1
          ? `<span class="service-gallery-badge">${service.images.length} Photos</span>`
          : "";

      return `
        <article class="service-card reveal is-visible" data-service-id="${service.id}">
          <div class="service-card-media">
            <span class="service-num-pill">${service.number}</span>
            ${photoBadge}
            ${createMediaMarkup({
              image: coverImage,
              imageTarget: service.imageTarget,
              title: service.title,
              iconKey: service.icon,
              ratioLabel: "1200 × 750 px (16:10)",
              extraNote: "Gallery Ready",
            })}
          </div>
          <div class="service-card-body">
            <span class="service-cat-badge">${service.categoryLabel}</span>
            <h3>${service.title}</h3>
            <p>${service.shortDesc}</p>
            <div class="service-tags">
              ${service.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="service-card-footer">
              <button class="card-link-btn" type="button" data-open-modal="${service.id}">
                View Details
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                  <path d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <a class="card-inquire-link" href="#contact" data-prefill-service="${service.title}">
                Inquire
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  const consultationCardHtml =
    filter === "all"
      ? `
        <article class="service-cta-card reveal is-visible">
          <div class="service-cta-inner">
            <span class="section-tag section-tag-dark">Custom Engineering</span>
            <h3>Need a Site-Specific Capacity or Combined Plant?</h3>
            <p>
              Many facilities require combined systems — such as an Iron Removal
              Plant feeding Commercial RO, or integrated STP and ETP reuse lines.
              Try our Solution Finder &amp; Capacity Estimator or share your water
              report for a tailored proposal.
            </p>
          </div>
          <div class="service-cta-actions">
            <a class="btn btn-primary btn-lg" href="#tools">Open Planning Tools</a>
            <a class="btn btn-outline-light btn-lg" href="#contact">Request a Quote</a>
          </div>
        </article>
      `
      : "";

  servicesGrid.innerHTML = cardsHtml + consultationCardHtml;
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderServices(btn.dataset.filter);
    });
  });
}

function populateServiceSelectors() {
  const select = document.getElementById("client-service");
  if (select) {
    SERVICES.forEach((service) => {
      const option = document.createElement("option");
      option.value = service.title;
      option.textContent = service.title;
      select.appendChild(option);
    });
  }

  const footerList = document.getElementById("footer-service-links");
  if (footerList) {
    footerList.innerHTML = SERVICES.map(
      (service) => `
        <li>
          <button type="button" data-open-modal="${service.id}">${service.title}</button>
        </li>
      `
    ).join("");
  }
}

/* ==========================================================================
   Interactive Planning Tools: Tabs, Solution Finder & Capacity Estimator
   ========================================================================== */

function initToolTabs() {
  const tabs = document.querySelectorAll("[data-tool-tab]");
  const panels = {
    finder: document.getElementById("panel-finder"),
    estimator: document.getElementById("panel-estimator"),
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.toolTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        if (panel) panel.hidden = key !== target;
      });
    });
  });
}

function initSolutionFinder() {
  const grid = document.getElementById("problem-grid");
  const box = document.getElementById("recommendation-box");
  if (!grid || !box) return;

  function renderRecommendation(scenarioId) {
    const scenario = SOLUTION_SCENARIOS.find((s) => s.id === scenarioId) || SOLUTION_SCENARIOS[0];
    grid.querySelectorAll(".problem-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.scenarioId === scenario.id);
    });

    const chipsHtml = scenario.serviceIds
      .map((id) => {
        const svc = SERVICES.find((s) => s.id === id);
        if (!svc) return "";
        return `<button class="rec-service-chip" type="button" data-open-modal="${svc.id}">${svc.title} →</button>`;
      })
      .join("");

    box.innerHTML = `
      <span class="rec-tag">Recommended Solution</span>
      <h4>${scenario.heading}</h4>
      <p>${scenario.summary}</p>
      <div class="rec-service-chips">${chipsHtml}</div>
      <div class="rec-tip">${scenario.tip}</div>
      <div class="rec-actions">
        <button
          class="btn btn-primary btn-sm"
          type="button"
          id="finder-quote-btn"
          data-finder-service="${scenario.primaryService}"
          data-finder-note="Issue identified: ${scenario.title} (${scenario.subtitle})."
        >
          Request a Quote
        </button>
        <button
          class="btn btn-outline-light btn-sm"
          type="button"
          data-jump-estimator="${scenario.serviceIds[0]}"
        >
          Estimate Capacity
        </button>
      </div>
    `;
  }

  grid.innerHTML = SOLUTION_SCENARIOS.map(
    (scenario) => `
      <button class="problem-btn" type="button" data-scenario-id="${scenario.id}">
        <strong>${scenario.title}</strong>
        <span>${scenario.subtitle}</span>
      </button>
    `
  ).join("");

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-scenario-id]");
    if (btn) renderRecommendation(btn.dataset.scenarioId);
  });

  box.addEventListener("click", (event) => {
    const quoteBtn = event.target.closest("[data-finder-service]");
    if (quoteBtn) {
      prefillServiceAndMessage(quoteBtn.dataset.finderService, quoteBtn.dataset.finderNote);
      scrollToContact();
      return;
    }

    const estBtn = event.target.closest("[data-jump-estimator]");
    if (estBtn) {
      const estSelect = document.getElementById("est-service");
      if (estSelect) {
        estSelect.value = estBtn.dataset.jumpEstimator;
        estSelect.dispatchEvent(new Event("change"));
      }
      document.getElementById("tab-estimator")?.click();
    }
  });

  renderRecommendation(SOLUTION_SCENARIOS[0].id);
}

function roundToNice(value, step) {
  return Math.max(step, Math.ceil(value / step) * step);
}

const ESTIMATOR_CONFIGS = {
  "commercial-ro": {
    serviceTitle: "Commercial Reverse Osmosis",
    fields: [
      { id: "users", label: "People / Users per Day", type: "number", value: 250, min: 10, max: 50000 },
      { id: "litersPerUser", label: "Drinking Water / Person (L/day)", type: "number", value: 10, min: 2, max: 40 },
      { id: "hours", label: "Operating Hours / Day", type: "number", value: 8, min: 2, max: 20 },
    ],
    calculate: (v) => {
      const daily = v.users * v.litersPerUser;
      const rawLph = daily / v.hours;
      const recLph = roundToNice(rawLph, rawLph <= 1000 ? 250 : 500);
      return {
        primary: `${recLph.toLocaleString("en-IN")} LPH RO`,
        subtitle: "Suggested Commercial RO plant capacity",
        rows: [
          ["Daily Purified Demand", `${daily.toLocaleString("en-IN")} L/day`],
          ["Run Schedule", `${v.hours} hrs/day`],
          ["Suggested Size", `${recLph.toLocaleString("en-IN")} LPH`],
        ],
        note: `Estimated Commercial RO sizing: ~${recLph.toLocaleString("en-IN")} LPH (for ${v.users} users × ${v.litersPerUser} L/day over ${v.hours} hrs).`,
      };
    },
  },
  "iron-removal-plant": {
    serviceTitle: "Iron Removal Plant",
    fields: [
      { id: "units", label: "Flats / Rooms / Units", type: "number", value: 24, min: 1, max: 5000 },
      { id: "usagePerUnit", label: "Water per Unit (L/day)", type: "number", value: 500, min: 100, max: 2000 },
      { id: "hours", label: "Pumping Hours / Day", type: "number", value: 6, min: 2, max: 18 },
    ],
    calculate: (v) => {
      const daily = v.units * v.usagePerUnit;
      const rawLph = daily / v.hours;
      const recLph = roundToNice(rawLph, rawLph <= 2000 ? 500 : 1000);
      return {
        primary: `${recLph.toLocaleString("en-IN")} LPH IRP`,
        subtitle: "Suggested Iron Removal Plant flow rate",
        rows: [
          ["Daily Raw Water Demand", `${daily.toLocaleString("en-IN")} L/day`],
          ["Pumping Window", `${v.hours} hrs/day`],
          ["Suggested Vessel Flow", `${recLph.toLocaleString("en-IN")} LPH`],
        ],
        note: `Estimated Iron Removal Plant sizing: ~${recLph.toLocaleString("en-IN")} LPH (${daily.toLocaleString("en-IN")} L/day over ${v.hours} hrs).`,
      };
    },
  },
  "sewage-treatment-plant": {
    serviceTitle: "Sewage Treatment Plant",
    fields: [
      { id: "occupants", label: "Residents / Occupants", type: "number", value: 180, min: 10, max: 20000 },
      { id: "lpcd", label: "Water Supply / Person (L/day)", type: "number", value: 135, min: 45, max: 300 },
    ],
    calculate: (v) => {
      const supplyL = v.occupants * v.lpcd;
      const sewageL = supplyL * 0.8;
      const kld = Math.max(5, Math.ceil(sewageL / 1000 / 5) * 5);
      return {
        primary: `${kld} KLD STP`,
        subtitle: "Suggested Sewage Treatment Plant capacity (80% return factor)",
        rows: [
          ["Est. Freshwater Supply", `${(supplyL / 1000).toFixed(1)} KLD`],
          ["Est. Sewage Generation", `${(sewageL / 1000).toFixed(1)} KLD`],
          ["Rounded Plant Size", `${kld} KLD`],
        ],
        note: `Estimated STP sizing: ~${kld} KLD (for ${v.occupants} occupants at ${v.lpcd} LPCD, 80% sewage factor).`,
      };
    },
  },
  "effluent-treatment-plant": {
    serviceTitle: "Effluent Treatment Plant",
    fields: [
      { id: "dailyFlow", label: "Daily Effluent Discharge (L/day)", type: "number", value: 15000, min: 1000, max: 1000000, step: 500 },
      { id: "hours", label: "Plant Operating Hours / Day", type: "number", value: 10, min: 4, max: 24 },
    ],
    calculate: (v) => {
      const kld = Math.max(1, Math.ceil(v.dailyFlow / 1000));
      const flowLph = Math.round(v.dailyFlow / v.hours);
      return {
        primary: `${kld} KLD ETP`,
        subtitle: "Suggested Effluent Treatment Plant capacity",
        rows: [
          ["Daily Discharge", `${v.dailyFlow.toLocaleString("en-IN")} L/day`],
          ["Avg. Flow Rate", `${flowLph.toLocaleString("en-IN")} LPH`],
          ["Recommended Capacity", `${kld} KLD`],
        ],
        note: `Estimated ETP sizing: ~${kld} KLD (~${flowLph.toLocaleString("en-IN")} LPH over ${v.hours} hrs/day).`,
      };
    },
  },
  "demineralised-plant": {
    serviceTitle: "Demineralised Plant",
    fields: [
      { id: "dailyDemand", label: "Daily DM Water Needed (L/day)", type: "number", value: 5000, min: 200, max: 500000, step: 200 },
      { id: "hours", label: "Regeneration Cycle Run (hrs)", type: "number", value: 8, min: 2, max: 20 },
    ],
    calculate: (v) => {
      const rawLph = v.dailyDemand / v.hours;
      const recLph = roundToNice(rawLph, rawLph <= 1000 ? 250 : 500);
      return {
        primary: `${recLph.toLocaleString("en-IN")} LPH DM`,
        subtitle: "Suggested Demineralised Plant flow capacity",
        rows: [
          ["Daily Pure Water", `${v.dailyDemand.toLocaleString("en-IN")} L/day`],
          ["Output per Hour", `${recLph.toLocaleString("en-IN")} LPH`],
          ["Cycle Basis", `${v.hours} hrs/cycle`],
        ],
        note: `Estimated DM Plant sizing: ~${recLph.toLocaleString("en-IN")} LPH (${v.dailyDemand.toLocaleString("en-IN")} L/day).`,
      };
    },
  },
  "swimming-pool": {
    serviceTitle: "Swimming Pool",
    fields: [
      { id: "length", label: "Pool Length (meters)", type: "number", value: 12, min: 3, max: 60 },
      { id: "width", label: "Pool Width (meters)", type: "number", value: 6, min: 2, max: 30 },
      { id: "depth", label: "Avg. Depth (meters)", type: "number", value: 1.5, min: 0.5, max: 4, step: 0.1 },
      { id: "turnover", label: "Turnover Time (hours)", type: "number", value: 6, min: 3, max: 10 },
    ],
    calculate: (v) => {
      const volumeM3 = v.length * v.width * v.depth;
      const volumeL = Math.round(volumeM3 * 1000);
      const flowM3h = (volumeM3 / v.turnover).toFixed(1);
      return {
        primary: `${flowM3h} m³/hr`,
        subtitle: `Filtration pump flow for ~${volumeL.toLocaleString("en-IN")} L pool`,
        rows: [
          ["Pool Dimensions", `${v.length}m × ${v.width}m × ${v.depth}m`],
          ["Total Water Volume", `${volumeL.toLocaleString("en-IN")} L`],
          ["Turnover Cycle", `${v.turnover} hours`],
        ],
        note: `Estimated Swimming Pool sizing: ${volumeL.toLocaleString("en-IN")} L volume, ~${flowM3h} m³/hr filtration flow (${v.turnover} hr turnover).`,
      };
    },
  },
  fountain: {
    serviceTitle: "Fountain",
    fields: [
      { id: "area", label: "Basin Surface Area (sq. m)", type: "number", value: 12, min: 1, max: 500 },
      { id: "depth", label: "Avg. Basin Depth (meters)", type: "number", value: 0.45, min: 0.15, max: 2, step: 0.05 },
    ],
    calculate: (v) => {
      const volumeL = Math.round(v.area * v.depth * 1000);
      const recFlowM3h = Math.max(2, Math.ceil((volumeL / 1000) / 3));
      return {
        primary: `${recFlowM3h} m³/hr`,
        subtitle: `Minimum baseline recirculation filter flow (~${volumeL.toLocaleString("en-IN")} L basin)`,
        rows: [
          ["Basin Area", `${v.area} sq. m`],
          ["Basin Volume", `${volumeL.toLocaleString("en-IN")} L`],
          ["Est. Filter Flow", `${recFlowM3h} m³/hr`],
        ],
        note: `Estimated Fountain basin: ~${volumeL.toLocaleString("en-IN")} L, baseline recirculation filtration ~${recFlowM3h} m³/hr (final pump sizing depends on nozzle count & jet height).`,
      };
    },
  },
};

function initCapacityEstimator() {
  const select = document.getElementById("est-service");
  const fieldsHost = document.getElementById("est-dynamic-fields");
  const resultHost = document.getElementById("estimator-result");
  if (!select || !fieldsHost || !resultHost) return;

  function renderResult() {
    const config = ESTIMATOR_CONFIGS[select.value];
    if (!config) return;

    const values = {};
    config.fields.forEach((f) => {
      const input = document.getElementById(`est-f-${f.id}`);
      const parsed = Number(input?.value);
      values[f.id] = Number.isFinite(parsed) && parsed > 0 ? parsed : f.value;
    });

    const out = config.calculate(values);
    resultHost.innerHTML = `
      <span class="rec-tag">Indicative Estimate</span>
      <h4>${config.serviceTitle}</h4>
      <div class="est-value-display">
        <span class="est-main">${out.primary}</span>
        <span class="est-sub">${out.subtitle}</span>
      </div>
      <ul class="est-breakdown">
        ${out.rows.map(([k, val]) => `<li><span>${k}</span><strong>${val}</strong></li>`).join("")}
      </ul>
      <p class="est-disclaimer">
        Indicative guideline only. Final equipment sizing depends on your raw water test report and site inspection.
      </p>
      <div class="rec-actions">
        <button class="btn btn-primary btn-sm" type="button" id="est-quote-btn">
          Get Quote for This Estimate
        </button>
      </div>
    `;

    document.getElementById("est-quote-btn")?.addEventListener("click", () => {
      prefillServiceAndMessage(config.serviceTitle, out.note);
      scrollToContact();
    });
  }

  function renderFields() {
    const config = ESTIMATOR_CONFIGS[select.value];
    if (!config) return;

    fieldsHost.innerHTML = `
      <div class="est-input-grid">
        ${config.fields
          .map(
            (f) => `
              <div class="field">
                <label for="est-f-${f.id}">${f.label}</label>
                <input
                  id="est-f-${f.id}"
                  type="${f.type}"
                  value="${f.value}"
                  min="${f.min}"
                  max="${f.max}"
                  step="${f.step || 1}"
                />
              </div>
            `
          )
          .join("")}
      </div>
    `;

    fieldsHost.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", renderResult);
    });
    renderResult();
  }

  select.addEventListener("change", renderFields);
  renderFields();
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */

function initFaq() {
  const host = document.getElementById("faq-list");
  if (!host) return;

  host.innerHTML = FAQS.map(
    (item, idx) => `
      <article class="faq-item ${idx === 0 ? "open" : ""}">
        <button
          class="faq-question"
          type="button"
          aria-expanded="${idx === 0 ? "true" : "false"}"
          aria-controls="faq-ans-${idx}"
        >
          <span>${item.q}</span>
          <span class="faq-chevron" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </button>
        <div class="faq-answer" id="faq-ans-${idx}" ${idx === 0 ? "" : "hidden"}>
          <p>${item.a}</p>
        </div>
      </article>
    `
  ).join("");

  host.addEventListener("click", (event) => {
    const btn = event.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const answer = document.getElementById(btn.getAttribute("aria-controls"));
    const isOpen = item.classList.contains("open");

    host.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      const otherBtn = other.querySelector(".faq-question");
      const otherAns = other.querySelector(".faq-answer");
      otherBtn?.setAttribute("aria-expanded", "false");
      if (otherAns) otherAns.hidden = true;
    });

    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      if (answer) answer.hidden = false;
    }
  });
}

/* ==========================================================================
   Service Detail Modal, Multi-Photo Gallery & Fullscreen Lightbox
   ========================================================================== */

const modal = document.getElementById("service-modal");
const modalMediaSlot = document.getElementById("modal-media-slot");
const modalCategory = document.getElementById("modal-category");
const modalIndex = document.getElementById("modal-index");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalHighlights = document.getElementById("modal-highlights");
const modalApplications = document.getElementById("modal-applications");
const modalInquireBtn = document.getElementById("modal-inquire-btn");

const galleryPrevBtn = document.getElementById("gallery-prev-btn");
const galleryNextBtn = document.getElementById("gallery-next-btn");
const galleryBar = document.getElementById("gallery-bar");
const galleryCounter = document.getElementById("gallery-counter");
const galleryZoomBtn = document.getElementById("gallery-zoom-btn");
const galleryThumbs = document.getElementById("gallery-thumbs");

const lightbox = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
const lightboxNextBtn = document.getElementById("lightbox-next-btn");

let activeService = null;
let activeSlideIndex = 0;
let lastFocusedElement = null;

function renderActiveSlide() {
  if (!activeService || !modalMediaSlot) return;
  const photos = activeService.images;
  const hasPhotos = photos.length > 0;
  const hasMultiple = photos.length > 1;

  if (!hasPhotos) {
    modalMediaSlot.innerHTML = createMediaMarkup({
      image: "",
      imageTarget: activeService.imageTarget,
      title: activeService.title,
      iconKey: activeService.icon,
      ratioLabel: "1200 × 750 px (16:10)",
      dark: true,
      extraNote: "Supports multiple gallery photos",
    });
    galleryPrevBtn.hidden = true;
    galleryNextBtn.hidden = true;
    galleryBar.hidden = true;
    galleryThumbs.hidden = true;
    return;
  }

  const current = photos[activeSlideIndex];
  modalMediaSlot.innerHTML = `
    <div class="media-frame">
      <img src="${current.src}" alt="${current.caption || activeService.title}" />
    </div>
  `;
  modalMediaSlot.querySelector("img")?.addEventListener("click", openLightbox);

  galleryPrevBtn.hidden = !hasMultiple;
  galleryNextBtn.hidden = !hasMultiple;
  galleryBar.hidden = false;
  galleryCounter.textContent = `${activeSlideIndex + 1} / ${photos.length}`;

  if (hasMultiple) {
    galleryThumbs.hidden = false;
    galleryThumbs.innerHTML = photos
      .map(
        (photo, idx) => `
          <button
            class="gallery-thumb ${idx === activeSlideIndex ? "active" : ""}"
            type="button"
            data-slide-index="${idx}"
            aria-label="View photo ${idx + 1}"
          >
            <img src="${photo.src}" alt="${photo.caption || activeService.title}" />
          </button>
        `
      )
      .join("");
  } else {
    galleryThumbs.hidden = true;
  }

  if (lightbox && !lightbox.hidden) {
    updateLightboxSlide();
  }
}

function stepSlide(delta) {
  if (!activeService || activeService.images.length < 2) return;
  const total = activeService.images.length;
  activeSlideIndex = (activeSlideIndex + delta + total) % total;
  renderActiveSlide();
}

function updateLightboxSlide() {
  if (!activeService || !activeService.images.length) return;
  const current = activeService.images[activeSlideIndex];
  lightboxImg.src = current.src;
  lightboxImg.alt = current.caption || activeService.title;
  lightboxCaption.textContent = current.caption
    ? `${activeService.title} — ${current.caption}`
    : `${activeService.title} (${activeSlideIndex + 1} / ${activeService.images.length})`;
  const hasMultiple = activeService.images.length > 1;
  lightboxPrevBtn.hidden = !hasMultiple;
  lightboxNextBtn.hidden = !hasMultiple;
}

function openLightbox() {
  if (!activeService || !activeService.images.length || !lightbox) return;
  updateLightboxSlide();
  lightbox.hidden = false;
  document.getElementById("lightbox-close")?.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  galleryZoomBtn?.focus();
}

function openServiceModal(serviceId) {
  const service = SERVICES.find((s) => s.id === serviceId);
  if (!service || !modal) return;

  lastFocusedElement = document.activeElement;
  activeService = service;
  activeSlideIndex = 0;

  renderActiveSlide();

  modalCategory.textContent = service.categoryLabel;
  modalIndex.textContent = `Service ${service.number} / 0${SERVICES.length}`;
  modalTitle.textContent = service.title;
  modalDescription.textContent = service.fullDesc;
  modalHighlights.innerHTML = service.highlights.map((item) => `<li>${item}</li>`).join("");
  modalApplications.innerHTML = service.applications.map((app) => `<span>${app}</span>`).join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close")?.focus();
}

function closeServiceModal() {
  if (!modal || modal.hidden) return;
  if (lightbox && !lightbox.hidden) lightbox.hidden = true;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function prefillServiceAndMessage(serviceTitle, noteText = "") {
  const select = document.getElementById("client-service");
  if (select && serviceTitle) select.value = serviceTitle;

  const message = document.getElementById("client-message");
  if (message && noteText) {
    message.value = noteText;
  }
}

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("client-name")?.focus(), 450);
}

function initModalAndGallery() {
  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-modal]");
    if (openTrigger) {
      openServiceModal(openTrigger.dataset.openModal);
      return;
    }

    const prefillTrigger = event.target.closest("[data-prefill-service]");
    if (prefillTrigger) {
      prefillServiceAndMessage(prefillTrigger.dataset.prefillService);
    }
  });

  galleryPrevBtn?.addEventListener("click", () => stepSlide(-1));
  galleryNextBtn?.addEventListener("click", () => stepSlide(1));
  galleryZoomBtn?.addEventListener("click", openLightbox);
  galleryThumbs?.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-slide-index]");
    if (!thumb) return;
    activeSlideIndex = Number(thumb.dataset.slideIndex);
    renderActiveSlide();
  });

  lightboxPrevBtn?.addEventListener("click", () => stepSlide(-1));
  lightboxNextBtn?.addEventListener("click", () => stepSlide(1));
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.getElementById("modal-close")?.addEventListener("click", closeServiceModal);
  document.getElementById("modal-dismiss-btn")?.addEventListener("click", closeServiceModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeServiceModal();
  });

  modalInquireBtn?.addEventListener("click", () => {
    const title = activeService?.title || "";
    closeServiceModal();
    prefillServiceAndMessage(title);
    scrollToContact();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else {
        closeServiceModal();
      }
    } else if (modal && !modal.hidden) {
      if (event.key === "ArrowLeft") stepSlide(-1);
      if (event.key === "ArrowRight") stepSlide(1);
    }
  });
}

/* ==========================================================================
   Header, Mobile Menu, Back-to-Top & Scroll Reveal
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const topBtn = document.getElementById("back-to-top-btn");

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    if (topBtn) topBtn.hidden = y < 480;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  topBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  toggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

/* ==========================================================================
   Inquiry Form — Netlify Forms AJAX + WhatsApp / Email / Copy Fallbacks
   ========================================================================== */

function initInquiryForm() {
  const form = document.getElementById("inquiry-form");
  const submitBtn = document.getElementById("submit-inquiry-btn");
  const errorEl = document.getElementById("form-error");
  const successBox = document.getElementById("form-success");
  const successTitle = document.getElementById("form-success-title");
  const successText = document.getElementById("form-success-text");
  const mailtoBtn = document.getElementById("mailto-draft-btn");
  const whatsappBtn = document.getElementById("whatsapp-draft-btn");
  const copyBtn = document.getElementById("copy-inquiry-btn");

  let lastSummary = "";

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!errorEl || !successBox || !successText || !mailtoBtn || !submitBtn) return;

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const email = form.elements.email.value.trim();
    const service = form.elements.service.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !phone || !email || !service) {
      errorEl.textContent = "Please fill in your name, phone number, email address, and service.";
      errorEl.hidden = false;
      successBox.hidden = true;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Please enter a valid email address.";
      errorEl.hidden = false;
      successBox.hidden = true;
      return;
    }

    errorEl.hidden = true;

    const subject = `Inquiry: ${service} — ${name}`;
    lastSummary = [
      `Hello ${SITE_CONFIG.companyName},`,
      "",
      `I would like to inquire about: ${service}`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      message ? `Details: ${message}` : "",
    ]
      .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
      .join("\n");

    mailtoBtn.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lastSummary)}`;
    if (whatsappBtn) {
      whatsappBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        lastSummary
      )}`;
    }

    const isLocalPreview =
      window.location.protocol === "file:" ||
      ["localhost", "127.0.0.1"].includes(window.location.hostname);

    if (isLocalPreview) {
      successTitle.textContent = "Inquiry ready (Local Preview)";
      successText.textContent =
        "Automatic Netlify Forms submission activates once this site is deployed on Netlify. For now, send your inquiry directly via WhatsApp, email draft, or copy below.";
      successBox.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending...";

    try {
      const formData = new FormData(form);
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      successTitle.textContent = "Inquiry sent successfully!";
      successText.textContent = `Thank you, ${name}. Your inquiry for "${service}" has been received. You can also message us directly on WhatsApp or email if urgent.`;
      successBox.hidden = false;
      form.reset();
    } catch {
      successTitle.textContent = "Ready to send via WhatsApp or Email";
      successText.textContent = `We could not reach the form endpoint right now. Please tap WhatsApp or Open Email Draft below to send your inquiry directly to ${SITE_CONFIG.email}.`;
      successBox.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });

  copyBtn?.addEventListener("click", async () => {
    if (!lastSummary) return;
    try {
      await navigator.clipboard.writeText(lastSummary);
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch {
      copyBtn.textContent = "Copy manually";
    }
  });
}

/* ==========================================================================
   Initialize
   ========================================================================== */

bindSiteConfig();
updateBusinessHoursStatus();
setInterval(updateBusinessHoursStatus, 60000);
renderServices("all");
initFilters();
populateServiceSelectors();
initToolTabs();
initSolutionFinder();
initCapacityEstimator();
initFaq();
initModalAndGallery();
initNavigation();
initScrollReveal();
initInquiryForm();
