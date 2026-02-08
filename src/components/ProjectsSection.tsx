'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
    return (
        <section id="projects" className="section-container min-h-screen">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6">
                    <Briefcase className="w-5 h-5 text-indigo-400" />
                    <span className="text-sm font-medium text-slate-300">Projelerim</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                    <span className="gradient-text">Projeler</span>
                </h2>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Geliştirdiğim projeler ve üzerinde çalıştığım teknolojiler
                </p>
            </motion.div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}
