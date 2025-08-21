import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - Button style variant.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Button size.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Button content.
 * @param {function} [props.onClick] - Click handler.
 * @param {string} [props.type='button'] - Button type.
 * @param {boolean} [props.disabled=false] - Disable state.
 */
function Button({ variant = 'primary', size = 'md', className = '', children, onClick, type = 'button', disabled = false }) {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 ease-in-out';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-green-600 focus:ring-4 focus:ring-green-300',
    secondary: 'bg-secondary text-dark hover:bg-yellow-600 focus:ring-4 focus:ring-yellow-300',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-4 focus:ring-green-300',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;