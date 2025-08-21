import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Hero Section component.
 */
function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden bg-hero-gradient">
      {/* Background Overlay for better text readability */}
      <div className="absolute inset-0 bg-dark opacity-40"></div>

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
            variants={itemVariants}
          >
            <span className="block text-secondary">Toko Klonting Ajat</span>
            Kebutuhan Harian Anda, Ada di Sini!
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Temukan berbagai produk berkualitas, dari sembako hingga peralatan rumah tangga, dengan harga terbaik dan pengiriman cepat.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link to="/services">
              <Button variant="secondary" size="lg" className="mr-4">
                Lihat Produk
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;