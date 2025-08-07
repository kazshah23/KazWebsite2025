'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioData } from '@/data/portfolio';
import { FiCode, FiTrendingUp, FiDatabase, FiBriefcase, FiAward, FiChevronRight, FiMapPin } from 'react-icons/fi';
import { IconType } from 'react-icons';
import Image from 'next/image';

interface SkillCategory {
  id: string;
  title: string;
  icon: IconType;
  color: string;
  gradient: string;
  experiences: typeof portfolioData.experience;
}

// Categorize experiences by career interests
const skillCategories: SkillCategory[] = [
  {
    id: 'development',
    title: 'Software Development',
    icon: FiCode,
    color: 'blue',
    gradient: 'from-blue-500 to-purple-500',
    experiences: portfolioData.experience.filter(exp => 
      exp.company === 'PicksCity' || 
      exp.company === 'Career Advancement Exchange' ||
      exp.company === 'Medline Industries'
    )
  },
  {
    id: 'product-growth',
    title: 'Product Growth',
    icon: FiTrendingUp,
    color: 'green',
    gradient: 'from-green-500 to-teal-500',
    experiences: portfolioData.experience.filter(exp => 
      exp.company === 'PicksCity' || 
      exp.company === 'Career Advancement Exchange'
    )
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    icon: FiDatabase,
    color: 'orange',
    gradient: 'from-orange-500 to-red-500',
    experiences: portfolioData.experience.filter(exp => 
      exp.company === 'National Futures Association (NFA)' || 
      exp.company === 'Medline Industries' ||
      exp.company === 'University of Illinois - ATLAS'
    )
  }
];

function SkillEvolutionCard({ category }: { category: SkillCategory }) {
  const [activeExperience, setActiveExperience] = useState<number | null>(null);
  
  const companyImages: { [key: string]: string } = {
    "PicksCity": "/images/picksCity.png",
    "National Futures Association (NFA)": "/images/nfa.jpeg",
    "Medline Industries": "/images/Medline.png",
    "University of Illinois - ATLAS": "/images/Mosaic.jpeg",
    "Career Advancement Exchange": "/images/CAE.jpeg",
  };

  const colorClasses = {
    blue: {
      bg: 'from-blue-500/5 to-purple-500/5',
      border: 'border-blue-500/20',
      hoverBorder: 'hover:border-blue-500/40',
      text: 'text-blue-400',
      accent: 'bg-blue-500/10',
      pill: 'bg-blue-500/20 text-blue-300',
    },
    green: {
      bg: 'from-green-500/5 to-teal-500/5',
      border: 'border-green-500/20',
      hoverBorder: 'hover:border-green-500/40',
      text: 'text-green-400',
      accent: 'bg-green-500/10',
      pill: 'bg-green-500/20 text-green-300',
    },
    orange: {
      bg: 'from-orange-500/5 to-red-500/5',
      border: 'border-orange-500/20',
      hoverBorder: 'hover:border-orange-500/40',
      text: 'text-orange-400',
      accent: 'bg-orange-500/10',
      pill: 'bg-orange-500/20 text-orange-300',
    }
  };

  const colors = colorClasses[category.color as keyof typeof colorClasses];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`glass-effect rounded-2xl p-6 border ${colors.border} ${colors.hoverBorder} transition-all relative overflow-hidden`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-50`} />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${category.gradient} p-3 flex items-center justify-center`}>
            <category.icon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{category.title}</h3>
            <p className={`text-sm ${colors.text} font-medium`}>
              {category.experiences.length} Relevant Experience{category.experiences.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-4">
          {category.experiences.map((experience) => (
            <motion.div
              key={experience.id}
              className={`relative p-4 rounded-xl bg-gradient-to-r ${colors.bg} border ${colors.border} ${colors.hoverBorder} transition-all cursor-pointer`}
              whileHover={{ scale: 1.02, y: -2 }}
              onClick={() => setActiveExperience(activeExperience === experience.id ? null : experience.id)}
            >
              {/* Company Info */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {companyImages[experience.company] && (
                    <div className="w-10 h-10 rounded-lg bg-white p-1.5 shadow-md">
                      <Image
                        src={companyImages[experience.company]}
                        alt={experience.company}
                        width={32}
                        height={32}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-white text-sm">{experience.position}</h4>
                    <p className={`text-xs ${colors.text} font-medium`}>{experience.company}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: activeExperience === experience.id ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiChevronRight className={`w-4 h-4 ${colors.text}`} />
                </motion.div>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors.pill}`}>
                  {experience.period.split(' - ')[0]}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors.pill}`}>
                  {experience.type}
                </span>
              </div>

              {/* Key Achievement Preview */}
              <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                {experience.responsibilities[0]?.length > 100 
                  ? experience.responsibilities[0].substring(0, 100) + '...'
                  : experience.responsibilities[0]}
              </p>

              {/* Expanded Details */}
              <AnimatePresence>
                {activeExperience === experience.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-white/10"
                  >
                    {/* All Responsibilities */}
                    <div className="space-y-2 mb-4">
                      <h5 className={`text-sm font-semibold ${colors.text} flex items-center gap-2`}>
                        <FiAward className="w-4 h-4" />
                        Key Achievements
                      </h5>
                      {experience.responsibilities.map((responsibility, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.accent} mt-2 flex-shrink-0`} />
                          <p className="text-xs text-gray-300 leading-relaxed">{responsibility}</p>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 className={`text-sm font-semibold ${colors.text} mb-2`}>Technologies Used</h5>
                      <div className="flex flex-wrap gap-1">
                        {experience.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className={`px-2 py-1 text-xs font-medium rounded ${colors.accent} text-gray-300 border ${colors.border}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Impact Metrics */}
                    {experience.responsibilities.some(r => r.includes('%') || r.includes('$') || r.includes('+')) && (
                      <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-white/5 to-white/10 border border-white/10">
                        <h5 className={`text-sm font-semibold ${colors.text} mb-2`}>Quantifiable Impact</h5>
                        <div className="flex flex-wrap gap-3">
                          {experience.responsibilities
                            .filter(r => r.includes('%') || r.includes('$') || r.includes('+'))
                            .map((metric, idx) => {
                              const match = metric.match(/(\\d+[%$+]|\\$[\\d,]+\\+?|\\d+\\+)/);
                              if (match) {
                                return (
                                  <div key={idx} className="text-center">
                                    <p className={`text-lg font-bold ${colors.text}`}>
                                      {match[0]}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                      {metric.includes('time') ? 'Time Saved' :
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
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Skill Progression Indicator */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Skill Evolution</span>
            <span className={`${colors.text} font-medium`}>
              {Math.round((category.experiences.length / portfolioData.experience.length) * 100)}% of roles
            </span>
          </div>
          <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(category.experiences.length / portfolioData.experience.length) * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`h-full bg-gradient-to-r ${category.gradient}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSkillsMatrix() {
  const { ref, controls } = useScrollAnimation();
  const timelineRef = useRef<HTMLDivElement>(null);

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
            <span className="gradient-text">Skills Evolution Matrix</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Explore how my professional experiences align with my core career interests and contributed to my skill development
          </p>
        </motion.div>

        <div ref={timelineRef} className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category) => (
            <SkillEvolutionCard key={category.id} category={category} />
          ))}
        </div>

        {/* Career Journey Summary */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto border border-primary-500/20">
            <div className="flex items-center justify-center gap-3 mb-6">
              <FiMapPin className="w-6 h-6 text-primary-400" />
              <h3 className="text-2xl font-bold gradient-text">Career Journey Overview</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400 mb-2">
                  {portfolioData.experience.length}
                </div>
                <p className="text-sm text-gray-400">Professional Roles</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-400 mb-2">
                  {new Set(portfolioData.experience.flatMap(exp => exp.technologies)).size}
                </div>
                <p className="text-sm text-gray-400">Technologies Mastered</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">3</div>
                <p className="text-sm text-gray-400">Career Focus Areas</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}