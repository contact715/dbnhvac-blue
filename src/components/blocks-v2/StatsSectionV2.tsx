'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Home, TrendingDown, ThumbsUp, Clock, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// STATS SECTION V2 — Colored Blocks Style
// Large numbers with colored background cards
// ═══════════════════════════════════════════════════════════════════

interface StatsSectionV2Props {
    className?: string;
}

interface Stat {
    value: number;
    suffix: string;
    prefix?: string;
    label: string;
    description: string;
    icon: LucideIcon;
    color: string;
    bgColor: string;
}

const stats: Stat[] = [
    {
        value: 8500,
        suffix: '+',
        label: 'NYC Homes',
        description: 'Serviced across all boroughs',
        icon: Home,
        color: 'text-white',
        bgColor: 'bg-[#887D72]',
    },
    {
        value: 40,
        suffix: '%',
        label: 'Energy Savings',
        description: 'Average with new system',
        icon: TrendingDown,
        color: 'text-white',
        bgColor: 'bg-emerald-500',
    },
    {
        value: 99,
        suffix: '%',
        label: 'Satisfaction',
        description: 'Customer approval rate',
        icon: ThumbsUp,
        color: 'text-white',
        bgColor: 'bg-[#7D8597]',
    },
    {
        value: 2,
        suffix: 'hr',
        prefix: '<',
        label: 'Response Time',
        description: 'Emergency average arrival',
        icon: Clock,
        color: 'text-white',
        bgColor: 'bg-amber-500',
    },
];

function AnimatedCounter({ value, prefix, suffix }: { value: number; prefix?: string; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        if (!isInView) return;

        const duration = 2000;
        const steps = 60;
        const stepValue = value / steps;
        const stepDuration = duration / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += stepValue;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, stepDuration);

        return () => clearInterval(timer);
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}

export function StatsSectionV2({ className }: StatsSectionV2Props) {
    return (
        <section className={cn('py-16 md:py-24 bg-[#7D8597]', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-4">
                        By The Numbers
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Why NYC Trusts DBN
                    </h2>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Over 15 years of delivering exceptional HVAC services to New York City homeowners.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon;

                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={cn(
                                    'rounded-2xl p-6 md:p-8',
                                    stat.bgColor,
                                    'shadow-lg'
                                )}
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                                    <IconComponent size={24} className={stat.color} />
                                </div>

                                {/* Value */}
                                <div className={cn(
                                    'text-4xl md:text-5xl font-bold mb-2',
                                    stat.color
                                )}>
                                    <AnimatedCounter
                                        value={stat.value}
                                        prefix={stat.prefix}
                                        suffix={stat.suffix}
                                    />
                                </div>

                                {/* Label */}
                                <div className={cn('text-lg font-semibold mb-1', stat.color)}>
                                    {stat.label}
                                </div>

                                {/* Description */}
                                <div className="text-sm text-white/70">
                                    {stat.description}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default StatsSectionV2;
