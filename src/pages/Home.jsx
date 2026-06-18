import Navbar from '../components/portfolio/Navbar';
import SideNav from '../components/portfolio/SideNav';
import HeroSection from '../components/portfolio/HeroSection';
import AboutSection from '../components/portfolio/AboutSection';
import ProjectsSection from '../components/portfolio/ProjectsSection';
import ProcessSection from '../components/portfolio/ProcessSection';
import VisionSection from '../components/portfolio/VisionSection';
import ContactSection from '../components/portfolio/ContactSection';

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <SideNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ProcessSection />
        <VisionSection />
        <ContactSection />
      </main>
    </div>
  );
}