import React from 'react';
import { motion } from 'framer-motion';

/**
 * Testimonial Card component.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.name - Name of the person giving the testimonial.
 * @param {string} props.image - URL of the person's image.
 */
function TestimonialCard({ quote, name, image }) {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center"
      whileHover={{ scale: 1.03, boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
    >
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-primary"
      />
      <p className="text-gray-700 italic mb-4">"{quote}"</p>
      <p className="font-semibold text-dark">- {name}</p>
    </motion.div>
  );
}

export default TestimonialCard;