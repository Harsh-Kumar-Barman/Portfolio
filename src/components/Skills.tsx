'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Cloud, FolderKanban } from 'lucide-react';

const skills = {
  frontend: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  backend: ['Node.js', 'Express', 'MongoDB' , 'REST APIs'],
  state_management: ['Redux', 'Zustand'],
  devops: ['Vercel', 'Git', 'CI/CD'],
};

const skillCategories = [
  { name: 'Frontend', icon: <Code />, skills: skills.frontend },
  { name: 'Backend', icon: <Server />, skills: skills.backend },
  { name: 'State Management', icon: <FolderKanban />, skills: skills.state_management },
  { name: 'DevOps', icon: <Cloud />, skills: skills.devops },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Tech Stack & Skills
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              className="bg-white dark:bg-dark rounded-4xl p-6 shadow-sm border border-transparent hover:border-primary/50 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4 text-primary">
                {React.cloneElement(category.icon, { size: 28 })}
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{category.name}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <motion.li
                    key={skill}
                    className="bg-light dark:bg-gray-800 rounded-lg px-3 py-1.5 text-sm font-medium"
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};