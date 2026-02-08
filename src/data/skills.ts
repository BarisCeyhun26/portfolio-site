export interface Skill {
    name: string;
    level: number; // 0-100
    category: 'frontend' | 'backend' | 'database' | 'devops' | 'embedded' | 'other';
    icon?: string;
}

export const skills: Skill[] = [
    // Frontend
    { name: 'React', level: 85, category: 'frontend' },
    { name: 'Next.js', level: 80, category: 'frontend' },
    { name: 'JavaScript', level: 85, category: 'frontend' },
    { name: 'TypeScript', level: 75, category: 'frontend' },
    { name: 'HTML/CSS', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend' },

    // Backend
    { name: 'Java', level: 80, category: 'backend' },
    { name: 'Quarkus', level: 70, category: 'backend' },
    { name: 'Go', level: 60, category: 'backend' },
    { name: 'Node.js', level: 70, category: 'backend' },

    // Database
    { name: 'PostgreSQL', level: 75, category: 'database' },
    { name: 'SQL', level: 80, category: 'database' },

    // DevOps & Cloud
    { name: 'Docker', level: 75, category: 'devops' },
    { name: 'Kubernetes', level: 50, category: 'devops' },
    { name: 'Git', level: 85, category: 'devops' },
    { name: 'CI/CD', level: 60, category: 'devops' },

    // Embedded
    { name: 'C', level: 70, category: 'embedded' },
    { name: 'Arduino', level: 75, category: 'embedded' },

    // Other
    { name: 'Problem Solving', level: 85, category: 'other' },
    { name: 'Agile/Scrum', level: 70, category: 'other' },
];

export const skillCategories = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    database: 'Database',
    devops: 'DevOps & Cloud',
    embedded: 'Embedded Systems',
    other: 'Diğer',
};
