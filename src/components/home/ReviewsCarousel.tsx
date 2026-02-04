'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// REVIEWS CAROUSEL COMPONENT
// Interactive carousel with working navigation
// ═══════════════════════════════════════════════════════════════════

interface Review {
    name: string;
    location: string;
    text: string;
    avatar: string;
    avatarBg: string;
    rating: number;
    source: 'google' | 'yelp';
}

const reviews: Review[] = [
    {
        name: 'Michael R.',
        location: 'Upper East Side',
        text: 'DBN installed a new Mitsubishi mini-split system in our brownstone. Professional team, clean work, and the system runs perfectly.',
        avatar: 'M',
        avatarBg: '#887D72',
        rating: 5,
        source: 'google',
    },
    {
        name: 'Sarah L.',
        location: 'Brooklyn Heights',
        text: 'Emergency repair at 2 AM and they had someone here within an hour. Fixed our AC before the summer heat wave. Absolute lifesavers!',
        avatar: 'S',
        avatarBg: '#7D8597',
        rating: 5,
        source: 'google',
    },
    {
        name: 'David K.',
        location: 'Manhattan',
        text: 'Best HVAC company in NYC. They replaced our entire system in a pre-war building with minimal disruption. Highly recommend!',
        avatar: 'D',
        avatarBg: '#c5a059',
        rating: 5,
        source: 'google',
    },
    {
        name: 'Jennifer M.',
        location: 'Queens',
        text: 'Fantastic service from start to finish. The technician explained everything and didn\'t try to upsell unnecessary services.',
        avatar: 'J',
        avatarBg: '#887D72',
        rating: 5,
        source: 'yelp',
    },
    {
        name: 'Robert T.',
        location: 'Bronx',
        text: 'Our commercial building needed a complete HVAC overhaul. DBN delivered on time and under budget. Professional and reliable.',
        avatar: 'R',
        avatarBg: '#7D8597',
        rating: 5,
        source: 'google',
    },
    {
        name: 'Amanda P.',
        location: 'Staten Island',
        text: 'Quick response time and fair pricing. They diagnosed the issue immediately and had it fixed same day. Will use again!',
        avatar: 'A',
        avatarBg: '#c5a059',
        rating: 5,
        source: 'yelp',
    },
];

const GoogleIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
);

const YelpIcon = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#FF1A1A">
        <path d="M20.16 12.73c-.07-.21-.27-.33-.48-.33h-3.52c-.35 0-.6.35-.47.68l1.63 4.13c.12.3.47.43.76.28l3.34-1.72c.25-.13.36-.44.24-.7l-1.5-2.34zm-5.24-4.66l2.1-3.59c.15-.26.06-.59-.2-.73l-3.36-1.7c-.29-.15-.64 0-.76.31l-1.58 4.15c-.13.33.12.68.47.68h3.06c.21 0 .4-.17.27-.12z"/>
    </svg>
);

interface ReviewsCarouselProps {
    className?: string;
    itemsPerView?: number;
}

export function ReviewsCarousel({ className, itemsPerView = 2 }: ReviewsCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const maxIndex = Math.max(0, reviews.length - itemsPerView);

    const handlePrev = useCallback(() => {
        setCurrentIndex(prev => Math.max(0, prev - 1));
    }, []);

    const handleNext = useCallback(() => {
        setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
    }, [maxIndex]);

    const visibleReviews = reviews.slice(currentIndex, currentIndex + itemsPerView);

    return (
        <div className={cn('relative', className)}>
            {/* Reviews Container */}
            <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4"
                    >
                        {visibleReviews.map((review, idx) => (
                            <div
                                key={`${review.name}-${currentIndex}-${idx}`}
                                className="flex-shrink-0 w-[300px] p-5 rounded-2xl bg-white hover:bg-white shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition-all duration-300"
                            >
                                {/* Header */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                                        style={{ backgroundColor: review.avatarBg }}
                                    >
                                        {review.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-[#5a6270] text-base">{review.name}</p>
                                        <p className="text-base text-[#5a6270]">{review.location}</p>
                                    </div>
                                    {review.source === 'google' ? <GoogleIcon /> : <YelpIcon />}
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-1 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={14}
                                            className={cn(
                                                i < review.rating
                                                    ? 'text-[#c5a059] fill-[#c5a059]'
                                                    : 'text-gray-600'
                                            )}
                                        />
                                    ))}
                                    <CheckCircle size={14} className="text-[#4285F4] ml-1" />
                                </div>

                                {/* Text */}
                                <p className="text-base text-[#5a6270] leading-relaxed line-clamp-4">
                                    {review.text}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="Previous reviews"
                className={cn(
                    'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4',
                    'w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg',
                    'flex items-center justify-center transition-all',
                    currentIndex === 0
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-[#5a6270] hover:text-[#887D72] hover:border-[rgba(136,125,114,0.3)]'
                )}
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                aria-label="Next reviews"
                className={cn(
                    'absolute right-0 top-1/2 -translate-y-1/2 translate-x-4',
                    'w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg',
                    'flex items-center justify-center transition-all',
                    currentIndex >= maxIndex
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-[#5a6270] hover:text-[#887D72] hover:border-[rgba(136,125,114,0.3)]'
                )}
            >
                <ChevronRight size={20} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Go to review set ${idx + 1}`}
                        className={cn(
                            'w-2 h-2 rounded-full transition-all',
                            idx === currentIndex
                                ? 'bg-[#887D72] w-6'
                                : 'bg-gray-300 hover:bg-gray-400'
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

export default ReviewsCarousel;
