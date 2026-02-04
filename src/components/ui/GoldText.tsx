'use client';

import React from 'react';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════════════
// GOLD TEXT — Premium Enterprise Design Element
// ═══════════════════════════════════════════════════════════════════════════
// Use this component for premium/enterprise feel on key stats and numbers
// Examples: "4.9 Rating", "15+ Years", "EXCELLENT", star ratings

interface GoldTextProps {
    children: React.ReactNode;
    className?: string;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /** Use for large numbers like ratings */
    asNumber?: boolean;
}

const sizeStyles = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl md:text-2xl',
    '2xl': 'text-4xl md:text-5xl lg:text-6xl',
};

// Premium gold gradient style (inline for proper gradient text)
const goldGradientStyle = {
    background: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
};

export function GoldText({
    children,
    className,
    size = 'md',
    asNumber = false,
}: GoldTextProps) {
    return (
        <span
            className={cn(
                sizeStyles[size],
                asNumber && 'font-heading leading-none',
                'font-bold',
                className
            )}
            style={goldGradientStyle}
        >
            {children}
        </span>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// GOLD STAR — Premium star icon with gradient
// ─────────────────────────────────────────────────────────────────────────────

interface GoldStarProps {
    size?: number;
    filled?: boolean;
    className?: string;
}

export function GoldStar({ size = 16, filled = true, className }: GoldStarProps) {
    const gradientId = `goldStarGradient-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
        >
            <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c5a059" />
                    <stop offset="50%" stopColor="#fef1b3" />
                    <stop offset="100%" stopColor="#c5a059" />
                </linearGradient>
            </defs>
            <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={filled ? `url(#${gradientId})` : 'none'}
                stroke={filled ? 'none' : '#c5a059'}
                strokeWidth={filled ? 0 : 1.5}
            />
        </svg>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// GOLD STARS RATING — Row of premium gold stars
// ─────────────────────────────────────────────────────────────────────────────

interface GoldStarsProps {
    rating?: number;
    maxStars?: number;
    size?: number;
    className?: string;
}

export function GoldStars({
    rating = 5,
    maxStars = 5,
    size = 16,
    className,
}: GoldStarsProps) {
    return (
        <div className={cn('flex items-center gap-0.5', className)}>
            {[...Array(maxStars)].map((_, i) => (
                <GoldStar
                    key={i}
                    size={size}
                    filled={i < Math.floor(rating)}
                />
            ))}
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// GOLD BADGE — Premium badge with gold gradient border
// ─────────────────────────────────────────────────────────────────────────────

interface GoldBadgeProps {
    children: React.ReactNode;
    className?: string;
}

export function GoldBadge({ children, className }: GoldBadgeProps) {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full',
                'bg-[rgba(197,160,89,0.1)] border border-[rgba(197,160,89,0.3)]',
                className
            )}
        >
            {children}
        </div>
    );
}

export default GoldText;
