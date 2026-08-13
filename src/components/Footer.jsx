import { PROFILE } from '../utils/constants';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h3 className="text-lg font-heading font-bold text-textMain">{PROFILE.name}</h3>
          <p className="text-sm text-textMuted mt-1">Built with React + FastAPI</p>
        </div>

        <div className="flex space-x-6">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-primary transition-colors">
            <Github size={20} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="text-textMuted hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-textMuted/60">
        &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
