'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioData } from '@/data/portfolio';
import { FiCalendar, FiMapPin, FiTrendingUp, FiUsers, FiTarget, FiZap, FiArrowRight, FiX, FiCode } from 'react-icons/fi';
import Image from 'next/image';

// Create unique impact summaries for each experience
const getImpactSummary = (company: string): string => {
  const impactMap: { [key: string]: string } = {
    "PicksCity": "Transformed a sports insights platform into a subscription marketplace, driving 75% user engagement growth through innovative data visualization and real-time tracking systems.",
    "National Futures Association (NFA)": "Modernized legacy systems by migrating ASP.NET to .NET Core, while automating compliance workflows to save 20+ weekly hours through strategic implementations.",
    "Medline Industries": "Built critical warehouse infrastructure tools that accelerated error resolution by 60% and optimized data flows for 50,000+ daily transactions.",
    "Career Advancement Exchange": "Led a 5-person team to deliver 20+ client websites, achieving 25% faster delivery times while improving client satisfaction by 30%.",
    "University of Illinois Urbana-Champaign": "Delivered exceptional IT support with 98% first-call resolution rate, maintaining critical academic infrastructure for 500+ faculty members."
  };
  return impactMap[company] || "";
};

// Create a chronological journey
const experienceJourney = portfolioData.experience
  .sort((a, b) => {
    // Sort by start year (extract from period)
    const yearA = parseInt(a.period.split(' ')[0].split('/')[1] || a.period.split(' ')[0]);
    const yearB = parseInt(b.period.split(' ')[0].split('/')[1] || b.period.split(' ')[0]);
    return yearA - yearB;
  })
  .map((exp, index) => ({
    ...exp,
    step: index + 1,
    year: exp.period.split(' - ')[0],
    status: exp.period.includes('Present') ? 'current' : 'completed',
    impact: getImpactSummary(exp.company),
  }));

function ExperienceCard({ experience, isActive, onClick, step, isAnyActive }: {
  experience: typeof experienceJourney[0];
  isActive: boolean;
  onClick: () => void;
  step: number;
  isAnyActive: boolean;
}) {
  const companyImages: { [key: string]: string } = {
    "PicksCity": "/images/picksCity.png",
    "National Futures Association (NFA)": "/images/nfa.jpeg",
    "Medline Industries": "/images/Medline.png",
    "University of Illinois Urbana-Champaign": "/images/illinois.png",
    "Career Advancement Exchange": "/images/CAE.jpeg",
  };

  // Animation variants for smoother transitions
  const cardVariants = {
    normal: {
      scale: 1,
      opacity: 1,
      zIndex: 10,
      transition: { duration: 0.4, ease: "easeInOut" }
    },
    dimmed: {
      scale: 0.98,
      opacity: 0.4,
      zIndex: 5,
      transition: { duration: 0.4, ease: "easeInOut" }
    },
    expanded: {
      scale: 1,
      opacity: 1,
      zIndex: 20,
      transition: { duration: 0.4, ease: "easeInOut", delay: 0.1 }
    }
  };

  const contentVariants = {
    collapsed: {
      height: "auto",
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    expanded: {
      height: "auto",
      transition: { duration: 0.5, ease: "easeInOut", delay: 0.2 }
    }
  };

  return (
    <motion.div
      className={`relative ${
        isActive 
          ? 'col-span-full' // Full width when active
          : 'col-span-1' // Normal grid item
      }`}
      layoutId={`experience-container-${experience.id}`}
      initial={false}
      animate={
        isActive 
          ? "expanded" 
          : isAnyActive 
            ? "dimmed" 
            : "normal"
      }
      variants={cardVariants}
      style={{ 
        transformOrigin: "center center"
      }}
    >
      <motion.div
        className="cursor-pointer"
        onClick={onClick}
        whileHover={!isActive ? { 
          scale: 1.02, 
          y: -4,
          transition: { duration: 0.2 } 
        } : {}}
        layoutId={`experience-card-${experience.id}`}
      >
        {/* Step Number / Close Button */}
        <motion.div 
          className={`absolute -top-4 z-30 w-8 h-8 flex items-center justify-center text-sm font-bold ${
            isActive
              ? 'bg-red-500/90 hover:bg-red-500 text-white cursor-pointer right-4'
              : experience.status === 'current' 
                ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white animate-pulse left-4' 
                : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white left-4'
          }`}
          whileHover={isActive ? { scale: 1.1 } : {}}
          whileTap={isActive ? { scale: 0.95 } : {}}
          layoutId={`experience-step-${experience.id}`}
          animate={{
            x: isActive ? 0 : 0,
            transition: { duration: 0.3, ease: "easeInOut" }
          }}
        >
          {isActive ? <FiX /> : experience.status === 'current' ? '★' : step}
        </motion.div>

        {/* Main Card */}
        <motion.div 
          className={`relative overflow-hidden ${
            isActive 
              ? 'bg-gradient-to-br from-primary-500/15 via-background to-accent-500/15 border-2 border-primary-500/60 shadow-2xl shadow-primary-500/30' 
              : 'glass-effect border border-white/10 hover:border-primary-500/30'
          }`}
          layoutId={`experience-bg-${experience.id}`}
          animate={{
            borderColor: isActive ? 'rgba(99, 102, 241, 0.6)' : 'rgba(255, 255, 255, 0.1)',
            transition: { duration: 0.4, ease: "easeInOut" }
          }}
        >
          
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500 to-accent-500 blur-3xl transform translate-x-16 -translate-y-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent-500 to-primary-500 blur-2xl transform -translate-x-12 translate-y-12" />
          </div>

          <motion.div 
            className="relative z-10"
            variants={contentVariants}
            animate={isActive ? "expanded" : "collapsed"}
            layoutId={`experience-content-${experience.id}`}
          >
            {!isActive ? (
              // PREVIEW CARD LAYOUT - Clean and Focused
              <div className="p-6 bg-gradient-to-r from-white/5 via-white/3 to-white/5 border border-white/10 hover:border-primary-500/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  {/* Company Header */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {companyImages[experience.company] && (
                      <motion.div 
                        className="flex-shrink-0 w-16 h-16 bg-white/95 p-2.5 shadow-lg"
                        layoutId={`experience-logo-${experience.id}`}
                      >
                        <Image
                          src={companyImages[experience.company]}
                          alt={experience.company}
                          width={44}
                          height={44}
                          className="object-contain w-full h-full"
                        />
                      </motion.div>
                    )}
                    <div className="flex-1 min-w-0">
                      <motion.h3 
                        className="font-bold text-xl text-white mb-1 leading-tight"
                        layoutId={`experience-title-${experience.id}`}
                      >
                        {experience.position}
                      </motion.h3>
                      <motion.p 
                        className="text-primary-400 font-semibold text-base mb-2"
                        layoutId={`experience-company-${experience.id}`}
                      >
                        {experience.company}
                      </motion.p>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <FiCalendar className="w-4 h-4" />
                          <span>{experience.period}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <FiUsers className="w-4 h-4" />
                          <span>{experience.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <motion.div 
                    className="flex-shrink-0"
                    layoutId={`experience-year-${experience.id}`}
                  >
                    <div className={`px-4 py-2 text-center ${
                      experience.status === 'current'
                        ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                        : 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
                    }`}>
                      <div className="text-lg font-bold">{experience.year}</div>
                      {experience.status === 'current' && (
                        <div className="text-xs opacity-80">Current</div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Key Technologies Preview */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <FiCode className="w-4 h-4 text-accent-400" />
                    <h4 className="text-sm font-semibold text-accent-300">Key Technologies</h4>
                    <span className="text-xs text-gray-500 bg-white/10 px-2 py-1 rounded-full">
                      {experience.technologies.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.slice(0, 6).map((tech, idx) => (
                      <motion.span
                        key={tech}
                        layoutId={`tech-${experience.id}-${tech}`}
                        className="px-3 py-1.5 text-sm font-medium bg-gradient-to-r from-white/10 to-white/5 text-gray-300 border border-white/15"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {experience.technologies.length > 6 && (
                      <span className="px-3 py-1.5 text-sm font-medium text-gray-500 bg-white/5 border border-white/10">
                        +{experience.technologies.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-primary-400 text-sm font-semibold">
                    <FiArrowRight className="w-4 h-4" />
                    <span>Click to view full experience</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{experience.responsibilities.length} achievements</span>
                    <span>•</span>
                    <span>Step {step} of {experienceJourney.length}</span>
                  </div>
                </div>
              </div>
            ) : (
              // EXPANDED CARD LAYOUT - Compact Horizontal Design
              <div className="p-6">
                {/* Expanded Header - Same as preview but larger */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/20">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {companyImages[experience.company] && (
                      <motion.div 
                        className="flex-shrink-0 w-16 h-16 bg-white/95 p-2.5 shadow-lg"
                        layoutId={`experience-logo-${experience.id}`}
                      >
                        <Image
                          src={companyImages[experience.company]}
                          alt={experience.company}
                          width={44}
                          height={44}
                          className="object-contain w-full h-full"
                        />
                      </motion.div>
                    )}
                    <div className="flex-1 min-w-0">
                      <motion.h3 
                        className="font-bold text-2xl text-white mb-1 leading-tight"
                        layoutId={`experience-title-${experience.id}`}
                      >
                        {experience.position}
                      </motion.h3>
                      <motion.p 
                        className="text-primary-400 font-semibold text-lg mb-2"
                        layoutId={`experience-company-${experience.id}`}
                      >
                        {experience.company}
                      </motion.p>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <FiCalendar className="w-4 h-4" />
                          <span>{experience.period}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <FiUsers className="w-4 h-4" />
                          <span>{experience.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <motion.div 
                    className="flex-shrink-0"
                    layoutId={`experience-year-${experience.id}`}
                  >
                    <div className={`px-4 py-2 text-center ${
                      experience.status === 'current'
                        ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                        : 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
                    }`}>
                      <div className="text-lg font-bold">{experience.year}</div>
                      {experience.status === 'current' && (
                        <div className="text-xs opacity-80">Current</div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Compact Content Grid - Single Row */}
                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
                  
                  {/* Primary Impact - Left */}
                  <motion.div 
                    className="lg:col-span-1 p-4 bg-gradient-to-br from-primary-500/15 to-accent-500/10 border border-primary-500/30"
                    layoutId={`experience-impact-${experience.id}`}
                  >
                    <div className="flex items-start gap-3">
                      <FiTarget className="w-5 h-5 text-primary-300 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-primary-200 mb-2 uppercase tracking-wide">Primary Impact</h4>
                        <motion.p 
                          className="text-sm text-gray-200 leading-relaxed"
                          layoutId={`experience-impact-text-${experience.id}`}
                        >
                          {experience.impact}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Technologies - Center */}
                  <motion.div className="lg:col-span-1" layout="position">
                    <div className="flex items-center gap-2 mb-3">
                      <FiCode className="w-4 h-4 text-accent-400" />
                      <h4 className="text-sm font-semibold text-accent-300 uppercase tracking-wide">Technology Stack</h4>
                      <span className="text-xs text-gray-500 bg-white/10 px-2 py-1">
                        {experience.technologies.length}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {experience.technologies.map((tech, idx) => (
                        <motion.span
                          key={tech}
                          layoutId={`tech-${experience.id}-${tech}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            transition: { delay: 0.1 + (idx * 0.02) }
                          }}
                          className="px-2.5 py-1.5 text-xs font-medium bg-gradient-to-r from-accent-500/25 to-accent-400/20 text-accent-200 border border-accent-500/40"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Metrics - Right */}
                  {experience.responsibilities.some(r => r.match(/\d+[%+]|\$[\d,]+|[\d,]+\+/)) && (
                    <motion.div
                      className="lg:col-span-1 p-4 bg-gradient-to-r from-green-500/10 to-blue-500/8 border border-green-500/25"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: 0.3, duration: 0.4 }
                      }}
                    >
                      <h5 className="text-sm font-semibold text-green-400 mb-3 flex items-center gap-2 uppercase tracking-wide">
                        <FiTrendingUp className="w-4 h-4" />
                        Impact Metrics
                      </h5>
                      <div className="grid grid-cols-2 gap-3">
                        {(() => {
                          const metricsFound = new Set();
                          const labelsUsed = new Set();
                          const metrics = [];
                          
                          experience.responsibilities.forEach((responsibility, respIdx) => {
                            const matches = responsibility.matchAll(/(\d{1,3}(?:,\d{3})*\+|\d+%|\$[\d,]+\+?|[\d.]+%)/g);
                            for (const match of matches) {
                              const metricValue = match[0];
                              if (!metricsFound.has(metricValue) && metrics.length < 4) {
                                metricsFound.add(metricValue);
                                
                                // Determine the label based on context - more specific matching
                                let label = 'Impact';
                                const lowerResp = responsibility.toLowerCase();
                                
                                // Priority order for label assignment to avoid duplicates
                                if (lowerResp.includes('engagement') && !labelsUsed.has('Engagement')) {
                                  label = 'Engagement';
                                } else if (lowerResp.includes('accuracy') && !labelsUsed.has('Accuracy')) {
                                  label = 'Accuracy';
                                } else if ((lowerResp.includes('api call') || lowerResp.includes('api calls')) && !labelsUsed.has('API Volume')) {
                                  label = 'API Volume';
                                } else if ((lowerResp.includes('concurrent') || lowerResp.includes('users')) && !labelsUsed.has('User Scale')) {
                                  label = 'User Scale';
                                } else if ((lowerResp.includes('time') || lowerResp.includes('hours')) && !labelsUsed.has('Time Saved')) {
                                  label = 'Time Saved';
                                } else if ((lowerResp.includes('record') || lowerResp.includes('compliance')) && !labelsUsed.has('Data Scale')) {
                                  label = 'Data Scale';
                                } else if ((lowerResp.includes('speed') || lowerResp.includes('faster')) && !labelsUsed.has('Speed Boost')) {
                                  label = 'Speed Boost';
                                } else if ((lowerResp.includes('cost') || metricValue.includes('$')) && !labelsUsed.has('Cost Savings')) {
                                  label = 'Cost Savings';
                                } else if ((lowerResp.includes('resolution') || lowerResp.includes('error')) && !labelsUsed.has('Resolution')) {
                                  label = 'Resolution';
                                } else if ((lowerResp.includes('transaction') || lowerResp.includes('process')) && !labelsUsed.has('Throughput')) {
                                  label = 'Throughput';
                                } else if ((lowerResp.includes('query') || lowerResp.includes('downtime')) && !labelsUsed.has('Performance')) {
                                  label = 'Performance';
                                } else if ((lowerResp.includes('adoption') || lowerResp.includes('operator')) && !labelsUsed.has('Adoption Rate')) {
                                  label = 'Adoption Rate';
                                } else if ((lowerResp.includes('project') || lowerResp.includes('sites')) && !labelsUsed.has('Projects')) {
                                  label = 'Projects';
                                } else if ((lowerResp.includes('deliver') || lowerResp.includes('deployment')) && !labelsUsed.has('Delivery')) {
                                  label = 'Delivery';
                                } else if (lowerResp.includes('satisfaction') && !labelsUsed.has('Satisfaction')) {
                                  label = 'Satisfaction';
                                } else if (lowerResp.includes('uptime') && !labelsUsed.has('Uptime')) {
                                  label = 'Uptime';
                                } else if (lowerResp.includes('issue') && !labelsUsed.has('Issues Fixed')) {
                                  label = 'Issues Fixed';
                                } else if (lowerResp.includes('professor') && !labelsUsed.has('Faculty Served')) {
                                  label = 'Faculty Served';
                                } else if (lowerResp.includes('workflow') && !labelsUsed.has('Efficiency')) {
                                  label = 'Efficiency';
                                } else if (lowerResp.includes('infrastructure') && !labelsUsed.has('Infrastructure')) {
                                  label = 'Infrastructure';
                                } else if (lowerResp.includes('team') && !labelsUsed.has('Team Size')) {
                                  label = 'Team Size';
                                } else if (lowerResp.includes('daily') && !labelsUsed.has('Daily Volume')) {
                                  label = 'Daily Volume';
                                } else if (lowerResp.includes('weekly') && !labelsUsed.has('Weekly Impact')) {
                                  label = 'Weekly Impact';
                                } else if (lowerResp.includes('monthly') && !labelsUsed.has('Monthly Impact')) {
                                  label = 'Monthly Impact';
                                } else if (lowerResp.includes('reduc') && !labelsUsed.has('Reduction')) {
                                  label = 'Reduction';
                                } else if (lowerResp.includes('improv') && !labelsUsed.has('Improvement')) {
                                  label = 'Improvement';
                                } else if (lowerResp.includes('optim') && !labelsUsed.has('Optimization')) {
                                  label = 'Optimization';
                                } else if (lowerResp.includes('automat') && !labelsUsed.has('Automation')) {
                                  label = 'Automation';
                                } else if (lowerResp.includes('client') && !labelsUsed.has('Client Impact')) {
                                  label = 'Client Impact';
                                } else if (lowerResp.includes('website') && !labelsUsed.has('Websites Built')) {
                                  label = 'Websites Built';
                                } else if (lowerResp.includes('ticket') && !labelsUsed.has('Tickets Resolved')) {
                                  label = 'Tickets Resolved';
                                } else if (lowerResp.includes('call') && !labelsUsed.has('Call Resolution')) {
                                  label = 'Call Resolution';
                                } else if (lowerResp.includes('subscription') && !labelsUsed.has('Subscriptions')) {
                                  label = 'Subscriptions';
                                } else if (lowerResp.includes('track') && !labelsUsed.has('Tracking')) {
                                  label = 'Tracking';
                                } else {
                                  // Better fallback labels based on metric type
                                  if (metricValue.includes('%')) {
                                    const percentFallbacks = ['Efficiency', 'Growth', 'Improvement', 'Performance'];
                                    for (const fallback of percentFallbacks) {
                                      if (!labelsUsed.has(fallback)) {
                                        label = fallback;
                                        break;
                                      }
                                    }
                                  } else if (metricValue.includes('$')) {
                                    const moneyFallbacks = ['Savings', 'Revenue', 'Value', 'Budget Impact'];
                                    for (const fallback of moneyFallbacks) {
                                      if (!labelsUsed.has(fallback)) {
                                        label = fallback;
                                        break;
                                      }
                                    }
                                  } else {
                                    const numberFallbacks = ['Volume', 'Count', 'Total', 'Quantity'];
                                    for (const fallback of numberFallbacks) {
                                      if (!labelsUsed.has(fallback)) {
                                        label = fallback;
                                        break;
                                      }
                                    }
                                  }
                                }
                                
                                if (!labelsUsed.has(label)) {
                                  labelsUsed.add(label);
                                  metrics.push({ value: metricValue, label });
                                }
                              }
                            }
                          });
                          
                          return metrics.map((metric, idx) => (
                            <motion.div 
                              key={idx} 
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ 
                                opacity: 1, 
                                scale: 1,
                                transition: { 
                                  delay: 0.4 + (idx * 0.1),
                                  duration: 0.3
                                }
                              }}
                              className="text-center"
                            >
                              <p className="text-lg font-bold text-green-400">
                                {metric.value}
                              </p>
                              <p className="text-xs text-gray-400">
                                {metric.label}
                              </p>
                            </motion.div>
                          ));
                        })()}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {/* Expanded Content - Achievements Section */}
            <AnimatePresence mode="wait">
              {isActive && (
                <motion.div
                  key="expanded-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ 
                    opacity: 1, 
                    height: "auto",
                    transition: { 
                      opacity: { delay: 0.3, duration: 0.4 },
                      height: { delay: 0.2, duration: 0.5, ease: "easeInOut" }
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    height: 0,
                    transition: { 
                      opacity: { duration: 0.2 },
                      height: { duration: 0.3, ease: "easeInOut" }
                    }
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 pb-4 px-6 border-t border-white/10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        transition: { delay: 0.4, duration: 0.4 }
                      }}
                    >
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <FiZap className="w-5 h-5 text-primary-400" />
                        Key Achievements & Responsibilities
                      </h4>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        {experience.responsibilities.map((resp, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ 
                              opacity: 1, 
                              x: 0,
                              transition: { 
                                delay: 0.5 + (idx * 0.05),
                                duration: 0.3
                              }
                            }}
                            className="flex items-start gap-3 p-3 bg-white/5 border border-white/10 rounded"
                          >
                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mt-2 flex-shrink-0" />
                            <p className="text-sm text-gray-300 leading-relaxed break-words">{resp}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function ExperienceJourney() {
  const { ref, controls } = useScrollAnimation();
  const [activeExperience, setActiveExperience] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="container mx-auto px-6 relative z-10"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Experience Cards Stack */}
        <LayoutGroup>
          <motion.div 
            ref={scrollRef}
            className="flex flex-col gap-6 max-w-7xl mx-auto"
            layout
          >
            {experienceJourney.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                step={experience.step}
                isActive={activeExperience === experience.id}
                isAnyActive={activeExperience !== null}
                onClick={() => setActiveExperience(activeExperience === experience.id ? null : experience.id)}
              />
            ))}
          </motion.div>
        </LayoutGroup>

      </motion.div>
    </section>
  );
}