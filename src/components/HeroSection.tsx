'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const titles = ['Bilgisayar Mühendisliği Öğrencisi', 'Full-Stack Developer', 'Problem Solver'];
    const [currentTitle, setCurrentTitle] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTitle((prev) => (prev + 1) % titles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-slate-950">
                <div className="absolute inset-0" style={{ background: 'var(--gradient-mesh)' }} />

                {/* Floating Orbs */}
                <motion.div
                    animate={{
                        x: mousePosition.x / 50,
                        y: mousePosition.y / 50,
                    }}
                    transition={{ type: 'spring', stiffness: 50 }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-float"
                />
                <motion.div
                    animate={{
                        x: -mousePosition.x / 30,
                        y: -mousePosition.y / 30,
                    }}
                    transition={{ type: 'spring', stiffness: 50 }}
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: '1s' }}
                />
                <motion.div
                    animate={{
                        x: mousePosition.x / 70,
                        y: -mousePosition.y / 70,
                    }}
                    transition={{ type: 'spring', stiffness: 50 }}
                    className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/30 rounded-full blur-3xl animate-float"
                    style={{ animationDelay: '2s' }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center space-x-2 glass-card px-6 py-3 mb-8"
                >
                    <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                    <span className="text-sm font-medium text-slate-300">Portfolyo'ma Hoş Geldiniz</span>
                </motion.div>

                {/* Main Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-6 mb-8"
                >
                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold">
                        <span className="block text-slate-200 mb-4">Merhaba, ben</span>
                        <span className="block gradient-text">Barış Ceyhun</span>
                    </h1>
                </motion.div>

                {/* Animated Title */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="h-20 mb-8"
                >
                    <AnimatePresence mode="wait">
                        <motion.h2
                            key={currentTitle}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-300"
                        >
                            {titles[currentTitle]}
                        </motion.h2>
                    </AnimatePresence>
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
                >
                    Yazılım geliştirme, web teknolojileri ve problem çözme konularında tutkulu.
                    Modern teknolojilerle kullanıcı odaklı çözümler üretiyorum.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
                >
                    <Link href="#projects" className="btn-gradient group">
                        <span className="relative z-10 flex items-center space-x-2">
                            <span>Projelerime Göz At</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link href="#contact" className="btn-glass group">
                        <span className="flex items-center space-x-2">
                            <Mail className="w-5 h-5" />
                            <span>İletişime Geç</span>
                        </span>
                    </Link>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex items-center justify-center space-x-6"
                >
                    <motion.a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-4 rounded-xl glass-card hover:bg-white/10 transition-smooth group"
                        aria-label="GitHub"
                    >
                        <Github className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                    </motion.a>

                    <motion.a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-4 rounded-xl glass-card hover:bg-white/10 transition-smooth group"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                    </motion.a>

                    <motion.a
                        href="mailto:your@email.com"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-4 rounded-xl glass-card hover:bg-white/10 transition-smooth group"
                        aria-label="Email"
                    >
                        <Mail className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                    </motion.a>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2"
                    >
                        <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
