'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { heroCarouselData } from '@/lib/data/homeData';
import { RATINGS } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// HERO CAROUSEL COMPONENT
// Full-screen hero with auto-advancing slides
// ═══════════════════════════════════════════════════════════════════

export function HeroCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextSlide = () => {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % heroCarouselData.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + heroCarouselData.length) % heroCarouselData.length);
    };

    const goToSlide = (index: number) => {
        setDirection(index > activeIndex ? 1 : -1);
        setActiveIndex(index);
    };

    const currentService = heroCarouselData[activeIndex];

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    // Auto-advance carousel
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setActiveIndex((prev) => (prev + 1) % heroCarouselData.length);
        }, 12000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative min-h-[100svh] pt-[100px] sm:pt-[120px] pb-4 bg-[#060606] overflow-hidden">
            {/* Full-screen Carousel */}
            <div className="absolute inset-0">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={activeIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: 'spring', stiffness: 300, damping: 30 },
                            opacity: { duration: 0.4 },
                        }}
                        className="absolute inset-0"
                    >
                        {/* Background Image or Video */}
                        <div className="absolute inset-0 overflow-hidden">
                            {heroCarouselData[activeIndex].video ? (
                                <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
                                    {/* Fallback image while video loads */}
                                    <img
                                        src={heroCarouselData[activeIndex].image}
                                        alt=""
                                        className="absolute inset-0 w-full h-full object-cover"
                                        aria-hidden="true"
                                    />
                                    <iframe
                                        key={`video-${activeIndex}`}
                                        src={heroCarouselData[activeIndex].video}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        loading="eager"
                                        className="absolute top-1/2 left-1/2 pointer-events-none"
                                        style={{
                                            border: 'none',
                                            width: '177.78vh',
                                            height: '100vh',
                                            minWidth: '100vw',
                                            minHeight: '56.25vw',
                                            transform: 'translate(-50%, -50%)',
                                        }}
                                        title={`${heroCarouselData[activeIndex].title} video background`}
                                    />
                                </div>
                            ) : (
                                <img
                                    src={heroCarouselData[activeIndex].image}
                                    alt={`${heroCarouselData[activeIndex].title} - ${heroCarouselData[activeIndex].subtitle}`}
                                    className="w-full h-full object-cover"
                                />
                            )}
                            {/* Gradients */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#060606] via-[rgba(6,6,6,0.8)] to-[rgba(6,6,6,0.3)]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[rgba(6,6,6,0.4)] to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/60 via-transparent to-transparent" />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Content */}
            <div className="relative z-10 min-h-[calc(100svh-100px)] sm:min-h-[calc(100svh-120px)] flex flex-col">
                {/* Main Content */}
                <div className="flex-1 flex items-center pt-8 sm:pt-16 lg:pt-20">
                    <div className="max-w-[1600px] mx-auto px-6 md:px-8 w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="max-w-4xl"
                            >
                                {/* Small Label */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="flex items-center gap-3 mb-6"
                                >
                                    <div
                                        className="w-12 h-[2px]"
                                        style={{ backgroundColor: currentService.color }}
                                    />
                                    <span className="text-sm font-semibold tracking-[0.2em] uppercase" style={{ color: currentService.color }}>
                                        {currentService.title}
                                    </span>
                                </motion.div>

                                {/* Main Headline - Large and Bold */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading uppercase text-white leading-[1] sm:leading-[0.95] tracking-tight mb-4 sm:mb-6 md:mb-8"
                                >
                                    {currentService.headlineWhite}{' '}
                                    <span className="bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                        {currentService.headlineAccent}
                                    </span>
                                </motion.h1>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-base sm:text-lg md:text-xl text-white/60 mb-6 sm:mb-8 md:mb-10 max-w-2xl leading-relaxed"
                                >
                                    {currentService.description}
                                </motion.p>

                                {/* Features as minimal list */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="flex flex-wrap gap-x-4 sm:gap-x-8 gap-y-2 sm:gap-y-3 mb-6 sm:mb-8 md:mb-10"
                                >
                                    {currentService.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <div
                                                className="w-1.5 h-1.5 rounded-full"
                                                style={{ backgroundColor: currentService.color }}
                                            />
                                            <span className="text-sm sm:text-base text-white/80 font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </motion.div>

                                {/* CTA Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
                                >
                                    <Link
                                        href="#"
                                        className="group inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[48px] sm:min-h-[56px] px-6 sm:px-10 py-3 sm:py-4 rounded-[12px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-sm sm:text-sm text-white bg-gradient-to-r from-[#887D72] to-[#7D8597] hover:from-[#9a8f84] hover:to-[#8e95a6] shadow-[0_4px_16px_rgba(136,125,114,0.25)] hover:shadow-[0_8px_24px_rgba(136,125,114,0.35)] transition-all duration-300"
                                    >
                                        <span>Learn More</span>
                                        <ArrowRight size={14} className="sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                    <Link
                                        href="#"
                                        className="group inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[48px] sm:min-h-[56px] px-6 sm:px-10 py-3 sm:py-4 rounded-[12px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-sm sm:text-sm text-white bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.2)] backdrop-blur-md hover:bg-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.3)] transition-all duration-300"
                                    >
                                        <Phone size={14} className="sm:w-4 sm:h-4" />
                                        <span>Get Quote</span>
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Bottom Bar - Category Tabs + Trust Ratings */}
                <div className="relative z-20">
                    {/* Minimal Category Tabs */}
                    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 pb-4 sm:pb-8">
                        <div
                            role="tablist"
                            aria-label="Service categories"
                            className="flex items-center justify-center gap-4 sm:gap-8 lg:gap-12 overflow-x-auto pb-2 scrollbar-hide"
                        >
                            {heroCarouselData.map((service, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <button
                                        key={service.id}
                                        role="tab"
                                        aria-selected={isActive}
                                        aria-controls={`hero-panel-${service.id}`}
                                        id={`hero-tab-${service.id}`}
                                        onClick={() => goToSlide(idx)}
                                        className="group relative py-2 min-h-[44px] flex-shrink-0"
                                    >
                                        <span className={`text-sm sm:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                                            isActive
                                                ? 'text-white'
                                                : 'text-white/40 hover:text-white/70'
                                        }`}>
                                            {service.title}
                                        </span>
                                        {/* Underline indicator */}
                                        <motion.div
                                            className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                                            initial={false}
                                            animate={{
                                                scaleX: isActive ? 1 : 0,
                                                opacity: isActive ? 1 : 0,
                                            }}
                                            transition={{ duration: 0.3 }}
                                            style={{ backgroundColor: service.color }}
                                            aria-hidden="true"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Trust Ratings */}
                    <TrustRatingsBar />
                </div>

                {/* Navigation Arrows */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none z-20">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={prevSlide}
                        aria-label="Previous slide"
                        className="pointer-events-auto w-14 h-14 rounded-full bg-[rgba(0,0,0,0.4)] hover:bg-[rgba(0,0,0,0.6)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300"
                    >
                        <ChevronLeft size={28} />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="pointer-events-auto w-14 h-14 rounded-full bg-[rgba(0,0,0,0.4)] hover:bg-[rgba(0,0,0,0.6)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300"
                    >
                        <ChevronRight size={28} />
                    </motion.button>
                </div>
            </div>
        </section>
    );
}

// ═══════════════════════════════════════════════════════════════════
// TRUST RATINGS BAR COMPONENT
// ═══════════════════════════════════════════════════════════════════

function TrustRatingsBar() {
    return (
        <div className="max-w-[1600px] mx-auto px-6 md:px-8 py-8 md:py-10">
            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-4">
                {/* Left - Aggregate Rating */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    <span
                        className="font-heading text-6xl md:text-7xl leading-none"
                        style={{
                            background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        {RATINGS.aggregate.toString().replace('.', ',')}
                    </span>
                    <div className="text-white">
                        <div className="text-base md:text-lg font-medium leading-tight">
                            Average Trust Rating Among Our
                        </div>
                        <div className="text-base md:text-lg font-medium">
                            Customers
                        </div>
                    </div>
                </div>

                {/* Right - Platform Ratings */}
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-12 lg:gap-20">
                    <RatingCard platform="Facebook" icon="facebook" rating={RATINGS.facebook.rating} count={RATINGS.facebook.count} />
                    <div className="hidden lg:block h-14 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                    <RatingCard platform="Google" icon="google" rating={RATINGS.google.rating} count={RATINGS.google.count} />
                    <div className="hidden lg:block h-14 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                    <RatingCard platform="Yelp" icon="yelp" rating={RATINGS.yelp.rating} count={RATINGS.yelp.count} />
                </div>
            </div>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════════
// RATING CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════

interface RatingCardProps {
    platform: string;
    icon: 'facebook' | 'google' | 'yelp';
    rating: number;
    count: number;
}

function RatingCard({ platform, icon, rating, count }: RatingCardProps) {
    const iconBgColors = {
        facebook: '#1877F2',
        google: 'white',
        yelp: '#FF1A1A',
    };

    return (
        <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-1">
                <div
                    className="w-11 h-11 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: iconBgColors[icon] }}
                >
                    <PlatformIcon icon={icon} />
                </div>
                <div>
                    <div className="font-semibold text-white text-base">{platform}</div>
                    <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <GoldStar key={i} id={`${icon}-${i}`} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="text-sm text-white/70 underline underline-offset-2 cursor-pointer hover:text-white">
                {rating} Rating from {count.toLocaleString()} Reviews
            </div>
        </div>
    );
}

function PlatformIcon({ icon }: { icon: 'facebook' | 'google' | 'yelp' }) {
    if (icon === 'facebook') {
        return (
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
        );
    }

    if (icon === 'google') {
        return (
            <svg viewBox="0 0 24 24" className="w-5 h-5">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
            <path d="M20.16 12.594l-4.995 1.433c-.96.276-1.94-.8-1.664-1.833l1.433-4.995c.276-.96 1.44-1.17 1.98-.356l3.562 3.562c.54.54.33 1.704-.316 2.19zm-5.473 5.473l1.433-4.995c.276-.96-.8-1.94-1.833-1.664l-4.995 1.433c-.96.276-1.17 1.44-.356 1.98l3.562 3.562c.54.54 1.704.33 2.19-.316z"/>
        </svg>
    );
}

function GoldStar({ id }: { id: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <defs>
                <linearGradient id={`goldGradient-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c5a059" />
                    <stop offset="50%" stopColor="#fef1b3" />
                    <stop offset="100%" stopColor="#c5a059" />
                </linearGradient>
            </defs>
            <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={`url(#goldGradient-${id})`}
            />
        </svg>
    );
}

export default HeroCarousel;
