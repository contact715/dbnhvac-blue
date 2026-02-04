'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, Phone, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

// Unified Design System (matches main page)
const BRAND = {
    primary: '#7D8597',
    primaryDark: '#6b7383',
    accent: '#887D72',
    whiteAir: '#FEFEFE',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.88)',
    textMuted: 'rgba(255,255,255,0.65)',
    borderColor: 'rgba(255,255,255,0.2)',
    cardBg: 'rgba(0,0,0,0.12)',
};

export default function MockPage() {
    const pathname = usePathname();
    const segments = pathname.split('/').filter(Boolean);
    const title = segments.map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ')).join(' / ');
    const headingFont = { fontFamily: "var(--font-heading, 'Oswald', sans-serif)" };

    return (
        <div style={{ backgroundColor: BRAND.primary, color: BRAND.textPrimary, minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            {/* Navigation */}
            <header style={{
                padding: '0 32px',
                height: 72,
                borderBottom: `1px solid ${BRAND.borderColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                maxWidth: 1200,
                margin: '0 auto',
            }}>
                <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ ...headingFont, fontSize: 24, fontWeight: 400, color: BRAND.whiteAir }}>
                            DBN<span style={{ display: 'inline-block', transform: 'translateY(-1px)' }}>↑</span>
                        </span>
                        <div style={{ width: 32, height: 1, background: BRAND.whiteAir, marginTop: 3 }}></div>
                        <span style={{ ...headingFont, fontSize: 8, letterSpacing: '0.4em', marginTop: 3, color: BRAND.whiteAir }}>HVAC</span>
                    </div>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <a href="tel:+19293140949" style={{ display: 'flex', alignItems: 'center', gap: 8, color: BRAND.whiteAir, textDecoration: 'none', fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
                        <Phone size={12} />
                        (929) 314-0949
                    </a>
                    <Link href="/contact" style={{ padding: '10px 20px', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', background: BRAND.whiteAir, color: BRAND.primary, textDecoration: 'none', borderRadius: 8 }}>
                        GET ESTIMATE
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)', padding: '64px 32px', textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ maxWidth: 800 }}
                >
                    {/* Breadcrumb */}
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.3em', color: BRAND.textMuted, marginBottom: 24 }}>
                        {segments.join(' / ') || 'PAGE'}
                    </div>

                    {/* Title */}
                    <h1 style={{ ...headingFont, fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 400, lineHeight: 0.95, marginBottom: 24, color: BRAND.whiteAir, textTransform: 'uppercase' }}>
                        {title || 'PAGE UNDER CONSTRUCTION'}
                    </h1>

                    <p style={{ fontSize: 18, color: BRAND.textSecondary, lineHeight: 1.6, marginBottom: 48, maxWidth: 600, margin: '0 auto 48px' }}>
                        This page is currently being developed. Contact us for more information about our services.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '16px 32px', background: BRAND.cardBg, border: `1px solid ${BRAND.borderColor}`, color: BRAND.textPrimary, textDecoration: 'none', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', borderRadius: 8 }}>
                            <ArrowLeft size={16} />
                            BACK TO HOME
                        </Link>
                        <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '16px 32px', background: `linear-gradient(135deg, ${BRAND.accent} 0%, ${BRAND.primary} 100%)`, color: BRAND.whiteAir, textDecoration: 'none', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', borderRadius: 8 }}>
                            CONTACT US
                        </Link>
                    </div>
                </motion.div>
            </main>

            {/* Footer */}
            <footer style={{ padding: '32px', textAlign: 'center', borderTop: `1px solid ${BRAND.borderColor}` }}>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: BRAND.textMuted }}>
                    © {new Date().getFullYear()} DESIGN BY NOVA HVAC • NYC
                </span>
            </footer>
        </div>
    );
}

