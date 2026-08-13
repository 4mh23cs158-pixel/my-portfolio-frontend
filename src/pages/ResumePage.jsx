import { PROFILE } from '../utils/constants';
import { Download, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const ResumePage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-textMain mb-4">Resume Center</h1>
          <p className="text-lg text-textMuted max-w-2xl">
            View or download my current professional resume.
          </p>
        </div>
        <a 
          href={PROFILE.resume} 
          download 
          className="btn-primary flex items-center justify-center whitespace-nowrap"
        >
          <Download size={18} className="mr-2" /> Download PDF
        </a>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-2 md:p-8 rounded-2xl overflow-hidden min-h-[80vh] flex flex-col items-center justify-center"
      >
        <div className="w-full h-full bg-surface/50 rounded-xl flex flex-col items-center justify-center p-12 text-center border border-white/5">
          <FileText size={64} className="text-primary/50 mb-6" />
          <h3 className="text-2xl font-bold mb-2">Resume Preview</h3>
          <p className="text-textMuted mb-8 max-w-md">
            For the best reading experience, please open the PDF directly or download it to your device.
          </p>
          <a 
            href={PROFILE.resume} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-secondary"
          >
            Open in New Tab
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default ResumePage;
