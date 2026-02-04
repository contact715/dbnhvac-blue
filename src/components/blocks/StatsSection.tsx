'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Building, CheckCircle, Clock, TrendingUp, Users, Zap, Shield } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// STATS SECTION COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

interface Stat {
    value: number;
    suffix?: string;
    prefix?: string;
    label: string;
    description?: string;
    icon: React.ElementType;
    color: string;
}

const stats: Stat[] = [
    {
        value: 15,
        suffix: '+',
        label: 'Years Experience',
        description: 'Serving NYC since 2009',
        icon: Award,
        color: '#887D72',
    },
    {
        value: 15000,
        suffix: '+',
        label: 'Projects Completed',
        description: 'Residential & commercial',
        icon: Building,
        color: '#7D8597',
    },
    {
        value: 98,
        suffix: '%',
        label: 'Customer Satisfaction',
        description: 'Based on verified reviews',
        icon: TrendingUp,
        color: '#22c55e',
    },
    {
        value: 2,
        suffix: 'hr',
        prefix: '<',
        label: 'Emergency Response',
        description: 'Average arrival time',
        icon: Clock,
        color: '#887D72',
    },
];

interface AnimatedCounterProps {
    value: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
}

function AnimatedCounter({ value, duration = 2, suffix = '', prefix = '' }: AnimatedCounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        let animationFrame: number;

        const easeOutQuart = (x: number): number => {
            return 1 - Math.pow(1 - x, 4);
        };

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / (duration * 1000);

            if (progress < 1) {
                setCount(Math.floor(value * easeOutQuart(progress)));
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, value, duration]);

    const formattedCount = count >= 1000 ? count.toLocaleString() : count;

    return (
        <span ref={ref}>
            {prefix}{formattedCount}{suffix}
        </span>
    );
}

interface StatsSectionProps {
    className?: string;
    background?: 'default' | 'alt' | 'dark';
}

export function StatsSection({ className, background = 'alt' }: StatsSectionProps) {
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
                        {/* Section Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6">
                                <Zap size={14} className="text-[#887D72]" />
                                <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                    By The Numbers
                                </span>
                            </div>

                            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4">
                                Trusted Performance
                            </h2>

                            <p className="text-sm md:text-base text-[rgba(255,255,255,0.55)] max-w-xl mx-auto">
                                Our track record speaks for itself. Here's why NYC trusts DBN HVAC.
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, index) => {
                                const IconComponent = stat.icon;

                                return (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group"
                                    >
                                        <div className={cn(
                                            'relative h-full p-6 rounded-xl',
                                            'bg-[rgba(255,255,255,0.03)]',
                                            'border border-[rgba(255,255,255,0.06)]',
                                            'hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                            'transition-all duration-300 ease-out'
                                        )}>
                                            {/* Icon */}
                                            <div className="mb-4">
                                                <div
                                                    className={cn(
                                                        'w-12 h-12 rounded-[12px] flex items-center justify-center',
                                                        'bg-[rgba(255,255,255,0.05)]',
                                                        'group-hover:scale-105 transition-transform duration-300 ease-out'
                                                    )}
                                                >
                                                    <IconComponent
                                                        size={24}
                                                        style={{ color: stat.color }}
                                                    />
                                                </div>
                                            </div>

                                            {/* Value */}
                                            <div className="text-3xl sm:text-4xl md:text-5xl font-heading text-white mb-2 leading-none">
                                                <AnimatedCounter
                                                    value={stat.value}
                                                    suffix={stat.suffix}
                                                    prefix={stat.prefix}
                                                    duration={2 + index * 0.2}
                                                />
                                            </div>

                                            {/* Progress Bar */}
                                            <motion.div
                                                className="h-1 rounded-full bg-[rgba(255,255,255,0.06)] mb-4 overflow-hidden"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '100%' }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                            >
                                                <motion.div
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: stat.color }}
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${Math.min(stat.value, 100)}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                                                />
                                            </motion.div>

                                            {/* Label */}
                                            <div className="text-sm font-semibold text-white mb-1">
                                                {stat.label}
                                            </div>

                                            {/* Description */}
                                            {stat.description && (
                                                <div className="text-xs text-[rgba(255,255,255,0.45)]">
                                                    {stat.description}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Bottom Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap items-center justify-center gap-4 mt-10 pt-8 border-t border-[rgba(255,255,255,0.06)]"
                        >
                            {[
                                { icon: Shield, text: 'Licensed & Insured', color: 'text-green-400' },
                                { icon: CheckCircle, text: 'BBB A+ Rated', color: 'text-[#887D72]' },
                                { icon: Users, text: '50+ Technicians', color: 'text-[#7D8597]' },
                            ].map((badge, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                >
                                    <badge.icon size={16} className={badge.color} />
                                    <span className="text-sm font-medium text-white">{badge.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default StatsSection;
