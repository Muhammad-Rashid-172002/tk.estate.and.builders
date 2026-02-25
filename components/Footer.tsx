
import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-700 pb-12">
          <div>
            <h3 className="text-xl font-bold mb-6 text-construction-yellow uppercase tracking-widest">TK Estate and Builders</h3>
            <p className="text-gray-400 leading-relaxed">
              Excellence in construction and architectural integrity. We build more than structures; we build trust and lasting legacies through high-quality materials and professional engineering.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-construction-yellow">Home</Link></li>
              <li><Link to="/about" className="hover:text-construction-yellow">About Us</Link></li>
              <li><Link to="/services" className="hover:text-construction-yellow">Services</Link></li>
              <li><Link to="/projects" className="hover:text-construction-yellow">Our Projects</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 uppercase tracking-widest">Contact Details</h3>
            <ul className="space-y-4 text-gray-400">
              <li>{CONTACT_INFO.address}</li>
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.whatsapp}</li>
              <li>{CONTACT_INFO.email}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} TK Estate and Builders. All rights reserved. Designed for excellence.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
