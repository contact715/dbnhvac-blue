"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const safetyPractices = [
    {
        title: "OSHA Compliance",
        description: "All technicians are OSHA 10/30 certified and follow strict safety protocols. We maintain full compliance with federal and state safety regulations.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        title: "EPA 608 Certification",
        description: "Our technicians hold EPA Section 608 certification for proper handling and disposal of refrigerants, protecting the environment and ensuring regulatory compliance.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        title: "Personal Protective Equipment",
        description: "Every technician is equipped with appropriate PPE including safety glasses, gloves, hard hats, and fall protection equipment for rooftop work.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        title: "Carbon Monoxide Testing",
        description: "We perform CO testing on every heating system service call to protect your family from this silent, deadly gas. Safety first, always.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        ),
    },
    {
        title: "Electrical Safety",
        description: "Lockout/tagout procedures are strictly followed when working on electrical systems. All electrical work meets NYC building codes.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        title: "Fall Protection",
        description: "For rooftop work, our technicians are trained in fall protection and use appropriate harnesses and anchor points to prevent accidents.",
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
            </svg>
        ),
    },
];

const certifications = [
    { name: "OSHA 10-Hour", desc: "Construction Safety" },
    { name: "OSHA 30-Hour", desc: "Advanced Safety Training" },
    { name: "EPA 608", desc: "Refrigerant Handling" },
    { name: "NYC DOB", desc: "Building Department Licensed" },
    { name: "NATE Certified", desc: "Technical Excellence" },
    { name: "First Aid/CPR", desc: "Emergency Response" },
];

const stats = [
    { value: "0", label: "Lost Time Incidents" },
    { value: "100%", label: "OSHA Compliant" },
    { value: "1000+", label: "Safe Jobs Completed" },
    { value: "14+", label: "Years Safety Record" },
];

export default function SafetyPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#1C1C1C]" />
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full blur-[120px]" />
                        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#887D72] rounded-full blur-[150px]" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionBadge centered>Safety First</SectionBadge>
                            <SectionHeading as="h1" className="mb-6" centered>
                                OUR COMMITMENT<br />
                                <GradientText>TO SAFETY</GradientText>
                            </SectionHeading>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto">
                                Safety isn&apos;t just a policy—it&apos;s our culture. We protect our team,
                                our clients, and the community with rigorous safety standards.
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
                                    <div className="font-bebas-neue text-3xl md:text-4xl text-green-400">{stat.value}</div>
                                    <div className="text-neutral-400 text-sm">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Safety Practices */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading className="mb-4">
                                SAFETY <GradientText>PRACTICES</GradientText>
                            </SectionHeading>
                            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                                Every job starts with a safety briefing and follows strict protocols.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {safetyPractices.map((practice, index) => (
                                <motion.div
                                    key={practice.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700"
                                >
                                    <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 mb-6">
                                        {practice.icon}
                                    </div>
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3">
                                        {practice.title}
                                    </h3>
                                    <p className="text-neutral-400 leading-relaxed">
                                        {practice.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Certifications */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading className="mb-4">
                                SAFETY <GradientText>CERTIFICATIONS</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={cert.name}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-[#1C1C1C] rounded-xl p-6 border border-neutral-700 text-center"
                                >
                                    <div className="text-white font-semibold mb-1">{cert.name}</div>
                                    <div className="text-neutral-500 text-sm">{cert.desc}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Safety Promise */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <SectionHeading className="mb-6">
                                    OUR SAFETY<br />
                                    <GradientText>PROMISE</GradientText>
                                </SectionHeading>
                                <div className="space-y-4 text-neutral-400 leading-relaxed">
                                    <p>
                                        At DBN HVAC, safety is non-negotiable. Every technician on our team
                                        undergoes comprehensive safety training before they ever step foot on
                                        a job site.
                                    </p>
                                    <p>
                                        We conduct regular safety meetings, equipment inspections, and continuing
                                        education to ensure our team stays up-to-date with the latest safety
                                        protocols and best practices.
                                    </p>
                                    <p>
                                        Our commitment to safety protects not only our team members but also
                                        our clients, their properties, and the community we serve.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700"
                            >
                                <h3 className="font-bebas-neue text-2xl text-white mb-6">WHAT WE GUARANTEE</h3>
                                <div className="space-y-4">
                                    {[
                                        "Fully licensed and insured technicians",
                                        "Background-checked and drug-tested employees",
                                        "Clean and organized work areas",
                                        "Proper disposal of all materials",
                                        "Full documentation of all work performed",
                                        "Post-service safety inspection",
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-3">
                                            <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-neutral-300">{item}</span>
                                        </div>
                                    ))}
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
                            <SectionHeading centered className="mb-6">
                                SAFETY CONCERNS?<br />
                                <GradientText>LET US HELP</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                If you have concerns about your HVAC system&apos;s safety—carbon monoxide,
                                gas leaks, electrical issues—don&apos;t wait. Contact us immediately.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-red-600 text-white font-semibold text-lg rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    24/7 Emergency: (929) 314-0949
                                </a>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 border border-neutral-600 text-white font-semibold text-lg rounded-lg hover:bg-neutral-800 transition-colors"
                                >
                                    Schedule Inspection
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
