'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/cn';

// ═══════════════════════════════════════════════════════════════════
// BLOG SECTION V2 — Classic Grid Style
// Clean white cards with image thumbnails
// ═══════════════════════════════════════════════════════════════════

interface BlogSectionV2Props {
    showHeader?: boolean;
    limit?: number;
    className?: string;
}

const blogPosts = [
    {
        id: '1',
        title: 'How to Prepare Your HVAC System for NYC Winters',
        excerpt: 'Essential maintenance tips to keep your heating system running efficiently during the coldest months.',
        category: 'Maintenance',
        categoryColor: 'bg-emerald-500',
        readTime: '5 min read',
        date: 'Jan 15, 2025',
        slug: 'prepare-hvac-nyc-winters',
    },
    {
        id: '2',
        title: 'Energy-Efficient AC Units: What NYC Homeowners Need to Know',
        excerpt: 'A comprehensive guide to choosing the right energy-efficient air conditioning system.',
        category: 'Energy Efficiency',
        categoryColor: 'bg-[#887D72]',
        readTime: '7 min read',
        date: 'Jan 10, 2025',
        slug: 'energy-efficient-ac-guide',
    },
    {
        id: '3',
        title: 'Signs Your HVAC System Needs Replacement',
        excerpt: 'Learn the warning signs that indicate it might be time to upgrade your system.',
        category: 'Tips',
        categoryColor: 'bg-[#7D8597]',
        readTime: '6 min read',
        date: 'Jan 5, 2025',
        slug: 'hvac-replacement-signs',
    },
];

export function BlogSectionV2({
    showHeader = true,
    limit = 3,
    className,
}: BlogSectionV2Props) {
    const posts = blogPosts.slice(0, limit);

    return (
        <section className={cn('py-16 md:py-24 bg-white', className)}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-8">
                {showHeader && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#887D72]/10 text-[#887D72] text-sm font-medium mb-4">
                            <BookOpen size={14} />
                            <span>HVAC Insights</span>
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5a6270] mb-4">
                            Latest From Our Blog
                        </h2>
                        <p className="text-lg text-[#7D8597] max-w-2xl mx-auto">
                            Expert tips, industry insights, and helpful guides for NYC homeowners.
                        </p>
                    </motion.div>
                )}

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/blog/${post.slug}`} className="block group h-full">
                                <div className={cn(
                                    'h-full rounded-xl overflow-hidden',
                                    'bg-white border border-gray-100',
                                    'shadow-sm hover:shadow-xl',
                                    'transform hover:-translate-y-2',
                                    'transition-all duration-300'
                                )}>
                                    {/* Image Placeholder */}
                                    <div className="relative h-48 bg-gradient-to-br from-[#7D8597] to-[#5a6270] overflow-hidden">
                                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.03)_25%,rgba(255,255,255,0.03)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.03)_75%)] bg-[length:4px_4px]" />

                                        {/* Category Badge */}
                                        <div className={cn(
                                            'absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white',
                                            post.categoryColor
                                        )}>
                                            {post.category}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        {/* Meta */}
                                        <div className="flex items-center gap-4 text-sm text-[#7D8597] mb-3">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar size={14} />
                                                <span>{post.date}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                <span>{post.readTime}</span>
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-lg font-bold text-[#5a6270] mb-2 line-clamp-2 group-hover:text-[#887D72] transition-colors">
                                            {post.title}
                                        </h3>

                                        {/* Excerpt */}
                                        <p className="text-[#7D8597] text-sm mb-4 line-clamp-2">
                                            {post.excerpt}
                                        </p>

                                        {/* Read More */}
                                        <div className="flex items-center gap-2 text-[#887D72] font-medium text-sm group-hover:text-[#5a6270] transition-colors">
                                            <span>Read Article</span>
                                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-10"
                >
                    <Link
                        href="/blog"
                        className={cn(
                            'inline-flex items-center gap-2 px-6 py-3 rounded-xl',
                            'bg-[#f8f9fa] hover:bg-[#7D8597]/10',
                            'text-[#5a6270] font-medium',
                            'border border-gray-200 hover:border-[#7D8597]/30',
                            'transition-all duration-300 group'
                        )}
                    >
                        <span>View All Articles</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

export default BlogSectionV2;
