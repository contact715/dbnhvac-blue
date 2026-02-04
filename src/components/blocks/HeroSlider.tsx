'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Star, Shield, CheckCircle, Phone, Clock, Crown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { HERO_SLIDES, GRADIENTS, RATINGS, CONTACT } from '@/lib/constants';
import { Button } from '../ui/Button';
import { heroTextReveal, heroSlideTransition, kenBurns } from '@/lib/animations';

// ═══════════════════════════════════════════════════════════════════
// HERO SLIDER COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

interface HeroSliderProps {
    autoPlayInterval?: number;
}

export function HeroSlider({ autoPlayInterval = 12000 }: HeroSliderProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [direction, setDirection] = useState(1);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    const slides = HERO_SLIDES;
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    // Auto-advance slides
    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setDirection(1);
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [isPlaying, autoPlayInterval, slides.length]);

    const goToSlide = useCallback((index: number) => {
        setDirection(index > currentSlide ? 1 : -1);
        setCurrentSlide(index);
    }, [currentSlide]);

    const goToPrev = useCallback(() => {
        setDirection(-1);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }, [slides.length]);

    const goToNext = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, [slides.length]);

    // Reset image loaded state when slide changes
    useEffect(() => {
        setImageLoaded(false);
        setImageFailed(false);
    }, [currentSlide]);

    const currentSlideData = slides[currentSlide];

    return (
        <section className="relative min-h-screen bg-[#060606] overflow-hidden">
            {/* Background Image with dark overlay */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    className="absolute inset-0"
                    variants={heroSlideTransition}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                >
                    {/* Image Background with Ken Burns effect */}
                    {!imageFailed && (
                        <motion.div
                            className="absolute inset-0"
                            variants={kenBurns}
                            initial="initial"
                            animate="animate"
                        >
                            <Image
                                src={currentSlideData.image}
                                alt={currentSlideData.headline.join(' ')}
                                fill
                                priority={currentSlide === 0}
                                quality={85}
                                className={cn(
                                    "object-cover transition-opacity duration-700",
                                    imageLoaded ? "opacity-40" : "opacity-0"
                                )}
                                onLoad={() => setImageLoaded(true)}
                                onError={() => setImageFailed(true)}
                                sizes="100vw"
                            />
                        </motion.div>
                    )}

                    {/* Gradient Fallback */}
                    <div
                        className={cn(
                            "absolute inset-0 transition-opacity duration-700",
                            (imageLoaded && !imageFailed) ? "opacity-0" : "opacity-100"
                        )}
                    >
                        <div
                            className="absolute inset-0"
                            style={{
                                background: `
                                    radial-gradient(ellipse at 30% 20%, rgba(125, 133, 151, 0.2) 0%, transparent 50%),
                                    radial-gradient(ellipse at 70% 80%, rgba(136, 125, 114, 0.15) 0%, transparent 50%),
                                    linear-gradient(135deg, #0a0a0a 0%, #060606 100%)
                                `
                            }}
                        />
                    </div>

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/60 via-[#060606]/40 to-[#060606]/80" />

                    {/* Gradient Glow Effects - Mega Menu Style */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-[#887D72]/10 to-transparent blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#7D8597]/10 rounded-full blur-[120px] pointer-events-none" />
                </motion.div>
            </AnimatePresence>

            {/* Main Content Container - Mega Menu Style */}
            <div className="relative z-10 min-h-screen flex items-center px-6 md:px-8 pt-[100px] pb-16">
                <div className="w-full max-w-[1600px] mx-auto">
                    {/* Main Card - Mega Menu Style Container */}
                    <motion.div
                        className={cn(
                            'relative rounded-3xl overflow-hidden',
                            'bg-[#0a0a0a]/80 backdrop-blur-xl',
                            'border border-[rgba(255,255,255,0.08)]',
                            'shadow-[0_30px_100px_-12px_rgba(0,0,0,0.9),0_10px_40px_rgba(136,125,114,0.1)]'
                        )}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    >
                        {/* Top Accent Line */}
                        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#887D72]/50 to-transparent" />

                        {/* Gradient Glow Effect */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-to-b from-[#887D72]/15 to-transparent blur-[80px] pointer-events-none" />

                        <div className="relative flex flex-col lg:flex-row">
                            {/* Left Side - Main Content */}
                            <div className="flex-1 p-8 md:p-12 lg:p-16">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={`content-${currentSlide}`}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {/* Badge - Mega Menu Style */}
                                        <motion.div
                                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                            </span>
                                            <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                                {currentSlideData.tagline}
                                            </span>
                                        </motion.div>

                                        {/* Headline */}
                                        <motion.h1
                                            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase text-white leading-[0.95] mb-6"
                                            style={{ letterSpacing: '0.02em' }}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {currentSlideData.headline.map((line, index) => (
                                                <span key={index} className="block" style={{ letterSpacing: index === 0 ? '0.04em' : '0.02em' }}>
                                                    {line}
                                                </span>
                                            ))}
                                        </motion.h1>

                                        {/* Description */}
                                        <motion.p
                                            className="text-sm sm:text-base md:text-lg text-[rgba(255,255,255,0.6)] max-w-xl mb-8 leading-relaxed whitespace-pre-line"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {currentSlideData.description}
                                        </motion.p>

                                        {/* CTAs */}
                                        <motion.div
                                            className="flex flex-wrap items-center gap-4 mb-8"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {/* Primary CTA - Gradient Button */}
                                            <a
                                                href="/contact"
                                                className={cn(
                                                    "group inline-flex items-center gap-3 px-8 py-4 rounded-[12px]",
                                                    "bg-gradient-to-r from-[#887D72] to-[#7D8597]",
                                                    "hover:from-[#9a8f84] hover:to-[#8e95a6]",
                                                    "text-white font-bold text-base uppercase tracking-wider",
                                                    "shadow-[0_4px_16px_rgba(136,125,114,0.3)]",
                                                    "hover:shadow-[0_8px_24px_rgba(136,125,114,0.4)]",
                                                    "transform hover:-translate-y-1 transition-all duration-300 ease-out",
                                                    "border border-[rgba(255,255,255,0.15)]"
                                                )}
                                            >
                                                <span>Get Free Estimate</span>
                                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                            </a>

                                            {/* Secondary CTA */}
                                            <a
                                                href={`tel:${CONTACT.phoneRaw}`}
                                                className={cn(
                                                    "inline-flex items-center gap-3 px-6 py-4 rounded-[12px]",
                                                    "bg-[rgba(255,255,255,0.05)]",
                                                    "hover:bg-[rgba(255,255,255,0.08)]",
                                                    "text-white font-semibold text-base",
                                                    "border border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.2)]",
                                                    "transition-all duration-300 ease-out"
                                                )}
                                            >
                                                <Phone size={18} />
                                                <span>{CONTACT.phone}</span>
                                            </a>
                                        </motion.div>

                                        {/* Trust Points - Card Style */}
                                        <motion.div
                                            className="flex flex-wrap items-center gap-4"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {[
                                                { icon: CheckCircle, text: 'Same-Day Service', color: 'green' },
                                                { icon: Clock, text: '24/7 Emergency', color: 'orange' },
                                                { icon: Shield, text: 'Licensed & Insured', color: 'blue' },
                                            ].map((item, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.1)] transition-all duration-300"
                                                >
                                                    <div className={cn(
                                                        "w-6 h-6 rounded-full flex items-center justify-center",
                                                        item.color === 'green' && "bg-green-500/15",
                                                        item.color === 'orange' && "bg-orange-500/15",
                                                        item.color === 'blue' && "bg-blue-500/15"
                                                    )}>
                                                        <item.icon className={cn(
                                                            "w-3.5 h-3.5",
                                                            item.color === 'green' && "text-green-400",
                                                            item.color === 'orange' && "text-orange-400",
                                                            item.color === 'blue' && "text-blue-400"
                                                        )} />
                                                    </div>
                                                    <span className="text-sm font-medium text-[rgba(255,255,255,0.8)]">{item.text}</span>
                                                </div>
                                            ))}
                                        </motion.div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Right Side - Rating Card (Mega Menu Featured Style) */}
                            <div className="w-full lg:w-[380px] relative bg-[#0f0f0f] border-t lg:border-t-0 lg:border-l border-[rgba(255,255,255,0.08)]">
                                {/* Subtle glow */}
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#887D72]/10 rounded-full blur-[60px]" />

                                <div className="relative p-8">
                                    {/* Badge */}
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6">
                                        <Crown size={14} className="text-[#887D72]" />
                                        <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                            Trusted
                                        </span>
                                    </div>

                                    {/* Big Rating */}
                                    <div className="flex items-baseline gap-2 mb-4">
                                        <span className="font-heading text-6xl text-white">{RATINGS.aggregate}</span>
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={18} className="text-[#c5a059] fill-[#c5a059]" />
                                            ))}
                                        </div>
                                    </div>

                                    <p className="text-base text-[rgba(255,255,255,0.6)] mb-6">
                                        Average rating from {totalReviews.toLocaleString()}+ verified customer reviews
                                    </p>

                                    {/* Platform Ratings */}
                                    <div className="space-y-3 mb-6">
                                        {[
                                            { name: 'Google', rating: RATINGS.google.rating, count: RATINGS.google.count, color: '#4285F4' },
                                            { name: 'Facebook', rating: RATINGS.facebook.rating, count: RATINGS.facebook.count, color: '#1877F2' },
                                            { name: 'Yelp', rating: RATINGS.yelp.rating, count: RATINGS.yelp.count, color: '#FF1A1A' },
                                        ].map((platform, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center justify-between p-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                                                        style={{ backgroundColor: `${platform.color}20` }}
                                                    >
                                                        <span className="text-xs font-bold" style={{ color: platform.color }}>
                                                            {platform.name[0]}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm font-medium text-white">{platform.name}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Star size={14} className="text-[#c5a059] fill-[#c5a059]" />
                                                    <span className="text-sm text-white font-semibold">{platform.rating}</span>
                                                    <span className="text-xs text-[rgba(255,255,255,0.4)]">({platform.count})</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA */}
                                    <a
                                        href="/reviews"
                                        className={cn(
                                            'flex items-center justify-center gap-2 w-full py-3 px-4 rounded-[12px]',
                                            'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                            'text-white text-sm font-semibold',
                                            'shadow-[0_4px_12px_rgba(136,125,114,0.25)]',
                                            'hover:shadow-[0_6px_16px_rgba(136,125,114,0.35)]',
                                            'transform hover:-translate-y-0.5',
                                            'transition-all duration-300 ease-out'
                                        )}
                                    >
                                        <span>Read Reviews</span>
                                        <ArrowRight size={14} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Bar - Slide Controls */}
                        <div className="relative px-8 md:px-12 lg:px-16 py-5 bg-gradient-to-r from-[rgba(136,125,114,0.05)] via-[rgba(255,255,255,0.02)] to-[rgba(125,133,151,0.05)] border-t border-[rgba(255,255,255,0.08)]">
                            <div className="flex items-center justify-between">
                                {/* Pagination Dots */}
                                <div className="flex items-center gap-2">
                                    {slides.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => goToSlide(index)}
                                            className={cn(
                                                'w-2.5 h-2.5 rounded-full transition-all duration-300',
                                                index === currentSlide
                                                    ? 'bg-[#887D72] scale-110'
                                                    : 'bg-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.5)]'
                                            )}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>

                                {/* Progress indicator */}
                                <div className="hidden sm:flex items-center gap-3 text-sm text-[rgba(255,255,255,0.5)]">
                                    <span className="font-semibold text-white">{String(currentSlide + 1).padStart(2, '0')}</span>
                                    <div className="w-12 h-[2px] bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-[#887D72]"
                                            initial={{ width: '0%' }}
                                            animate={{ width: '100%' }}
                                            transition={{
                                                duration: autoPlayInterval / 1000,
                                                ease: 'linear',
                                            }}
                                            key={currentSlide}
                                        />
                                    </div>
                                    <span>{String(slides.length).padStart(2, '0')}</span>
                                </div>

                                {/* Navigation Arrows */}
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300"
                                        aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                                    >
                                        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                                    </button>
                                    <button
                                        onClick={goToPrev}
                                        className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300"
                                        aria-label="Previous slide"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={goToNext}
                                        className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300"
                                        aria-label="Next slide"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default HeroSlider;
