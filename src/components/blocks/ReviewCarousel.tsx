'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, MessageSquare, BadgeCheck, ExternalLink, Crown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { REVIEWS, RATINGS } from '@/lib/constants';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// REVIEW CAROUSEL COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

interface ReviewCarouselProps {
    autoPlayInterval?: number;
    showHeader?: boolean;
    className?: string;
}

const platformColors: Record<string, string> = {
    Google: '#4285F4',
    Yelp: '#FF1A1A',
    Facebook: '#1877F2',
};

const platformLogos: Record<string, string> = {
    Google: 'G',
    Yelp: 'Y',
    Facebook: 'f',
};

export function ReviewCarousel({
    autoPlayInterval = 6000,
    showHeader = true,
    className,
}: ReviewCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const reviews = REVIEWS;
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    // Auto-advance
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % reviews.length);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [autoPlayInterval, reviews.length, isPaused]);

    const goToPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }, [reviews.length]);

    const goToNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, [reviews.length]);

    const currentReview = reviews[currentIndex];

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 80 : -80,
            opacity: 0,
            scale: 0.95,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 80 : -80,
            opacity: 0,
            scale: 0.95,
        }),
    };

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
                            <div className="text-center mb-10">
                                {/* Badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6"
                                >
                                    <MessageSquare size={14} className="text-[#887D72]" />
                                    <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                        Customer Reviews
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
                                    <span className="block">Trusted by</span>
                                    <span className="block bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                        Thousands
                                    </span>
                                </motion.h2>

                                {/* Rating Summary */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
                                >
                                    {/* Main Rating */}
                                    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    className="text-[#c5a059] fill-[#c5a059]"
                                                />
                                            ))}
                                        </div>
                                        <div className="w-px h-6 bg-[rgba(255,255,255,0.1)]" />
                                        <div>
                                            <span className="text-xl font-bold text-white">{RATINGS.aggregate}</span>
                                            <span className="text-sm text-[rgba(255,255,255,0.5)] ml-1">/ 5.0</span>
                                        </div>
                                    </div>

                                    {/* Platform Stats */}
                                    <div className="flex items-center gap-3">
                                        {[
                                            { name: 'Google', rating: RATINGS.google.rating, count: RATINGS.google.count },
                                            { name: 'Yelp', rating: RATINGS.yelp.rating, count: RATINGS.yelp.count },
                                            { name: 'Facebook', rating: RATINGS.facebook.rating, count: RATINGS.facebook.count },
                                        ].map((platform) => (
                                            <div
                                                key={platform.name}
                                                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                            >
                                                <div
                                                    className="w-6 h-6 rounded flex items-center justify-center text-white font-bold text-xs"
                                                    style={{ backgroundColor: platformColors[platform.name] }}
                                                >
                                                    {platformLogos[platform.name]}
                                                </div>
                                                <span className="text-sm font-semibold text-white">{platform.rating}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        )}

                        {/* Review Cards Container */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                        >
                            {/* Main Review Card */}
                            <div className="relative max-w-4xl mx-auto">
                                <div
                                    className={cn(
                                        'relative rounded-xl overflow-hidden',
                                        'bg-[rgba(255,255,255,0.03)]',
                                        'border border-[rgba(255,255,255,0.06)]'
                                    )}
                                >
                                    {/* Platform Indicator */}
                                    <div
                                        className="absolute top-0 left-0 right-0 h-1"
                                        style={{
                                            background: `linear-gradient(90deg, transparent, ${platformColors[currentReview.source]}, transparent)`,
                                        }}
                                    />

                                    <div className="p-6 md:p-10">
                                        <AnimatePresence mode="wait" custom={direction}>
                                            <motion.div
                                                key={currentIndex}
                                                custom={direction}
                                                variants={slideVariants}
                                                initial="enter"
                                                animate="center"
                                                exit="exit"
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 300,
                                                    damping: 30,
                                                }}
                                            >
                                                {/* Quote Icon */}
                                                <div className="mb-6">
                                                    <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-[0_4px_12px_rgba(136,125,114,0.25)]">
                                                        <Quote size={24} className="text-white" />
                                                    </div>
                                                </div>

                                                {/* Stars */}
                                                <div className="flex items-center gap-1 mb-4">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            size={20}
                                                            className={cn(
                                                                'transition-colors duration-300',
                                                                i < currentReview.rating
                                                                    ? 'text-[#c5a059] fill-[#c5a059]'
                                                                    : 'text-[rgba(255,255,255,0.2)]'
                                                            )}
                                                        />
                                                    ))}
                                                </div>

                                                {/* Quote Text */}
                                                <blockquote className="text-lg md:text-xl lg:text-2xl text-white leading-relaxed mb-8 font-light">
                                                    &ldquo;{currentReview.text}&rdquo;
                                                </blockquote>

                                                {/* Author Section */}
                                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                                                    <div className="flex items-center gap-4">
                                                        {/* Avatar */}
                                                        <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center">
                                                            <span className="text-lg font-bold text-white">
                                                                {currentReview.name.charAt(0)}
                                                            </span>
                                                        </div>

                                                        {/* Info */}
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-semibold text-white">
                                                                    {currentReview.name}
                                                                </span>
                                                                {currentReview.verified && (
                                                                    <BadgeCheck size={16} className="text-green-400" />
                                                                )}
                                                            </div>
                                                            <div className="text-sm text-[rgba(255,255,255,0.5)]">
                                                                {currentReview.location}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Project & Source */}
                                                    <div className="flex items-center gap-3">
                                                        {currentReview.project && (
                                                            <div className="px-3 py-1.5 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)]">
                                                                <span className="text-sm font-medium text-[#c4b5a5]">
                                                                    {currentReview.project}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div
                                                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                                                            style={{ backgroundColor: `${platformColors[currentReview.source]}20` }}
                                                        >
                                                            <div
                                                                className="w-5 h-5 rounded flex items-center justify-center text-white font-bold text-xs"
                                                                style={{ backgroundColor: platformColors[currentReview.source] }}
                                                            >
                                                                {platformLogos[currentReview.source]}
                                                            </div>
                                                            <span className="text-sm font-medium text-white">
                                                                {currentReview.source}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                </div>

                                {/* Navigation Arrows - Desktop */}
                                <button
                                    onClick={goToPrev}
                                    className={cn(
                                        'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2',
                                        'w-10 h-10 rounded-xl',
                                        'bg-[#0a0a0a] border border-[rgba(255,255,255,0.08)]',
                                        'flex items-center justify-center text-white',
                                        'hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)]',
                                        'transition-all duration-300',
                                        'hidden md:flex'
                                    )}
                                    aria-label="Previous review"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    onClick={goToNext}
                                    className={cn(
                                        'absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2',
                                        'w-10 h-10 rounded-xl',
                                        'bg-[#0a0a0a] border border-[rgba(255,255,255,0.08)]',
                                        'flex items-center justify-center text-white',
                                        'hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)]',
                                        'transition-all duration-300',
                                        'hidden md:flex'
                                    )}
                                    aria-label="Next review"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>

                            {/* Navigation Dots & Mobile Arrows */}
                            <div className="flex items-center justify-center gap-4 mt-8">
                                {/* Mobile Prev */}
                                <button
                                    onClick={goToPrev}
                                    className="md:hidden w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)] flex items-center justify-center text-white"
                                    aria-label="Previous review"
                                >
                                    <ChevronLeft size={18} />
                                </button>

                                {/* Dots */}
                                <div className="flex items-center gap-2">
                                    {reviews.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setDirection(index > currentIndex ? 1 : -1);
                                                setCurrentIndex(index);
                                            }}
                                            className={cn(
                                                'h-1.5 rounded-full transition-all duration-300',
                                                index === currentIndex
                                                    ? 'w-8 bg-gradient-to-r from-[#887D72] to-[#7D8597]'
                                                    : 'w-4 bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.4)]'
                                            )}
                                            aria-label={`Go to review ${index + 1}`}
                                        />
                                    ))}
                                </div>

                                {/* Mobile Next */}
                                <button
                                    onClick={goToNext}
                                    className="md:hidden w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)] flex items-center justify-center text-white"
                                    aria-label="Next review"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-center mt-10 pt-8 border-t border-[rgba(255,255,255,0.06)]"
                        >
                            <p className="text-[rgba(255,255,255,0.45)] text-sm mb-6">
                                Join {totalReviews.toLocaleString()}+ satisfied customers across NYC
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                <a
                                    href="/contact"
                                    className={cn(
                                        'inline-flex items-center gap-2 py-3 px-6 rounded-[12px]',
                                        'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                        'hover:from-[#9a8f84] hover:to-[#8e95a6]',
                                        'text-white font-semibold text-sm uppercase tracking-wider',
                                        'shadow-[0_4px_12px_rgba(136,125,114,0.25)]',
                                        'hover:shadow-[0_6px_16px_rgba(136,125,114,0.35)]',
                                        'transform hover:-translate-y-0.5 transition-all duration-300 ease-out'
                                    )}
                                >
                                    <span>Get Your Free Estimate</span>
                                </a>
                                <a
                                    href="https://www.google.com/search?q=dbn+hvac+reviews"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        'inline-flex items-center gap-2 py-3 px-6 rounded-[12px]',
                                        'bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)]',
                                        'border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                        'text-white font-medium text-sm',
                                        'transition-all duration-300 ease-out'
                                    )}
                                >
                                    <span>Read All Reviews</span>
                                    <ExternalLink size={14} />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default ReviewCarousel;
