import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Paintbrush, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Send,
    number: "01",
    title: "Send Video Topic",
    description: "Share your video topic, title, and any references. We'll analyze your niche and competitors."
  },
  {
    icon: Paintbrush,
    number: "02",
    title: "We Design",
    description: "Our team creates a high-CTR thumbnail using psychology-driven design principles."
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "You Get Clicks",
    description: "Receive your optimized thumbnail and watch your CTR and views increase."
  }
];

export function Process() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="process" className="relative py-24 lg:py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How It{' '}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            Three simple steps to transform your thumbnails and grow your channel.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2">
            <div className="w-full h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 opacity-20" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="relative inline-flex">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/25 mb-6">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--bg-primary)] border-2 border-purple-500 flex items-center justify-center text-xs font-bold text-purple-500">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
