'use client';

import React from 'react';
import { cn } from '@/lib/cn';
import { SECTION, CONTAINER, BG, BORDER } from '@/lib/design-tokens';

// ═══════════════════════════════════════════════════════════════════════════
// SECTION — ЕДИНЫЙ СТАНДАРТ ОБЁРТКИ СЕКЦИЙ
// ═══════════════════════════════════════════════════════════════════════════
// Стандартизированные отступы, контейнер и границы
// Используй этот компонент для всех секций на сайте!

interface SectionProps {
    children: React.ReactNode;
    /** ID для якорных ссылок */
    id?: string;
    /** Дополнительные классы для section */
    className?: string;
    /** Размер вертикальных отступов */
    padding?: 'sm' | 'md' | 'lg';
    /** Фон секции */
    background?: 'page' | 'section' | 'sectionAlt' | 'transparent';
    /** Верхняя граница-разделитель */
    withBorder?: boolean;
    /** Ширина контейнера */
    container?: 'default' | 'narrow' | 'wide' | 'full' | 'none';
    /** Aria label для доступности */
    ariaLabel?: string;
    /** Aria labelledby для связи с заголовком */
    ariaLabelledBy?: string;
}

const bgClasses = {
    page: BG.page,
    section: BG.section,
    sectionAlt: BG.sectionAlt,
    transparent: 'bg-transparent',
};

export function Section({
    children,
    id,
    className,
    padding = 'md',
    background = 'transparent',
    withBorder = false,
    container = 'default',
    ariaLabel,
    ariaLabelledBy,
}: SectionProps) {
    const paddingClass = withBorder ? SECTION[`${padding}WithBorder` as keyof typeof SECTION] : SECTION[padding];
    const containerClass = container === 'none' ? '' : CONTAINER[container];

    return (
        <section
            id={id}
            className={cn(
                'relative',
                paddingClass,
                bgClasses[background],
                className
            )}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
        >
            {container !== 'none' ? (
                <div className={containerClass}>
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
}

export default Section;
