'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// ═══════════════════════════════════════════════════════════════════
// SECTION COMPONENT — Enterprise Design System
// ═══════════════════════════════════════════════════════════════════

type SectionBackground = 'default' | 'alt' | 'dark' | 'gradient' | 'transparent';
type SectionPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

interface SectionProps {
    id?: string;
    background?: SectionBackground;
    padding?: SectionPadding;
    containerSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    className?: string;
    containerClassName?: string;
    children: React.ReactNode;
    animate?: boolean;
    stagger?: boolean;
}

const backgroundStyles: Record<SectionBackground, string> = {
    default: 'bg-[#7D8597]',
    alt: 'bg-[#6b7383]',
    dark: 'bg-[#5a6270]',
    gradient: 'bg-gradient-to-br from-[#887D72] to-[#7D8597]',
    transparent: 'bg-transparent',
};

const paddingStyles: Record<SectionPadding, string> = {
    none: 'py-0',
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-16 lg:py-20',
    lg: 'py-16 md:py-20 lg:py-24',
    xl: 'py-20 md:py-24 lg:py-32',
};

export function Section({
    id,
    background = 'default',
    padding = 'lg',
    containerSize = 'xl',
    className,
    containerClassName,
    children,
    animate = false,
    stagger = false,
}: SectionProps) {
    const sectionStyles = cn(
        backgroundStyles[background],
        paddingStyles[padding],
        className
    );

    const content = (
        <Container size={containerSize} className={containerClassName}>
            {children}
        </Container>
    );

    if (animate || stagger) {
        return (
            <motion.section
                id={id}
                className={sectionStyles}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: '-100px' }}
                variants={stagger ? staggerContainer : fadeInUp}
            >
                {content}
            </motion.section>
        );
    }

    return (
        <section id={id} className={sectionStyles}>
            {content}
        </section>
    );
}

// ─────────────────────────────────────────────────────────────────────
// SECTION HEADER COMPONENT
// ─────────────────────────────────────────────────────────────────────
interface SectionHeaderProps {
    label?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
    className?: string;
}

export function SectionHeader({
    label,
    title,
    description,
    align = 'left',
    className,
}: SectionHeaderProps) {
    return (
        <motion.div
            className={cn(
                'mb-12 md:mb-16',
                align === 'center' && 'text-center',
                className
            )}
            variants={fadeInUp}
        >
            {label && (
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#887D72] font-semibold mb-4">
                    {label}
                </div>
            )}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white mb-4">
                {title}
            </h2>
            {description && (
                <p className={cn(
                    'text-base md:text-lg text-[rgba(255,255,255,0.72)] leading-relaxed',
                    align === 'center' && 'max-w-2xl mx-auto'
                )}>
                    {description}
                </p>
            )}
        </motion.div>
    );
}

// ─────────────────────────────────────────────────────────────────────
// SECTION DIVIDER COMPONENT
// ─────────────────────────────────────────────────────────────────────
interface SectionDividerProps {
    variant?: 'line' | 'gradient' | 'dots';
    className?: string;
}

export function SectionDivider({
    variant = 'line',
    className,
}: SectionDividerProps) {
    if (variant === 'gradient') {
        return (
            <div
                className={cn(
                    'h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.2)] to-transparent',
                    className
                )}
            />
        );
    }

    if (variant === 'dots') {
        return (
            <div className={cn('flex items-center justify-center gap-2 py-8', className)}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#887D72]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[rgba(255,255,255,0.3)]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#887D72]" />
            </div>
        );
    }

    return (
        <div
            className={cn(
                'h-px bg-[rgba(255,255,255,0.12)]',
                className
            )}
        />
    );
}

export default Section;
