'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Rocket, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Navbar() {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: '/', label: t.nav.home || 'Home' },
    { href: '/classify', label: t.nav.classify || 'Classify' },
    { href: '/batch', label: t.nav.batch || 'Batch' },
    { href: '/gallery', label: t.nav.gallery || 'Gallery' },
    { href: '/about', label: t.nav.about || 'About' },
  ];

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="sticky top-0 z-50 w-full bg-gradient-to-b from-black/80 to-indigo-950/50 backdrop-blur-md border-b border-white/10 shadow-lg"
    >
      {/* Nebula Overlay for Cosmic Effect */}
      <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Nebula Overlay"
          fill
          sizes="100vw"
          priority={false}
          className="object-cover"
        />
      </div>

      {/* Twinkling Stars Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/957040/night-sky-stars-milky-way-957040.jpeg')] bg-cover opacity-20 animate-twinkle" />
      </div>

      <div className="container mx-auto flex h-16 items-center justify-between px-4 relative z-10">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-full shadow-md"
          >
            <Rocket className="h-6 w-6 text-white" />
          </motion.div>
          <span className="text-xl font-extrabold bg-gradient-to-r from-orange-500 via-yellow-400 to-red-600 bg-clip-text text-transparent">
            {t.hero.title || 'ExoVision AI'}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.div
              key={link.href}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={link.href}
                className="text-sm font-medium text-blue-100 hover:text-white transition-colors duration-200 relative group"
                style={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {link.label}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Language Toggle and Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-2 border-white/20 text-white hover:bg-orange-500/20"
              aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              <Globe className="h-4 w-4" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="md:hidden"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className="text-white hover:text-orange-400"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="md:hidden bg-gradient-to-b from-indigo-950/90 to-black/90 backdrop-blur-md border-t border-white/10"
            style={{ direction: isRTL ? 'rtl' : 'ltr' }}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ x: isRTL ? -5 : 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={link.href}
                    className="block py-2 text-lg font-medium text-blue-100 hover:text-white transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        .animate-twinkle {
          animation: twinkle 6s infinite ease-in-out;
        }
      `}</style>
    </motion.nav>
  );
}