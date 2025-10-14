'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  const socialLinks = [
    { icon: <Github />, href: 'https://github.com/Harsh-Kumar-Barman' },
    { icon: <Linkedin />, href: 'https://www.linkedin.com/in/harsh-kumar-barman-461002262/' },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </motion.h2>
        <motion.p
          className="text-lg text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Have a project in mind or just want to say hello? My inbox is always open.
        </motion.p>
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-4xl p-8 md:p-12 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <form action="#" method="POST">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input type="text" placeholder="Your Name" className="w-full bg-light/50 dark:bg-dark/50 p-4 rounded-2xl border border-transparent focus:border-primary focus:ring-primary transition-all" required />
                <input type="email" placeholder="Your Email" className="w-full bg-light/50 dark:bg-dark/50 p-4 rounded-2xl border border-transparent focus:border-primary focus:ring-primary transition-all" required />
              </div>
              <textarea placeholder="Your Message" rows={5} className="w-full bg-light/50 dark:bg-dark/50 p-4 rounded-2xl border border-transparent focus:border-primary focus:ring-primary transition-all mb-6" required></textarea>
              <motion.button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-light to-primary-dark text-white rounded-full font-bold text-lg transition-all duration-500 bg-size-200 bg-pos-0 hover:bg-pos-100"
                style={{ backgroundSize: '200% auto' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
            <div className="text-center mt-8">
              <p className="mb-4">Or reach out directly:</p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=harshkumarbarman97@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-white/50 dark:bg-dark/50 backdrop-blur-sm rounded-full shadow-lg border border-white/20 hover:scale-105 transition-transform duration-300 group"
              >
                <div className="relative flex items-center justify-center">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary to-amber-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                  <Mail className="relative text-primary w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="relative text-sm sm:text-base md:text-lg font-medium bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent break-all">
                  harshkumarbarman97@gmail.com
                </span>
              </a>
              <div className="flex justify-center gap-6 mt-6">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    className="w-12 h-12 flex items-center justify-center bg-light/50 dark:bg-dark/50 rounded-full hover:text-primary transition-colors"
                    whileHover={{ scale: 1.2, y: -5 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};