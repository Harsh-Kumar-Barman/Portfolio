'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Mastering State Management in React with Zustand',
    date: 'July 15, 2024',
    excerpt: 'A deep dive into why Zustand is becoming the go-to solution for simple and powerful state management in modern React applications.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop',
    link: '#'
  },
  {
    title: 'The Art of Building Scalable APIs with Node.js',
    date: 'June 28, 2024',
    excerpt: 'Explore best practices for designing and implementing RESTful APIs that are maintainable, performant, and ready for scale.',
    image: 'https://images.unsplash.com/photo-1542382257-80dedb725088?q=80&w=2070&auto=format&fit=crop',
    link: '#'
  },
  {
    title: 'Why Tailwind CSS is a Game Changer for Rapid UI Development',
    date: 'May 10, 2024',
    excerpt: 'An opinionated look at the utility-first CSS framework and how it accelerates development workflows without sacrificing design quality.',
    image: 'https://images.unsplash.com/photo-1617042375876-a13e36732a04?q=80&w=2070&auto=format&fit=crop',
    link: '#'
  },
];

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          From the Blog
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              className="group bg-white dark:bg-gray-900/50 rounded-4xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{post.date}</p>
                <h3 className="text-xl font-bold mb-2 flex-grow">{post.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                <a href={post.link} className="flex items-center gap-2 font-semibold text-primary group-hover:underline">
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};