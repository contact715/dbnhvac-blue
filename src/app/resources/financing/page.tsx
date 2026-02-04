"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';

const financingOptions = [
    {
        title: "0% APR Financing",
        description: "Qualified customers can enjoy 0% APR financing for up to 18 months on new HVAC system installations. No interest if paid in full within the promotional period.",
        highlight: "Most Popular",
        features: ["No interest for 18 months", "Quick approval process", "Flexible payment terms", "No down payment required"],
    },
    {
        title: "Low Monthly Payments",
        description: "Extended financing options with low monthly payments that fit your budget. Terms up to 120 months available for qualified buyers.",
        highlight: "Lowest Payments",
        features: ["Terms up to 120 months", "Fixed interest rates", "Predictable monthly payments", "No prepayment penalties"],
    },
    {
        title: "Same-Day Approval",
        description: "Our streamlined application process provides same-day approval decisions. Get your new HVAC system installed without waiting.",
        highlight: "Fast Approval",
        features: ["Apply in minutes", "Decision within hours", "No impact on credit score", "Secure online application"],
    },
];

const rebates = [
    {
        title: "Con Edison Rebates",
        amount: "Up to $1,000",
        description: "Con Edison offers rebates for high-efficiency cooling equipment including central air conditioners and heat pumps.",
    },
    {
        title: "National Grid Rebates",
        amount: "Up to $2,000",
        description: "National Grid provides rebates for energy-efficient heating equipment upgrades.",
    },
    {
        title: "Federal Tax Credits",
        amount: "Up to 30%",
        description: "The Inflation Reduction Act provides tax credits for qualifying heat pump and efficiency upgrades.",
    },
    {
        title: "NYC Clean Heat",
        amount: "Varies",
        description: "Programs to help building owners convert from oil to cleaner heating options.",
    },
];

const process = [
    { step: "1", title: "Get Your Quote", description: "Request a free estimate for your HVAC project." },
    { step: "2", title: "Apply Online", description: "Complete our simple financing application in minutes." },
    { step: "3", title: "Get Approved", description: "Receive your approval decision, often same day." },
    { step: "4", title: "Schedule Install", description: "Book your installation at a convenient time." },
];

const faqs = [
    {
        question: "What credit score do I need to qualify?",
        answer: "We work with multiple lenders to accommodate a range of credit profiles. While higher scores get better rates, financing options are available for most credit situations.",
    },
    {
        question: "Is there a minimum purchase amount?",
        answer: "Financing is available for purchases of $1,000 or more. Most HVAC system installations qualify.",
    },
    {
        question: "Can I pay off my financing early?",
        answer: "Yes! There are no prepayment penalties. You can pay off your balance at any time without extra charges.",
    },
    {
        question: "How do rebates work with financing?",
        answer: "Rebates are separate from financing. You can apply rebates to reduce your total cost, then finance the remaining balance.",
    },
];

export default function FinancingPage() {
    return (
        <>
            <Header />
            <main id="main-content" className="bg-[#1C1C1C]">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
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
                            <SectionBadge centered>Financing & Rebates</SectionBadge>
                            <h1 className="font-bebas-neue text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6">
                                AFFORDABLE<br />
                                <span className="text-[#887D72]">HVAC FINANCING</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto mb-10">
                                Don&apos;t let budget concerns stop you from getting the comfort you deserve.
                                Flexible financing options make your new HVAC system affordable.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-[#887D72] text-white font-semibold rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get Pre-Approved
                                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-8 py-4 border border-neutral-600 text-white font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
                                >
                                    (929) 314-0949
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Financing Options */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading centered subtitle="Choose the financing option that works best for your budget.">
                                FINANCING <GradientText>OPTIONS</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {financingOptions.map((option, index) => (
                                <motion.div
                                    key={option.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#2A2A2A] rounded-2xl p-8 border border-neutral-700 hover:border-[#887D72]/50 transition-all duration-300 relative"
                                >
                                    <div className="absolute -top-3 left-6">
                                        <span className="px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
                                            {option.highlight}
                                        </span>
                                    </div>
                                    <h3 className="font-bebas-neue text-2xl text-white tracking-wide mb-3 mt-2">
                                        {option.title}
                                    </h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed">
                                        {option.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {option.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-neutral-300">
                                                <svg className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

                {/* Process Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading centered>
                                HOW IT <GradientText>WORKS</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid md:grid-cols-4 gap-8">
                            {process.map((item, index) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="w-16 h-16 bg-[#887D72] rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="font-bebas-neue text-2xl text-white">{item.step}</span>
                                    </div>
                                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                                    <p className="text-neutral-400 text-sm">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Rebates Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <SectionHeading centered subtitle="Save even more with utility rebates and tax credits.">
                                AVAILABLE <GradientText>REBATES</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {rebates.map((rebate, index) => (
                                <motion.div
                                    key={rebate.title}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="bg-[#2A2A2A] rounded-xl p-6 border border-neutral-700"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-white font-semibold text-lg">{rebate.title}</h3>
                                        <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full">
                                            {rebate.amount}
                                        </span>
                                    </div>
                                    <p className="text-neutral-400">{rebate.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 bg-[#887D72]/10 border border-[#887D72]/20 rounded-xl text-center">
                            <p className="text-[#887D72]">
                                <strong>Note:</strong> Rebate programs change frequently. We&apos;ll help you identify
                                all available rebates for your specific project during your consultation.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-20 bg-[#2A2A2A]">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <SectionHeading centered>
                                FINANCING <GradientText>FAQ</GradientText>
                            </SectionHeading>
                        </motion.div>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={faq.question}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-[#1C1C1C] rounded-xl p-6 border border-neutral-700"
                                >
                                    <h3 className="text-white font-semibold mb-2">{faq.question}</h3>
                                    <p className="text-neutral-400">{faq.answer}</p>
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
                            <SectionHeading centered>
                                READY TO GET<br />
                                <GradientText>STARTED?</GradientText>
                            </SectionHeading>
                            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                                Get your free estimate and explore financing options with no obligation.
                                Our team will help you find the best solution for your budget.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-10 py-5 bg-[#887D72] text-white font-semibold text-lg rounded-lg hover:bg-[#6B6259] transition-colors"
                                >
                                    Get Free Estimate
                                </Link>
                                <a
                                    href="tel:+19293140949"
                                    className="inline-flex items-center justify-center px-10 py-5 border border-neutral-600 text-white font-semibold text-lg rounded-lg hover:bg-neutral-800 transition-colors"
                                >
                                    Call (929) 314-0949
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
