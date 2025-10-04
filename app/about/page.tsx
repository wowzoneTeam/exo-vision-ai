'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rocket, Users, Target, Zap, Star, Globe, Brain, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Easing } from 'framer-motion';

export default function AboutPage() {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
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

  const team = [
    {
      name: 'Marwan Abdelghaffar',
      role: 'AI Dev | Data Analysis | Lead | Data Eng | Cloud',
      avatar: '/avatars/marwan.png',
      bio: 'Harnessing AI to decode the secrets of the cosmos.',
    },
    {
      name: 'Nada Hossam',
      role: 'Web Dev | UI/UX',
      avatar: '/avatars/nada.png',
      bio: 'Crafting stellar interfaces for cosmic exploration.',
    },
    {
      name: 'Rahma Ahmed',
      role: 'Storytelling | Video | Outreach',
      avatar: '/avatars/rahma.png',
      bio: 'Inspiring the world with tales of distant stars.',
    },
  ];

  const impacts = [
    {
      title: 'Accelerated Discovery',
      icon: Rocket,
      description: 'Streamlining exoplanet identification to uncover new worlds faster.',
    },
    {
      title: 'Public Accessibility',
      icon: Globe,
      description: 'Making space science accessible to enthusiasts and researchers.',
    },
    {
      title: 'Open Science',
      icon: Star,
      description: 'Fostering collaboration with NASA’s open datasets.',
    },
    {
      title: 'Innovation',
      icon: Lightbulb,
      description: 'Pushing AI boundaries for astrophysical breakthroughs.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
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

  const planetVariants = {
    animate: {
      rotate: [0, 360],
      scale: [1, 1.05, 1],
      transition: {
        rotate: { repeat: Infinity, duration: 20, ease: 'linear' as Easing },
        scale: { repeat: Infinity, duration: 3, ease: 'easeInOut' as Easing },
      },
    },
  };

  const avatarVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      boxShadow: '0 0 20px rgba(251, 146, 60, 0.7)',
      transition: { duration: 0.3 },
    },
  };

  return (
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

      <div className="container mx-auto px-6 py-24 relative z-10 max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-center space-y-10 mb-24"
        >
          <div className="flex justify-center relative">
            <Image
              src="/nasa-space-apps-logo.png"
              alt="NASA Space Apps Challenge"
              width={320}
              height={160}
              sizes="(max-width: 768px) 80vw, 320px"
              priority
              className="drop-shadow-2xl animate-float"
            />
            {/* Orbiting Planets Effect */}
            <motion.div
              className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 shadow-lg"
              variants={planetVariants}
              animate="animate"
            />
            <motion.div
              className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-red-600 shadow-md animate-orbit"
              style={{ top: '10%', left: '20%' }}
            />
          </div>
          <motion.h1
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight bg-gradient-to-r from-orange-500 via-yellow-400 to-red-600 bg-clip-text text-transparent drop-shadow-xl"
          >
            {t.about.title || 'ExoVision AI'}
          </motion.h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto font-medium">
            {t.about.team || 'Team ExoVision AI'} | {t.about.challenge || 'NASA Space Apps Challenge'}
          </p>
          <AnimatePresence>
            {isVisible && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="text-lg md:text-xl text-blue-200 italic font-light"
              >
                "Unlocking the universe, one exoplanet at a time."
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-28">
          {/* Mission Section */}
          <motion.section variants={itemVariants} className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-3xl filter blur-xl opacity-60" />
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="pb-0">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    className="p-3 bg-orange-500/30 rounded-full"
                    whileHover={{ scale: 1.15, rotate: 15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Target className="h-8 w-8 text-orange-400" />
                  </motion.div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-white">
                    {t.about.mission || 'Our Mission'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-6">
                <motion.p
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-blue-100 leading-relaxed text-lg md:text-xl font-light"
                >
                  ExoVision AI harnesses NASA&apos;s open-source datasets from Kepler, K2, and TESS missions to automate exoplanet discovery. Our advanced AI models, including convolutional neural networks and gradient boosting, analyze light curve data to classify exoplanets, candidates, and false positives with unprecedented accuracy.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-blue-100 leading-relaxed text-lg md:text-xl font-light"
                >
                  With features like automated preprocessing, interactive visualizations, and real-time metrics, ExoVision AI empowers both researchers and enthusiasts to explore the cosmos. Our platform bridges scientific precision with accessibility, accelerating discoveries and inspiring awe in the universe.
                </motion.p>
              </CardContent>
            </Card>
          </motion.section>

          {/* Team Section */}
          <motion.section variants={itemVariants}>
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-2xl rounded-3xl">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <motion.div
                    className="p-3 bg-orange-500/30 rounded-full"
                    whileHover={{ scale: 1.15, rotate: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Users className="h-8 w-8 text-orange-400" />
                  </motion.div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-white">
                    {t.about.team || 'Team ExoVision AI'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {team.map((member, index) => (
                    <motion.div
                      key={member.name}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      variants={avatarVariants}
                      className="group relative perspective-1000"
                      role="article"
                      aria-labelledby={`team-member-${index}`}
                    >
                      <div className="relative w-full h-full transition-all duration-500 transform-style-preserve-3d group-hover:rotate-y-180">
                        {/* Front Face */}
                        <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-xl border border-white/10">
                          <div className="relative w-28 h-28 rounded-full mx-auto mb-4">
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              width={112}
                              height={112}
                              sizes="(max-width: 768px) 100vw, 112px"
                              priority={false}
                              className="rounded-full object-cover border-4 border-gradient-to-r from-orange-500 via-yellow-400 to-red-600"
                            />
                            {/* Magical Sparkle Effect */}
                            <div className="absolute inset-0">
                              <div className="sparkle" />
                              <div className="sparkle" />
                              <div className="sparkle" />
                              <div className="sparkle" />
                            </div>
                          </div>
                          <h3 id={`team-member-${index}`} className="text-center font-bold text-xl text-white">
                            {member.name}
                          </h3>
                          <p className="text-center text-sm text-blue-200">{member.role}</p>
                        </div>
                        {/* Back Face */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-xl border border-white/10 text-center">
                          <p className="text-blue-100 text-base italic">{member.bio}</p>
                        </div>
                      </div>
                      <style jsx global>{`
                        .perspective-1000 {
                          perspective: 1000px;
                        }
                        .transform-style-preserve-3d {
                          transform-style: preserve-3d;
                        }
                        .backface-hidden {
                          backface-visibility: hidden;
                        }
                        .rotate-y-180 {
                          transform: rotateY(180deg);
                        }
                      `}</style>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Tech Stack Section */}
          <motion.section variants={itemVariants}>
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-2xl rounded-3xl">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <motion.div
                    className="p-3 bg-orange-500/30 rounded-full"
                    whileHover={{ scale: 1.15, rotate: 15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Zap className="h-8 w-8 text-orange-400" />
                  </motion.div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-white">
                    {t.about.tech || 'Tech Stack'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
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
              </CardContent>
            </Card>
          </motion.section>

          {/* Impacts Section */}
          <motion.section variants={itemVariants}>
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 shadow-2xl rounded-3xl">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <motion.div
                    className="p-3 bg-orange-500/30 rounded-full"
                    whileHover={{ scale: 1.15, rotate: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Brain className="h-8 w-8 text-orange-400" />
                  </motion.div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-white">
                    {t.about.impact || 'Cosmic Impact'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {impacts.map((impact, index) => (
                    <motion.div
                      key={impact.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(251, 146, 60, 0.5)' }}
                      className="group cursor-pointer p-6 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-xl border border-white/20 transition-all duration-300"
                      role="article"
                      aria-labelledby={`impact-${index}`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <motion.div
                          whileHover={{ rotate: [0, 15, -15, 0], scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                          className="p-3 bg-white/10 rounded-full"
                        >
                          <impact.icon className="h-6 w-6 text-orange-400" />
                        </motion.div>
                        <h3 id={`impact-${index}`} className="font-bold text-xl text-white">
                          {impact.title}
                        </h3>
                      </div>
                      <CardDescription className="text-blue-100 leading-relaxed text-base">
                        {impact.description}
                      </CardDescription>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Challenge Section */}
          <motion.section variants={itemVariants}>
            <Card className="bg-gradient-to-r from-orange-600/30 to-red-600/30 border-orange-500/20 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Challenge: A World Away
                </CardTitle>
                <CardDescription className="text-blue-100 text-lg md:text-xl font-medium">
                  Hunting for Exoplanets with AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  whileInView={{ opacity: 1, height: 'auto' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="space-y-6 overflow-hidden"
                >
                  <div className="flex justify-center relative">
                    <motion.div
                      className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl relative"
                      variants={planetVariants}
                      animate="animate"
                    >
                      <div className="absolute inset-0 bg-[url('/planet-texture.jpg')] bg-cover opacity-50 rounded-full" />
                      <motion.div
                        className="absolute w-12 h-12 rounded-full bg-orange-500 shadow-md animate-orbit"
                        style={{ top: '10%', left: '80%' }}
                      />
                    </motion.div>
                  </div>
                  <div className="p-6 bg-white/10 rounded-xl border border-white/10">
                    <h4 className="font-semibold text-orange-300 text-xl mb-3">The Challenge</h4>
                    <p className="text-blue-100 text-base leading-relaxed mb-4">
                      The "A World Away" challenge tasks us with developing an AI-driven solution to identify exoplanets using NASA’s open-source data from the Kepler, K2, and TESS missions. Our goal is to automate the analysis of light curve data, distinguishing between confirmed exoplanets, planetary candidates, and false positives with high accuracy.
                    </p>
                    <p className="text-blue-100 text-base leading-relaxed mb-4">
                      ExoVision AI tackles this challenge by leveraging advanced machine learning models, including convolutional neural networks and gradient boosting. We preprocess data to extract key features like orbital period, transit depth, and duration, enabling precise classification. Our interactive web platform allows users to upload light curve data, visualize results, and explore model predictions in real time.
                    </p>
                    <p className="text-blue-100 text-base leading-relaxed">
                      By balancing scientific rigor with an intuitive interface, ExoVision AI makes exoplanet discovery accessible to researchers, educators, and space enthusiasts. Our solution not only accelerates the identification of new worlds but also fosters public engagement with NASA’s mission to explore the universe.
                    </p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}