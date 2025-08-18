'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioData } from '@/data/portfolio';
import { FiCode, FiServer, FiDatabase, FiGitBranch, FiTarget, FiTrendingUp, FiShield, FiCalendar, FiClock } from 'react-icons/fi';
import { useState } from 'react';
import Image from 'next/image';

const skillCategories = [
  {
    icon: FiCode,
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: FiServer,
    title: 'Backend',
    skills: ['C++', 'Java', 'Python', 'Flask'],
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: FiDatabase,
    title: 'Database',
    skills: ['MongoDB', 'SQL', 'Redis', 'PostgreSQL'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: FiGitBranch,
    title: 'Tools',
    skills: ['Git', 'Docker', 'AWS', 'CI/CD'],
    color: 'from-pink-500 to-rose-500',
  },
];

export default function About() {
  const { ref, controls } = useScrollAnimation();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="about" className="py-20 md:py-20 pt-24 relative">
      {/* Smooth transition from hero */}
      <div className="absolute -top-20 left-0 right-0 h-40 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
      
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="container mx-auto px-6 relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">About Me</span>
          </h2>
        </motion.div>

        {/* Education and Certifications Row */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Education Column */}
          <motion.div variants={itemVariants}>
            <div className="glass-effect rounded-2xl p-6 h-full relative overflow-hidden">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Education</h3>
              <div className="space-y-4">
                {portfolioData.education.map((edu) => (
                  <motion.div 
                    key={edu.id} 
                    className="p-4 rounded-xl bg-gradient-to-r from-primary-500/5 to-accent-500/5 border border-primary-500/20"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-start gap-3">
                      {/* Illinois Logo */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-lg bg-gray-200/50 dark:bg-white/10 p-2 backdrop-blur-sm">
                          <Image
                            src="/images/illinois.png"
                            alt="University of Illinois"
                            width={56}
                            height={56}
                            className="object-contain w-full h-full"
                          />
                        </div>
                      </div>
                      
                      {/* Education Details */}
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-xs font-semibold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent mb-2">
                          {edu.field}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {edu.institution}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <FiCalendar className="w-3 h-3 text-primary-400" />
                            <span className="text-xs font-semibold text-primary-300">
                              {edu.current ? `Expected: ${edu.expectedGraduation}` : edu.graduation}
                            </span>
                          </span>
                          {edu.gpa && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20">
                              <FiTarget className="w-3 h-3 text-accent-400" />
                              <span className="text-xs font-semibold text-accent-300">GPA: {edu.gpa}</span>
                            </span>
                          )}
                        </div>
                        {edu.focus && (
                          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                            {edu.focus}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1">
                          {edu.current ? 
                            ['AI', 'Cloud Computing', 'Data Science'].map((skill, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 text-xs font-semibold rounded bg-primary-100 dark:bg-primary-500/20 border border-primary-300 dark:border-primary-500/30 text-primary-700 dark:text-primary-300"
                              >
                                {skill}
                              </span>
                            ))
                            :
                            ['CS', 'Economics', 'Data Analytics'].map((skill, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 text-xs font-semibold rounded bg-primary-100 dark:bg-primary-500/20 border border-primary-300 dark:border-primary-500/30 text-primary-700 dark:text-primary-300"
                              >
                                {skill}
                              </span>
                            ))
                          }
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div variants={itemVariants}>
            <div className="glass-effect rounded-2xl p-6 h-full relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <FiShield className="w-12 h-12 text-orange-500 opacity-10" />
              </div>
              <h3 className="text-2xl font-bold mb-6 gradient-text">Certifications</h3>
              
              <div className="space-y-4">
                {/* Cloud Practitioner Certification */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-gradient-to-r from-orange-500/5 to-yellow-500/5 border border-orange-500/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg bg-white dark:bg-white p-2 shadow-md">
                        <Image
                          src="/images/aws.png"
                          alt="AWS"
                          width={56}
                          height={56}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                        AWS Certified Cloud Practitioner
                      </h4>
                      <p className="text-xs text-orange-400 font-semibold mb-2">
                        Amazon Web Services
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20">
                          <FiCalendar className="w-3 h-3 text-orange-400" />
                          <span className="text-xs font-semibold text-orange-300">2024</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/20">
                          <FiShield className="w-3 h-3 text-green-400" />
                          <span className="text-xs font-semibold text-green-300">Active</span>
                        </span>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                        Foundational understanding of AWS Cloud concepts, services, security, architecture, and pricing.
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {['Cloud', 'Security', 'Architecture'].map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 text-xs font-semibold rounded bg-orange-100 dark:bg-orange-500/20 border border-orange-300 dark:border-orange-500/30 text-orange-700 dark:text-orange-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Solutions Architect Certification - In Progress */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-blue-500/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg bg-white dark:bg-white p-2 shadow-md">
                        <Image
                          src="/images/aws.png"
                          alt="AWS"
                          width={56}
                          height={56}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                        AWS Solutions Architect - Associate
                      </h4>
                      <p className="text-xs text-blue-400 font-semibold mb-2">
                        Amazon Web Services
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20">
                          <FiClock className="w-3 h-3 text-blue-400" />
                          <span className="text-xs font-semibold text-blue-300">In Progress</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                          <FiTarget className="w-3 h-3 text-purple-400" />
                          <span className="text-xs font-semibold text-purple-300">Target: 2025</span>
                        </span>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                        Advanced AWS services, architecting resilient and high-performing solutions on the cloud.
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {['EC2', 'S3', 'VPC', 'Lambda'].map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 text-xs font-semibold rounded bg-blue-100 dark:bg-blue-500/20 border border-blue-300 dark:border-blue-500/30 text-blue-700 dark:text-blue-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Career Interests Section */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold text-center mb-8 gradient-text">Career Interests</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* AI Engineer */}
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass-effect rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <FiTarget className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">AI Engineer</h4>
                    <p className="text-xs text-purple-400 font-medium">Machine Learning & LLMs</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-grow">
                  Deeply passionate about artificial intelligence and machine learning. Currently building AI-powered applications, 
                  implementing RAG systems with Supabase vector databases, and integrating OpenAI APIs. Experienced in prompt engineering, 
                  fine-tuning models, and deploying intelligent features that enhance user experiences.
                </p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 dark:text-gray-400">Key Projects:</div>
                  <div className="flex flex-wrap gap-1">
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-500/10 border border-purple-300 dark:border-purple-500/20 rounded text-purple-700 dark:text-purple-300 font-semibold hover:bg-purple-200 dark:hover:bg-purple-500/20 hover:border-purple-400 dark:hover:border-purple-500/40 transition-all cursor-pointer"
                    >
                      AI E-Commerce
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-500/10 border border-purple-300 dark:border-purple-500/20 rounded text-purple-700 dark:text-purple-300 font-semibold hover:bg-purple-200 dark:hover:bg-purple-500/20 hover:border-purple-400 dark:hover:border-purple-500/40 transition-all cursor-pointer"
                    >
                      Basketball Tracker
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-500/10 border border-purple-300 dark:border-purple-500/20 rounded text-purple-700 dark:text-purple-300 font-semibold hover:bg-purple-200 dark:hover:bg-purple-500/20 hover:border-purple-400 dark:hover:border-purple-500/40 transition-all cursor-pointer"
                    >
                      DALL-E Integration
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Software Development */}
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass-effect rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <FiCode className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">Software Development</h4>
                    <p className="text-xs text-blue-400 font-medium">Full-Stack Engineering</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-grow">
                  Building scalable web applications and APIs with modern frameworks like React, Next.js, C++, Java, and Python. 
                  Passionate about clean code, system architecture, and creating impactful user experiences.
                </p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 dark:text-gray-400">Key Projects:</div>
                  <div className="flex flex-wrap gap-1">
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20 rounded text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-200 dark:hover:bg-blue-500/20 hover:border-blue-400 dark:hover:border-blue-500/40 transition-all cursor-pointer"
                    >
                      PicksCity Platform
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20 rounded text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-200 dark:hover:bg-blue-500/20 hover:border-blue-400 dark:hover:border-blue-500/40 transition-all cursor-pointer"
                    >
                      XML Messaging Tool
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20 rounded text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-200 dark:hover:bg-blue-500/20 hover:border-blue-400 dark:hover:border-blue-500/40 transition-all cursor-pointer"
                    >
                      .NET Modernization
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Product Growth Analyst */}
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass-effect rounded-2xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                    <FiTrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">Product Growth Analyst</h4>
                    <p className="text-xs text-green-400 font-medium">Growth & Strategy</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-grow">
                  Driving product growth through data-driven insights, A/B testing, and user behavior analysis. 
                  Experience building features that directly impact business KPIs and user engagement metrics.
                </p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 dark:text-gray-400">Key Achievements:</div>
                  <div className="flex flex-wrap gap-1">
                    <motion.button
                      onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/20 rounded text-green-700 dark:text-green-300 font-semibold hover:bg-green-200 dark:hover:bg-green-500/20 hover:border-green-400 dark:hover:border-green-500/40 transition-all cursor-pointer"
                    >
                      75% User Growth
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/20 rounded text-green-700 dark:text-green-300 font-semibold hover:bg-green-200 dark:hover:bg-green-500/20 hover:border-green-400 dark:hover:border-green-500/40 transition-all cursor-pointer"
                    >
                      Subscription Platform
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/20 rounded text-green-700 dark:text-green-300 font-semibold hover:bg-green-200 dark:hover:bg-green-500/20 hover:border-green-400 dark:hover:border-green-500/40 transition-all cursor-pointer"
                    >
                      API Integration
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Data Analyst */}
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass-effect rounded-2xl p-6 border border-orange-500/20 hover:border-orange-500/40 transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center">
                    <FiDatabase className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">Data Analyst</h4>
                    <p className="text-xs text-orange-400 font-medium">Analytics & Insights</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-grow">
                  SQL and Python expertise for uncovering actionable insights. Proven track record of optimizing data flows, 
                  reducing query times by 50%, and building automated reporting systems.
                </p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 dark:text-gray-400">Key Achievements:</div>
                  <div className="flex flex-wrap gap-1">
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-orange-100 dark:bg-orange-500/10 border border-orange-300 dark:border-orange-500/20 rounded text-orange-700 dark:text-orange-300 font-semibold hover:bg-orange-200 dark:hover:bg-orange-500/20 hover:border-orange-400 dark:hover:border-orange-500/40 transition-all cursor-pointer"
                    >
                      Healthcare Analysis
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-orange-100 dark:bg-orange-500/10 border border-orange-300 dark:border-orange-500/20 rounded text-orange-700 dark:text-orange-300 font-semibold hover:bg-orange-200 dark:hover:bg-orange-500/20 hover:border-orange-400 dark:hover:border-orange-500/40 transition-all cursor-pointer"
                    >
                      50% Query Optimization
                    </motion.button>
                    <motion.button
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 text-xs bg-orange-100 dark:bg-orange-500/10 border border-orange-300 dark:border-orange-500/20 rounded text-orange-700 dark:text-orange-300 font-semibold hover:bg-orange-200 dark:hover:bg-orange-500/20 hover:border-orange-400 dark:hover:border-orange-500/40 transition-all cursor-pointer"
                    >
                      Dashboard Design
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-10 gradient-text">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl p-6 hover-glow cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} p-3 mb-4`}>
                  <category.icon className="w-full h-full text-white" />
                </div>
                <h4 className="font-semibold mb-3">{category.title}</h4>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      onHoverStart={() => setHoveredSkill(skill)}
                      onHoverEnd={() => setHoveredSkill(null)}
                      animate={{
                        x: hoveredSkill === skill ? 5 : 0,
                      }}
                      style={{
                        color: hoveredSkill === skill ? 'rgb(99, 102, 241)' : undefined,
                      }}
                      className="text-sm flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-current rounded-full" />
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">All Technologies</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {portfolioData.skills.technical.map((tech, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-full text-sm font-medium border border-primary-500/20 hover:border-primary-500/50 transition-all"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}