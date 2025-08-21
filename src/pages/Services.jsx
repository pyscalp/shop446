import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { servicesData } from '../utils/constants';
import { Check } from 'lucide-react';

function Services() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const pricingTiers = [
    {
      name: 'Basic',
      price: 'Gratis',
      features: [
        'Akses katalog produk',
        'Pesan antar standar',
        'Dukungan email',
      ],
      buttonText: 'Mulai Belanja',
      buttonLink: '/services',
    },
    {
      name: 'Premium',
      price: 'Rp 50.000/bulan',
      features: [
        'Semua fitur Basic',
        'Prioritas pengiriman',
        'Diskon eksklusif 5%',
        'Dukungan chat 24/7',
      ],
      buttonText: 'Daftar Premium',
      buttonLink: '/contact',
      highlight: true,
    },
    {
      name: 'Bisnis',
      price: 'Hubungi Kami',
      features: [
        'Untuk kebutuhan grosir',
        'Harga khusus reseller',
        'Manajer akun pribadi',
        'Pengiriman massal',
      ],
      buttonText: 'Konsultasi Bisnis',
      buttonLink: '/contact',
    },
  ];

  return (
    <div className="pt-20 bg-light min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Layanan Kami
        </motion.h1>

        {/* Service Cards Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-center text-dark mb-12">Apa yang Kami Tawarkan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service, index) => (
              <motion.div key={index} variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.1 }}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-center text-dark mb-12">Pilihan Paket Belanja</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                className={`bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center ${tier.highlight ? 'border-4 border-primary scale-105' : ''}`}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-primary">{tier.name}</h3>
                <p className="text-5xl font-extrabold text-dark mb-6">
                  {tier.price}
                </p>
                <ul className="space-y-3 mb-8 text-gray-700 text-lg">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center justify-center">
                      <Check size={20} className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={tier.buttonLink} className="mt-auto">
                  <Button variant={tier.highlight ? 'primary' : 'outline'} size="lg">
                    {tier.buttonText}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Additional Features Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-center text-dark mb-12">Fitur Unggulan</h2>
          <div className="bg-white rounded-lg shadow-md p-8">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg text-gray-700">
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <span>**Katalog Produk Dinamis:** Selalu update dengan produk terbaru dan promo menarik.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <span>**Sistem Keamanan Terjamin:** Data dan transaksi Anda aman bersama kami.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <span>**Dukungan Pelanggan 24/7:** Tim kami siap membantu kapan saja Anda butuhkan.</span>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <span>**Integrasi Pembayaran:** Berbagai metode pembayaran populer tersedia.</span>
              </li>
            </ul>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default Services;