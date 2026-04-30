import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Palette, Brain, Zap, BarChart3, Sparkles, Layers } from 'lucide-react';
import { Counter } from '../ui/Counter';

const expertisePoints = [
  { icon: Palette, label: "Visual Hierarchy Mastery" },
  { icon: Brain, label: "Emotion Psychology" },
  { icon: Zap, label: "Color Contrast Dominance" },
  { icon: BarChart3, label: "Algorithm Patterns" },
  { icon: Sparkles, label: "Curiosity Gap Design" },
  { icon: Layers, label: "Composition Science" }
];

export function Authority() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="authority" className="relative py-24 lg:py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Engineered for{' '}
            <span className="gradient-text">Click Psychology.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            Every design decision is backed by data, psychology, and proven results.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { target: 500, suffix: '+', label: 'Thumbnails Designed', sublabel: 'and counting' },
            { target: 10, suffix: 'M+', label: 'Combined Views', sublabel: 'generated for clients' },
            { target: 97, suffix: '%', label: 'Client Satisfaction', sublabel: 'rate' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="relative p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center group hover:border-purple-500/30 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                transform: 'perspective(1000px)',
              }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Counter target={stat.target} suffix={stat.suffix} />
              <div className="mt-2 font-heading font-semibold text-lg">{stat.label}</div>
              <div className="text-sm text-[var(--text-muted)]">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {expertisePoints.map((point, index) => (
            <motion.div
              key={index}
              className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-center group hover:border-purple-500/20 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
            >
              <point.icon className="w-6 h-6 mx-auto mb-2 text-purple-400 group-hover:text-purple-300 transition-colors" />
              <span className="text-xs font-medium text-[var(--text-secondary)]">{point.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
