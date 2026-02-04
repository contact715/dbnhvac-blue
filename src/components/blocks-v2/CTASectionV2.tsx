'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// CTA SECTION V2 — Split Layout Style
// Contact info on left, form on right (white card)
// ═══════════════════════════════════════════════════════════════════

interface CTASectionV2Props {
    className?: string;
}

const benefits = [
    'Free in-home consultation',
    'Upfront pricing, no hidden fees',
    'Licensed & insured technicians',
    'Same-day service available',
];

export function CTASectionV2({ className }: CTASectionV2Props) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section className={cn('py-16 md:py-24 bg-[#f8f9fa]', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#887D72]/10 text-[#887D72] text-sm font-medium mb-4">
                            Get In Touch
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5a6270] mb-4">
                            Request a Free Estimate
                        </h2>
                        <p className="text-lg text-[#7D8597] mb-8">
                            Fill out the form and our team will get back to you within 2 hours during business hours.
                        </p>

                        {/* Benefits */}
                        <div className="space-y-3 mb-8">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                        <CheckCircle size={14} className="text-emerald-600" />
                                    </div>
                                    <span className="text-[#5a6270]">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* Contact Cards */}
                        <div className="space-y-4">
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className={cn(
                                    'flex items-center gap-4 p-4 rounded-xl',
                                    'bg-white shadow-sm border border-gray-100',
                                    'hover:shadow-md hover:border-[#887D72]/20',
                                    'transition-all duration-200 group'
                                )}
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#887D72] flex items-center justify-center">
                                    <Phone size={20} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-sm text-[#7D8597]">Call Us Directly</div>
                                    <div className="font-semibold text-[#5a6270] group-hover:text-[#887D72] transition-colors">
                                        {CONTACT.phone}
                                    </div>
                                </div>
                            </a>

                            <a
                                href={`mailto:${CONTACT.email}`}
                                className={cn(
                                    'flex items-center gap-4 p-4 rounded-xl',
                                    'bg-white shadow-sm border border-gray-100',
                                    'hover:shadow-md hover:border-[#887D72]/20',
                                    'transition-all duration-200 group'
                                )}
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#7D8597] flex items-center justify-center">
                                    <Mail size={20} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-sm text-[#7D8597]">Email Us</div>
                                    <div className="font-semibold text-[#5a6270] group-hover:text-[#887D72] transition-colors">
                                        {CONTACT.email}
                                    </div>
                                </div>
                            </a>

                            <div className={cn(
                                'flex items-center gap-4 p-4 rounded-xl',
                                'bg-white shadow-sm border border-gray-100'
                            )}>
                                <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center">
                                    <Clock size={20} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-sm text-[#7D8597]">Business Hours</div>
                                    <div className="font-semibold text-[#5a6270]">Mon-Sat: 7AM - 8PM</div>
                                    <div className="text-sm text-emerald-600">24/7 Emergency Available</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={cn(
                            'bg-white rounded-2xl p-6 md:p-8',
                            'shadow-xl shadow-black/5',
                            'border border-gray-100'
                        )}>
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle size={32} className="text-emerald-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#5a6270] mb-2">Thank You!</h3>
                                    <p className="text-[#7D8597]">
                                        We&apos;ve received your request and will contact you within 2 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-[#5a6270] mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className={cn(
                                                    'w-full px-4 py-3 rounded-xl',
                                                    'bg-[#f8f9fa] border border-gray-200',
                                                    'text-[#5a6270] placeholder-[#7D8597]/50',
                                                    'focus:outline-none focus:ring-2 focus:ring-[#887D72]/20 focus:border-[#887D72]',
                                                    'transition-all duration-200'
                                                )}
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-[#5a6270] mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                className={cn(
                                                    'w-full px-4 py-3 rounded-xl',
                                                    'bg-[#f8f9fa] border border-gray-200',
                                                    'text-[#5a6270] placeholder-[#7D8597]/50',
                                                    'focus:outline-none focus:ring-2 focus:ring-[#887D72]/20 focus:border-[#887D72]',
                                                    'transition-all duration-200'
                                                )}
                                                placeholder="(929) 555-0123"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-[#5a6270] mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className={cn(
                                                'w-full px-4 py-3 rounded-xl',
                                                'bg-[#f8f9fa] border border-gray-200',
                                                'text-[#5a6270] placeholder-[#7D8597]/50',
                                                'focus:outline-none focus:ring-2 focus:ring-[#887D72]/20 focus:border-[#887D72]',
                                                'transition-all duration-200'
                                            )}
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="service" className="block text-sm font-medium text-[#5a6270] mb-2">
                                            Service Needed
                                        </label>
                                        <select
                                            id="service"
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className={cn(
                                                'w-full px-4 py-3 rounded-xl',
                                                'bg-[#f8f9fa] border border-gray-200',
                                                'text-[#5a6270]',
                                                'focus:outline-none focus:ring-2 focus:ring-[#887D72]/20 focus:border-[#887D72]',
                                                'transition-all duration-200'
                                            )}
                                        >
                                            <option value="">Select a service</option>
                                            <option value="ac-install">AC Installation</option>
                                            <option value="ac-repair">AC Repair</option>
                                            <option value="heating-install">Heating Installation</option>
                                            <option value="heating-repair">Heating Repair</option>
                                            <option value="maintenance">Maintenance</option>
                                            <option value="emergency">Emergency Service</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-[#5a6270] mb-2">
                                            Message (Optional)
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={4}
                                            className={cn(
                                                'w-full px-4 py-3 rounded-xl resize-none',
                                                'bg-[#f8f9fa] border border-gray-200',
                                                'text-[#5a6270] placeholder-[#7D8597]/50',
                                                'focus:outline-none focus:ring-2 focus:ring-[#887D72]/20 focus:border-[#887D72]',
                                                'transition-all duration-200'
                                            )}
                                            placeholder="Tell us about your HVAC needs..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={cn(
                                            'w-full flex items-center justify-center gap-2',
                                            'px-6 py-4 rounded-xl',
                                            'bg-[#887D72] hover:bg-[#7a6f65]',
                                            'text-white font-semibold text-lg',
                                            'shadow-lg shadow-[#887D72]/25',
                                            'hover:shadow-xl hover:shadow-[#887D72]/30',
                                            'disabled:opacity-70 disabled:cursor-not-allowed',
                                            'transition-all duration-200'
                                        )}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                <span>Submitting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send size={20} />
                                                <span>Get Free Estimate</span>
                                            </>
                                        )}
                                    </button>

                                    <p className="text-center text-sm text-[#7D8597]">
                                        By submitting, you agree to our privacy policy. We&apos;ll never share your info.
                                    </p>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default CTASectionV2;
