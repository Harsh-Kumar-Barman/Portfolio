'use client';
import React from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Download, Send, Mail } from 'lucide-react';

export const Hero: React.FC = () => {
  // Container animation for staggering child items
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    },
  };

  // Individual item animation
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center text-center overflow-hidden gap-10"
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob-spin dark:opacity-30"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob-spin animation-delay-2000 dark:opacity-30"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob-spin animation-delay-4000 dark:opacity-30"></div>
      </div>

      {/* Profile Image */}
      <motion.div
        className="block lg:hidden justify-center z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        <div className="relative w-44 h-44 md:w-80 md:h-80 p-1 rounded-full">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary-dark rounded-full animate-gradient-pan" />
          <Image
            src="/profilePic.jpeg"
            alt="Profile Pic"
            fill
            className="rounded-full object-cover border-2 border-light dark:border-dark"
          />
        </div>
      </motion.div>

      {/* Text Content */}
      <motion.div
        className="container mx-auto px-4 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4"
        >
          Harsh Kumar Barman
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-4xl font-semibold text-primary mb-6"
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8"
        >
          Hi, I’m a full-stack developer with hands-on experience in building modern web applications using React, Next.js, Node.js, and Tailwind CSS. I enjoy crafting responsive, user-friendly interfaces and efficient backend systems to deliver seamless digital experiences.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3 bg-gray-800 dark:bg-gray-100 text-white dark:text-black rounded-full font-semibold text-lg hover:bg-opacity-90 dark:hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
          >
            View Work
          </a>

          <a
            href="/Harsh Kumar Resume.pdf"
            download
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-light to-primary-dark text-white rounded-full font-semibold text-lg transition-all duration-500 bg-size-200 bg-pos-0 hover:bg-pos-100 transform hover:scale-105"
            style={{ backgroundSize: "200% auto" }}
          >
            <Download size={20} />
            Download Resume
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-800 dark:border-gray-100 rounded-full font-semibold text-lg hover:bg-gray-800 dark:hover:bg-gray-100 hover:text-white dark:hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            <Send size={20} />
            Contact Me
          </a>
        </motion.div>

        {/* Email */}
        <motion.div variants={itemVariants}>
          <a
            href="mailto:harshkumarbarman97@gmail.com"
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/50 dark:bg-dark/50 backdrop-blur-sm rounded-full shadow-lg border border-white/20 hover:scale-105 transition-transform duration-300 group"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-amber-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <Mail className="relative text-primary" size={24} />
            </div>
            <span className="relative text-lg font-medium bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">
              harshkumarbarman97@gmail.com
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};



// 'use client'
// import React from 'react';
// import { motion } from 'framer-motion';
// import { Download, Send, Mail } from 'lucide-react';

// export const Hero: React.FC = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         type: 'spring',
//         stiffness: 100,
//       },
//     },
//   };

//   return (
//     <section
//       id="home"
//       className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center text-center overflow-hidden gap-10"
//     >
//       {/* Background Blobs */}
//       <div className="absolute inset-0 z-0">
//         <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob dark:opacity-30"></div>
//         <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 dark:opacity-30"></div>
//         <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000 dark:opacity-30"></div>
//       </div>

//       {/* Profile Image */}
//       <motion.div
//         className="block lg:hidden justify-center z-10"
//         initial={{ opacity: 0, scale: 0.8 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         viewport={{ once: true, amount: 0.5 }}
//         transition={{ type: "spring", duration: 0.8 }}
//       >
//         <div className="relative w-44 h-44 md:w-80 md:h-80 p-1 rounded-full">
//           <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary-dark rounded-full animate-gradient-pan" />
//           <img
//             src="/profilePic.jpeg"
//             alt="Profile Pic"
//             className="relative w-full h-full object-cover rounded-full border-2 border-light dark:border-dark"
//           />
//         </div>
//       </motion.div>

//       {/* Text Content */}
//       <motion.div
//         className="container mx-auto px-4 z-10"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         <motion.h1
//           variants={itemVariants}
//           className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4"
//         >
//           Harsh Kumar Barman
//         </motion.h1>
//         <motion.h2
//           variants={itemVariants}
//           className="text-2xl md:text-4xl font-semibold text-primary mb-6"
//         >
//           Full Stack Developer
//         </motion.h2>
//         <motion.p
//           variants={itemVariants}
//           className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8"
//         >
//           {/* Hi, I’m a full-stack developer with hands-on experience in building modern web applications. I enjoy creating responsive, user-friendly interfaces and efficient backend systems. I’m eager to contribute to impactful projects and grow as a developer. */}
//           Hi, I’m a full-stack developer with hands-on experience in building web applications using modern technologies.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={itemVariants}
//           className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
//         >
//           <a
//             href="#projects"
//             className="w-full sm:w-auto px-8 py-3 bg-gray-800 dark:bg-gray-100 text-white dark:text-black rounded-full font-semibold text-lg hover:bg-opacity-90 dark:hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
//           >
//             View Work
//           </a>
//           <a
//             href="/Harsh Kumar Resume..pdf"
//             download
//             className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-light to-primary-dark text-white rounded-full font-semibold text-lg transition-all duration-500 bg-size-200 bg-pos-0 hover:bg-pos-100 transform hover:scale-105"
//             style={{ backgroundSize: "200% auto" }}
//           >
//             <Download size={20} />
//             Download Resume
//           </a>
//           <a
//             href="#contact"
//             className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-800 dark:border-gray-100 rounded-full font-semibold text-lg hover:bg-gray-800 dark:hover:bg-gray-100 hover:text-white dark:hover:text-black transition-all duration-300 transform hover:scale-105"
//           >
//             <Send size={20} />
//             Contact Me
//           </a>
//         </motion.div>

//         {/* Email */}
//         <motion.div variants={itemVariants}>
//           <a
//             href="https://mail.google.com/mail/?view=cm&fs=1&to=harshkumarbarman97@gmail.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-3 px-6 py-3 bg-white/50 dark:bg-dark/50 backdrop-blur-sm rounded-full shadow-lg border border-white/20 hover:scale-105 transition-transform duration-300 group"
//           >
//             <div className="relative flex items-center justify-center">
//               <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-amber-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
//               <Mail className="relative text-primary" size={24} />
//             </div>
//             <span className="relative text-lg font-medium bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">
//               harshkumarbarman97@gmail.com
//             </span>
//           </a>
//         </motion.div>
//       </motion.div>
//     </section>

//   );
// };