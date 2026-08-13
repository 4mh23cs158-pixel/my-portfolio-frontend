import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const CertificationCard = ({ cert }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex flex-col h-full group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-xl text-primary">
          <Award size={24} />
        </div>
        <span className="text-xs font-medium text-textMuted">{cert.issue_date}</span>
      </div>
      
      <h3 className="text-lg font-heading font-bold text-textMain mb-1">{cert.title}</h3>
      <p className="text-sm text-secondary mb-4 flex-grow">{cert.organization}</p>
      
      {cert.certificate_url && (
        <a 
          href={cert.certificate_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm text-textMuted hover:text-primary transition-colors mt-auto"
        >
          View Certificate <ExternalLink size={14} className="ml-1.5" />
        </a>
      )}
    </motion.div>
  );
};

export default CertificationCard;
