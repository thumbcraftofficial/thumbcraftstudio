import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const reasons = [
  {
    icon: "👁️",
    title: "Face Detection",
    description: "Human eyes detect faces first within 100ms. We leverage facial expressions to capture instant attention."
  },
  {
    icon: "🎨",
    title: "Contrast Dominance",
    description: "High contrast captures peripheral vision instantly, making your thumbnail stand out in crowded feeds."
  },
  {
    icon: "🧠",
    title: "Curiosity Gap",
    description: "Unanswered questions activate dopamine. We create visual hooks that demand to be clicked."
  },
  {
    icon: "😮",
    title: "Emotion Amplification",
    description: "Expressive faces increase attention by 38%. We amplify emotional triggers for maximum impact."
  },
  {
    icon: "⚡",
    title: "Simplicity Principle",
    description: "Reduced cognitive load equals faster click decisions. Clean design wins every time."
  },
  {
    icon: "🔬",
    title: "Algorithm Alignment",
    description: "Designed for how YouTube ranks impressions. Better CTR means more recommendations."
  }
];

export function WhyItWorks() {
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
            Why Our Designs{' '}
            <span className="gradient-text">Trigger Clicks</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            Every thumbnail is engineered using proven psychological principles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-purple-500/20 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-purple-400 transition-colors">
                {reason.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
