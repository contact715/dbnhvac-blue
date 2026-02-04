'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// FOOTER V2 — Light Corporate Style
// Clean design matching the V2 theme
// ═══════════════════════════════════════════════════════════════════

interface FooterV2Props {
    className?: string;
}

const quickLinks = [
    { label: 'Residential Services', href: '/residential' },
    { label: 'Commercial Services', href: '/commercial' },
    { label: 'Emergency Repairs', href: '/residential/emergency' },
    { label: 'Maintenance Plans', href: '/residential/maintenance' },
    { label: 'About Us', href: '/company/about' },
    { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
    { label: 'Air Conditioning', href: '/residential/cooling' },
    { label: 'Heating Systems', href: '/residential/heating' },
    { label: 'Mini-Split Installation', href: '/residential/cooling' },
    { label: 'Boiler Repair', href: '/residential/heating' },
    { label: 'Indoor Air Quality', href: '/residential/air-quality' },
    { label: 'Smart Thermostats', href: '/residential/smart-home' },
];

export function FooterV2({ className }: FooterV2Props) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={cn('bg-[#5a6270] text-white', className)}>
            {/* Main Footer */}
            <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Company Info */}
                    <div>
                        <Link href="/residential" className="inline-block mb-6">
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold tracking-tight text-white">
                                    DBN
                                    <span className="text-[#c4b5a5]">↑</span>
                                </span>
                                <span className="text-[10px] tracking-[0.2em] text-white/70 font-medium -mt-1">
                                    HVAC
                                </span>
                            </div>
                        </Link>
                        <p className="text-white/70 text-sm mb-6 leading-relaxed">
                            Premium HVAC services for NYC homes and businesses.
                            Licensed, insured, and committed to your comfort.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center',
                                    'bg-white/10 hover:bg-white/20',
                                    'transition-colors'
                                )}
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center',
                                    'bg-white/10 hover:bg-white/20',
                                    'transition-colors'
                                )}
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center',
                                    'bg-white/10 hover:bg-white/20',
                                    'transition-colors'
                                )}
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'text-white/70 hover:text-white text-sm',
                                            'flex items-center gap-2 group',
                                            'transition-colors'
                                        )}
                                    >
                                        <ArrowRight size={14} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Our Services</h3>
                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'text-white/70 hover:text-white text-sm',
                                            'flex items-center gap-2 group',
                                            'transition-colors'
                                        )}
                                    >
                                        <ArrowRight size={14} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href={`tel:${CONTACT.phone}`}
                                    className="flex items-start gap-3 group"
                                >
                                    <div className={cn(
                                        'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                                        'bg-[#887D72]'
                                    )}>
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/60">Call Us</div>
                                        <div className="font-semibold group-hover:text-[#c4b5a5] transition-colors">
                                            {CONTACT.phone}
                                        </div>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${CONTACT.email}`}
                                    className="flex items-start gap-3 group"
                                >
                                    <div className={cn(
                                        'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                                        'bg-[#887D72]'
                                    )}>
                                        <Mail size={18} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-white/60">Email Us</div>
                                        <div className="font-semibold group-hover:text-[#c4b5a5] transition-colors">
                                            {CONTACT.email}
                                        </div>
                                    </div>
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                                    'bg-[#887D72]'
                                )}>
                                    <Clock size={18} />
                                </div>
                                <div>
                                    <div className="text-sm text-white/60">Business Hours</div>
                                    <div className="font-semibold">Mon-Sat: 7AM - 8PM</div>
                                    <div className="text-sm text-[#c4b5a5]">24/7 Emergency Service</div>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                                    'bg-[#887D72]'
                                )}>
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <div className="text-sm text-white/60">Service Area</div>
                                    <div className="font-semibold">All 5 NYC Boroughs</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-[1440px] mx-auto px-6 md:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-white/60 text-center md:text-left">
                            &copy; {currentYear} DBN HVAC. All rights reserved.
                            <span className="mx-2">|</span>
                            License #{CONTACT.license}
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <Link href="/privacy" className="text-white/60 hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-white/60 hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default FooterV2;
