'use client'
import React from 'react';
import { Code, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900/50 py-12">
      <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
        <div className="flex justify-center items-center gap-2 text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">
          <Code className="text-primary" />
          <span>Harsh Kumar Barman</span>
        </div>
        <p className="mb-4">Let's build something amazing together.</p>
        <div className="flex justify-center items-center gap-2 mb-6">
          <Mail size={18} />
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harshkumarbarman97@gmail.com"
            target="_blank"
            rel="noopener noreferrer" className="hover:text-primary transition-colors">
            harshkumarbarman97@gmail.com
          </a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Harsh Kumar Barman. All Rights Reserved.</p>
      </div>
    </footer>
  );
};