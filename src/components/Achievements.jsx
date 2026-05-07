import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { achievements } from '../data/data';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Honors & Awards</h2>
          <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800 border border-slate-700 p-6 rounded-2xl flex items-start gap-4 hover:border-blue-500/30 hover:bg-slate-800/80 transition-all"
            >
              <div className="mt-1 text-blue-400 bg-blue-400/10 p-3 rounded-xl">
                <FiAward size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-snug mb-1">
                  {achievement.title}
                </h3>
                <p className="text-slate-300 font-medium mb-1">{achievement.event}</p>
                <p className="text-slate-500 text-sm">{achievement.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
