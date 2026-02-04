"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const featuredProjects = [
    {
        title: "Manhattan Office Tower",
        category: "Office Building",
        location: "Midtown Manhattan",
        scope: "Complete HVAC system replacement for 42-story commercial tower. Installation of new chillers, cooling towers, and building automation system.",
        specs: ["500,000 sq ft", "3 x 500-ton chillers", "VRF system", "BMS integration"],
        highlight: "30% energy reduction",
    },
    {
        title: "Brooklyn Medical Center",
        category: "Healthcare",
        location: "Downtown Brooklyn",
        scope: "Critical environment HVAC for surgical suites and patient rooms. Precision temperature and humidity control with 100% redundancy.",
        specs: ["Operating rooms", "HEPA filtration", "24/7 monitoring", "Generator backup"],
        highlight: "Zero downtime",
    },
    {
        title: "Queens Shopping Plaza",
        category: "Retail",
        location: "Flushing, Queens",
        scope: "Multi-tenant retail HVAC with individual metering. 15 rooftop units serving 200,000 sq ft of retail space.",
        specs: ["15 RTUs", "Individual zones", "Economizers", "Sub-metering"],
        highlight: "Completed on schedule",
    },
    {
        title: "Bronx Distribution Center",
        category: "Industrial",
        location: "Hunts Point, Bronx",
        scope: "Temperature-controlled warehouse for food distribution. High-volume air handling with precise humidity control.",
        specs: ["100,000 sq ft", "Cold storage", "Loading dock heating", "Air curtains"],
        highlight: "FDA compliant",
    },
    {
        title: "Staten Island Hotel",
        category: "Hospitality",
        location: "St. George, Staten Island",
        scope: "Guest room VRF system with individual climate control. Central plant for common areas and conference facilities.",
        specs: ["150 guest rooms", "VRF system", "Pool dehumidification", "Kitchen ventilation"],
        highlight: "Guest comfort scores up 25%",
    },
    {
        title: "Financial District Data Center",
        category: "Data Center",
        location: "Lower Manhattan",
        scope: "Mission-critical cooling for Tier III data center. Precision cooling with N+1 redundancy and 99.999% uptime requirement.",
        specs: ["CRAC units", "Hot/cold aisle", "Leak detection", "24/7 monitoring"],
        highlight: "100% uptime achieved",
    },
];

const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "50M+", label: "Sq. Ft. Served" },
    { value: "98%", label: "On-Time Delivery" },
    { value: "100%", label: "Client Satisfaction" },
];

const categories = [
    "All Projects",
    "Office Buildings",
    "Healthcare",
    "Retail",
    "Industrial",
    "Hospitality",
    "Data Centers",
];

export default function ProjectsPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-[#887D72] rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Link
                                href="/commercial"
                                className="inline-flex items-center text-neutral-400 hover:text-white transition-colors mb-6"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to Commercial Services
                            </Link>
                            <SectionBadge>Our Work</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                COMMERCIAL<br />
                                <span className="text-[#887D72]">PROJECTS</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto">
                                Explore our portfolio of commercial HVAC projects across New York City.
                                From office towers to data centers, we deliver excellence.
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

                {/* Filter Categories */}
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

                {/* Projects Grid */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredProjects.map((project, index) => (
                                <motion.div
                                    key={project.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl overflow-hidden border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300 group"
                                >
                                    {/* Project Image Placeholder */}
                                    <div className="h-48 bg-gradient-to-br from-[#3A3A3A] to-[#2A2A2A] relative">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <svg className="w-16 h-16 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        </div>
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 bg-[#887D72] text-white text-xs font-medium rounded-full">
                                                {project.category}
                                            </span>
                                        </div>
                                        <div className="absolute bottom-4 right-4">
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded-full border border-green-500/30">
                                                {project.highlight}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-neutral-500 text-sm mb-2">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {project.location}
                                        </div>
                                        <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                            {project.title}
                                        </h3>
                                        <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                                            {project.scope}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.specs.map((spec) => (
                                                <span
                                                    key={spec}
                                                    className="px-2 py-1 bg-[#1C1C1C] text-neutral-400 text-xs rounded border border-neutral-700"
                                                >
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonial Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <svg className="w-12 h-12 text-[#887D72] mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                            <blockquote className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-8">
                                &quot;DBN HVAC delivered our office tower project on time and under budget.
                                Their team&apos;s expertise in large-scale commercial systems is unmatched.&quot;
                            </blockquote>
                            <div>
                                <div className="text-white font-semibold">Michael Chen</div>
                                <div className="text-neutral-500">Facilities Director, Manhattan Office Tower</div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionHeading>
                                LET&apos;S BUILD YOUR<br />
                                <GradientText>NEXT PROJECT</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Whether you&apos;re planning new construction or a system upgrade,
                                our commercial team is ready to deliver results.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Discuss Your Project
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-10 py-5 border border-neutral-600 text-white font-semibold text-lg rounded-lg hover:bg-neutral-800 transition-colors"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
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
