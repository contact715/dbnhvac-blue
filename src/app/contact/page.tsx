'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    CheckCircle,
    Send,
    Shield,
    Star,
    ArrowRight,
} from 'lucide-react';
import { Header, Footer } from '@/components/layout';
import { SectionBadge, SectionHeading, GradientText } from '@/components/ui';
import { CONTACT, RATINGS } from '@/lib/constants';

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

export default function ContactPage() {
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        propertyType: '',
        message: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setFormStatus('success');

        // Reset form after success
        setTimeout(() => {
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                service: '',
                propertyType: '',
                message: '',
            });
            setFormStatus('idle');
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <div className="bg-[#060606] min-h-screen">
            <Header />

            <main id="main-content">
                {/* Hero Section */}
                <section className="relative pt-32 pb-20 overflow-hidden">
                    {/* Background */}
                    <div className="absolute inset-0">
                        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(136,125,114,0.08)_0%,_transparent_70%)] blur-3xl" />
                        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(125,133,151,0.06)_0%,_transparent_70%)] blur-3xl" />
                    </div>

                    <div className="max-w-[1400px] mx-auto px-6 md:px-8 relative">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="text-center max-w-3xl mx-auto"
                        >
                            <motion.div variants={fadeInUp} className="mb-6">
                                <SectionBadge centered>Contact Us</SectionBadge>
                            </motion.div>

                            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                                Get Your Free Estimate
                            </motion.h1>

                            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[rgba(255,255,255,0.6)] mb-8">
                                Ready to upgrade your comfort? Contact us for a free consultation and quote.
                                Our team responds within 2 hours during business hours.
                            </motion.p>

                            {/* Quick Stats */}
                            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-8 md:gap-12">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white">{RATINGS.aggregate}</div>
                                    <div className="flex items-center justify-center gap-1 mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-[#c5a059] text-[#c5a059]" />
                                        ))}
                                    </div>
                                    <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">Average Rating</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white">2,700+</div>
                                    <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">Happy Customers</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white">&lt;2hr</div>
                                    <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">Response Time</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-16 md:py-24">
                    <div className="max-w-[1400px] mx-auto px-6 md:px-8">
                        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
                            {/* Contact Info - Left Side */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="lg:col-span-2 space-y-8"
                            >
                                <SectionHeading
                                    as="h2"
                                    subtitle="Whether you need emergency repairs, a new installation, or just have questions — we're here to help."
                                >
                                    Let&apos;s <GradientText>Talk</GradientText>
                                </SectionHeading>

                                {/* Contact Cards */}
                                <div className="space-y-4">
                                    <a
                                        href={`tel:${CONTACT.phoneRaw}`}
                                        className="flex items-start gap-4 p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(136,125,114,0.3)] transition-all group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#887D72] to-[#7D8597] flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-[#887D72] font-medium mb-1">Call Us 24/7</div>
                                            <div className="text-xl font-bold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                {CONTACT.phone}
                                            </div>
                                            <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">
                                                Emergency? We answer immediately
                                            </div>
                                        </div>
                                    </a>

                                    <a
                                        href={`mailto:${CONTACT.email}`}
                                        className="flex items-start gap-4 p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(136,125,114,0.3)] transition-all group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.08)] flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-5 h-5 text-[#887D72]" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-[#887D72] font-medium mb-1">Email Us</div>
                                            <div className="text-lg font-semibold text-white group-hover:text-[#c4b5a5] transition-colors">
                                                {CONTACT.email}
                                            </div>
                                            <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">
                                                We respond within 2 hours
                                            </div>
                                        </div>
                                    </a>

                                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.08)] flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-5 h-5 text-[#887D72]" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-[#887D72] font-medium mb-1">Service Area</div>
                                            <div className="text-lg font-semibold text-white">
                                                All Five NYC Boroughs
                                            </div>
                                            <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">
                                                Manhattan, Brooklyn, Queens, Bronx, Staten Island
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
                                        <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.08)] flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-5 h-5 text-[#887D72]" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-[#887D72] font-medium mb-1">Business Hours</div>
                                            <div className="text-lg font-semibold text-white">
                                                24/7 Emergency Service
                                            </div>
                                            <div className="text-sm text-[rgba(255,255,255,0.5)] mt-1">
                                                Office: Mon-Fri 8AM-6PM, Sat 9AM-3PM
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Trust Badges */}
                                <div className="p-5 rounded-2xl bg-[rgba(136,125,114,0.08)] border border-[rgba(136,125,114,0.15)]">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Shield className="w-5 h-5 text-[#887D72]" />
                                        <span className="font-semibold text-white">Why Choose DBN HVAC?</span>
                                    </div>
                                    <ul className="space-y-2">
                                        {[
                                            'Licensed & Insured (CAC1818567)',
                                            'EPA & NATE Certified Technicians',
                                            'Upfront Pricing — No Hidden Fees',
                                            '100% Satisfaction Guarantee',
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-sm text-[rgba(255,255,255,0.7)]">
                                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>

                            {/* Contact Form - Right Side */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="lg:col-span-3"
                            >
                                <div className="p-8 md:p-10 rounded-3xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)]">
                                    <div className="mb-8">
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            Request a Free Estimate
                                        </h3>
                                        <p className="text-[rgba(255,255,255,0.6)]">
                                            Fill out the form below and we&apos;ll get back to you within 2 hours.
                                        </p>
                                    </div>

                                    {formStatus === 'success' ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-12"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                                <CheckCircle className="w-8 h-8 text-green-500" />
                                            </div>
                                            <h4 className="text-xl font-bold text-white mb-2">
                                                Thank You!
                                            </h4>
                                            <p className="text-[rgba(255,255,255,0.6)]">
                                                We&apos;ve received your request and will contact you shortly.
                                            </p>
                                        </motion.div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                                            {/* Name Fields */}
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="firstName" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        First Name <span className="text-red-400">*</span>
                                                    </label>
                                                    <input
                                                        id="firstName"
                                                        name="firstName"
                                                        type="text"
                                                        required
                                                        aria-required="true"
                                                        value={formData.firstName}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                        placeholder="John"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="lastName" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        Last Name <span className="text-red-400">*</span>
                                                    </label>
                                                    <input
                                                        id="lastName"
                                                        name="lastName"
                                                        type="text"
                                                        required
                                                        aria-required="true"
                                                        value={formData.lastName}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                        placeholder="Smith"
                                                    />
                                                </div>
                                            </div>

                                            {/* Contact Fields */}
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="email" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        Email <span className="text-red-400">*</span>
                                                    </label>
                                                    <input
                                                        id="email"
                                                        name="email"
                                                        type="email"
                                                        required
                                                        aria-required="true"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                        placeholder="john@example.com"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="phone" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        Phone <span className="text-red-400">*</span>
                                                    </label>
                                                    <input
                                                        id="phone"
                                                        name="phone"
                                                        type="tel"
                                                        required
                                                        aria-required="true"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                        placeholder="(929) 555-1234"
                                                    />
                                                </div>
                                            </div>

                                            {/* Service & Property Type */}
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="service" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        Service Needed <span className="text-red-400">*</span>
                                                    </label>
                                                    <select
                                                        id="service"
                                                        name="service"
                                                        required
                                                        aria-required="true"
                                                        value={formData.service}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                    >
                                                        <option value="" className="bg-[#1a1a1a]">Select a service</option>
                                                        <option value="ac-repair" className="bg-[#1a1a1a]">AC Repair</option>
                                                        <option value="ac-installation" className="bg-[#1a1a1a]">AC Installation</option>
                                                        <option value="heating-repair" className="bg-[#1a1a1a]">Heating Repair</option>
                                                        <option value="heating-installation" className="bg-[#1a1a1a]">Heating Installation</option>
                                                        <option value="maintenance" className="bg-[#1a1a1a]">Maintenance / Tune-Up</option>
                                                        <option value="emergency" className="bg-[#1a1a1a]">Emergency Service</option>
                                                        <option value="commercial" className="bg-[#1a1a1a]">Commercial HVAC</option>
                                                        <option value="other" className="bg-[#1a1a1a]">Other</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label htmlFor="propertyType" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                        Property Type
                                                    </label>
                                                    <select
                                                        id="propertyType"
                                                        name="propertyType"
                                                        value={formData.propertyType}
                                                        onChange={handleChange}
                                                        className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all"
                                                    >
                                                        <option value="" className="bg-[#1a1a1a]">Select property type</option>
                                                        <option value="house" className="bg-[#1a1a1a]">House</option>
                                                        <option value="apartment" className="bg-[#1a1a1a]">Apartment / Condo</option>
                                                        <option value="townhouse" className="bg-[#1a1a1a]">Townhouse / Brownstone</option>
                                                        <option value="office" className="bg-[#1a1a1a]">Office Building</option>
                                                        <option value="retail" className="bg-[#1a1a1a]">Retail / Restaurant</option>
                                                        <option value="warehouse" className="bg-[#1a1a1a]">Warehouse / Industrial</option>
                                                        <option value="other" className="bg-[#1a1a1a]">Other</option>
                                                    </select>
                                                </div>
                                            </div>

                                            {/* Message */}
                                            <div>
                                                <label htmlFor="message" className="block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-2">
                                                    How Can We Help?
                                                </label>
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    rows={4}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder-[rgba(255,255,255,0.3)] focus:border-[#887D72] focus:ring-2 focus:ring-[#887D72]/20 outline-none transition-all resize-none"
                                                    placeholder="Tell us about your project, issue, or questions..."
                                                />
                                            </div>

                                            {/* Submit Button */}
                                            <motion.button
                                                type="submit"
                                                disabled={formStatus === 'submitting'}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-xl bg-gradient-to-r from-[#887D72] to-[#7D8597] text-white font-bold text-lg hover:from-[#9a8d82] hover:to-[#8d95a7] shadow-[0_8px_30px_rgba(136,125,114,0.3)] hover:shadow-[0_15px_50px_rgba(136,125,114,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {formStatus === 'submitting' ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        Get Free Estimate
                                                        <Send className="w-5 h-5" />
                                                    </>
                                                )}
                                            </motion.button>

                                            <p className="text-center text-sm text-[rgba(255,255,255,0.5)]">
                                                By submitting, you agree to our{' '}
                                                <Link href="/privacy" className="text-[#887D72] hover:underline">
                                                    Privacy Policy
                                                </Link>
                                            </p>
                                        </form>
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Emergency CTA */}
                <section className="py-16 bg-gradient-to-r from-[#887D72] to-[#7D8597]">
                    <div className="max-w-[1400px] mx-auto px-6 md:px-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <SectionHeading
                                as="h2"
                                subtitle="We're available 24/7 for urgent HVAC repairs across NYC."
                            >
                                Need <GradientText>Emergency</GradientText> Service?
                            </SectionHeading>
                            <a
                                href={`tel:${CONTACT.phoneRaw}`}
                                className="flex items-center gap-3 px-8 py-4 bg-white text-[#060606] font-bold rounded-xl hover:bg-white/90 transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                Call Now: {CONTACT.phone}
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
