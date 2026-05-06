import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: t('navbar.home') },
    { path: '/marketplace', label: t('navbar.marketplace') },
    { path: '/community', label: t('navbar.community') },
    { path: '/education', label: t('navbar.education') },
    { path: '/dashboard', label: t('navbar.dashboard') },
  ];

  return (
    <header className={`sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-md dark:bg-surface-container/95 shadow-md py-2' : 'bg-surface/80 backdrop-blur-sm dark:bg-surface-container/80 py-4'}`}>
      <nav className="flex justify-between items-center max-w-container-max mx-auto px-margin-page">
        {/* Mobile Hamburger Button - Left */}
        <div className="md:hidden flex-1 flex justify-start">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-on-surface p-2 -ml-2 focus:outline-none"
            aria-label="Open mobile menu"
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>

        {/* Logo - Center Mobile / Left Desktop */}
        <Link to="/" className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed md:flex-none text-center">
          {t('navbar.title')}
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-stack-md">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body-md text-body-md font-bold transition-colors ${
                location.pathname === link.path
                  ? 'text-primary dark:text-primary-fixed-dim border-b-2 border-primary'
                  : 'text-on-surface-variant dark:text-outline-variant hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/community" className="block bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-sm text-label-sm transition-colors hover:bg-primary/20">
              {t('navbar.join_community')}
            </Link>
          </motion.div>
          <LanguageSwitcher />
        </div>

        {/* Mobile CTA Button - Right */}
        <div className="md:hidden flex-1 flex justify-end">
          <Link to="/community" className="bg-primary-container text-on-primary-container px-4 py-1.5 rounded-full font-label-sm text-[12px] whitespace-nowrap">
            {t('navbar.join_community')}
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Overlay and Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            
            {/* Slide-out Panel */}
            <motion.div 
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-surface dark:bg-surface-container-lowest z-50 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-outline-variant">
                <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">
                  {t('navbar.title')}
                </span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-on-surface-variant hover:text-primary p-2 focus:outline-none bg-surface-container rounded-full flex items-center justify-center"
                  aria-label="Close mobile menu"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="flex flex-col py-6 px-6 overflow-y-auto flex-grow">
                <div className="flex flex-col gap-6 mb-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-headline-md text-xl font-bold transition-colors ${
                        location.pathname === link.path
                          ? 'text-primary dark:text-primary-fixed-dim'
                          : 'text-on-surface-variant dark:text-outline-variant hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                
                <div className="mt-auto space-y-6 pt-6 border-t border-outline-variant">
                  <Link 
                    to="/community" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex justify-center w-full bg-primary text-on-primary px-6 py-4 rounded-full font-label-sm text-label-sm hover:opacity-90 transition-opacity"
                  >
                    {t('navbar.join_community')}
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-on-surface-variant">{t('language_switcher.label', 'Language')}</span>
                    <LanguageSwitcher />
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
