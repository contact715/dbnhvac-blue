// ═══════════════════════════════════════════════════════════════════════════
// DESIGN TOKENS — DBN HVAC Design System
// ═══════════════════════════════════════════════════════════════════════════
// Single source of truth for all design values
// Use these tokens across all components and pages for consistency

// ─────────────────────────────────────────────────────────────────────────────
// COLORS
// ─────────────────────────────────────────────────────────────────────────────

export const COLORS = {
    // Brand Colors
    primary: '#7D8597',        // Cool Graphite Blue
    primaryDark: '#6b7383',
    primaryDarker: '#5a6270',

    accent: '#887D72',         // Steel Warm Grey
    accentLight: '#9a8f84',
    accentLighter: '#c4b5a5',

    gold: '#c5a059',           // Rating stars, premium accents
    goldLight: '#fef1b3',
    goldDark: '#a88942',        // Gold shadow/dark variant

    // Premium Gold Gradient (for enterprise feel)
    goldGradient: 'linear-gradient(135deg, #c5a059 0%, #fef1b3 50%, #c5a059 100%)',
    goldGradientHover: 'linear-gradient(135deg, #d4b068 0%, #fff5c4 50%, #d4b068 100%)',

    // Backgrounds (Light Theme)
    bgPage: '#ffffff',         // Main page background
    bgSection: '#f8f9fa',      // Alternate section background
    bgSectionAlt: '#f1f3f5',   // Third level background

    // Semantic
    success: '#34A853',
    warning: '#FBBC05',
    error: '#EA4335',
    info: '#4285F4',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TEXT OPACITY (Only 4 levels!)
// ─────────────────────────────────────────────────────────────────────────────

export const TEXT = {
    // Classes (Light Theme - High Contrast)
    primary: 'text-[#5a6270]',
    secondary: 'text-[#6b7280]',
    muted: 'text-[#7D8597]',
    subtle: 'text-[#9ca3af]',

    // Raw values for inline styles
    primaryRaw: '#5a6270',
    secondaryRaw: '#6b7280',
    mutedRaw: '#7D8597',
    subtleRaw: '#9ca3af',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// BORDER OPACITY (Only 4 levels!)
// ─────────────────────────────────────────────────────────────────────────────

export const BORDER = {
    // Classes (Light Theme)
    subtle: 'border-gray-100',
    default: 'border-gray-200',
    medium: 'border-gray-300',
    strong: 'border-gray-400',

    // Accent borders
    accent: 'border-[#887D72]',
    accentLight: 'border-[rgba(136,125,114,0.3)]',

    // Raw values
    subtleRaw: '#f3f4f6',
    defaultRaw: '#e5e7eb',
    mediumRaw: '#d1d5db',
    strongRaw: '#9ca3af',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// BACKGROUNDS (Cards, surfaces)
// ─────────────────────────────────────────────────────────────────────────────

export const BG = {
    // Classes (Light Theme)
    page: 'bg-white',
    section: 'bg-[#f8f9fa]',
    sectionAlt: 'bg-[#f1f3f5]',

    card: 'bg-white',
    cardHover: 'bg-gray-50',
    cardElevated: 'bg-white',

    input: 'bg-[#f8f9fa]',

    // Raw values
    cardRaw: '#ffffff',
    cardHoverRaw: '#f9fafb',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// BORDER RADIUS (Only 5 options!)
// ─────────────────────────────────────────────────────────────────────────────

export const RADIUS = {
    sm: 'rounded-[8px]',       // Pills, small badges
    md: 'rounded-[12px]',      // Buttons, inputs
    lg: 'rounded-[16px]',      // Cards
    xl: 'rounded-[24px]',      // Large containers, modals
    full: 'rounded-full',      // Avatars, circular buttons

    // Raw values (px)
    smPx: '8px',
    mdPx: '12px',
    lgPx: '16px',
    xlPx: '24px',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SECTION PADDING (Only 3 options!)
// ─────────────────────────────────────────────────────────────────────────────

export const SECTION = {
    // Vertical padding
    sm: 'py-12 md:py-16',      // Small sections, trust bars
    md: 'py-16 md:py-20',      // Standard sections
    lg: 'py-20 md:py-28',      // Large sections, hero-like

    // With top border (section divider) - Light Theme
    smWithBorder: 'py-12 md:py-16 border-t border-gray-200',
    mdWithBorder: 'py-16 md:py-20 border-t border-gray-200',
    lgWithBorder: 'py-20 md:py-28 border-t border-gray-200',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// CONTAINER
// ─────────────────────────────────────────────────────────────────────────────

export const CONTAINER = {
    default: 'max-w-[1600px] mx-auto px-6 md:px-8',
    narrow: 'max-w-[1200px] mx-auto px-6 md:px-8',
    wide: 'max-w-[1800px] mx-auto px-6 md:px-8',
    full: 'w-full px-6 md:px-8',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TYPOGRAPHY — HEADINGS
// ─────────────────────────────────────────────────────────────────────────────

export const HEADING = {
    // H1 - Hero titles only (Bebas Neue, uppercase) - Light Theme
    h1: 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading uppercase tracking-tight text-[#5a6270]',

    // H2 - Section titles (Bebas Neue, uppercase)
    h2: 'text-3xl md:text-4xl lg:text-5xl font-heading uppercase tracking-tight text-[#5a6270]',

    // H3 - Card titles, subsections (Bebas Neue, uppercase)
    h3: 'text-xl md:text-2xl font-heading uppercase tracking-tight text-[#5a6270]',

    // H4 - Small headings (Bebas Neue, uppercase)
    h4: 'text-lg md:text-xl font-heading uppercase text-[#5a6270]',

    // With gradient (for accent words)
    gradient: 'bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SECTION BADGE (Надзаголовок) — SINGLE STANDARD!
// ─────────────────────────────────────────────────────────────────────────────
// Format: ─────── LABEL
// Gold line + uppercase gold text

export const SECTION_BADGE = {
    // Container
    container: 'inline-flex items-center gap-3 mb-6',

    // Left line (em-dash style, matching hero)
    line: 'w-12 h-[2px] bg-[#c5a059]',

    // Text
    text: 'text-sm font-semibold uppercase tracking-[0.2em] text-[#c5a059]',

    // Full combined class (for simple use)
    full: 'inline-flex items-center gap-3 mb-6',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// CARD STYLES
// ─────────────────────────────────────────────────────────────────────────────

export const CARD = {
    // Base card
    base: `
        ${BG.card}
        border ${BORDER.default}
        ${RADIUS.lg}
        transition-all duration-300
    `.replace(/\s+/g, ' ').trim(),

    // Interactive card (hover effects)
    interactive: `
        ${BG.card}
        border ${BORDER.default}
        ${RADIUS.lg}
        transition-all duration-300
        hover:${BG.cardHover}
        hover:border-[rgba(136,125,114,0.3)]
        cursor-pointer
    `.replace(/\s+/g, ' ').trim(),

    // Elevated card (glass effect)
    elevated: `
        bg-[rgba(255,255,255,0.05)]
        backdrop-blur-xl
        border ${BORDER.default}
        ${RADIUS.lg}
        shadow-[0_4px_12px_rgba(0,0,0,0.08)]
        transition-all duration-300
    `.replace(/\s+/g, ' ').trim(),

    // Padding options
    padding: {
        sm: 'p-4',
        md: 'p-6 md:p-8',
        lg: 'p-8 md:p-10',
    },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// BUTTON STYLES
// ─────────────────────────────────────────────────────────────────────────────

export const BUTTON = {
    // Base (shared by all buttons)
    base: `
        inline-flex items-center justify-center gap-2
        font-semibold
        ${RADIUS.md}
        transition-all duration-300
    `.replace(/\s+/g, ' ').trim(),

    // Primary (gradient)
    primary: `
        bg-gradient-to-r from-[#887D72] to-[#7D8597]
        text-white
        shadow-[0_4px_16px_rgba(136,125,114,0.25)]
        hover:shadow-[0_8px_24px_rgba(136,125,114,0.35)]
        hover:from-[#9a8f84] hover:to-[#8e95a6]
    `.replace(/\s+/g, ' ').trim(),

    // Secondary (outline)
    secondary: `
        bg-transparent
        border ${BORDER.default}
        text-white
        hover:bg-[rgba(255,255,255,0.05)]
        hover:border-[rgba(255,255,255,0.2)]
    `.replace(/\s+/g, ' ').trim(),

    // Ghost (no border)
    ghost: `
        bg-transparent
        text-white
        hover:bg-[rgba(255,255,255,0.05)]
    `.replace(/\s+/g, ' ').trim(),

    // Sizes
    sizes: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SHADOWS
// ─────────────────────────────────────────────────────────────────────────────

export const SHADOW = {
    sm: 'shadow-[0_2px_4px_rgba(0,0,0,0.08)]',
    md: 'shadow-[0_4px_12px_rgba(0,0,0,0.08)]',
    lg: 'shadow-[0_8px_24px_rgba(0,0,0,0.12)]',
    xl: 'shadow-[0_16px_48px_rgba(0,0,0,0.16)]',

    // Button specific
    button: 'shadow-[0_4px_16px_rgba(136,125,114,0.25)]',
    buttonHover: 'shadow-[0_8px_24px_rgba(136,125,114,0.35)]',

    // Card specific
    card: 'shadow-[0_4px_12px_rgba(0,0,0,0.08)]',
    cardHover: 'shadow-[0_8px_24px_rgba(0,0,0,0.12)]',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// GRADIENTS
// ─────────────────────────────────────────────────────────────────────────────

export const GRADIENT = {
    // Primary brand gradient
    primary: 'bg-gradient-to-r from-[#887D72] to-[#7D8597]',
    primaryHover: 'hover:from-[#9a8f84] hover:to-[#8e95a6]',

    // Text gradient
    text: 'bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent',

    // Premium Gold gradient (for enterprise/premium feel)
    gold: 'bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059]',
    goldText: 'bg-gradient-to-r from-[#c5a059] via-[#fef1b3] to-[#c5a059] bg-clip-text text-transparent',
    goldRadial: 'bg-[radial-gradient(circle,_#fef1b3_0%,_#c5a059_100%)]',

    // Section overlays (Light Theme)
    darkOverlay: 'bg-gradient-to-b from-white via-transparent to-white',
    sideOverlay: 'bg-gradient-to-r from-white/80 via-transparent to-white/80',

    // Glow effects (Lighter for light theme)
    accentGlow: 'bg-[radial-gradient(circle,_rgba(136,125,114,0.12)_0%,_transparent_70%)]',
    goldGlow: 'bg-[radial-gradient(circle,_rgba(197,160,89,0.2)_0%,_transparent_70%)]',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TRANSITIONS
// ─────────────────────────────────────────────────────────────────────────────

export const TRANSITION = {
    fast: 'transition-all duration-150 ease-out',
    base: 'transition-all duration-300 ease-out',
    slow: 'transition-all duration-500 ease-out',
    spring: 'transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Z-INDEX SCALE
// ─────────────────────────────────────────────────────────────────────────────

export const Z = {
    base: 'z-0',
    dropdown: 'z-10',
    sticky: 'z-20',
    fixed: 'z-30',
    modalBackdrop: 'z-40',
    modal: 'z-50',
    popover: 'z-60',
    tooltip: 'z-70',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// COMBINED EXPORTS
// ─────────────────────────────────────────────────────────────────────────────

export const TOKENS = {
    colors: COLORS,
    text: TEXT,
    border: BORDER,
    bg: BG,
    radius: RADIUS,
    section: SECTION,
    container: CONTAINER,
    heading: HEADING,
    sectionBadge: SECTION_BADGE,
    card: CARD,
    button: BUTTON,
    shadow: SHADOW,
    gradient: GRADIENT,
    transition: TRANSITION,
    z: Z,
} as const;

export default TOKENS;
