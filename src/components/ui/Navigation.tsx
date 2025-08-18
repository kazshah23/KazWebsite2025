'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { FiSun, FiMoon, FiMenu, FiX, FiHome, FiUser, FiBriefcase, FiFolder, FiMail } from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';

const navItems = [
  { name: 'Home', href: '#home', icon: FiHome },
  { name: 'About', href: '#about', icon: FiUser },
  { name: 'Experience', href: '#experience', icon: FiBriefcase },
  { name: 'Projects', href: '#projects', icon: FiFolder },
  { name: 'Contact', href: '#contact', icon: FiMail },
];

export default function Navigation() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Determine active section
      const sections = navItems.map(item => item.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Left Sidebar */}
      <motion.nav
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:block fixed left-0 top-0 h-full w-20 z-50"
      >
        {/* Background with glass effect */}
        <div className="absolute inset-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-r border-gray-300 dark:border-primary-500/30" />
        
        {/* Gradient accent line */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 to-accent-500" />
        
        <div className="relative h-full flex flex-col items-center justify-between py-6">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative mb-8"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-full blur-lg" />
              <Link 
                href="#home" 
                className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 border-2 border-primary-500/30 backdrop-blur-sm hover:border-primary-500/50 transition-all overflow-hidden"
              >
                <Image
                  src="/images/LinkedInKaz2.jpeg"
                  alt="Kazmain Shah"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </Link>
            </motion.div>

            {/* Navigation Items */}
            <div className="flex flex-col items-center space-y-3">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.substring(1);
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative group w-full flex justify-center"
                  >
                    {/* Active indicator background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-lg border border-primary-500/30"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    
                    <Link
                      href={item.href}
                      className={`relative flex items-center justify-center w-11 h-11 rounded-lg transition-all duration-200 ${
                        isActive 
                          ? 'text-primary-300' 
                          : 'text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-300 hover:bg-primary-500/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </Link>
                    
                    {/* Enhanced Tooltip */}
                    <div className="absolute left-full ml-4 px-3 py-2 bg-background/95 backdrop-blur-xl rounded-lg border border-primary-500/20 opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-xl z-50">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</span>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-background/95 rotate-45 border-l border-b border-primary-500/20" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Theme Toggle */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex justify-center"
          >
            <button
              onClick={toggleTheme}
              className="relative flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 hover:border-primary-500/50 transition-all group"
              aria-label="Toggle theme"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-accent-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <motion.div
                animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {theme === 'dark' ? (
                  <FiSun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <FiMoon className="w-5 h-5 text-blue-400" />
                )}
              </motion.div>
            </button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Top Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:hidden fixed top-0 left-0 right-0 z-50"
      >
        <div className={`transition-all duration-300 ${
          isScrolled ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-primary-500/20' : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm'
        }`}>
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Mobile Logo */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-xl blur-lg" />
                <Link 
                  href="#home" 
                  className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 hover:border-primary-500/50 transition-all"
                >
                  <span className="text-lg font-bold gradient-text">KS</span>
                </Link>
              </motion.div>

              {/* Mobile Controls */}
              <div className="flex items-center space-x-3">
                {/* Theme Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 hover:border-primary-500/50 transition-all"
                  aria-label="Toggle theme"
                >
                  <motion.div
                    animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    {theme === 'dark' ? (
                      <FiSun className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <FiMoon className="w-4 h-4 text-blue-400" />
                    )}
                  </motion.div>
                </motion.button>

                {/* Menu Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/30 hover:border-primary-500/50 transition-all"
                  aria-label="Toggle menu"
                >
                  <motion.div
                    animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isMobileMenuOpen ? (
                      <FiX className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <FiMenu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    )}
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-effect border-b border-primary-500/20"
            >
              <div className="container mx-auto px-6 py-6">
                <div className="space-y-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.href.substring(1);
                    
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 text-primary-300'
                              : 'hover:bg-primary-500/10 hover:border hover:border-primary-500/20 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-lg font-medium">{item.name}</span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}