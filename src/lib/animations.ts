import { Variants } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════════
// DBN HVAC — FRAMER MOTION ANIMATION VARIANTS
// Enterprise-grade micro-interactions
// ═══════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────
// FADE ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const fadeIn: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
};

export const fadeInUp: Variants = {
    initial: { opacity: 0, y: 24 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    exit: { opacity: 0, y: 24 },
};

export const fadeInDown: Variants = {
    initial: { opacity: 0, y: -24 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    exit: { opacity: 0, y: -24 },
};

export const fadeInLeft: Variants = {
    initial: { opacity: 0, x: -24 },
    animate: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    exit: { opacity: 0, x: -24 },
};

export const fadeInRight: Variants = {
    initial: { opacity: 0, x: 24 },
    animate: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    exit: { opacity: 0, x: 24 },
};

// ─────────────────────────────────────────────────────────────────────
// SCALE ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const scaleIn: Variants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.4,
            ease: 'easeOut',
        },
    },
    exit: { opacity: 0, scale: 0.95 },
};

export const scaleInSpring: Variants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            type: 'spring',
            damping: 20,
            stiffness: 300,
        },
    },
    exit: { opacity: 0, scale: 0.9 },
};

// ─────────────────────────────────────────────────────────────────────
// SLIDE ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const slideInFromBottom: Variants = {
    initial: { y: '100%' },
    animate: {
        y: 0,
        transition: {
            type: 'spring',
            damping: 25,
            stiffness: 300,
        },
    },
    exit: { y: '100%' },
};

export const slideInFromTop: Variants = {
    initial: { y: '-100%' },
    animate: {
        y: 0,
        transition: {
            type: 'spring',
            damping: 25,
            stiffness: 300,
        },
    },
    exit: { y: '-100%' },
};

export const slideInFromLeft: Variants = {
    initial: { x: '-100%' },
    animate: {
        x: 0,
        transition: {
            type: 'spring',
            damping: 25,
            stiffness: 300,
        },
    },
    exit: { x: '-100%' },
};

export const slideInFromRight: Variants = {
    initial: { x: '100%' },
    animate: {
        x: 0,
        transition: {
            type: 'spring',
            damping: 25,
            stiffness: 300,
        },
    },
    exit: { x: '100%' },
};

// ─────────────────────────────────────────────────────────────────────
// CONTAINER ANIMATIONS (Stagger children)
// ─────────────────────────────────────────────────────────────────────

export const staggerContainer: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

export const staggerContainerFast: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.1,
        },
    },
};

export const staggerContainerSlow: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// ITEM ANIMATIONS (For use with stagger containers)
// ─────────────────────────────────────────────────────────────────────

export const staggerItem: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const staggerItemScale: Variants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.4,
            ease: 'easeOut',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// HOVER ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const hoverLift = {
    rest: { y: 0, boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)' },
    hover: {
        y: -4,
        boxShadow: '0 12px 24px rgba(0, 0, 0, 0.2)',
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

export const hoverScale = {
    rest: { scale: 1 },
    hover: {
        scale: 1.02,
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

export const hoverGlow = {
    rest: { boxShadow: '0 0 0 rgba(136, 125, 114, 0)' },
    hover: {
        boxShadow: '0 0 32px rgba(136, 125, 114, 0.3)',
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// BUTTON ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const buttonHover = {
    rest: {
        y: 0,
        boxShadow: '0 4px 16px rgba(136, 125, 114, 0.2)',
    },
    hover: {
        y: -2,
        boxShadow: '0 8px 32px rgba(136, 125, 114, 0.4)',
        transition: {
            duration: 0.2,
            ease: 'easeOut',
        },
    },
    tap: {
        y: 0,
        scale: 0.98,
        transition: {
            duration: 0.1,
        },
    },
};

export const buttonArrowSlide = {
    rest: { x: 0 },
    hover: {
        x: 4,
        transition: {
            duration: 0.2,
            ease: 'easeOut',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// CARD ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const cardHover: Variants = {
    initial: {
        y: 0,
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
        borderColor: 'rgba(255, 255, 255, 0.12)',
    },
    hover: {
        y: -4,
        boxShadow: '0 16px 32px rgba(0, 0, 0, 0.25)',
        borderColor: 'rgba(255, 255, 255, 0.25)',
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

// 3D Tilt effect (use with mouse position)
export const card3DTilt = {
    rest: {
        rotateX: 0,
        rotateY: 0,
        transformPerspective: 1000,
    },
    hover: (custom: { x: number; y: number }) => ({
        rotateX: custom.y * 5,
        rotateY: custom.x * -5,
        transition: {
            duration: 0.1,
        },
    }),
};

// ─────────────────────────────────────────────────────────────────────
// HERO ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const heroTextReveal: Variants = {
    initial: { opacity: 0, y: 40 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const heroSlideTransition = {
    initial: { opacity: 0, scale: 1.1 },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        transition: {
            duration: 0.6,
        },
    },
};

// Ken Burns effect for images/videos
export const kenBurns = {
    initial: { scale: 1 },
    animate: {
        scale: 1.1,
        transition: {
            duration: 10,
            ease: 'linear',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// NAVIGATION ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const navLinkUnderline = {
    rest: {
        width: 0,
        opacity: 0,
    },
    hover: {
        width: '100%',
        opacity: 1,
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

export const mobileMenuOverlay: Variants = {
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: {
            duration: 0.3,
        },
    },
    exit: {
        opacity: 0,
        transition: {
            duration: 0.2,
            delay: 0.2,
        },
    },
};

export const mobileMenuPanel: Variants = {
    initial: { x: '100%' },
    animate: {
        x: 0,
        transition: {
            type: 'spring',
            damping: 30,
            stiffness: 300,
        },
    },
    exit: {
        x: '100%',
        transition: {
            duration: 0.3,
            ease: 'easeIn',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// ACCORDION / FAQ ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const accordionContent: Variants = {
    initial: { height: 0, opacity: 0 },
    animate: {
        height: 'auto',
        opacity: 1,
        transition: {
            height: {
                duration: 0.3,
                ease: 'easeOut',
            },
            opacity: {
                duration: 0.25,
                delay: 0.05,
            },
        },
    },
    exit: {
        height: 0,
        opacity: 0,
        transition: {
            height: {
                duration: 0.3,
                ease: 'easeIn',
            },
            opacity: {
                duration: 0.2,
            },
        },
    },
};

export const accordionIcon: Variants = {
    initial: { rotate: 0 },
    animate: {
        rotate: 180,
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// SCROLL-TRIGGERED ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const scrollFadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
    viewport: { once: true, margin: '-100px' },
};

export const scrollFadeIn = {
    initial: { opacity: 0 },
    whileInView: {
        opacity: 1,
        transition: {
            duration: 0.6,
        },
    },
    viewport: { once: true, margin: '-50px' },
};

// ─────────────────────────────────────────────────────────────────────
// LOADING / SKELETON ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const shimmer = {
    initial: { x: '-100%' },
    animate: {
        x: '100%',
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: 'linear',
        },
    },
};

export const pulse = {
    initial: { opacity: 1 },
    animate: {
        opacity: [1, 0.5, 1],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// NOTIFICATION / TOAST ANIMATIONS
// ─────────────────────────────────────────────────────────────────────

export const toastSlideIn: Variants = {
    initial: { opacity: 0, y: 50, scale: 0.9 },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            damping: 20,
            stiffness: 300,
        },
    },
    exit: {
        opacity: 0,
        y: 20,
        scale: 0.9,
        transition: {
            duration: 0.2,
        },
    },
};

// ─────────────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────────────────────────────────

/**
 * Create a stagger delay based on index
 */
export const getStaggerDelay = (index: number, baseDelay = 0.1): number => {
    return index * baseDelay;
};

/**
 * Create viewport animation props for scroll-triggered animations
 */
export const createScrollAnimation = (
    variants: Variants,
    once = true,
    margin = '-100px'
) => ({
    initial: 'initial',
    whileInView: 'animate',
    viewport: { once, margin },
    variants,
});

// ─────────────────────────────────────────────────────────────────────
// SECTION HEADER ANIMATIONS (for home page sections)
// ─────────────────────────────────────────────────────────────────────

export const sectionHeaderVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const cardContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

export const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const slideInLeftVariants: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const slideInRightVariants: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const scaleInVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const listItemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
        },
    },
};

export const listContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3,
        },
    },
};
