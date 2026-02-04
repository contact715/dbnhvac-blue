"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const heatingServices = [
    {
        title: "Furnace Installation & Repair",
        description: "High-efficiency gas and electric furnaces for reliable whole-home heating. Our expert technicians ensure proper sizing and installation for maximum comfort and efficiency, with AFUE ratings up to 98%.",
        features: ["High-efficiency models (up to 98% AFUE)", "Variable-speed blowers", "Smart thermostat integration", "Quiet operation"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
        ),
    },
    {
        title: "Boiler Systems",
        description: "Efficient hydronic heating for NYC homes and buildings. Boilers provide consistent, comfortable heat through radiators or radiant floor systems, ideal for older buildings and new construction alike.",
        features: ["Steam & hot water systems", "Radiant floor heating", "High-efficiency condensing models", "Zoned heating capability"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        ),
    },
    {
        title: "Heat Pump Heating",
        description: "Year-round comfort with ultra-efficient heat pump technology. Modern heat pumps work efficiently even in cold NYC winters, providing both heating and cooling from a single system with minimal environmental impact.",
        features: ["Works down to -15°F", "300%+ efficiency possible", "Dual fuel options available", "Significant rebates available"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
    },
    {
        title: "Heating Maintenance & Repair",
        description: "Keep your heating system running efficiently all winter with our comprehensive maintenance plans. Our 24/7 emergency service ensures you're never left in the cold when temperatures drop.",
        features: ["24/7 emergency repairs", "Annual tune-up plans", "All makes & models", "Carbon monoxide testing"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
];

const benefits = [
    { title: "Energy Savings", value: "Up to 50%", description: "with high-efficiency systems" },
    { title: "Response Time", value: "< 2 Hours", description: "emergency service arrival" },
    { title: "Warranty", value: "10 Years", description: "parts & labor coverage" },
    { title: "Satisfaction", value: "100%", description: "guaranteed or money back" },
];

const brands = ["Carrier", "Trane", "Lennox", "Bryant", "Weil-McLain", "Burnham", "Navien", "Bosch"];

export default function ResidentialHeatingPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500 rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#887D72] rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionBadge>Residential Heating Solutions</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                STAY WARM<br />
                                <span className="text-[#887D72]">ALL WINTER</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Expert heating installation, repair, and maintenance for NYC homes.
                                Reliable warmth through the coldest New York winters.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get Free Estimate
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

                {/* Benefits Bar */}
                <section className="bg-[#2A2A2A] border-y border-neutral-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="font-bebas-neue text-3xl md:text-4xl text-[#887D72]">{benefit.value}</div>
                                    <div className="text-white font-semibold">{benefit.title}</div>
                                    <div className="text-neutral-500 text-sm">{benefit.description}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading>
                                OUR HEATING <GradientText>SERVICES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                From furnaces to boilers to heat pumps, we provide comprehensive heating solutions
                                for every NYC home.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {heatingServices.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 mb-6">
                                        {service.icon}
                                    </div>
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

                {/* NYC Winter Ready Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading>
                                    NYC WINTER<br />
                                    <GradientText>READY</GradientText>
                                </SectionHeading>
                                <p className="text-neutral-400 text-lg mb-8">
                                    New York winters demand reliable heating. With temperatures dropping below freezing
                                    and heating systems working overtime, you need a team that understands NYC&apos;s
                                    unique challenges.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { title: "Pre-Season Tune-Ups", desc: "Schedule your heating maintenance before the cold hits to avoid mid-winter breakdowns." },
                                        { title: "Carbon Monoxide Safety", desc: "Every service includes CO testing to keep your family safe from this silent danger." },
                                        { title: "Energy Efficiency Audits", desc: "Identify where you're losing heat and money with our comprehensive efficiency assessment." },
                                        { title: "Emergency Service 24/7", desc: "Heating emergencies don't wait for business hours. Neither do we." },
                                    ].map((item, index) => (
                                        <div key={item.title} className="flex gap-4">
                                            <div className="w-8 h-8 bg-[#887D72] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                                <span className="text-white font-bold text-sm">{index + 1}</span>
                                            </div>
                                            <div>
                                                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                                                <p className="text-neutral-400">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#1C1C1C] rounded-2xl p-8 border border-neutral-700"
                            >
                                <h3 className="font-bebas-neue text-2xl text-white mb-6">BRANDS WE SERVICE</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {brands.map((brand) => (
                                        <div
                                            key={brand}
                                            className="bg-[#2A2A2A] rounded-lg py-4 px-3 text-center text-neutral-300 text-sm font-medium border border-neutral-700"
                                        >
                                            {brand}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                                    <p className="text-orange-400 text-sm">
                                        <strong>NYC Rebates Available:</strong> Qualify for up to $2,000 in rebates when you upgrade to a high-efficiency heating system.
                                    </p>
                                </div>
                            </motion.div>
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
                            <SectionHeading>
                                DON&apos;T GET LEFT<br />
                                <GradientText>IN THE COLD</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Get a free, no-obligation estimate on a new heating system or schedule maintenance
                                to keep your current system running efficiently all winter.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Schedule Free Estimate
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
