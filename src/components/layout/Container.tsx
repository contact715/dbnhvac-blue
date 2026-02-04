'use client';

import React from 'react';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// CONTAINER COMPONENT — Enterprise Design System
// Unified width: 1440px (optimal for 16" MacBook)
// Unified padding: 24px mobile / 32px desktop
// ═══════════════════════════════════════════════════════════════════

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

interface ContainerProps {
    size?: ContainerSize;
    className?: string;
    children: React.ReactNode;
    as?: 'div' | 'section' | 'article' | 'main';
}

const sizeStyles: Record<ContainerSize, string> = {
    sm: 'max-w-[640px]',
    md: 'max-w-[768px]',
    lg: 'max-w-[1024px]',
    xl: 'max-w-[1600px]',      // Optimized for MacBook Pro 16" (1728px)
    '2xl': 'max-w-[1600px]',   // Same as xl for consistency
    full: 'max-w-full',
};

export function Container({
    size = 'xl',
    className,
    children,
    as: Component = 'div',
}: ContainerProps) {
    return (
        <Component
            className={cn(
                'w-full mx-auto',
                'px-6 md:px-8',  // Unified: 24px / 32px
                sizeStyles[size],
                className
            )}
        >
            {children}
        </Component>
    );
}

export default Container;
