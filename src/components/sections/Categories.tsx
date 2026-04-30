import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { categories } from '../../lib/data/categories';
import { ImageSlider } from '../ui/ImageSlider';

export function Categories() {
  const [activeCategory, setActiveCategory] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="relative py-24 lg:py-32 bg-[var(--bg-primary)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Thumbnails For{' '}
            <span className="gradient-text">Every Niche</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            We specialize across every major YouTube category. Find your niche below.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12 overflow-x-auto pb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(index)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                activeCategory === index
                  ? 'text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25'
                  : 'text-[var(--text-secondary)] bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-purple-500/30 hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Thumbnail Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {categories[activeCategory].thumbnails.map((thumb, index) => (
              <motion.div
                key={thumb.id}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-[var(--border-color)] hover:border-purple-500/30 transition-all duration-300">
                  <ImageSlider
                    beforeImage={thumb.before}
                    afterImage={thumb.after}
                    beforeAlt={`${categories[activeCategory].name} thumbnail ${thumb.id} before`}
                    afterAlt={`${categories[activeCategory].name} thumbnail ${thumb.id} after`}
                  />
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                    {thumb.ctrImprovement} CTR
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
