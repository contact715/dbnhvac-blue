// ═══════════════════════════════════════════════════════════════════
// DBN HVAC DESIGN SYSTEM — ENTERPRISE TOKENS
// Based on LogoBook (Design By Nova HVAC)
// ═══════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────
// BRAND COLORS (LogoBook page 14)
// ─────────────────────────────────────────────────────────────────────
export const BRAND = {
    // Primary Colors
    whiteAir: '#FEFEFE',        // Freshness, airflow, clarity
    blackCore: '#060606',        // Strength, stability, reliability

    // Brand Colors
    primary: '#7D8597',          // Cool Graphite Blue — MAIN BACKGROUND
    primaryDark: '#6b7383',      // Darker variant for depth
    primaryDarker: '#5a6270',    // Even darker for contrast
    accent: '#887D72',           // Steel Warm Grey — ACCENTS ONLY
    accentLight: '#9a8f84',      // Lighter accent

    // Legacy aliases
    steelWarmGrey: '#887D72',
    coolGraphiteBlue: '#7D8597',

    // Text hierarchy (high contrast)
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.88)',
    textTertiary: 'rgba(255,255,255,0.72)',
    textMuted: 'rgba(255,255,255,0.55)',
    textDisabled: 'rgba(255,255,255,0.38)',
    textLabel: 'rgba(255,255,255,0.55)',

    // Borders
    borderStrong: 'rgba(255,255,255,0.3)',
    borderDefault: 'rgba(255,255,255,0.2)',
    borderSubtle: 'rgba(255,255,255,0.12)',
    borderFaint: 'rgba(255,255,255,0.06)',

    // Surfaces
    surfaceElevated: 'rgba(255,255,255,0.08)',
    surfaceDefault: 'rgba(0,0,0,0.12)',
    surfaceSunken: 'rgba(0,0,0,0.2)',
    surfaceOverlay: 'rgba(0,0,0,0.6)',

    // Cards
    cardBg: 'rgba(0,0,0,0.12)',
    cardBgHover: 'rgba(0,0,0,0.18)',
} as const;

// ─────────────────────────────────────────────────────────────────────
// GRADIENTS (Steel Warm Grey → Cool Graphite Blue)
// ─────────────────────────────────────────────────────────────────────
export const GRADIENTS = {
    premium: `linear-gradient(135deg, ${BRAND.steelWarmGrey} 0%, ${BRAND.coolGraphiteBlue} 100%)`,
    premiumReverse: `linear-gradient(135deg, ${BRAND.coolGraphiteBlue} 0%, ${BRAND.steelWarmGrey} 100%)`,
    premiumSubtle: `linear-gradient(135deg, ${BRAND.steelWarmGrey}20 0%, ${BRAND.coolGraphiteBlue}20 100%)`,
    premiumVertical: `linear-gradient(180deg, ${BRAND.steelWarmGrey} 0%, ${BRAND.coolGraphiteBlue} 100%)`,
    metallic: `linear-gradient(135deg, ${BRAND.steelWarmGrey} 0%, ${BRAND.coolGraphiteBlue} 40%, ${BRAND.steelWarmGrey} 100%)`,
    darkOverlay: `linear-gradient(180deg, ${BRAND.blackCore}E6 0%, ${BRAND.blackCore}99 40%, ${BRAND.blackCore}CC 70%, ${BRAND.blackCore} 100%)`,
    sectionDark: `linear-gradient(180deg, ${BRAND.blackCore} 0%, ${BRAND.primary} 100%)`,
    textOverlay: `linear-gradient(180deg, transparent 0%, ${BRAND.blackCore} 100%)`,
    heroOverlay: `linear-gradient(180deg, ${BRAND.blackCore}80 0%, ${BRAND.blackCore}40 30%, ${BRAND.blackCore}60 70%, ${BRAND.blackCore}90 100%)`,
} as const;

// ─────────────────────────────────────────────────────────────────────
// STYLE TOKENS (8px grid system)
// ─────────────────────────────────────────────────────────────────────
export const STYLE = {
    // Section padding (responsive values handled in CSS)
    sectionPadding: '96px 32px',
    sectionPaddingSm: '64px 24px',
    sectionPaddingXs: '48px 16px',

    // Section margins
    sectionMarginX: 0,

    // Border radius
    radiusNone: 0,
    radiusSm: 4,
    radiusMd: 8,
    radiusLg: 12,
    radiusXl: 16,
    radius2xl: 24,
    radiusFull: 9999,

    // Component specific
    radiusSection: 0,
    radiusCard: 12,
    radiusButton: 8,
    radiusInput: 8,
    radiusBadge: 4,
    radiusIcon: 8,

    // Shadows
    shadowXs: '0 1px 2px rgba(0, 0, 0, 0.1)',
    shadowSm: '0 2px 4px rgba(0, 0, 0, 0.1)',
    shadowMd: '0 4px 8px rgba(0, 0, 0, 0.15)',
    shadowLg: '0 8px 16px rgba(0, 0, 0, 0.2)',
    shadowXl: '0 16px 32px rgba(0, 0, 0, 0.25)',
    shadow2xl: '0 32px 64px rgba(0, 0, 0, 0.3)',
    shadowPrimary: '0 8px 32px rgba(125, 133, 151, 0.3)',
    shadowAccent: '0 8px 32px rgba(136, 125, 114, 0.3)',

    // Transitions
    transitionFast: '0.15s ease',
    transitionBase: '0.3s ease',
    transitionSlow: '0.5s ease',
    transitionSpring: '0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',

    // Z-index scale
    zBase: 0,
    zDropdown: 10,
    zSticky: 20,
    zFixed: 30,
    zModalBackdrop: 40,
    zModal: 50,
    zPopover: 60,
    zTooltip: 70,
} as const;

// ─────────────────────────────────────────────────────────────────────
// SPACING SCALE (8px grid)
// ─────────────────────────────────────────────────────────────────────
export const SPACING = {
    0: '0',
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
    20: '80px',
    24: '96px',
    32: '128px',
} as const;

// ─────────────────────────────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────────────────────────────
export const TYPOGRAPHY = {
    fontHeading: "var(--font-heading)",
    fontBody: "var(--font-inter), 'Inter', sans-serif",
    fontMono: "var(--font-mono), 'JetBrains Mono', monospace",

    // Font sizes (using clamp for fluid typography)
    h1: 'clamp(3.5rem, 10vw, 8rem)',
    h2: 'clamp(2.5rem, 6vw, 5rem)',
    h3: 'clamp(1.75rem, 4vw, 3rem)',
    h4: 'clamp(1.25rem, 2.5vw, 1.75rem)',
    h5: 'clamp(1rem, 2vw, 1.25rem)',
    h6: 'clamp(0.875rem, 1.5vw, 1rem)',

    textXl: '20px',
    textLg: '18px',
    textBase: '16px',
    textSm: '14px',
    textXs: '12px',
    textXxs: '10px',

    // Line heights
    leadingNone: 1,
    leadingTight: 1.15,
    leadingSnug: 1.35,
    leadingNormal: 1.6,
    leadingRelaxed: 1.75,

    // Letter spacing
    trackingTight: '-0.02em',
    trackingNormal: '0',
    trackingWide: '0.1em',
    trackingWider: '0.2em',
    trackingWidest: '0.3em',
} as const;

// ─────────────────────────────────────────────────────────────────────
// BREAKPOINTS
// ─────────────────────────────────────────────────────────────────────
export const BREAKPOINTS = {
    sm: '480px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
} as const;

// ─────────────────────────────────────────────────────────────────────
// CONTAINER SIZES
// ─────────────────────────────────────────────────────────────────────
export const CONTAINERS = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1200px',
    '2xl': '1440px',
    full: '100%',
} as const;

// ─────────────────────────────────────────────────────────────────────
// NAVIGATION STRUCTURE (Enterprise Mega Menu)
// ─────────────────────────────────────────────────────────────────────
export const MEGA_MENU = {
    residential: {
        label: 'RESIDENTIAL',
        href: '/residential',
        description: 'Complete climate solutions for NYC homes',
        sections: [
            {
                title: 'Services',
                links: [
                    { label: 'Air Conditioning', href: '/residential/cooling', description: 'Central AC, Mini-Splits, Window Units' },
                    { label: 'Heating Systems', href: '/residential/heating', description: 'Furnaces, Boilers, Heat Pumps' },
                    { label: 'Indoor Air Quality', href: '/residential/air-quality', description: 'Filtration, Humidifiers, Ventilation' },
                    { label: 'Smart Thermostats', href: '/residential/smart-home', description: 'Nest, Ecobee, Smart Controls' },
                ],
            },
            {
                title: 'Solutions',
                links: [
                    { label: 'New Installation', href: '/residential/installation', description: 'Expert system design & install' },
                    { label: 'System Replacement', href: '/residential/replacement', description: 'Upgrade your aging equipment' },
                    { label: 'Emergency Repairs', href: '/residential/emergency', description: '24/7 same-day service' },
                    { label: 'Seasonal Tune-Ups', href: '/residential/maintenance', description: 'Preventive care & optimization' },
                ],
            },
        ],
        featured: {
            title: 'Maintenance Program',
            description: 'Save 20% on repairs with priority scheduling, annual tune-ups, and exclusive member benefits.',
            badge: 'POPULAR',
            href: '/maintenance-program',
            price: 'From $19/month',
        },
    },
    commercial: {
        label: 'COMMERCIAL',
        href: '/commercial',
        description: 'Enterprise-grade HVAC for businesses',
        sections: [
            {
                title: 'Industries',
                links: [
                    { label: 'Office Buildings', href: '/commercial/office', description: 'Class A to boutique offices' },
                    { label: 'Retail & Hospitality', href: '/commercial/retail', description: 'Stores, restaurants, hotels' },
                    { label: 'Healthcare Facilities', href: '/commercial/healthcare', description: 'HEPA, clean rooms, compliance' },
                    { label: 'Industrial & Warehouse', href: '/commercial/industrial', description: 'Large-scale climate control' },
                ],
            },
            {
                title: 'Systems',
                links: [
                    { label: 'VRF/VRV Systems', href: '/commercial/vrf', description: 'Variable refrigerant flow' },
                    { label: 'Rooftop Units (RTU)', href: '/commercial/rtu', description: 'Packaged rooftop solutions' },
                    { label: 'Chillers & Cooling Towers', href: '/commercial/chillers', description: 'Central plant equipment' },
                    { label: 'BMS Integration', href: '/commercial/bms', description: 'Building automation & controls' },
                ],
            },
        ],
        featured: {
            title: 'Commercial Service Contracts',
            description: 'Reduce downtime by 80% with predictive maintenance, 4-hour response SLA, and dedicated account management.',
            badge: 'ENTERPRISE',
            href: '/commercial/contracts',
            price: 'Custom Pricing',
        },
    },
    company: {
        label: 'COMPANY',
        href: '/company/about',
        description: 'NYC\'s trusted HVAC partner since 2009',
        sections: [
            {
                title: 'About Us',
                links: [
                    { label: 'Our Story', href: '/company/about', description: '15+ years serving NYC' },
                    { label: 'Leadership Team', href: '/company/team', description: 'Meet our experts' },
                    { label: 'Certifications', href: '/company/certifications', description: 'EPA, NATE, manufacturer certified' },
                    { label: 'Service Areas', href: '/company/service-areas', description: 'All five NYC boroughs' },
                ],
            },
            {
                title: 'Work With Us',
                links: [
                    { label: 'Careers', href: '/company/careers', description: 'Join our growing team' },
                    { label: 'Partnerships', href: '/company/partnerships', description: 'Contractor & property manager programs' },
                    { label: 'Safety Commitment', href: '/company/safety', description: 'Our safety-first culture' },
                    { label: 'Community', href: '/company/community', description: 'Giving back to NYC' },
                ],
            },
        ],
        stats: [
            { value: '15+', label: 'Years' },
            { value: '15K+', label: 'Projects' },
            { value: '4.9', label: 'Rating' },
            { value: '24/7', label: 'Support' },
        ],
    },
    resources: {
        label: 'RESOURCES',
        href: '/resources/financing',
        description: 'Guides, financing & support',
        sections: [
            {
                title: 'Customer Resources',
                links: [
                    { label: 'Financing Options', href: '/resources/financing', description: '0% APR available, flexible terms' },
                    { label: 'Rebates & Incentives', href: '/resources/rebates', description: 'NYSERDA, utility rebates' },
                    { label: 'Energy Calculator', href: '/resources/calculator', description: 'Estimate your savings' },
                    { label: 'Maintenance Tips', href: '/resources/tips', description: 'DIY care guides' },
                ],
            },
            {
                title: 'Support',
                links: [
                    { label: 'FAQs', href: '/resources/faq', description: 'Common questions answered' },
                    { label: 'Warranty Info', href: '/resources/warranty', description: 'Coverage & claims' },
                    { label: 'Schedule Service', href: '/contact', description: 'Book an appointment' },
                    { label: 'Emergency Line', href: 'tel:+19293140949', description: '(929) 314-0949' },
                ],
            },
        ],
        cta: {
            title: 'Need Help Choosing?',
            description: 'Our comfort advisors can help you find the perfect solution for your space.',
            buttonText: 'Free Consultation',
            href: '/contact',
        },
    },
} as const;

// Simple nav links (for mobile or fallback)
export const NAV_LINKS = [
    { label: 'RESIDENTIAL', href: '/residential' },
    { label: 'COMMERCIAL', href: '/commercial' },
    { label: 'COMPANY', href: '/company/about' },
    { label: 'RESOURCES', href: '/resources/financing' },
] as const;

// ─────────────────────────────────────────────────────────────────────
// CONTACT INFO
// ─────────────────────────────────────────────────────────────────────
export const CONTACT = {
    phone: '(929) 314-0949',
    phoneRaw: '+19293140949',
    email: 'info@dbnhvac.com',
    license: 'CAC1818567',
    address: 'New York City, NY',
} as const;

// ─────────────────────────────────────────────────────────────────────
// SOCIAL PROOF DATA
// ─────────────────────────────────────────────────────────────────────
export const RATINGS = {
    aggregate: 4.9,
    google: { rating: 4.9, count: 1012 },
    yelp: { rating: 4.8, count: 427 },
    facebook: { rating: 4.9, count: 1290 },
} as const;

// ─────────────────────────────────────────────────────────────────────
// BRAND PARTNERS (Authorized Dealers)
// ─────────────────────────────────────────────────────────────────────
export const BRAND_PARTNERS = [
    'CARRIER',
    'TRANE',
    'DAIKIN',
    'MITSUBISHI',
    'LENNOX',
    'RHEEM',
    'GOODMAN',
    'YORK',
] as const;

// ─────────────────────────────────────────────────────────────────────
// FAQ DATA
// ─────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
    {
        q: 'How much does a new HVAC system cost in NYC?',
        a: 'Costs vary based on system type and building requirements. Residential systems typically range from $5,000-$15,000, while commercial systems start at $10,000+. We provide free, detailed estimates for all installations.'
    },
    {
        q: 'How long does a typical installation take?',
        a: 'Most residential systems are installed within 1-2 days. Commercial projects vary based on complexity, ranging from 3-5 days for standard installations to several weeks for large-scale VRF systems.'
    },
    {
        q: 'Do you offer 24/7 emergency repair services?',
        a: 'Yes, we provide 24/7 emergency response across all five NYC boroughs, including weekends and holidays. Our average response time is under 2 hours for critical systems.'
    },
    {
        q: 'What brands of HVAC equipment do you recommend?',
        a: 'We are authorized dealers for Carrier, Trane, Daikin, Mitsubishi, Lennox, Rheem, Goodman, and York. We recommend systems based on your specific needs, budget, and building requirements.'
    },
    {
        q: 'Is regular maintenance necessary for small systems?',
        a: 'Absolutely. Regular maintenance prevents major failures, extends system life by 5-10 years, and keeps energy costs up to 25% lower. We offer maintenance plans starting at $99/year.'
    },
    {
        q: 'Do you offer financing options?',
        a: 'Yes, we partner with GreenSky, Synchrony, and Wells Fargo to offer flexible financing. Options include 0% APR for 12 months, low monthly payments starting at $99/mo, and no prepayment penalties.'
    },
] as const;

// ─────────────────────────────────────────────────────────────────────
// HERO SLIDES DATA
// Using high-quality HVAC-relevant images
// ─────────────────────────────────────────────────────────────────────
export const HERO_SLIDES = [
    {
        tagline: 'LIVE DISPATCH • NYC METRO',
        headline: ['EXPERT HVAC', 'SERVICES FOR', 'NEW YORK CITY'],
        description: 'Same-Day Repairs • 24/7 Emergency Service • Licensed & Insured\nEnterprise-grade solutions for residential & commercial properties.',
        // Professional HVAC technician at work
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80&auto=format',
        accent: '#7D8597'
    },
    {
        tagline: '24/7 EMERGENCY RESPONSE',
        headline: ['RAPID REPAIR', 'WHEN YOU NEED', 'IT MOST'],
        description: 'Fast-response technical teams across all five boroughs.\nWe keep NYC comfortable, from high-rises to residential homes.',
        // HVAC equipment/air conditioning unit
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1920&q=80&auto=format',
        accent: '#887D72'
    },
    {
        tagline: 'ENERGY EFFICIENCY',
        headline: ['SMART CLIMATE', 'COMFORT FOR', 'YOUR SPACE'],
        description: 'Next-generation HVAC systems designed for maximum efficiency.\nLower energy costs and superior comfort for your property.',
        // Modern building / interior comfort
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format',
        accent: '#7D8597'
    }
] as const;

// ─────────────────────────────────────────────────────────────────────
// SERVICES DATA
// ─────────────────────────────────────────────────────────────────────
export const SERVICES = [
    {
        id: 'residential',
        title: 'Residential HVAC',
        description: 'Complete climate solutions for NYC homes, apartments, and condos.',
        features: ['Central AC & Heating', 'Mini-Split Systems', 'Air Quality Solutions', 'Smart Thermostats'],
        icon: 'Home',
        href: '/residential',
    },
    {
        id: 'commercial',
        title: 'Commercial HVAC',
        description: 'Enterprise-grade systems for offices, retail, and industrial spaces.',
        features: ['VRF Systems', 'Rooftop Units', 'BMS Integration', 'Preventive Maintenance'],
        icon: 'Building2',
        href: '/commercial',
    },
    {
        id: 'emergency',
        title: '24/7 Emergency',
        description: 'Round-the-clock emergency repairs across all five boroughs.',
        features: ['2-Hour Response', 'All Brands Serviced', 'No Overtime Fees', 'Parts in Stock'],
        icon: 'Clock',
        href: '/emergency',
    },
    {
        id: 'maintenance',
        title: 'Maintenance Plans',
        description: 'Preventive care to extend system life and prevent costly failures.',
        features: ['Annual Tune-Ups', 'Priority Service', 'Parts Discounts', 'Transferable Plans'],
        icon: 'Wrench',
        href: '/maintenance',
    },
    {
        id: 'installation',
        title: 'New Installations',
        description: 'Expert installation of high-efficiency systems with warranties.',
        features: ['Load Calculations', 'Permit Handling', '10-Year Warranty', 'Financing Available'],
        icon: 'Settings',
        href: '/installation',
    },
    {
        id: 'air-quality',
        title: 'Air Quality',
        description: 'Indoor air quality solutions for healthier living and working spaces.',
        features: ['HEPA Filtration', 'UV Purification', 'Humidity Control', 'Ventilation'],
        icon: 'Wind',
        href: '/air-quality',
    },
] as const;

// ─────────────────────────────────────────────────────────────────────
// WHY CHOOSE US DATA
// ─────────────────────────────────────────────────────────────────────
export const WHY_CHOOSE_US = [
    {
        title: '15+ Years Experience',
        description: 'Serving NYC since 2009 with over 15,000 successful projects completed.',
        icon: 'Award',
        accent: BRAND.accent,
    },
    {
        title: 'Licensed & Insured',
        description: 'Fully licensed (CAC1818567), bonded, and insured for your protection.',
        icon: 'ShieldCheck',
        accent: BRAND.primary,
    },
    {
        title: '24/7 Availability',
        description: 'Emergency service any time, day or night, including holidays.',
        icon: 'Clock',
        accent: BRAND.accent,
    },
    {
        title: 'Certified Technicians',
        description: 'EPA, NATE, and manufacturer-certified technicians on every job.',
        icon: 'BadgeCheck',
        accent: BRAND.primary,
    },
    {
        title: 'Transparent Pricing',
        description: 'Upfront quotes with no hidden fees. Price match guarantee.',
        icon: 'DollarSign',
        accent: BRAND.accent,
    },
    {
        title: '100% Satisfaction',
        description: 'Guaranteed satisfaction or we make it right. 4.9★ average rating.',
        icon: 'Star',
        accent: BRAND.primary,
    },
] as const;

// ─────────────────────────────────────────────────────────────────────
// PROCESS STEPS
// ─────────────────────────────────────────────────────────────────────
export const PROCESS_STEPS = [
    {
        step: 1,
        title: 'Request Estimate',
        description: 'Call or fill out our form for a free, no-obligation consultation.',
        icon: 'Phone',
    },
    {
        step: 2,
        title: 'On-Site Assessment',
        description: 'Our certified technician evaluates your space and requirements.',
        icon: 'ClipboardCheck',
    },
    {
        step: 3,
        title: 'Custom Proposal',
        description: 'Receive a detailed proposal with options, pricing, and timeline.',
        icon: 'FileText',
    },
    {
        step: 4,
        title: 'Expert Installation',
        description: 'Professional installation with warranty and ongoing support.',
        icon: 'CheckCircle',
    },
] as const;

// ─────────────────────────────────────────────────────────────────────
// REVIEWS DATA
// ─────────────────────────────────────────────────────────────────────
export const REVIEWS = [
    {
        name: 'Michael R.',
        location: 'Upper East Side, Manhattan',
        rating: 5,
        text: 'DBN installed a new Mitsubishi mini-split system in our brownstone. Professional team, clean work, and the system runs perfectly. Highly recommend!',
        project: '$8,500 Mini-Split Installation',
        source: 'Google',
        verified: true,
    },
    {
        name: 'Sarah L.',
        location: 'Brooklyn Heights',
        rating: 5,
        text: 'Emergency repair at 2 AM and they had someone here within an hour. Fixed our AC before the summer heat wave. Absolute lifesavers!',
        project: 'Emergency AC Repair',
        source: 'Yelp',
        verified: true,
    },
    {
        name: 'David K.',
        location: 'Astoria, Queens',
        rating: 5,
        text: 'Best HVAC company in NYC. They handled our commercial office installation flawlessly. Great communication throughout the project.',
        project: '$12,000 Commercial VRF System',
        source: 'Google',
        verified: true,
    },
    {
        name: 'Jennifer M.',
        location: 'Tribeca, Manhattan',
        rating: 5,
        text: 'Fantastic service from start to finish. The team was knowledgeable, punctual, and left our space spotless. Our new system is incredibly quiet.',
        project: 'Central AC Replacement',
        source: 'Facebook',
        verified: true,
    },
    {
        name: 'Robert T.',
        location: 'Park Slope, Brooklyn',
        rating: 5,
        text: 'Third time using DBN and they never disappoint. Fair pricing, expert technicians, and they always explain everything clearly.',
        project: 'Annual Maintenance',
        source: 'Google',
        verified: true,
    },
] as const;
