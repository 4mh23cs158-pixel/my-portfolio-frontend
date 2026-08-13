import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const ProjectCard = ({ project, onClick }) => {
  const technologies = project.technologies
    ? project.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean)
    : [];

  const handleDetailsClick = (e) => {
    e.stopPropagation();

    if (onClick) {
      onClick(project);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="glass-card overflow-hidden group flex flex-col h-full"
    >
      {/* IMAGE */}
      <div className="aspect-video w-full overflow-hidden relative bg-surface">

        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-primary/10">
            <h3 className="text-2xl font-heading font-bold text-textMain/50 px-4 text-center">
              {project.title}
            </h3>
          </div>
        )}

        {/* VIEW DETAILS OVERLAY */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            type="button"
            onClick={handleDetailsClick}
            className="btn-primary py-2.5 px-5 text-sm flex items-center gap-2"
          >
            View Details
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col flex-grow">

        <h3 className="text-xl font-heading font-bold text-textMain mb-2">
          {project.title}
        </h3>

        <p className="text-textMuted text-sm line-clamp-3 mb-4 flex-grow">
          {project.description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="flex flex-wrap gap-2 mb-4">

          {technologies
            .slice(0, 3)
            .map((tech, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-1 bg-white/5 rounded text-secondary border border-white/5"
              >
                {tech}
              </span>
            ))}

          {technologies.length > 3 && (
            <span className="text-xs px-2 py-1 text-textMuted">
              +{technologies.length - 3}
            </span>
          )}

        </div>

        {/* LINKS */}
        <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-white/5">

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-textMuted hover:text-textMain transition-colors flex items-center text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={16} className="mr-1.5" />
              Code
            </a>
          )}

          {project.deployed_url && (
            <a
              href={project.deployed_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors flex items-center text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} className="mr-1.5" />
              Live Demo
            </a>
          )}

        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;