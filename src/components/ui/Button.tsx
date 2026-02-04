'use client';

import React from 'react';
import Link from 'next/link';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { buttonHover, buttonArrowSlide } from '@/lib/animations';
import { BUTTON, RADIUS, SHADOW, TEXT, BORDER, BG } from '@/lib/design-tokens';

// ═══════════════════════════════════════════════════════════════════
// BUTTON COMPONENT — Enterprise Design System
// ═══════════════════════════════════════════════════════════════════

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    loading?: boolean;
    fullWidth?: boolean;
    href?: string;
    external?: boolean;
    className?: string;
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
}

// Using design tokens for consistent button styling
const variantStyles: Record<ButtonVariant, string> = {
    primary: BUTTON.primary,
    secondary: BUTTON.secondary,
    ghost: BUTTON.ghost,
    outline: `
        bg-transparent
        ${TEXT.primary}
        border ${BORDER.strong}
        hover:${BG.cardHover}
        hover:border-[rgba(255,255,255,0.3)]
    `,
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: BUTTON.sizes.sm.replace('text-sm', 'text-sm') + ' min-h-[36px]',
    md: BUTTON.sizes.md.replace('text-base', 'text-sm') + ' min-h-[48px]',
    lg: BUTTON.sizes.lg.replace('text-lg', 'text-base') + ' min-h-[56px]',
    xl: 'min-h-[64px] px-12 py-5 text-base',
};

export function Button({
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'right',
    loading = false,
    fullWidth = false,
    href,
    external = false,
    className,
    children,
    onClick,
    disabled = false,
    type = 'button',
}: ButtonProps) {
    const baseStyles = cn(
        // Base from design tokens
        BUTTON.base,
        RADIUS.md,
        'cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2',
        // Variant
        variantStyles[variant],
        // Size
        sizeStyles[size],
        // Full width
        fullWidth && 'w-full',
        // Disabled
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        // Loading
        loading && 'pointer-events-none',
        className
    );

    const content = (
        <>
            {loading && (
                <motion.span
                    className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
            )}
            {icon && iconPosition === 'left' && !loading && (
                <span className="flex-shrink-0">{icon}</span>
            )}
            <span>{children}</span>
            {icon && iconPosition === 'right' && !loading && (
                <motion.span
                    className="flex-shrink-0"
                    variants={buttonArrowSlide}
                    initial="rest"
                    whileHover="hover"
                >
                    {icon}
                </motion.span>
            )}
        </>
    );

    // Link variant
    if (href) {
        if (external) {
            return (
                <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={baseStyles}
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                >
                    {content}
                </motion.a>
            );
        }

        return (
            <Link href={href} passHref legacyBehavior>
                <motion.a
                    className={baseStyles}
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                >
                    {content}
                </motion.a>
            </Link>
        );
    }

    // Button variant
    return (
        <motion.button
            type={type}
            className={baseStyles}
            onClick={onClick}
            disabled={disabled || loading}
            variants={buttonHover}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
        >
            {content}
        </motion.button>
    );
}

// ─────────────────────────────────────────────────────────────────────
// ICON BUTTON VARIANT
// ─────────────────────────────────────────────────────────────────────
interface IconButtonProps {
    icon: React.ReactNode;
    variant?: ButtonVariant;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
    disabled?: boolean;
    ariaLabel: string;
}

const iconSizeStyles: Record<'sm' | 'md' | 'lg', string> = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-14 h-14',
};

export function IconButton({
    icon,
    variant = 'ghost',
    size = 'md',
    className,
    onClick,
    disabled = false,
    ariaLabel,
}: IconButtonProps) {
    return (
        <motion.button
            type="button"
            className={cn(
                'inline-flex items-center justify-center',
                RADIUS.md,
                'cursor-pointer',
                'transition-all duration-300 ease-out',
                'focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2',
                variantStyles[variant],
                iconSizeStyles[size],
                disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
                className
            )}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {icon}
        </motion.button>
    );
}

export default Button;
