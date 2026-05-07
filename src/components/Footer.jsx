import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/data';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-10 mt-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <a href="#home" className="text-2xl font-bold text-white tracking-tighter">
            Raj<span className="text-blue-500">.</span>
          </a>
          <p className="text-slate-500 text-sm mt-2">
            © {new Date().getFullYear()} Raj Verma. All rights reserved.
          </p>
        </div>

        <div className="flex gap-4">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:bg-slate-800 p-2 rounded-full transition-colors">
            <FiGithub size={20} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:bg-slate-800 p-2 rounded-full transition-colors">
            <FiLinkedin size={20} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-slate-400 hover:text-white hover:bg-slate-800 p-2 rounded-full transition-colors">
            <FiMail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
