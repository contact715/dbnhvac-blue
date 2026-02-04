'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { cn } from '@/lib/cn';
import { FAQ_ITEMS, CONTACT } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// FAQ ACCORDION V2 — Clean Simple Style
// Minimal accordion design with white backgrounds
// ═══════════════════════════════════════════════════════════════════

interface FAQAccordionV2Props {
    showHeader?: boolean;
    className?: string;
}

export function FAQAccordionV2({
    showHeader = true,
    className,
}: FAQAccordionV2Props) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const items = FAQ_ITEMS;

    return (
        <section className={cn('py-16 md:py-24 bg-[#7D8597]', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 items-start">
                    {/* Left - Header */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:sticky lg:top-32"
                    >
                        {showHeader && (
                            <>
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-4">
                                    <HelpCircle size={14} />
                                    <span>FAQ</span>
                                </span>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                                    Common Questions
                                </h2>
                                <p className="text-lg text-white/80 mb-8">
                                    Find answers to frequently asked questions about our HVAC services.
                                </p>
                            </>
                        )}

                        {/* Contact Card */}
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h3 className="font-semibold text-[#5a6270] mb-2">Still have questions?</h3>
                            <p className="text-sm text-[#7D8597] mb-4">
                                Our team is here to help. Give us a call or send a message.
                            </p>
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className={cn(
                                    'inline-flex items-center gap-2 w-full justify-center',
                                    'px-4 py-3 rounded-lg',
                                    'bg-[#887D72] hover:bg-[#7a6f65]',
                                    'text-white font-semibold',
                                    'transition-colors'
                                )}
                            >
                                <Phone size={18} />
                                <span>{CONTACT.phone}</span>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right - FAQ Items */}
                    <div className="space-y-3">
                        {items.map((item, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className={cn(
                                        'rounded-xl overflow-hidden',
                                        'bg-white',
                                        'shadow-sm',
                                        isOpen && 'shadow-lg'
                                    )}
                                >
                                    {/* Question Button */}
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className={cn(
                                            'w-full flex items-center justify-between gap-4',
                                            'p-5 text-left',
                                            'transition-colors'
                                        )}
                                    >
                                        <span className={cn(
                                            'font-semibold',
                                            isOpen ? 'text-[#887D72]' : 'text-[#5a6270]'
                                        )}>
                                            {item.q}
                                        </span>
                                        <div className={cn(
                                            'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                                            isOpen ? 'bg-[#887D72] text-white' : 'bg-[#f8f9fa] text-[#7D8597]',
                                            'transition-all duration-200'
                                        )}>
                                            <ChevronDown
                                                size={18}
                                                className={cn(
                                                    'transition-transform duration-200',
                                                    isOpen && 'rotate-180'
                                                )}
                                            />
                                        </div>
                                    </button>

                                    {/* Answer */}
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <div className="px-5 pb-5">
                                                    <div className="pt-2 border-t border-gray-100">
                                                        <p className="text-[#7D8597] leading-relaxed pt-4">
                                                            {item.a}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FAQAccordionV2;
