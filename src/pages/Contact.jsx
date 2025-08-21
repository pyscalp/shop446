import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import ContactForm from '../components/ContactForm';

function Contact() {
  const handleFormSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    // In a real application, you would send this data to a backend API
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
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white rounded-lg shadow-md p-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-semibold text-primary mb-6">Kirim Pesan</h2>
            <ContactForm onSubmit={handleFormSubmit} />
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Info */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-semibold text-primary mb-6">Informasi Kontak</h2>
              <ul className="space-y-4 text-gray-700 text-lg">
                <li className="flex items-center">
                  <MapPin size={24} className="text-secondary mr-4" />
                  <span>Jl. Raya No. 123, Kota Bahagia, 12345, Indonesia</span>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-secondary mr-4" />
                  <span>(021) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-secondary mr-4" />
                  <span>info@tokoklontingajat.com</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <h2 className="text-3xl font-semibold text-primary p-8 pb-0">Lokasi Kami</h2>
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                {/* Replace with actual Google Maps iframe or image */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.302377030801!2d106.82079031476906!3d-6.222718995493608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f41712d9a32b%3A0x3e17b8f9e2b1d3d!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location"
                ></iframe>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <h2 className="text-3xl font-semibold text-primary mb-6">Ikuti Kami</h2>
              <div className="flex justify-center space-x-6">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-dark hover:text-primary transition-colors duration-300">
                  <Facebook size={36} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-dark hover:text-primary transition-colors duration-300">
                  <Instagram size={36} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-dark hover:text-primary transition-colors duration-300">
                  <Twitter size={36} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;