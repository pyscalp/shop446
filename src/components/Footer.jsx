import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-dark text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center mb-4">
            <img src="/images/logo.svg" alt="Toko Klonting Ajat Logo" className="h-10 w-10 mr-2" />
            <span className="text-2xl font-bold text-primary">Toko Klonting Ajat</span>
          </Link>
          <p className="text-gray-300 text-sm">
            Toko Klonting Ajat adalah destinasi belanja online terpercaya untuk kebutuhan harian Anda. Kami berkomitmen menyediakan produk berkualitas dengan harga terbaik.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-white transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Contact Us</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-secondary" />
              Jl. Raya No. 123, Kota Bahagia, Indonesia
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-secondary" />
              (021) 123-4567
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-secondary" />
              info@tokoklontingajat.com
            </li>
          </ul>
        </div>
      </div>

      {/* Social Media & Copyright */}
      <div className="border-t border-gray-700 mt-8 pt-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-300 hover:text-primary transition-colors duration-300">
            <Facebook size={24} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-300 hover:text-primary transition-colors duration-300">
            <Instagram size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-300 hover:text-primary transition-colors duration-300">
            <Twitter size={24} />
          </a>
        </div>
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Toko Klonting Ajat. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;