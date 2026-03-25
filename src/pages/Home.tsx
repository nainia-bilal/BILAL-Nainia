import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/SectionWrapper';

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <SectionWrapper className="min-h-[calc(100vh-64px)] flex flex-col justify-center relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 md:order-1"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full border border-indigo-100 dark:border-indigo-800"
            >
              Available for new opportunities
            </motion.span>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-neutral-900 dark:text-white leading-tight mb-6">
              Hi, I'm <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Bilal Nainia</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-base md:text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 mb-8 max-w-xl leading-relaxed"
            >
              I am a passionate Web Developer focused on building modern, responsive, and user-friendly digital solutions. I specialize in transforming creative ideas into clean, functional code.
            </motion.p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="px-6 py-3 md:px-8 md:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-indigo-500/25"
              >
                View Projects <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 md:px-8 md:py-4 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white rounded-xl font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all"
              >
                Contact Me
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <a href="https://github.com/bilalnainia" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-indigo-600 transition-colors">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/bilalnainia" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-indigo-600 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:nainiabilal@gmail.com" className="text-neutral-400 hover:text-indigo-600 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative order-1 md:order-2"
          >
            <div className="relative z-10 w-full aspect-square max-w-sm lg:max-w-md mx-auto rounded-3xl overflow-hidden border-4 border-white dark:border-neutral-800 shadow-2xl">
              <img
                src="https://picsum.photos/seed/bilal/800/800"
                alt="Bilal Nainia"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-600 rounded-full z-0 opacity-20 animate-pulse" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-violet-600 rounded-full z-0 opacity-20 animate-pulse delay-700" />
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
