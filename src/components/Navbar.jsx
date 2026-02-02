import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  // Overflow fix to prevent horizontal scrollbar
  useEffect(() => {
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
    return () => {
      document.documentElement.style.overflowX = "";
      document.body.style.overflowX = "";
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
            H
          </div>
          <span className="text-2xl font-bold text-primary-dark tracking-tight">
            HireWise<span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-primary font-medium transition-colors">Features</a>
          <a href="#how-it-works" className="text-gray-600 hover:text-primary font-medium transition-colors">How it Works</a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/signin" className="text-gray-600 hover:text-primary font-bold transition-colors px-4 py-2">
            Sign In
          </Link>
          <Link to="/signup" className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-600 hover:text-primary transition-colors p-2" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-xl"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            <a href="#features" className="text-gray-600 font-medium hover:text-primary" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#how-it-works" className="text-gray-600 font-medium hover:text-primary" onClick={() => setIsOpen(false)}>How it Works</a>
            <hr className="border-gray-100 my-2" />
            <Link to="/signin" className="text-gray-600 font-bold hover:text-primary" onClick={() => setIsOpen(false)}>Sign In</Link>
            <Link to="/signup" className="bg-primary text-white px-6 py-3 rounded-full font-bold text-center hover:bg-primary-dark shadow-lg shadow-primary/20" onClick={() => setIsOpen(false)}>
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
