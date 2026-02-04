'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Building2, Clock, Wrench, Settings, Wind, ArrowRight, LucideIcon, CheckCircle, Zap, Shield, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { SERVICES } from '@/lib/constants';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// SERVICE GRID COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

const iconMap: Record<string, LucideIcon> = {
    Home,
    Building2,
    Clock,
    Wrench,
    Settings,
    Wind,
};

interface ServiceGridProps {
    showHeader?: boolean;
    limit?: number;
    className?: string;
}

export function ServiceGrid({
    showHeader = true,
    limit,
    className,
}: ServiceGridProps) {
    const services = limit ? SERVICES.slice(0, limit) : SERVICES;
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
                        {showHeader && (
                            <div className="text-center mb-12">
                                {/* Badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6"
                                >
                                    <Zap size={14} className="text-[#887D72]" />
                                    <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                        Our Services
                                    </span>
                                </motion.div>

                                {/* Title */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white mb-4"
                                >
                                    <span className="block">Complete HVAC</span>
                                    <span className="block bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                        Solutions
                                    </span>
                                </motion.h2>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-sm md:text-base text-[rgba(255,255,255,0.55)] max-w-2xl mx-auto"
                                >
                                    From emergency repairs to complete system installations, we deliver precision
                                    climate control for residential and commercial properties across NYC.
                                </motion.p>

                                {/* Quick Stats */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="flex flex-wrap items-center justify-center gap-4 mt-8"
                                >
                                    {[
                                        { icon: CheckCircle, text: 'Same-Day Service', color: 'green' },
                                        { icon: Shield, text: 'Licensed & Insured', color: 'accent' },
                                        { icon: Star, text: '4.9 Rating (2,700+ reviews)', color: 'yellow' },
                                    ].map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                        >
                                            <item.icon size={16} className={cn(
                                                item.color === 'green' && 'text-green-400',
                                                item.color === 'accent' && 'text-[#887D72]',
                                                item.color === 'yellow' && 'text-yellow-400'
                                            )} />
                                            <span className="text-sm text-[rgba(255,255,255,0.7)]">{item.text}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        )}

                        {/* Services Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {services.map((service, index) => {
                                const IconComponent = iconMap[service.icon] || Home;
                                const isHovered = hoveredIndex === index;

                                return (
                                    <motion.div
                                        key={service.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        <Link href={service.href} className="block h-full">
                                            <div
                                                className={cn(
                                                    'group relative h-full p-6 rounded-xl',
                                                    'bg-[rgba(255,255,255,0.03)]',
                                                    'border border-[rgba(255,255,255,0.06)]',
                                                    'hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                                    'transition-all duration-300 ease-out'
                                                )}
                                            >
                                                {/* Icon Container */}
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className={cn(
                                                        'w-12 h-12 rounded-[12px] flex items-center justify-center',
                                                        'bg-gradient-to-br from-[#887D72] to-[#7D8597]',
                                                        'shadow-[0_4px_12px_rgba(136,125,114,0.25)]',
                                                        'group-hover:shadow-[0_6px_16px_rgba(136,125,114,0.35)]',
                                                        'transition-all duration-300'
                                                    )}>
                                                        <IconComponent size={24} className="text-white" />
                                                    </div>

                                                    {/* Service Number */}
                                                    <span className="text-xs font-mono text-[rgba(255,255,255,0.3)]">
                                                        {String(index + 1).padStart(2, '0')}
                                                    </span>
                                                </div>

                                                {/* Title */}
                                                <h3 className="font-heading text-xl uppercase tracking-tight text-white mb-2 group-hover:text-[#c4b5a5] transition-colors">
                                                    {service.title}
                                                </h3>

                                                {/* Description */}
                                                <p className="text-sm text-[rgba(255,255,255,0.45)] mb-4 leading-relaxed">
                                                    {service.description}
                                                </p>

                                                {/* Features List */}
                                                <ul className="space-y-2 mb-6">
                                                    {service.features.slice(0, 3).map((feature, idx) => (
                                                        <li
                                                            key={idx}
                                                            className="flex items-center gap-2 text-sm text-[rgba(255,255,255,0.6)]"
                                                        >
                                                            <span className={cn(
                                                                'w-1.5 h-1.5 rounded-full',
                                                                'bg-[#887D72]'
                                                            )} />
                                                            <span>{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>

                                                {/* CTA Link */}
                                                <div className="flex items-center gap-2 text-sm font-medium text-[#c4b5a5] group-hover:text-white transition-colors">
                                                    <span>Explore Service</span>
                                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Bottom CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="text-center mt-10 pt-8 border-t border-[rgba(255,255,255,0.06)]"
                        >
                            <p className="text-[rgba(255,255,255,0.45)] text-sm mb-6">
                                Not sure which service you need? Our experts are here to help.
                            </p>
                            <Link
                                href="/contact"
                                className={cn(
                                    'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                    'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                    'hover:from-[#9a8f84] hover:to-[#8e95a6]',
                                    'text-white font-semibold text-sm uppercase tracking-wider',
                                    'shadow-[0_4px_12px_rgba(136,125,114,0.25)]',
                                    'hover:shadow-[0_6px_16px_rgba(136,125,114,0.35)]',
                                    'transform hover:-translate-y-0.5 transition-all duration-300 ease-out'
                                )}
                            >
                                <span>Schedule Free Consultation</span>
                                <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default ServiceGrid;
