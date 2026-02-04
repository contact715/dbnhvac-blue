'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container } from '../layout/Container';

// ═══════════════════════════════════════════════════════════════════
// BLOG SECTION COMPONENT — Mega Menu Style Design
// Premium dark styling with glass effects
// ═══════════════════════════════════════════════════════════════════

interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    date: string;
    image: string;
    slug: string;
    featured?: boolean;
}

const blogPosts: BlogPost[] = [
    {
        id: '1',
        title: 'How to Prepare Your HVAC System for NYC Winters',
        excerpt: 'Essential maintenance tips to keep your heating system running efficiently during the coldest months of the year.',
        category: 'Maintenance',
        readTime: '5 min read',
        date: 'Jan 15, 2025',
        image: '/images/blog/winter-hvac.jpg',
        slug: 'prepare-hvac-nyc-winters',
        featured: true,
    },
    {
        id: '2',
        title: 'Energy-Efficient AC Units: What NYC Homeowners Need to Know',
        excerpt: 'A comprehensive guide to choosing the right energy-efficient air conditioning system for your home.',
        category: 'Energy Efficiency',
        readTime: '7 min read',
        date: 'Jan 10, 2025',
        image: '/images/blog/energy-efficient-ac.jpg',
        slug: 'energy-efficient-ac-guide',
    },
    {
        id: '3',
        title: 'Signs Your Commercial HVAC System Needs Replacement',
        excerpt: 'Learn the warning signs that indicate it might be time to upgrade your commercial heating and cooling system.',
        category: 'Commercial',
        readTime: '6 min read',
        date: 'Jan 5, 2025',
        image: '/images/blog/commercial-hvac.jpg',
        slug: 'commercial-hvac-replacement-signs',
    },
];

const categoryColors: Record<string, string> = {
    'Maintenance': '#22c55e',
    'Energy Efficiency': '#887D72',
    'Commercial': '#7D8597',
    'Residential': '#3b82f6',
    'Tips': '#f59e0b',
};

interface BlogSectionProps {
    showHeader?: boolean;
    limit?: number;
    className?: string;
}

export function BlogSection({
    showHeader = true,
    limit = 3,
    className,
}: BlogSectionProps) {
    const posts = blogPosts.slice(0, limit);
    const featuredPost = posts.find(p => p.featured) || posts[0];
    const otherPosts = posts.filter(p => p.id !== featuredPost.id);

    return (
        <section className={cn('py-16 md:py-20 bg-[#060606]', className)}>
            <Container size="xl">
                {/* Main Container - Mega Menu Style */}
                <motion.div
                    className={cn(
                        'relative rounded-3xl overflow-hidden',
                        'bg-[#0a0a0a]',
                        'border border-[rgba(255,255,255,0.08)]',
                        'shadow-[0_30px_100px_-12px_rgba(0,0,0,0.9),0_10px_40px_rgba(136,125,114,0.1)]'
                    )}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {/* Gradient Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-to-b from-[#887D72]/10 to-transparent blur-[80px] pointer-events-none" />

                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#887D72]/50 to-transparent" />

                    {/* Content */}
                    <div className="relative p-8 md:p-12">
                        {showHeader && (
                            <motion.div
                                className="text-center mb-12"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[rgba(136,125,114,0.15)] border border-[rgba(136,125,114,0.25)] mb-6">
                                    <BookOpen size={14} className="text-[#887D72]" />
                                    <span className="text-xs font-semibold tracking-[0.1em] text-[rgba(255,255,255,0.8)] uppercase">
                                        HVAC Insights
                                    </span>
                                </div>

                                {/* Title */}
                                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4">
                                    <span className="block">Latest From</span>
                                    <span className="block bg-gradient-to-r from-[#887D72] to-[#7D8597] bg-clip-text text-transparent">
                                        Our Blog
                                    </span>
                                </h2>

                                {/* Description */}
                                <p className="text-sm md:text-base text-[rgba(255,255,255,0.55)] max-w-2xl mx-auto">
                                    Expert tips, industry insights, and helpful guides to keep your HVAC systems
                                    running efficiently all year round.
                                </p>
                            </motion.div>
                        )}

                        {/* Blog Grid */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Featured Post */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="lg:row-span-2"
                            >
                                <Link href={`/blog/${featuredPost.slug}`} className="block h-full group">
                                    <div className={cn(
                                        'relative h-full rounded-xl overflow-hidden',
                                        'bg-[rgba(255,255,255,0.03)]',
                                        'border border-[rgba(255,255,255,0.06)]',
                                        'hover:border-[rgba(255,255,255,0.12)]',
                                        'transition-all duration-300'
                                    )}>
                                        {/* Image Placeholder */}
                                        <div className="relative h-64 lg:h-80 bg-gradient-to-br from-[#887D72]/20 to-[#7D8597]/20 overflow-hidden">
                                            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_25%,rgba(255,255,255,0.02)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.02)_75%)] bg-[length:4px_4px]" />

                                            {/* Featured Badge */}
                                            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#887D72] to-[#7D8597] shadow-lg">
                                                <TrendingUp size={14} className="text-white" />
                                                <span className="text-xs font-semibold text-white uppercase tracking-wider">Featured</span>
                                            </div>

                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            {/* Category & Meta */}
                                            <div className="flex items-center gap-3 mb-4">
                                                <span
                                                    className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider"
                                                    style={{
                                                        backgroundColor: `${categoryColors[featuredPost.category] || '#887D72'}20`,
                                                        color: categoryColors[featuredPost.category] || '#887D72'
                                                    }}
                                                >
                                                    {featuredPost.category}
                                                </span>
                                                <div className="flex items-center gap-1.5 text-xs text-[rgba(255,255,255,0.4)]">
                                                    <Calendar size={12} />
                                                    <span>{featuredPost.date}</span>
                                                </div>
                                            </div>

                                            {/* Title */}
                                            <h3 className="font-heading text-xl md:text-2xl uppercase tracking-tight text-white mb-3 group-hover:text-[#c4b5a5] transition-colors">
                                                {featuredPost.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="text-sm text-[rgba(255,255,255,0.5)] mb-4 line-clamp-3">
                                                {featuredPost.excerpt}
                                            </p>

                                            {/* Read More */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-sm font-medium text-[#c4b5a5] group-hover:text-white transition-colors">
                                                    <span>Read Article</span>
                                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-[rgba(255,255,255,0.4)]">
                                                    <Clock size={12} />
                                                    <span>{featuredPost.readTime}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>

                            {/* Other Posts */}
                            <div className="space-y-6">
                                {otherPosts.map((post, index) => (
                                    <motion.div
                                        key={post.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                    >
                                        <Link href={`/blog/${post.slug}`} className="block group">
                                            <div className={cn(
                                                'flex gap-4 p-4 rounded-xl',
                                                'bg-[rgba(255,255,255,0.03)]',
                                                'border border-[rgba(255,255,255,0.06)]',
                                                'hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                                'transition-all duration-300'
                                            )}>
                                                {/* Thumbnail */}
                                                <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-lg bg-gradient-to-br from-[#887D72]/20 to-[#7D8597]/20 overflow-hidden">
                                                    <div className="w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_25%,rgba(255,255,255,0.02)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.02)_75%)] bg-[length:4px_4px]" />
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 min-w-0">
                                                    {/* Category & Meta */}
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span
                                                            className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider"
                                                            style={{
                                                                backgroundColor: `${categoryColors[post.category] || '#887D72'}20`,
                                                                color: categoryColors[post.category] || '#887D72'
                                                            }}
                                                        >
                                                            {post.category}
                                                        </span>
                                                        <span className="text-[10px] text-[rgba(255,255,255,0.4)]">
                                                            {post.date}
                                                        </span>
                                                    </div>

                                                    {/* Title */}
                                                    <h3 className="font-semibold text-white text-sm md:text-base mb-2 line-clamp-2 group-hover:text-[#c4b5a5] transition-colors">
                                                        {post.title}
                                                    </h3>

                                                    {/* Meta */}
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex items-center gap-1 text-xs text-[rgba(255,255,255,0.4)]">
                                                            <Clock size={12} />
                                                            <span>{post.readTime}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1 text-xs text-[#c4b5a5] group-hover:text-white transition-colors">
                                                            <span>Read</span>
                                                            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-center mt-10 pt-8 border-t border-[rgba(255,255,255,0.06)]"
                        >
                            <p className="text-[rgba(255,255,255,0.45)] text-sm mb-6">
                                Explore more HVAC tips, guides, and industry insights
                            </p>
                            <Link
                                href="/blog"
                                className={cn(
                                    'inline-flex items-center gap-3 py-3 px-6 rounded-[12px]',
                                    'bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)]',
                                    'border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]',
                                    'text-white font-medium text-sm',
                                    'transition-all duration-300 ease-out group'
                                )}
                            >
                                <span>View All Articles</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
                </motion.div>
            </Container>
        </section>
    );
}

export default BlogSection;
