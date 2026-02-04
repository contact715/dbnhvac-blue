'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Clock, Award } from 'lucide-react';
import { cn } from '@/lib/cn';
import { RATINGS, CONTACT } from '@/lib/constants';
import { Container } from '../layout/Container';
import { staggerContainer, staggerItem } from '@/lib/animations';

// ═══════════════════════════════════════════════════════════════════
// TRUST BAR COMPONENT — Enterprise Design System
// ═══════════════════════════════════════════════════════════════════

interface TrustBarProps {
    variant?: 'default' | 'compact' | 'detailed';
    className?: string;
}

export function TrustBar({ variant = 'default', className }: TrustBarProps) {
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    if (variant === 'compact') {
        return (
            <div className={cn('py-4 bg-[rgba(0,0,0,0.2)]', className)}>
                <Container size="xl">
                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="text-[#c5a059] fill-[#c5a059]" />
                                ))}
                            </div>
                            <span className="text-white font-semibold">{RATINGS.aggregate}</span>
                            <span className="text-[rgba(255,255,255,0.6)]">({totalReviews.toLocaleString()} reviews)</span>
                        </div>
                        <span className="w-px h-4 bg-[rgba(255,255,255,0.2)]" />
                        <div className="flex items-center gap-2 text-[rgba(255,255,255,0.8)]">
                            <Shield size={14} className="text-green-400" />
                            <span>Licensed & Insured</span>
                        </div>
                        <span className="w-px h-4 bg-[rgba(255,255,255,0.2)]" />
                        <div className="flex items-center gap-2 text-[rgba(255,255,255,0.8)]">
                            <Clock size={14} className="text-[#887D72]" />
                            <span>24/7 Emergency Service</span>
                        </div>
                    </div>
                </Container>
            </div>
        );
    }

    return (
        <section className={cn('py-8 md:py-12 bg-[rgba(0,0,0,0.15)]', className)}>
            <Container size="xl">
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                >
                    {/* Aggregate Rating */}
                    <motion.div
                        className="flex flex-col items-center text-center"
                        variants={staggerItem}
                    >
                        <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} className="text-[#c5a059] fill-[#c5a059]" />
                            ))}
                        </div>
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                            {RATINGS.aggregate}
                        </div>
                        <div className="text-xs uppercase tracking-[0.15em] text-[rgba(255,255,255,0.55)]">
                            {totalReviews.toLocaleString()}+ Reviews
                        </div>
                    </motion.div>

                    {/* Google Rating */}
                    <motion.div
                        className="flex flex-col items-center text-center"
                        variants={staggerItem}
                    >
                        <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.08)] flex items-center justify-center mb-3">
                            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">
                            {RATINGS.google.rating}
                        </div>
                        <div className="text-xs uppercase tracking-[0.15em] text-[rgba(255,255,255,0.55)]">
                            Google ({RATINGS.google.count.toLocaleString()})
                        </div>
                    </motion.div>

                    {/* Yelp Rating */}
                    <motion.div
                        className="flex flex-col items-center text-center"
                        variants={staggerItem}
                    >
                        <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.08)] flex items-center justify-center mb-3">
                            <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#FF1A1A]" fill="currentColor">
                                <path d="M20.16 12.594l-4.995 1.433c-.96.276-1.74-.8-1.176-1.63l2.905-4.308a1.072 1.072 0 0 1 1.596-.206 9.194 9.194 0 0 1 2.364 3.252 1.073 1.073 0 0 1-.694 1.46zm-3.397 5.206l-4.31-2.794c-.84-.544-.52-1.822.483-1.928l5.152-.55a1.073 1.073 0 0 1 1.145.867 9.157 9.157 0 0 1-.298 3.97c-.202.55-.77.89-1.333.77a1.055 1.055 0 0 1-.84-.335zm-5.59.24l1.032-5.07c.202-.988 1.476-1.19 1.924-.305l2.3 4.535c.24.477.087 1.058-.37 1.36a9.165 9.165 0 0 1-3.807 1.466c-.57.065-1.108-.284-1.215-.853a1.057 1.057 0 0 1 .136-.733zM7.91 5.47l3.06 4.24c.598.83-.082 1.952-1.023 1.69L4.9 9.85a1.073 1.073 0 0 1-.64-1.48 9.177 9.177 0 0 1 2.64-3.41c.44-.356 1.076-.298 1.45.1.112.12.2.26.26.41zm.49 12.14l.48-5.136c.093-1 1.398-1.33 1.97-.498l2.94 4.27c.306.445.212 1.053-.213 1.392a9.178 9.178 0 0 1-3.61 1.874c-.563.124-1.127-.2-1.28-.755a1.054 1.054 0 0 1-.013-.377l.725.23z"/>
                            </svg>
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">
                            {RATINGS.yelp.rating}
                        </div>
                        <div className="text-xs uppercase tracking-[0.15em] text-[rgba(255,255,255,0.55)]">
                            Yelp ({RATINGS.yelp.count.toLocaleString()})
                        </div>
                    </motion.div>

                    {/* License */}
                    <motion.div
                        className="flex flex-col items-center text-center"
                        variants={staggerItem}
                    >
                        <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.08)] flex items-center justify-center mb-3">
                            <Shield size={24} className="text-green-400" />
                        </div>
                        <div className="text-sm font-bold text-white mb-1">
                            Licensed & Insured
                        </div>
                        <div className="text-xs uppercase tracking-[0.15em] text-[rgba(255,255,255,0.55)]">
                            #{CONTACT.license}
                        </div>
                    </motion.div>
                </motion.div>
            </Container>
        </section>
    );
}

export default TrustBar;
