import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { scrollToSection } from '../../lib/utils';
import { useCounter } from '../../hooks/useCounter';

export function Hero() {
  const { count: ctrFrom, ref: ctrFromRef } = useCounter(42, 1500);
  const { count: ctrTo, ref: ctrToRef } = useCounter(97, 2000);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[var(--bg-primary)]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-orb" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-orb-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl animate-orb" />

      {/* Floating Thumbnails */}
      <motion.div
        className="absolute top-24 left-[5%] w-48 md:w-64 aspect-video rounded-2xl overflow-hidden glass glow-purple animate-float hidden md:block"
        initial={{ opacity: 0, x: -50, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -8 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/assets/hero/floating-thumbnail-1.jpg" alt="Thumbnail example" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-[5%] w-48 md:w-64 aspect-video rounded-2xl overflow-hidden glass glow-blue animate-float-delayed hidden md:block"
        initial={{ opacity: 0, x: 50, rotate: 6 }}
        animate={{ opacity: 1, x: 0, rotate: 6 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/assets/hero/floating-thumbnail-2.jpg" alt="Thumbnail example" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        className="absolute bottom-48 left-[15%] w-40 md:w-52 aspect-video rounded-2xl overflow-hidden glass animate-float-slow hidden lg:block"
        initial={{ opacity: 0, y: 30, rotate: 4 }}
        animate={{ opacity: 0.7, y: 0, rotate: 4 }}
        transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/assets/hero/floating-thumbnail-3.jpg" alt="Thumbnail example" className="w-full h-full object-cover" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-purple-300">Now accepting new clients</span>
          </div>
        </motion.div>

        <motion.h1
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Your Thumbnails Are{' '}
          <span className="relative">
            <span className="gradient-text">Costing You Views.</span>
            <motion.div
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          If your CTR isn't optimized, YouTube stops recommending your videos. We design thumbnails engineered to increase clicks, trigger emotion, and drive algorithm growth.
        </motion.p>

        {/* CTR Counter */}
        <motion.div
          ref={ctrFromRef}
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-red-400">{(ctrFrom / 10).toFixed(1)}%</div>
            <div className="text-xs text-[var(--text-muted)]">Avg CTR</div>
          </div>
          <div ref={ctrToRef} className="flex items-center">
            <div className="w-16 h-0.5 bg-gradient-to-r from-red-400 to-green-400" />
            <svg className="w-6 h-6 text-green-400 -ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-green-400">{(ctrTo / 10).toFixed(1)}%</div>
            <div className="text-xs text-[var(--text-muted)]">Optimized</div>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-2xl btn-glow hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
          >
            Fix My CTR
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('proof')}
            className="group px-8 py-4 border border-[var(--border-color)] text-[var(--text-primary)] font-semibold rounded-2xl hover:bg-[var(--bg-secondary)] hover:border-purple-500/30 transition-all duration-300 flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            View Proof
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="animate-bounce-subtle">
          <ArrowDown className="w-5 h-5 text-[var(--text-muted)]" />
        </div>
      </motion.div>
    </section>
  );
}
