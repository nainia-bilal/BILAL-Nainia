import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex space-x-6">
            <a href="https://github.com/bilalnainia" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-indigo-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/bilalnainia" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-indigo-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:nainiabilal@gmail.com" className="text-neutral-500 hover:text-indigo-600 transition-colors">
              <Mail size={20} />
            </a>
            <a href="https://wa.me/212687755912" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-indigo-600 transition-colors">
              <Phone size={20} />
            </a>
          </div>
          <p className="text-neutral-500 text-sm text-center">
            © {new Date().getFullYear()} Bilal Nainia. All rights reserved.
          </p>
          <p className="text-neutral-400 text-xs italic">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
