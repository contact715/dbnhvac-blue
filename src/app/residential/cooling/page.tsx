"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const coolingServices = [
    {
        title: "Central Air Conditioning",
        description: "Complete whole-home cooling systems designed for maximum efficiency and comfort. Our expert technicians install and maintain high-SEER units that provide consistent temperatures throughout your home while minimizing energy costs.",
        features: ["High-efficiency SEER ratings", "Quiet operation", "Smart thermostat compatible", "Zone control options"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
    },
    {
        title: "Ductless Mini-Splits",
        description: "Perfect for homes without existing ductwork or for adding cooling to specific rooms. Mini-splits offer whisper-quiet operation, individual zone control, and exceptional energy efficiency with SEER ratings up to 30+.",
        features: ["No ductwork required", "Individual room control", "Ultra-quiet operation", "Energy Star certified"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
        ),
    },
    {
        title: "Heat Pump Systems",
        description: "Year-round comfort with a single system. Heat pumps provide efficient cooling in summer and heating in winter, making them an eco-friendly choice that can significantly reduce your carbon footprint and utility bills.",
        features: ["Heating and cooling in one", "Up to 300% efficiency", "Lower carbon footprint", "Rebate eligible"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
    },
    {
        title: "AC Repair & Maintenance",
        description: "Keep your cooling system running at peak performance with our comprehensive maintenance plans and rapid repair services. Our 24/7 emergency service ensures you're never left without cool air when you need it most.",
        features: ["24/7 emergency service", "Preventive maintenance plans", "All brands serviced", "Transparent pricing"],
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
];

const benefits = [
    { title: "Energy Savings", value: "Up to 40%", description: "reduction in cooling costs" },
    { title: "Response Time", value: "< 2 Hours", description: "emergency service arrival" },
    { title: "Warranty", value: "10 Years", description: "parts & labor coverage" },
    { title: "Satisfaction", value: "100%", description: "guaranteed or money back" },
];

const brands = ["Carrier", "Trane", "Lennox", "Daikin", "Mitsubishi", "Fujitsu", "LG", "Rheem"];

export default function ResidentialCoolingPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#887D72] rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionBadge>Residential Cooling Solutions</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                STAY COOL<br />
                                <span className="text-[#887D72]">ALL SUMMER</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Expert air conditioning installation, repair, and maintenance for NYC homes.
                                Beat the heat with energy-efficient cooling solutions.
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
                                OUR COOLING <GradientText>SERVICES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                From installation to emergency repairs, we provide comprehensive cooling solutions
                                tailored to your home and budget.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {coolingServices.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 bg-[#887D72]/10 rounded-xl flex items-center justify-center text-[#887D72] mb-6">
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

                {/* Why Choose Us */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading>
                                    WHY NYC HOMEOWNERS<br />
                                    <GradientText>CHOOSE DBN HVAC</GradientText>
                                </SectionHeading>
                                <div className="space-y-6">
                                    {[
                                        { title: "Licensed & Insured", desc: "Fully licensed NYC HVAC contractors with comprehensive insurance coverage." },
                                        { title: "Factory-Trained Technicians", desc: "Our team is certified by major manufacturers for quality installations." },
                                        { title: "Upfront Pricing", desc: "No hidden fees or surprises. Get a detailed quote before any work begins." },
                                        { title: "24/7 Emergency Service", desc: "AC breakdowns don't wait, and neither do we. Available around the clock." },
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
                                <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                                    <p className="text-blue-400 text-sm">
                                        <strong>NYC Rebates Available:</strong> Qualify for up to $1,000 in rebates when you upgrade to an energy-efficient cooling system.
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
                                READY TO BEAT<br />
                                <GradientText>THE NYC HEAT?</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Get a free, no-obligation estimate on a new cooling system or schedule maintenance
                                to keep your current AC running efficiently.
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
