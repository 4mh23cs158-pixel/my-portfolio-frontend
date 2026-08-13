import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { PROFILE } from '../utils/constants';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await api.post('/api/contact/', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-textMain mb-6">Let's Connect</h1>
          <p className="text-lg text-textMuted mb-12">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Email</h3>
              <a href={`mailto:${PROFILE.email}`} className="text-xl text-textMain hover:text-primary transition-colors">
                {PROFILE.email}
              </a>
            </div>
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Location</h3>
              <p className="text-xl text-textMain">
                {PROFILE.location}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Socials</h3>
              <div className="flex space-x-6">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-textMain hover:text-primary transition-colors">GitHub</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-textMain hover:text-primary transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-textMuted mb-2">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-textMuted mb-2">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-textMuted mb-2">Your Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="Hello..."
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'loading'}
              className={`w-full py-4 rounded-lg font-bold flex items-center justify-center transition-all ${
                status === 'loading' ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20'
              }`}
            >
              {status === 'loading' ? 'Sending...' : (
                <>Send Message <Send size={18} className="ml-2" /></>
              )}
            </button>

            {status === 'success' && (
              <div className="flex items-center text-green-400 mt-4 bg-green-400/10 p-3 rounded-lg">
                <CheckCircle size={18} className="mr-2" /> Message sent successfully!
              </div>
            )}
            
            {status === 'error' && (
              <div className="flex items-center text-red-400 mt-4 bg-red-400/10 p-3 rounded-lg">
                <AlertCircle size={18} className="mr-2" /> Unable to send your message. Please try again.
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
