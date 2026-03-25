import { motion } from 'motion/react';
import SectionWrapper from '../components/SectionWrapper';
import { SKILLS, EDUCATION } from '../constants';
import * as Icons from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-12">
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Bio Section */}
          <div>
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-8">
              About Me
            </h2>
            <div className="space-y-6 text-neutral-600 dark:text-neutral-400 leading-relaxed text-lg">
              <p>
                I am a passionate Web Developer focused on building modern, responsive, and user-friendly digital solutions. With a strong foundation in Front-end technologies, I specialize in transforming creative ideas into clean, functional code.
              </p>
              <p>
                I am committed to continuous learning and staying updated with the latest industry standards to deliver high-quality web experiences. My journey in tech is driven by curiosity and a desire to solve complex problems through elegant code.
              </p>
              <p>
                Beyond coding, I am a management student at Hassan II University, which gives me a unique perspective on the business and accounting side of digital products.
              </p>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => {
                  const IconComponent = (Icons as any)[skill.icon] || Icons.Code;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl shadow-sm"
                    >
                      <IconComponent size={18} className="text-indigo-600" />
                      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-8">
              Education
            </h2>
            <div className="space-y-8">
              {EDUCATION.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-indigo-600/30"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white dark:border-neutral-900" />
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mt-1">
                    {edu.degree}
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-500 font-medium mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl text-white">
              <h3 className="text-2xl font-bold mb-4">Soft Skills</h3>
              <ul className="grid grid-cols-2 gap-4">
                {['Problem-Solving', 'Adaptability', 'Attention to Detail', 'Time Management'].map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-indigo-100">
                    <Icons.CheckCircle2 size={16} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
