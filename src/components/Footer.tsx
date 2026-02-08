'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { name: 'Email', href: 'mailto:your@email.com', icon: Mail },
];

const quickLinks = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Projeler', href: '#projects' },
    { name: 'Yetkinlikler', href: '#skills' },
    { name: 'Blog', href: '#blog' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'İletişim', href: '#contact' },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-slate-950 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold gradient-text">Barış Ceyhun</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Bilgisayar Mühendisliği öğrencisi. Yazılım geliştirme, web teknolojileri ve problem çözme konularında tutkulu.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-slate-200">Hızlı Linkler</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-slate-200">Sosyal Medya</h4>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-3 rounded-xl glass-card hover:bg-white/10 transition-smooth"
                                    aria-label={social.name}
                                >
                                    <social.icon className="w-5 h-5 text-slate-400" />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm flex items-center">
                        © {new Date().getFullYear()} Barış Ceyhun. Tüm hakları saklıdır.
                        <span className="mx-2">•</span>
                        Made with <Heart className="w-4 h-4 mx-1 text-pink-500 fill-pink-500" /> using Next.js & Tailwind
                    </p>

                    {/* Scroll to Top */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 rounded-xl glass-card hover:bg-white/10 transition-smooth"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-5 h-5 text-slate-400" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
