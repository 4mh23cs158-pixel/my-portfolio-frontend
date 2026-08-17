import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import CertificationCard from '../components/CertificationCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const CertificationsPage = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await api.get('/api/certifications/');
        setCertifications(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCerts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-textMain mb-4">Certificate Vault</h1>
        <p className="text-lg text-textMuted max-w-2xl">
          Continuous learning is key. Here are some of the professional certifications and courses I've completed.
        </p>
      </div>

      {loading && <Loading message="Loading certifications..." />}
      {error && <ErrorMessage message="Unable to load certifications right now." />}
      {!loading && !error && certifications.length === 0 && (
        <div className="text-center py-20 border border-white/5 rounded-2xl bg-surface/30">
          <p className="text-xl text-textMuted">Certifications are coming soon.</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <CertificationCard cert={cert} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CertificationsPage;
