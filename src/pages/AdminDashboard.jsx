import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Plus, Edit2, Trash2 } from 'lucide-react';
import api from '../services/api';

const AdminDashboard = () => {
  const { isAuthenticated, loading, logout, checkStatus } = useAuth();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('projects');
  const [data, setData] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [message, setMessage] = useState('');

  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    // If auth state is already determined and not authenticated
    if (!loading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, loading, navigate]);

  const fetchData = async () => {
    setIsLoadingData(true);
    try {
      const endpoint = activeTab === 'projects' ? '/api/projects/' : '/api/certifications/';
      const res = await api.get(endpoint);
      setData(res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        checkStatus(); // Force auth re-check
      } else {
        setMessage('Error fetching data');
      }
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [activeTab, isAuthenticated]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleEdit = (item) => {
    setFormData(item);
    setIsEditing(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      const endpoint = activeTab === 'projects' ? `/api/projects/${id}` : `/api/certifications/${id}`;
      await api.delete(endpoint);
      setMessage('Item deleted successfully.');
      fetchData();
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
         setMessage('Your admin session has expired. Please log in again.');
      } else {
         setMessage('Failed to delete item.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const endpoint = activeTab === 'projects' ? '/api/projects/' : '/api/certifications/';
      
      if (formData.id) {
        await api.put(`${endpoint}${formData.id}`, formData);
        setMessage('Item updated successfully.');
      } else {
        await api.post(endpoint, formData);
        setMessage('Item created successfully.');
      }
      setIsEditing(false);
      setFormData({});
      fetchData();
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
         setMessage('Your admin session has expired. Please log in again.');
      } else {
         setMessage('Failed to save item.');
      }
    }
  };

  if (loading || (!isAuthenticated && !loading)) {
    return null;
  }

  const projectFields = [
    { name: 'title', label: 'Title', type: 'text' },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'technologies', label: 'Technologies (comma separated)', type: 'text' },
    { name: 'github_url', label: 'GitHub URL', type: 'text' },
    { name: 'deployed_url', label: 'Deployed URL', type: 'text' },
    { name: 'image_url', label: 'Image URL', type: 'text' },
  ];

  const certFields = [
    { name: 'title', label: 'Title', type: 'text' },
    { name: 'organization', label: 'Organization', type: 'text' },
    { name: 'issue_date', label: 'Issue Date', type: 'text' },
    { name: 'certificate_url', label: 'Certificate URL', type: 'text' },
    { name: 'image_url', label: 'Image URL', type: 'text' },
  ];

  const currentFields = activeTab === 'projects' ? projectFields : certFields;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
        <h1 className="text-3xl font-heading font-bold text-textMain">Admin Dashboard</h1>
        <button onClick={handleLogout} className="btn-secondary flex items-center text-sm px-4 py-2">
          <LogOut size={16} className="mr-2" /> Logout
        </button>
      </div>

      {message && (
        <div className="bg-surface/80 border border-primary/30 text-primary p-4 rounded-lg mb-8 text-center flex justify-between items-center">
          {message}
          <button onClick={() => setMessage('')} className="text-textMuted hover:text-textMain">✕</button>
        </div>
      )}

      <div className="flex space-x-4 mb-8">
        <button 
          onClick={() => { setActiveTab('projects'); setIsEditing(false); setFormData({}); }}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${activeTab === 'projects' ? 'bg-primary text-white' : 'bg-surface text-textMuted hover:bg-surface/80'}`}
        >
          Manage Projects
        </button>
        <button 
          onClick={() => { setActiveTab('certifications'); setIsEditing(false); setFormData({}); }}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${activeTab === 'certifications' ? 'bg-primary text-white' : 'bg-surface text-textMuted hover:bg-surface/80'}`}
        >
          Manage Certifications
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 glass-card p-6 h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-6">{formData.id ? 'Edit' : 'Add New'} {activeTab === 'projects' ? 'Project' : 'Certification'}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {currentFields.map(field => (
              <div key={field.name}>
                <label className="block text-xs font-medium text-textMuted mb-1">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    required
                    rows="3"
                    className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-sm text-textMain focus:outline-none focus:border-primary resize-none"
                    value={formData[field.name] || ''}
                    onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                  />
                ) : (
                  <input
                    type="text"
                    required
                    className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-sm text-textMain focus:outline-none focus:border-primary"
                    value={formData[field.name] || ''}
                    onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                  />
                )}
              </div>
            ))}
            
            <div className="pt-4 flex space-x-4">
              <button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white py-2 rounded transition-colors text-sm font-medium">
                {formData.id ? 'Save Changes' : 'Create Item'}
              </button>
              {formData.id && (
                <button 
                  type="button" 
                  onClick={() => { setIsEditing(false); setFormData({}); }}
                  className="px-4 py-2 border border-white/10 rounded hover:bg-white/5 text-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-2">
          {isLoadingData ? (
            <div className="text-center py-20 text-textMuted animate-pulse">Loading data...</div>
          ) : data.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-xl bg-surface/20 text-textMuted">
              No items found. Create one to get started.
            </div>
          ) : (
            <div className="space-y-4">
              {data.map(item => (
                <div key={item.id} className="glass-card p-5 flex justify-between items-center group">
                  <div>
                    <h3 className="font-bold text-textMain">{item.title}</h3>
                    <p className="text-sm text-textMuted mt-1">
                      {activeTab === 'projects' ? item.technologies : item.organization}
                    </p>
                  </div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEdit(item)}
                      className="p-2 bg-surface hover:bg-white/10 rounded transition-colors text-blue-400"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-2 bg-surface hover:bg-red-500/20 rounded transition-colors text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
