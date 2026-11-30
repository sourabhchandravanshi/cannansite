import {
  FaqItem,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  SiteSettings,
} from "./types";

export const siteSettings: SiteSettings = {
  businessName: "Cannon Contracting",
  legalEntity: "Cannon Plumbing Group Pty Ltd",
  tagline: "Plumbing, drainage and excavation across Newcastle, Lake Macquarie and the Hunter Region.",
  serviceRegions: ["Newcastle", "Lake Macquarie", "Hunter Region"],
  instagramUrl: "https://www.instagram.com/cannon_contracting/",
  instagramHandle: "@cannon_contracting",
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const homeOverviewServices = [
  {
    number: "01",
    title: "Plumbing",
    description:
      "Reliable plumbing solutions for residential construction, renovations, commercial properties and ongoing maintenance.",
    href: "/services#residential-plumbing",
    image: "/images/service-residential-plumbing.jpg",
    imageAlt:
      "Plumber installing copper and PEX rough-in pipework inside a modern Australian timber-framed home",
  },
  {
    number: "02",
    title: "Drainage",
    description:
      "Practical drainage solutions designed to support your property's requirements and keep projects moving.",
    href: "/services#drainage",
    image: "/images/service-drainage.jpg",
    imageAlt:
      "Stormwater and subsoil drainage pipe installation with crushed gravel bedding on a construction site",
  },
  {
    number: "03",
    title: "Excavation",
    description:
      "Professional excavation services supporting site preparation and construction-related projects.",
    href: "/services#excavation",
    image: "/images/service-excavation.jpg",
    imageAlt:
      "Compact excavator digging clean service trenches on a residential construction site in coastal NSW",
  },
];

export const whyCannonPillars = [
  {
    number: "01",
    title: "Quality Workmanship",
    description:
      "A considered approach to the details that matter—from clean rough-in alignments to tidy site finishes.",
  },
  {
    number: "02",
    title: "Practical Solutions",
    description:
      "Solutions shaped around the specific requirements of each site, build schedule and client brief.",
  },
  {
    number: "03",
    title: "Residential & Commercial",
    description:
      "Experience supporting architectural homes, renovations, commercial properties and general construction works.",
  },
  {
    number: "04",
    title: "Local Service",
    description:
      "Supporting clients, builders and property owners throughout Newcastle, Lake Macquarie and the Hunter Region.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the project, site conditions, architectural requirements and scope of work.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Determine an appropriate, practical approach and coordinate works cleanly alongside other trades.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Carry out plumbing, drainage and excavation works with consistent attention to quality and detail.",
  },
  {
    number: "04",
    title: "Complete",
    description:
      "Finalise the installation, verify everything is working as intended and communicate clearly with the client.",
  },
];

export const detailedServices: ServiceItem[] = [
  {
    id: "residential-plumbing",
    number: "01",
    slug: "residential-plumbing",
    title: "Residential Plumbing",
    shortTitle: "Residential",
    summary:
      "End-to-end residential plumbing for new home builds, architectural residences and everyday household requirements.",
    description: [
      "Whether you are building a custom architectural home or upgrading existing residential services, reliable plumbing starts with careful planning and accurate rough-in execution.",
      "Cannon Contracting works closely with homeowners, builders and project managers across Newcastle and Lake Macquarie to deliver clean, compliant residential plumbing installations built for long-term performance.",
    ],
    scopeItems: [
      "New residential construction plumbing",
      "Architectural home hydraulic installations",
      "Residential rough-in and fit-off works",
      "Hot water, water supply and sanitary installations",
      "General residential plumbing requirements",
    ],
    image: "/images/service-residential-plumbing.jpg",
    imageAlt:
      "Residential plumbing installation showing neat copper and PEX pipework in a new Australian build",
    category: "Residential",
  },
  {
    id: "commercial-plumbing",
    number: "02",
    slug: "commercial-plumbing",
    title: "Commercial Plumbing",
    shortTitle: "Commercial",
    summary:
      "Structured commercial plumbing support for fitouts, commercial properties and construction-related developments.",
    description: [
      "Commercial projects demand disciplined scheduling, clear communication on site and workmanship that meets project specifications without unnecessary delays.",
      "We support commercial builders, property managers and business owners across the Hunter Region with practical plumbing installations and coordinated site execution.",
    ],
    scopeItems: [
      "Commercial fitout and construction plumbing",
      "Mainline water and sanitary rough-in works",
      "Commercial property plumbing upgrades",
      "Trade coordination within broader build schedules",
    ],
    image: "/images/service-commercial-plumbing.jpg",
    imageAlt:
      "Commercial overhead copper and stainless manifold pipework inside a modern Australian building",
    category: "Commercial",
  },
  {
    id: "plumbing-maintenance",
    number: "03",
    slug: "plumbing-maintenance",
    title: "Plumbing Maintenance",
    shortTitle: "Maintenance",
    summary:
      "Thorough plumbing maintenance, fault identification and practical repairs for residential and commercial properties.",
    description: [
      "Addressing plumbing issues early protects your property and keeps essential systems operating reliably. We approach maintenance with the same attention to detail as our construction projects.",
      "From diagnosing persistent leaks and pressure issues to replacing worn pipework and fixtures, Cannon Contracting provides straightforward, dependable maintenance across Newcastle and Lake Macquarie.",
    ],
    scopeItems: [
      "General residential and commercial plumbing maintenance",
      "Identifying and resolving pipework and fixture issues",
      "Valve, tapware and hot water system replacements",
      "Preventative checks for property managers and owners",
    ],
    image: "/images/service-maintenance-pipework.jpg",
    imageAlt:
      "Close-up of precision copper and brass manifold pipework and isolation valves",
    category: "Plumbing",
  },
  {
    id: "drainage",
    number: "04",
    slug: "drainage",
    title: "Drainage Solutions",
    shortTitle: "Drainage",
    summary:
      "Practical stormwater, subsoil and sanitary drainage systems engineered for Australian site conditions.",
    description: [
      "Effective drainage is critical to protecting foundations, managing coastal rainfall and keeping construction sites moving smoothly.",
      "Cannon Contracting plans and installs residential and construction-related drainage systems tailored to the fall, soil conditions and layout of each property across the Hunter Region.",
    ],
    scopeItems: [
      "Stormwater and surface water drainage installations",
      "Subsoil and retaining wall drainage systems",
      "Sanitary sewer line connections and upgrades",
      "Construction-phase drainage planning and installation",
    ],
    image: "/images/service-drainage.jpg",
    imageAlt:
      "PVC stormwater drainage pipes laid on crushed gravel bedding along a concrete slab edge",
    category: "Drainage",
  },
  {
    id: "excavation",
    number: "05",
    slug: "excavation",
    title: "Excavation",
    shortTitle: "Excavation",
    summary:
      "Clean, controlled excavation supporting service trenching, site preparation and construction works.",
    description: [
      "Having integrated excavation capability alongside plumbing and drainage means fewer handovers, tighter site coordination and cleaner trenching from the outset.",
      "We carry out construction-related excavation and site preparation for residential builds, renovations and commercial works throughout Newcastle, Lake Macquarie and the Hunter Region.",
    ],
    scopeItems: [
      "Service trenching for plumbing, stormwater and utilities",
      "Residential and commercial site preparation",
      "Footing and drainage excavation support",
      "Clean backfill and site tidy-up",
    ],
    image: "/images/service-excavation.jpg",
    imageAlt:
      "Compact excavator performing precision service trenching on an Australian residential site",
    category: "Excavation",
  },
  {
    id: "renovations-new-construction",
    number: "06",
    slug: "renovations-new-construction",
    title: "Renovation & New Construction Support",
    shortTitle: "Renovations & Builds",
    summary:
      "Coordinated plumbing and drainage support across every stage of residential renovations and new builds.",
    description: [
      "Renovations and new builds require trades who understand how early groundwork affects the final architectural finish. Poorly placed pipework or delayed drainage can hold up an entire build.",
      "Cannon Contracting partners with homeowners and builders from initial groundworks and under-slab rough-in through to final fixture installation, ensuring every stage aligns cleanly.",
    ],
    scopeItems: [
      "Bathroom, kitchen and laundry renovation plumbing",
      "Under-slab drainage and pre-pour rough-in",
      "Architectural fixture and concealed valve installation",
      "Stage-by-stage coordination with builders and designers",
    ],
    image: "/images/service-renovation.jpg",
    imageAlt:
      "Modern Australian residential renovation showing concealed wall plumbing and architectural framing",
    category: "Renovations",
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Residential",
  "Architectural Homes",
  "Renovations",
  "Commercial",
  "Plumbing",
  "Drainage",
  "Excavation",
];

export const projectShowcaseItems: ProjectItem[] = [
  {
    id: "architectural-home-build",
    title: "Architectural Residence — Groundworks & Rough-In",
    category: "Architectural Homes",
    tags: ["Architectural Homes", "Residential", "Plumbing"],
    location: "Newcastle & Coastal NSW (Illustrative)",
    description:
      "Full hydraulic rough-in, under-slab drainage and site service coordination for a modern architectural build.",
    image: "/images/hero-architectural-home.jpg",
    imageAlt:
      "Modern Australian architectural home under construction with timber framing and concrete footings",
    aspect: "landscape",
    isIllustrative: true,
  },
  {
    id: "stormwater-drainage-works",
    title: "Subsoil & Stormwater Drainage Installation",
    category: "Drainage",
    tags: ["Drainage", "Residential"],
    location: "Lake Macquarie Region (Illustrative)",
    description:
      "Laser-leveled stormwater and subsoil drainage runs installed along perimeter slab edges with gravel bedding.",
    image: "/images/service-drainage.jpg",
    imageAlt:
      "Stormwater and subsoil PVC drainage pipes laid in crushed gravel trenching",
    aspect: "landscape",
    isIllustrative: true,
  },
  {
    id: "site-trenching-excavation",
    title: "Precision Service Trenching & Site Prep",
    category: "Excavation",
    tags: ["Excavation", "Residential"],
    location: "Hunter Region (Illustrative)",
    description:
      "Controlled excavation for utility and drainage trenches prior to concrete pour and structural framing.",
    image: "/images/service-excavation.jpg",
    imageAlt:
      "Compact excavator digging straight service trenches on an Australian residential site",
    aspect: "square",
    isIllustrative: true,
  },
  {
    id: "commercial-manifold-fitout",
    title: "Commercial Overhead Pipework & Manifolds",
    category: "Commercial",
    tags: ["Commercial", "Plumbing"],
    location: "Newcastle Commercial Precinct (Illustrative)",
    description:
      "Neatly aligned copper and stainless steel overhead distribution lines and isolation manifolds.",
    image: "/images/service-commercial-plumbing.jpg",
    imageAlt:
      "Commercial overhead copper and stainless pipework installation",
    aspect: "landscape",
    isIllustrative: true,
  },
  {
    id: "modern-residential-renovation",
    title: "Contemporary Residential Renovation Rough-In",
    category: "Renovations",
    tags: ["Renovations", "Residential", "Plumbing"],
    location: "Newcastle & Lake Macquarie (Illustrative)",
    description:
      "Concealed in-wall plumbing rough-in prepared for architectural bathroom and kitchen finishes.",
    image: "/images/service-renovation.jpg",
    imageAlt:
      "Modern Australian residential renovation with concealed wall plumbing rough-in",
    aspect: "square",
    isIllustrative: true,
  },
  {
    id: "finished-architectural-exterior",
    title: "Completed Architectural Residence & External Drainage",
    category: "Architectural Homes",
    tags: ["Architectural Homes", "Drainage", "Residential"],
    location: "Coastal Hunter Region (Illustrative)",
    description:
      "Finished architectural exterior integrating discreet surface drainage channels and coastal landscaping.",
    image: "/images/project-architectural-exterior.jpg",
    imageAlt:
      "Completed modern Australian architectural residence with dark cladding and clean external drainage",
    aspect: "landscape",
    isIllustrative: true,
  },
  {
    id: "precision-plant-pipework",
    title: "Plant Room & Utility Manifold Detailing",
    category: "Plumbing",
    tags: ["Plumbing", "Commercial"],
    location: "Hunter Region (Illustrative)",
    description:
      "Pressure-tested copper and brass pipework arranged for clear access and long-term serviceability.",
    image: "/images/service-maintenance-pipework.jpg",
    imageAlt:
      "Close-up of copper and brass plumbing manifolds and isolation valves",
    aspect: "square",
    isIllustrative: true,
  },
  {
    id: "residential-slab-site-prep",
    title: "New Construction Site Preparation & Earthworks",
    category: "Excavation",
    tags: ["Excavation", "Drainage", "Residential"],
    location: "Lake Macquarie (Illustrative)",
    description:
      "Laser-graded earthworks and formwork preparation ready for under-slab plumbing and concrete placement.",
    image: "/images/about-site-prep.jpg",
    imageAlt:
      "Construction site preparation with laser-graded earthworks and slab formwork",
    aspect: "landscape",
    isIllustrative: true,
  },
];

export const serviceFaqs: FaqItem[] = [
  {
    question: "What plumbing services does Cannon Contracting provide?",
    answer:
      "Cannon Contracting provides residential plumbing, architectural home plumbing, new residential construction plumbing, renovation plumbing, commercial plumbing and general plumbing maintenance.",
  },
  {
    question: "Does Cannon Contracting service Lake Macquarie?",
    answer:
      "Yes. Cannon Contracting services Lake Macquarie as well as Newcastle and the wider Hunter Region in New South Wales.",
  },
  {
    question: "What areas around Newcastle does Cannon Contracting cover?",
    answer:
      "We support residential and commercial projects across Newcastle, Lake Macquarie and the broader Hunter Region, NSW.",
  },
  {
    question: "Does Cannon Contracting provide excavation services?",
    answer:
      "Yes. We provide construction-related excavation and site preparation services, including service trenching and excavation support for plumbing and drainage works.",
  },
  {
    question: "Can Cannon Contracting assist with new home construction?",
    answer:
      "Yes. We support new residential construction and architectural homes from site preparation and under-slab drainage through to rough-in and final fit-off.",
  },
  {
    question: "Does Cannon Contracting work on commercial plumbing projects?",
    answer:
      "Yes. Alongside our residential work, we carry out commercial plumbing installations, construction-related commercial works and commercial property maintenance.",
  },
];
