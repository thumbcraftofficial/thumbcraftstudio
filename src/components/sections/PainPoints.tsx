import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingDown, Target, Eye, AlertTriangle } from 'lucide-react';
import { scrollToSection } from '../../lib/utils';

const painPoints = [
  {
    icon: TrendingDown,
    title: "Buried Content",
    description: "YouTube's algorithm rewards high CTR — low CTR means your videos get buried, no matter how good the content.",
    highlight: "low CTR = buried"
  },
  {
    icon: Target,
    title: "Massive Impact",
    description: "A 1-2% CTR difference can literally double your views. Small optimization, massive results.",
    highlight: "double your views"
  },
  {
    icon: Eye,
    title: "Packaging Matters",
    description: "Most creators obsess over editing but ignore packaging. The thumbnail decides the click — not your content quality.",
    highlight: "thumbnail decides"
  },
  {
    icon: AlertTriangle,
    title: "You're Losing Views",
    description: "Every day with unoptimized thumbnails is a day you're losing potential subscribers, views, and revenue.",
    highlight: "losing views"
  }
];

export function PainPoints() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="relative py-24 lg:py-32 bg-[var(--bg-secondary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Great Videos Fail Because{' '}
            <span className="text-red-400">Nobody Clicks.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            The harsh reality of YouTube's algorithm and why your content deserves better.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-red-500/20 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors">
                <point.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{point.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => scrollToSection('proof')}
            className="group text-purple-400 hover:text-purple-300 font-medium flex items-center gap-2 mx-auto transition-colors"
          >
            See How We Fix This
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ↓
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
