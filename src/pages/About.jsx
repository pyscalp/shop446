import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react';
import { teamMembers } from '../utils/constants';

function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="pt-20 bg-light min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <motion.section
          className="bg-white rounded-lg shadow-md p-8 mb-12"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Kisah Toko Klonting Ajat</h2>
          <div className="text-gray-700 leading-relaxed text-lg">
            <p className="mb-4">
              Toko Klonting Ajat didirikan pada tahun 20XX dengan visi untuk menjadi solusi belanja harian yang mudah, cepat, dan terpercaya bagi masyarakat. Berawal dari sebuah toko kelontong kecil di sudut kota, kami melihat potensi besar dalam dunia digital untuk menjangkau lebih banyak pelanggan dan menyediakan kenyamanan berbelanja dari mana saja.
            </p>
            <p className="mb-4">
              Dengan semangat melayani dan komitmen terhadap kualitas, kami bertransformasi menjadi platform e-commerce yang menyediakan ribuan produk kebutuhan rumah tangga, makanan, minuman, hingga produk kebersihan. Kami percaya bahwa setiap rumah tangga berhak mendapatkan akses mudah ke produk-produk berkualitas tanpa harus repot.
            </p>
            <p>
              Hingga saat ini, Toko Klonting Ajat terus berinovasi, memperluas jangkauan produk, dan meningkatkan layanan demi kepuasan pelanggan. Kami bangga menjadi bagian dari rutinitas harian Anda.
            </p>
          </div>
        </motion.section>

        {/* Mission & Values */}
        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="bg-white rounded-lg shadow-md p-8" variants={itemVariants}>
            <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Misi Kami</h2>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start">
                <Building size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>Menyediakan platform belanja online yang efisien dan user-friendly untuk kebutuhan harian.</span>
              </li>
              <li className="flex items-start">
                <Globe size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>Menjamin ketersediaan produk yang lengkap, segar, dan berkualitas tinggi.</span>
              </li>
              <li className="flex items-start">
                <Users size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>Memberikan pelayanan pelanggan yang responsif dan memuaskan.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div className="bg-white rounded-lg shadow-md p-8" variants={itemVariants}>
            <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Nilai-nilai Kami</h2>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start">
                <Heart size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>**Integritas:** Jujur dan transparan dalam setiap transaksi.</span>
              </li>
              <li className="flex items-start">
                <Users size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>**Pelayanan:** Mengutamakan kepuasan dan kenyamanan pelanggan.</span>
              </li>
              <li className="flex items-start">
                <Building size={24} className="text-secondary mr-3 mt-1 flex-shrink-0" />
                <span>**Inovasi:** Terus beradaptasi dan mengembangkan layanan terbaik.</span>
              </li>
            </ul>
          </motion.div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          className="bg-white rounded-lg shadow-md p-8"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-semibold text-primary mb-8 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-secondary shadow-lg"
                />
                <h3 className="text-xl font-semibold text-dark">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default About;