import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">
                H
              </div>
              <span className="text-2xl font-bold text-primary-dark tracking-tight">
                HireWise<span className="text-primary">AI</span>
              </span>
            </Link>
            <p className="text-gray-500 leading-relaxed max-w-sm mb-8">
              AI-powered hiring and interview platform for modern teams and job seekers. Streamline your recruitment process today.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={FaLinkedin} href="#" />
              <SocialLink icon={FaTwitter} href="#" />
              <SocialLink icon={FaGithub} href="#" />
              <SocialLink icon={FaInstagram} href="#" />
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h4 className="text-primary-dark font-bold text-lg mb-6">Product</h4>
            <ul className="space-y-4">
              <FooterLink to="#features">Features</FooterLink>
              <FooterLink to="#how-it-works">How it Works</FooterLink>
              <FooterLink to="/pricing">Pricing</FooterLink>
              <FooterLink to="/signin">Sign In</FooterLink>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-primary-dark font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Service</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 HireWise AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            {/* Additional bottom links can go here if needed */}
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-gray-500 hover:text-primary transition-colors font-medium">
      {children}
    </Link>
  </li>
);

const SocialLink = ({ icon: Icon, href }) => (
  <a 
    href={href} 
    className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1"
  >
    <Icon size={18} />
  </a>
);

export default Footer;
