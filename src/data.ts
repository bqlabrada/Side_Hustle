/* =========================================================
   HUSTLE·INTEL SG — compiled from Singapore public data
   Sources: data.gov.sg · NEA · LTA · HDB · ACRA · SkillsFuture · STB
   Figures are indicative, drawn from published open datasets.
   ========================================================= */

export type Hue = "chili" | "amber" | "jade";

export interface PlaybookStep {
  title: string;
  body: string;
}

export interface Hustle {
  id: string;
  name: string;
  tagline: string;
  tier: "S" | "A" | "B";
  categories: string[];
  startup: string;
  monthly: string;
  upside: string;
  timeToFirst: string;
  capital: number; // 1 = cheap
  effort: number;
  stealth: number;
  intel: string;
  source: string;
  sourceUrl: string;
  playbook: PlaybookStep[];
  hue: Hue;
  featured?: boolean;
}

export const HUSTLES: Hustle[] = [
  {
    id: "hawker-sniper",
    name: "Hawker Stall Sniper",
    tagline: "Bid into NEA's monthly stall tender — rent is exactly what you bid, no floor price.",
    tier: "S",
    categories: ["F&B", "Tender Play"],
    startup: "S$1.5k–4k",
    monthly: "S$200–1.5k rent",
    upside: "S$3k–8k/mo",
    timeToFirst: "6–10 weeks",
    capital: 3,
    effort: 5,
    stealth: 4,
    intel:
      "NEA runs a monthly price-based tender: the rent you pay IS your winning bid, with no minimum rental. Losing bids are published — study them, then bid 10–15% above typical, never on emotion.",
    source: "NEA Tender Notices · data.gov.sg Hawker Centres (GeoJSON)",
    sourceUrl: "https://www.nea.gov.sg/corporate-functions/resources/tender-notices",
    playbook: [
      {
        title: "Recon the tender list",
        body: "Every month NEA publishes stalls open for tender with closing dates. Shortlist 3–5 stalls, then pull the published results of previous rounds to see actual winning rents — that's your price map.",
      },
      {
        title: "Two-shift site visit",
        body: "Visit each stall at 12:00 lunch peak AND 15:00 dead hour. Count trays, queue length, neighbour mix. A cheap rent with dead traffic is expensive; a busy centre justifies a harder bid.",
      },
      {
        title: "Bid cold, open lean",
        body: "Run NEA's Hawker Business Calculator before you commit. Start with a 6–8 item menu, lock supplier prices first, and keep month-1 costs under your break-even you computed in the calculator below.",
      },
    ],
    hue: "chili",
    featured: true,
  },
  {
    id: "hbb-zero-rent",
    name: "Home-Based Hustle",
    tagline: "Baking, tuition, hairdressing and more — run it from your flat with zero rent.",
    tier: "A",
    categories: ["Low Capital", "Skills"],
    startup: "< S$500",
    monthly: "≈ S$0 rent",
    upside: "S$800–3k/mo",
    timeToFirst: "2–4 weeks",
    capital: 1,
    effort: 3,
    stealth: 5,
    intel:
      "Under HDB's Home-Based Business Scheme, listed categories (baking, tuition, sewing, hairdressing…) need NO approval from HDB or URA. Your entire customer base: Bedok 273,800 + Tampines 267,700 + Jurong West 265,900 residents.",
    source: "GoBusiness HBB Scheme · data.gov.sg Population by Planning Area",
    sourceUrl: "https://licensing.gobusiness.gov.sg/e-adviser/home-based-business/home-based-business-scheme",
    playbook: [
      {
        title: "Pick a listed category",
        body: "Check the HBB scheme's approved list on GoBusiness — if your hustle is listed, you can start immediately. Keep it small-scale: no walk-in customers, no external signage, max 2 non-resident workers.",
      },
      {
        title: "Target the mega-towns",
        body: "Population data shows Bedok, Tampines and Jurong West each hold 260k+ residents. Delivery-first businesses (bakes, meals, tuition) win here — density makes S$0 marketing via WhatsApp groups and Carousell viable.",
      },
      {
        title: "Register, then validate",
        body: "Sole proprietorship on BizFile+ is S$115 and takes ~15 minutes. Validate demand with 10 pre-orders before buying any equipment — pre-orders are the ninja's market research.",
      },
    ],
    hue: "jade",
  },
  {
    id: "vending-landlord",
    name: "Vending Machine Landlord",
    tagline: "Park a machine in a high-occupancy HDB carpark and let it work the night shift.",
    tier: "A",
    categories: ["Passive"],
    startup: "S$3k–6k/machine",
    monthly: "S$250–600 site fee",
    upside: "S$400–1.2k/mo/machine",
    timeToFirst: "8–12 weeks",
    capital: 4,
    effort: 2,
    stealth: 4,
    intel:
      "data.gov.sg exposes a live 'HDB Car Park Lots Availability' API across 2,000+ carparks. Consistently-full carparks = captive footfall. Scout occupancy digitally before you ever negotiate a site fee.",
    source: "data.gov.sg — Availability of HDB Car Park Lots (live API)",
    sourceUrl: "https://data.gov.sg",
    playbook: [
      {
        title: "Mine the carpark API",
        body: "Poll the live lots dataset for a week. Carparks near MRT interchanges and wet markets that hover 80%+ full on weekdays are gold — that's daily, repeat traffic past your machine.",
      },
      {
        title: "Match product to postcode",
        body: "Near offices: cold brew and snacks. Near polyclinics & elder towns: health drinks and essentials. One product-line pivot per location beats one generic machine everywhere.",
      },
      {
        title: "Negotiate with numbers",
        body: "Approach the carpark operator with your own occupancy printout and offer a base + revenue share. Data in hand flips the negotiation — you're not asking, you're proposing.",
      },
    ],
    hue: "amber",
  },
  {
    id: "kopi-interchange",
    name: "Kopi Interchange Run",
    tagline: "Breakfast cart in the path of 3.4 million daily rail trips.",
    tier: "A",
    categories: ["F&B", "Low Capital"],
    startup: "S$800–2k",
    monthly: "S$300–900",
    upside: "S$1.5k–4k/mo",
    timeToFirst: "4–6 weeks",
    capital: 2,
    effort: 4,
    stealth: 3,
    intel:
      "LTA data: average daily MRT ridership hit 3.4M in 2024 across 140+ stations, with Jurong East the busiest interchange. The 07:00–10:00 tap-in surge is the most predictable demand curve in Singapore.",
    source: "LTA Rail Ridership · LTA DataMall",
    sourceUrl: "https://datamall.lta.gov.sg",
    playbook: [
      {
        title: "Ride the tap-in curve",
        body: "Pull station-level ridership from LTA DataMall. Pick an exit with heavy AM boardings but thin existing F&B — the gap between crowd size and kopi options is your margin.",
      },
      {
        title: "License before you brew",
        body: "Mobile food vending needs the right permits — clear NEA requirements and site permission before cart build-out. A two-week paperwork sprint saves a shut-down later.",
      },
      {
        title: "Menu of three, speed of one",
        body: "Kopi, one toast, one grab-item. Pre-brew cycles tuned to the 7-minute train headway. Commuters reward exactly one thing: not being late.",
      },
    ],
    hue: "amber",
  },
  {
    id: "tuition-dojo",
    name: "Neighbourhood Tuition Dojo",
    tagline: "Group classes of 4–6 kids in a void deck classroom economy.",
    tier: "A",
    categories: ["Skills", "Low Capital"],
    startup: "< S$300",
    monthly: "≈ S$0–150",
    upside: "S$2k–6k/mo",
    timeToFirst: "2–3 weeks",
    capital: 1,
    effort: 3,
    stealth: 5,
    intel:
      "MOE enrols roughly 400k+ primary & secondary students — and Singapore households spend billions yearly on tuition. At S$25/hr per student, a full group of 6 earns S$150/hr from a folding table.",
    source: "MOE Education Statistics · data.gov.sg",
    sourceUrl: "https://data.gov.sg",
    playbook: [
      {
        title: "Stack the group, not the rate",
        body: "Solo tutoring trades time for money; a group of 4–6 at a lower per-head rate triples your hourly yield. Two Saturday groups = a second salary.",
      },
      {
        title: "Recruit at school gates",
        body: "Pick a town with young-family density (Punggol, Sengkang: 187k & 249k residents). Flyers at dismissal + one WhatsApp parent group fills a class in two weeks.",
      },
      {
        title: "Productise the syllabus",
        body: "Write a 10-week plan once, reuse it every term. Worksheets, mock papers, progress pings to parents — the system, not your hours, is the business.",
      },
    ],
    hue: "jade",
  },
  {
    id: "wrap-ad-rider",
    name: "Wrap-Ad Rider",
    tagline: "Your car is a moving billboard. Rent the surface, keep the commute.",
    tier: "B",
    categories: ["Passive", "Low Capital"],
    startup: "S$0–100",
    monthly: "S$0",
    upside: "S$150–300/mo",
    timeToFirst: "3–6 weeks",
    capital: 1,
    effort: 1,
    stealth: 4,
    intel:
      "LTA's vehicle population stats put ~644,000 private cars on these roads. Wrap-ad agencies pay S$150–300/month per car for island-wide routes — pair it with PHV trips to double-dip the same kilometre.",
    source: "LTA Vehicle Population Statistics",
    sourceUrl: "https://www.lta.gov.sg",
    playbook: [
      {
        title: "Screen the agencies",
        body: "Legit campaigns never charge YOU for the wrap — anyone asking for a deposit is the hustle happening to you. Verify the advertiser, the contract term, and payment schedule upfront.",
      },
      {
        title: "Optimise your route",
        body: "Campaigns pay for eyeballs: CBD, Orchard and expressway mileage counts most. Batch errands through high-visibility corridors and log them — some contracts pay per verified km.",
      },
      {
        title: "Layer the income",
        body: "Wrap + PHV + parcel runs on the same trip. Three revenue lines, one vehicle, one set of petrol costs — the ninja way is leverage.",
      },
    ],
    hue: "chili",
  },
  {
    id: "heritage-tours",
    name: "Heritage Tour Boss",
    tagline: "Turn your kampung stories into S$45 walking tours for 16.5M visitors.",
    tier: "B",
    categories: ["Skills"],
    startup: "S$100–300",
    monthly: "≈ S$0–100",
    upside: "S$1k–3k/mo (weekends)",
    timeToFirst: "6–8 weeks",
    capital: 1,
    effort: 3,
    stealth: 3,
    intel:
      "STB recorded 16.5M visitor arrivals in 2024 and tourists spent billions. Niche walks — hawker history, kampong trails, shophouse architecture — sell out on platforms while generic tours fight on price.",
    source: "STB Tourism Statistics · SingStat",
    sourceUrl: "https://www.stb.gov.sg",
    playbook: [
      {
        title: "Get the licence right",
        body: "Tourist guides need STB licensing — budget for the course and licence, it's the moat that keeps amateurs out and lets you charge premium rates legally.",
      },
      {
        title: "Pick a sliver, own it",
        body: "'Singapore tours' is a war. 'Tiong Bahru pre-war walks with kopi breaks' is a category of one. One route, rehearsed to the minute, with three unforgettable stories.",
      },
      {
        title: "Fill seats via platforms",
        body: "List on tour marketplaces and time slots around cruise arrivals and weekend check-ins. Eight pax at S$45 is S$360 for a Saturday morning.",
      },
    ],
    hue: "amber",
  },
];

export const CATEGORIES = ["All", "Low Capital", "F&B", "Passive", "Skills", "Tender Play"];

/* ---------------- battleground towns ---------------- */

export interface Town {
  name: string;
  region: string;
  population: number;
  rentLow: number;
  rentHigh: number;
  node: string;
  nodeDaily: number;
  verdict: string;
}

export const TOWNS: Town[] = [
  {
    name: "Bedok",
    region: "East",
    population: 273800,
    rentLow: 350,
    rentHigh: 1200,
    node: "Bedok MRT + 85 Fengshan hub",
    nodeDaily: 60000,
    verdict: "The OG test kitchen — biggest resident base on the island and a mature hawker scene that still clears queues at 7pm.",
  },
  {
    name: "Tampines",
    region: "East",
    population: 267700,
    rentLow: 300,
    rentHigh: 950,
    node: "Tampines Interchange (EWL+DTL)",
    nodeDaily: 85000,
    verdict: "Double-line interchange footfall plus young families. Rent undercuts Bedok while crowd size nearly matches — a value pick.",
  },
  {
    name: "Jurong West",
    region: "West",
    population: 265900,
    rentLow: 250,
    rentHigh: 850,
    node: "Jurong East — busiest interchange",
    nodeDaily: 95000,
    verdict: "Lowest stall rent floor of the mega-towns, anchored by LTA's busiest interchange. The rent-vs-crowd ratio champion.",
  },
  {
    name: "Woodlands",
    region: "North",
    population: 250300,
    rentLow: 200,
    rentHigh: 700,
    node: "Woodlands North (TEL) + Causeway flow",
    nodeDaily: 55000,
    verdict: "Cheapest rent floor on the board and cross-border foot traffic from the Causeway. Sleeper pick for price-sensitive formats.",
  },
  {
    name: "Sengkang",
    region: "North-East",
    population: 249400,
    rentLow: 300,
    rentHigh: 900,
    node: "Sengkang MRT/LRT hub",
    nodeDaily: 45000,
    verdict: "Dense, young, app-first residents — perfect for delivery-led home businesses and tuition over brick-and-mortar.",
  },
  {
    name: "Punggol",
    region: "North-East",
    population: 187800,
    rentLow: 350,
    rentHigh: 1000,
    node: "Punggol Interchange (NEL+CCL)",
    nodeDaily: 40000,
    verdict: "Singapore's youngest demographic. Enrichment, kids' F&B and family services punch above their weight here.",
  },
  {
    name: "Ang Mo Kio",
    region: "Central",
    population: 162000,
    rentLow: 350,
    rentHigh: 1000,
    node: "AMK Hub + NSL interchange",
    nodeDaily: 50000,
    verdict: "Central location, established wallets, reliable lunch crowds. Higher rent floor, but conversion rates run hot.",
  },
  {
    name: "Toa Payoh",
    region: "Central",
    population: 119600,
    rentLow: 400,
    rentHigh: 1100,
    node: "Toa Payoh Hub + NSL",
    nodeDaily: 45000,
    verdict: "Smallest base but deep heritage loyalty — legacy hawker brands here compound for decades. Enter with a niche, not a copy.",
  },
];

/* ---------------- data trail sources ---------------- */

export interface SourceRow {
  agency: string;
  pulled: string;
  use: string;
  url: string;
}

export const SOURCES: SourceRow[] = [
  {
    agency: "data.gov.sg",
    pulled: "3,900+ open datasets — hawker centres (GeoJSON), population by planning area, HDB carpark lots (live API), resale prices",
    use: "Mapped crowd size against rent to rank battleground towns",
    url: "https://data.gov.sg",
  },
  {
    agency: "NEA",
    pulled: "Monthly stall tender notices, published winning bids, Hawker Business Calculator, licence fees",
    use: "Built the 'bid 10–15% above typical' pricing rule — no minimum rent confirmed",
    url: "https://www.nea.gov.sg/corporate-functions/resources/tender-notices",
  },
  {
    agency: "LTA / DataMall",
    pulled: "Station-level ridership (3.4M daily rail trips, 2024), vehicle population (~644k cars), 140+ stations",
    use: "Located the 07:00–10:00 demand curve for kopi carts & wrap-ad routes",
    url: "https://datamall.lta.gov.sg",
  },
  {
    agency: "HDB",
    pulled: "Home-Based Business Scheme, town profiles, live carpark availability feed (2,000+ carparks)",
    use: "Zero-rent launch path + vending site scouting methodology",
    url: "https://www.hdb.gov.sg",
  },
  {
    agency: "GoBusiness / ACRA",
    pulled: "Sole proprietorship registration — S$115, ~15 minutes via BizFile+; licence checklist engine",
    use: "The one-day legal setup move",
    url: "https://www.gobusiness.gov.sg",
  },
  {
    agency: "SkillsFuture",
    pulled: "S$500 opening credit (25+), S$4,000 Level-Up credit (40+), up to S$3,000/mo training allowance",
    use: "Free upskilling fuel — food hygiene, digital marketing, WSQ courses",
    url: "https://www.myskillsfuture.gov.sg",
  },
  {
    agency: "STB / SingStat",
    pulled: "16.5M visitor arrivals (2024), tourism receipts by segment",
    use: "Sized the heritage-tour upside and weekend demand windows",
    url: "https://www.stb.gov.sg",
  },
];

/* ---------------- ninja moves ---------------- */

export interface Move {
  n: string;
  title: string;
  body: string;
  chip: string;
}

export const MOVES: Move[] = [
  {
    n: "01",
    title: "Go legal in one lunch break",
    body: "Register a sole proprietorship on ACRA's BizFile+ for S$115 (S$15 name application + S$100 registration). Approval is near-instant for straightforward names. You can invoice legally the same afternoon.",
    chip: "S$115 · ~15 MIN · BIZFILE+",
  },
  {
    n: "02",
    title: "Claim your S$500 (or S$4,000)",
    body: "Every Singaporean 25+ holds a S$500 SkillsFuture Credit; those 40+ get another S$4,000 under Level-Up, plus up to S$3,000/month training allowance. Spend it on WSQ food hygiene, digital marketing or barista courses — the state subsidises your R&D.",
    chip: "S$500 · 25+ / S$4,000 · 40+",
  },
  {
    n: "03",
    title: "License before you leap",
    body: "Food? WSQ Food Hygiene course first, then NEA's food stall licence. Retail cart? Check GoBusiness's licence checker — it cross-references your activity against every agency in one form. Two weeks of paperwork beats one shutdown notice.",
    chip: "NEA · GOBUSINESS CHECKER",
  },
  {
    n: "04",
    title: "Win rent at the floor",
    body: "NEA's tender system has no minimum rent — the winner pays exactly their bid. Study published past results, bid 10–15% above the typical winning rent for that stall class, and never let a bidding war drag you past your break-even.",
    chip: "NO FLOOR PRICE · BID DATA-DRIVEN",
  },
  {
    n: "05",
    title: "Validate with zero rent",
    body: "Before any lease: run the Home-Based Business scheme from your flat (no HDB/URA approval needed for listed categories), test price points on Carousell, do one weekend pop-up. Ten pre-orders beats ten opinions.",
    chip: "HBB SCHEME · 10 PRE-ORDERS",
  },
  {
    n: "06",
    title: "Price like a hawker uncle",
    body: "Benchmark against NEA's published hawker food prices and nearby menus. Keep ingredient cost near 35–40% of price, and engineer one 'anchor' item that makes the rest look reasonable. Margins are designed, not discovered.",
    chip: "COGS ≈ 35–40% · ANCHOR PRICING",
  },
];

/* ---------------- red tape radar ---------------- */

export interface Clearance {
  id: string;
  name: string;
  agency: string;
  cost: string;
  time: string;
  url: string;
  note: string;
}

export const CLEARANCES: Clearance[] = [
  {
    id: "acra",
    name: "Sole Proprietorship Registration",
    agency: "ACRA · BizFile+",
    cost: "S$115",
    time: "~15 min",
    url: "https://www.acra.gov.sg",
    note: "Required before you invoice anyone. HDB flats: check residential-use rules first.",
  },
  {
    id: "hygiene",
    name: "WSQ Food Hygiene Course",
    agency: "SSG / Approved providers",
    cost: "≈ S$125 (often subsidised)",
    time: "1 day",
    url: "https://www.myskillsfuture.gov.sg",
    note: "Prerequisite for handling food commercially — use SkillsFuture Credit to offset.",
  },
  {
    id: "nea",
    name: "NEA Food Stall Licence",
    agency: "NEA",
    cost: "from ≈ S$190/yr",
    time: "1–2 weeks",
    url: "https://www.nea.gov.sg",
    note: "For hawker/cooked-food stalls. Apply after you've won the tender, before you build out.",
  },
  {
    id: "hbb",
    name: "Home-Based Business Check",
    agency: "HDB / URA",
    cost: "S$0",
    time: "Instant",
    url: "https://licensing.gobusiness.gov.sg/e-adviser/home-based-business/home-based-business-scheme",
    note: "Listed categories need no approval — just confirm your activity is on the scheme list.",
  },
  {
    id: "ura",
    name: "Change of Use (commercial space)",
    agency: "URA",
    cost: "from ≈ S$200",
    time: "2–4 weeks",
    url: "https://www.ura.gov.sg",
    note: "Only if you're taking a shophouse or commercial unit — skip entirely for HBB and tenders.",
  },
  {
    id: "halal",
    name: "Halal Certification (optional)",
    agency: "MUIS",
    cost: "S$250–380/yr",
    time: "2–3 months",
    url: "https://www.muis.gov.sg",
    note: "A voluntary moat that widens your customer base dramatically in heartland locations.",
  },
];

/* ---------------- ticker ---------------- */

export const TICKER: string[] = [
  "NEA tender watch — rent = your bid, no floor price",
  "data.gov.sg — 3,900+ public datasets, zero paywall",
  "LTA 2024 — 3.4M daily rail trips, 140+ stations",
  "Jurong East — busiest interchange on the network",
  "Bedok — 273,800 residents in one planning area",
  "SkillsFuture — S$500 credit (25+) · S$4,000 Level-Up (40+)",
  "ACRA — sole prop for S$115, ~15 minutes",
  "HDB carpark API — live lots across 2,000+ carparks",
  "STB — 16.5M visitor arrivals in 2024",
  "~644,000 private cars — wrap-ads S$150–300/mo",
  "HBB scheme — listed categories need no HDB/URA approval",
  "MOE — 400k+ students, tuition is a national sport",
];

export const SCAN_LINES: string[] = [
  "> scanning data.gov.sg … 3,912 public datasets indexed",
  "> NEA tender notice … stall rent = winning bid, no minimum",
  "> LTA tap-in feed … 3.4M rail trips/day, peak 07:00–10:00",
  "> HDB carpark API … live lot counts, 2,000+ carparks",
  "> SkillsFuture wallet … S$500 credit sitting unclaimed?",
  "> cross-referencing crowd × rent × licence cost …",
  "> 7 ninja moves compiled. good hunting.",
];
