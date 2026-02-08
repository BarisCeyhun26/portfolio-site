'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, Clock } from 'lucide-react';

export default function ContactSection() {
    return (
        <section id="contact" className="section-container min-h-screen">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
                    <Mail className="w-5 h-5 text-indigo-400" />
                    <span className="text-sm font-medium text-slate-300">İletişim</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="gradient-text">Benimle İletişime Geçin</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Projeleriniz, iş birlikleri veya sorularınız için benimle iletişime geçebilirsiniz
                </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto space-y-6"
            >
                {/* Email */}
                <div className="glass-card p-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10">
                            <Mail className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-1">E-posta</h4>
                            <a
                                href="mailto:barisceyhunn1@outlook.com"
                                className="text-slate-400 hover:text-indigo-400 transition-smooth"
                            >
                                barisceyhunn1@outlook.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="glass-card p-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10">
                            <MapPin className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-1">Konum</h4>
                            <p className="text-slate-400">
                                Karabük Üniversitesi<br />
                                Bilgisayar Mühendisliği<br />
                                Karabük, Türkiye
                            </p>
                        </div>
                    </div>
                </div>

                {/* Response Time */}
                <div className="glass-card p-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-pink-500/10">
                            <Clock className="w-6 h-6 text-pink-400" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-1">Yanıt Süresi</h4>
                            <p className="text-slate-400">
                                Genellikle 24-48 saat içinde<br />
                                yanıt veriyorum
                            </p>
                        </div>
                    </div>
                </div>

                {/* Social Media */}
                <div className="glass-card p-6">
                    <h4 className="text-lg font-semibold text-white mb-4">Sosyal Medya</h4>
                    <div className="flex flex-col gap-4">
                        <motion.a
                            href="https://github.com/BarisCeyhun26"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 transition-smooth"
                        >
                            <Github className="w-6 h-6" />
                            <span className="font-medium">GitHub</span>
                        </motion.a>

                        <motion.a
                            href="https://linkedin.com/in/barisceyhun"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 transition-smooth"
                        >
                            <Linkedin className="w-6 h-6" />
                            <span className="font-medium">LinkedIn</span>
                        </motion.a>

                        <motion.a
                            href="mailto:barisceyhunn1@outlook.com"
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 transition-smooth"
                        >
                            <Mail className="w-6 h-6" />
                            <span className="font-medium">E-posta</span>
                        </motion.a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
