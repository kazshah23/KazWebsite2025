'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiDownload } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';

interface Command {
  input: string;
  output: string | React.ReactElement;
}

export default function Terminal() {
  const [commands, setCommands] = useState<Command[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);

  const handleResumeDownload = async () => {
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
    }
  };

  // Available commands
  const availableCommands: { [key: string]: () => string | React.ReactElement } = {
    help: () => `Available commands:
  • whoami          - About me
  • skills          - List technical skills  
  • experience      - Show work experience
  • education       - Display education
  • projects        - View projects
  • contact         - Contact information
  • resume          - Download resume
  • clear           - Clear terminal
  • sudo hire me    - ???`,
    
    whoami: () => `${portfolioData.personal.name}
Full-Stack Developer | Data Science Enthusiast
${portfolioData.personal.bio}`,
    
    skills: () => {
      const backend = portfolioData.skills.backend.technologies.join(', ');
      const frontend = portfolioData.skills.frontend.technologies.join(', ');
      return `Technical Skills:
  
Frontend:  ${frontend}
Backend:   ${backend}
Database:  MongoDB, SQL, Redis, PostgreSQL
Tools:     Git, Docker, AWS, CI/CD`;
    },
    
    experience: () => {
      const current = portfolioData.experience[0];
      return `Current Position:
${current.position} @ ${current.company}
${current.period}

Type 'experience --all' to see full history`;
    },
    
    'experience --all': () => {
      return portfolioData.experience
        .map(exp => `• ${exp.position} @ ${exp.company} (${exp.period})`)
        .join('\n');
    },
    
    education: () => {
      return portfolioData.education
        .map(edu => `${edu.degree} in ${edu.field}
  ${edu.institution}
  ${edu.current ? `Expected: ${edu.expectedGraduation}` : `Graduated: ${edu.graduation}`}`)
        .join('\n\n');
    },
    
    projects: () => `Featured Projects:
• AI-Powered E-Commerce Developer
• OpenFlights Data Analysis  
• Labyrinth Solver
• Mosaic Maker

Type 'open github' to view all projects`,
    
    contact: () => `Contact Information:
Email:    ${portfolioData.personal.email}
Location: ${portfolioData.personal.location}
LinkedIn: ${portfolioData.social.linkedin}
GitHub:   ${portfolioData.social.github}`,
    
    resume: () => (
      <span>
        Resume ready for download:{' '}
        <button 
          onClick={handleResumeDownload}
          className="text-green-400 underline hover:text-green-300 cursor-pointer"
        >
          Kazmain_Resume_2025.pdf
        </button>
      </span>
    ),
    
    'open github': () => {
      window.open(portfolioData.social.github, '_blank');
      return 'Opening GitHub profile in new tab...';
    },
    
    'sudo hire me': () => `[sudo] password for recruiter: ****
Access granted! 🎉

Initiating hiring protocol...
✓ Skills verified
✓ Experience confirmed  
✓ Passion detected
✓ Coffee addiction noted

Status: Ready to contribute to your team!`,
    
    clear: () => {
      setCommands([]);
      return '';
    },
    
    matrix: () => {
      return `Wake up, Neo... The Matrix has you...
Follow the white rabbit. 🐇`;
    },
    
    vim: () => `Error: Vim detected. 
Press ESC 10000 times to exit.
Just kidding! Use ':q!' or better yet, 'clear'`,
  };

  // Cursor blink effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  // Auto-type demo sequence - disabled on mobile for performance
  useEffect(() => {
    // Skip auto-typing on mobile devices
    if (window.innerWidth < 768) {
      setCurrentInput('');
      return;
    }
    
    let isMounted = true;
    
    const demoSequence = async () => {
      const commandList = [
        { cmd: 'whoami', delay: 1000 },
        { cmd: 'skills', delay: 3000 },
        { cmd: 'experience', delay: 3000 },
        { cmd: 'projects', delay: 3000 },
        { cmd: 'education', delay: 3000 },
        { cmd: 'contact', delay: 3000 },
        { cmd: 'clear', delay: 2000 }
      ];
      
      while (isMounted) {
        for (const { cmd, delay } of commandList) {
          if (!isMounted) break;
          await typeCommand(cmd, delay);
          if (cmd === 'clear') {
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      }
    };

    const typeCommand = (cmd: string, delay: number): Promise<void> => {
      return new Promise(resolve => {
        if (!isMounted) {
          resolve();
          return;
        }
        
        setTimeout(() => {
          if (!isMounted) {
            resolve();
            return;
          }
          
          let i = 0;
          const typeInterval = setInterval(() => {
            if (!isMounted || i >= cmd.length) {
              clearInterval(typeInterval);
              if (i >= cmd.length && isMounted) {
                setTimeout(() => {
                  if (isMounted) {
                    handleCommand(cmd);
                    setCurrentInput('');
                  }
                  resolve();
                }, 200);
              } else {
                resolve();
              }
              return;
            }
            
            if (cmd[i]) {
              setCurrentInput(prev => prev + cmd[i]);
            }
            i++;
          }, 100);
        }, delay);
      });
    };

    // Start demo after component mounts
    const timeout = setTimeout(() => {
      demoSequence();
    }, 1000);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, []);

  const handleCommand = (input: string) => {
    const trimmedInput = input.trim().toLowerCase();
    
    if (trimmedInput === '') return;
    
    let output: string | React.ReactElement = `Command not found: ${trimmedInput}. Type 'help' for available commands.`;
    
    if (trimmedInput in availableCommands) {
      const result = availableCommands[trimmedInput]();
      if (trimmedInput === 'clear') {
        return;
      }
      output = result;
    }
    
    setCommands(prev => [...prev, { input: trimmedInput, output }]);
    
    // Scroll to bottom
    setTimeout(() => {
      if (terminalRef.current) {
        terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="glass-effect border border-primary-500/20 rounded-lg overflow-hidden shadow-2xl shadow-primary-500/10">
        {/* Terminal Header */}
        <div className="bg-gray-900/90 dark:bg-gray-900/90 px-4 py-2 flex items-center justify-between border-b border-gray-700/50 dark:border-gray-700/50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-xs text-gray-300 dark:text-gray-400 font-mono">kazmain@portfolio:~</span>
        </div>
        
        {/* Terminal Body */}
        <div 
          ref={terminalRef}
          className="bg-gray-900/95 dark:bg-black/80 backdrop-blur-sm p-4 h-72 overflow-y-auto font-mono text-sm scrollbar-thin scrollbar-thumb-primary-500/20 scrollbar-track-transparent"
        >
          <div className="text-green-400 mb-2">
            Welcome to Kazmain's Portfolio Terminal v1.0.0
            <br />
            <span className="text-gray-400 dark:text-gray-500">Auto-showcase mode active...</span>
          </div>
          
          {/* Command History */}
          <AnimatePresence>
            {commands.map((cmd, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-2"
              >
                <div className="flex items-start">
                  <span className="text-primary-400 mr-2">$</span>
                  <span className="text-gray-300">{cmd.input}</span>
                </div>
                <div className="text-gray-400 whitespace-pre-wrap ml-4 mt-1">
                  {cmd.output}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {/* Current Input Line - Display Only */}
          <div className="flex items-center">
            <span className="text-primary-400 mr-2">$</span>
            <span className="text-gray-300">{currentInput}</span>
            <span className={`text-green-400 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>
              █
            </span>
          </div>
        </div>
        
        {/* Terminal Footer */}
        <div className="bg-gray-900/90 dark:bg-gray-900/90 px-4 py-1.5 border-t border-gray-700/50 dark:border-gray-700/50">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-300 dark:text-gray-500">
              Auto-showcase mode
            </span>
            <span className="text-xs text-gray-300 dark:text-gray-500 hidden sm:block">
              Displaying portfolio information...
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}