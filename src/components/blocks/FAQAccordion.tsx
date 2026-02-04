'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { FAQ_ITEMS, CONTACT } from '@/lib/constants';
import { Container } from '../layout/Container';
import { accordionContent } from '@/lib/animations';

// ═══════════════════════════════════════════════════════════════════
// FAQ ACCORDION COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

interface FAQItem {
    q: string;
    a: string;
}

interface FAQAccordionProps {
    items?: FAQItem[];
    showHeader?: boolean;
    className?: string;
}

export function FAQAccordion({
    items = FAQ_ITEMS as unknown as FAQItem[],
    showHeader = true,
    className,
}: FAQAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Generate structured data for SEO
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
            },
        })),
    };

    return (
        <section className={cn('py-16 md:py-20 bg-[#060606]', className)}>
            {/* Structured Data Script */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <Container size="xl">
                {/* Main Container - Mega Menu Style */}
                <motion.div
                    className={cn(
                        'relative rounded-3xl overflow-hidden',
                        'bg-[#0a0a0a]',
                        'border border-[rgba(255,255,255,0.08)]',
                        'shadow-[0_30px_100px_-12px_rgba(0,0,0,0.9),0_10px_40px_rgba(136,125,114,0.1)]'
                    )}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {/* Gradient Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-to-b from-[#887D72]/10 to-transparent blur-[80px] pointer-events-none" />

                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#887D72]/50 to-transparent" />

                    {/* Content */}
                    <div className="relative p-8 md:p-12">
                        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-10 lg:gap-16">
                            {/* Left Column - Header & Contact */}
                            {showHeader && (
                                <div className="lg:sticky lg:top-32 lg:self-start">
                                    {/* Badge */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6"
                                    >
                                        <HelpCircle size={14} className="text-[#887D72]" />
                                        <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                            FAQ
                                        </span>
                                    </motion.div>

                                    {/* Title */}
                                    <motion.h2
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 }}
                                        className="font-heading text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4"
                                    >
                                        <span className="block">Questions?</span>
                                        <span className="block bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                            We've Got Answers
                                        </span>
                                    </motion.h2>

                                    {/* Description */}
                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 }}
                                        className="text-[rgba(255,255,255,0.55)] leading-relaxed mb-8"
                                    >
                                        Find answers to common questions about our HVAC services, pricing, and process.
                                        Can't find what you're looking for? Get in touch.
                                    </motion.p>

                                    {/* Contact Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 }}
                                        className={cn(
                                            'p-5 rounded-xl',
                                            'bg-[rgba(255,255,255,0.03)]',
                                            'border border-[rgba(255,255,255,0.06)]'
                                        )}
                                    >
                                        <h3 className="font-semibold text-white mb-4">Still have questions?</h3>

                                        <div className="space-y-3">
                                            <a
                                                href={`tel:${CONTACT.phoneRaw}`}
                                                className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-out group"
                                            >
                                                <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-[0_4px_12px_rgba(136,125,114,0.25)]">
                                                    <Phone size={18} className="text-white" />
                                                </div>
                                                <div>
                                                    <div className="text-xs text-[rgba(255,255,255,0.45)]">Call us directly</div>
                                                    <div className="font-semibold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                        {CONTACT.phone}
                                                    </div>
                                                </div>
                                            </a>

                                            <a
                                                href="/contact"
                                                className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.1)] transition-all duration-300 ease-out group"
                                            >
                                                <div className="w-10 h-10 rounded-[12px] bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
                                                    <MessageCircle size={18} className="text-[#887D72]" />
                                                </div>
                                                <div>
                                                    <div className="text-xs text-[rgba(255,255,255,0.45)]">Send us a message</div>
                                                    <div className="font-semibold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                        Contact Form
                                                    </div>
                                                </div>
                                            </a>
                                        </div>
                                    </motion.div>
                                </div>
                            )}

                            {/* Right Column - FAQ Items */}
                            <div>
                                {items.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className={cn(
                                            'group',
                                            'border-b border-[rgba(255,255,255,0.06)] last:border-b-0'
                                        )}
                                    >
                                        <button
                                            onClick={() => toggleItem(index)}
                                            className="w-full py-5 flex items-start justify-between gap-4 text-left"
                                            aria-expanded={openIndex === index}
                                        >
                                            <div className="flex items-start gap-4">
                                                {/* Number */}
                                                <span className={cn(
                                                    'flex-shrink-0 w-8 h-8 rounded-[8px] flex items-center justify-center',
                                                    'text-xs font-mono transition-all duration-300 ease-out',
                                                    openIndex === index
                                                        ? 'bg-gradient-to-br from-[#887D72] to-[#7D8597] text-white shadow-[0_4px_12px_rgba(136,125,114,0.25)]'
                                                        : 'bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.4)]'
                                                )}>
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>

                                                {/* Question */}
                                                <span className={cn(
                                                    'text-sm md:text-base font-semibold transition-colors pt-1',
                                                    openIndex === index ? 'text-white' : 'text-[rgba(255,255,255,0.7)] group-hover:text-white'
                                                )}>
                                                    {item.q}
                                                </span>
                                            </div>

                                            {/* Toggle Icon */}
                                            <span className={cn(
                                                'flex-shrink-0 w-8 h-8 rounded-[10px] flex items-center justify-center',
                                                'transition-all duration-300 ease-out',
                                                openIndex === index
                                                    ? 'bg-[#887D72] rotate-180'
                                                    : 'bg-[rgba(255,255,255,0.05)] group-hover:bg-[rgba(255,255,255,0.1)]'
                                            )}>
                                                <ChevronDown
                                                    size={16}
                                                    className={cn(
                                                        'transition-colors',
                                                        openIndex === index ? 'text-white' : 'text-[rgba(255,255,255,0.5)]'
                                                    )}
                                                />
                                            </span>
                                        </button>

                                        <AnimatePresence>
                                            {openIndex === index && (
                                                <motion.div
                                                    variants={accordionContent}
                                                    initial="initial"
                                                    animate="animate"
                                                    exit="exit"
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pb-5 pl-12 pr-12">
                                                        <p className="text-sm text-[rgba(255,255,255,0.55)] leading-relaxed">
                                                            {item.a}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}

                                {/* View All CTA */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="pt-6"
                                >
                                    <a
                                        href="/resources/faq"
                                        className={cn(
                                            'inline-flex items-center gap-3 py-3 px-5 rounded-[12px]',
                                            'bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)]',
                                            'border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                            'transition-all duration-300 ease-out group'
                                        )}
                                    >
                                        <span className="text-sm font-semibold text-white">View All FAQs</span>
                                        <ArrowRight size={14} className="text-[#887D72] group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default FAQAccordion;
