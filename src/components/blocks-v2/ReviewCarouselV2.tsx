'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { REVIEWS } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// REVIEW CAROUSEL V2 — White Card Style
// Clean white cards with customer photos and quotes
// ═══════════════════════════════════════════════════════════════════

interface ReviewCarouselV2Props {
    autoPlayInterval?: number;
    showHeader?: boolean;
    className?: string;
}

const platformColors: Record<string, string> = {
    Google: '#4285F4',
    Yelp: '#FF1A1A',
    Facebook: '#1877F2',
};

export function ReviewCarouselV2({
    autoPlayInterval = 6000,
    showHeader = true,
    className,
}: ReviewCarouselV2Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const reviews = REVIEWS;

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % reviews.length);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [autoPlayInterval, reviews.length, isPaused]);

    const goToPrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }, [reviews.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, [reviews.length]);

    const currentReview = reviews[currentIndex];

    return (
        <section className={cn('py-16 md:py-24 bg-[#f8f9fa]', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                {showHeader && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#887D72]/10 text-[#887D72] text-sm font-medium mb-4">
                            Customer Reviews
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5a6270] mb-4">
                            What Our Clients Say
                        </h2>
                        <p className="text-lg text-[#7D8597] max-w-2xl mx-auto">
                            Hear from thousands of satisfied NYC homeowners.
                        </p>
                    </motion.div>
                )}

                {/* Review Card */}
                <div
                    className="relative max-w-4xl mx-auto"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className={cn(
                        'bg-white rounded-2xl p-8 md:p-12',
                        'shadow-xl shadow-black/5',
                        'border border-gray-100'
                    )}>
                        {/* Quote Icon */}
                        <div className="mb-6">
                            <div className="w-14 h-14 rounded-xl bg-[#887D72] flex items-center justify-center">
                                <Quote size={28} className="text-white" />
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Stars */}
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={24}
                                            className={cn(
                                                i < currentReview.rating
                                                    ? 'text-[#c5a059] fill-[#c5a059]'
                                                    : 'text-gray-200'
                                            )}
                                        />
                                    ))}
                                </div>

                                {/* Quote Text */}
                                <blockquote className="text-xl md:text-2xl text-[#5a6270] leading-relaxed mb-8">
                                    &ldquo;{currentReview.text}&rdquo;
                                </blockquote>

                                {/* Author */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        {/* Avatar */}
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center">
                                            <span className="text-xl font-bold text-white">
                                                {currentReview.name.charAt(0)}
                                            </span>
                                        </div>

                                        {/* Info */}
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-[#5a6270]">
                                                    {currentReview.name}
                                                </span>
                                                {currentReview.verified && (
                                                    <BadgeCheck size={18} className="text-green-500" />
                                                )}
                                            </div>
                                            <div className="text-sm text-[#7D8597]">
                                                {currentReview.location}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Source Badge */}
                                    <div
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg"
                                        style={{ backgroundColor: `${platformColors[currentReview.source]}15` }}
                                    >
                                        <div
                                            className="w-6 h-6 rounded flex items-center justify-center text-white font-bold text-xs"
                                            style={{ backgroundColor: platformColors[currentReview.source] }}
                                        >
                                            {currentReview.source.charAt(0)}
                                        </div>
                                        <span className="text-sm font-medium text-[#5a6270]">
                                            via {currentReview.source}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={goToPrev}
                        className={cn(
                            'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2',
                            'w-12 h-12 rounded-full',
                            'bg-white shadow-lg shadow-black/10',
                            'flex items-center justify-center',
                            'text-[#5a6270] hover:text-[#887D72]',
                            'hover:scale-110',
                            'transition-all duration-200',
                            'hidden md:flex'
                        )}
                        aria-label="Previous review"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={goToNext}
                        className={cn(
                            'absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2',
                            'w-12 h-12 rounded-full',
                            'bg-white shadow-lg shadow-black/10',
                            'flex items-center justify-center',
                            'text-[#5a6270] hover:text-[#887D72]',
                            'hover:scale-110',
                            'transition-all duration-200',
                            'hidden md:flex'
                        )}
                        aria-label="Next review"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Navigation Dots */}
                <div className="flex items-center justify-center gap-2 mt-8">
                    {reviews.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={cn(
                                'h-2.5 rounded-full transition-all duration-300',
                                index === currentIndex
                                    ? 'w-8 bg-[#887D72]'
                                    : 'w-2.5 bg-[#7D8597]/30 hover:bg-[#7D8597]/50'
                            )}
                            aria-label={`Go to review ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ReviewCarouselV2;
