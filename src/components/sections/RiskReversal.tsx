import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { RotateCcw, Zap, Target, CheckCircle } from 'lucide-react';

const guarantees = [
  {
    icon: RotateCcw,
    title: "Unlimited Revisions",
    description: "We'll refine until it's perfect. Minor adjustments always included."
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "24-48 hour delivery on most projects. Your content can't wait."
  },
  {
    icon: Target,
    title: "Strategy-Backed",
    description: "Every design is backed by CTR research and niche analysis."
  },
  {
    icon: CheckCircle,
    title: "Satisfaction Guarantee",
    description: "Not happy? We'll make it right or refund your investment."
  }
];

export function RiskReversal() {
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
            Zero Risk.{' '}
            <span className="gradient-text">Maximum Growth.</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            We stand behind our work with guarantees that put you first.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-center hover:border-purple-500/20 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
