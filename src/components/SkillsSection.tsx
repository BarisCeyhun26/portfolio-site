'use client';

import { motion } from 'framer-motion';
import { Code } from 'lucide-react';
import { skills, skillCategories } from '@/data/skills';
import SkillCard from './SkillCard';

export default function SkillsSection() {
    // Group skills by category
    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    return (
        <section id="skills" className="section-container min-h-screen bg-slate-900/50">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
                    <Code className="w-5 h-5 text-purple-400" />
                    <span className="text-sm font-medium text-slate-300">Yetkinliklerim</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="gradient-text">Teknik Yetkinlikler</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Deneyim sahibi olduğum teknolojiler ve araçlar
                </p>
            </motion.div>

            {/* Skills by Category */}
            <div className="space-y-12">
                {Object.entries(groupedSkills).map(([category, categorySkills], catIndex) => (
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">
                            {skillCategories[category as keyof typeof skillCategories]}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {categorySkills.map((skill, index) => (
                                <SkillCard key={skill.name} skill={skill} index={index} />
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
