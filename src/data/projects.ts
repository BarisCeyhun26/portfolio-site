export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    features: string[];
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
    category: 'web' | 'mobile' | 'embedded' | 'other';
}

export const projects: Project[] = [
    {
        id: 'bookstore',
        title: 'Bookstore Uygulaması',
        description: 'Full-stack e-ticaret uygulaması. Kitap satışı için modern ve kullanıcı dostu bir platform.',
        longDescription: 'Java ve React kullanarak geliştirdiğim full-stack bir e-ticaret uygulaması. Mikroservis mimarisi ile ölçeklenebilir ve performanslı bir yapı kurdum.',
        technologies: ['Java', 'React', 'Next.js', 'Quarkus', 'Docker', 'PostgreSQL'],
        features: [
            'Kullanıcı kimlik doğrulama ve yetkilendirme',
            'Kitap arama ve filtreleme',
            'Sepet ve sipariş yönetimi',
            'Admin paneli',
            'Docker ile containerization',
            'PostgreSQL veritabanı entegrasyonu'
        ],
        githubUrl: 'https://github.com/BarisCeyhun26/bookstore-app',
        category: 'web',
    },
    {
        id: 'hyperloop-sensors',
        title: 'Partech Hyperloop - Sensör Sistemi',
        description: 'Teknofest Hyperloop yarışması için Arduino tabanlı sensör ölçüm sistemi.',
        longDescription: 'Karabük Üniversitesi Partech Hyperloop takımında yazılım ekibinde görev aldım. Sıcaklık, voltaj ve akım ölçümü için C diliyle Arduino kodları yazdım.',
        technologies: ['C', 'Arduino IDE', 'Embedded Systems'],
        features: [
            'Sıcaklık sensörü entegrasyonu',
            'Voltaj ve akım ölçümü',
            'Real-time veri toplama',
            'Sensör kalibrasyonu',
            'Veri görselleştirme'
        ],
        category: 'embedded',
    },
    {
        id: 'learning-go',
        title: 'Go & DevOps Öğrenim Projesi',
        description: 'Go programlama dili ve Cloud Native teknolojileri öğrenim süreci.',
        longDescription: 'Güncel olarak Go programlama dilini öğreniyor ve DevOps, Cloud Native alanlarını araştırıyorum. Mikroservisler, containerization ve cloud deployment konularında kendimi geliştiriyorum.',
        technologies: ['Go', 'Docker', 'Kubernetes', 'Cloud Native', 'DevOps'],
        features: [
            'Go ile mikroservis geliştirme',
            'Docker containerization',
            'Kubernetes orchestration',
            'CI/CD pipeline kurulumu',
            'Cloud deployment'
        ],
        category: 'other',
    },
];
