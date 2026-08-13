import { motion } from 'framer-motion';
import { PROFILE } from '../utils/constants';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const skills = {
    "Languages": ["Python", "Java", "JavaScript", "HTML/CSS"],
    "Frontend": ["React", "Vite", "Tailwind CSS"],
    "Backend": ["FastAPI", "Node.js"],
    "Databases": ["PostgreSQL", "MongoDB", "SQL"],
    "Tools": ["Git", "GitHub", "Docker"],
    "AI / Data": ["Pandas", "Scikit-Learn"]
  };

  const journey = [
    { title: "AI Projects", number: "01", desc: "Exploring ML models and integrating AI features into web applications." },
    { title: "Full Stack Applications", number: "02", desc: "Building scalable and performant backends with modern interactive frontends." },
    { title: "Data & Analytics", number: "03", desc: "Working with data structures, databases, and deriving insights." },
    { title: "Exploring Product Thinking", number: "04", desc: "Focusing on user experience and solving real-world problems." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-10">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="text-secondary font-medium tracking-wide mb-4">
            Hi, I'm {PROFILE.name}
          </motion.h2>
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-heading font-bold text-textMain mb-6 leading-tight">
            {PROFILE.role}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-textMuted max-w-2xl mb-10">
            {PROFILE.tagline}
          </motion.p>
          <motion.p variants={itemVariants} className="text-lg text-textMuted max-w-2xl mb-12">
            {PROFILE.description}
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mb-16">
            <Link to="/projects" className="btn-primary flex items-center">
              View My Work <ArrowRight size={18} className="ml-2" />
            </Link>
            <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center">
              Download Resume <Download size={18} className="ml-2" />
            </a>
            <Link to="/contact" className="btn-secondary">
              Let's Connect
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center space-x-6 text-textMuted">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Github size={24} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-primary transition-colors">
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Currently Building */}
      <section className="py-20 border-t border-white/5">
        <h2 className="text-sm font-bold tracking-widest text-primary mb-12 uppercase">Currently Building</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {journey.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-4 -mt-4 text-8xl font-heading font-bold text-white/5 group-hover:text-primary/10 transition-colors">
                {item.number}
              </div>
              <h3 className="text-2xl font-heading font-bold text-textMain mb-3 relative z-10">{item.title}</h3>
              <p className="text-textMuted relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 border-t border-white/5">
        <h2 className="text-3xl font-heading font-bold text-textMain mb-12">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-textMuted leading-relaxed mb-6">
              I am a dedicated Computer Science Engineering Student with a passion for software development and artificial intelligence. My journey is driven by an intense curiosity to understand how systems work and how they can be improved to solve real problems.
            </p>
            <p className="text-textMuted leading-relaxed">
              When I'm not writing code, I'm usually exploring new tech trends, reading, or conceptualizing new project ideas. I believe in clean code, continuous learning, and sharing knowledge with the community.
            </p>
          </div>
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 text-secondary">My Journey</h3>
            <div className="space-y-4">
              <div className="flex">
                <div className="w-1/4 text-sm text-textMuted pt-1">Education</div>
                <div className="w-3/4">Pursuing Computer Science Engineering</div>
              </div>
              <div className="flex">
                <div className="w-1/4 text-sm text-textMuted pt-1">Focus</div>
                <div className="w-3/4">Full Stack & AI Integration</div>
              </div>
              <div className="flex">
                <div className="w-1/4 text-sm text-textMuted pt-1">Interests</div>
                <div className="w-3/4">Web Dev, Machine Learning, UI/UX</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 border-t border-white/5">
        <h2 className="text-3xl font-heading font-bold text-textMain mb-12">Technical Arsenal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface/30 p-6 rounded-2xl border border-white/5"
            >
              <h3 className="text-lg font-bold text-secondary mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <span key={skill} className="px-3 py-1.5 bg-white/5 text-sm text-textMain rounded-lg border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
