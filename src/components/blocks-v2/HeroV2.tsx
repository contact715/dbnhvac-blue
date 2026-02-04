'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, Star, Shield, Clock, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT, RATINGS } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// HERO V2 — Split Layout Corporate Style
// Clean design with image on right, content on left
// ═══════════════════════════════════════════════════════════════════

interface HeroV2Props {
    className?: string;
}

const trustPoints = [
    { icon: Shield, text: 'Licensed & Insured' },
    { icon: Clock, text: '24/7 Emergency Service' },
    { icon: CheckCircle, text: 'Satisfaction Guaranteed' },
];

export function HeroV2({ className }: HeroV2Props) {
    return (
        <section className={cn('relative bg-[#7D8597] overflow-hidden', className)}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.05)_75%)] bg-[length:60px_60px]" />
            </div>

            {/* Decorative Circles */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#887D72]/20 rounded-full blur-3xl" />

            <div className="relative max-w-[1440px] mx-auto px-6 md:px-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-80px)] py-16 lg:py-0">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
                        >
                            <span className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="text-[#c5a059] fill-[#c5a059]" />
                                ))}
                            </span>
                            <span className="text-white text-sm font-medium">
                                {RATINGS.aggregate} Rating • {RATINGS.google.count}+ Reviews
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                        >
                            Premium HVAC
                            <br />
                            <span className="text-white/90">Services for</span>
                            <br />
                            <span className="text-[#c4b5a5]">Your Home</span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg text-white/80 mb-8 max-w-lg"
                        >
                            Expert heating and cooling solutions for NYC apartments, condos, and brownstones.
                            Same-day service with certified technicians.
                        </motion.p>

                        {/* Trust Points */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-4 mb-8"
                        >
                            {trustPoints.map((point, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 text-white/90"
                                >
                                    <point.icon size={18} className="text-[#c4b5a5]" />
                                    <span className="text-sm font-medium">{point.text}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link
                                href="/contact"
                                className={cn(
                                    'inline-flex items-center gap-2',
                                    'px-8 py-4 rounded-xl',
                                    'bg-[#887D72] hover:bg-[#7a6f65]',
                                    'text-white font-semibold text-lg',
                                    'shadow-lg shadow-black/20',
                                    'hover:shadow-xl',
                                    'transform hover:-translate-y-1',
                                    'transition-all duration-300'
                                )}
                            >
                                <span>Get Free Estimate</span>
                                <ArrowRight size={20} />
                            </Link>
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className={cn(
                                    'inline-flex items-center gap-2',
                                    'px-8 py-4 rounded-xl',
                                    'bg-white hover:bg-gray-50',
                                    'text-[#5a6270] font-semibold text-lg',
                                    'shadow-lg shadow-black/10',
                                    'transform hover:-translate-y-1',
                                    'transition-all duration-300'
                                )}
                            >
                                <Phone size={20} />
                                <span>{CONTACT.phone}</span>
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="order-1 lg:order-2 relative"
                    >
                        <div className="relative">
                            {/* Main Image Card */}
                            <div className={cn(
                                'relative rounded-2xl overflow-hidden',
                                'bg-white/10 backdrop-blur-sm',
                                'shadow-2xl shadow-black/20'
                            )}>
                                {/* Placeholder for image - gradient background */}
                                <div className="aspect-[4/3] bg-gradient-to-br from-[#6b7383] to-[#5a6270] relative">
                                    {/* Pattern overlay */}
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.03)_25%,rgba(255,255,255,0.03)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.03)_75%)] bg-[length:4px_4px]" />

                                    {/* HVAC Icon/Illustration placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white/30">
                                            <div className="text-8xl mb-4">🏠</div>
                                            <div className="text-lg font-medium">Professional HVAC Services</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className={cn(
                                    'absolute -bottom-6 -left-6 md:-left-12',
                                    'bg-white rounded-xl p-4 md:p-6',
                                    'shadow-xl shadow-black/10'
                                )}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-[#887D72] flex items-center justify-center">
                                        <span className="text-2xl md:text-3xl font-bold text-white">15+</span>
                                    </div>
                                    <div>
                                        <div className="text-2xl md:text-3xl font-bold text-[#5a6270]">Years</div>
                                        <div className="text-sm text-[#7D8597]">Experience in NYC</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1 }}
                                className={cn(
                                    'absolute -top-4 -right-4 md:-right-8',
                                    'bg-[#887D72] text-white rounded-full',
                                    'px-4 py-2 md:px-6 md:py-3',
                                    'shadow-lg shadow-[#887D72]/30'
                                )}
                            >
                                <div className="text-center">
                                    <div className="text-xl md:text-2xl font-bold">5000+</div>
                                    <div className="text-xs uppercase tracking-wider opacity-80">Projects</div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path
                        d="M0 50L48 45.7C96 41.3 192 32.7 288 35.8C384 39 480 54 576 59.2C672 64.3 768 59.7 864 52.5C960 45.3 1056 35.7 1152 35.8C1248 36 1344 46 1392 50.8L1440 55.7V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z"
                        fill="white"
                        fillOpacity="0.1"
                    />
                </svg>
            </div>
        </section>
    );
}

export default HeroV2;
