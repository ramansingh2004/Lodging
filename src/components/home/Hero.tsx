'use client';

import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-navy via-navy to-navy/95 text-cream py-16 sm:py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sage rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif text-cream mb-6 leading-tight"
          >
            Discover Extraordinary Stays
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-cream/80 mb-8 leading-relaxed max-w-2xl mx-auto"
          >
            From luxury resorts overlooking pristine coasts to cozy boutiques in historic
            quarters. Find your perfect destination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-sage text-cream rounded-xl font-semibold hover:bg-sage/90 transition-colors shadow-lg">
              Explore Hotels
            </button>
            <button className="px-8 py-4 border-2 border-cream text-cream rounded-xl font-semibold hover:bg-cream hover:text-navy transition-colors">
              Learn More
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}