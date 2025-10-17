'use client'
import React, { useState, useEffect } from 'react';
import { Code, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ui/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = navLinks.map(link => document.querySelector(link.href));
      const currentSection = sections.find(section => {
        if (section) {
          const rect = section.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(`#${currentSection.id}`);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2 bg-light/80 dark:bg-dark/80 backdrop-blur-lg shadow-md' : 'py-4'
        }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Code className="text-primary" />
          <span>Harsh Kumar Barman</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="relative text-sm font-medium hover:text-primary transition-colors">
              {link.name}
              {activeSection === link.href && (
                <motion.span
                  layoutId="activePill"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {/* <ThemeToggle theme={theme} toggleTheme={toggleTheme} /> */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
              <Menu />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-light/95 dark:bg-dark/95 backdrop-blur-lg"
          >
            <nav className="flex flex-col items-center gap-4 py-4">
              {navLinks.map((link) => (
                <motion.a
                  onClick={(e) => {
                    e.preventDefault(); // stop default jump scroll
                    const target = document.querySelector(link.href);
                    setIsOpen(false); // close menu first
                    if (target) {
                      setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 300); // delay for smooth menu close animation
                    }
                  }} key={link.href} href={link.href} className="relative text-sm font-medium hover:text-primary transition-colors">
                  {link.name}
                  {activeSection === link.href && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};