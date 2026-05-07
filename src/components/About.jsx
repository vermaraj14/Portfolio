import React from 'react';
import { motion } from 'framer-motion';
import { aboutMe } from '../data/data';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
            <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
          </div>
          
          <div className="bg-slate-800/50 border border-slate-700/50 p-8 md:p-10 rounded-2xl backdrop-blur-sm shadow-xl max-w-4xl">
            <p className="text-slate-300 text-lg leading-relaxed">
              {aboutMe.summary}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
