'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { blogPosts, BlogPost } from '@/data/blog-posts';
import BlogCard from './BlogCard';
import BlogModal from './BlogModal';
import { useState } from 'react';

export default function BlogSection() {
    const featuredPosts = blogPosts.filter(post => post.featured);
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePostClick = (post: BlogPost) => {
        setSelectedPost(post);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedPost(null), 300); // Wait for animation
    };

    return (
        <section id="blog" className="section-container min-h-screen bg-slate-900/50">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
                    <BookOpen className="w-5 h-5 text-pink-400" />
                    <span className="text-sm font-medium text-slate-300">Blog</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="gradient-text">Yazılarım</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Yazılım geliştirme, öğrenme süreçlerim ve deneyimlerim üzerine yazılar
                </p>
            </motion.div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {featuredPosts.map((post, index) => (
                    <div key={post.id} onClick={() => handlePostClick(post)}>
                        <BlogCard post={post} index={index} />
                    </div>
                ))}
            </div>

            {/* View All Link */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center"
            >
                <button className="px-6 py-3 glass-card hover:bg-white/10 transition-smooth text-slate-300 font-medium rounded-lg">
                    Tüm Yazıları Görüntüle
                </button>
            </motion.div>

            {/* Blog Modal */}
            <BlogModal
                post={selectedPost}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    );
}
