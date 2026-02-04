// ═══════════════════════════════════════════════════════════════════
// HOME PAGE DATA
// Centralized data for the home page components
// ═══════════════════════════════════════════════════════════════════

import {
    Home,
    Building2,
    Wrench,
    Zap,
    Snowflake,
    Flame,
    Wind,
    ThermometerSun,
    Thermometer,
    Fan,
    Settings,
    Gauge,
    Hospital,
    Factory,
    Store,
    Hotel,
    RefreshCw,
    type LucideIcon,
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════
// HERO CAROUSEL DATA
// ═══════════════════════════════════════════════════════════════════

export interface HeroSlide {
    id: string;
    title: string;
    subtitle: string;
    headlineWhite: string;
    headlineAccent: string;
    description: string;
    icon: LucideIcon;
    image: string;
    video?: string;
    features: string[];
    stats: { value: string; label: string };
    href: string;
    color: string;
}

export const heroCarouselData: HeroSlide[] = [
    {
        id: 'residential',
        title: 'Residential',
        subtitle: 'Home Comfort Solutions',
        headlineWhite: 'Perfect Climate for',
        headlineAccent: 'Your Home',
        description: 'Complete HVAC solutions for your home. From central AC and heating systems to smart thermostats and indoor air quality improvements.',
        icon: Home,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
        video: 'https://www.youtube.com/embed/pFrSo2PMzfY?autoplay=1&mute=1&loop=1&playlist=pFrSo2PMzfY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=9',
        features: ['Central AC & Heating', 'Mini-Split Systems', 'Smart Thermostats', 'Air Quality'],
        stats: { value: '5,000+', label: 'Homes Served' },
        href: '/residential',
        color: '#887D72',
    },
    {
        id: 'commercial',
        title: 'Commercial',
        subtitle: 'Business Climate Control',
        headlineWhite: 'Climate Solutions for',
        headlineAccent: 'Business',
        description: 'Professional HVAC services for offices, retail, restaurants, and commercial buildings. Scalable solutions for any business size.',
        icon: Building2,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
        video: 'https://www.youtube-nocookie.com/embed/znoarBaIKqA?autoplay=1&mute=1&loop=1&playlist=znoarBaIKqA&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&disablekb=1&fs=0&iv_load_policy=3&start=9',
        features: ['Office Buildings', 'Retail & Hospitality', 'VRF/VRV Systems', 'BMS Integration'],
        stats: { value: '500+', label: 'Businesses' },
        href: '/commercial',
        color: '#7D8597',
    },
    {
        id: 'maintenance',
        title: 'Maintenance',
        subtitle: 'Preventive Care Programs',
        headlineWhite: 'Keep Your',
        headlineAccent: 'Systems Running',
        description: 'Keep your systems running at peak efficiency with our maintenance plans. Regular tune-ups, priority service, and exclusive member discounts.',
        icon: Wrench,
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
        features: ['Annual Tune-Ups', 'Priority Service', '24/7 Support', '20% Savings'],
        stats: { value: '2,000+', label: 'Active Plans' },
        href: '/contact',
        color: '#c5a059',
    },
    {
        id: 'emergency',
        title: 'Emergency',
        subtitle: '24/7 Rapid Response',
        headlineWhite: "We're Here When",
        headlineAccent: 'You Need Us',
        description: "HVAC emergencies don't wait, and neither do we. Our technicians are available around the clock for urgent repairs and system failures.",
        icon: Zap,
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80',
        features: ['Same-Day Service', '2-Hour Response', 'All Boroughs', 'Licensed Techs'],
        stats: { value: '<2hr', label: 'Avg Response' },
        href: '/contact',
        color: '#c5a059',
    },
];

// ═══════════════════════════════════════════════════════════════════
// SERVICES DATA
// ═══════════════════════════════════════════════════════════════════

export interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
    color: string;
    features: string[];
}

export const residentialServicesData: ServiceItem[] = [
    {
        id: 'cooling',
        title: 'Cooling Systems',
        description: 'Central AC, ductless mini-splits, and heat pumps for year-round comfort.',
        icon: Snowflake,
        href: '/residential/cooling',
        color: '#60A5FA',
        features: ['Central Air Conditioning', 'Ductless Mini-Splits', 'Heat Pumps'],
    },
    {
        id: 'heating',
        title: 'Heating Systems',
        description: 'Furnaces, boilers, and radiant heating for NYC winters.',
        icon: Flame,
        href: '/residential/heating',
        color: '#F97316',
        features: ['Gas Furnaces', 'Boilers', 'Radiant Floor Heating'],
    },
    {
        id: 'air-quality',
        title: 'Indoor Air Quality',
        description: 'Purifiers, humidifiers, and ventilation for healthier homes.',
        icon: Wind,
        href: '/residential',
        color: '#34D399',
        features: ['Air Purifiers', 'Humidifiers', 'UV Systems'],
    },
    {
        id: 'smart-home',
        title: 'Smart Thermostats',
        description: 'WiFi thermostats and smart home HVAC integration.',
        icon: ThermometerSun,
        href: '/residential',
        color: '#A78BFA',
        features: ['Nest', 'Ecobee', 'Honeywell'],
    },
    {
        id: 'maintenance',
        title: 'Maintenance Plans',
        description: 'Preventive care to extend equipment life and prevent breakdowns.',
        icon: Wrench,
        href: '/contact',
        color: '#887D72',
        features: ['Annual Tune-Ups', 'Priority Service', '20% Discount'],
    },
    {
        id: 'emergency',
        title: '24/7 Emergency',
        description: 'Round-the-clock emergency repairs when you need us most.',
        icon: Zap,
        href: '/contact',
        color: '#c5a059',
        features: ['Same-Day Service', '2-Hour Response', 'All Boroughs'],
    },
];

export const commercialServicesData: ServiceItem[] = [
    {
        id: 'rooftop',
        title: 'Rooftop Units',
        description: 'Commercial RTU installation, repair, and replacement.',
        icon: Gauge,
        href: '/commercial/rtu',
        color: '#60A5FA',
        features: ['Installation', 'Repair', 'Replacement'],
    },
    {
        id: 'vrf',
        title: 'VRF/VRV Systems',
        description: 'Variable refrigerant flow systems for multi-zone control.',
        icon: Thermometer,
        href: '/commercial',
        color: '#34D399',
        features: ['Multi-Zone', 'Energy Efficient', 'Quiet Operation'],
    },
    {
        id: 'chillers',
        title: 'Chillers & Cooling',
        description: 'Large-scale cooling solutions for commercial buildings.',
        icon: Fan,
        href: '/commercial',
        color: '#A78BFA',
        features: ['Chillers', 'Cooling Towers', 'Data Centers'],
    },
    {
        id: 'controls',
        title: 'Building Controls',
        description: 'BMS integration and smart building automation.',
        icon: Settings,
        href: '/commercial',
        color: '#F97316',
        features: ['BMS', 'Automation', 'Energy Management'],
    },
    {
        id: 'healthcare',
        title: 'Healthcare HVAC',
        description: 'Critical environment systems for medical facilities.',
        icon: Hospital,
        href: '/institutional',
        color: '#EC4899',
        features: ['Clean Rooms', 'Operating Rooms', 'Labs'],
    },
    {
        id: 'industrial',
        title: 'Industrial HVAC',
        description: 'Process cooling and manufacturing climate control.',
        icon: Factory,
        href: '/commercial',
        color: '#887D72',
        features: ['Process Cooling', 'Ventilation', 'Exhaust'],
    },
    {
        id: 'retail',
        title: 'Retail & Hospitality',
        description: 'Customer comfort solutions for retail and hotels.',
        icon: Store,
        href: '/commercial',
        color: '#c5a059',
        features: ['Restaurants', 'Hotels', 'Shopping Centers'],
    },
    {
        id: 'preventive',
        title: 'Preventive Maintenance',
        description: 'Commercial maintenance contracts and service agreements.',
        icon: RefreshCw,
        href: '/contact',
        color: '#7D8597',
        features: ['Service Contracts', 'Scheduled Maintenance', 'Priority Response'],
    },
];

// ═══════════════════════════════════════════════════════════════════
// FAQ DATA
// ═══════════════════════════════════════════════════════════════════

export interface FaqItem {
    question: string;
    answer: string;
}

export const faqData: FaqItem[] = [
    {
        question: "How often should I service my HVAC system?",
        answer: "We recommend servicing your HVAC system at least twice a year – once before the cooling season and once before the heating season. Regular maintenance helps prevent breakdowns, extends equipment life, and maintains efficiency.",
    },
    {
        question: "What size HVAC system do I need?",
        answer: "The right size depends on your home's square footage, insulation, windows, and local climate. An undersized system won't adequately heat or cool, while an oversized one will cycle too frequently. We perform a Manual J load calculation to determine the perfect size for your space.",
    },
    {
        question: "How long does HVAC installation take?",
        answer: "A typical residential HVAC installation takes 1-3 days depending on the complexity of the system and any ductwork modifications needed. We'll provide a specific timeline during your consultation.",
    },
    {
        question: "Do you offer financing?",
        answer: "Yes! We offer flexible financing options including 0% APR for qualified customers. We also help you identify available rebates and tax credits to maximize your savings.",
    },
    {
        question: "What areas do you service?",
        answer: "We provide HVAC services throughout all five boroughs of New York City: Manhattan, Brooklyn, Queens, the Bronx, and Staten Island.",
    },
];

// ═══════════════════════════════════════════════════════════════════
// SERVICE AREAS DATA
// ═══════════════════════════════════════════════════════════════════

export interface ServiceArea {
    name: string;
    neighborhoods: string[];
}

export const serviceAreasData: ServiceArea[] = [
    {
        name: "Manhattan",
        neighborhoods: ["Upper East Side", "Upper West Side", "Midtown", "Downtown", "Harlem", "Chelsea", "SoHo", "Tribeca"],
    },
    {
        name: "Brooklyn",
        neighborhoods: ["Williamsburg", "DUMBO", "Park Slope", "Brooklyn Heights", "Bushwick", "Greenpoint", "Bed-Stuy", "Crown Heights"],
    },
    {
        name: "Queens",
        neighborhoods: ["Astoria", "Long Island City", "Flushing", "Forest Hills", "Jamaica", "Bayside", "Jackson Heights", "Elmhurst"],
    },
    {
        name: "Bronx",
        neighborhoods: ["Riverdale", "Fordham", "Pelham Bay", "Throggs Neck", "Morris Park", "Kingsbridge", "Woodlawn", "Wakefield"],
    },
    {
        name: "Staten Island",
        neighborhoods: ["St. George", "Tottenville", "Great Kills", "New Dorp", "Stapleton", "Port Richmond", "Eltingville", "Annadale"],
    },
];

// ═══════════════════════════════════════════════════════════════════
// REBATES DATA
// ═══════════════════════════════════════════════════════════════════

export interface Rebate {
    title: string;
    amount: string;
    description: string;
    deadline?: string;
}

export const rebatesData: Rebate[] = [
    {
        title: "Federal Tax Credit",
        amount: "Up to $2,000",
        description: "Inflation Reduction Act credit for qualifying heat pumps and HVAC systems.",
        deadline: "Dec 31, 2032",
    },
    {
        title: "Con Edison Rebate",
        amount: "Up to $1,000",
        description: "Utility rebates for high-efficiency cooling equipment installation.",
    },
    {
        title: "NYS Clean Heat",
        amount: "Up to $14,000",
        description: "Incentives for switching from oil/gas to electric heat pumps.",
    },
];

// ═══════════════════════════════════════════════════════════════════
// BLOG DATA
// ═══════════════════════════════════════════════════════════════════

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    image: string;
    href: string;
}

export const blogPostsData: BlogPost[] = [
    {
        id: '1',
        title: "5 Signs Your AC Needs Professional Attention",
        excerpt: "Don't wait for a complete breakdown. Learn the early warning signs that your air conditioning system needs service.",
        category: "Maintenance Tips",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
        href: "/resources",
    },
    {
        id: '2',
        title: "Heat Pump vs. Traditional HVAC: What NYC Homeowners Need to Know",
        excerpt: "Understanding the benefits and considerations of heat pump systems in New York's climate.",
        category: "Buying Guide",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
        href: "/resources",
    },
    {
        id: '3',
        title: "Maximizing Your HVAC Tax Credits in 2024",
        excerpt: "A comprehensive guide to federal and state incentives for energy-efficient home improvements.",
        category: "Savings",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80",
        href: "/resources/financing",
    },
];
