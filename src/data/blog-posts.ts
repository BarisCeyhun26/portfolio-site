export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    tags: string[];
    readingTime: number; // in minutes
    publishDate: string;
    author: string;
    featured: boolean;
}

export const blogPosts: BlogPost[] = [
    {
        id: 'go-journey',
        title: "Java'dan Go'ya Geçiş Serüvenim",
        excerpt: "Yıllardır Java ile geliştirme yaptıktan sonra Go diline geçiş yapmaya karar verdim. Bu yazıda, bu geçişin nedenlerini, karşılaştığım zorlukları ve öğrendiklerimi paylaşıyorum.",
        content: `# Java'dan Go'ya Geçiş Serüvenim

## Neden Go?

Yıllardır Java ile backend geliştirme yaptıktan sonra, Go dilini öğrenmeye karar verdim. Bu kararın arkasında birkaç önemli neden vardı:

### 1. Performans ve Verimlilik
Go, compile-time optimizasyonları ve garbage collector'ı sayesinde yüksek performans sunuyor. Java'ya göre daha az memory kullanımı ve daha hızlı startup time'ları beni etkiledi.

### 2. Basitlik
Go'nun syntax'ı inanılmaz basit. Java'daki verbose kod yapısından sonra, Go'nun minimalist yaklaşımı çok rahatlatıcı geldi.

### 3. Concurrency
Goroutines ve channels ile concurrent programming Go'da çok daha kolay. Java'daki thread yönetimi ile karşılaştırıldığında, Go'nun yaklaşımı çok daha sezgisel.

## Karşılaştığım Zorluklar

### Error Handling
Go'da exception handling yok. Her fonksiyon error döndürüyor ve bunu kontrol etmek gerekiyor. İlk başta garip gelse de, zamanla bu yaklaşımın daha explicit ve güvenli olduğunu fark ettim.

### Generics Eksikliği (Go 1.18 öncesi)
Java'dan gelen biri olarak generics eksikliği zordu. Ama Go 1.18 ile generics eklendi ve bu sorun çözüldü.

### Dependency Management
Go modules sistemi başta kafa karıştırıcı olsa da, Maven/Gradle'a göre çok daha basit ve hızlı.

## Öğrendiklerim

1. **Basitlik güçtür**: Go'nun minimalist yaklaşımı, kod okunabilirliğini artırıyor
2. **Composition over inheritance**: Interface'ler ve composition, inheritance'tan daha esnek
3. **Explicit is better than implicit**: Error handling ve dependency injection açık ve net

## Sonuç

Go'ya geçiş kararımdan çok memnunum. Her iki dilin de güçlü ve zayıf yönleri var, ama Go'nun basitliği ve performansı beni etkiledi. Yeni projelerimde Go kullanmaya devam edeceğim.`,
        category: 'Yazılım Geliştirme',
        tags: ['Go', 'Java', 'Backend', 'Öğrenme'],
        readingTime: 8,
        publishDate: '2026-01-15',
        author: 'Barış Ceyhun',
        featured: true,
    },
    {
        id: 'hyperloop-embedded',
        title: 'Hyperloop Projesinde Embedded Sistemler',
        excerpt: "Karabük Üniversitesi Partech Hyperloop takımında sensör sistemlerinin yazılımını geliştirirken edindiğim deneyimler. Arduino, C dili ve gerçek zamanlı veri toplama üzerine...",
        content: `# Hyperloop Projesinde Embedded Sistemler

## Proje Hakkında

Karabük Üniversitesi Partech Hyperloop takımında, Teknofest yarışması için Hyperloop pod'unun sensör sistemlerini geliştirdim. Bu proje, embedded systems dünyasına ilk ciddi adımımdı.

## Teknik Detaylar

### Kullanılan Teknolojiler
- **Platform**: Arduino
- **Dil**: C
- **Sensörler**: Hız sensörleri, sıcaklık sensörleri, basınç sensörleri
- **İletişim**: I2C, SPI, UART

### Sistem Mimarisi

Sensör sistemi üç ana bileşenden oluşuyordu:

1. **Veri Toplama Modülü**: Sensörlerden gerçek zamanlı veri toplama
2. **İşleme Modülü**: Ham verilerin filtrelenmesi ve işlenmesi
3. **İletişim Modülü**: İşlenmiş verilerin ana sisteme iletilmesi

## Karşılaştığım Zorluklar

### 1. Gerçek Zamanlı Veri İşleme
Sensörlerden gelen verileri milisaniye hassasiyetinde işlemek gerekiyordu. Interrupt-driven programming ve timer kullanımını öğrendim.

### 2. Memory Yönetimi
Arduino'nun sınırlı RAM'i (2KB) nedeniyle, her byte'ı optimize etmek zorundaydık. Stack overflow ve memory leak'leri önlemek kritikti.

### 3. Noise Filtreleme
Sensör verilerindeki gürültüyü filtrelemek için moving average ve Kalman filter algoritmalarını implement ettim.

## Öğrendiklerim

- **Low-level programming**: Donanıma yakın çalışmanın önemi
- **Debugging techniques**: Logic analyzer ve oscilloscope kullanımı
- **Team collaboration**: Hardware ve software ekipleri arasında koordinasyon
- **Real-time constraints**: Gerçek zamanlı sistemlerin zorluğu

## Sonuç

Bu proje, embedded systems ve IoT dünyasına giriş yapmam için harika bir fırsat oldu. Teknofest'te yarışmak ve takım çalışması deneyimi paha biçilmezdi.`,
        category: 'Embedded Systems',
        tags: ['Arduino', 'C', 'Hyperloop', 'Teknofest', 'IoT'],
        readingTime: 10,
        publishDate: '2026-01-08',
        author: 'Barış Ceyhun',
        featured: true,
    },
    {
        id: 'bookstore-fullstack',
        title: 'Full-Stack Developer Olarak İlk Projem: Bookstore',
        excerpt: "Java, React, Next.js ve Quarkus kullanarak geliştirdiğim e-ticaret uygulaması. Mikroservis mimarisi, Docker containerization ve PostgreSQL entegrasyonu deneyimlerim.",
        content: `# Full-Stack Developer Olarak İlk Projem: Bookstore

## Proje Özeti

Bookstore, kitap satışı yapan bir e-ticaret platformu. Bu proje, full-stack development becerilerimi geliştirmek için başlattığım ilk ciddi projeydi.

## Teknoloji Stack'i

### Backend
- **Framework**: Quarkus (Java)
- **Database**: PostgreSQL
- **Containerization**: Docker
- **API**: RESTful API

### Frontend
- **Framework**: Next.js 14
- **UI Library**: React
- **Styling**: Tailwind CSS
- **State Management**: React Context API

## Mimari Kararlar

### 1. Quarkus Seçimi
Spring Boot yerine Quarkus'u seçmemin nedenleri:
- Daha hızlı startup time
- Daha az memory kullanımı
- Native compilation desteği
- Modern ve developer-friendly

### 2. Next.js ile SSR
SEO ve performans için Server-Side Rendering kullandım. Özellikle ürün sayfalarında SSR, Google indexing için kritikti.

### 3. Docker Compose
Development ortamında PostgreSQL, backend ve frontend'i Docker Compose ile yönettim. Bu, team collaboration'ı kolaylaştırdı.

## Özellikler

- **Kullanıcı Yönetimi**: Kayıt, giriş, profil yönetimi
- **Ürün Kataloğu**: Kitap listeleme, arama, filtreleme
- **Sepet Sistemi**: Ürün ekleme, çıkarma, güncelleme
- **Sipariş Yönetimi**: Sipariş oluşturma ve takip

## Karşılaştığım Zorluklar

### 1. CORS Issues
Frontend ve backend farklı portlarda çalıştığı için CORS sorunları yaşadım. Quarkus'ta CORS configuration öğrendim.

### 2. State Management
React Context API ile global state yönetimi başta karmaşık geldi. Ama Redux'a göre daha basit ve yeterli olduğunu gördüm.

### 3. Database Design
Normalization ve relationship'leri doğru kurmak önemliydi. PostgreSQL'in foreign key ve constraint'lerini etkili kullandım.

## Öğrendiklerim

- **Full-stack development**: Frontend ve backend arasındaki koordinasyon
- **API design**: RESTful API best practices
- **Docker**: Containerization ve orchestration
- **Database design**: Relational database modeling

## Sonuç

Bu proje, teorik bilgilerimi pratiğe dökmem için harika bir deneyim oldu. Gerçek dünya problemleriyle karşılaşmak ve çözmek, en iyi öğrenme yöntemiydi.`,
        category: 'Web Development',
        tags: ['Java', 'React', 'Next.js', 'Quarkus', 'Docker', 'PostgreSQL'],
        readingTime: 12,
        publishDate: '2025-12-20',
        author: 'Barış Ceyhun',
        featured: true,
    },
    {
        id: 'devops-cloud-native',
        title: 'DevOps ve Cloud Native Öğrenme Yolculuğum',
        excerpt: "Modern yazılım geliştirmede DevOps ve Cloud Native teknolojilerinin önemi. Docker, Kubernetes ve CI/CD pipeline'ları öğrenirken edindiğim bilgiler ve deneyimler.",
        content: `# DevOps ve Cloud Native Öğrenme Yolculuğum

## Neden DevOps?

Yazılım geliştirirken, sadece kod yazmak yeterli değil. Uygulamanın deploy edilmesi, scale edilmesi ve monitor edilmesi de çok önemli. Bu yüzden DevOps öğrenmeye karar verdim.

## Öğrenme Yolum

### 1. Docker
İlk adım containerization'ı öğrenmekti. Docker ile:
- Image oluşturma
- Container yönetimi
- Docker Compose ile multi-container apps
- Volume ve network yönetimi

### 2. Kubernetes
Docker'dan sonra orchestration için Kubernetes:
- Pod, Service, Deployment kavramları
- ConfigMap ve Secret yönetimi
- Ingress ve Load Balancing
- Helm charts

### 3. CI/CD
Automation için CI/CD pipeline'ları:
- GitHub Actions
- Automated testing
- Automated deployment
- Rolling updates

## Pratik Projeler

### 1. Bookstore Deployment
Bookstore projesini Kubernetes'e deploy ettim:
- PostgreSQL StatefulSet
- Backend Deployment
- Frontend Deployment
- Ingress configuration

### 2. Monitoring Setup
Prometheus ve Grafana ile monitoring:
- Metrics collection
- Dashboard oluşturma
- Alert configuration

## Karşılaştığım Zorluklar

### 1. Kubernetes Complexity
Kubernetes'in öğrenme eğrisi dik. Ama documentation ve hands-on practice ile aştım.

### 2. Networking
Container networking ve service discovery başta kafa karıştırıcıydı. Ama zamanla mantığını kavradım.

### 3. Security
Secret management ve RBAC gibi security konuları önemliydi. Best practices öğrendim.

## Öğrendiklerim

- **Infrastructure as Code**: Declarative configuration
- **Automation**: Manual işleri otomatikleştirme
- **Scalability**: Horizontal scaling
- **Observability**: Monitoring ve logging

## Sonuç

DevOps ve Cloud Native teknolojileri, modern yazılım geliştirmenin vazgeçilmezi. Bu yolculuk devam ediyor ve her gün yeni şeyler öğreniyorum.`,
        category: 'DevOps',
        tags: ['DevOps', 'Docker', 'Kubernetes', 'Cloud Native', 'CI/CD'],
        readingTime: 9,
        publishDate: '2026-02-01',
        author: 'Barış Ceyhun',
        featured: true,
    },
    {
        id: 'problem-solving',
        title: 'Yazılım Mühendisliğinde Problem Çözme Yaklaşımım',
        excerpt: "Karmaşık problemleri nasıl analiz ediyorum, çözüm stratejilerimi nasıl belirliyorum ve en iyi uygulamaları nasıl seçiyorum? Deneyimlerimden örneklerle...",
        content: `# Yazılım Mühendisliğinde Problem Çözme Yaklaşımım

## Problem Çözme Süreci

Yazılım geliştirirken karşılaştığım problemleri çözmek için sistematik bir yaklaşım geliştirdim.

## 1. Problemi Anlama

İlk adım, problemi tam olarak anlamak:
- **Ne isteniyor?**: Gereksinimleri net bir şekilde tanımla
- **Neden gerekli?**: Problemin arkasındaki ihtiyacı anla
- **Kısıtlar neler?**: Zaman, kaynak, teknoloji kısıtları

## 2. Araştırma

Problemi anladıktan sonra araştırma:
- **Benzer problemler**: Daha önce çözülmüş mü?
- **Best practices**: Sektör standartları neler?
- **Alternatif çözümler**: Farklı yaklaşımlar neler?

## 3. Çözüm Tasarımı

Araştırma sonrası çözüm tasarla:
- **Mimari kararlar**: Hangi pattern'ler kullanılacak?
- **Teknoloji seçimi**: Hangi tool'lar ve framework'ler?
- **Trade-off'lar**: Performans vs. maintainability

## 4. Implementation

Tasarımı koda dök:
- **Incremental development**: Küçük adımlarla ilerle
- **Testing**: Her adımda test et
- **Refactoring**: Kodu sürekli iyileştir

## 5. Review ve İyileştirme

Son adım, review ve iyileştirme:
- **Code review**: Başkalarından feedback al
- **Performance testing**: Performansı ölç
- **Documentation**: Çözümü dokümante et

## Örnek: Bookstore Projesinde Performans Problemi

### Problem
Ürün listeleme sayfası yavaş yükleniyor (3-4 saniye).

### Analiz
- Database query'leri yavaş
- N+1 query problemi
- Frontend'de gereksiz re-render'lar

### Çözüm
1. **Backend**: Eager loading ile N+1 problemi çözüldü
2. **Database**: Index'ler eklendi
3. **Frontend**: React.memo ile gereksiz render'lar önlendi
4. **Caching**: Redis ile frequently accessed data cache'lendi

### Sonuç
Sayfa yükleme süresi 3-4 saniyeden 500ms'ye düştü.

## Öğrendiklerim

- **Measure first**: Optimize etmeden önce ölç
- **Root cause**: Semptom değil, kök nedeni çöz
- **Keep it simple**: Basit çözümler genelde en iyisi
- **Document**: Gelecekteki sen için dokümante et

## Sonuç

Problem çözme, yazılım mühendisliğinin özü. Sistematik bir yaklaşım ve sürekli öğrenme ile her problem çözülebilir.`,
        category: 'Yazılım Geliştirme',
        tags: ['Problem Solving', 'Best Practices', 'Algoritma'],
        readingTime: 7,
        publishDate: '2025-12-10',
        author: 'Barış Ceyhun',
        featured: false,
    },
];

export const blogCategories = [
    'Yazılım Geliştirme',
    'Web Development',
    'Embedded Systems',
    'DevOps',
    'Öğrenme',
];
