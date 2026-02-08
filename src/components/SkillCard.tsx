'use client';

import { motion } from 'framer-motion';
import { Skill } from '@/data/skills';

interface SkillCardProps {
    skill: Skill;
    index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-card p-4 hover:bg-white/10 transition-smooth"
        >
            <div className="flex items-center justify-between mb-3">
                <h4 className="text-base font-semibold text-white">{skill.name}</h4>
                <span className="text-sm font-medium text-indigo-400">{skill.level}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 + 0.2, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{
                        background: 'linear-gradient(90deg, rgb(99 102 241), rgb(139 92 246))',
                    }}
                />
            </div>
        </motion.div>
    );
}
