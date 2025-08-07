'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioData } from '@/data/portfolio';
import { FiBriefcase, FiCalendar, FiChevronRight, FiHome, FiAward, FiCode } from 'react-icons/fi';
import Image from 'next/image';

interface TimelineItemProps {
  experience: typeof portfolioData.experience[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}

function TimelineRow({ experience, index, isActive, onClick }: TimelineItemProps) {
  const isLeft = index % 2 === 0;
  
  // Map company names to images
  const companyImages: { [key: string]: string } = {
    "PicksCity": "/images/picksCity.png",
    "National Futures Association (NFA)": "/images/nfa.jpeg",
    "Medline Industries": "/images/Medline.png",
    "University of Illinois - ATLAS": "/images/Mosaic.jpeg",
    "Career Advancement Exchange": "/images/CAE.jpeg",
  };
  
  const companyImage = companyImages[experience.company];
  
  // Mobile layout - stack vertically
  const mobileLayout = (
    <div className="md:hidden space-y-4">
      <TimelineCard 
        experience={experience} 
        isActive={isActive} 
        onClick={onClick}
        companyImage={companyImage}
        align="left"
      />
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ExperienceDetails experience={experience} align="left" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  // Desktop layout - side by side
  const desktopLayout = (
    <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] gap-8 items-start">
      {/* Left Side */}
      <div>
        {isLeft ? (
          <TimelineCard 
            experience={experience} 
            isActive={isActive} 
            onClick={onClick}
            companyImage={companyImage}
            align="right"
          />
        ) : (
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <ExperienceDetails experience={experience} align="right" />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Center - Timeline Node */}
      <div className="relative z-10 flex justify-center">
        <motion.div
          whileHover={{ scale: 1.2 }}
          className={`w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all ${
            isActive 
              ? 'bg-gradient-to-r from-primary-500 to-accent-500 shadow-lg shadow-primary-500/50' 
              : 'glass-effect hover:shadow-md'
          }`}
          onClick={onClick}
        >
          <FiBriefcase className={`w-6 h-6 ${isActive ? 'text-white' : 'text-primary-500'}`} />
        </motion.div>
        
        {/* Pulsing ring for active item */}
        {isActive && (
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-full border-2 border-primary-500"
          />
        )}
      </div>

      {/* Right Side */}
      <div>
        {!isLeft ? (
          <TimelineCard 
            experience={experience} 
            isActive={isActive} 
            onClick={onClick}
            companyImage={companyImage}
            align="left"
          />
        ) : (
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
              >
                <ExperienceDetails experience={experience} align="left" />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {mobileLayout}
      {desktopLayout}
    </motion.div>
  );
}

function TimelineCard({ experience, isActive, onClick, companyImage, align }: {
  experience: typeof portfolioData.experience[0];
  isActive: boolean;
  onClick: () => void;
  companyImage?: string;
  align: 'left' | 'right';
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={onClick}
      className={`cursor-pointer rounded-2xl transition-all relative ${
        isActive 
          ? 'bg-gradient-to-br from-primary-500/10 via-background to-accent-500/10 shadow-2xl border-2 border-primary-500/50' 
          : 'glass-effect hover:shadow-xl hover:border-primary-500/30 border border-white/10'
      }`}
    >
      {/* Header Section with Company Logo */}
      <div className="p-6 pb-0">
        <div className={`flex items-start gap-4 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
          {/* Company Logo */}
          {companyImage ? (
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-xl bg-white p-1.5 shadow-md">
                <Image
                  src={companyImage}
                  alt={experience.company}
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>
          ) : (
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center backdrop-blur-sm">
                <FiHome className="w-7 h-7 text-primary-400" />
              </div>
            </div>
          )}
          
          {/* Title and Company */}
          <div className={`flex-1 ${align === 'right' ? 'md:text-right' : ''}`}>
            <h3 className="text-2xl font-bold text-white leading-tight mb-1">
              {experience.position}
            </h3>
            <p className="text-lg font-medium text-transparent bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text">
              {experience.company}
            </p>
          </div>
        </div>

        {/* Metadata Pills */}
        <div className={`flex flex-wrap items-center gap-3 mt-4 ${align === 'right' ? 'md:justify-end' : ''}`}>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20">
            <FiBriefcase className="w-3.5 h-3.5 text-primary-400" />
            <span className="text-xs font-semibold text-primary-300">{experience.type}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20">
            <FiCalendar className="w-3.5 h-3.5 text-accent-400" />
            <span className="text-xs font-semibold text-accent-300">{experience.period}</span>
          </div>
        </div>
      </div>
      
      {/* Description Section */}
      <div className="p-6 pt-4">
        <p className={`text-base text-gray-300 leading-relaxed mb-4 ${align === 'right' ? 'md:text-right' : ''}`}>
          {experience.responsibilities?.[0]?.length > 150 
            ? experience.responsibilities[0].substring(0, 150) + '...' 
            : experience.responsibilities?.[0] || ''}
        </p>
        
        {/* Tech Stack Preview with Better Design */}
        <div className="mb-4">
          <div className={`flex flex-wrap gap-2 ${align === 'right' ? 'md:justify-end' : ''}`}>
            {experience.technologies.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-background/50 border border-primary-500/20 text-gray-300 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
            {experience.technologies.length > 4 && (
              <span className="px-3 py-1.5 text-xs font-medium text-gray-500">
                +{experience.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>
        
        {/* Action Button */}
        <div className={`flex items-center ${align === 'right' ? 'md:justify-end' : ''}`}>
          <motion.button
            whileHover={{ x: 4 }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
          >
            <span>{isActive ? 'Hide details' : 'View full details'}</span>
            <motion.div
              animate={{ rotate: isActive ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiChevronRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function ExperienceDetails({ experience, align }: { 
  experience: typeof portfolioData.experience[0];
  align: 'left' | 'right';
}) {
  return (
    <motion.div 
      className="rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500/5 via-background to-accent-500/5 border border-primary-500/20"
      initial={{ scale: 0.95 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="p-6 pb-0">
        <div className={`flex items-center gap-2 mb-4 ${align === 'right' ? 'md:justify-end' : ''}`}>
          <FiAward className="w-5 h-5 text-primary-400" />
          <h4 className="text-xl font-bold text-transparent bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text">
            Key Achievements & Impact
          </h4>
        </div>
      </div>
      
      {/* Achievements List */}
      <div className="px-6 pb-6">
        <ul className="space-y-3">
          {experience.responsibilities.map((achievement, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: align === 'right' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex items-start gap-3 ${align === 'right' ? 'md:flex-row-reverse md:text-right' : ''}`}
            >
              <div className="flex-shrink-0 mt-1.5">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {achievement}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
      
      {/* Tech Stack Section */}
      <div className="px-6 pb-6 pt-0">
        <div className={`flex items-center gap-2 mb-3 ${align === 'right' ? 'md:justify-end' : ''}`}>
          <FiCode className="w-4 h-4 text-accent-400" />
          <h5 className="text-sm font-semibold text-accent-400 uppercase tracking-wide">
            Technology Stack
          </h5>
        </div>
        <div className={`flex flex-wrap gap-2 ${align === 'right' ? 'md:justify-end' : ''}`}>
          {experience.technologies.map((tech, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/30 text-gray-200 hover:border-primary-500/50 transition-all cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
      
      {/* Impact Metrics if available */}
      {experience.responsibilities.some(r => r.includes('%') || r.includes('$')) && (
        <div className="px-6 pb-6 pt-0">
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20">
            <p className={`text-sm font-semibold text-primary-300 mb-1 ${align === 'right' ? 'md:text-right' : ''}`}>
              Quantifiable Impact
            </p>
            <div className={`flex flex-wrap gap-4 ${align === 'right' ? 'md:justify-end' : ''}`}>
              {experience.responsibilities
                .filter(r => r.includes('%') || r.includes('$') || r.includes('+'))
                .map((metric, idx) => {
                  const match = metric.match(/(\d+[%$+]|\$[\d,]+\+?|\d+\+)/);
                  if (match) {
                    return (
                      <div key={idx} className="text-center">
                        <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text">
                          {match[0]}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {metric.includes('time') ? 'Time Saved' : 
                           metric.includes('sales') ? 'Revenue' :
                           metric.includes('query') ? 'Performance' :
                           metric.includes('sites') ? 'Projects' : 'Impact'}
                        </p>
                      </div>
                    );
                  }
                  return null;
                })}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function ExperienceTimeline() {
  const { ref, controls } = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });
  
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/5 to-transparent" />
      
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="container mx-auto px-6 relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
              <FiBriefcase className="w-10 h-10 text-primary-400" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Professional Journey</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Explore my career progression and the impact I&apos;ve made at each organization
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative max-w-6xl mx-auto">
          {/* Timeline Line - Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary-500/20 to-transparent -translate-x-1/2 hidden md:block">
            <motion.div
              className="w-full bg-gradient-to-b from-primary-500 to-accent-500"
              style={{ height: lineHeight }}
            />
          </div>
          
          {/* Mobile Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary-500/20 to-transparent md:hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-primary-500 to-accent-500"
              style={{ height: lineHeight }}
            />
          </div>
          
          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {portfolioData.experience.map((exp, index) => (
              <TimelineRow
                key={exp.id}
                experience={exp}
                index={index}
                isActive={activeIndex === index}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}