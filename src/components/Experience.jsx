import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/data';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-800/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
          <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 gap-8 items-start relative">
                {/* Timeline dot and line */}
                <div className="hidden md:block absolute left-[20%] top-0 bottom-0 w-px bg-slate-700 translate-x-[15px]"></div>
                <div className="absolute left-[-8px] md:left-[20%] top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900 z-10 md:translate-x-[7px]"></div>
                <div className="absolute left-[-1px] md:hidden top-0 bottom-0 w-px bg-slate-700"></div>

                <div className="md:col-span-1 md:text-right pt-1 mb-4 md:mb-0 md:pr-8">
                  <span className="text-slate-400 font-medium">{exp.duration}</span>
                </div>

                <div className="md:col-span-4 bg-slate-800 border border-slate-700 p-6 md:p-8 rounded-2xl shadow-lg hover:border-slate-600 transition-colors">
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-blue-400 text-lg font-medium mb-2">{exp.company}</h4>
                  <p className="text-slate-500 text-sm mb-4">{exp.location}</p>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-900 text-slate-300 text-xs font-medium rounded-md border border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
