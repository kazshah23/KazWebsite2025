'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiCpu } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';
import Terminal from '@/components/ui/Terminal';
import ParticleBackground from '@/components/effects/ParticleBackground';
import { useState } from 'react';

export default function HeroModern() {
  const [isDownloading, setIsDownloading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const handleResumeDownload = async () => {
    if (isDownloading) return;
    
    setIsDownloading(true);
    try {
      const response = await fetch(portfolioData.personal.resume);
      if (!response.ok) {
        throw new Error('Failed to fetch resume');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Kazmain_Resume_2025.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback to direct link
      window.open(portfolioData.personal.resume, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };


  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Gradient Background that fades stars */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background z-0" />
      
      {/* Particle Background with Stars */}
      <div className="absolute inset-0 z-0">
        <ParticleBackground />
      </div>
      
      {/* Fade out overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />
      
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 z-5" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse z-5" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse z-5" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 lg:pl-24"
      >
        <div className="max-w-6xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Text Content */}
            <div className="text-left">
              <motion.div variants={itemVariants} className="mb-6">
                <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-sm text-primary-400 font-medium">
                  👋 Welcome to my portfolio
                </span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="mb-8">
                <span className="text-5xl md:text-6xl font-bold text-white block mb-2">
                  Hi, I'm
                </span>
                <span className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary-400 via-purple-400 to-accent-400 bg-clip-text text-transparent">
                  Kazmain Shah
                </span>
              </motion.h1>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
                <button
                  onClick={handleResumeDownload}
                  disabled={isDownloading}
                  className="group px-4 py-2.5 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-400 disabled:cursor-not-allowed text-white rounded-lg font-medium flex items-center gap-2 transition-all transform hover:scale-105 text-sm cursor-pointer"
                >
                  <FiDownload className={`w-4 h-4 ${isDownloading ? 'animate-spin' : ''}`} />
                  {isDownloading ? 'Downloading...' : 'Resume'}
                  <FiArrowRight className={`w-3 h-3 ${!isDownloading ? 'group-hover:translate-x-1' : ''} transition-transform`} />
                </button>
                
                <a
                  href="#contact"
                  className="px-4 py-2.5 border border-primary-500/30 hover:border-primary-500/60 text-primary-400 rounded-lg font-medium transition-all transform hover:scale-105 text-sm"
                >
                  Get In Touch
                </a>
                
                <button
                  onClick={() => window.dispatchEvent(new Event('open-chat'))}
                  className="px-4 py-2.5 border border-accent-500/30 hover:border-accent-500/60 text-accent-400 rounded-lg font-medium transition-all transform hover:scale-105 flex items-center gap-2 text-sm"
                >
                  <FiCpu className="w-4 h-4" />
                  Chat with AI
                </button>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-4">
                {[
                  { icon: FiGithub, href: portfolioData.social.github, label: 'GitHub', color: 'text-purple-400 border-purple-500/30 hover:border-purple-500/60' },
                  { icon: FiLinkedin, href: portfolioData.social.linkedin, label: 'LinkedIn', color: 'text-blue-400 border-blue-500/30 hover:border-blue-500/60' },
                  { icon: FiMail, href: `mailto:${portfolioData.social.email}`, label: 'Email', color: 'text-red-400 border-red-500/30 hover:border-red-500/60' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all transform hover:scale-110 hover:-translate-y-1 ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Terminal */}
            <motion.div 
              variants={itemVariants}
              className="relative lg:block hidden"
            >
              <Terminal />
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent-500/20 rounded-full blur-2xl" />
            </motion.div>
          </div>

          {/* Mobile Terminal - Shows below on small screens */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 lg:hidden"
          >
            <Terminal />
          </motion.div>

          {/* Bottom Stats Bar */}
          <motion.div 
            variants={itemVariants}
            className="mt-20 grid grid-cols-3 gap-8 py-8 border-t border-gray-800/50"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-400">3</div>
              <div className="text-sm text-gray-500">Internships</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-400">20+</div>
              <div className="text-sm text-gray-500">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-400">10+</div>
              <div className="text-sm text-gray-500">Technologies</div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Smooth transition wave */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-24 fill-background"
          preserveAspectRatio="none"
        >
          <path d="M0,50 C360,90 720,10 1440,50 L1440,100 L0,100 Z" opacity="0.5" />
          <path d="M0,60 C360,100 720,20 1440,60 L1440,100 L0,100 Z" opacity="0.7" />
          <path d="M0,70 C360,110 720,30 1440,70 L1440,100 L0,100 Z" />
        </svg>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </section>
  );
}