"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const commercialServices = [
    {
        title: "Rooftop Units (RTUs)",
        description: "Complete rooftop HVAC solutions for commercial buildings. We install, maintain, and repair packaged rooftop units of all sizes, ensuring optimal climate control for your business operations.",
        features: ["High-efficiency models", "Variable speed drives", "Economizer integration", "BMS compatibility"],
        link: "/commercial/rtu",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
    },
    {
        title: "VRF/VRV Systems",
        description: "Variable Refrigerant Flow systems for precise zone control in multi-tenant buildings. Ideal for offices, hotels, and mixed-use developments requiring individual temperature control.",
        features: ["Individual zone control", "Heat recovery options", "Reduced ductwork", "Energy monitoring"],
        link: "/contact",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
    },
    {
        title: "Chiller Systems",
        description: "Industrial-grade cooling for large commercial facilities. We service and install air-cooled and water-cooled chillers for hospitals, data centers, manufacturing plants, and high-rise buildings.",
        features: ["Air & water-cooled options", "Centrifugal & scroll compressors", "Cooling tower integration", "Remote monitoring"],
        link: "/contact",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
    },
    {
        title: "Boiler & Steam Systems",
        description: "Commercial and industrial boiler systems for heating and process applications. From high-rise buildings to manufacturing facilities, we ensure reliable steam and hot water delivery.",
        features: ["Steam & hot water systems", "High-pressure certified", "Energy efficiency upgrades", "24/7 monitoring"],
        link: "/contact",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            </svg>
        ),
    },
    {
        title: "Building Automation",
        description: "Smart building management systems that optimize HVAC performance, reduce energy costs, and provide real-time monitoring. Integration with existing BMS or new installations.",
        features: ["Remote access & control", "Energy analytics", "Fault detection", "Automated scheduling"],
        link: "/contact",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
        ),
    },
    {
        title: "Preventive Maintenance",
        description: "Comprehensive maintenance programs tailored to your building&apos;s needs. Reduce downtime, extend equipment life, and maintain optimal efficiency with scheduled service visits.",
        features: ["Customized service plans", "Priority emergency response", "Detailed reporting", "Budget predictability"],
        link: "/contact",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
];

const industries = [
    { name: "Office Buildings", icon: "🏢" },
    { name: "Retail & Restaurants", icon: "🏪" },
    { name: "Healthcare Facilities", icon: "🏥" },
    { name: "Hotels & Hospitality", icon: "🏨" },
    { name: "Data Centers", icon: "💾" },
    { name: "Manufacturing", icon: "🏭" },
    { name: "Educational Institutions", icon: "🎓" },
    { name: "Government Buildings", icon: "🏛️" },
];

const stats = [
    { value: "500+", label: "Commercial Projects" },
    { value: "50M+", label: "Sq. Ft. Serviced" },
    { value: "24/7", label: "Emergency Support" },
    { value: "98%", label: "Client Retention" },
];

export default function CommercialPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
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
                            <SectionBadge>Commercial HVAC Solutions</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                ENTERPRISE-GRADE<br />
                                <span className="text-[#887D72]">CLIMATE CONTROL</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Comprehensive HVAC solutions for NYC&apos;s most demanding commercial and industrial facilities.
                                From installation to maintenance, we keep your business running.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Request Consultation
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
                                COMMERCIAL <GradientText>SERVICES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Full-service HVAC solutions designed for the unique demands of commercial
                                and industrial facilities.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {commercialServices.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300 flex flex-col"
                                >
                                    <div className="w-14 h-14 bg-[#887D72]/10 rounded-xl flex items-center justify-center text-[#887D72] mb-6">
                                        {service.icon}
                                    </div>
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed flex-grow">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2 mb-6">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-neutral-300 text-sm">
                                                <svg className="w-4 h-4 text-[#887D72] mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={service.link}
                                        className="inline-flex items-center text-[#887D72] hover:text-white transition-colors font-medium"
                                    >
                                        Learn More
                                        <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Industries Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading>
                                INDUSTRIES <GradientText>WE SERVE</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Specialized HVAC expertise across diverse commercial sectors.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {industries.map((industry, index) => (
                                <motion.div
                                    key={industry.name}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-[#1C1C1C] rounded-xl p-6 border border-neutral-700 text-center hover:border-[#887D72]/50 transition-colors"
                                >
                                    <div className="text-4xl mb-3">{industry.icon}</div>
                                    <div className="text-white font-medium">{industry.name}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading className="mb-6">
                                    WHY NYC BUSINESSES<br />
                                    <GradientText>TRUST DBN HVAC</GradientText>
                                </SectionHeading>
                                <p className="text-neutral-400 text-lg mb-8">
                                    Commercial HVAC demands expertise, reliability, and rapid response. Our team
                                    delivers all three, backed by decades of experience serving NYC&apos;s most
                                    demanding facilities.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { title: "Licensed & Bonded", desc: "Fully licensed NYC commercial HVAC contractors with comprehensive bonding and insurance." },
                                        { title: "24/7 Emergency Service", desc: "Round-the-clock support ensures your critical systems stay operational." },
                                        { title: "Dedicated Account Managers", desc: "Single point of contact for all your HVAC needs across multiple properties." },
                                        { title: "Transparent Contracts", desc: "Clear pricing, detailed SOWs, and no hidden fees or surprise charges." },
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
                                className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700"
                            >
                                <h3 className="font-bebas-neue text-2xl text-white mb-6">REQUEST A CONSULTATION</h3>
                                <p className="text-neutral-400 mb-6">
                                    Tell us about your facility and HVAC needs. Our commercial team will
                                    provide a comprehensive assessment and proposal.
                                </p>
                                <div className="space-y-4">
                                    <Link
                                        href="/contact"
                                        className="w-full inline-flex items-center justify-center px-8 py-4 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                    >
                                        Schedule Site Assessment
                                    </Link>
                                    <a
                                        href="tel:+19293140949"
                                        className="w-full inline-flex items-center justify-center px-8 py-4 border border-neutral-600 text-white font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
                                    >
                                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        (929) 314-0949
                                    </a>
                                </div>
                                <div className="mt-6 p-4 bg-[#887D72]/10 border border-[#887D72]/20 rounded-xl">
                                    <p className="text-[#887D72] text-sm">
                                        <strong>Service Contracts Available:</strong> Predictable costs, priority response,
                                        and comprehensive coverage for your HVAC systems.
                                    </p>
                                </div>
                            </motion.div>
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
                            <SectionHeading className="text-4xl md:text-6xl mb-6">
                                KEEP YOUR BUSINESS<br />
                                <GradientText>RUNNING SMOOTHLY</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                From emergency repairs to long-term service contracts, we&apos;re your partner
                                in commercial HVAC excellence.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get Started Today
                                </Link>
                                <Link
                                    href="/commercial/projects"
                                    className="inline-flex items-center justify-center px-10 py-5 border border-neutral-600 text-white font-semibold text-lg rounded-lg hover:bg-neutral-700 transition-colors"
                                >
                                    View Our Projects
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
