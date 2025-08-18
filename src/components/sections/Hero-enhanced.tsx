'use client';

import { motion, Variants } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';
import ParticleBackground from '@/components/effects/ParticleBackground';
import Terminal from '@/components/ui/Terminal';
import { useState } from 'react';

export default function HeroEnhanced() {
  const [isDownloading, setIsDownloading] = useState(false);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-indigo-900/20 z-0" />
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 container mx-auto px-6 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6"
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(99, 102, 241, 0.3)',
                '0 0 40px rgba(99, 102, 241, 0.5)',
                '0 0 20px rgba(99, 102, 241, 0.3)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="inline-block p-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
          >
            <div className="bg-background rounded-full px-6 py-2">
              <span className="text-sm font-medium gradient-text">
                Full-Stack Developer
              </span>
            </div>
          </motion.div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-bold mb-8 relative"
        >
          {/* Glass text effect */}
          <motion.span 
            className="relative inline-block"
            animate={{
              backgroundPosition: ['0% 50%', '50% 50%', '0% 50%'],
            }}
            transition={{
              duration: 8,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.6) 30%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.6) 70%, rgba(255,255,255,0.8) 100%)',
              backgroundSize: '150% 150%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 20px rgba(255,255,255,0.3)',
              filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.2))',
              WebkitTextStroke: '0.5px rgba(255,255,255,0.05)',
            }}
          >
            <span className="mr-4">Kazmain</span>
            <span>Shah</span>
          </motion.span>
          
          {/* Subtle glow effect */}
          <motion.div
            className="absolute inset-0 -z-10"
            animate={{
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div 
              className="h-full w-full blur-xl"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%)',
              }}
            />
          </motion.div>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <Terminal />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-10"
        >
          <motion.button
            onClick={handleResumeDownload}
            disabled={isDownloading}
            whileHover={!isDownloading ? { scale: 1.05 } : {}}
            whileTap={!isDownloading ? { scale: 0.95 } : {}}
            className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 disabled:from-primary-400 disabled:to-accent-400 text-white rounded-full font-medium flex items-center gap-2 hover-glow cursor-pointer disabled:cursor-not-allowed"
          >
            <FiDownload className={isDownloading ? 'animate-spin' : ''} />
            {isDownloading ? 'Downloading...' : 'Download Resume'}
          </motion.button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex gap-6 justify-center"
        >
          {[
            { icon: FiGithub, href: portfolioData.social.github },
            { icon: FiLinkedin, href: portfolioData.social.linkedin },
            { icon: FiMail, href: `mailto:${portfolioData.social.email}` },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass-effect rounded-full hover-glow"
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}