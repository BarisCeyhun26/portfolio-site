'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';
import { Project } from '@/data/projects';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 hover:bg-white/10 transition-smooth group"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:gradient-text transition-smooth">
                        {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">{project.description}</p>
                </div>
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Code2 className="w-6 h-6" />
                </div>
            </div>

            {/* Long Description */}
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                {project.longDescription}
            </p>

            {/* Technologies */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Teknolojiler</h4>
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 text-xs font-medium bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Features */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Özellikler</h4>
                <ul className="space-y-2">
                    {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="text-sm text-slate-400 flex items-start">
                            <span className="text-indigo-400 mr-2">•</span>
                            {feature}
                        </li>
                    ))}
                    {project.features.length > 3 && (
                        <li className="text-sm text-slate-500 italic">
                            +{project.features.length - 3} daha fazla özellik
                        </li>
                    )}
                </ul>
            </div>

            {/* Links */}
            <div className="flex gap-3">
                {project.githubUrl && (
                    <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium text-slate-300 transition-smooth"
                    >
                        <Github className="w-4 h-4" />
                        GitHub
                    </motion.a>
                )}
                {project.liveUrl && (
                    <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 btn-gradient text-sm font-medium"
                    >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                    </motion.a>
                )}
            </div>
        </motion.div>
    );
}
