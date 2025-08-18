'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioData } from '@/data/portfolio';
import { FiGithub, FiExternalLink, FiCode, FiStar, FiLayers, FiCpu, FiPackage, FiShoppingCart, FiMapPin, FiGrid, FiImage, FiLink, FiTarget, FiTrendingUp, FiActivity, FiRefreshCw } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI/ML' },
  { id: 'data', label: 'Data Analytics' },
  { id: 'systems', label: 'Product/Systems' },
  { id: 'algorithms', label: 'Algorithms' },
  { id: 'data-structures', label: 'Data Structures' },
];

// Get unique icon for each project based on its title or category
const getProjectIcon = (project: typeof portfolioData.projects[0]) => {
  const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
    'Automated T-Shirt Business Pipeline': FiShoppingCart,
    'Openflights Data Analysis': FiMapPin,
    'Labyrinth Solver': FiGrid,
    'Mosaic Maker': FiImage,
    'Basketball Shot Tracker': FiTarget,
    'Healthcare Marketplace Analysis': FiTrendingUp,
    'Dallas Mavericks Dashboard': FiActivity,
    'Sports Picks Marketplace Transformation': FiRefreshCw,
    'Linked List Discovery': FiLink,
  };
  
  // Return specific icon or default based on category
  if (iconMap[project.title]) {
    return iconMap[project.title];
  }
  
  // Fallback icons based on category
  switch(project.category) {
    case 'ai': return HiOutlineSparkles;
    case 'data': return FiLayers;
    case 'algorithms': return FiCpu;
    case 'systems': return FiPackage;
    default: return FiCode;
  }
};

interface ProjectCardProps {
  project: typeof portfolioData.projects[0];
  index: number;
}

function ProjectCard3D({ project, index }: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = getProjectIcon(project);

  // Color schemes based on category
  const getCategoryColors = (category: string) => {
    switch (category) {
      case 'ai':
        return {
          gradient: 'from-purple-500/20 to-pink-500/20',
          border: 'border-purple-500/30',
          icon: 'from-purple-500 to-pink-500',
          text: 'text-purple-400',
          tag: 'from-purple-500/10 to-pink-500/10'
        };
      case 'data':
        return {
          gradient: 'from-green-500/20 to-teal-500/20',
          border: 'border-green-500/30',
          icon: 'from-green-500 to-teal-500',
          text: 'text-green-400',
          tag: 'from-green-500/10 to-teal-500/10'
        };
      case 'systems':
        return {
          gradient: 'from-orange-500/20 to-red-500/20',
          border: 'border-orange-500/30',
          icon: 'from-orange-500 to-red-500',
          text: 'text-orange-400',
          tag: 'from-orange-500/10 to-red-500/10'
        };
      case 'algorithms':
        return {
          gradient: 'from-blue-500/20 to-cyan-500/20',
          border: 'border-blue-500/30',
          icon: 'from-blue-500 to-cyan-500',
          text: 'text-blue-400',
          tag: 'from-blue-500/10 to-cyan-500/10'
        };
      case 'data-structures':
        return {
          gradient: 'from-indigo-500/20 to-purple-500/20',
          border: 'border-indigo-500/30',
          icon: 'from-indigo-500 to-purple-500',
          text: 'text-indigo-400',
          tag: 'from-indigo-500/10 to-purple-500/10'
        };
      default:
        return {
          gradient: 'from-primary-500/20 to-accent-500/20',
          border: 'border-primary-500/30',
          icon: 'from-primary-500 to-accent-500',
          text: 'text-primary-400',
          tag: 'from-primary-500/10 to-accent-500/10'
        };
    }
  };

  const colors = getCategoryColors(project.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="perspective-1000"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className="relative w-full h-[320px] preserve-3d cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of card */}
        <div 
          className={`absolute inset-0 w-full h-full backface-hidden glass-effect rounded-2xl p-4 overflow-hidden border ${colors.border}`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} rounded-2xl`} />
          
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className={`w-12 h-12 bg-gradient-to-r ${colors.icon} rounded-lg flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
                {project.featured && (
                  <FiStar className="w-5 h-5 text-yellow-500 fill-current" />
                )}
              </div>
              <span className={`text-sm font-bold px-3 py-1 bg-gradient-to-r ${colors.icon} text-white rounded-full`}>
                {project.date}
              </span>
            </div>

            <h3 className="text-lg font-bold mb-2">{project.title}</h3>
            <p className="text-sm text-gray-200 font-medium mb-3 flex-1 line-clamp-3 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 3).map((tech, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 bg-gradient-to-r ${colors.tag} rounded-full text-xs font-medium`}
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-3 py-1 text-xs text-muted-foreground">
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className={`text-sm font-medium ${colors.text}`}>Click to flip</span>
              <FiLayers className={`w-5 h-5 ${colors.text}`} />
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div 
          className={`absolute inset-0 w-full h-full backface-hidden glass-effect rounded-2xl p-4 overflow-hidden border ${colors.border}`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className={`absolute inset-0 bg-gradient-to-bl ${colors.gradient} rounded-2xl`} />
          
          <div className="relative z-10 h-full flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <FiCpu className={`w-4 h-4 ${colors.text}`} />
              <h3 className="text-sm font-bold">Tech Stack & Features</h3>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              <div>
                <h4 className={`font-semibold text-xs mb-1 ${colors.text}`}>Technologies</h4>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 6).map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-0.5 bg-gradient-to-r ${colors.tag} rounded text-xs`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className={`font-semibold text-xs mb-1 ${colors.text}`}>Key Features</h4>
                <ul className="space-y-0.5">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-1">
                      <span className={`w-1 h-1 ${colors.text} rounded-full mt-1 flex-shrink-0`} />
                      <span className="line-clamp-2">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-2 glass-effect rounded-lg text-sm font-medium hover-glow flex items-center justify-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiGithub className="w-4 h-4" />
                  GitHub
                </motion.a>
              )}
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiExternalLink className="w-4 h-4" />
                  {(() => {
                    if (project.demo.includes('.pdf')) return 'View PDF';
                    if (project.demo.includes('/images/')) return 'View Image';
                    if (project.demo.includes('youtube.com') || project.demo.includes('youtu.be')) return 'Watch Video';
                    return 'Live Demo';
                  })()}
                </motion.a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects3D() {
  const { ref, controls } = useScrollAnimation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Helper function to parse dates
  const parseDate = (dateStr: string) => {
    const months: { [key: string]: number } = {
      'January': 0, 'February': 1, 'March': 2, 'April': 3, 'May': 4, 'June': 5,
      'July': 6, 'August': 7, 'September': 8, 'October': 9, 'November': 10, 'December': 11
    };
    const [month, year] = dateStr.split(' ');
    return new Date(parseInt(year), months[month] || 0);
  };

  const filteredProjects = (selectedCategory === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(project => project.category === selectedCategory))
    .sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());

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
    <section id="projects" className="py-20 md:py-20 pt-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
      
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="container mx-auto px-6 relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8">
            <FiPackage className="w-20 h-20 text-primary-500 opacity-5" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                  : 'glass-effect hover-glow'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard3D key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}