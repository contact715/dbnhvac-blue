'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// CLIENT LOGOS COMPONENT — Mega Menu Style Design
// Enterprise clients with premium dark styling
// ═══════════════════════════════════════════════════════════════════

const clientLogos = [
    { name: 'Related Companies', category: 'Property Management' },
    { name: 'Silverstein Properties', category: 'Real Estate' },
    { name: 'RXR Realty', category: 'Commercial Real Estate' },
    { name: 'Brookfield Properties', category: 'Property Management' },
    { name: 'SL Green', category: 'Commercial Real Estate' },
    { name: 'Vornado Realty', category: 'Real Estate' },
    { name: 'Extell Development', category: 'Development' },
    { name: 'Tishman Speyer', category: 'Real Estate' },
];

interface ClientLogosProps {
    title?: string;
    subtitle?: string;
    variant?: 'default' | 'carousel' | 'grid';
    className?: string;
}

export function ClientLogos({
    title = 'TRUSTED BY LEADING NYC ORGANIZATIONS',
    subtitle,
    variant = 'default',
    className,
}: ClientLogosProps) {
    if (variant === 'carousel') {
        return (
            <section className={cn('py-16 md:py-20 bg-[#060606] overflow-hidden', className)}>
                <Container size="xl">
                    <div className="text-center mb-10">
                        <h3 className="text-[11px] uppercase tracking-[0.25em] text-[#c4b5a5] font-bold flex items-center justify-center gap-3">
                            <span className="w-8 h-[2px] bg-gradient-to-r from-transparent to-[#887D72] rounded-full" />
                            {title}
                            <span className="w-8 h-[2px] bg-gradient-to-l from-transparent to-[#887D72] rounded-full" />
                        </h3>
                    </div>
                </Container>

                {/* Infinite scroll animation */}
                <div className="relative">
                    <motion.div
                        className="flex gap-6"
                        animate={{
                            x: [0, -1920],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: 'loop',
                                duration: 30,
                                ease: 'linear',
                            },
                        }}
                    >
                        {[...clientLogos, ...clientLogos, ...clientLogos].map((client, index) => (
                            <div
                                key={`${client.name}-${index}`}
                                className="flex-shrink-0"
                            >
                                <div className="h-20 px-8 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.06)] flex flex-col items-center justify-center hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.1)] transition-all duration-300">
                                    <span className="text-sm font-semibold text-white text-center">
                                        {client.name}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.4)] mt-1">
                                        {client.category}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Fade edges */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#060606] to-transparent pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#060606] to-transparent pointer-events-none" />
                </div>
            </section>
        );
    }

    return (
        <section className={cn('py-16 md:py-20 bg-[#060606]', className)}>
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
                            {/* Header */}
                            <motion.div
                                className="text-center mb-10"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                            >
                                <h3 className="text-[11px] font-bold tracking-[0.25em] text-[#c4b5a5] uppercase mb-4 flex items-center justify-center gap-3">
                                    <span className="w-8 h-[2px] bg-gradient-to-r from-transparent to-[#887D72] rounded-full" />
                                    {title}
                                    <span className="w-8 h-[2px] bg-gradient-to-l from-transparent to-[#887D72] rounded-full" />
                                </h3>
                                {subtitle && (
                                    <p className="text-sm text-[rgba(255,255,255,0.55)] max-w-xl mx-auto">
                                        {subtitle}
                                    </p>
                                )}
                            </motion.div>

                            {/* Logo Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {clientLogos.map((client, index) => (
                                    <motion.div
                                        key={client.name}
                                        className="group"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 + index * 0.05 }}
                                    >
                                        <div className="h-24 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.06)] flex flex-col items-center justify-center p-4 transition-all duration-300 group-hover:bg-[rgba(255,255,255,0.06)] group-hover:border-[rgba(255,255,255,0.12)] group-hover:shadow-[0_8px_32px_rgba(136,125,114,0.1)]">
                                            <span className="text-sm font-semibold text-[rgba(255,255,255,0.8)] text-center group-hover:text-white transition-colors">
                                                {client.name}
                                            </span>
                                            <span className="text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.35)] mt-1 group-hover:text-[rgba(255,255,255,0.5)] transition-colors">
                                                {client.category}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Bottom Text */}
                            <motion.p
                                className="text-center text-sm text-[rgba(255,255,255,0.45)] mt-8"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                ...and 500+ property managers, building owners, and homeowners across NYC
                            </motion.p>
                        </div>

                        {/* Bottom Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                    </motion.div>
            </Container>
        </section>
    );
}

export default ClientLogos;
