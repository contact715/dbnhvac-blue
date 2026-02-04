'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Clock, Award, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { RATINGS } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// TRUST BAR COMPONENT
// Displays trust signals prominently below hero section
// ═══════════════════════════════════════════════════════════════════

interface TrustBarProps {
    className?: string;
    variant?: 'default' | 'compact';
}

const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

// Gold gradient style for premium labels
const goldGradientStyle = {
    background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
} as React.CSSProperties;

const trustSignals = [
    {
        icon: Star,
        label: '4.9★ Rating',
        sublabel: `${totalReviews.toLocaleString()}+ reviews`,
        color: '#c5a059',
        isPremium: true, // Gold gradient text
    },
    {
        icon: Shield,
        label: 'Licensed & Insured',
        sublabel: 'NYC DOB Licensed',
        color: '#887D72',
        isPremium: false,
    },
    {
        icon: Clock,
        label: 'Same-Day Service',
        sublabel: '< 2hr response time',
        color: '#34A853',
        isPremium: false,
    },
    {
        icon: Award,
        label: '14+ Years',
        sublabel: 'Serving NYC',
        color: '#c5a059',
        isPremium: true, // Gold gradient text
    },
];

export function TrustBar({ className, variant = 'default' }: TrustBarProps) {
    const isCompact = variant === 'compact';

    return (
        <section
            className={cn(
                'relative overflow-hidden',
                isCompact ? 'py-3' : 'py-4',
                'bg-[#0a0a0a] border-y border-[rgba(255,255,255,0.06)]',
                className
            )}
        >
            {/* Subtle gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(136,125,114,0.03)] via-transparent to-[rgba(125,133,151,0.03)]" />

            <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={cn(
                        'flex flex-wrap justify-center items-center',
                        isCompact ? 'gap-4 md:gap-8' : 'gap-6 md:gap-12'
                    )}
                >
                    {trustSignals.map((signal, idx) => (
                        <motion.div
                            key={signal.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * idx }}
                            className="flex items-center gap-3"
                        >
                            <div
                                className={cn(
                                    'flex items-center justify-center rounded-lg',
                                    isCompact ? 'w-8 h-8' : 'w-10 h-10',
                                    'bg-[rgba(255,255,255,0.05)]'
                                )}
                            >
                                <signal.icon
                                    size={isCompact ? 16 : 20}
                                    style={{ color: signal.color }}
                                />
                            </div>
                            <div className="flex flex-col">
                                <span
                                    className={cn(
                                        'font-semibold',
                                        isCompact ? 'text-sm' : 'text-base',
                                        !signal.isPremium && 'text-white'
                                    )}
                                    style={signal.isPremium ? goldGradientStyle : undefined}
                                >
                                    {signal.label}
                                </span>
                                {!isCompact && (
                                    <span className="text-xs text-[rgba(255,255,255,0.6)]">
                                        {signal.sublabel}
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    ))}

                    {/* Verified Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.5 }}
                        className={cn(
                            'hidden md:flex items-center gap-2',
                            'px-3 py-1.5 rounded-full',
                            'bg-green-500/10 border border-green-500/20'
                        )}
                    >
                        <CheckCircle size={14} className="text-green-400" />
                        <span className="text-sm font-medium text-green-400">
                            Verified Business
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default TrustBar;
