import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import ProjectCard from '../components/ProjectCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { X, Github, ExternalLink } from 'lucide-react';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [categories, setCategories] = useState(['ALL']);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/api/projects/');
        const data = Array.isArray(res.data) ? res.data : [];
        setProjects(data);
        
        // Extract unique technologies for filters
        const techSet = new Set(['ALL']);
        data.forEach(p => {
          if (p.technologies) {
            p.technologies.split(',').forEach(t => {
              const cleaned = t.trim().toUpperCase();
              if (cleaned) techSet.add(cleaned);
            });
          }
        });
        
        // Limit to some common broad categories to avoid clutter
        const predefinedCategories = ['ALL', 'REACT', 'PYTHON', 'FASTAPI', 'AI', 'DATABASE', 'JAVASCRIPT', 'TAILWIND'];
        const finalCategories = Array.from(techSet).filter(c => predefinedCategories.includes(c));
        setCategories(finalCategories.length > 1 ? finalCategories : ['ALL', 'REACT', 'PYTHON', 'FASTAPI']);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProjects();
  }, []);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.technologies.toUpperCase().includes(filter));

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-textMain mb-4">Project Explorer</h1>
        <p className="text-lg text-textMuted max-w-2xl">
          A showcase of things I've built, ranging from web applications to AI experiments.
        </p>
      </div>

      {!loading && !error && projects.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-white/5 text-textMuted hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading && <Loading message="Loading projects..." />}
      {error && <ErrorMessage message="Unable to load projects right now." />}
      {!loading && !error && projects.length === 0 && (
        <div className="text-center py-20 border border-white/5 rounded-2xl bg-surface/30">
          <p className="text-xl text-textMuted">Projects are coming soon.</p>
        </div>
      )}

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} onClick={setSelectedProject} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" style={{ margin: 0 }}>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-5xl max-h-[90vh] glass-card flex flex-col md:flex-row overflow-hidden shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-2/5 md:h-auto h-48 relative bg-surface border-b md:border-b-0 md:border-r border-white/5 shrink-0">
                {selectedProject.image_url ? (
                  <img 
                    src={selectedProject.image_url} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-primary/10 p-8 text-center">
                    <h3 className="text-2xl font-heading font-bold text-textMain/30">{selectedProject.title}</h3>
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8 w-full flex flex-col overflow-y-auto">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-textMain mb-4">{selectedProject.title}</h2>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies && selectedProject.technologies.split(',').map((tech, idx) => {
                    const trimmedTech = tech.trim();
                    if (!trimmedTech) return null;
                    return (
                      <span key={idx} className="text-xs font-medium px-3 py-1.5 bg-primary/10 text-secondary rounded-lg border border-primary/20">
                        {trimmedTech}
                      </span>
                    )
                  })}
                </div>

                <div className="text-textMuted leading-relaxed mb-8 flex-grow whitespace-pre-wrap">
                  {selectedProject.description}
                </div>

                <div className="flex flex-wrap gap-4 mt-auto pt-6 border-t border-white/5">
                  {selectedProject.github_url && (
                    <a 
                      href={selectedProject.github_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center justify-center py-2.5 flex-1 min-w-[140px]"
                    >
                      <Github size={18} className="mr-2" /> Code
                    </a>
                  )}
                  {selectedProject.deployed_url && (
                    <a 
                      href={selectedProject.deployed_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center justify-center py-2.5 flex-1 min-w-[140px]"
                    >
                      <ExternalLink size={18} className="mr-2" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsPage;
