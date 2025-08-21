import React from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { navLinks } from '../utils/constants';

/**
 * Mobile Menu component.
 * @param {object} props - Component props.
 * @param {boolean} props.isOpen - Whether the mobile menu is open.
 * @param {function} props.onClose - Function to close the mobile menu.
 */
function MobileMenu({ isOpen, onClose }) {
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%' },
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-dark bg-opacity-95 z-40 flex flex-col items-center justify-center p-8 md:hidden"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={menuVariants}
      transition={{ type: 'tween', duration: 0.3 }}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
        aria-label="Close menu"
      >
        <X size={32} />
      </button>

      <nav className="flex flex-col space-y-6 text-center">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-white text-3xl font-bold hover:text-primary transition-colors duration-300 ${
                isActive ? 'active-link' : ''
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-12">
        <Link to="/contact" onClick={onClose}>
          <Button variant="primary" size="lg">
            Hubungi Kami
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default MobileMenu;