import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />

      {/* Placeholder sections */}
      <section id="blog" className="section-container min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-5xl font-bold gradient-text mb-4">Blog</h2>
          <p className="text-slate-400 text-xl">Yakında...</p>
        </div>
      </section>

      <AboutSection />

      <section id="contact" className="section-container min-h-screen flex items-center justify-center bg-slate-900/50">
        <div className="text-center">
          <h2 className="text-5xl font-bold gradient-text mb-4">İletişim</h2>
          <p className="text-slate-400 text-xl">Yakında...</p>
        </div>
      </section>
    </div>
  );
}
