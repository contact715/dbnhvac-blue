'use client';

import React from 'react';
import { cn } from '@/lib/cn';
import { HEADING, TEXT } from '@/lib/design-tokens';

// ═══════════════════════════════════════════════════════════════════════════
// SECTION HEADING — ЕДИНЫЙ СТАНДАРТ ЗАГОЛОВКОВ СЕКЦИЙ
// ═══════════════════════════════════════════════════════════════════════════
// H2 с опциональным градиентным акцентным словом
// Используй этот компонент для всех заголовков секций!

interface SectionHeadingProps {
    children: React.ReactNode;
    /** Уровень заголовка */
    as?: 'h1' | 'h2' | 'h3' | 'h4';
    /** Дополнительные классы */
    className?: string;
    /** Центрировать заголовок */
    centered?: boolean;
    /** Подзаголовок под основным текстом */
    subtitle?: string;
    /** ID для якорных ссылок */
    id?: string;
}

export function SectionHeading({
    children,
    as = 'h2',
    className,
    centered = false,
    subtitle,
    id,
}: SectionHeadingProps) {
    const Tag = as;
    const headingStyle = HEADING[as];

    return (
        <div className={cn(centered && 'text-center')}>
            <Tag
                id={id}
                className={cn(
                    headingStyle,
                    centered && 'mx-auto',
                    className
                )}
            >
                {children}
            </Tag>
            {subtitle && (
                <p
                    className={cn(
                        'mt-4 text-base md:text-lg max-w-3xl',
                        TEXT.muted,
                        centered && 'mx-auto'
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}

/**
 * Компонент для градиентного выделения слов в заголовке
 * Использование: <SectionHeading>Expert <GradientText>HVAC</GradientText> Services</SectionHeading>
 */
export function GradientText({ children }: { children: React.ReactNode }) {
    return (
        <span className={HEADING.gradient}>
            {children}
        </span>
    );
}

export default SectionHeading;
