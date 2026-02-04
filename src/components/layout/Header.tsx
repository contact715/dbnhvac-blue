'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ArrowRight, ChevronDown, ChevronRight, Sparkles, Building2, Home, Users, BookOpen, Shield, Clock, Award, Star, Zap, CheckCircle, Crown, MapPin, BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MEGA_MENU, NAV_LINKS, CONTACT, RATINGS } from '@/lib/constants';
import { Button } from '../ui/Button';
import { mobileMenuOverlay, mobileMenuPanel, staggerContainer, staggerItem } from '@/lib/animations';

// ═══════════════════════════════════════════════════════════════════
// HEADER COMPONENT — Mega Menu Style Design
// Premium dark styling matching site sections
// ═══════════════════════════════════════════════════════════════════

interface HeaderProps {
    transparent?: boolean;
}

const menuIcons = {
    residential: Home,
    commercial: Building2,
    company: Users,
    resources: BookOpen,
};

export function Header({ transparent = false }: HeaderProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    // Close menu on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setActiveMenu(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMenuEnter = (menuKey: string) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setActiveMenu(menuKey);
    };

    const handleMenuLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveMenu(null);
        }, 200);
    };

    return (
        <>
            {/* Header Container - Full Width - Glass Effect */}
            <header
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    scrolled
                        ? 'bg-[#3a4250]/95 backdrop-blur-xl shadow-2xl'
                        : 'bg-gradient-to-b from-[#3a4250]/95 via-[#3a4250]/80 via-[#3a4250]/50 to-transparent backdrop-blur-sm'
                )}
                ref={menuRef}
            >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059]" />

                {/* Top Info Bar */}
                <div className="border-b border-white/20 bg-transparent">
                    <div className="max-w-[1600px] mx-auto px-6 md:px-8 py-2 flex items-center justify-between">
                        {/* Left - Info Items */}
                        <div className="hidden md:flex items-center gap-8 text-[14px] text-white font-medium">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center">
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                                </div>
                                <span className="font-bold text-green-400">24/7 Emergency</span>
                            </div>
                            <div className="w-px h-5 bg-white/30" />
                            <div className="flex items-center gap-2">
                                <Clock size={16} className="text-[#fef1b3]" />
                                <span>Open Today: <span className="text-white font-bold">7AM - 10PM</span></span>
                            </div>
                            <div className="w-px h-5 bg-white/30" />
                            <div className="flex items-center gap-2">
                                <MapPin size={16} className="text-[#fef1b3]" />
                                <span>Serving All NYC Boroughs</span>
                            </div>
                            <div className="w-px h-5 bg-white/30" />
                            <div className="flex items-center gap-2">
                                <BadgeCheck size={16} className="text-[#fef1b3]" />
                                <span>License #CAC1818567</span>
                            </div>
                        </div>

                        {/* Mobile - Simplified */}
                        <div className="flex md:hidden items-center gap-4 text-base text-white font-medium">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-green-400 font-bold">24/7</span>
                            </div>
                            <div className="w-px h-5 bg-white/30" />
                            <span>NYC Service</span>
                        </div>

                        {/* Right - Phone - 44px minimum touch target */}
                        <a
                            href="#"
                            className="flex items-center gap-2.5 min-h-[44px] px-4 -mr-3 text-[16px] font-bold text-white hover:text-[#fef1b3] transition-colors"
                            aria-label={`Call us at ${CONTACT.phone}`}
                        >
                            <Phone size={20} className="text-[#fef1b3]" />
                            <span>{CONTACT.phone}</span>
                        </a>
                    </div>
                </div>

                {/* Main Header Content - Centered Logo Design */}
                <div className="max-w-[1600px] mx-auto px-6 md:px-8 h-[80px] flex items-center justify-between">

                    {/* Left Navigation */}
                    <nav className="header-nav-desktop items-center gap-2 flex-1">
                        {Object.entries(MEGA_MENU).slice(0, 2).map(([key, menu]) => {
                            const Icon = menuIcons[key as keyof typeof menuIcons];
                            return (
                                <div
                                    key={key}
                                    className="relative"
                                    onMouseEnter={() => handleMenuEnter(key)}
                                    onMouseLeave={handleMenuLeave}
                                >
                                    <Link
                                        href="#"
                                        className={cn(
                                            'flex items-center gap-2 px-5 py-3 rounded-lg',
                                            'text-[14px] font-bold tracking-wide uppercase',
                                            'transition-all duration-200',
                                            activeMenu === key
                                                ? 'text-[#1a202c] bg-white'
                                                : 'text-white hover:text-white hover:bg-white/15'
                                        )}
                                    >
                                        {menu.label}
                                        <ChevronDown
                                            size={16}
                                            className={cn(
                                                'transition-transform duration-200',
                                                activeMenu === key && 'rotate-180'
                                            )}
                                        />
                                        </Link>

                                        {/* PREMIUM MEGA MENU DROPDOWN */}
                                        <AnimatePresence>
                                            {activeMenu === key && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 8 }}
                                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                                    className="absolute top-full left-0 pt-2"
                                                    onMouseEnter={() => handleMenuEnter(key)}
                                                    onMouseLeave={handleMenuLeave}
                                                >
                                                    {/* Main Container - White with high contrast */}
                                                    <div className={cn(
                                                        'relative rounded-2xl overflow-hidden',
                                                        'bg-white',
                                                        'border border-gray-200',
                                                        'shadow-2xl',
                                                        (key === 'residential' || key === 'commercial') ? 'min-w-[920px]' : 'min-w-[700px]'
                                                    )}>
                                                        {/* Top Accent Line */}
                                                        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                                                        {/* Menu Content */}
                                                        <div className="relative flex">
                                                            {/* Left Side - Navigation Links */}
                                                            <div className="flex-1 p-10">
                                                                {/* Menu Header */}
                                                                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
                                                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg">
                                                                        <Icon size={26} className="text-white" />
                                                                    </div>
                                                                    <div>
                                                                        <h3 className="font-heading text-5xl text-[#1a202c] tracking-tight">{menu.label}</h3>
                                                                        <p className="text-lg text-[#4a5568] mt-1">{menu.description}</p>
                                                                    </div>
                                                                </div>

                                                                {/* Links Grid */}
                                                                <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                                                    {menu.sections.map((section, idx) => (
                                                                        <div key={idx} className="space-y-2">
                                                                            <h4 className="text-lg font-bold tracking-[0.1em] text-[#887D72] uppercase mb-4 flex items-center gap-3">
                                                                                <span className="w-8 h-[2px] bg-gradient-to-r from-[#887D72] to-transparent rounded-full" />
                                                                                {section.title}
                                                                            </h4>
                                                                            <ul className="space-y-1">
                                                                                {section.links.map((link, linkIdx) => (
                                                                                    <li key={linkIdx}>
                                                                                        <Link
                                                                                            href="#"
                                                                                            className="group flex items-start gap-3 p-3 -mx-3 rounded-xl hover:bg-[#f7fafc] border border-transparent hover:border-gray-200 transition-all duration-200"
                                                                                            onClick={() => setActiveMenu(null)}
                                                                                        >
                                                                                            <ChevronRight size={18} className="text-[#c5a059] mt-0.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                                                                            <div>
                                                                                                <span className="block text-[15px] font-semibold text-[#1a202c] group-hover:text-[#887D72] transition-colors">
                                                                                                    {link.label}
                                                                                                </span>
                                                                                                <span className="block text-lg text-[#4a5568] mt-1 group-hover:text-[#2d3748] transition-colors">
                                                                                                    {link.description}
                                                                                                </span>
                                                                                            </div>
                                                                                        </Link>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Featured Card */}
                                                            {'featured' in menu && menu.featured && (
                                                                <div className="w-[320px] relative bg-gradient-to-br from-[#5a6270] via-[#4a5260] to-[#5a6270] border-l border-white/10">
                                                                    {/* Subtle pattern */}
                                                                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                                                    {/* Card Content */}
                                                                    <div className="relative p-8">
                                                                        {/* Badge */}
                                                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#c5a059]/20 to-[#fef1b3]/20 border border-[#c5a059]/40 mb-5">
                                                                            <Crown size={14} className="text-[#fef1b3]" />
                                                                            <span className="text-base font-bold tracking-[0.1em] uppercase bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent">
                                                                                {menu.featured.badge}
                                                                            </span>
                                                                        </div>

                                                                        {/* Icon */}
                                                                        <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-5 shadow-lg">
                                                                            <Shield size={26} className="text-[#5a6270]" />
                                                                        </div>

                                                                        {/* Title */}
                                                                        <h4 className="font-heading text-4xl text-white mb-2 leading-tight">
                                                                            {menu.featured.title}
                                                                        </h4>

                                                                        {/* Description */}
                                                                        <p className="text-lg text-white/90 leading-relaxed mb-5">
                                                                            {menu.featured.description}
                                                                        </p>

                                                                        {/* Benefits */}
                                                                        <div className="space-y-2.5 mb-6">
                                                                            {[
                                                                                '24/7 Priority Support',
                                                                                '20% Off All Repairs',
                                                                                'Annual Tune-Up Included',
                                                                            ].map((benefit, idx) => (
                                                                                <div key={idx} className="flex items-center gap-3 text-base text-white">
                                                                                    <CheckCircle size={16} className="text-[#fef1b3] flex-shrink-0" />
                                                                                    <span>{benefit}</span>
                                                                                </div>
                                                                            ))}
                                                                        </div>

                                                                        {/* Price + CTA */}
                                                                        <div className="flex items-center justify-between pt-5 border-t border-white/10">
                                                                            <div>
                                                                                <span className="text-lg text-white/80 block mb-1">Starting at</span>
                                                                                <span className="font-heading text-4xl text-white">
                                                                                    {menu.featured.price}
                                                                                </span>
                                                                                <span className="text-lg text-white/70">/mo</span>
                                                                            </div>

                                                                            <Link
                                                                                href="#"
                                                                                className={cn(
                                                                                    'flex items-center gap-2 py-2.5 px-4 rounded-xl',
                                                                                    'bg-white hover:bg-[#f8f9fa]',
                                                                                    'text-[#5a6270] text-base font-bold',
                                                                                    'border border-white/20',
                                                                                    'shadow-lg',
                                                                                    'transform hover:-translate-y-0.5',
                                                                                    'transition-all duration-300 ease-out'
                                                                                )}
                                                                                onClick={() => setActiveMenu(null)}
                                                                            >
                                                                                <span>Learn More</span>
                                                                                <ArrowRight size={16} />
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Stats Section (for company) */}
                                                            {'stats' in menu && menu.stats && (
                                                                <div className="w-[240px] bg-gradient-to-br from-[#4a5260] to-[#3a4250] border-l border-white/10 p-8">
                                                                    <h4 className="text-lg font-bold tracking-[0.1em] text-[#c5a059] uppercase mb-6 flex items-center gap-2">
                                                                        <Zap size={14} />
                                                                        By The Numbers
                                                                    </h4>
                                                                    <div className="space-y-6">
                                                                        {menu.stats.map((stat, idx) => (
                                                                            <div key={idx}>
                                                                                <div className="font-heading text-5xl text-white mb-1">{stat.value}</div>
                                                                                <div className="text-lg text-white/70 uppercase tracking-wider">{stat.label}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>

                                                                    {/* Trust Badge */}
                                                                    <div className="mt-8 pt-6 border-t border-white/10">
                                                                        <div className="flex items-center gap-1.5 mb-2">
                                                                            {[...Array(5)].map((_, i) => (
                                                                                <Star key={i} size={16} className="text-[#c5a059] fill-[#c5a059]" />
                                                                            ))}
                                                                        </div>
                                                                        <p className="text-lg text-white/80">
                                                                            {totalReviews.toLocaleString()}+ verified reviews
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* CTA Section (for resources) */}
                                                            {'cta' in menu && menu.cta && (
                                                                <div className="w-[260px] relative bg-gradient-to-br from-[#4a5260] to-[#3a4250] border-l border-white/10">
                                                                    <div className="relative h-full p-8 flex flex-col">
                                                                        <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-5 shadow-lg">
                                                                            <Phone size={24} className="text-[#5a6270]" />
                                                                        </div>

                                                                        <h4 className="font-heading text-4xl text-white mb-3">
                                                                            {menu.cta.title}
                                                                        </h4>
                                                                        <p className="text-lg text-white/80 leading-relaxed mb-6 flex-grow">
                                                                            {menu.cta.description}
                                                                        </p>

                                                                        <Link
                                                                            href="#"
                                                                            className={cn(
                                                                                'flex items-center justify-center gap-2 py-3 px-5 rounded-xl',
                                                                                'bg-white hover:bg-[#f8f9fa]',
                                                                                'text-[#5a6270] text-base font-bold',
                                                                                'border border-gray-200 shadow-lg',
                                                                                'transition-all duration-300'
                                                                            )}
                                                                            onClick={() => setActiveMenu(null)}
                                                                        >
                                                                            {menu.cta.buttonText}
                                                                            <ArrowRight size={16} />
                                                                        </Link>

                                                                        {/* Phone Link */}
                                                                        <a
                                                                            href="#"
                                                                            className="flex items-center justify-center gap-2 mt-4 text-lg text-white/80 hover:text-[#c5a059] transition-colors font-medium"
                                                                        >
                                                                            <Phone size={16} />
                                                                            {CONTACT.phone}
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Premium Bottom Bar */}
                                                        <div className="relative px-10 py-5 bg-[#3a4250] border-t border-white/10">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-8 text-lg text-white/80">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                                                            <Clock size={12} className="text-green-400" />
                                                                        </div>
                                                                        <span>24/7 Emergency</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-[#c5a059]/20 flex items-center justify-center">
                                                                            <Shield size={12} className="text-[#c5a059]" />
                                                                        </div>
                                                                        <span>Licensed & Insured</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-[#c5a059]/20 flex items-center justify-center">
                                                                            <Star size={12} className="text-[#c5a059]" />
                                                                        </div>
                                                                        <span>4.9★ Rated</span>
                                                                    </div>
                                                                </div>
                                                                <Link
                                                                    href="#"
                                                                    className="flex items-center gap-2 text-base font-bold text-[#c5a059] hover:text-[#fef1b3] transition-colors group"
                                                                    onClick={() => setActiveMenu(null)}
                                                                >
                                                                    <span>Schedule Service</span>
                                                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                    </nav>

                    {/* Center Logo */}
                    <Link href="/" className="flex items-center group mx-8">
                        <Image
                            src="/logo-white.svg"
                            alt="DBN HVAC"
                            width={160}
                            height={64}
                            className="h-16 w-auto"
                            priority
                        />
                    </Link>

                    {/* Right Navigation */}
                    <nav className="header-nav-desktop items-center gap-2 flex-1 justify-end">
                        {Object.entries(MEGA_MENU).slice(2, 4).map(([key, menu]) => {
                            const Icon = menuIcons[key as keyof typeof menuIcons];
                            return (
                                <div
                                    key={key}
                                    className="relative"
                                    onMouseEnter={() => handleMenuEnter(key)}
                                    onMouseLeave={handleMenuLeave}
                                >
                                    <Link
                                        href="#"
                                        className={cn(
                                            'flex items-center gap-2 px-5 py-3 rounded-lg',
                                            'text-[14px] font-bold tracking-wide uppercase',
                                            'transition-all duration-200',
                                            activeMenu === key
                                                ? 'text-[#1a202c] bg-white'
                                                : 'text-white hover:text-white hover:bg-white/15'
                                        )}
                                    >
                                        {menu.label}
                                        <ChevronDown
                                            size={16}
                                            className={cn(
                                                'transition-transform duration-200',
                                                activeMenu === key && 'rotate-180'
                                            )}
                                        />
                                    </Link>

                                    {/* MEGA MENU DROPDOWN - Same as left nav */}
                                    <AnimatePresence>
                                        {activeMenu === key && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                                className="absolute top-full right-0 pt-2"
                                                onMouseEnter={() => handleMenuEnter(key)}
                                                onMouseLeave={handleMenuLeave}
                                            >
                                                <div className={cn(
                                                    'relative rounded-2xl overflow-hidden',
                                                    'bg-white',
                                                    'border border-gray-200',
                                                    'shadow-2xl',
                                                    'min-w-[720px]'
                                                )}>
                                                    {/* Top Accent Line */}
                                                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#887D72] via-[#c5a059] to-[#887D72]" />

                                                    <div className="relative flex">
                                                        <div className="flex-1 p-10">
                                                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
                                                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg">
                                                                    <Icon size={26} className="text-white" />
                                                                </div>
                                                                <div>
                                                                    <h3 className="font-heading text-5xl text-[#1a202c] tracking-tight">{menu.label}</h3>
                                                                    <p className="text-lg text-[#4a5568] mt-1">{menu.description}</p>
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                                                {menu.sections.map((section, idx) => (
                                                                    <div key={idx} className="space-y-2">
                                                                        <h4 className="text-lg font-bold tracking-[0.1em] text-[#887D72] uppercase mb-4 flex items-center gap-3">
                                                                            <span className="w-8 h-[2px] bg-gradient-to-r from-[#887D72] to-transparent rounded-full" />
                                                                            {section.title}
                                                                        </h4>
                                                                        <ul className="space-y-1">
                                                                            {section.links.map((link, linkIdx) => (
                                                                                <li key={linkIdx}>
                                                                                    <Link
                                                                                        href="#"
                                                                                        className="group flex items-start gap-3 p-3 -mx-3 rounded-xl hover:bg-[#f7fafc] border border-transparent hover:border-gray-200 transition-all duration-200"
                                                                                        onClick={() => setActiveMenu(null)}
                                                                                    >
                                                                                        <ChevronRight size={18} className="text-[#c5a059] mt-0.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                                                                        <div>
                                                                                            <span className="block text-[15px] font-semibold text-[#1a202c] group-hover:text-[#887D72] transition-colors">
                                                                                                {link.label}
                                                                                            </span>
                                                                                            <span className="block text-lg text-[#4a5568] mt-1 group-hover:text-[#2d3748] transition-colors">
                                                                                                {link.description}
                                                                                            </span>
                                                                                        </div>
                                                                                    </Link>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {'stats' in menu && menu.stats && (
                                                            <div className="w-[240px] bg-gradient-to-br from-[#4a5260] to-[#3a4250] border-l border-white/10 p-8">
                                                                <h4 className="text-lg font-bold tracking-[0.1em] text-[#c5a059] uppercase mb-6 flex items-center gap-2">
                                                                    <Zap size={14} />
                                                                    By The Numbers
                                                                </h4>
                                                                <div className="space-y-6">
                                                                    {menu.stats.map((stat, idx) => (
                                                                        <div key={idx}>
                                                                            <div className="font-heading text-5xl text-white mb-1">{stat.value}</div>
                                                                            <div className="text-lg text-white/70 uppercase tracking-wider">{stat.label}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div className="mt-8 pt-6 border-t border-white/10">
                                                                    <div className="flex items-center gap-1.5 mb-2">
                                                                        {[...Array(5)].map((_, i) => (
                                                                            <Star key={i} size={16} className="text-[#c5a059] fill-[#c5a059]" />
                                                                        ))}
                                                                    </div>
                                                                    <p className="text-lg text-white/80">
                                                                        {totalReviews.toLocaleString()}+ verified reviews
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {'cta' in menu && menu.cta && (
                                                            <div className="w-[260px] relative bg-gradient-to-br from-[#4a5260] to-[#3a4250] border-l border-white/10">
                                                                <div className="relative h-full p-8 flex flex-col">
                                                                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-5 shadow-lg">
                                                                        <Phone size={24} className="text-[#5a6270]" />
                                                                    </div>
                                                                    <h4 className="font-heading text-4xl text-white mb-3">{menu.cta.title}</h4>
                                                                    <p className="text-lg text-white/80 leading-relaxed mb-6 flex-grow">{menu.cta.description}</p>
                                                                    <Link
                                                                        href="#"
                                                                        className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white hover:bg-[#f8f9fa] text-[#5a6270] text-base font-bold border border-gray-200 shadow-lg transition-all duration-300"
                                                                        onClick={() => setActiveMenu(null)}
                                                                    >
                                                                        {menu.cta.buttonText}
                                                                        <ArrowRight size={16} />
                                                                    </Link>
                                                                    <a href="#" className="flex items-center justify-center gap-2 mt-4 text-lg text-white/80 hover:text-[#c5a059] transition-colors font-medium">
                                                                        <Phone size={16} />
                                                                        {CONTACT.phone}
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="relative px-10 py-5 bg-[#3a4250] border-t border-white/10">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-8 text-lg text-white/80">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                                                        <Clock size={12} className="text-green-400" />
                                                                    </div>
                                                                    <span>24/7 Emergency</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-full bg-[#c5a059]/20 flex items-center justify-center">
                                                                        <Shield size={12} className="text-[#c5a059]" />
                                                                    </div>
                                                                    <span>Licensed & Insured</span>
                                                                </div>
                                                            </div>
                                                            <Link
                                                                href="#"
                                                                className="flex items-center gap-2 text-base font-bold text-[#c5a059] hover:text-[#fef1b3] transition-colors group"
                                                                onClick={() => setActiveMenu(null)}
                                                            >
                                                                <span>Schedule Service</span>
                                                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}

                        {/* CTA Button */}
                        <Link
                            href="#"
                            className={cn(
                                'flex items-center gap-2.5 py-3 px-6 rounded-xl ml-4',
                                'bg-gradient-to-r from-[#887D72] to-[#7D8597] hover:from-[#9a8f84] hover:to-[#8e95a6]',
                                'text-white text-[14px] font-bold',
                                'shadow-[0_4px_16px_rgba(136,125,114,0.25)] hover:shadow-[0_8px_24px_rgba(136,125,114,0.35)]',
                                'transform hover:-translate-y-0.5',
                                'transition-all duration-300 ease-out'
                            )}
                        >
                            <span>Get Estimate</span>
                            <ArrowRight size={14} />
                        </Link>
                    </nav>

                    {/* Mobile Menu Button - 44x44px minimum touch target */}
                    <button
                        className="header-nav-mobile min-w-[44px] min-h-[44px] flex items-center justify-center text-white rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open menu"
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>

            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                            variants={mobileMenuOverlay}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            onClick={() => setMobileMenuOpen(false)}
                        />

                        {/* Panel */}
                        <motion.div
                            id="mobile-menu"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Main navigation menu"
                            className="fixed top-0 right-0 bottom-0 w-full max-w-[380px] bg-white z-[101] flex flex-col overflow-hidden border-l border-gray-200"
                            variants={mobileMenuPanel}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-5 border-b border-gray-200">
                                <span className="font-heading text-lg text-[#5a6270]">Menu</span>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5a6270] hover:text-[#887D72] transition-colors rounded-lg bg-gray-100"
                                    aria-label="Close menu"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Navigation */}
                            <div className="flex-1 overflow-y-auto">
                                <nav className="p-4" aria-label="Mobile navigation">
                                    {Object.entries(MEGA_MENU).map(([key, menu]) => {
                                        const Icon = menuIcons[key as keyof typeof menuIcons];
                                        const isOpen = mobileSubmenu === key;

                                        return (
                                            <div key={key} className="border-b border-gray-200">
                                                <button
                                                    onClick={() => setMobileSubmenu(isOpen ? null : key)}
                                                    className="w-full min-h-[56px] flex items-center justify-between py-4 px-2 text-[#5a6270]"
                                                    aria-expanded={isOpen}
                                                    aria-controls={`mobile-submenu-${key}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#887D72]/20 to-[#7D8597]/20 flex items-center justify-center border border-gray-200">
                                                            <Icon size={16} className="text-[#887D72]" />
                                                        </div>
                                                        <div className="text-left">
                                                            <span className="block text-base font-semibold">{menu.label}</span>
                                                            <span className="block text-base text-[#5a6270]">{menu.description}</span>
                                                        </div>
                                                    </div>
                                                    <ChevronDown
                                                        size={16}
                                                        className={cn(
                                                            'text-[#7D8597] transition-transform duration-200',
                                                            isOpen && 'rotate-180'
                                                        )}
                                                    />
                                                </button>

                                                <AnimatePresence>
                                                    {isOpen && (
                                                        <motion.div
                                                            id={`mobile-submenu-${key}`}
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="overflow-hidden"
                                                            role="region"
                                                            aria-label={`${menu.label} submenu`}
                                                        >
                                                            <div className="pl-4 pr-2 pb-4 space-y-4">
                                                                {menu.sections.map((section, idx) => (
                                                                    <div key={idx}>
                                                                        <h4 className="text-lg font-bold tracking-[0.1em] text-[#7D8597] uppercase mb-2 px-2">
                                                                            {section.title}
                                                                        </h4>
                                                                        <ul className="space-y-1">
                                                                            {section.links.map((link, linkIdx) => (
                                                                                <li key={linkIdx}>
                                                                                    <Link
                                                                                        href="#"
                                                                                        className="flex items-center gap-2 min-h-[44px] py-2 px-3 rounded-lg text-base text-[#5a6270] hover:text-[#5a6270] hover:bg-gray-100 transition-colors"
                                                                                        onClick={() => {
                                                                                            setMobileMenuOpen(false);
                                                                                            setMobileSubmenu(null);
                                                                                        }}
                                                                                    >
                                                                                        <ChevronRight size={14} className="text-[#887D72]" />
                                                                                        {link.label}
                                                                                    </Link>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}

                                                                {/* Featured card in mobile - 48px min height */}
                                                                {'featured' in menu && menu.featured && (
                                                                    <Link
                                                                        href="#"
                                                                        className="block min-h-[48px] p-4 rounded-lg bg-gray-100 border border-gray-200"
                                                                        onClick={() => {
                                                                            setMobileMenuOpen(false);
                                                                            setMobileSubmenu(null);
                                                                        }}
                                                                    >
                                                                        <span className="inline-flex items-center gap-1 text-base font-bold tracking-wider text-[#887D72] mb-1">
                                                                            <Crown size={12} />
                                                                            {menu.featured.badge}
                                                                        </span>
                                                                        <h5 className="font-semibold text-[#5a6270] text-base mb-0.5">{menu.featured.title}</h5>
                                                                        <p className="text-base text-[#5a6270]">{menu.featured.price}</p>
                                                                    </Link>
                                                                )}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        );
                                    })}
                                </nav>
                            </div>

                            {/* Footer */}
                            <div className="p-5 border-t border-gray-200 space-y-3 bg-gray-50">
                                <a
                                    href="#"
                                    className="flex items-center justify-center gap-2 min-h-[48px] text-[#5a6270] bg-white rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                                    aria-label={`Call us at ${CONTACT.phone}`}
                                >
                                    <Phone size={18} />
                                    <span className="text-base font-semibold">{CONTACT.phone}</span>
                                </a>
                                <Link
                                    href="#"
                                    className={cn(
                                        'flex items-center justify-center gap-2 min-h-[48px] rounded-lg w-full',
                                        'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                        'text-white text-base font-semibold',
                                        'shadow-[0_4px_12px_rgba(136,125,114,0.25)]'
                                    )}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Get Free Estimate
                                    <ArrowRight size={18} />
                                </Link>
                                <div className="flex items-center justify-center gap-4 pt-2">
                                    <div className="flex items-center gap-1.5 text-base text-[#5a6270]">
                                        <Shield size={10} className="text-green-400" />
                                        Licensed
                                    </div>
                                    <div className="flex items-center gap-1.5 text-base text-[#5a6270]">
                                        <Clock size={10} className="text-[#887D72]" />
                                        24/7 Service
                                    </div>
                                    <div className="flex items-center gap-1.5 text-base text-[#5a6270]">
                                        <Star size={10} className="text-[#c5a059]" />
                                        4.9 Rating
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

export default Header;
