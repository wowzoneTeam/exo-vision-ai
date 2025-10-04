'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { CircleAlert as AlertCircle, Github, Twitter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const { t } = useLanguage();

  const socialLinks = [
    { href: 'https://github.com/exovision-ai', label: 'GitHub', icon: Github },
    { href: 'https://x.com/exovisionai', label: 'X', icon: Twitter },
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      animate="visible"
      variants={footerVariants}
      className="w-full bg-gradient-to-t from-black/80 to-indigo-950/50 backdrop-blur-md border-t border-white/10 relative"
    >
      {/* Nebula Overlay */}
      <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none">
        <Image
          src="/assets/footer/nebula-overlay.jpg"
          alt="Nebula Overlay"
          fill
          sizes="100vw"
          priority={false}
          className="object-cover"
        />
      </div>

      {/* Twinkling Stars Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/assets/footer/stars-bg.jpg')] bg-cover opacity-20 animate-twinkle" />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* NASA Space Apps Logo */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className="flex justify-center"
          >
            <Link
              href="https://www.spaceappschallenge.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/assets/footer/space-apps-logo.png"
                alt="NASA Space Apps Challenge"
                width={120}
                height={60}
                sizes="(max-width: 768px) 40vw, 120px"
                className="drop-shadow-md"
              />
            </Link>
          </motion.div>

          {/* Disclaimer */}
          <div className="flex items-center gap-2 text-sm text-blue-100">
            <AlertCircle className="h-4 w-4 text-orange-400" />
            <p>{t.footer.disclaimer || 'Built with passion for the NASA Space Apps Challenge'}</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100 hover:text-orange-400 transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-6 w-6" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-blue-200 font-light">
            © 2025 ExoVision AI | Team Techzone | NASA Space Apps Challenge
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        .animate-twinkle {
          animation: twinkle 6s infinite ease-in-out;
        }
      `}</style>
    </motion.footer>
  );
}
