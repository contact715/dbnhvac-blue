'use client';

import React from 'react';

// Layout V2 Components
import { HeaderV2, FooterV2 } from '@/components/layout-v2';

// Block V2 Components
import {
    HeroV2,
    ClientLogosV2,
    ServiceGridV2,
    StatsSectionV2,
    ReviewCarouselV2,
    BlogSectionV2,
    FAQAccordionV2,
    CTASectionV2,
} from '@/components/blocks-v2';

// ═══════════════════════════════════════════════════════════════════
// DBN HVAC — RESIDENTIAL PAGE (VERSION B)
// Alternative design: Light Corporate Style
// Cool Graphite Blue theme (#7D8597)
// ═══════════════════════════════════════════════════════════════════

export default function ResidentialPage() {
    return (
        <>
            {/* Header V2 - White/Light style */}
            <HeaderV2 />

            {/* Main Content */}
            <main>
                {/* Hero V2 - Split layout with image */}
                <HeroV2 />

                {/* Brand Logos - White strip */}
                <ClientLogosV2 title="Authorized Dealer for Leading HVAC Brands" />

                {/* Services - White cards on gray background */}
                <ServiceGridV2 showHeader />

                {/* Stats - Colored blocks on blue background */}
                <StatsSectionV2 />

                {/* Reviews - White card carousel */}
                <ReviewCarouselV2 autoPlayInterval={6000} showHeader />

                {/* Blog - Classic grid layout */}
                <BlogSectionV2 showHeader limit={3} />

                {/* FAQ - Split layout accordion */}
                <FAQAccordionV2 showHeader />

                {/* CTA - Contact form with split layout */}
                <CTASectionV2 />
            </main>

            {/* Footer V2 */}
            <FooterV2 />
        </>
    );
}
