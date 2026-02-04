"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const portfolioItems = [
    {
        title: "Central Park West Luxury Condo",
        category: "Residential",
        location: "Upper West Side, Manhattan",
        description: "Complete HVAC system design and installation for a luxury 4,500 sq ft penthouse. Multi-zone VRF system with smart controls and air purification.",
        tags: ["VRF System", "Smart Home", "Air Purification"],
    },
    {
        title: "SoHo Art Gallery",
        category: "Commercial",
        location: "SoHo, Manhattan",
        description: "Climate-controlled environment for priceless artwork. Precision temperature and humidity control with redundant systems.",
        tags: ["Precision Climate", "Humidity Control", "Redundancy"],
    },
    {
        title: "Brooklyn Brewery",
        category: "Industrial",
        location: "Williamsburg, Brooklyn",
        description: "Custom cooling system for craft brewery production. Temperature-controlled fermentation areas and cold storage.",
        tags: ["Process Cooling", "Cold Storage", "Custom Design"],
    },
    {
        title: "Queens Medical Office",
        category: "Healthcare",
        location: "Flushing, Queens",
        description: "HVAC system for multi-specialty medical practice. HEPA filtration, negative pressure rooms, and exam room zoning.",
        tags: ["HEPA Filtration", "Medical Grade", "Zoned Control"],
    },
    {
        title: "Bronx Charter School",
        category: "Educational",
        location: "South Bronx",
        description: "Energy-efficient HVAC upgrade for K-8 school. New high-efficiency rooftop units with improved air quality systems.",
        tags: ["Energy Efficient", "Indoor Air Quality", "RTU"],
    },
    {
        title: "Staten Island Restaurant",
        category: "Hospitality",
        location: "St. George, Staten Island",
        description: "Full kitchen ventilation and dining room HVAC. Make-up air system, hood ventilation, and comfort cooling.",
        tags: ["Kitchen Ventilation", "Make-up Air", "Hood System"],
    },
    {
        title: "Financial District Law Firm",
        category: "Commercial",
        location: "Lower Manhattan",
        description: "Server room cooling and office HVAC for 50,000 sq ft law office. 24/7 critical cooling with BMS integration.",
        tags: ["Server Room", "BMS", "24/7 Operation"],
    },
    {
        title: "Greenwich Village Townhouse",
        category: "Residential",
        location: "Greenwich Village, Manhattan",
        description: "Historic brownstone HVAC renovation. Ductless mini-splits and high-velocity system to preserve architectural details.",
        tags: ["Historic Building", "Mini-Split", "High-Velocity"],
    },
];

const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "5", label: "NYC Boroughs" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "14+", label: "Years Experience" },
];

const categories = ["All", "Residential", "Commercial", "Industrial", "Healthcare", "Educational", "Hospitality"];

export default function PortfolioPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-[#887D72] rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionBadge centered>Our Work</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                PROJECT<br />
                                <span className="text-[#887D72]">PORTFOLIO</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto">
                                Explore our diverse portfolio of HVAC projects across New York City.
                                From luxury residences to commercial facilities.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Stats Bar */}
                <section className="bg-[#2A2A2A] border-y border-neutral-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="font-bebas-neue text-3xl md:text-4xl text-[#887D72]">{stat.value}</div>
                                    <div className="text-neutral-400 text-sm">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Filter */}
                <section className="py-8 border-b border-neutral-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap gap-3 justify-center">
                            {categories.map((category, index) => (
                                <button
                                    key={category}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        index === 0
                                            ? "bg-[#887D72] text-white"
                                            : "bg-[#2A2A2A] text-neutral-400 hover:bg-[#3A3A3A] hover:text-white border border-neutral-700"
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Portfolio Grid */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            {portfolioItems.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl overflow-hidden border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300"
                                >
                                    {/* Image Placeholder */}
                                    <div className="h-56 bg-gradient-to-br from-[#3A3A3A] to-[#2A2A2A] relative">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <svg className="w-16 h-16 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 bg-[#887D72] text-white text-xs font-medium rounded-full">
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-neutral-500 text-sm mb-2">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {item.location}
                                        </div>
                                        <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                                            {item.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-1 bg-[#1C1C1C] text-neutral-400 text-xs rounded border border-neutral-700"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionHeading centered className="mb-6">
                                LET&apos;S ADD YOUR PROJECT<br />
                                <GradientText>TO OUR PORTFOLIO</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Ready to start your HVAC project? Contact us for a free consultation
                                and estimate.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Start Your Project
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-10 py-5 border border-neutral-600 text-white font-semibold text-lg rounded-lg hover:bg-neutral-800 transition-colors"
                                >
                                    (929) 314-0949
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
