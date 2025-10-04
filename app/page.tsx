'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import DemoBanner from '@/components/DemoBanner';
import { getHealth, getLiveMetrics } from '@/lib/api';
import { Rocket, TrendingUp, Activity, Star } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { t } = useLanguage();
  const [isDemo, setIsDemo] = useState(false);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    let mounted = true;

    getHealth()
      .then((health) => {
        if (mounted) setIsDemo(health.demo);
      })
      .catch(() => {});

    const fetchMetrics = () => {
      getLiveMetrics()
        .then((data) => {
          if (mounted) setMetrics(data);
        })
        .catch(() => {});
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 10000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  const technologies = [
    { name: 'Python', icon: '🐍' },
    { name: 'TensorFlow', icon: '🧠' },
    { name: 'PyTorch', icon: '🔥' },
    { name: 'Scikit-learn', icon: '📊' },
    { name: 'FastAPI', icon: '⚡' },
    { name: 'Next.js', icon: '⚛️' },
    { name: 'TypeScript', icon: '🔧' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kepler', icon: '🌌' },
    { name: 'K2', icon: '🪐' },
    { name: 'TESS', icon: '🔭' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 120, damping: 12 },
    },
  };

  const marqueeVariants = {
    animate: {
      x: [0, -1200],
      transition: {
        x: { repeat: Infinity, repeatType: 'loop', duration: 25, ease: 'linear' },
      },
    },
  };

  const counterVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <>
      <DemoBanner show={isDemo} />

      <div className="min-h-screen bg-gradient-to-b from-black via-indigo-950 to-purple-950 text-white relative overflow-hidden">
        {/* Cosmic Background with Stars */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[url('/stars-twinkling.jpg')] bg-cover opacity-25 animate-twinkle" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
          <style jsx global>{`
            @keyframes twinkle {
              0%, 100% { opacity: 0.25; }
              50% { opacity: 0.5; }
            }
            .animate-twinkle {
              animation: twinkle 6s infinite ease-in-out;
            }
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-12px); }
            }
            .animate-float {
              animation: float 4s infinite ease-in-out;
            }
            @keyframes orbit {
              0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
              100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
            }
            .animate-orbit {
              animation: orbit 10s infinite linear;
            }
            @keyframes sparkle {
              0%, 100% { opacity: 0; transform: scale(0); }
              50% { opacity: 1; transform: scale(1); }
            }
            .sparkle {
              position: absolute;
              width: 6px;
              height: 6px;
              background: radial-gradient(circle, rgba(251, 146, 60, 0.8) 10%, transparent 70%);
              border-radius: 50%;
              animation: sparkle 2s infinite ease-in-out;
            }
            .sparkle:nth-child(1) { top: 10%; left: 10%; animation-delay: 0s; }
            .sparkle:nth-child(2) { top: 80%; left: 15%; animation-delay: 0.5s; }
            .sparkle:nth-child(3) { top: 20%; left: 85%; animation-delay: 1s; }
            .sparkle:nth-child(4) { top: 85%; left: 80%; animation-delay: 1.5s; }
          `}</style>
        </div>

        {/* Nebula Overlay */}
        <div className="absolute inset-0 opacity-15 mix-blend-screen">
          <Image
            src="/nebula-overlay.jpg"
            alt="Nebula Background"
            fill
            sizes="100vw"
            priority={false}
            className="object-cover"
          />
        </div>

        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center text-center py-24 min-h-[80vh]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="relative">
              <Image
                src="/nasa-space-apps-logo.png"
                alt="NASA Space Apps Challenge"
                width={320}
                height={160}
                sizes="(max-width: 768px) 80vw, 320px"
                priority
                className="mx-auto drop-shadow-2xl animate-float"
              />
              {/* Orbiting Planet Effect */}
              <motion.div
                className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 shadow-lg animate-orbit"
                style={{ top: '10%', left: '20%' }}
              />
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-orange-500 via-yellow-400 to-red-600 bg-clip-text text-transparent"
            >
              {t?.hero?.title || 'ExoVision AI'}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto"
            >
              {t?.hero?.subtitle || 'Discovering New Worlds with Artificial Intelligence'}
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-base text-blue-200 max-w-2xl mx-auto italic"
            >
              {t?.hero?.description || 'Harnessing NASA’s open-source data to automate exoplanet discovery.'}
            </motion.p>
            <motion.div variants={itemVariants} className="relative flex gap-4 justify-center">
              <Link href="/classify">
                <Button
                  size="lg"
                  className="gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 transition-all duration-300"
                >
                  <Rocket className="h-5 w-5" />
                  {t?.hero?.cta || 'Start Exploring'}
                  <div className="absolute inset-0">
                    <div className="sparkle" />
                    <div className="sparkle" />
                    <div className="sparkle" />
                    <div className="sparkle" />
                  </div>
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Metrics Section */}
        {metrics && (
          <section className="py-16 relative">
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.h2
                variants={itemVariants}
                className="text-4xl font-bold text-center mb-12 text-white"
              >
                {t?.metrics?.title || 'Real-Time Metrics'}
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <motion.div variants={itemVariants}>
                  <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="sparkle" />
                      <div className="sparkle" />
                    </div>
                    <CardHeader className="flex items-center justify-between">
                      <CardTitle className="text-sm text-blue-200">
                        {t?.metrics?.predictions || 'Total Predictions'}
                      </CardTitle>
                      <Activity className="h-5 w-5 text-orange-400" />
                    </CardHeader>
                    <CardContent>
                      <motion.p
                        variants={counterVariants}
                        initial="initial"
                        animate="animate"
                        className="text-4xl font-bold text-white"
                      >
                        {metrics.count}
                      </motion.p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="sparkle" />
                      <div className="sparkle" />
                    </div>
                    <CardHeader className="flex items-center justify-between">
                      <CardTitle className="text-sm text-blue-200">
                        {t?.metrics?.confirmed || 'Confirmed Exoplanets'}
                      </CardTitle>
                      <TrendingUp className="h-5 w-5 text-green-400" />
                    </CardHeader>
                    <CardContent>
                      <motion.p
                        variants={counterVariants}
                        initial="initial"
                        animate="animate"
                        className="text-4xl font-bold text-green-400"
                      >
                        {metrics.class_histogram?.CONFIRMED || 0}
                      </motion.p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="sparkle" />
                      <div className="sparkle" />
                    </div>
                    <CardHeader className="flex items-center justify-between">
                      <CardTitle className="text-sm text-blue-200">
                        {t?.metrics?.latency || 'Average Latency'}
                      </CardTitle>
                      <Activity className="h-5 w-5 text-red-400" />
                    </CardHeader>
                    <CardContent>
                      <motion.p
                        variants={counterVariants}
                        initial="initial"
                        animate="animate"
                        className="text-4xl font-bold text-white"
                      >
                        {metrics.latency_ms_avg.toFixed(0)}ms
                      </motion.p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </section>
        )}

        {/* Tech Stack Marquee */}
        <section className="py-16">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-white"
            >
              {t?.tech?.title || 'Our Technology'}
            </motion.h2>
            <motion.div
              className="overflow-hidden py-4"
              whileHover={{ animationPlayState: 'paused' }}
            >
              <motion.div
                variants={marqueeVariants}
                animate="animate"
                className="flex gap-6 whitespace-nowrap"
              >
                {[...technologies, ...technologies].map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.15, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gradient-to-r from-blue-700/50 to-purple-700/50 px-6 py-3 rounded-full inline-flex items-center gap-3 shadow-md border border-white/20"
                  >
                    <span className="text-lg">{tech.icon}</span>
                    <Badge
                      variant="outline"
                      className="bg-transparent border-white/40 text-white text-sm font-semibold"
                    >
                      {tech.name}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Mission Overview Section */}
        <section className="py-16">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 text-white"
            >
              {t?.mission?.title || 'Mission Overview'}
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-blue-200 max-w-2xl mx-auto text-center mb-12"
            >
              {t?.mission?.description ||
                'ExoVision AI combines advanced machine learning with NASA’s premier exoplanet discovery missions to automate the identification and classification of exoplanet candidates from light curve data.'}
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <motion.div variants={itemVariants}>
                <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                  <div className="absolute inset-0">
                    <div className="sparkle" />
                    <div className="sparkle" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">
                      {t?.mission?.automated || 'Automated Analysis'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-200">
                      {t?.mission?.automated_desc ||
                        'Process thousands of light curves instantly using trained neural networks and gradient boosting classifiers.'}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                  <div className="absolute inset-0">
                    <div className="sparkle" />
                    <div className="sparkle" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">
                      {t?.mission?.realtime || 'Real-time Classification'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-200">
                      {t?.mission?.realtime_desc ||
                        'Classify candidates as Confirmed, Candidate, or False Positive with probability distributions and feature explanations.'}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Card className="bg-white/5 backdrop-blur-lg border-white/10 p-6 relative overflow-hidden">
                  <div className="absolute inset-0">
                    <div className="sparkle" />
                    <div className="sparkle" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">
                      {t?.mission?.open || 'Open Science'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-200">
                      {t?.mission?.open_desc ||
                        'Built on open-source data from Kepler, K2, and TESS missions, making exoplanet discovery accessible to everyone.'}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* CTA Footer */}
        <section className="py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-white">
              {t?.cta?.title || 'Join the Cosmic Journey'}
            </h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              {t?.cta?.description || 'Explore the universe with ExoVision AI and uncover the secrets of distant worlds.'}
            </p>
            <Link href="/classify">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 transition-all duration-300"
              >
                <Star className="h-5 w-5" />
                {t?.cta?.button || 'Discover Now'}
                <div className="absolute inset-0">
                  <div className="sparkle" />
                  <div className="sparkle" />
                  <div className="sparkle" />
                  <div className="sparkle" />
                </div>
              </Button>
            </Link>
          </motion.div>
        </section>
      </div>
    </>
  );
}