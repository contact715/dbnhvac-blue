'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
    Phone,
    Clock,
    Shield,
    CheckCircle,
    Star,
    ArrowRight,
    ArrowLeft,
    Wind,
    Wrench,
    Building2,
    Home,
    Snowflake,
    Flame,
    Award,
    MapPin,
    Calendar,
    Zap,
    ThermometerSun,
    Thermometer,
    Fan,
    Settings,
    Gauge,
    Hospital,
    Factory,
    Store,
    Hotel,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    HelpCircle,
    DollarSign,
} from 'lucide-react';

// Layout Components
import { Header, Footer } from '@/components/layout';
import { HeaderV2, FooterV2 } from '@/components/layout-v2';
import { ContactForm } from '@/components/forms';
import { YouTubeBackgroundFacade, SectionBadge, SectionHeading, GradientText, Section } from '@/components/ui';
import { ReviewsCarousel, TrustBar, StickyMobileCTA } from '@/components/home';
import { CONTACT, RATINGS } from '@/lib/constants';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// ANIMATION VARIANTS
// ═══════════════════════════════════════════════════════════════════

const sectionHeaderVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const cardContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const slideInLeftVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const slideInRightVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const scaleInVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const listItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3,
        },
    },
};

// ═══════════════════════════════════════════════════════════════════
// HERO CAROUSEL DATA
// ═══════════════════════════════════════════════════════════════════

const heroCarouselData = [
    {
        id: 'residential',
        title: 'Residential',
        subtitle: 'Home Comfort Solutions',
        headlineWhite: 'Perfect Climate for',
        headlineAccent: 'Your Home',
        description: 'Complete HVAC solutions for your home. From central AC and heating systems to smart thermostats and indoor air quality improvements.',
        icon: Home,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
        video: 'https://www.youtube.com/embed/pFrSo2PMzfY?autoplay=1&mute=1&loop=1&playlist=pFrSo2PMzfY&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=9',
        features: ['Central AC & Heating', 'Mini-Split Systems', 'Smart Thermostats', 'Air Quality'],
        stats: { value: '5,000+', label: 'Homes Served' },
        href: '/residential',
        color: '#c5a059',
    },
    {
        id: 'commercial',
        title: 'Commercial',
        subtitle: 'Business Climate Control',
        headlineWhite: 'Climate Solutions for',
        headlineAccent: 'Business',
        description: 'Professional HVAC services for offices, retail, restaurants, and commercial buildings. Scalable solutions for any business size.',
        icon: Building2,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
        features: ['Office Buildings', 'Retail & Hospitality', 'VRF/VRV Systems', 'BMS Integration'],
        stats: { value: '500+', label: 'Businesses' },
        href: '/commercial',
        color: '#c5a059',
    },
    {
        id: 'maintenance',
        title: 'Maintenance',
        subtitle: 'Preventive Care Programs',
        headlineWhite: 'Keep Your',
        headlineAccent: 'Systems Running',
        description: 'Keep your systems running at peak efficiency with our maintenance plans. Regular tune-ups, priority service, and exclusive member discounts.',
        icon: Wrench,
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
        features: ['Annual Tune-Ups', 'Priority Service', '24/7 Support', '20% Savings'],
        stats: { value: '2,000+', label: 'Active Plans' },
        href: '/contact',
        color: '#c5a059',
    },
    {
        id: 'emergency',
        title: 'Emergency',
        subtitle: '24/7 Rapid Response',
        headlineWhite: "We're Here When",
        headlineAccent: 'You Need Us',
        description: 'HVAC emergencies don\'t wait, and neither do we. Our technicians are available around the clock for urgent repairs and system failures.',
        icon: Zap,
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80',
        features: ['Same-Day Service', '2-Hour Response', 'All Boroughs', 'Licensed Techs'],
        stats: { value: '<2hr', label: 'Avg Response' },
        href: '/contact',
        color: '#c5a059',
    },
];

// ═══════════════════════════════════════════════════════════════════
// HERO CAROUSEL COMPONENT
// ═══════════════════════════════════════════════════════════════════

function HeroCarousel() {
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
    const IconComponent = currentService.icon;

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

    // Auto-advance carousel - DISABLED
    // React.useEffect(() => {
    //     const timer = setInterval(() => {
    //         setDirection(1);
    //         setActiveIndex((prev) => (prev + 1) % heroCarouselData.length);
    //     }, 12000);
    //     return () => clearInterval(timer);
    // }, []);

    return (
        <section className="relative min-h-[100svh] pt-[100px] sm:pt-[120px] pb-4 bg-[#7D8597] overflow-hidden">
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
                        <div className="absolute inset-0">
                            {currentService.video ? (
                                <YouTubeBackgroundFacade
                                    videoId="dMS97LS5EZI"
                                    className="absolute inset-0 w-full h-full scale-[1.5]"
                                    startTime={0}
                                />
                            ) : (
                                <Image
                                    src={currentService.image}
                                    alt={currentService.title}
                                    fill
                                    sizes="100vw"
                                    className="object-cover"
                                    priority
                                />
                            )}
                            {/* Градиент снизу вверх - тёмный внизу, прозрачный вверху (видео видно) */}
                            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #3a4250 0%, rgba(58,66,80,0.9) 10%, rgba(58,66,80,0.7) 20%, rgba(58,66,80,0.5) 30%, rgba(58,66,80,0.3) 40%, rgba(58,66,80,0.15) 50%, rgba(58,66,80,0.1) 65%)' }} />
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
                                className="max-w-4xl bg-gradient-to-t from-[#3a4250]/90 via-[#3a4250]/60 to-[#3a4250]/10 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10"
                            >
                                {/* Small Label */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-lg bg-gradient-to-t from-[#3a4250]/40 via-[#3a4250]/20 to-[#3a4250]/10"
                                >
                                    <div
                                        className="w-10 h-[2px]"
                                        style={{ backgroundColor: currentService.color }}
                                    />
                                    <span className="text-sm font-bold tracking-[0.25em] uppercase" style={{ color: currentService.color }}>
                                        {currentService.title}
                                    </span>
                                </motion.div>

                                {/* Main Headline - Large and Bold */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading text-white leading-[1] sm:leading-[0.95] tracking-tight mb-4 sm:mb-6 md:mb-8 uppercase"
                                >
                                    {currentService.headlineWhite}{' '}
                                    <span className="bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">
                                        {currentService.headlineAccent}
                                    </span>
                                </motion.h1>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 md:mb-10 max-w-2xl leading-relaxed"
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
                                            <span className="text-sm sm:text-base text-white/90 font-medium">{feature}</span>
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
                                        className="group inline-flex items-center justify-center gap-2 sm:gap-3 min-h-[48px] sm:min-h-[56px] px-6 sm:px-10 py-3 sm:py-4 rounded-[12px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-sm sm:text-sm text-[#5a6270] bg-white hover:bg-[#f8f9fa] border border-gray-200 shadow-lg transition-all duration-300"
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
                    {/* Progress Bar Indicators */}
                    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 pb-4 sm:pb-8">
                        <div
                            role="tablist"
                            aria-label="Service categories"
                            className="flex items-center justify-center gap-2 sm:gap-3"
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
                                        className="relative h-[2px] w-12 sm:w-16 bg-white/20 rounded-full overflow-hidden cursor-pointer hover:bg-white/30 transition-colors"
                                    >
                                        {/* Progress fill */}
                                        {isActive && (
                                            <motion.div
                                                className="absolute inset-0 rounded-full origin-left"
                                                style={{ backgroundColor: '#c5a059' }}
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{
                                                    duration: 12,
                                                    ease: 'linear',
                                                }}
                                                key={`progress-${idx}-${activeIndex}`}
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Trust Ratings - Part of Dark Hero */}
                    <div className="max-w-[1600px] mx-auto px-6 md:px-8 py-8 md:py-10">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-4">
                            {/* Left - Aggregate Rating */}
                            <div className="flex items-center gap-4 flex-shrink-0">
                                <span
                                    className="font-heading text-7xl md:text-8xl leading-none"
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
                                {/* Facebook */}
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className="w-11 h-11 rounded-full bg-[#1877F2] flex items-center justify-center">
                                            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white text-base">Facebook</div>
                                            <div className="flex items-center gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                        <defs>
                                                            <linearGradient id={`goldGradient-fb2-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" stopColor="#c5a059" />
                                                                <stop offset="50%" stopColor="#fef1b3" />
                                                                <stop offset="100%" stopColor="#c5a059" />
                                                            </linearGradient>
                                                        </defs>
                                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={`url(#goldGradient-fb2-${i})`} />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-white/70 underline underline-offset-2 cursor-pointer hover:text-white">
                                        {RATINGS.facebook.rating} Rating from {RATINGS.facebook.count.toLocaleString()} Reviews
                                    </div>
                                </div>

                                {/* Divider 1 */}
                                <div className="hidden lg:block h-14 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />

                                {/* Google */}
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                                            <svg viewBox="0 0 24 24" className="w-5 h-5">
                                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white text-base">Google</div>
                                            <div className="flex items-center gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                        <defs>
                                                            <linearGradient id={`goldGradient-g2-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" stopColor="#c5a059" />
                                                                <stop offset="50%" stopColor="#fef1b3" />
                                                                <stop offset="100%" stopColor="#c5a059" />
                                                            </linearGradient>
                                                        </defs>
                                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={`url(#goldGradient-g2-${i})`} />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-white/70 underline underline-offset-2 cursor-pointer hover:text-white">
                                        {RATINGS.google.rating} Rating from {RATINGS.google.count.toLocaleString()} Reviews
                                    </div>
                                </div>

                                {/* Divider 2 */}
                                <div className="hidden lg:block h-14 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />

                                {/* Yelp */}
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className="w-11 h-11 rounded-full bg-[#FF1A1A] flex items-center justify-center">
                                            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                                                <path d="M20.16 12.594l-4.995 1.433c-.96.276-1.94-.8-1.664-1.833l1.433-4.995c.276-.96 1.44-1.17 1.98-.356l3.562 3.562c.54.54.33 1.704-.316 2.19zm-5.473 5.473l1.433-4.995c.276-.96-.8-1.94-1.833-1.664l-4.995 1.433c-.96.276-1.17 1.44-.356 1.98l3.562 3.562c.54.54 1.704.33 2.19-.316z"/>
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white text-base">Yelp</div>
                                            <div className="flex items-center gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                        <defs>
                                                            <linearGradient id={`goldGradient-y2-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                                <stop offset="0%" stopColor="#c5a059" />
                                                                <stop offset="50%" stopColor="#fef1b3" />
                                                                <stop offset="100%" stopColor="#c5a059" />
                                                            </linearGradient>
                                                        </defs>
                                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={`url(#goldGradient-y2-${i})`} />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-white/70 underline underline-offset-2 cursor-pointer hover:text-white">
                                        {RATINGS.yelp.rating} Rating from {RATINGS.yelp.count.toLocaleString()} Reviews
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none z-20">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={prevSlide}
                        className="pointer-events-auto w-14 h-14 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-[#5a6270] backdrop-blur-sm transition-all duration-300"
                    >
                        <ChevronLeft size={28} />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={nextSlide}
                        className="pointer-events-auto w-14 h-14 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-[#5a6270] backdrop-blur-sm transition-all duration-300"
                    >
                        <ChevronRight size={28} />
                    </motion.button>
                </div>
            </div>
        </section>
    );
}

// ═══════════════════════════════════════════════════════════════════
// SERVICES DATA - Enhanced with descriptions and images
// ═══════════════════════════════════════════════════════════════════

const residentialServicesData = [
    {
        title: 'Air Conditioning',
        description: 'Central AC, mini-splits, and window units for year-round comfort',
        icon: Snowflake,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=600&q=80'
    },
    {
        title: 'Heating Systems',
        description: 'Furnaces, boilers, and heat pumps to keep you warm all winter',
        icon: Flame,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80'
    },
    {
        title: 'Indoor Air Quality',
        description: 'Advanced filtration, humidifiers, and ventilation solutions',
        icon: Wind,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
    },
    {
        title: 'Smart Thermostats',
        description: 'Nest, Ecobee, and smart home climate integration',
        icon: Thermometer,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1567769541715-8c71fe49fd43?w=600&q=80'
    },
    {
        title: 'Emergency Repairs',
        description: '24/7 same-day service when you need it most',
        icon: Zap,
        highlight: true,
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80'
    },
    {
        title: 'Maintenance Plans',
        description: 'Preventive care to extend system life and save money',
        icon: Settings,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80'
    },
];

const commercialServicesData = [
    {
        title: 'Office Buildings',
        description: 'Climate solutions for Class A to boutique office spaces',
        icon: Building2,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'
    },
    {
        title: 'Retail & Hospitality',
        description: 'Custom HVAC for stores, restaurants, and hotels',
        icon: Store,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80'
    },
    {
        title: 'Healthcare Facilities',
        description: 'HEPA filtration, clean rooms, and compliance solutions',
        icon: Hospital,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80'
    },
    {
        title: 'Industrial Systems',
        description: 'Large-scale climate control for warehouses and factories',
        icon: Factory,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80'
    },
    {
        title: 'VRF/VRV Systems',
        description: 'Variable refrigerant flow for maximum efficiency',
        icon: Fan,
        highlight: true,
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80'
    },
    {
        title: 'BMS Integration',
        description: 'Building automation and intelligent controls',
        icon: Gauge,
        highlight: false,
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80'
    },
];

// ═══════════════════════════════════════════════════════════════════
// SERVICES SECTION COMPONENT - Creative Card Grid Design
// ═══════════════════════════════════════════════════════════════════

function ServicesSection() {
    const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');

    const services = activeTab === 'residential' ? residentialServicesData : commercialServicesData;

    return (
        <section className="py-28 bg-gradient-to-br from-[#887D72]/8 via-[#7D8597]/8 to-[#887D72]/12 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />
            {/* Animated Background Gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        opacity: [0.4, 0.6, 0.4],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(136,125,114,0.15)_0%,_transparent_60%)] blur-3xl"
                />
                <motion.div
                    animate={{
                        opacity: [0.3, 0.5, 0.3],
                        scale: [1.1, 1, 1.1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(125,133,151,0.12)_0%,_transparent_60%)] blur-3xl"
                />
            </div>

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(90,98,112,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(90,98,112,0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    {/* Section Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <SectionBadge centered>Our Services</SectionBadge>
                    </motion.div>

                    <SectionHeading centered subtitle="Premium HVAC solutions tailored for NYC homes and businesses. Quality service, guaranteed results.">
                        Expert <GradientText>HVAC Services</GradientText>
                    </SectionHeading>
                </motion.div>

                {/* Toggle Switch - Premium Design */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex justify-center mb-14"
                >
                    <div
                        role="tablist"
                        aria-label="Service category selection"
                        className="relative inline-flex items-center p-1.5 bg-white border border-gray-200 rounded-2xl shadow-lg"
                    >
                        {/* Animated Background Indicator */}
                        <motion.div
                            layout
                            className="absolute inset-y-1.5 rounded-xl bg-gradient-to-r from-[#887D72] to-[#7D8597] shadow-[0_4px_20px_rgba(136,125,114,0.4)]"
                            initial={false}
                            animate={{
                                left: activeTab === 'residential' ? '6px' : '50%',
                                right: activeTab === 'residential' ? '50%' : '6px',
                            }}
                            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                            aria-hidden="true"
                        />

                        <button
                            role="tab"
                            id="tab-residential"
                            aria-selected={activeTab === 'residential'}
                            aria-controls="tabpanel-residential"
                            onClick={() => setActiveTab('residential')}
                            className={`relative z-10 flex items-center gap-2.5 px-8 py-3.5 min-h-[48px] rounded-xl text-base font-semibold transition-colors duration-300 ${
                                activeTab === 'residential' ? 'text-white' : 'text-[#5a6270] hover:text-[#7D8597]'
                            }`}
                        >
                            <Home size={18} aria-hidden="true" />
                            <span>Residential</span>
                        </button>
                        <button
                            role="tab"
                            id="tab-commercial"
                            aria-selected={activeTab === 'commercial'}
                            aria-controls="tabpanel-commercial"
                            onClick={() => setActiveTab('commercial')}
                            className={`relative z-10 flex items-center gap-2.5 px-8 py-3.5 min-h-[48px] rounded-xl text-base font-semibold transition-colors duration-300 ${
                                activeTab === 'commercial' ? 'text-white' : 'text-[#5a6270] hover:text-[#7D8597]'
                            }`}
                        >
                            <Building2 size={18} aria-hidden="true" />
                            <span>Commercial</span>
                        </button>
                    </div>
                </motion.div>

                {/* Services Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        role="tabpanel"
                        id={`tabpanel-${activeTab}`}
                        aria-labelledby={`tab-${activeTab}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {/* Service Cards */}
                            {services.map((service, idx) => {
                                const IconComponent = service.icon;
                                return (
                                    <motion.div
                                        key={service.title}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    >
                                        <Link href="#">
                                            <motion.div
                                                whileHover={{ y: -8 }}
                                                transition={{ duration: 0.3 }}
                                                className={`group relative h-full min-h-[280px] rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden shadow-lg ${
                                                    service.highlight
                                                        ? 'border-[#887D72]/40 hover:border-[#887D72]/60'
                                                        : 'border-gray-200 hover:border-[#887D72]/30'
                                                }`}
                                            >
                                                {/* Background Image */}
                                                <div className="absolute inset-0">
                                                    <Image
                                                        src={service.image}
                                                        alt={service.title}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                    />
                                                    {/* Gradient Overlay - bottom to top, transparent at top */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-[#5a6270] via-[#5a6270]/70 via-[40%] to-transparent" />
                                                    {/* Hover Color Overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-br from-[rgba(136,125,114,0.3)] to-[rgba(125,133,151,0.2)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                                </div>

                                                {/* Content Container */}
                                                <div className="relative h-full p-6 flex flex-col">
                                                    {/* Icon Badge */}
                                                    <div className="relative mb-auto">
                                                        <motion.div
                                                            whileHover={{ rotate: 5, scale: 1.1 }}
                                                            transition={{ duration: 0.3 }}
                                                            className={`w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm ${
                                                                service.highlight
                                                                    ? 'bg-gradient-to-br from-[#887D72] to-[#7D8597] shadow-[0_8px_25px_rgba(136,125,114,0.5)]'
                                                                    : 'bg-white/90 border border-white/50 group-hover:bg-gradient-to-br group-hover:from-[#887D72] group-hover:to-[#7D8597] group-hover:border-transparent group-hover:shadow-[0_8px_25px_rgba(136,125,114,0.4)]'
                                                            }`}
                                                        >
                                                            <IconComponent
                                                                size={22}
                                                                className={`transition-colors duration-300 ${
                                                                    service.highlight ? 'text-white' : 'text-[#5a6270] group-hover:text-white'
                                                                }`}
                                                            />
                                                        </motion.div>

                                                        {/* Highlight Badge */}
                                                        {service.highlight && (
                                                            <span className="absolute -top-1 left-10 px-2.5 py-1 text-[9px] font-bold tracking-wider bg-[#E94E1B] text-white rounded-full shadow-lg animate-pulse">
                                                                24/7
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Text Content - Bottom */}
                                                    <div className="mt-auto">
                                                        <h3 className="text-3xl font-heading uppercase text-white mb-2 group-hover:text-[#c4b5a5] transition-colors drop-shadow-lg">
                                                            {service.title}
                                                        </h3>
                                                        <p className="text-sm text-[rgba(255,255,255,0.7)] leading-relaxed mb-4 drop-shadow-md">
                                                            {service.description}
                                                        </p>

                                                        {/* Learn More Arrow */}
                                                        <div className="flex items-center gap-2 text-base font-semibold text-[#c4b5a5] group-hover:text-white transition-colors">
                                                            <span>Learn more</span>
                                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            {/* CTA Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: services.length * 0.08 }}
                                className="md:col-span-2 lg:col-span-1 xl:col-span-2"
                            >
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative h-full p-8 rounded-2xl overflow-hidden bg-gradient-to-br from-[#887D72]/10 via-[#7D8597]/10 to-[#887D72]/15 border border-[#887D72]/20"
                                >
                                    {/* Background pattern - как в Rebates */}
                                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                                    {/* Top accent line */}
                                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                                    <div className="relative flex flex-col h-full">
                                        {/* Badge */}
                                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-sm font-bold tracking-wider text-[#c5a059] uppercase w-fit mb-6">
                                            <Zap size={12} />
                                            {activeTab === 'residential' ? 'SAVE 20%' : 'ENTERPRISE'}
                                        </span>

                                        <h3 className="text-4xl font-heading uppercase text-[#5a6270] mb-3">
                                            {activeTab === 'residential' ? 'Maintenance Program' : 'Service Contracts'}
                                        </h3>
                                        <p className="text-[#4a5568] leading-relaxed mb-6 flex-grow">
                                            {activeTab === 'residential'
                                                ? 'Join our maintenance program for priority service, annual tune-ups, and exclusive member discounts.'
                                                : 'Custom service agreements with predictive maintenance, 4-hour response SLA, and dedicated account management.'}
                                        </p>

                                        {/* Features */}
                                        <div className="flex flex-wrap gap-3 mb-6">
                                            {['Priority Support', '24/7 Emergency', 'Annual Tune-Up'].map((feature, idx) => (
                                                <span
                                                    key={idx}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/60 backdrop-blur-sm border border-[#887D72]/20 text-sm text-[#5a6270]"
                                                >
                                                    <CheckCircle size={12} className="text-[#c5a059]" />
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        {/* CTA Button */}
                                        <Link
                                            href="#"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#887D72] to-[#7D8597] hover:from-[#9a8d82] hover:to-[#8d95a7] text-white font-semibold rounded-xl transition-all duration-300 shadow-[0_8px_30px_rgba(136,125,114,0.3)] hover:shadow-[0_12px_40px_rgba(136,125,114,0.4)] w-full"
                                        >
                                            <span>Get Free Quote</span>
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}

// ═══════════════════════════════════════════════════════════════════
// FAQ SECTION
// ═══════════════════════════════════════════════════════════════════

const faqData = [
    {
        question: "How quickly can you respond to an emergency HVAC call?",
        answer: "We offer 24/7 emergency services with an average response time of under 2 hours in the NYC metro area. Our technicians are strategically located throughout all five boroughs to ensure rapid response when you need us most."
    },
    {
        question: "What areas do you serve?",
        answer: "We provide HVAC services throughout New York City, including Manhattan, Brooklyn, Queens, Bronx, and Staten Island. We also serve parts of Long Island and Westchester County."
    },
    {
        question: "Do you offer financing options for new HVAC systems?",
        answer: "Yes! We offer flexible financing options with approved credit, including 0% APR for qualified buyers. We work with multiple lenders to find the best solution for your budget."
    },
    {
        question: "How often should I have my HVAC system serviced?",
        answer: "We recommend professional maintenance at least twice a year — once before the cooling season and once before the heating season. Regular maintenance extends equipment life, improves efficiency, and prevents costly breakdowns."
    },
    {
        question: "What brands do you install and service?",
        answer: "We're certified to install and service all major HVAC brands including Carrier, Trane, Lennox, Daikin, Mitsubishi, LG, Fujitsu, and many more. We can also work with existing equipment regardless of brand."
    },
    {
        question: "Do you provide warranties on your work?",
        answer: "Absolutely. All our installations come with up to 12 years labor warranty, and we honor all manufacturer warranties. Our repairs include a 1-year warranty on parts and labor for your peace of mind."
    },
    {
        question: "Can you help reduce my energy bills?",
        answer: "Yes! We specialize in energy-efficient solutions including high-SEER rated systems, smart thermostats, and zone control systems. Many of our customers see 20-40% reduction in their energy bills after upgrading their HVAC systems."
    },
    {
        question: "Are your technicians licensed and insured?",
        answer: "All DBN HVAC technicians are EPA certified, fully licensed, and insured. We conduct thorough background checks and provide ongoing training to ensure the highest quality service and professionalism."
    },
];

function FaqItem({ question, answer, isOpen, onClick, index }: { question: string; answer: string; isOpen: boolean; onClick: () => void; index: number }) {
    const headingId = `faq-heading-${index}`;
    const panelId = `faq-panel-${index}`;

    return (
        <motion.div
            initial={false}
            className="border-b border-gray-200 last:border-b-0"
        >
            <h3>
                <button
                    id={headingId}
                    onClick={onClick}
                    className="w-full min-h-[56px] py-6 flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                >
                    <span className="text-lg font-medium text-[#5a6270] group-hover:text-[#887D72] transition-colors duration-300">
                        {question}
                    </span>
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0"
                        aria-hidden="true"
                    >
                        <ChevronDown className="w-5 h-5 text-[#887D72]" />
                    </motion.div>
                </button>
            </h3>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={headingId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-[#7D8597] leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-gradient-to-br from-[#887D72]/8 via-[#7D8597]/8 to-[#887D72]/12 relative overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(136,125,114,0.12)_0%,_transparent_70%)] blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(197,160,89,0.08)_0%,_transparent_70%)] blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto px-6 md:px-8 relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <SectionBadge centered>FAQ</SectionBadge>
                    <SectionHeading centered subtitle="Find answers to common questions about our HVAC services">
                        Frequently Asked Questions
                    </SectionHeading>
                </motion.div>

                {/* FAQ List */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-2xl bg-white border border-gray-200 p-6 md:p-8 shadow-xl"
                >
                    {faqData.map((faq, index) => (
                        <FaqItem
                            key={index}
                            index={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <p className="text-[#7D8597] mb-4">
                        Still have questions? We're here to help!
                    </p>
                    <Link
                        href="#"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-[12px] bg-gradient-to-r from-[#887D72] to-[#7D8597] text-white font-semibold hover:opacity-90 transition-opacity"
                    >
                        <Phone className="w-5 h-5" />
                        Call Us Now
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

// ═══════════════════════════════════════════════════════════════════
// SEO CONTENT SECTION
// ═══════════════════════════════════════════════════════════════════

function SeoContentSection() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section className="py-24 bg-gradient-to-br from-[#887D72] via-[#7D8597] to-[#887D72] relative overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059]" />

            {/* Animated Gradient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#c5a059]/20 to-[#fef1b3]/20 blur-[150px] pointer-events-none" />

            {/* Subtle pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

            {/* Floating Particles Effect */}
            <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 20% 30%, rgba(197,160,89,0.15) 0%, transparent 50%),
                                  radial-gradient(circle at 80% 70%, rgba(254,241,179,0.1) 0%, transparent 50%)`
            }} />

            <div className="max-w-5xl mx-auto px-6 md:px-8 relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <SectionBadge>More About Us</SectionBadge>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading uppercase tracking-tight text-white">
                        Best HVAC Services in <span className="bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">New York City</span>
                    </h2>
                    <p className="mt-4 text-base md:text-lg max-w-3xl text-white/80">
                        Professional heating and air conditioning services for NYC homes and businesses
                    </p>
                </motion.div>

                {/* Content Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`relative ${!isExpanded ? 'max-h-[500px] overflow-hidden' : ''}`}
                >
                    {/* Main Content */}
                    <div className="space-y-10">
                        {/* Residential Services */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-lg">
                            <h3 className="text-4xl font-heading uppercase text-[#5a6270] mb-4">
                                Heating and Air Conditioning Services NYC
                            </h3>
                            <p className="text-[#7D8597] leading-relaxed mb-6">
                                We got you covered with all your heating and cooling needs in New York City. DBN HVAC provides top-notch
                                HVAC services including installation, repair and maintenance of highest quality. Also, for each HVAC
                                installation we offer up to 12 years labor warranty — you can be sure that unit is there to last!
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {['AC installation and repair', 'Heat pump services', 'Furnace installation and maintenance', 'Mini-split systems'].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#f8f9fa] border border-gray-200">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#887D72] to-[#7D8597]" />
                                        <span className="text-[#5a6270] text-base">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Commercial Services */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-lg">
                            <h3 className="text-4xl font-heading uppercase text-[#5a6270] mb-4">
                                Commercial HVAC Services in NYC
                            </h3>
                            <p className="text-[#7D8597] leading-relaxed mb-6">
                                DBN technicians are experienced in fixing and maintaining any commercial HVAC equipment. Whether your
                                office building needs a new system or your restaurant&apos;s AC is not working, our HVAC service can help!
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {['RTU installation and repair', 'VRF/VRV systems', 'Building automation systems', 'Preventive maintenance contracts'].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#f8f9fa] border border-gray-200">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#7D8597] to-[#887D72]" />
                                        <span className="text-[#5a6270] text-base">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Why It Matters */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-lg">
                            <h3 className="text-4xl font-heading uppercase text-[#5a6270] mb-6">
                                Why Reliable Heating and Cooling Systems Matter
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <h4 className="text-xl font-heading uppercase text-[#887D72] mb-2">Comfort & Climate Control</h4>
                                    <p className="text-[#7D8597] text-sm leading-relaxed">
                                        Reliable NYC HVAC systems regulate indoor temperatures, ensuring a pleasant environment regardless
                                        of the weather. They provide warmth in winter and refreshing coolness in summer.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-xl font-heading uppercase text-[#887D72] mb-2">Improved Air Quality</h4>
                                    <p className="text-[#7D8597] text-sm leading-relaxed">
                                        These systems filter out dust and allergens, improving indoor air quality. Cleaner air promotes
                                        better health, especially for individuals with respiratory conditions.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-xl font-heading uppercase text-[#887D72] mb-2">Energy Efficiency</h4>
                                    <p className="text-[#7D8597] text-sm leading-relaxed">
                                        Investing in reliable systems leads to energy savings. Energy-efficient models and proper maintenance
                                        reduce utility costs, benefiting both the environment and finances.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Why Choose Us */}
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#887D72]/10 to-[#7D8597]/10 border border-[#887D72]/20">
                            <h3 className="text-4xl font-heading uppercase text-[#5a6270] mb-4">
                                Why Choose DBN for HVAC in New York
                            </h3>
                            <p className="text-[#7D8597] leading-relaxed mb-4">
                                We&apos;re your best choice for all NYC HVAC services you might need. At DBN HVAC, we ensure our staff
                                is equipped with the latest equipment and technology innovation to provide you with the most
                                knowledgeable and professional HVAC service experience possible.
                            </p>
                            <p className="text-[#7D8597] leading-relaxed">
                                Our staff is fully licensed by the State of New York as well as being certified by the Environmental
                                Protection Agency. We take pride in delivering the most thorough and efficient HVAC service, all in
                                record time. And to top it off, we&apos;ve got your back with a complete warranty on all parts and labor.
                                Check out our outstanding 4.9-star ratings on Google, Yelp, and Facebook!
                            </p>
                        </div>
                    </div>

                    {/* Gradient Fade */}
                    {!isExpanded && (
                        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
                    )}
                </motion.div>

                {/* Read More / Show Less Button */}
                <div className="flex justify-center mt-10">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl bg-white border border-gray-200 text-[#5a6270] font-semibold text-sm hover:bg-[#887D72]/10 hover:border-[#887D72]/30 transition-all duration-300 shadow-lg"
                    >
                        {isExpanded ? 'Show Less' : 'Read More'}
                    </button>
                </div>
            </div>
        </section>
    );
}

// ═══════════════════════════════════════════════════════════════════
// DBN HVAC — HOME PAGE
// Dark Premium Design (matching footer style)
// ═══════════════════════════════════════════════════════════════════

export default function HomePage() {
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    return (
        <div className="bg-[#f8f9fa]">
            {/* Header */}
            <Header />

            {/* Main content for accessibility skip link */}
            <main id="main-content">

            {/* Hero Section with Services Carousel */}
            <HeroCarousel />

            {/* About Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0">
                    {/* Multi-layer smooth gradient */}
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #3a4250 0%, #3a4250 20%, #4a5260 30%, #5a6270 40%, #7a8090 50%, #a0a5ad 60%, #c5c9ce 70%, #e8eaec 80%, #f8f9fa 90%, transparent 100%)' }} />
                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(136,125,114,0.15)_0%,_transparent_70%)] blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[radial-gradient(circle,_rgba(197,160,89,0.1)_0%,_transparent_70%)] blur-3xl" />
                </div>

                <div className="max-w-[1400px] mx-auto px-6 md:px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left - Video */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                                <YouTubeBackgroundFacade
                                    videoId="pFrSo2PMzfY"
                                    className="absolute inset-0 w-full h-full scale-150"
                                    startTime={9}
                                />
                                <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, #3a4250 0%, rgba(58,66,80,0.9) 10%, rgba(58,66,80,0.7) 20%, rgba(58,66,80,0.5) 30%, rgba(58,66,80,0.3) 40%, rgba(58,66,80,0.15) 50%, rgba(58,66,80,0.1) 65%)' }} />
                                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full border border-white/10 pointer-events-none">
                                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                    <span className="text-white text-base font-medium">Our Team at Work</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right - Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionBadge>About Us</SectionBadge>

                            <SectionHeading>
                                <span
                                    style={{
                                        background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    15+ Years
                                </span>
                                {' '}<span className="text-white">Serving New York City</span>
                            </SectionHeading>

                            <p className="text-lg text-white/95 mb-8 leading-relaxed">
                                DBN HVAC delivers expert residential, commercial, and industrial HVAC services across all 5 boroughs. Same-day service, transparent pricing, 100% satisfaction guaranteed.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="#"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#887D72] to-[#7D8597] hover:from-[#9a8d82] hover:to-[#8d95a7] text-white font-semibold rounded-xl transition-all shadow-[0_8px_32px_rgba(136,125,114,0.3)] group"
                                >
                                    <span>Learn More</span>
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#f8f9fa] border border-gray-200 text-[#5a6270] font-semibold rounded-xl transition-all shadow-lg"
                                >
                                    <Phone size={18} />
                                    <span>{CONTACT.phone}</span>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section - With Toggle */}
            <ServicesSection />

            {/* Reviews Section */}
            <section className="py-24 bg-gradient-to-br from-[#5a6270] via-[#6b7280] to-[#5a6270] relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(136,125,114,0.25)_0%,_transparent_70%)] blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(197,160,89,0.15)_0%,_transparent_70%)] blur-3xl" />
                    {/* Subtle pattern */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                </div>

                <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                    <div className="grid lg:grid-cols-[1fr_auto_2fr] gap-8 lg:gap-12 items-start">
                        {/* Left - Header */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <div className="inline-flex items-center gap-3 mb-6">
                                <span className="w-12 h-[2px] bg-[#c5a059]" />
                                <span className="text-base font-semibold uppercase tracking-[0.2em] text-[#c5a059]">Reviews</span>
                            </div>
                            <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading uppercase tracking-tight text-white !mt-2">
                                Don&apos;t Take Our Word for It — <span className="bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">Check Our Reviews!</span>
                            </h2>
                            <div className="flex flex-wrap gap-3 pt-4">
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium text-sm hover:bg-white/20 hover:border-white/30 transition-all"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                    </svg>
                                    Google Reviews
                                </a>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium text-sm hover:bg-white/20 hover:border-white/30 transition-all"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#FF1A1A">
                                        <path d="M20.16 12.73c-.07-.21-.27-.33-.48-.33h-3.52c-.35 0-.6.35-.47.68l1.63 4.13c.12.3.47.43.76.28l3.34-1.72c.25-.13.36-.44.24-.7l-1.5-2.34zm-5.24-4.66l2.1-3.59c.15-.26.06-.59-.2-.73l-3.36-1.7c-.29-.15-.64 0-.76.31l-1.58 4.15c-.13.33.12.68.47.68h3.06c.21 0 .4-.17.27-.12z"/>
                                    </svg>
                                    Yelp Reviews
                                </a>
                            </div>
                        </motion.div>

                        {/* Center - Rating Badge with Premium Gold Design */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative text-center px-8 py-6 rounded-2xl self-stretch flex flex-col justify-center shadow-2xl overflow-hidden"
                        >
                            {/* White base + gradient overlay */}
                            <div className="absolute inset-0 bg-white rounded-2xl" />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#887D72]/15 via-[#7D8597]/10 to-[#887D72]/20 rounded-2xl" />
                            {/* Border */}
                            <div className="absolute inset-0 rounded-2xl border border-[#887D72]/25" />
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '16px 16px' }} />
                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72] rounded-t-2xl" />
                            <div className="relative">
                                <p
                                    className="text-3xl font-bold mb-2 tracking-wider"
                                    style={{
                                        background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    EXCELLENT
                                </p>
                                <div className="flex justify-center gap-1 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <defs>
                                                <linearGradient id={`goldStar-review-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#c5a059" />
                                                    <stop offset="50%" stopColor="#fef1b3" />
                                                    <stop offset="100%" stopColor="#c5a059" />
                                                </linearGradient>
                                            </defs>
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={`url(#goldStar-review-${i})`} />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-base text-[#4a5568] mb-3">Based on <strong className="text-[#1a202c]">2,729+ reviews</strong></p>
                                <div className="flex items-center justify-center gap-2">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                    </svg>
                                    <span className="text-[#1a202c] font-semibold">Google</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right - Reviews Carousel */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <ReviewsCarousel itemsPerView={2} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Service Areas Section - Dark Theme for Contrast */}
            <section className="py-20 bg-gradient-to-br from-[#5a6270] via-[#4a5260] to-[#5a6270] relative overflow-hidden">
                {/* Top decorative border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                {/* Background Map */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {/* Map Container */}
                    <div className="relative w-full h-full">
                        {/* Google Maps Embed - Dark Style */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s&maptype=roadmap"
                            className="absolute inset-0 w-full h-full border-0 opacity-30"
                            style={{ filter: 'grayscale(100%) contrast(100%) invert(100%)' }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="NYC Service Area Map"
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[#5a6270]/60 via-transparent to-[#5a6270]/60" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#5a6270]/40 via-transparent to-[#5a6270]/40" />
                    </div>
                </div>

                {/* Animated Background Effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.5 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.15)_0%,_transparent_70%)]"
                />

                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

                <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={sectionHeaderVariants}
                        className="text-center mb-12"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center justify-center gap-3 mb-6">
                                <span className="w-12 h-[2px] bg-[#c5a059]" />
                                <span className="text-base font-semibold uppercase tracking-[0.2em] text-[#c5a059]">Service Areas</span>
                                <span className="w-12 h-[2px] bg-[#c5a059]" />
                            </div>
                        </motion.div>
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading uppercase tracking-tight text-white mb-4">
                            Serving All Five <span className="bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">NYC Boroughs</span>
                        </h2>
                        <p className="text-lg text-white/70 max-w-2xl mx-auto">Fast, reliable HVAC service wherever you are in New York City</p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={cardContainerVariants}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                    >
                        {[
                            { name: 'Manhattan', emoji: '🏙️' },
                            { name: 'Brooklyn', emoji: '🌉' },
                            { name: 'Queens', emoji: '✈️' },
                            { name: 'Bronx', emoji: '🏟️' },
                            { name: 'Staten Island', emoji: '⛴️' },
                        ].map((borough, idx) => (
                            <motion.div
                                key={idx}
                                variants={cardVariants}
                                whileHover={{
                                    y: -10,
                                    scale: 1.05,
                                    transition: { duration: 0.3 }
                                }}
                                className="relative p-6 text-center rounded-2xl shadow-2xl hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] transition-all duration-300 group cursor-default overflow-hidden"
                            >
                                {/* White base + gradient overlay */}
                                <div className="absolute inset-0 bg-white rounded-2xl" />
                                <div className="absolute inset-0 bg-gradient-to-br from-[#887D72]/15 via-[#7D8597]/10 to-[#887D72]/20 rounded-2xl" />
                                {/* Border */}
                                <div className="absolute inset-0 rounded-2xl border border-[#887D72]/25" />
                                {/* Background pattern */}
                                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '16px 16px' }} />
                                {/* Top accent line */}
                                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72] rounded-t-2xl" />
                                {/* Content */}
                                <div className="relative">
                                    <motion.div
                                        whileHover={{ rotate: [0, -15, 15, 0], scale: 1.15 }}
                                        transition={{ duration: 0.5 }}
                                        className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#887D72]/20 to-[#7D8597]/20 group-hover:from-[#887D72] group-hover:to-[#7D8597] flex items-center justify-center mx-auto mb-3 transition-all duration-300 group-hover:shadow-[0_8px_25px_rgba(136,125,114,0.4)]"
                                    >
                                        <MapPin size={26} className="text-[#887D72] group-hover:text-white transition-colors" />
                                    </motion.div>
                                    <h3 className="font-semibold text-[#5a6270] group-hover:text-[#887D72] transition-colors text-lg">{borough.name}</h3>
                                    <motion.p
                                        initial={{ opacity: 0, height: 0 }}
                                        whileInView={{ opacity: 1, height: 'auto' }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + idx * 0.1 }}
                                        className="text-sm text-[#4a5568] mt-2"
                                    >
                                        Same-day service available
                                    </motion.p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Additional Info Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="mt-12 flex flex-wrap justify-center gap-8"
                    >
                        {[
                            { icon: Clock, text: '< 2hr Response Time' },
                            { icon: ThermometerSun, text: 'All Climate Systems' },
                            { icon: Shield, text: 'Fully Licensed' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-2 text-white/80"
                            >
                                <item.icon size={18} className="text-[#c5a059]" />
                                <span className="text-base font-medium">{item.text}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Rebates Section */}
            <section className="py-24 bg-gradient-to-br from-[#887D72]/10 via-[#7D8597]/10 to-[#887D72]/15 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-[#887D72]/15 to-[#7D8597]/15 blur-[150px] pointer-events-none" />

                <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <SectionBadge>Save Money</SectionBadge>
                        <SectionHeading centered subtitle="Take advantage of federal, state, and utility rebates to save thousands on your HVAC upgrade. We help you maximize every available incentive.">
                            Available <GradientText>Rebates & Credits</GradientText>
                        </SectionHeading>
                    </motion.div>

                    {/* Rebate Cards */}
                    <div className="grid md:grid-cols-3 gap-6 mb-14">
                        {/* Federal Tax Credit */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0 }}
                            className="relative p-8 rounded-2xl bg-gradient-to-br from-[#887D72]/10 via-[#7D8597]/10 to-[#887D72]/15 border border-[#887D72]/20 hover:border-[#887D72]/40 transition-all duration-300 group overflow-hidden"
                        >
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                            <div className="relative">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg shadow-[#887D72]/20">
                                        <Building2 size={26} className="text-white" />
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm text-[#887D72] uppercase tracking-[0.15em] font-semibold">Up to</span>
                                        <div className="text-5xl font-heading text-[#5a6270]">$2,000</div>
                                    </div>
                                </div>
                                <h3 className="text-4xl font-bold text-[#5a6270] mb-2">Federal Tax Credit</h3>
                                <p className="text-base text-[#5a6270] leading-relaxed mb-5">
                                    Inflation Reduction Act credit for qualifying heat pumps and HVAC systems.
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/60 backdrop-blur-sm border border-[#887D72]/20">
                                    <Clock size={12} className="text-[#c5a059]" />
                                    <span className="text-sm text-[#5a6270] font-medium">Valid through 2032</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* NYS Clean Heat */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="relative p-8 rounded-2xl bg-gradient-to-br from-[#7D8597]/10 via-[#887D72]/10 to-[#7D8597]/15 border border-[#7D8597]/20 hover:border-[#7D8597]/40 transition-all duration-300 group overflow-hidden"
                        >
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7D8597] via-[#c5a059] to-[#7D8597]" />

                            <div className="relative">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7D8597] to-[#887D72] flex items-center justify-center shadow-lg shadow-[#7D8597]/20">
                                        <Flame size={26} className="text-white" />
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm text-[#5a6270] uppercase tracking-[0.15em] font-semibold">Up to</span>
                                        <div className="text-5xl font-heading text-[#5a6270]">$14,000</div>
                                    </div>
                                </div>
                                <h3 className="text-4xl font-bold text-[#5a6270] mb-2">NYS Clean Heat</h3>
                                <p className="text-base text-[#5a6270] leading-relaxed mb-5">
                                    State incentives for switching from oil/gas to electric heat pumps.
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/60 backdrop-blur-sm border border-[#7D8597]/20">
                                    <Clock size={12} className="text-[#c5a059]" />
                                    <span className="text-sm text-[#5a6270] font-medium">Limited time offer</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Con Edison Rebate */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="relative p-8 rounded-2xl bg-gradient-to-br from-[#c5a059]/10 via-[#887D72]/10 to-[#c5a059]/15 border border-[#c5a059]/20 hover:border-[#c5a059]/40 transition-all duration-300 group overflow-hidden"
                        >
                            {/* Background pattern */}
                            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059]" />

                            <div className="relative">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#887D72] flex items-center justify-center shadow-lg shadow-[#c5a059]/20">
                                        <Zap size={26} className="text-white" />
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs text-[#c5a059] uppercase tracking-[0.15em] font-semibold">Up to</span>
                                        <div className="text-5xl font-heading text-[#5a6270]">$1,000</div>
                                    </div>
                                </div>
                                <h3 className="text-4xl font-bold text-[#5a6270] mb-2">Con Edison Rebate</h3>
                                <p className="text-base text-[#5a6270] leading-relaxed mb-5">
                                    Utility rebates for high-efficiency cooling equipment installation.
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/60 backdrop-blur-sm border border-[#c5a059]/20">
                                    <Clock size={12} className="text-[#c5a059]" />
                                    <span className="text-sm text-[#5a6270] font-medium">While funds last</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Total Savings Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="relative p-8 rounded-2xl bg-gradient-to-r from-[#887D72]/15 via-[#7D8597]/15 to-[#887D72]/15 border border-[#887D72]/20 mb-14 overflow-hidden"
                    >
                        {/* Background pattern */}
                        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg shadow-[#887D72]/20">
                                    <DollarSign size={32} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-sm text-[#887D72] uppercase tracking-[0.15em] mb-1">Combined Potential Savings</div>
                                    <div className="text-5xl md:text-6xl font-heading text-[#5a6270]">$17,000+</div>
                                </div>
                            </div>
                            <a
                                href="#"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#887D72] to-[#7D8597] text-white font-bold hover:shadow-lg hover:shadow-[#887D72]/30 transition-all"
                            >
                                Check Your Eligibility
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Partner Logos */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-center"
                    >
                        <p className="text-sm text-[#5a6270] uppercase tracking-[0.2em] mb-6">Trusted Program Partners</p>
                        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                            {['NYSERDA', 'Con Edison', 'National Grid', 'PSEG', 'Energy Star'].map((partner, idx) => (
                                <div key={idx} className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-base font-semibold text-[#5a6270] hover:text-[#887D72] hover:border-[#887D72]/30 transition-all cursor-default shadow-sm">
                                    {partner}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section - Dark Gradient Background */}
            <section id="contact-form" className="py-20 bg-gradient-to-br from-[#887D72] via-[#7D8597] to-[#887D72] relative overflow-hidden scroll-mt-20">
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059]" />

                {/* Animated Gradient Glow */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#c5a059]/20 to-[#fef1b3]/20 blur-[150px] pointer-events-none"
                />

                {/* Subtle pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

                {/* Floating Particles Effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.3 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle at 20% 30%, rgba(197,160,89,0.15) 0%, transparent 50%),
                                          radial-gradient(circle at 80% 70%, rgba(254,241,179,0.1) 0%, transparent 50%)`
                    }}
                />

                <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={slideInLeftVariants}
                        >
                            <motion.h2
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="text-5xl md:text-6xl lg:text-7xl font-heading uppercase text-white mb-6"
                            >
                                Ready to <span className="bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">Get Started?</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.1 }}
                                className="text-xl text-white/80 mb-8"
                            >
                                Schedule your free estimate today. Our experts will assess your needs and
                                provide an honest, upfront quote with no hidden fees.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="flex flex-wrap items-center gap-6"
                            >
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.03, x: 5 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-2xl hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] transition-all group"
                                >
                                    <motion.div
                                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-[0_4px_15px_rgba(136,125,114,0.3)]"
                                    >
                                        <Phone size={24} className="text-white" />
                                    </motion.div>
                                    <div>
                                        <div className="text-base text-[#5a6270]">Call Us 24/7</div>
                                        <span className="text-4xl font-bold text-[#5a6270] group-hover:text-[#887D72] transition-colors">
                                            {CONTACT.phone}
                                        </span>
                                    </div>
                                </motion.a>
                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-2xl"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-[#f8f9fa] flex items-center justify-center">
                                        <Calendar size={24} className="text-[#887D72]" />
                                    </div>
                                    <div>
                                        <div className="text-base text-[#5a6270]">Same-Day</div>
                                        <span className="text-4xl font-bold text-[#5a6270]">Appointments</span>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={slideInRightVariants}
                            className="relative rounded-3xl overflow-hidden bg-white p-8 shadow-2xl hover:shadow-[0_35px_80px_-15px_rgba(0,0,0,0.4)] transition-shadow duration-500"
                        >
                            {/* Card Glow */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[120px] bg-gradient-to-b from-[#c5a059]/20 to-transparent blur-[60px] pointer-events-none"
                            />

                            {/* Top Accent Line */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

                            <div className="relative">
                                {/* Urgency Signal */}
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4"
                                >
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-base font-semibold text-green-600">
                                        3 technicians available today
                                    </span>
                                </motion.div>

                                <motion.h3
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    className="text-4xl font-heading uppercase text-[#5a6270] mb-2"
                                >
                                    Get Your Free Estimate
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    className="text-[#7D8597] mb-6"
                                >
                                    We'll get back to you within 2 hours
                                </motion.p>

<ContactForm />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FaqSection />

            {/* SEO Content Section */}
            <SeoContentSection />

            {/* Blog Section - Horizontal Cards with Images */}
            <section className="py-24 bg-gradient-to-br from-[#887D72]/8 via-[#7D8597]/8 to-[#887D72]/12 relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5a6270 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                    <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(136,125,114,0.12)_0%,_transparent_70%)] blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(197,160,89,0.08)_0%,_transparent_70%)] blur-3xl" />
                </div>

                <div className="max-w-[1600px] mx-auto px-6 md:px-8 relative">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionBadge>Blog</SectionBadge>
                            <SectionHeading subtitle="Stay updated with HVAC tips, industry news, and expert advice">
                                Latest News & Insights
                            </SectionHeading>
                        </motion.div>
                        <motion.a
                            href="#"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-[12px] bg-gradient-to-r from-[#887D72] to-[#7D8597] text-white font-semibold hover:opacity-90 transition-all"
                        >
                            View All Articles
                            <ArrowRight size={18} />
                        </motion.a>
                    </div>

                    {/* Blog Grid - Horizontal Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                date: '02 Feb 2026',
                                tag: 'News',
                                title: 'NYC Heat Pump Incentives: What Homeowners Need to Know',
                                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
                                excerpt: 'Learn about available rebates and tax credits for heat pump installations in New York.'
                            },
                            {
                                date: '28 Jan 2026',
                                tag: 'Case Study',
                                title: 'Mini-Split Installation in Brooklyn Brownstone',
                                image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80',
                                excerpt: 'How we solved unique HVAC challenges in a historic Brooklyn home.'
                            },
                            {
                                date: '27 Jan 2026',
                                tag: 'Guide',
                                title: 'HVAC Maintenance Costs: Annual Rates Explained',
                                image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
                                excerpt: 'Everything you need to know about budgeting for HVAC maintenance.'
                            },
                            {
                                date: '21 Jan 2026',
                                tag: 'Commercial',
                                title: 'VRF System Upgrade for Manhattan Office',
                                image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
                                excerpt: 'A complete commercial HVAC transformation improving efficiency by 40%.'
                            },
                        ].map((post, idx) => (
                            <motion.a
                                key={idx}
                                href="#"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative flex flex-col rounded-2xl bg-white border border-gray-200 overflow-hidden hover:border-[#887D72]/30 transition-all duration-300 shadow-lg"
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#5a6270]/80 via-transparent to-transparent" />
                                    {/* Tag */}
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 text-base font-semibold text-[#5a6270]">
                                            {post.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col flex-1 p-5">
                                    <span className="text-sm text-[#887D72] font-medium mb-2">{post.date}</span>
                                    <h3 className="text-xl font-semibold text-[#5a6270] mb-2 group-hover:text-[#887D72] transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-base text-[#5a6270] mb-4 line-clamp-2 flex-1">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center gap-2 text-[#887D72] text-base font-medium group-hover:text-[#5a6270] transition-colors">
                                        Read More
                                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            </main>

            {/* Footer */}
            <FooterV2 />

            {/* Sticky Mobile CTA */}
            <StickyMobileCTA />
        </div>
    );
}
