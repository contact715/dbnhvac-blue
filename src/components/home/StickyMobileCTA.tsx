'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// STICKY MOBILE CTA COMPONENT
// Fixed bottom bar on mobile devices for quick conversion
// ═══════════════════════════════════════════════════════════════════

interface StickyMobileCTAProps {
    className?: string;
    showAfterScroll?: number; // Show after scrolling X pixels
}

export function StickyMobileCTA({ className, showAfterScroll = 500 }: StickyMobileCTAProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (isDismissed) return;

            const scrollY = window.scrollY;
            setIsVisible(scrollY > showAfterScroll);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [showAfterScroll, isDismissed]);

    const handleDismiss = () => {
        setIsDismissed(true);
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className={cn(
                        'fixed bottom-0 left-0 right-0 z-50',
                        'md:hidden', // Only show on mobile
                        'bg-[#0a0a0a]/95 backdrop-blur-xl',
                        'border-t border-[rgba(255,255,255,0.1)]',
                        'shadow-[0_-10px_40px_rgba(0,0,0,0.5)]',
                        'safe-area-pb', // Safe area for iPhone notch
                        className
                    )}
                >
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#887D72]/50 to-transparent" />

                    {/* Dismiss button */}
                    <button
                        onClick={handleDismiss}
                        className="absolute -top-8 right-4 w-6 h-6 rounded-full bg-[#1a1a1a] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-white transition-colors"
                        aria-label="Dismiss"
                    >
                        <X size={14} />
                    </button>

                    <div className="px-4 py-3">
                        {/* Urgency Text */}
                        <div className="text-center mb-3">
                            <span className="text-sm text-[rgba(255,255,255,0.7)]">
                                <span className="text-green-400 font-semibold">24/7 Available</span>
                                {' — '}Response in under 2 hours
                            </span>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className={cn(
                                    'flex-1 flex items-center justify-center gap-2',
                                    'min-h-[48px] rounded-xl',
                                    'bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.1)]',
                                    'text-white font-semibold text-sm',
                                    'active:scale-[0.98] transition-transform'
                                )}
                            >
                                <Phone size={18} />
                                <span>Call Now</span>
                            </a>
                            <a
                                href="#contact-form"
                                className={cn(
                                    'flex-1 flex items-center justify-center gap-2',
                                    'min-h-[48px] rounded-xl',
                                    'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
                                    'text-white font-semibold text-sm',
                                    'shadow-[0_4px_15px_rgba(136,125,114,0.3)]',
                                    'active:scale-[0.98] transition-transform'
                                )}
                                onClick={(e) => {
                                    e.preventDefault();
                                    const form = document.getElementById('contact-form');
                                    if (form) {
                                        form.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                            >
                                <Calendar size={18} />
                                <span>Get Estimate</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default StickyMobileCTA;
