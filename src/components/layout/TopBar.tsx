'use client';

import React from 'react';
import { Phone, Clock, Shield, MapPin } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONTACT } from '@/lib/constants';
import { Container } from './Container';

// ═══════════════════════════════════════════════════════════════════
// TOPBAR COMPONENT — Enterprise Design System
// ═══════════════════════════════════════════════════════════════════

export function TopBar() {
    return (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-[#060606] border-b border-[rgba(255,255,255,0.08)] py-2">
            <Container size="2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {/* Left Side - Emergency & Hours */}
                    <div className="flex items-center gap-4 md:gap-6">
                        {/* Emergency Badge */}
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-green-400 font-semibold uppercase tracking-wider">
                                24/7 Emergency
                            </span>
                        </div>

                        {/* Divider */}
                        <span className="hidden md:block w-px h-4 bg-[rgba(255,255,255,0.15)]" />

                        {/* Hours */}
                        <div className="hidden md:flex items-center gap-2 text-[rgba(255,255,255,0.65)]">
                            <Clock size={12} />
                            <span>Open Today: 7AM - 10PM</span>
                        </div>
                    </div>

                    {/* Center - Location */}
                    <div className="hidden lg:flex items-center gap-2 text-[rgba(255,255,255,0.65)]">
                        <MapPin size={12} />
                        <span>Serving All NYC Boroughs</span>
                    </div>

                    {/* Right Side - License & Phone */}
                    <div className="flex items-center gap-4 md:gap-6">
                        {/* License */}
                        <div className="hidden sm:flex items-center gap-2 text-[rgba(255,255,255,0.65)]">
                            <Shield size={12} />
                            <span>License #{CONTACT.license}</span>
                        </div>

                        {/* Divider */}
                        <span className="hidden sm:block w-px h-4 bg-[rgba(255,255,255,0.15)]" />

                        {/* Phone */}
                        <a
                            href={`tel:${CONTACT.phoneRaw}`}
                            className="flex items-center gap-2 text-white font-semibold hover:text-[#887D72] transition-colors"
                        >
                            <Phone size={12} />
                            <span>{CONTACT.phone}</span>
                        </a>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default TopBar;
