import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

/**
 * Service Card component.
 * @param {object} props - Component props.
 * @param {string} props.icon - Name of the Lucide icon to display.
 * @param {string} props.title - Service title.
 * @param {string} props.description - Service description.
 */
function ServiceCard({ icon, title, description }) {
  const IconComponent = LucideIcons[icon];

  if (!IconComponent) {
    // Fallback if icon name is not found in LucideIcons
    console.warn(`Icon "${icon}" not found in LucideIcons. Using a default placeholder.`);
    return null; // Or return a default icon component
  }

  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center"
      whileHover={{ scale: 1.05, boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-primary mb-4">
        <IconComponent size={48} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;