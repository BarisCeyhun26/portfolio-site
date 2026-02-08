'use client';

import { motion } from 'framer-motion';
import { User, GraduationCap, Rocket, TrendingUp } from 'lucide-react';

export default function AboutSection() {
    return (
        <section id="about" className="section-container min-h-screen">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
                    <User className="w-5 h-5 text-pink-400" />
                    <span className="text-sm font-medium text-slate-300">Hakkımda</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="gradient-text">Ben Kimim?</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Bilgisayar mühendisliği öğrencisi, yazılım geliştirici ve teknoloji tutkunu
                </p>
            </motion.div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {/* Bio */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-card p-8"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 rounded-xl bg-indigo-500/10">
                            <User className="w-6 h-6 text-indigo-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Biyografi</h3>
                    </div>

                    <div className="space-y-4 text-slate-300 leading-relaxed">
                        <p>
                            Merhaba! Ben Barış Ceyhun, Karabük Üniversitesi Bilgisayar Mühendisliği bölümünde öğrenciyim.
                            Yazılım geliştirme, web teknolojileri ve problem çözme konularında tutkulu bir geliştiriciyim.
                        </p>
                        <p>
                            Full-stack web geliştirme alanında deneyim sahibiyim. Java, React, Next.js gibi modern
                            teknolojilerle projeler geliştiriyorum. Ayrıca embedded sistemler ve IoT konularında da
                            çalışmalar yapıyorum.
                        </p>
                        <p>
                            Sürekli öğrenmeye ve kendimi geliştirmeye önem veriyorum. Şu anda Go programlama dili
                            ve DevOps/Cloud Native teknolojilerini öğreniyor, bu alanlarda kendimi geliştiriyorum.
                        </p>
                    </div>
                </motion.div>

                {/* Education & Experience */}
                <div className="space-y-8">
                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-purple-500/10">
                                <GraduationCap className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Eğitim</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">
                                    Karabük Üniversitesi
                                </h4>
                                <p className="text-indigo-400 font-medium mb-2">
                                    Bilgisayar Mühendisliği
                                </p>
                                <div className="flex items-center gap-4 text-sm text-slate-400">
                                    <span>GPA: 3.17 / 4.00</span>
                                    <span>•</span>
                                    <span>Devam Ediyor</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Current Focus */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass-card p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-pink-500/10">
                                <TrendingUp className="w-6 h-6 text-pink-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Güncel Odak</h3>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2" />
                                <div>
                                    <p className="text-white font-medium">Go Programlama Dili</p>
                                    <p className="text-sm text-slate-400">
                                        Performanslı ve ölçeklenebilir backend sistemleri geliştirme
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-purple-400 mt-2" />
                                <div>
                                    <p className="text-white font-medium">DevOps & Cloud Native</p>
                                    <p className="text-sm text-slate-400">
                                        Docker, Kubernetes ve cloud deployment teknolojileri
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-pink-400 mt-2" />
                                <div>
                                    <p className="text-white font-medium">Mikroservis Mimarisi</p>
                                    <p className="text-sm text-slate-400">
                                        Ölçeklenebilir ve bakımı kolay sistemler tasarlama
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Experience Highlight */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="glass-card p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-indigo-500/10">
                                <Rocket className="w-6 h-6 text-indigo-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Deneyim</h3>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold text-white mb-1">
                                Partech Hyperloop Teknofest
                            </h4>
                            <p className="text-indigo-400 font-medium mb-2">
                                Yazılım Ekibi Üyesi
                            </p>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Karabük Üniversitesi Hyperloop takımında sıcaklık, voltaj ve akım ölçümü
                                sistemlerinin yazılımını geliştirdim. C dili ve Arduino IDE kullanarak
                                embedded sistemler üzerinde çalıştım.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
