import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';
import DeveloperShowcase from './components/sections/DeveloperShowcase';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import CursorGlow from './components/ui/CursorGlow';
import { SmoothScrollProvider } from './context/SmoothScrollProvider';

/**
 * Root portfolio application shell.
 */
export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#09090b] text-zinc-100">
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <DeveloperShowcase />
          <About />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
