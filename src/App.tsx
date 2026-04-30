import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Hero } from './components/sections/Hero';
import { PainPoints } from './components/sections/PainPoints';
import { Authority } from './components/sections/Authority';
import { BeforeAfter } from './components/sections/BeforeAfter';
import { Categories } from './components/sections/Categories';
import { WhyItWorks } from './components/sections/WhyItWorks';
import { Testimonials } from './components/sections/Testimonials';
import { RiskReversal } from './components/sections/RiskReversal';
import { Process } from './components/sections/Process';
import { FinalCTA } from './components/sections/FinalCTA';
import { ContactForm } from './components/forms/ContactForm';
import { useTheme } from './hooks/useTheme';
import { useScrollProgress } from './hooks/useScrollProgress';
import { scrollToSection } from './lib/utils';
import { ArrowUp, MessageSquare } from 'lucide-react';

export default function App() {
  useTheme();
  const { showBackToTop } = useScrollProgress();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgress />
      <Navbar />
      
      <main>
        <Hero />
        <PainPoints />
        <Authority />
        <BeforeAfter />
        <Categories />
        <WhyItWorks />
        <Testimonials />
        <RiskReversal />
        <Process />
        <FinalCTA />
        <ContactForm />
      </main>

      <Footer />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Mobile CTA */}
      <button
        onClick={() => scrollToSection('contact')}
        className="fixed bottom-6 left-6 z-50 px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex items-center gap-2 md:hidden"
      >
        <MessageSquare className="w-4 h-4" />
        Get Started
      </button>
    </div>
  );
}
