'use client'
import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <motion.div
            className="lg:col-span-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: 'spring', duration: 0.8 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 p-2 rounded-full">
               <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary-dark rounded-full animate-gradient-pan" />
               <img
                src="/profilePic.jpeg"
                alt="Profile Pic"
                className="object-top relative w-full h-full object-cover rounded-full border-4 border-light dark:border-dark"
               />
            </div>
          </motion.div>
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
             I am a full-stack developer with practical experience building web applications from scratch. I dedicate myself to mastering modern technologies and applying them to real-world projects to continuously grow as a developer. With a strong foundation in both front-end and back-end development, I aim to create applications that are not only functional but also visually appealing and user-friendly.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              I thrive on solving complex problems and bringing ideas to life through code. Continuously learning and experimenting with new frameworks and tools, I am committed to improving my skills and contributing to projects that make an impact. My goal is to develop scalable, efficient, and innovative solutions that provide real value to users and businesses alike.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};