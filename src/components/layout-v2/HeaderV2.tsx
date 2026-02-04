'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Phone,
    Menu,
    X,
    ChevronDown,
    Clock,
    MapPin,
    Mail,
    ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT, NAV_LINKS, MEGA_MENU } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// HEADER V2 — Light Corporate Style
// Clean white/light design with solid shadows
// ═══════════════════════════════════════════════════════════════════

interface HeaderV2Props {
    className?: string;
}

// Navigation items derived from MEGA_MENU
const navItems = Object.values(MEGA_MENU).map((item) => ({
    label: item.label,
    href: item.href,
    sections: item.sections,
}));

export function HeaderV2({ className }: HeaderV2Props) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const menuRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            {/* Top Info Bar */}
            <div className={cn(
                'hidden md:block transition-all duration-300',
                isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'
            )}>
                <div className="bg-[#5a6270] text-white">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                        <div className="flex items-center justify-between py-2 text-sm">
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Clock size={14} className="text-white/70" />
                                    <span className="text-white/90">Mon-Sat: 7AM - 8PM</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} className="text-white/70" />
                                    <span className="text-white/90">Serving All 5 NYC Boroughs</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <a
                                    href={`mailto:${CONTACT.email}`}
                                    className="flex items-center gap-2 hover:text-white transition-colors"
                                >
                                    <Mail size={14} className="text-white/70" />
                                    <span className="text-white/90">{CONTACT.email}</span>
                                </a>
                                <a
                                    href={`tel:${CONTACT.phone}`}
                                    className="flex items-center gap-2 hover:text-white transition-colors"
                                >
                                    <Phone size={14} className="text-white/70" />
                                    <span className="font-semibold text-white">{CONTACT.phone}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header
                ref={menuRef}
                className={cn(
                    'sticky top-0 left-0 right-0 z-50 transition-all duration-300',
                    isScrolled
                        ? 'bg-white shadow-lg'
                        : 'bg-white/95 backdrop-blur-sm',
                    className
                )}
            >
                <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link href="/residential" className="flex items-center gap-3 group">
                            <div className="flex flex-col">
                                <span className="text-2xl md:text-3xl font-bold tracking-tight text-[#5a6270]">
                                    DBN
                                    <span className="text-[#887D72]">↑</span>
                                </span>
                                <span className="text-[10px] tracking-[0.2em] text-[#7D8597] font-medium -mt-1">
                                    HVAC
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navItems.map((item) => (
                                <div
                                    key={item.label}
                                    className="relative"
                                    onMouseEnter={() => setActiveDropdown(item.label)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <button
                                        className={cn(
                                            'flex items-center gap-1.5 px-4 py-2 rounded-lg',
                                            'text-sm font-medium text-[#5a6270]',
                                            'hover:bg-[#7D8597]/10 hover:text-[#5a6270]',
                                            'transition-all duration-200',
                                            activeDropdown === item.label && 'bg-[#7D8597]/10'
                                        )}
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDown
                                            size={14}
                                            className={cn(
                                                'transition-transform duration-200',
                                                activeDropdown === item.label && 'rotate-180'
                                            )}
                                        />
                                    </button>

                                    {/* Dropdown Menu */}
                                    <AnimatePresence>
                                        {activeDropdown === item.label && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                transition={{ duration: 0.2 }}
                                                className={cn(
                                                    'absolute top-full left-0 pt-2 z-50',
                                                    'min-w-[320px]'
                                                )}
                                            >
                                                <div className={cn(
                                                    'bg-white rounded-xl shadow-xl',
                                                    'border border-gray-100',
                                                    'p-4'
                                                )}>
                                                    {item.sections.map((section, sectionIndex) => (
                                                        <div key={section.title} className={sectionIndex > 0 ? 'mt-4 pt-4 border-t border-gray-100' : ''}>
                                                            <div className="text-xs font-semibold text-[#7D8597] uppercase tracking-wider mb-2 px-2">
                                                                {section.title}
                                                            </div>
                                                            <div className="space-y-1">
                                                                {section.links.map((link) => (
                                                                    <Link
                                                                        key={link.label}
                                                                        href={link.href}
                                                                        className={cn(
                                                                            'flex items-center gap-3 p-2 rounded-lg',
                                                                            'hover:bg-[#7D8597]/10',
                                                                            'transition-all duration-200 group'
                                                                        )}
                                                                    >
                                                                        <ArrowRight size={14} className="text-[#7D8597] group-hover:text-[#887D72] transition-colors" />
                                                                        <div>
                                                                            <div className="font-medium text-[#5a6270] text-sm group-hover:text-[#887D72] transition-colors">
                                                                                {link.label}
                                                                            </div>
                                                                            <div className="text-xs text-[#7D8597]">
                                                                                {link.description}
                                                                            </div>
                                                                        </div>
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center gap-3">
                            {/* Phone - Desktop */}
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className="hidden md:flex items-center gap-2 text-[#5a6270] hover:text-[#887D72] transition-colors"
                            >
                                <Phone size={18} />
                                <span className="font-semibold">{CONTACT.phone}</span>
                            </a>

                            {/* CTA Button */}
                            <Link
                                href="/contact"
                                className={cn(
                                    'hidden sm:inline-flex items-center gap-2',
                                    'px-5 py-2.5 rounded-lg',
                                    'bg-[#887D72] hover:bg-[#7a6f65]',
                                    'text-white font-semibold text-sm',
                                    'shadow-lg shadow-[#887D72]/25',
                                    'hover:shadow-xl hover:shadow-[#887D72]/30',
                                    'transform hover:-translate-y-0.5',
                                    'transition-all duration-200'
                                )}
                            >
                                <span>Get Estimate</span>
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className={cn(
                                    'lg:hidden p-2 rounded-lg',
                                    'text-[#5a6270] hover:bg-[#7D8597]/10',
                                    'transition-colors'
                                )}
                                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden bg-white border-t border-gray-100"
                        >
                            <div className="max-w-[1440px] mx-auto px-6 py-4">
                                <nav className="space-y-4">
                                    {navItems.map((item) => (
                                        <div key={item.label}>
                                            <div className="px-2 py-2 text-sm font-semibold text-[#5a6270] uppercase">
                                                {item.label}
                                            </div>
                                            <div className="space-y-1">
                                                {item.sections.flatMap((section) =>
                                                    section.links.map((link) => (
                                                        <Link
                                                            key={link.label}
                                                            href={link.href}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className={cn(
                                                                'block px-4 py-2 rounded-lg',
                                                                'text-sm text-[#7D8597]',
                                                                'hover:bg-[#7D8597]/10 hover:text-[#5a6270]',
                                                                'transition-colors'
                                                            )}
                                                        >
                                                            {link.label}
                                                        </Link>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </nav>

                                {/* Mobile CTA */}
                                <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                    <a
                                        href={`tel:${CONTACT.phone}`}
                                        className={cn(
                                            'flex items-center justify-center gap-2',
                                            'w-full px-4 py-3 rounded-lg',
                                            'bg-[#7D8597]/10 text-[#5a6270]',
                                            'font-semibold'
                                        )}
                                    >
                                        <Phone size={18} />
                                        <span>{CONTACT.phone}</span>
                                    </a>
                                    <Link
                                        href="/contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={cn(
                                            'flex items-center justify-center gap-2',
                                            'w-full px-4 py-3 rounded-lg',
                                            'bg-[#887D72] text-white',
                                            'font-semibold'
                                        )}
                                    >
                                        <span>Get Free Estimate</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
}

export default HeaderV2;
