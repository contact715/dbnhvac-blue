"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const institutionalServices = [
    {
        title: "Schools & Universities",
        description: "Comprehensive HVAC solutions for educational facilities. From classroom comfort to laboratory ventilation, we ensure optimal learning environments.",
        features: ["Classroom temperature control", "Laboratory ventilation", "Gymnasium HVAC", "Energy management"],
        icon: "🎓",
    },
    {
        title: "Hospitals & Healthcare",
        description: "Critical environment HVAC for healthcare facilities. Precision temperature, humidity, and air quality control for patient safety.",
        features: ["Operating room HVAC", "Isolation rooms", "HEPA filtration", "24/7 reliability"],
        icon: "🏥",
    },
    {
        title: "Government Buildings",
        description: "Secure, efficient HVAC systems for government facilities. Meeting strict federal and state requirements for building systems.",
        features: ["Security compliance", "Energy efficiency", "Redundant systems", "Historic building expertise"],
        icon: "🏛️",
    },
    {
        title: "Houses of Worship",
        description: "Climate control for churches, synagogues, mosques, and other religious facilities. Handling large congregation spaces with variable occupancy.",
        features: ["Large assembly areas", "Variable occupancy", "Historic preservation", "Quiet operation"],
        icon: "⛪",
    },
    {
        title: "Museums & Libraries",
        description: "Precision climate control for artifact and collection preservation. Maintaining strict temperature and humidity standards.",
        features: ["Collection preservation", "Humidity control", "UV protection", "Archive storage"],
        icon: "🏛️",
    },
    {
        title: "Community Centers",
        description: "Flexible HVAC solutions for multi-use community facilities. Serving gymnasiums, meeting rooms, kitchens, and more.",
        features: ["Multi-zone control", "Kitchen ventilation", "Pool areas", "Flexible scheduling"],
        icon: "🏢",
    },
];

const benefits = [
    {
        title: "Experienced Team",
        description: "Our technicians have extensive experience with institutional HVAC systems and understand the unique requirements of public facilities.",
    },
    {
        title: "Compliance Expertise",
        description: "We stay current with all regulations affecting institutional buildings, including ASHRAE standards and local codes.",
    },
    {
        title: "Minimal Disruption",
        description: "We work around your schedule to minimize impact on daily operations, including after-hours and weekend service.",
    },
    {
        title: "Budget-Friendly Options",
        description: "We understand institutional budgets and offer flexible financing and phased implementation options.",
    },
];

const stats = [
    { value: "100+", label: "Institutional Clients" },
    { value: "50+", label: "Schools Served" },
    { value: "24/7", label: "Emergency Response" },
    { value: "15+", label: "Years Experience" },
];

export default function InstitutionalPage() {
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
                            <SectionBadge>Institutional HVAC</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                INSTITUTIONAL<br />
                                <span className="text-[#887D72]">HVAC SOLUTIONS</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Specialized HVAC services for schools, hospitals, government buildings,
                                and other institutional facilities across New York City.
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
                                FACILITIES <GradientText>WE SERVE</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Specialized HVAC expertise for every type of institutional facility.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {institutionalServices.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300"
                                >
                                    <div className="text-4xl mb-4">{service.icon}</div>
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed text-sm">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-neutral-300 text-sm">
                                                <svg className="w-4 h-4 text-[#887D72] mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading>
                                WHY CHOOSE <GradientText>DBN HVAC</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="flex gap-4"
                                >
                                    <div className="w-12 h-12 bg-[#887D72] rounded-xl flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg mb-2">{benefit.title}</h3>
                                        <p className="text-neutral-400">{benefit.description}</p>
                                    </div>
                                </motion.div>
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
                                SERVING NYC&apos;S<br />
                                <GradientText>INSTITUTIONS</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Let us help you create comfortable, safe, and efficient environments
                                for your students, patients, and community members.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Schedule Consultation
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
