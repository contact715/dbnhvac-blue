'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, ArrowRight, CheckCircle, Shield, Star, Sparkles, Send } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT, RATINGS } from '@/lib/constants';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// CTA SECTION COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

const benefits = [
    { text: 'Free, no-obligation estimates', icon: CheckCircle },
    { text: 'Same-day appointments available', icon: Clock },
    { text: '24/7 emergency service', icon: Phone },
    { text: 'Licensed & insured technicians', icon: Shield },
];

interface CTASectionProps {
    variant?: 'default' | 'compact' | 'form';
    className?: string;
}

export function CTASection({ variant = 'default', className }: CTASectionProps) {
    const totalReviews = RATINGS.google.count + RATINGS.yelp.count + RATINGS.facebook.count;

    if (variant === 'compact') {
        return (
            <section className={cn('py-16 md:py-20 bg-[#060606]', className)}>
                <Container size="xl">
                    {/* Main Container - Mega Menu Style */}
                    <motion.div
                        className={cn(
                            'relative rounded-3xl overflow-hidden',
                            'bg-gradient-to-br from-[#887D72] via-[#7D8597] to-[#5a6270]',
                            'border border-[rgba(255,255,255,0.1)]',
                            'shadow-[0_30px_100px_-12px_rgba(0,0,0,0.9)]'
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        {/* Top Accent Line */}
                        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.3)] to-transparent" />

                        {/* Content */}
                        <div className="relative p-8 md:p-12">
                            <div className="text-center">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.2)] mb-6"
                                >
                                    <Sparkles size={14} className="text-white" />
                                    <span className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
                                        Get Started Today
                                    </span>
                                </motion.div>

                                <motion.h2
                                    className="font-heading text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight text-white mb-4"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                >
                                    Ready to Get Started?
                                </motion.h2>

                                <motion.p
                                    className="text-base md:text-lg text-[rgba(255,255,255,0.85)] mb-8 max-w-2xl mx-auto"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                >
                                    Get a free estimate for your HVAC project. Our team is ready to help.
                                </motion.p>

                                <motion.div
                                    className="flex flex-wrap items-center justify-center gap-4"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <a
                                        href="/contact"
                                        className={cn(
                                            'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                            'bg-white hover:bg-[rgba(255,255,255,0.95)]',
                                            'text-[#060606] font-semibold text-sm uppercase tracking-wider',
                                            'shadow-xl shadow-black/20',
                                            'transform hover:-translate-y-0.5 transition-all duration-300'
                                        )}
                                    >
                                        <span>Get Free Estimate</span>
                                        <ArrowRight size={16} />
                                    </a>
                                    <a
                                        href={`tel:${CONTACT.phoneRaw}`}
                                        className={cn(
                                            'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                            'bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(0,0,0,0.3)]',
                                            'border border-[rgba(255,255,255,0.15)]',
                                            'text-white font-semibold text-sm',
                                            'transition-all duration-300'
                                        )}
                                    >
                                        <Phone size={16} />
                                        <span>{CONTACT.phone}</span>
                                    </a>
                                </motion.div>
                            </div>
                        </div>

                        {/* Bottom Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,0,0,0.2)] to-transparent" />
                    </motion.div>
                </Container>
            </section>
        );
    }

    return (
        <section id="contact" className={cn('py-16 md:py-20 bg-[#060606]', className)}>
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
                        {/* Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-10"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6">
                                <Send size={14} className="text-[#887D72]" />
                                <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                    Get In Touch
                                </span>
                            </div>

                            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4">
                                <span className="block">Request Your</span>
                                <span className="block bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                    Free Estimate
                                </span>
                            </h2>

                            <p className="text-sm md:text-base text-[rgba(255,255,255,0.55)] max-w-2xl mx-auto">
                                Fill out the form and one of our HVAC specialists will contact you within 2 hours
                                to discuss your project and schedule a free on-site assessment.
                            </p>
                        </motion.div>

                        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-8 lg:gap-12 items-start">
                            {/* Left Column - Info */}
                            <div>
                                {/* Benefits */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="mb-8"
                                >
                                    <h3 className="text-xs font-semibold text-[rgba(255,255,255,0.45)] uppercase tracking-wider mb-4">
                                        Why Choose DBN HVAC
                                    </h3>
                                    <div className="space-y-3">
                                        {benefits.map((benefit, index) => {
                                            const Icon = benefit.icon;
                                            return (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-[rgba(136,125,114,0.15)] flex items-center justify-center">
                                                        <Icon size={16} className="text-[#887D72]" />
                                                    </div>
                                                    <span className="text-sm text-white font-medium">{benefit.text}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>

                                {/* Contact Cards */}
                                <motion.div
                                    className="space-y-3"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <h3 className="text-xs font-semibold text-[rgba(255,255,255,0.45)] uppercase tracking-wider mb-4">
                                        Contact Information
                                    </h3>

                                    <a
                                        href={`tel:${CONTACT.phoneRaw}`}
                                        className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] hover:from-[#9a8f84] hover:to-[#8e95a6] transition-all duration-300 shadow-lg shadow-[#887D72]/20"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.2)] flex items-center justify-center group-hover:scale-105 transition-transform">
                                            <Phone size={22} className="text-white" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[rgba(255,255,255,0.7)] uppercase tracking-wider mb-0.5">
                                                Call or Text 24/7
                                            </div>
                                            <div className="text-lg font-bold text-white">
                                                {CONTACT.phone}
                                            </div>
                                        </div>
                                        <ArrowRight size={18} className="ml-auto text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                    </a>

                                    <a
                                        href={`mailto:${CONTACT.email}`}
                                        className="group flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] transition-colors"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center group-hover:scale-105 transition-transform">
                                            <Mail size={22} className="text-[#887D72]" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[rgba(255,255,255,0.45)] uppercase tracking-wider mb-0.5">
                                                Email Us
                                            </div>
                                            <div className="text-base font-semibold text-white">
                                                {CONTACT.email}
                                            </div>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
                                            <Clock size={22} className="text-[rgba(255,255,255,0.5)]" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[rgba(255,255,255,0.45)] uppercase tracking-wider mb-0.5">
                                                Hours of Operation
                                            </div>
                                            <div className="text-white">
                                                <span className="text-green-400 font-semibold">24/7 Emergency</span>
                                                <span className="text-[rgba(255,255,255,0.4)]"> • </span>
                                                <span className="text-sm">Office: 7AM-10PM</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Trust Badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="mt-6 p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={16} className="text-[#c5a059] fill-[#c5a059]" />
                                            ))}
                                        </div>
                                        <div>
                                            <span className="text-lg font-bold text-white">{RATINGS.aggregate}</span>
                                            <span className="text-[rgba(255,255,255,0.45)] text-sm"> / 5.0</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-[rgba(255,255,255,0.45)] mt-1">
                                        Based on {totalReviews.toLocaleString()}+ verified reviews
                                    </p>
                                </motion.div>
                            </div>

                            {/* Right Column - Form */}
                            <motion.div
                                className={cn(
                                    'rounded-xl overflow-hidden',
                                    'bg-[rgba(255,255,255,0.03)]',
                                    'border border-[rgba(255,255,255,0.06)]'
                                )}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                {/* Form Header */}
                                <div className="p-5 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
                                    <h3 className="font-heading text-xl text-white">Request a Free Estimate</h3>
                                    <p className="text-xs text-[rgba(255,255,255,0.45)] mt-1">
                                        We'll get back to you within 2 hours
                                    </p>
                                </div>

                                {/* Form Body */}
                                <div className="p-5">
                                    <form className="space-y-4">
                                        {/* Name Fields */}
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                    First Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="John"
                                                    className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                    Last Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Doe"
                                                    className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300"
                                                />
                                            </div>
                                        </div>

                                        {/* Contact Fields */}
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                    Phone *
                                                </label>
                                                <input
                                                    type="tel"
                                                    required
                                                    placeholder="(555) 123-4567"
                                                    className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                    Email *
                                                </label>
                                                <input
                                                    type="email"
                                                    required
                                                    placeholder="john@example.com"
                                                    className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300"
                                                />
                                            </div>
                                        </div>

                                        {/* Service Type */}
                                        <div>
                                            <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                Service Needed *
                                            </label>
                                            <select
                                                required
                                                className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300 appearance-none cursor-pointer"
                                                style={{
                                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                                    backgroundRepeat: 'no-repeat',
                                                    backgroundPosition: 'right 10px center',
                                                    backgroundSize: '18px',
                                                }}
                                            >
                                                <option value="" className="bg-[#0a0a0a]">Select a service...</option>
                                                <option value="installation" className="bg-[#0a0a0a]">New Installation</option>
                                                <option value="repair" className="bg-[#0a0a0a]">Repair Service</option>
                                                <option value="maintenance" className="bg-[#0a0a0a]">Maintenance</option>
                                                <option value="emergency" className="bg-[#0a0a0a]">Emergency Service</option>
                                                <option value="commercial" className="bg-[#0a0a0a]">Commercial Project</option>
                                                <option value="other" className="bg-[#0a0a0a]">Other</option>
                                            </select>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label className="block text-[10px] uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-1.5 font-medium">
                                                Project Details
                                            </label>
                                            <textarea
                                                rows={3}
                                                placeholder="Tell us about your HVAC needs..."
                                                className="w-full px-3 py-2.5 rounded-[10px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-white text-sm placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-1 focus:ring-[#887D72] outline-none transition-all duration-300 resize-none"
                                            />
                                        </div>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            className={cn(
                                                'w-full flex items-center justify-center gap-3 py-3 px-6 rounded-[12px]',
                                                'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                                'hover:from-[#9a8f84] hover:to-[#8e95a6]',
                                                'text-white font-semibold text-sm uppercase tracking-wider',
                                                'shadow-[0_4px_12px_rgba(136,125,114,0.25)]',
                                                'hover:shadow-[0_6px_16px_rgba(136,125,114,0.35)]',
                                                'transform hover:-translate-y-0.5 transition-all duration-300 ease-out'
                                            )}
                                        >
                                            <span>Request Free Estimate</span>
                                            <ArrowRight size={16} />
                                        </button>

                                        {/* Privacy Note */}
                                        <p className="text-[10px] text-[rgba(255,255,255,0.35)] text-center">
                                            By submitting this form, you agree to our{' '}
                                            <a href="/privacy" className="text-[#887D72] hover:underline">
                                                Privacy Policy
                                            </a>
                                            . We'll never share your information.
                                        </p>
                                    </form>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default CTASection;
