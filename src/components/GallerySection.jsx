import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { galleryImages } from '../utils/constants';

/**
 * Gallery Section component with image grid and lightbox.
 */
function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'unset'; // Restore scrolling
    }
  };

  return (
    <section className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Galeri Produk Kami
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold text-center p-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <motion.div
            className="relative bg-white p-4 rounded-lg max-w-3xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside image
          >
            <button
              onClick={closeLightbox}
              className="absolute top-2 right-2 p-2 bg-white rounded-full text-dark hover:bg-gray-200 transition-colors"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <p className="text-center text-dark mt-2 font-semibold">{selectedImage.alt}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default GallerySection;