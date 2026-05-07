import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/data';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-10 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"></div>
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h2 className="text-blue-400 font-semibold tracking-wider uppercase mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            {personalInfo.name}
          </h1>
          <h3 className="text-xl md:text-2xl text-slate-300 font-medium mb-6">
            {personalInfo.role}
          </h3>
          <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <FiDownload /> View Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:-translate-y-1"
            >
              <FiMail /> Contact Me
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <SocialIcon href={personalInfo.github} icon={<FiGithub size={24} />} />
            <SocialIcon href={personalInfo.linkedin} icon={<FiLinkedin size={24} />} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialIcon = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600 transition-all transform hover:-translate-y-1 shadow-lg"
  >
    {icon}
  </a>
);

export default Hero;
