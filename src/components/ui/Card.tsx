'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { cardHover, staggerItem } from '@/lib/animations';
import { COLORS, TEXT, BORDER, BG, RADIUS, CARD, SHADOW } from '@/lib/design-tokens';

// ═══════════════════════════════════════════════════════════════════
// CARD COMPONENT — Enterprise Design System
// ═══════════════════════════════════════════════════════════════════

type CardVariant = 'default' | 'elevated' | 'interactive' | 'glass';
type CardAccent = 'none' | 'primary' | 'accent';
type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
    variant?: CardVariant;
    accent?: CardAccent;
    padding?: CardPadding;
    className?: string;
    children: React.ReactNode;
    onClick?: () => void;
    animate?: boolean;
    href?: string;
}

// Using design tokens for consistent styling
const variantStyles: Record<CardVariant, string> = {
    default: `
        ${BG.card}
        border ${BORDER.default}
    `,
    elevated: `
        ${BG.cardElevated}
        backdrop-blur-xl
        border ${BORDER.default}
        ${SHADOW.card}
    `,
    interactive: `
        ${BG.card}
        border ${BORDER.default}
        cursor-pointer
        hover:${BG.cardHover}
        hover:border-[${BORDER.strongRaw}]
    `,
    glass: `
        ${BG.cardElevated}
        backdrop-blur-xl
        border ${BORDER.default}
    `,
};

const accentStyles: Record<CardAccent, string> = {
    none: '',
    primary: `border-l-4 border-l-[${COLORS.primary}]`,
    accent: `border-l-4 border-l-[${COLORS.accent}]`,
};

const paddingStyles: Record<CardPadding, string> = {
    none: CARD.padding.sm.replace('p-4', 'p-0'),
    sm: CARD.padding.sm,
    md: CARD.padding.md,
    lg: CARD.padding.lg,
};

export function Card({
    variant = 'default',
    accent = 'none',
    padding = 'md',
    className,
    children,
    onClick,
    animate = false,
    href,
}: CardProps) {
    const cardStyles = cn(
        RADIUS.lg,
        'transition-all duration-300 ease-out',
        SHADOW.card,
        `hover:${SHADOW.cardHover}`,
        variantStyles[variant],
        accentStyles[accent],
        paddingStyles[padding],
        className
    );

    if (animate) {
        if (variant === 'interactive') {
            return (
                <motion.div
                    className={cardStyles}
                    onClick={onClick}
                    initial="initial"
                    whileHover="hover"
                    variants={cardHover}
                >
                    {children}
                </motion.div>
            );
        }

        return (
            <motion.div
                className={cardStyles}
                onClick={onClick}
                variants={staggerItem}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div className={cardStyles} onClick={onClick}>
            {children}
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────
// STAT CARD VARIANT
// ─────────────────────────────────────────────────────────────────────
interface StatCardProps {
    value: string | number;
    label: string;
    icon?: React.ReactNode;
    suffix?: string;
    accent?: CardAccent;
    className?: string;
}

export function StatCard({
    value,
    label,
    icon,
    suffix = '',
    accent = 'none',
    className,
}: StatCardProps) {
    return (
        <Card
            variant="elevated"
            accent={accent}
            padding="md"
            animate
            className={cn('text-center', className)}
        >
            {icon && (
                <div className="flex justify-center mb-4">
                    <div className={cn(
                        'w-12 h-12 flex items-center justify-center',
                        RADIUS.md,
                        BG.cardHover,
                        `text-[${COLORS.accent}]`
                    )}>
                        {icon}
                    </div>
                </div>
            )}
            <div className={cn('font-mono text-4xl md:text-5xl font-bold mb-2', TEXT.primary)}>
                {value}{suffix}
            </div>
            <div className={cn('text-sm uppercase tracking-[0.15em]', TEXT.subtle)}>
                {label}
            </div>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────────────
// FEATURE CARD VARIANT
// ─────────────────────────────────────────────────────────────────────
interface FeatureCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    accent?: CardAccent;
    className?: string;
}

export function FeatureCard({
    title,
    description,
    icon,
    accent = 'accent',
    className,
}: FeatureCardProps) {
    return (
        <Card
            variant="interactive"
            accent={accent}
            padding="md"
            animate
            className={className}
        >
            {icon && (
                <div className={cn(
                    'w-14 h-14 flex items-center justify-center mb-6',
                    RADIUS.md,
                    BG.cardHover,
                    `text-[${COLORS.accent}]`
                )}>
                    {icon}
                </div>
            )}
            <h4 className={cn('text-lg md:text-xl font-heading uppercase tracking-tight mb-3', TEXT.primary)}>
                {title}
            </h4>
            <p className={cn('text-sm leading-relaxed', TEXT.muted)}>
                {description}
            </p>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────────────
// SERVICE CARD VARIANT
// ─────────────────────────────────────────────────────────────────────
interface ServiceCardProps {
    title: string;
    description: string;
    features: string[];
    icon?: React.ReactNode;
    href?: string;
    className?: string;
}

export function ServiceCard({
    title,
    description,
    features,
    icon,
    href,
    className,
}: ServiceCardProps) {
    return (
        <Card
            variant="interactive"
            accent="accent"
            padding="lg"
            animate
            className={cn('group', className)}
        >
            {icon && (
                <div className={cn(
                    'w-14 h-14 flex items-center justify-center mb-6',
                    RADIUS.md,
                    'bg-gradient-to-br from-[#887D72] to-[#7D8597]',
                    TEXT.primary,
                    SHADOW.button,
                    'group-hover:scale-105 transition-transform duration-300 ease-out'
                )}>
                    {icon}
                </div>
            )}
            <h3 className={cn('text-xl md:text-2xl font-heading uppercase tracking-tight mb-3', TEXT.primary)}>
                {title}
            </h3>
            <p className={cn('text-sm mb-6 leading-relaxed', TEXT.muted)}>
                {description}
            </p>
            <ul className="space-y-2">
                {features.map((feature, index) => (
                    <li
                        key={index}
                        className={cn('flex items-center gap-3 text-sm', TEXT.secondary)}
                    >
                        <span className={`w-1.5 h-1.5 rounded-full bg-[${COLORS.accent}]`} />
                        {feature}
                    </li>
                ))}
            </ul>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────────────
// REVIEW CARD VARIANT
// ─────────────────────────────────────────────────────────────────────
interface ReviewCardProps {
    name: string;
    location: string;
    rating: number;
    text: string;
    project?: string;
    source: string;
    verified?: boolean;
    className?: string;
}

export function ReviewCard({
    name,
    location,
    rating,
    text,
    project,
    source,
    verified = true,
    className,
}: ReviewCardProps) {
    return (
        <Card
            variant="elevated"
            padding="md"
            animate
            className={cn('flex flex-col h-full', className)}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <div className={cn('font-semibold text-sm', TEXT.primary)}>{name}</div>
                    <div className={cn('text-sm', TEXT.subtle)}>{location}</div>
                </div>
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <svg
                            key={i}
                            className={cn(
                                'w-4 h-4',
                                i < rating ? `text-[${COLORS.gold}]` : 'text-gray-600'
                            )}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                </div>
            </div>

            {/* Quote */}
            <p className={cn('text-sm leading-relaxed flex-grow mb-4', TEXT.secondary)}>
                "{text}"
            </p>

            {/* Footer */}
            <div className={cn('flex items-center justify-between pt-4 border-t', BORDER.default)}>
                {project && (
                    <span className={`text-sm font-medium text-[${COLORS.accent}]`}>{project}</span>
                )}
                <div className="flex items-center gap-2">
                    {verified && (
                        <span className={`text-xs uppercase tracking-wider font-semibold text-[${COLORS.success}]`}>
                            Verified
                        </span>
                    )}
                    <span className={cn('text-sm', TEXT.subtle)}>
                        via {source}
                    </span>
                </div>
            </div>
        </Card>
    );
}

export default Card;
