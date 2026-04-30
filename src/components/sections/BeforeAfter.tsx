import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageSlider } from '../ui/ImageSlider';
import { proofCases } from '../../lib/data/proofCases';

export function BeforeAfter() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const currentCase = proofCases[currentIndex];

  const nextCase = () => {
    setCurrentIndex((prev) => (prev + 1) % proofCases.length);
  };

  const prevCase = () => {
    setCurrentIndex((prev) => (prev - 1 + proofCases.length) % proofCases.length);
  };

  return (
    <section id="proof" className="relative py-24 lg:py-32 bg-[var(--bg-secondary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            See the{' '}
            <span className="gradient-text">Transformation</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            Real thumbnails. Real results. Drag the slider to see the difference.
          </p>
        </motion.div>

        {/* Dot Navigation */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {proofCases.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 w-8'
                  : 'bg-[var(--border-color)] hover:bg-[var(--text-muted)]'
              }`}
              aria-label={`Go to case ${index + 1}`}
            />
          ))}
        </div>

        {/* Category Badge */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-medium">
            <span>{currentCase.categoryIcon}</span>
            <span>{currentCase.category}</span>
          </span>
        </div>

        {/* Before/After Slider */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ImageSlider
              beforeImage={currentCase.beforeImage}
              afterImage={currentCase.afterImage}
              beforeAlt={`${currentCase.category} thumbnail before optimization`}
              afterAlt={`${currentCase.category} thumbnail after optimization`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Stats */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`stats-${currentIndex}`}
            className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="text-center p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <div className="text-sm text-[var(--text-muted)] mb-1">CTR Before</div>
              <div className="text-xl font-bold text-red-400">{currentCase.ctrBefore}</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <div className="text-sm text-[var(--text-muted)] mb-1">CTR After</div>
              <div className="text-xl font-bold text-green-400">{currentCase.ctrAfter}</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-[var(--bg-primary)] border border-purple-500/20">
              <div className="text-sm text-[var(--text-muted)] mb-1">Growth</div>
              <div className="text-xl font-bold gradient-text">{currentCase.growth}</div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explanation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`explain-${currentIndex}`}
            className="max-w-2xl mx-auto mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              "{currentCase.explanation}"
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {currentCase.annotations.map((tag, i) => (
                <span key={i} className="px-3 py-1 text-xs font-medium bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prevCase}
            className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-purple-500/30 hover:bg-[var(--bg-secondary)] transition-all"
            aria-label="Previous case"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm text-[var(--text-muted)]">
            {currentIndex + 1} / {proofCases.length}
          </span>
          <button
            onClick={nextCase}
            className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-purple-500/30 hover:bg-[var(--bg-secondary)] transition-all"
            aria-label="Next case"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
