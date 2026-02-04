'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Snowflake,
    Flame,
    Wrench,
    AlertCircle,
    Wind,
    Smartphone,
    ArrowRight,
    LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { SERVICES } from '@/lib/constants';

// ═══════════════════════════════════════════════════════════════════
// SERVICE GRID V2 — White Cards Style
// Clean white cards with colored icon accents
// ═══════════════════════════════════════════════════════════════════

interface ServiceGridV2Props {
    showHeader?: boolean;
    className?: string;
}

const serviceIcons: Record<string, LucideIcon> = {
    Snowflake,
    Flame,
    Wrench,
    AlertCircle,
    Wind,
    Smartphone,
};

const iconColors: Record<string, string> = {
    Snowflake: 'bg-blue-500',
    Flame: 'bg-orange-500',
    Wrench: 'bg-[#887D72]',
    AlertCircle: 'bg-red-500',
    Wind: 'bg-teal-500',
    Smartphone: 'bg-purple-500',
};

const services = [
    {
        id: 'cooling',
        title: 'Air Conditioning',
        description: 'Central AC, mini-splits, and window unit installation and repair for NYC homes.',
        icon: 'Snowflake',
        href: '/residential/cooling',
    },
    {
        id: 'heating',
        title: 'Heating Systems',
        description: 'Furnaces, boilers, and heat pumps to keep you warm through NYC winters.',
        icon: 'Flame',
        href: '/residential/heating',
    },
    {
        id: 'maintenance',
        title: 'Maintenance',
        description: 'Seasonal tune-ups to extend system life and maintain peak efficiency.',
        icon: 'Wrench',
        href: '/residential/maintenance',
    },
    {
        id: 'emergency',
        title: 'Emergency Repairs',
        description: '24/7 emergency service with under 2-hour response time across NYC.',
        icon: 'AlertCircle',
        href: '/residential/emergency',
    },
    {
        id: 'air-quality',
        title: 'Indoor Air Quality',
        description: 'Purifiers, humidifiers, and ventilation for healthier home air.',
        icon: 'Wind',
        href: '/residential/air-quality',
    },
    {
        id: 'smart-home',
        title: 'Smart Thermostats',
        description: 'Nest, Ecobee, and smart HVAC controls installation and setup.',
        icon: 'Smartphone',
        href: '/residential/smart-home',
    },
];

export function ServiceGridV2({
    showHeader = true,
    className,
}: ServiceGridV2Props) {
    return (
        <section className={cn('py-16 md:py-24 bg-[#f8f9fa]', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                {showHeader && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#887D72]/10 text-[#887D72] text-sm font-medium mb-4">
                            Our Services
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5a6270] mb-4">
                            Home Comfort Solutions
                        </h2>
                        <p className="text-lg text-[#7D8597] max-w-2xl mx-auto">
                            Comprehensive HVAC services tailored for NYC apartments, condos, and homes.
                        </p>
                    </motion.div>
                )}

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => {
                        const IconComponent = serviceIcons[service.icon] || Wrench;
                        const iconColor = iconColors[service.icon] || 'bg-[#887D72]';

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link href={service.href} className="block group h-full">
                                    <div className={cn(
                                        'h-full p-6 md:p-8 rounded-xl',
                                        'bg-white',
                                        'border border-gray-100',
                                        'shadow-sm hover:shadow-xl',
                                        'transform hover:-translate-y-2',
                                        'transition-all duration-300'
                                    )}>
                                        {/* Icon */}
                                        <div className={cn(
                                            'w-14 h-14 rounded-xl flex items-center justify-center mb-5',
                                            iconColor,
                                            'shadow-lg',
                                            'group-hover:scale-110',
                                            'transition-transform duration-300'
                                        )}>
                                            <IconComponent size={24} className="text-white" />
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-[#5a6270] mb-3 group-hover:text-[#887D72] transition-colors">
                                            {service.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-[#7D8597] text-sm mb-4 leading-relaxed">
                                            {service.description}
                                        </p>

                                        {/* Link */}
                                        <div className="flex items-center gap-2 text-[#887D72] font-medium text-sm group-hover:text-[#5a6270] transition-colors">
                                            <span>Learn More</span>
                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default ServiceGridV2;
