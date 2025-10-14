// import React from 'react';
// import { motion } from 'framer-motion';
// import { ExternalLink, Github } from 'lucide-react';

// const projects = [
//   {
//     title: 'DevKit',
//     description: 'DevKit is a tool for frontend developers that simplifies designing and managing components for both web and mobile applications. It streamlines workflows, helping developers build responsive and consistent interfaces more efficiently.',
//     image: '/public/devkit.webp',
//     tags: ['Nextjs', 'Type Script', 'Tailwind CSS', 'MongoDB', 'Zustand', 'Redis', 'Node.js' , 'Gemini API', 'Monaco Editor','StackBlitz\'s WebContainer','Next-Auth'],
//     link: '#',
//   },
//   {
//     title: 'Instagram clone',
//     description: 'This project is an Instagram clone built with a full-stack approach, allowing users to create accounts, share posts, like, comment, and follow others. It features a responsive design and real-time interactions, providing a smooth social media experience similar to the original platform.',
//     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
//     tags: ['Vue.js', 'D3.js', 'Python', 'WebSocket'],
//     link: '#',
//   },
// ];

// export const Projects: React.FC = () => {
//   return (
//     <section id="projects" className="py-20 lg:py-32">
//       <div className="container mx-auto px-4">
//         <motion.h2
//           className="text-3xl md:text-4xl font-bold text-center mb-12"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.5 }}
//           transition={{ duration: 0.5 }}
//         >
//           Featured Projects
//         </motion.h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-1">
//           {projects.map((project, index) => (
//             <motion.div
//               key={index}
//               className="group relative overflow-hidden rounded-4xl p-1"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-primary to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-4xl" />
//               <div className="relative bg-light dark:bg-dark p-6 rounded-[31px] h-full flex flex-col">
//                 <div className="relative overflow-hidden rounded-3xl mb-4">
//                   <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
//                   <div className="absolute inset-0 bg-black/20" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">{project.title}</h3>
//                 <p className="text-gray-600 dark:text-gray-400 flex-grow mb-4">{project.description}</p>
//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {project.tags.map(tag => (
//                     <span key={tag} className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
//                   ))}
//                 </div>
//                 <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto self-start flex items-center gap-2 font-semibold text-primary group-hover:text-primary-dark dark:group-hover:text-primary-light">
//                  <Github/> <ExternalLink size={22} />
//                 </a>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'DevKit',
    description: 'DevKit is a tool for frontend developers that simplifies designing and managing components for both web and mobile applications. It streamlines workflows, helping developers build responsive and consistent interfaces more efficiently.',
    image: '/devkit.webp',
    tags: ['Nextjs', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Zustand', 'Redis', 'Node.js', 'Gemini API', 'Monaco Editor','StackBlitz\'s WebContainer','Next-Auth'],
    github: 'https://github.com/RajGuptaVips2025/DevKit',
    live: 'https://dev-kit-gules.vercel.app/',
  },
  {
    title: 'Instagram clone',
    description: 'This project is an Instagram clone built with a full-stack approach, allowing users to create accounts, share posts, like, comment, and follow others. It features a responsive design and real-time interactions, providing a smooth social media experience similar to the original platform.',
    image: '/instagram.png',
    tags: [' React.js', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'Redux', 'Express.js', 'Node.js', 'WebSockets', 'WebRTC','Google-Oauth.'],
    github: 'https://github.com/Harsh-Kumar-Barman/Instagram-Mern-clone',
    live: 'https://instagram-mern-clone-frontend.onrender.com',
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-1">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-4xl p-1"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-4xl" />
              <div className="relative bg-light dark:bg-dark p-6 rounded-[31px] h-full flex flex-col">
                <div className="relative overflow-hidden rounded-3xl mb-4">
                  <Image src={project.image} width={1000} height={1000} alt={project.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 flex-grow mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="mt-auto flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="mt-auto self-start flex items-center gap-2 font-semibold text-primary group-hover:text-primary-dark dark:group-hover:text-primary-light">
                    <Github /> GitHub
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="mt-auto self-start flex items-center gap-2 font-semibold text-primary group-hover:text-primary-dark dark:group-hover:text-primary-light">
                    <ExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
