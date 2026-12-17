export type ProjectCategory = 'all' | 'web' | 'mobile';
export type WebsiteSpecialty = 'all' | 'business' | 'ecommerce' | 'saas';

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  duration: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  metrics: CaseStudyMetric[];
  previewAccent: string;
  previewHeadline: string;
  previewSubline: string;
  previewFeatures: string[];
}

export interface WebsiteProject extends CaseStudy {
  specialty: Exclude<WebsiteSpecialty, 'all'>;
  liveDomain: string;
}

export interface WebCraftPillar {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  location: string;
  category: Exclude<ProjectCategory, 'all'>;
  serviceLabel: string;
  rating: number;
  quote: string;
  impactMetric: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brandName: 'Eye webstudio',
  founderName: 'Harshvardhan Bairagi',
  founderTitle: 'Website Developer & Mobile App Engineer',
  email: 'harshvardhan99.hb@gmail.com',
  whatsappNumber: '+917014747015',
  whatsappHref:
    'https://wa.me/917014747015?text=Hello%20Harshvardhan%2C%20I%20would%20like%20to%20discuss%20a%20website%20project%20with%20Eye%20webstudio.',
  referenceAddress: 'https://theautometa.online/#reviews',
  tagline: 'Website Developer Portfolio · Modern UI · Sub-Second Speed',
  location: 'India · Serving Global Founders',
  availability: 'Open for Q1–Q2 Website & App Sprints',
};

export const HERO_STATS = [
  { value: '42+', label: 'Websites & Apps Shipped' },
  { value: '0.6s', label: 'Median First Contentful Paint' },
  { value: '99/100', label: 'Lighthouse Performance Score' },
  { value: '24 Hr', label: 'Direct Developer Response SLA' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aura-fintech',
    slug: 'aura-analytics-web',
    title: 'Aura Wealth & Treasury Platform',
    client: 'Aura Capital Tech',
    category: 'web',
    categoryLabel: 'Web Platform',
    year: '2026',
    duration: '6 Weeks',
    image: '/src/assets/images/case_fintech_web_1797494430739.jpg',
    summary:
      'High-frequency portfolio analytics dashboard and investor onboarding web app engineered for sub-second chart rendering.',
    challenge:
      'Their legacy React portal took 4.8 seconds to hydrate large portfolio ledgers, causing high drop-off during institutional demos.',
    solution:
      'Re-architected the frontend with code-split route chunks, virtualized ledger tables, memoized SVG telemetry graphs, and edge-cached API responses.',
    outcome:
      'Reduced initial load time by 83% and lifted demo-to-onboarding conversion from 18% to 39% within 45 days.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'First Paint', value: '0.62s' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Onboarding Lift', value: '+116%' },
    ],
    previewAccent: '#F2643B',
    previewHeadline: 'Real-time treasury allocation without spreadsheet lag.',
    previewSubline: 'Sub-second portfolio telemetry for 14,000+ active institutional accounts.',
    previewFeatures: ['Live Cashflow Ledger', 'Instant Multi-Currency Export', 'Zero-Latency Drilldowns'],
  },
  {
    id: 'maison-mode-mobile',
    slug: 'maison-mode-commerce-app',
    title: 'Maison Mode Mobile Flagship',
    client: 'Maison Mode Apparel',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    year: '2026',
    duration: '8 Weeks',
    image: '/src/assets/images/case_commerce_mobile_1797494432361.jpg',
    summary:
      'Cross-platform iOS and Android shopping app with editorial lookbooks, instant size selection, and 60fps gesture transitions.',
    challenge:
      'Mobile web checkout abandonment exceeded 71% because shoppers faced slow image carousels and clunky multi-page payment forms.',
    solution:
      'Built a React Native mobile application with pre-fetched WebP lookbook assets, persistent local cart sync, and one-tap UPI and Apple Pay checkout.',
    outcome:
      'Cut mobile checkout time from 94 seconds to 19 seconds and drove 3.1x higher repeat monthly orders.',
    stack: ['React Native', 'TypeScript', 'Expo', 'Stripe & UPI', 'GraphQL'],
    metrics: [
      { label: 'Frame Rate', value: '60 fps' },
      { label: 'Checkout Time', value: '19 sec' },
      { label: 'Repeat Orders', value: '3.1x' },
    ],
    previewAccent: '#111413',
    previewHeadline: 'Editorial commerce engineered for thumb-first speed.',
    previewSubline: 'Instant lookbook transitions and single-tap checkout on iOS & Android.',
    previewFeatures: ['Pre-fetched Lookbooks', '1-Tap Saved Sizing', 'Offline Wishlist Sync'],
  },
  {
    id: 'carepulse-telehealth',
    slug: 'carepulse-patient-mobile',
    title: 'CarePulse Patient & Vitals App',
    client: 'CarePulse Clinics',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    year: '2025',
    duration: '7 Weeks',
    image: '/src/assets/images/case_health_mobile_1797494433344.jpg',
    summary:
      'Telehealth and daily vitals companion app enabling instant video check-ins, prescription tracking, and offline appointment access.',
    challenge:
      'Patients struggled with fragmented SMS booking links and unreadable PDF lab reports on small smartphone screens.',
    solution:
      'Designed an accessible, high-contrast mobile UI with large tap targets, automated appointment reminders, and structured vitals cards.',
    outcome:
      'Increased on-time video consultations by 47% and achieved a 4.9-star store rating across 1,800+ patient reviews.',
    stack: ['Flutter', 'Dart', 'WebRTC', 'Firebase', 'REST API'],
    metrics: [
      { label: 'App Store Rating', value: '4.9 / 5' },
      { label: 'Show-Up Rate', value: '+47%' },
      { label: 'Cold Launch', value: '0.9s' },
    ],
    previewAccent: '#2A7B6F',
    previewHeadline: 'Clear clinical care in one calm mobile screen.',
    previewSubline: 'Book doctors, track vitals, and join HD video visits in under 3 taps.',
    previewFeatures: ['Encrypted Video Visits', 'Daily Vitals Tracker', 'Instant Prescription Vault'],
  },
  {
    id: 'apex-workflow-saas',
    slug: 'apex-workflow-web',
    title: 'Apex Workflow & Sprint Suite',
    client: 'Apex Operations',
    category: 'web',
    categoryLabel: 'Web Application',
    year: '2025',
    duration: '5 Weeks',
    image: '/src/assets/images/case_saas_platform_1797494434374.jpg',
    summary:
      'Collaborative project execution web platform featuring keyboard-first sprint boards, live timeline views, and zero layout shift.',
    challenge:
      'Distributed engineering teams lost hours waiting on sluggish legacy project trackers with cluttered sidebars.',
    solution:
      'Crafted a clean dark-surface web workspace using optimistic UI updates, WebSocket state sync, and strict keyboard navigation.',
    outcome:
      'Adopted across 60+ product squads with 99.98% uptime and 41% faster weekly sprint triage.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Redis'],
    metrics: [
      { label: 'Interaction Latency', value: '18ms' },
      { label: 'CLS Shift', value: '0.00' },
      { label: 'Triage Speed', value: '+41%' },
    ],
    previewAccent: '#F2643B',
    previewHeadline: 'Ship sprints without fighting bloated menus.',
    previewSubline: 'Optimistic task updates and instant timeline filtering for product teams.',
    previewFeatures: ['Optimistic Drag & Drop', 'Keyboard Command Bar', 'Live Team Presence'],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'Modern Web Applications',
    description:
      'Custom websites, SaaS dashboards, and conversion-focused product pages engineered with clean typography, responsive layouts, and sub-second page loads.',
    deliverables: [
      'React, Next.js & TypeScript architecture',
      '95+ Core Web Vitals & SEO readiness',
      'Accessible WCAG AA contrast & keyboard flows',
      'Clean CMS, payments & API integrations',
    ],
  },
  {
    number: '02',
    title: 'iOS & Android Mobile Apps',
    description:
      'Smooth 60fps cross-platform mobile applications designed around natural thumb ergonomics, offline resilience, and frictionless onboarding.',
    deliverables: [
      'React Native & Flutter production builds',
      'Native-feel animations & gesture navigation',
      'Push notifications, biometrics & local sync',
      'Play Store & App Store release packaging',
    ],
  },
  {
    number: '03',
    title: 'UI Systems & Speed Audits',
    description:
      'Full visual redesigns and performance overhauls for slow existing products—eliminating layout shifts, bundle bloat, and checkout friction.',
    deliverables: [
      'Design system tokens & reusable components',
      'Bundle splitting & image pipeline tuning',
      'Conversion-oriented UX flow simplification',
      'End-to-end automated testing handoff',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'We audit your product goals, user flows, and performance targets to lock in a clear feature roadmap and delivery timeline.',
  },
  {
    step: '02',
    title: 'Modern UI Architecture',
    description:
      'High-contrast wireframes and interactive prototypes built around readable typography, crisp hierarchy, and zero visual clutter.',
  },
  {
    step: '03',
    title: 'Web & Mobile Build',
    description:
      'Clean TypeScript, React, Next.js, or React Native code shipped in weekly milestones with live preview links you can test on any device.',
  },
  {
    step: '04',
    title: 'Speed Tuning & Launch',
    description:
      'Lighthouse audits, bundle compression, accessibility checks, and smooth production deployment with full source code ownership.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    clientName: 'Rohan Malhotra',
    role: 'Co-Founder',
    company: 'Aura Capital Tech',
    location: 'Mumbai, India',
    category: 'web',
    serviceLabel: 'Web Platform',
    rating: 5,
    quote:
      'Before working with Eye webstudio, our investor portal took nearly five seconds to load charts. Harshvardhan rebuilt the entire UI in six weeks, cut first paint under a second, and more than doubled our qualified demo signups.',
    impactMetric: '+116% Onboarding Conversion',
  },
  {
    id: 'rev-2',
    clientName: 'Claire Moreau',
    role: 'Head of Digital',
    company: 'Maison Mode',
    location: 'Paris, France',
    category: 'mobile',
    serviceLabel: 'Mobile App',
    rating: 5,
    quote:
      'Our mobile web checkout was leaking 70% of traffic. Eye webstudio engineered a crisp iOS and Android shopping app that feels effortless at 60fps. Checkout now takes 19 seconds and repeat orders tripled.',
    impactMetric: '3.1x Repeat Orders',
  },
  {
    id: 'rev-3',
    clientName: 'Dr. Ananya Deshmukh',
    role: 'Clinical Director',
    company: 'CarePulse Clinics',
    location: 'Pune, India',
    category: 'mobile',
    serviceLabel: 'Mobile App',
    rating: 5,
    quote:
      'Patients used to miss video consultations because SMS links were confusing. The mobile app Harshvardhan designed gave everyone a clear, calm interface for booking and vitals—lifting attendance by 47%.',
    impactMetric: '4.9/5 Patient Rating',
  },
  {
    id: 'rev-4',
    clientName: 'Vikramaditya Rao',
    role: 'VP of Product',
    company: 'Apex Operations',
    location: 'Bengaluru, India',
    category: 'web',
    serviceLabel: 'Web Application',
    rating: 5,
    quote:
      'Harshvardhan combines sharp visual taste with serious engineering discipline. Zero bloated dependencies, 99 Lighthouse scores out of the box, and our sprint triage became 41% faster immediately after rollout.',
    impactMetric: '99/100 Performance',
  },
  {
    id: 'rev-5',
    clientName: 'Elena Vance',
    role: 'Founder',
    company: 'Nordic Roasters Co.',
    location: 'London, UK',
    category: 'web',
    serviceLabel: 'E-Commerce Web',
    rating: 5,
    quote:
      'Every agency pitched heavy templates that scored poorly on mobile speed. Eye webstudio delivered a custom storefront that loads instantaneously on 4G and raised our subscription retention within the first month.',
    impactMetric: '0.7s Mobile Load',
  },
  {
    id: 'rev-6',
    clientName: 'Siddharth Kulkarni',
    role: 'Operations Lead',
    company: 'SwiftFleet Mobility',
    location: 'Hyderabad, India',
    category: 'mobile',
    serviceLabel: 'Mobile App',
    rating: 5,
    quote:
      'Our field drivers needed a reliable Android companion app that still works in low-network zones. Harshvardhan built offline-first sync and an uncluttered UI our drivers mastered in five minutes.',
    impactMetric: 'Zero Sync Dropouts',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How fast can Eye webstudio design and launch a website or mobile app?',
    answer:
      'Focused marketing sites and landing flagships typically ship in 10 to 14 days. Full-stack web applications and cross-platform iOS/Android mobile apps run in structured 4 to 8 week sprints with weekly live builds.',
  },
  {
    id: 'faq-2',
    question: 'How do you guarantee fast performance and modern UI quality?',
    answer:
      'Every build follows strict bundle budgets, zero bloated third-party scripts, optimized image delivery, and hardware-accelerated transitions—verified against Google Lighthouse and real mobile viewport testing before launch.',
  },
  {
    id: 'faq-3',
    question: 'Do we receive full source code and asset ownership after completion?',
    answer:
      'Yes. You retain 100% ownership of the Git repository, design files, cloud deployments, and App Store / Play Store accounts from day one.',
  },
  {
    id: 'faq-4',
    question: 'How can we start a project or request a custom quote?',
    answer:
      'Submit your project scope via the inquiry form below or email Harshvardhan Bairagi directly at harshvardhan99.hb@gmail.com. You will receive a clear architecture plan and timeline within 24 hours.',
  },
];

export const WEB_ENGINEERING_STANDARDS = [
  { label: 'Lighthouse Speed', value: '99 / 100' },
  { label: 'Cumulative Layout Shift', value: '0.00' },
  { label: 'Accessibility Standard', value: 'WCAG AA' },
  { label: 'Responsive Coverage', value: '320px to 4K' },
];

export const WEB_CRAFT_PILLARS: WebCraftPillar[] = [
  {
    step: '01',
    title: 'Semantic UI & Responsive Grids',
    description:
      'Handcrafted React, Next.js, and Tailwind layouts built mobile-first so every breakpoint reads cleanly without layout shifts.',
  },
  {
    step: '02',
    title: 'Sub-Second Core Web Vitals',
    description:
      'Code-split bundles, optimized WebP/AVIF media pipelines, and zero render-blocking scripts for instant page transitions.',
  },
  {
    step: '03',
    title: 'Technical SEO & Schema',
    description:
      'Clean semantic markup, OpenGraph share cards, canonical metadata, and structured JSON-LD baked into every website launch.',
  },
  {
    step: '04',
    title: 'CMS, Checkout & Live APIs',
    description:
      'Production Stripe/Razorpay payments, booking calendars, headless CMS editors, and custom REST/GraphQL backends wired cleanly.',
  },
];

export const WEBSITE_PROJECTS: WebsiteProject[] = [
  {
    id: 'veridian-architecture',
    slug: 'veridian-architecture-portfolio',
    title: 'Veridian Architecture Studio Website',
    client: 'Veridian Architects',
    category: 'web',
    categoryLabel: 'Business & Studio Website',
    specialty: 'business',
    liveDomain: 'veridianstudio.design',
    year: '2026',
    duration: '3 Weeks',
    image: '/src/assets/images/web_architecture_studio_1797499740171.jpg',
    summary:
      'Editorial architecture portfolio website featuring full-bleed pavilion galleries, filterable project archives, and an instant consultation brief.',
    challenge:
      'Heavy uncompressed architectural photos made their previous WordPress site stall for 6+ seconds on mobile connections.',
    solution:
      'Built a custom React and TypeScript editorial website with responsive image srcsets, static-first route preloading, and a crisp serif/sans layout.',
    outcome:
      'Cut mobile page load to 0.58 seconds and lifted inbound private residential project inquiries by 94% in the first quarter.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Headless CMS', 'Cloudflare CDN'],
    metrics: [
      { label: 'First Paint', value: '0.58s' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Inbound Leads', value: '+94%' },
    ],
    previewAccent: '#F2643B',
    previewHeadline: 'Architectural stories framed with zero image bloat.',
    previewSubline: 'High-resolution project galleries engineered for instant browsing on desktop and mobile.',
    previewFeatures: ['Filterable Project Index', 'Interactive Floorplan Drawer', 'Direct Consultation Form'],
  },
  {
    id: 'kora-botanicals',
    slug: 'kora-botanicals-storefront',
    title: 'Kora Botanicals E-Commerce Store',
    client: 'Kora Skin Lab',
    category: 'web',
    categoryLabel: 'E-Commerce Website',
    specialty: 'ecommerce',
    liveDomain: 'korabotanicals.co',
    year: '2026',
    duration: '4 Weeks',
    image: '/src/assets/images/web_ecommerce_kora_1797499740401.jpg',
    summary:
      'High-converting D2C skincare storefront with instant variant switching, slide-over cart drawer, and zero-reload category filtering.',
    challenge:
      'Slow third-party theme scripts caused 3.9s checkout delays and lowered paid social return on ad spend.',
    solution:
      'Developed a lean headless storefront frontend with optimistic cart state, instant search indexing, and single-page UPI & card checkout.',
    outcome:
      'Increased add-to-cart completion by 58% and raised average order value by 24% through frictionless bundle pairing.',
    stack: ['Next.js', 'TypeScript', 'Shopify Storefront API', 'Stripe & Razorpay', 'Tailwind CSS'],
    metrics: [
      { label: 'Page Speed', value: '0.64s' },
      { label: 'Cart Completion', value: '+58%' },
      { label: 'AOV Growth', value: '+24%' },
    ],
    previewAccent: '#2A7B6F',
    previewHeadline: 'Clean editorial commerce built for mobile conversion.',
    previewSubline: 'Sub-second product filtering and one-drawer checkout without bloated plugins.',
    previewFeatures: ['Instant Shade & Size Filter', 'Slide-Over Routine Cart', '1-Click Express Checkout'],
  },
  {
    id: 'nomadstay-booking',
    slug: 'nomadstay-villa-booking-web',
    title: 'NomadStay Villa Booking Website',
    client: 'NomadStay Retreats',
    category: 'web',
    categoryLabel: 'Hospitality & Booking Website',
    specialty: 'business',
    liveDomain: 'nomadstay.travel',
    year: '2025',
    duration: '4 Weeks',
    image: '/src/assets/images/web_booking_nomadstay_1797499741211.jpg',
    summary:
      'Direct reservation website for boutique mountain cabins with real-time availability calendars, seasonal pricing, and instant booking confirmation.',
    challenge:
      'Guests abandoned bookings when redirected to clunky external OTA widgets and lost 18% of margin to third-party commissions.',
    solution:
      'Engineered an integrated reservation UI with live date availability, transparent fee breakdown, and automated WhatsApp + email itinerary alerts.',
    outcome:
      'Shifted 62% of total bookings to direct website reservations and boosted weekend occupancy across 18 properties.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe'],
    metrics: [
      { label: 'Direct Bookings', value: '62%' },
      { label: 'Booking Flow', value: '45 sec' },
      { label: 'OTA Fees Saved', value: '18%' },
    ],
    previewAccent: '#111413',
    previewHeadline: 'Reserve boutique retreats in three calm steps.',
    previewSubline: 'Real-time cabin availability and transparent pricing directly on your brand domain.',
    previewFeatures: ['Live Date Matrix', 'Instant Price Calculator', 'Automated Check-In Guide'],
  },
  {
    id: 'pulsedocs-portal',
    slug: 'pulsedocs-developer-portal',
    title: 'PulseDocs SaaS & API Web Portal',
    client: 'PulseCloud Infrastructure',
    category: 'web',
    categoryLabel: 'SaaS & Web Portal',
    specialty: 'saas',
    liveDomain: 'docs.pulsecloud.dev',
    year: '2026',
    duration: '5 Weeks',
    image: '/src/assets/images/web_saas_pulsedocs_1797499741821.jpg',
    summary:
      'Developer-focused SaaS marketing and interactive API documentation website featuring instant keyboard search and live request sandboxes.',
    challenge:
      'Developers bounced from dense PDF specs and sluggish static docs when evaluating API integration time.',
    solution:
      'Crafted a crisp dark-mode web portal with Cmd+K fuzzy search, copy-ready SDK snippets, and an interactive sandbox playground.',
    outcome:
      'Cut time-to-first-API-call from 38 minutes to 7 minutes and grew self-serve developer signups by 73%.',
    stack: ['Next.js', 'TypeScript', 'MDX', 'Tailwind CSS', 'Edge Search'],
    metrics: [
      { label: 'First API Call', value: '7 min' },
      { label: 'Dev Signups', value: '+73%' },
      { label: 'Route Switch', value: '16ms' },
    ],
    previewAccent: '#F2643B',
    previewHeadline: 'Interactive documentation developers actually enjoy reading.',
    previewSubline: 'Zero-latency search, live code playgrounds, and clean visual hierarchy.',
    previewFeatures: ['Cmd+K Instant Search', 'Interactive API Sandbox', 'Copy-Ready SDK Snippets'],
  },
];
