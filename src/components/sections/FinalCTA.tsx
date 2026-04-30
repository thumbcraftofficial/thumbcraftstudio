import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Zap } from 'lucide-react';
import { scrollToSection } from '../../lib/utils';

export function FinalCTA() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-[#1a1a2e] to-blue-900" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Stop Losing{' '}
          <span className="gradient-text">Clicks.</span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-purple-200/80 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Let's engineer your next viral thumbnail. Every day without optimization is views left on the table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-purple-900 font-bold rounded-2xl hover:bg-purple-50 transition-all duration-300 shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/30 hover:-translate-y-0.5 text-lg"
          >
            Improve My CTR Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          className="mt-8 flex items-center justify-center gap-2 text-purple-300/60"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <Zap className="w-4 h-4" />
          <span className="text-sm">Limited monthly client slots available</span>
        </motion.div>
      </div>
    </section>
  );
}
