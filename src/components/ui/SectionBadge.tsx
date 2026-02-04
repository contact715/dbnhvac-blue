'use client';

import React from 'react';
import { cn } from '@/lib/cn';
import { SECTION_BADGE } from '@/lib/design-tokens';

// ═══════════════════════════════════════════════════════════════════════════
// SECTION BADGE — ЕДИНЫЙ СТАНДАРТ НАДЗАГОЛОВКОВ СЕКЦИЙ
// ═══════════════════════════════════════════════════════════════════════════
// Формат: ─────── LABEL
// Золотая линия слева + UPPERCASE текст золотого цвета
// Используй этот компонент ВЕЗДЕ вместо inline badges!

interface SectionBadgeProps {
    children: string;
    className?: string;
    /** Центрировать badge (для centered секций) */
    centered?: boolean;
}

export function SectionBadge({ children, className, centered = false }: SectionBadgeProps) {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-3 mb-6',
                centered && 'justify-center',
                className
            )}
        >
            <span
                className="w-12 h-[2px] bg-[#c5a059] flex-shrink-0"
                aria-hidden="true"
            />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c5a059]">
                {children}
            </span>
        </div>
    );
}

export default SectionBadge;
