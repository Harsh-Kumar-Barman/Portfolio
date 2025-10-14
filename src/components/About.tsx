'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from './ui/AnimatedCounter';

const experienceData = [
  { year: '2022 - Present', role: 'Senior Full Stack Developer', company: 'Tech Solutions Inc.', description: 'Leading development of scalable web applications using React, Node.js, and GraphQL. Mentoring junior developers and driving architectural decisions.' },
  { year: '2018 - 2022', role: 'Full Stack Developer', company: 'Innovate Co.', description: 'Developed and maintained client-facing features for a large-scale SaaS platform. Improved application performance by 30% through code optimization.' },
  { year: '2015 - 2018', role: 'Software Engineer', company: 'DigitalCrafters', description: 'Worked on various projects, building responsive user interfaces with Angular and backend services with Python/Django.' },
];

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

        {/* <div className="grid md:grid-cols-3 gap-8 text-center mt-20">
          <motion.div className="bg-white/10 backdrop-blur-sm p-8 rounded-4xl border border-white/20" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}>
            <h3 className="text-5xl font-bold text-primary"><AnimatedCounter from={0} to={8} />+</h3>
            <p className="text-lg mt-2">Years of Experience</p>
          </motion.div>
          <motion.div className="bg-white/10 backdrop-blur-sm p-8 rounded-4xl border border-white/20" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }}>
            <h3 className="text-5xl font-bold text-primary"><AnimatedCounter from={0} to={50} />+</h3>
            <p className="text-lg mt-2">Projects Delivered</p>
          </motion.div>
          <motion.div className="bg-white/10 backdrop-blur-sm p-8 rounded-4xl border border-white/20" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} viewport={{ once: true }}>
            <h3 className="text-5xl font-bold text-primary"><AnimatedCounter from={0} to={25} />+</h3>
            <p className="text-lg mt-2">Happy Clients</p>
          </motion.div>
        </div> */}

        {/* <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">Career Timeline</h3>
          <div className="relative border-l-2 border-primary/30 ml-4">
            {experienceData.map((item, index) => (
              <motion.div 
                key={index} 
                className="mb-10 ml-8"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 ring-8 ring-light dark:ring-dark">
                  <svg className="w-3.5 h-3.5 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4Z"/>
                    <path d="M0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
                  </svg>
                </span>
                <h4 className="flex items-center mb-1 text-lg font-semibold">{item.role}</h4>
                <p className="block mb-2 text-sm font-normal leading-none text-gray-500 dark:text-gray-400">{item.company} | {item.year}</p>
                <p className="text-base font-normal text-gray-600 dark:text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};