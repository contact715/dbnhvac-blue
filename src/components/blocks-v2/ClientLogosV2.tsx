'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// CLIENT LOGOS V2 — White Strip Style
// Clean white background with grayscale logos
// ═══════════════════════════════════════════════════════════════════

interface ClientLogosV2Props {
    title?: string;
    className?: string;
}

const brands = [
    { name: 'Carrier', logo: 'Carrier' },
    { name: 'Trane', logo: 'Trane' },
    { name: 'Lennox', logo: 'Lennox' },
    { name: 'Mitsubishi', logo: 'Mitsubishi' },
    { name: 'Daikin', logo: 'Daikin' },
    { name: 'Rheem', logo: 'Rheem' },
];

export function ClientLogosV2({
    title = 'Authorized Dealer for Leading Brands',
    className,
}: ClientLogosV2Props) {
    return (
        <section className={cn('bg-white py-12', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                {/* Title */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center text-sm text-[#7D8597] uppercase tracking-wider font-medium mb-8"
                >
                    {title}
                </motion.p>

                {/* Logos Grid */}
                <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
                    {brands.map((brand, index) => (
                        <motion.div
                            key={brand.name}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center justify-center"
                        >
                            <div className={cn(
                                'px-6 py-4 rounded-lg',
                                'text-[#7D8597]/60 hover:text-[#5a6270]',
                                'transition-all duration-300',
                                'grayscale hover:grayscale-0'
                            )}>
                                {/* Logo placeholder - text based */}
                                <span className="text-xl md:text-2xl font-bold tracking-tight">
                                    {brand.logo}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ClientLogosV2;
