"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const rtuServices = [
    {
        title: "RTU Installation",
        description: "Professional installation of packaged rooftop units for commercial buildings. We handle everything from equipment selection and crane lifts to ductwork connections and commissioning.",
        features: ["Load calculations & sizing", "Crane coordination", "Ductwork integration", "Full commissioning"],
    },
    {
        title: "RTU Replacement",
        description: "Seamless replacement of aging or failed rooftop units with minimal business disruption. We can often complete replacements in a single day to keep your operations running.",
        features: ["Same-day options available", "Energy efficiency upgrades", "Curb adapter fitting", "Code compliance"],
    },
    {
        title: "RTU Repair & Service",
        description: "Fast, reliable repairs for all rooftop unit makes and models. Our technicians carry common parts and can diagnose and fix most issues on the first visit.",
        features: ["24/7 emergency service", "All brands serviced", "Compressor & motor repair", "Refrigerant recharge"],
    },
    {
        title: "RTU Maintenance Plans",
        description: "Preventive maintenance programs that extend equipment life and maintain efficiency. Regular service prevents costly breakdowns and keeps energy bills in check.",
        features: ["Seasonal tune-ups", "Filter replacement", "Coil cleaning", "Performance reports"],
    },
];

const rtuBrands = [
    "Carrier", "Trane", "Lennox", "York", "Daikin", "Rheem", "Goodman", "Ruud"
];

const stats = [
    { value: "200+", label: "RTU Installations" },
    { value: "500+", label: "Units Serviced" },
    { value: "< 4 Hrs", label: "Emergency Response" },
    { value: "10 Yr", label: "Warranty Available" },
];

const applications = [
    { name: "Retail Stores", desc: "Single-zone cooling for storefronts and retail spaces" },
    { name: "Restaurants", desc: "Make-up air units with kitchen hood integration" },
    { name: "Office Buildings", desc: "Multi-zone systems for open floor plans" },
    { name: "Warehouses", desc: "High-capacity units for large industrial spaces" },
    { name: "Medical Offices", desc: "Precise temperature and humidity control" },
    { name: "Schools & Churches", desc: "Economizer-equipped units for variable occupancy" },
];

export default function RTUPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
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
                            <SectionBadge>Commercial Rooftop Units</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                ROOFTOP UNIT<br />
                                <span className="text-[#887D72]">SPECIALISTS</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Expert installation, repair, and maintenance of packaged rooftop HVAC units
                                for NYC commercial buildings.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Request RTU Quote
                                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-8 py-4 border border-neutral-600 text-white font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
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

                {/* What is RTU Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading className="mb-6">
                                    WHAT IS A<br />
                                    <GradientText>ROOFTOP UNIT?</GradientText>
                                </SectionHeading>
                                <div className="space-y-4 text-neutral-400 leading-relaxed">
                                    <p>
                                        A Rooftop Unit (RTU) is a self-contained HVAC system that sits on the roof
                                        of commercial buildings. These packaged units combine heating, cooling, and
                                        ventilation in a single cabinet, making them ideal for commercial applications.
                                    </p>
                                    <p>
                                        RTUs are the workhorses of commercial HVAC, providing reliable climate control
                                        for retail stores, restaurants, offices, and warehouses across New York City.
                                    </p>
                                </div>
                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    <div className="bg-[#2A2A2A] rounded-xl p-4 border border-neutral-700">
                                        <div className="font-bebas-neue text-xl text-[#887D72] mb-1">Capacity Range</div>
                                        <div className="text-white">2 - 150+ Tons</div>
                                    </div>
                                    <div className="bg-[#2A2A2A] rounded-xl p-4 border border-neutral-700">
                                        <div className="font-bebas-neue text-xl text-[#887D72] mb-1">Efficiency</div>
                                        <div className="text-white">Up to 20+ SEER</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700"
                            >
                                <h3 className="font-bebas-neue text-2xl text-white mb-6">RTU ADVANTAGES</h3>
                                <div className="space-y-4">
                                    {[
                                        { title: "Space Saving", desc: "Installed on the roof, freeing up valuable interior space" },
                                        { title: "Easy Service Access", desc: "Technicians work on the roof without disrupting business" },
                                        { title: "All-in-One Solution", desc: "Heating, cooling, and ventilation in a single unit" },
                                        { title: "Cost Effective", desc: "Lower installation and maintenance costs than split systems" },
                                        { title: "Scalable", desc: "Add or replace units as your needs change" },
                                    ].map((item, index) => (
                                        <div key={item.title} className="flex gap-4">
                                            <div className="w-8 h-8 bg-[#887D72] rounded-lg flex items-center justify-center flex-shrink-0">
                                                <span className="text-white font-bold text-sm">{index + 1}</span>
                                            </div>
                                            <div>
                                                <h4 className="text-white font-semibold">{item.title}</h4>
                                                <p className="text-neutral-400 text-sm">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading className="mb-4">
                                RTU <GradientText>SERVICES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Complete rooftop unit solutions from installation to ongoing maintenance.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {rtuServices.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#1C1C1C] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300"
                                >
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-neutral-300">
                                                <svg className="w-5 h-5 text-[#887D72] mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Applications Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading className="mb-4">
                                RTU <GradientText>APPLICATIONS</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Rooftop units serve a wide range of commercial facilities.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {applications.map((app, index) => (
                                <motion.div
                                    key={app.name}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-[#2A2A2A] rounded-xl p-6 border border-neutral-700"
                                >
                                    <h3 className="text-white font-semibold mb-2">{app.name}</h3>
                                    <p className="text-neutral-400 text-sm">{app.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Brands Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading className="mb-4">
                                RTU BRANDS <GradientText>WE SERVICE</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {rtuBrands.map((brand) => (
                                <div
                                    key={brand}
                                    className="bg-[#1C1C1C] rounded-lg py-6 px-4 text-center text-white font-medium border border-neutral-700"
                                >
                                    {brand}
                                </div>
                            ))}
                        </div>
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
                            <SectionHeading className="mb-6">
                                NEED RTU<br />
                                <GradientText>SERVICE?</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Whether you need a new rooftop unit installed, an emergency repair, or
                                a maintenance contract, our commercial team is ready to help.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get RTU Quote
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-red-600 text-white font-semibold text-lg rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    24/7 Emergency: (929) 314-0949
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
