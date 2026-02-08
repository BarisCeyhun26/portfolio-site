'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, Tag } from 'lucide-react';
import { BlogPost } from '@/data/blog-posts';

interface BlogCardProps {
    post: BlogPost;
    index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 hover:bg-white/10 transition-smooth group cursor-pointer"
        >
            {/* Category Badge */}
            <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 text-xs font-medium bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20">
                    {post.category}
                </span>
                {post.featured && (
                    <span className="px-3 py-1 text-xs font-medium bg-pink-500/10 text-pink-300 rounded-full border border-pink-500/20">
                        Öne Çıkan
                    </span>
                )}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-smooth">
                {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                {post.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                    <span
                        key={tag}
                        className="inline-flex items-center gap-1 text-xs text-slate-500"
                    >
                        <Tag className="w-3 h-3" />
                        {tag}
                    </span>
                ))}
            </div>

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(post.publishDate)}
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readingTime} dk okuma
                </div>
            </div>
        </motion.article>
    );
}
