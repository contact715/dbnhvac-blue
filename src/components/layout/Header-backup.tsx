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
            {/* Header Container - Full Width */}
            <header
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    scrolled
                        ? 'bg-[#060606]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
                        : 'bg-[#060606]'
                )}
                ref={menuRef}
            >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#887D72]/30 to-transparent" />

                {/* Top Info Bar */}
                <div className="border-b border-[rgba(255,255,255,0.08)] bg-[#060606]">
                    <div className="max-w-[1600px] mx-auto px-6 md:px-8 py-1 flex items-center justify-between">
                        {/* Left - Info Items */}
                        <div className="hidden md:flex items-center gap-6 text-[13px] text-[rgba(255,255,255,0.75)]">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                </div>
                                <span className="font-semibold text-green-400">24/7 Emergency</span>
                            </div>
                            <div className="w-px h-4 bg-[rgba(255,255,255,0.15)]" />
                            <div className="flex items-center gap-2">
                                <Clock size={14} className="text-[#c4b5a5]" />
                                <span>Open Today: <span className="text-white font-semibold">7AM - 10PM</span></span>
                            </div>
                            <div className="w-px h-4 bg-[rgba(255,255,255,0.15)]" />
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-[#c4b5a5]" />
                                <span>Serving All NYC Boroughs</span>
                            </div>
                            <div className="w-px h-4 bg-[rgba(255,255,255,0.15)]" />
                            <div className="flex items-center gap-2">
                                <BadgeCheck size={14} className="text-[#c4b5a5]" />
                                <span>License #CAC1818567</span>
                            </div>
                        </div>

                        {/* Mobile - Simplified */}
                        <div className="flex md:hidden items-center gap-3 text-[12px] text-[rgba(255,255,255,0.75)]">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-green-400 font-semibold">24/7</span>
                            </div>
                            <div className="w-px h-4 bg-[rgba(255,255,255,0.15)]" />
                            <span>NYC Service</span>
                        </div>

                        {/* Right - Phone - 44px minimum touch target */}
                        <a
                            href={`tel:${CONTACT.phoneRaw}`}
                            className="flex items-center gap-2 min-h-[44px] px-3 -mr-3 text-[14px] font-bold text-white hover:text-[#c4b5a5] transition-colors"
                            aria-label={`Call us at ${CONTACT.phone}`}
                        >
                            <Phone size={18} className="text-[#c4b5a5]" />
                            <span>{CONTACT.phone}</span>
                        </a>
                    </div>
                </div>

                {/* Main Header Content - Centered Logo Design */}
                <div className="max-w-[1600px] mx-auto px-6 md:px-8 h-[70px] flex items-center justify-between">

                    {/* Left Navigation */}
                    <nav className="header-nav-desktop items-center gap-1 flex-1">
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
                                        href={menu.href}
                                        className={cn(
                                            'flex items-center gap-1.5 px-4 py-2.5 rounded-lg',
                                            'text-[12px] font-semibold tracking-wide uppercase',
                                            'transition-all duration-200',
                                            activeMenu === key
                                                ? 'text-white bg-[rgba(255,255,255,0.08)]'
                                                : 'text-[rgba(255,255,255,0.6)] hover:text-white'
                                        )}
                                    >
                                        {menu.label}
                                        <ChevronDown
                                            size={14}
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
                                                    {/* Main Container */}
                                                    <div className={cn(
                                                        'relative rounded-2xl overflow-hidden',
                                                        'bg-[#111111]',
                                                        'border border-[rgba(255,255,255,0.12)]',
                                                        'shadow-[0_25px_80px_-10px_rgba(0,0,0,0.8)]',
                                                        (key === 'residential' || key === 'commercial') ? 'min-w-[920px]' : 'min-w-[700px]'
                                                    )}>
                                                        {/* Top Accent Line */}
                                                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#887D72] via-[#c4b5a5] to-[#887D72]" />

                                                        {/* Menu Content */}
                                                        <div className="relative flex">
                                                            {/* Left Side - Navigation Links */}
                                                            <div className="flex-1 p-10">
                                                                {/* Menu Header */}
                                                                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[rgba(255,255,255,0.1)]">
                                                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#9a8f84] via-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg">
                                                                        <Icon size={26} className="text-white" />
                                                                    </div>
                                                                    <div>
                                                                        <h3 className="font-heading text-3xl text-white tracking-tight">{menu.label}</h3>
                                                                        <p className="text-base text-[rgba(255,255,255,0.7)] mt-1">{menu.description}</p>
                                                                    </div>
                                                                </div>

                                                                {/* Links Grid */}
                                                                <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                                                    {menu.sections.map((section, idx) => (
                                                                        <div key={idx} className="space-y-2">
                                                                            <h4 className="text-xs font-bold tracking-[0.2em] text-[#d4c5b5] uppercase mb-4 flex items-center gap-3">
                                                                                <span className="w-8 h-[2px] bg-gradient-to-r from-[#887D72] to-transparent rounded-full" />
                                                                                {section.title}
                                                                            </h4>
                                                                            <ul className="space-y-1">
                                                                                {section.links.map((link, linkIdx) => (
                                                                                    <li key={linkIdx}>
                                                                                        <Link
                                                                                            href={link.href}
                                                                                            className="group flex items-start gap-3 p-3 -mx-3 rounded-xl hover:bg-[rgba(255,255,255,0.08)] border border-transparent hover:border-[rgba(255,255,255,0.08)] transition-all duration-200"
                                                                                            onClick={() => setActiveMenu(null)}
                                                                                        >
                                                                                            <ChevronRight size={18} className="text-[#c4b5a5] mt-0.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                                                                            <div>
                                                                                                <span className="block text-[15px] font-semibold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                                                                    {link.label}
                                                                                                </span>
                                                                                                <span className="block text-[13px] text-[rgba(255,255,255,0.6)] mt-1 group-hover:text-[rgba(255,255,255,0.8)] transition-colors">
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
                                                                <div className="w-[320px] relative bg-[#0d0d0d] border-l border-[rgba(255,255,255,0.1)]">
                                                                    {/* Card Content */}
                                                                    <div className="relative p-8">
                                                                        {/* Badge */}
                                                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(136,125,114,0.2)] border border-[rgba(136,125,114,0.3)] mb-5">
                                                                            <Crown size={14} className="text-[#c4b5a5]" />
                                                                            <span className="text-xs font-bold tracking-[0.1em] text-white uppercase">
                                                                                {menu.featured.badge}
                                                                            </span>
                                                                        </div>

                                                                        {/* Icon */}
                                                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center mb-5 shadow-lg">
                                                                            <Shield size={26} className="text-white" />
                                                                        </div>

                                                                        {/* Title */}
                                                                        <h4 className="font-heading text-2xl text-white mb-2 leading-tight">
                                                                            {menu.featured.title}
                                                                        </h4>

                                                                        {/* Description */}
                                                                        <p className="text-sm text-[rgba(255,255,255,0.7)] leading-relaxed mb-5">
                                                                            {menu.featured.description}
                                                                        </p>

                                                                        {/* Benefits */}
                                                                        <div className="space-y-2.5 mb-6">
                                                                            {[
                                                                                '24/7 Priority Support',
                                                                                '20% Off All Repairs',
                                                                                'Annual Tune-Up Included',
                                                                            ].map((benefit, idx) => (
                                                                                <div key={idx} className="flex items-center gap-3 text-sm text-white">
                                                                                    <CheckCircle size={16} className="text-[#c4b5a5] flex-shrink-0" />
                                                                                    <span>{benefit}</span>
                                                                                </div>
                                                                            ))}
                                                                        </div>

                                                                        {/* Price + CTA */}
                                                                        <div className="flex items-center justify-between pt-5 border-t border-[rgba(255,255,255,0.1)]">
                                                                            <div>
                                                                                <span className="text-xs text-[rgba(255,255,255,0.5)] block mb-1">Starting at</span>
                                                                                <span className="font-heading text-2xl text-white">
                                                                                    {menu.featured.price}
                                                                                </span>
                                                                                <span className="text-sm text-[rgba(255,255,255,0.5)]">/mo</span>
                                                                            </div>

                                                                            <Link
                                                                                href={menu.featured.href}
                                                                                className={cn(
                                                                                    'flex items-center gap-2 py-2.5 px-4 rounded-xl',
                                                                                    'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                                                                    'text-white text-sm font-bold',
                                                                                    'shadow-lg',
                                                                                    'hover:shadow-xl',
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
                                                                <div className="w-[240px] bg-[rgba(255,255,255,0.03)] border-l border-[rgba(255,255,255,0.1)] p-8">
                                                                    <h4 className="text-xs font-bold tracking-[0.2em] text-[#c4b5a5] uppercase mb-6 flex items-center gap-2">
                                                                        <Zap size={14} />
                                                                        By The Numbers
                                                                    </h4>
                                                                    <div className="space-y-6">
                                                                        {menu.stats.map((stat, idx) => (
                                                                            <div key={idx}>
                                                                                <div className="font-heading text-4xl text-white mb-1">{stat.value}</div>
                                                                                <div className="text-sm text-[rgba(255,255,255,0.6)] uppercase tracking-wider">{stat.label}</div>
                                                                            </div>
                                                                        ))}
                                                                    </div>

                                                                    {/* Trust Badge */}
                                                                    <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.1)]">
                                                                        <div className="flex items-center gap-1.5 mb-2">
                                                                            {[...Array(5)].map((_, i) => (
                                                                                <Star key={i} size={16} className="text-[#c5a059] fill-[#c5a059]" />
                                                                            ))}
                                                                        </div>
                                                                        <p className="text-sm text-[rgba(255,255,255,0.6)]">
                                                                            {totalReviews.toLocaleString()}+ verified reviews
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* CTA Section (for resources) */}
                                                            {'cta' in menu && menu.cta && (
                                                                <div className="w-[260px] relative bg-[rgba(255,255,255,0.03)] border-l border-[rgba(255,255,255,0.1)]">
                                                                    <div className="relative h-full p-8 flex flex-col">
                                                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7D8597] to-[#887D72] flex items-center justify-center mb-5 shadow-lg">
                                                                            <Phone size={24} className="text-white" />
                                                                        </div>

                                                                        <h4 className="font-heading text-2xl text-white mb-3">
                                                                            {menu.cta.title}
                                                                        </h4>
                                                                        <p className="text-sm text-[rgba(255,255,255,0.7)] leading-relaxed mb-6 flex-grow">
                                                                            {menu.cta.description}
                                                                        </p>

                                                                        <Link
                                                                            href={menu.cta.href}
                                                                            className={cn(
                                                                                'flex items-center justify-center gap-2 py-3 px-5 rounded-xl',
                                                                                'bg-white hover:bg-[rgba(255,255,255,0.95)]',
                                                                                'text-[#060606] text-sm font-bold',
                                                                                'transition-all duration-300'
                                                                            )}
                                                                            onClick={() => setActiveMenu(null)}
                                                                        >
                                                                            {menu.cta.buttonText}
                                                                            <ArrowRight size={16} />
                                                                        </Link>

                                                                        {/* Phone Link */}
                                                                        <a
                                                                            href={`tel:${CONTACT.phoneRaw}`}
                                                                            className="flex items-center justify-center gap-2 mt-4 text-sm text-[rgba(255,255,255,0.7)] hover:text-white transition-colors font-medium"
                                                                        >
                                                                            <Phone size={16} />
                                                                            {CONTACT.phone}
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Premium Bottom Bar */}
                                                        <div className="relative px-10 py-5 bg-[rgba(255,255,255,0.03)] border-t border-[rgba(255,255,255,0.1)]">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-8 text-sm text-[rgba(255,255,255,0.7)]">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                                                            <Clock size={12} className="text-green-400" />
                                                                        </div>
                                                                        <span>24/7 Emergency</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-6 h-6 rounded-full bg-[#887D72]/20 flex items-center justify-center">
                                                                            <Shield size={12} className="text-[#c4b5a5]" />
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
                                                                    href="/contact"
                                                                    className="flex items-center gap-2 text-sm font-bold text-[#c4b5a5] hover:text-white transition-colors group"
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
                    <nav className="header-nav-desktop items-center gap-1 flex-1 justify-end">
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
                                        href={menu.href}
                                        className={cn(
                                            'flex items-center gap-1.5 px-4 py-2.5 rounded-lg',
                                            'text-[12px] font-semibold tracking-wide uppercase',
                                            'transition-all duration-200',
                                            activeMenu === key
                                                ? 'text-white bg-[rgba(255,255,255,0.08)]'
                                                : 'text-[rgba(255,255,255,0.6)] hover:text-white'
                                        )}
                                    >
                                        {menu.label}
                                        <ChevronDown
                                            size={14}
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
                                                    'bg-[#111111]',
                                                    'border border-[rgba(255,255,255,0.12)]',
                                                    'shadow-[0_25px_80px_-10px_rgba(0,0,0,0.8)]',
                                                    'min-w-[720px]'
                                                )}>
                                                    {/* Top Accent Line */}
                                                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#887D72] via-[#c4b5a5] to-[#887D72]" />

                                                    <div className="relative flex">
                                                        <div className="flex-1 p-10">
                                                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[rgba(255,255,255,0.1)]">
                                                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#9a8f84] via-[#887D72] to-[#7D8597] flex items-center justify-center shadow-lg">
                                                                    <Icon size={26} className="text-white" />
                                                                </div>
                                                                <div>
                                                                    <h3 className="font-heading text-3xl text-white tracking-tight">{menu.label}</h3>
                                                                    <p className="text-base text-[rgba(255,255,255,0.7)] mt-1">{menu.description}</p>
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                                                {menu.sections.map((section, idx) => (
                                                                    <div key={idx} className="space-y-2">
                                                                        <h4 className="text-xs font-bold tracking-[0.2em] text-[#d4c5b5] uppercase mb-4 flex items-center gap-3">
                                                                            <span className="w-8 h-[2px] bg-gradient-to-r from-[#887D72] to-transparent rounded-full" />
                                                                            {section.title}
                                                                        </h4>
                                                                        <ul className="space-y-1">
                                                                            {section.links.map((link, linkIdx) => (
                                                                                <li key={linkIdx}>
                                                                                    <Link
                                                                                        href={link.href}
                                                                                        className="group flex items-start gap-3 p-3 -mx-3 rounded-xl hover:bg-[rgba(255,255,255,0.08)] border border-transparent hover:border-[rgba(255,255,255,0.08)] transition-all duration-200"
                                                                                        onClick={() => setActiveMenu(null)}
                                                                                    >
                                                                                        <ChevronRight size={18} className="text-[#c4b5a5] mt-0.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                                                                                        <div>
                                                                                            <span className="block text-[15px] font-semibold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                                                                {link.label}
                                                                                            </span>
                                                                                            <span className="block text-[13px] text-[rgba(255,255,255,0.6)] mt-1 group-hover:text-[rgba(255,255,255,0.8)] transition-colors">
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
                                                            <div className="w-[240px] bg-[rgba(255,255,255,0.03)] border-l border-[rgba(255,255,255,0.1)] p-8">
                                                                <h4 className="text-xs font-bold tracking-[0.2em] text-[#c4b5a5] uppercase mb-6 flex items-center gap-2">
                                                                    <Zap size={14} />
                                                                    By The Numbers
                                                                </h4>
                                                                <div className="space-y-6">
                                                                    {menu.stats.map((stat, idx) => (
                                                                        <div key={idx}>
                                                                            <div className="font-heading text-4xl text-white mb-1">{stat.value}</div>
                                                                            <div className="text-sm text-[rgba(255,255,255,0.6)] uppercase tracking-wider">{stat.label}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.1)]">
                                                                    <div className="flex items-center gap-1.5 mb-2">
                                                                        {[...Array(5)].map((_, i) => (
                                                                            <Star key={i} size={16} className="text-[#c5a059] fill-[#c5a059]" />
                                                                        ))}
                                                                    </div>
                                                                    <p className="text-sm text-[rgba(255,255,255,0.6)]">
                                                                        {totalReviews.toLocaleString()}+ verified reviews
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {'cta' in menu && menu.cta && (
                                                            <div className="w-[260px] relative bg-[rgba(255,255,255,0.03)] border-l border-[rgba(255,255,255,0.1)]">
                                                                <div className="relative h-full p-8 flex flex-col">
                                                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7D8597] to-[#887D72] flex items-center justify-center mb-5 shadow-lg">
                                                                        <Phone size={24} className="text-white" />
                                                                    </div>
                                                                    <h4 className="font-heading text-2xl text-white mb-3">{menu.cta.title}</h4>
                                                                    <p className="text-sm text-[rgba(255,255,255,0.7)] leading-relaxed mb-6 flex-grow">{menu.cta.description}</p>
                                                                    <Link
                                                                        href={menu.cta.href}
                                                                        className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white hover:bg-[rgba(255,255,255,0.95)] text-[#060606] text-sm font-bold transition-all duration-300"
                                                                        onClick={() => setActiveMenu(null)}
                                                                    >
                                                                        {menu.cta.buttonText}
                                                                        <ArrowRight size={16} />
                                                                    </Link>
                                                                    <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center justify-center gap-2 mt-4 text-sm text-[rgba(255,255,255,0.7)] hover:text-white transition-colors font-medium">
                                                                        <Phone size={16} />
                                                                        {CONTACT.phone}
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="relative px-10 py-5 bg-[rgba(255,255,255,0.03)] border-t border-[rgba(255,255,255,0.1)]">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-8 text-sm text-[rgba(255,255,255,0.7)]">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                                                        <Clock size={12} className="text-green-400" />
                                                                    </div>
                                                                    <span>24/7 Emergency</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-full bg-[#887D72]/20 flex items-center justify-center">
                                                                        <Shield size={12} className="text-[#c4b5a5]" />
                                                                    </div>
                                                                    <span>Licensed & Insured</span>
                                                                </div>
                                                            </div>
                                                            <Link
                                                                href="/contact"
                                                                className="flex items-center gap-2 text-sm font-bold text-[#c4b5a5] hover:text-white transition-colors group"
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
                            href="/contact"
                            className={cn(
                                'flex items-center gap-2 py-2.5 px-5 rounded-xl ml-4',
                                'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                'text-white text-[12px] font-semibold',
                                'shadow-[0_4px_15px_rgba(136,125,114,0.3)]',
                                'hover:shadow-[0_6px_20px_rgba(136,125,114,0.4)]',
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
                        className="header-nav-mobile min-w-[44px] min-h-[44px] flex items-center justify-center text-white rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)]"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open menu"
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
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
                            className="fixed top-0 right-0 bottom-0 w-full max-w-[380px] bg-[#0a0a0a] z-[101] flex flex-col overflow-hidden border-l border-[rgba(255,255,255,0.08)]"
                            variants={mobileMenuPanel}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-5 border-b border-[rgba(255,255,255,0.06)]">
                                <span className="font-heading text-lg text-white">Menu</span>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#887D72] transition-colors rounded-lg bg-[rgba(255,255,255,0.05)]"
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
                                            <div key={key} className="border-b border-[rgba(255,255,255,0.06)]">
                                                <button
                                                    onClick={() => setMobileSubmenu(isOpen ? null : key)}
                                                    className="w-full min-h-[56px] flex items-center justify-between py-4 px-2 text-white"
                                                    aria-expanded={isOpen}
                                                    aria-controls={`mobile-submenu-${key}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#887D72]/30 to-[#7D8597]/30 flex items-center justify-center border border-[rgba(255,255,255,0.06)]">
                                                            <Icon size={16} className="text-[#887D72]" />
                                                        </div>
                                                        <div className="text-left">
                                                            <span className="block text-sm font-semibold">{menu.label}</span>
                                                            <span className="block text-[10px] text-[rgba(255,255,255,0.45)]">{menu.description}</span>
                                                        </div>
                                                    </div>
                                                    <ChevronDown
                                                        size={16}
                                                        className={cn(
                                                            'text-[rgba(255,255,255,0.4)] transition-transform duration-200',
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
                                                                        <h4 className="text-[9px] font-bold tracking-[0.2em] text-[rgba(255,255,255,0.35)] uppercase mb-2 px-2">
                                                                            {section.title}
                                                                        </h4>
                                                                        <ul className="space-y-1">
                                                                            {section.links.map((link, linkIdx) => (
                                                                                <li key={linkIdx}>
                                                                                    <Link
                                                                                        href={link.href}
                                                                                        className="flex items-center gap-2 min-h-[44px] py-2 px-3 rounded-lg text-sm text-[rgba(255,255,255,0.7)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-colors"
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
                                                                        href={menu.featured.href}
                                                                        className="block min-h-[48px] p-4 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                                                        onClick={() => {
                                                                            setMobileMenuOpen(false);
                                                                            setMobileSubmenu(null);
                                                                        }}
                                                                    >
                                                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#887D72] mb-1">
                                                                            <Crown size={12} />
                                                                            {menu.featured.badge}
                                                                        </span>
                                                                        <h5 className="font-semibold text-white text-sm mb-0.5">{menu.featured.title}</h5>
                                                                        <p className="text-xs text-[rgba(255,255,255,0.45)]">{menu.featured.price}</p>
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
                            <div className="p-5 border-t border-[rgba(255,255,255,0.06)] space-y-3 bg-[rgba(0,0,0,0.3)]">
                                <a
                                    href={`tel:${CONTACT.phoneRaw}`}
                                    className="flex items-center justify-center gap-2 min-h-[48px] text-white bg-[rgba(255,255,255,0.06)] rounded-lg border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                                    aria-label={`Call us at ${CONTACT.phone}`}
                                >
                                    <Phone size={18} />
                                    <span className="text-sm font-semibold">{CONTACT.phone}</span>
                                </a>
                                <Link
                                    href="/contact"
                                    className={cn(
                                        'flex items-center justify-center gap-2 min-h-[48px] rounded-lg w-full',
                                        'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                        'text-white text-sm font-semibold',
                                        'shadow-[0_4px_12px_rgba(136,125,114,0.25)]'
                                    )}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Get Free Estimate
                                    <ArrowRight size={18} />
                                </Link>
                                <div className="flex items-center justify-center gap-4 pt-2">
                                    <div className="flex items-center gap-1.5 text-[10px] text-[rgba(255,255,255,0.45)]">
                                        <Shield size={10} className="text-green-400" />
                                        Licensed
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-[rgba(255,255,255,0.45)]">
                                        <Clock size={10} className="text-[#887D72]" />
                                        24/7 Service
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-[rgba(255,255,255,0.45)]">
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
