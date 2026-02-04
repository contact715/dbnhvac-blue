"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const milestones = [
    { year: "2010", title: "Company Founded", description: "DBN HVAC established to serve New York City&apos;s residential and commercial HVAC needs." },
    { year: "2014", title: "Commercial Expansion", description: "Expanded services to include large-scale commercial HVAC systems and building automation." },
    { year: "2018", title: "500+ Projects", description: "Reached milestone of 500 completed projects across NYC&apos;s five boroughs." },
    { year: "2021", title: "Green Initiative", description: "Launched energy-efficient solutions program, helping clients reduce carbon footprint." },
    { year: "2024", title: "Industry Recognition", description: "Recognized as a top HVAC contractor in NYC for customer satisfaction and quality." },
];

const values = [
    {
        title: "Excellence",
        description: "We pursue excellence in every installation, repair, and maintenance service. Our commitment to quality ensures lasting comfort for our clients.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
    },
    {
        title: "Integrity",
        description: "Honesty and transparency guide every interaction. We provide upfront pricing, honest assessments, and stand behind our work.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        title: "Innovation",
        description: "We stay ahead of industry trends, embracing new technologies and methods to deliver the most efficient HVAC solutions.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
    },
    {
        title: "Community",
        description: "As a local NYC business, we&apos;re invested in our community. We hire locally and contribute to neighborhood initiatives.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
];

const certifications = [
    "EPA 608 Certified",
    "NATE Certified Technicians",
    "NYC Licensed Contractor",
    "Carrier Factory Authorized",
    "Trane Comfort Specialist",
    "OSHA Safety Certified",
];

const stats = [
    { value: "14+", label: "Years Experience" },
    { value: "1000+", label: "Happy Customers" },
    { value: "24/7", label: "Emergency Service" },
    { value: "100%", label: "Satisfaction Guarantee" },
];

export default function AboutPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-[#887D72] rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#887D72] rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionBadge>About DBN HVAC</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                YOUR TRUSTED<br />
                                <span className="text-[#887D72]">NYC HVAC PARTNER</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto">
                                For over a decade, DBN HVAC has been delivering exceptional climate control
                                solutions to New York City homes and businesses.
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

                {/* Our Story Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading className="mb-6">
                                    OUR <GradientText>STORY</GradientText>
                                </SectionHeading>
                                <div className="space-y-4 text-neutral-400 leading-relaxed">
                                    <p>
                                        DBN HVAC was founded with a simple mission: to provide New York City with
                                        reliable, honest, and expert HVAC services. What started as a small team
                                        of dedicated technicians has grown into one of NYC&apos;s most trusted
                                        HVAC contractors.
                                    </p>
                                    <p>
                                        Our journey began in 2010 when our founder, recognizing the need for
                                        quality HVAC services that prioritize customer satisfaction, assembled
                                        a team of the best technicians in the industry.
                                    </p>
                                    <p>
                                        Today, we serve thousands of residential and commercial clients across
                                        all five boroughs, maintaining the same commitment to excellence that
                                        defined us from day one.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700"
                            >
                                <h3 className="font-bebas-neue text-2xl text-white mb-6">OUR CERTIFICATIONS</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {certifications.map((cert) => (
                                        <div
                                            key={cert}
                                            className="flex items-center gap-3 text-neutral-300"
                                        >
                                            <svg className="w-5 h-5 text-[#887D72] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-sm">{cert}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading className="mb-4">
                                OUR <GradientText>VALUES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                The principles that guide everything we do.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#1C1C1C] rounded-2xl p-8 border border-neutral-700 text-center"
                                >
                                    <div className="w-16 h-16 bg-[#887D72]/10 rounded-xl flex items-center justify-center text-[#887D72] mx-auto mb-6">
                                        {value.icon}
                                    </div>
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-neutral-400 text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading className="mb-4">
                                OUR <GradientText>JOURNEY</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg">
                                Key milestones in our growth.
                            </p>
                        </motion.div>

                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-8 top-0 bottom-0 w-px bg-neutral-700 md:left-1/2 md:-translate-x-1/2" />

                            <div className="space-y-12">
                                {milestones.map((milestone, index) => (
                                    <motion.div
                                        key={milestone.year}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                    >
                                        <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`}>
                                            <div className="bg-[#2A2A2A] rounded-xl p-6 border border-neutral-700 inline-block max-w-sm">
                                                <div className="font-bebas-neue text-2xl text-[#887D72] mb-2">{milestone.year}</div>
                                                <h3 className="text-white font-semibold mb-2">{milestone.title}</h3>
                                                <p className="text-neutral-400 text-sm">{milestone.description}</p>
                                            </div>
                                        </div>

                                        {/* Center dot */}
                                        <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-[#887D72] rounded-full border-4 border-[#1C1C1C] z-10" />

                                        {/* Mobile card */}
                                        <div className="flex-1 pl-16 md:hidden">
                                            <div className="bg-[#2A2A2A] rounded-xl p-6 border border-neutral-700">
                                                <div className="font-bebas-neue text-2xl text-[#887D72] mb-2">{milestone.year}</div>
                                                <h3 className="text-white font-semibold mb-2">{milestone.title}</h3>
                                                <p className="text-neutral-400 text-sm">{milestone.description}</p>
                                            </div>
                                        </div>

                                        <div className="flex-1 hidden md:block" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading className="mb-6">
                                    OUR <GradientText>TEAM</GradientText>
                                </SectionHeading>
                                <p className="text-neutral-400 text-lg mb-6">
                                    Our strength lies in our people. Every DBN HVAC technician is:
                                </p>
                                <div className="space-y-4">
                                    {[
                                        "Factory-trained and certified by major manufacturers",
                                        "Background-checked and drug-tested for your safety",
                                        "Continuously educated on the latest HVAC technologies",
                                        "Committed to delivering exceptional customer service",
                                        "Equipped with state-of-the-art diagnostic tools",
                                    ].map((item) => (
                                        <div key={item} className="flex items-start gap-3">
                                            <svg className="w-5 h-5 text-[#887D72] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-neutral-300">{item}</span>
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
                                <h3 className="font-bebas-neue text-2xl text-white mb-4">JOIN OUR TEAM</h3>
                                <p className="text-neutral-400 mb-6">
                                    We&apos;re always looking for talented HVAC professionals to join our growing team.
                                    Competitive pay, benefits, and opportunities for advancement.
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-6 py-3 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    View Open Positions
                                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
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
                            <SectionHeading className="mb-6">
                                READY TO EXPERIENCE<br />
                                <GradientText>THE DBN DIFFERENCE?</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Join thousands of satisfied NYC customers who trust DBN HVAC
                                for their heating and cooling needs.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get Your Free Estimate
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
