'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube, ArrowUpRight, Shield, Award, Star, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT, BRAND_PARTNERS, RATINGS } from '@/lib/constants';
import { Container } from './Container';

// ═══════════════════════════════════════════════════════════════════
// FOOTER COMPONENT — Enterprise Premium Design
// ═══════════════════════════════════════════════════════════════════

const footerLinks = {
    services: [
        { label: 'Residential HVAC', href: '#' },
        { label: 'Commercial HVAC', href: '#' },
        { label: 'Emergency Repairs', href: '#' },
        { label: 'Maintenance Plans', href: '#' },
        { label: 'New Installations', href: '#' },
        { label: 'Indoor Air Quality', href: '#' },
    ],
    commercial: [
        { label: 'Office Buildings', href: '#' },
        { label: 'Healthcare Facilities', href: '#' },
        { label: 'Retail & Hospitality', href: '#' },
        { label: 'VRF/VRV Systems', href: '#' },
        { label: 'Rooftop Units (RTU)', href: '#' },
        { label: 'BMS Integration', href: '#' },
    ],
    company: [
        { label: 'About Us', href: '#' },
        { label: 'Leadership Team', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Service Areas', href: '#' },
        { label: 'Certifications', href: '#' },
        { label: 'Reviews', href: '#' },
    ],
    resources: [
        { label: 'Financing Options', href: '#' },
        { label: 'Rebates & Incentives', href: '#' },
        { label: 'Energy Calculator', href: '#' },
        { label: 'FAQs', href: '#' },
        { label: 'Warranty Info', href: '#' },
        { label: 'Contact Us', href: '#' },
    ],
};

const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const certifications = [
    { name: 'EPA Certified', icon: Shield },
    { name: 'NATE Certified', icon: Award },
    { name: 'BBB A+ Rated', icon: Star },
];

export function Footer() {
    const currentYear = new Date().getFullYear();
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    return (
        <footer className="relative bg-[#060606] text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#887D72] rounded-full opacity-[0.02] blur-[200px]" />
                <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#7D8597] rounded-full opacity-[0.02] blur-[200px]" />
            </div>

            {/* CTA Banner */}
            <div className="relative py-12 md:py-16 border-b border-[rgba(255,255,255,0.06)]">
                <Container size="xl">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <h3 className="font-heading text-4xl md:text-5xl text-white mb-2">
                                Ready to Experience the DBN Difference?
                            </h3>
                            <p className="text-lg text-[rgba(255,255,255,0.7)]">
                                Get your free estimate today. Same-day appointments available.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="#"
                                className={cn(
                                    'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                    'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                    'hover:from-[#9a8f84] hover:to-[#8e95a6]',
                                    'text-white font-semibold text-lg uppercase tracking-wider',
                                    'shadow-[0_4px_16px_rgba(136,125,114,0.25)]',
                                    'hover:shadow-[0_8px_24px_rgba(136,125,114,0.35)]',
                                    'transform hover:-translate-y-0.5 transition-all duration-300 ease-out'
                                )}
                            >
                                <span>Get Free Estimate</span>
                                <ArrowUpRight size={16} />
                            </a>
                            <a
                                href="#"
                                className={cn(
                                    'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                    'bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)]',
                                    'border border-[rgba(255,255,255,0.1)]',
                                    'text-white font-semibold text-lg',
                                    'transition-all duration-300 ease-out'
                                )}
                            >
                                <Phone size={16} />
                                <span>{CONTACT.phone}</span>
                            </a>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Main Footer */}
            <div className="relative py-16 md:py-20 border-b border-[rgba(255,255,255,0.06)]">
                <Container size="xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
                        {/* Brand Column */}
                        <div className="lg:col-span-2">
                            {/* Logo */}
                            <Link href="/" className="inline-flex items-center mb-6">
                                <Image
                                    src="/logo-white.svg"
                                    alt="DBN HVAC"
                                    width={160}
                                    height={64}
                                    className="h-16 w-auto"
                                />
                            </Link>

                            <p className="text-lg text-[rgba(255,255,255,0.7)] leading-relaxed mb-6 max-w-sm">
                                New York City's trusted HVAC experts since 2009. Residential and commercial heating,
                                cooling, and ventilation solutions with 24/7 emergency service.
                            </p>

                            {/* Trust Badge with Premium Gold Design */}
                            <div className="flex items-center gap-3 p-4 rounded-[16px] bg-[rgba(197,160,89,0.05)] border border-[rgba(197,160,89,0.2)] shadow-[0_4px_12px_rgba(0,0,0,0.08)] mb-6">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="none">
                                            <defs>
                                                <linearGradient id={`footerStar-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#c5a059" />
                                                    <stop offset="50%" stopColor="#fef1b3" />
                                                    <stop offset="100%" stopColor="#c5a059" />
                                                </linearGradient>
                                            </defs>
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={`url(#footerStar-${i})`} />
                                        </svg>
                                    ))}
                                </div>
                                <div className="text-base">
                                    <span
                                        className="font-bold"
                                        style={{
                                            background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}
                                    >
                                        {RATINGS.aggregate}
                                    </span>
                                    <span className="text-[rgba(255,255,255,0.5)]"> / 5.0</span>
                                    <span className="text-[rgba(255,255,255,0.4)] text-xs ml-2">
                                        ({totalReviews.toLocaleString()}+ reviews)
                                    </span>
                                </div>
                            </div>

                            {/* Contact Quick Links */}
                            <div className="space-y-3 mb-8">
                                <a
                                    href={`tel:${CONTACT.phoneRaw}`}
                                    className="flex items-center gap-3 text-white hover:text-[#887D72] transition-colors group"
                                >
                                    <div className="w-10 h-10 rounded-[12px] bg-[rgba(255,255,255,0.05)] flex items-center justify-center group-hover:bg-[#887D72] transition-all duration-300 ease-out">
                                        <Phone size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-[rgba(255,255,255,0.5)] uppercase tracking-wider">24/7 Service Line</div>
                                        <div className="font-semibold text-lg">{CONTACT.phone}</div>
                                    </div>
                                </a>

                                <a
                                    href={`mailto:${CONTACT.email}`}
                                    className="flex items-center gap-3 text-white hover:text-[#887D72] transition-colors group"
                                >
                                    <div className="w-10 h-10 rounded-[12px] bg-[rgba(255,255,255,0.05)] flex items-center justify-center group-hover:bg-[#887D72] transition-all duration-300 ease-out">
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-[rgba(255,255,255,0.5)] uppercase tracking-wider">Email</div>
                                        <div className="font-semibold text-lg">{CONTACT.email}</div>
                                    </div>
                                </a>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center gap-2">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-[12px] bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:bg-[#887D72] hover:text-white transition-all duration-300 ease-out"
                                        aria-label={social.label}
                                    >
                                        <social.icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Services Column */}
                        <div>
                            <h4 className="text-lg font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.5)] mb-5">
                                Residential
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.services.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group flex items-center gap-2 text-lg text-[rgba(255,255,255,0.8)] hover:text-white transition-colors"
                                        >
                                            <ChevronRight size={12} className="text-[#887D72] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Commercial Column */}
                        <div>
                            <h4 className="text-lg font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.5)] mb-5">
                                Commercial
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.commercial.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group flex items-center gap-2 text-lg text-[rgba(255,255,255,0.8)] hover:text-white transition-colors"
                                        >
                                            <ChevronRight size={12} className="text-[#887D72] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company Column */}
                        <div>
                            <h4 className="text-lg font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.5)] mb-5">
                                Company
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.company.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group flex items-center gap-2 text-lg text-[rgba(255,255,255,0.8)] hover:text-white transition-colors"
                                        >
                                            <ChevronRight size={12} className="text-[#887D72] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources Column */}
                        <div>
                            <h4 className="text-lg font-bold uppercase tracking-[0.1em] text-[rgba(255,255,255,0.5)] mb-5">
                                Resources
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.resources.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group flex items-center gap-2 text-lg text-[rgba(255,255,255,0.8)] hover:text-white transition-colors"
                                        >
                                            <ChevronRight size={12} className="text-[#887D72] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Certifications & Partners Bar */}
            <div className="relative py-10 border-b border-[rgba(255,255,255,0.06)]">
                <Container size="xl">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        {/* Certifications */}
                        <div className="flex flex-wrap items-center justify-center gap-6">
                            {certifications.map((cert) => {
                                const Icon = cert.icon;
                                return (
                                    <div
                                        key={cert.name}
                                        className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                    >
                                        <Icon size={16} className="text-[#887D72]" />
                                        <span className="text-lg font-medium text-[rgba(255,255,255,0.7)]">{cert.name}</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Brand Partners */}
                        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                            <span className="text-sm uppercase tracking-[0.15em] text-[rgba(255,255,255,0.3)]">
                                Authorized Dealer:
                            </span>
                            {BRAND_PARTNERS.slice(0, 5).map((brand) => (
                                <div
                                    key={brand}
                                    className="text-lg font-semibold text-[rgba(255,255,255,0.5)] hover:text-[rgba(255,255,255,0.6)] transition-colors cursor-default"
                                >
                                    {brand}
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>

            {/* Bottom Bar */}
            <div className="relative py-6">
                <Container size="xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-lg text-[rgba(255,255,255,0.6)]">
                            <span>&copy; {currentYear} DBN HVAC. All rights reserved.</span>
                            <span className="hidden md:inline text-[rgba(255,255,255,0.2)]">|</span>
                            <span>NYC License #{CONTACT.license}</span>
                        </div>

                        <div className="flex items-center gap-6 text-lg text-[rgba(255,255,255,0.6)]">
                            <Link href="#" className="hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="#" className="hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                            <Link href="#" className="hover:text-white transition-colors">
                                Accessibility
                            </Link>
                            <Link href="#" className="hover:text-white transition-colors">
                                Sitemap
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>
        </footer>
    );
}

export default Footer;
