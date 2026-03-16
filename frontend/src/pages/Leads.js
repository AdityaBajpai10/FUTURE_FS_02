import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    source: '',
    search: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchLeads();
  }, [filters]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await leadsAPI.getLeads(filters);
      setLeads(response.data.leads);
      setError('');
    } catch (err) {
      setError('Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadsAPI.deleteLead(id);
        fetchLeads();
      } catch (err) {
        setError('Failed to delete lead');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await leadsAPI.updateLead(id, { status: newStatus });
      fetchLeads();
    } catch (err) {
      setError('Failed to update lead');
    }
  };

  const getStatusBadgeClass = (status) => {
    return `badge badge-${status}`;
  };

  if (loading && leads.length === 0) return <LoadingSpinner />;

  return (
    <div className="container">
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="card-title">Leads</h1>
          <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>
            + New Lead
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="filters">
          <input
            type="text"
            name="search"
            placeholder="Search by name, email..."
            value={filters.search}
            onChange={handleFilterChange}
            style={{ flex: 1 }}
          />
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>
          <select name="source" value={filters.source} onChange={handleFilterChange}>
            <option value="">All Sources</option>
            <option value="website">Website</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="referral">Referral</option>
            <option value="social-media">Social Media</option>
          </select>
        </div>
      </div>

      {leads.length > 0 ? (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Status</th>
                <th>Source</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id}>
                  <td>
                    <strong>
                      {lead.firstName} {lead.lastName}
                    </strong>
                  </td>
                  <td>{lead.email}</td>
                  <td>{lead.company || '-'}</td>
                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                      style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="converted">Converted</option>
                      <option value="lost">Lost</option>
                    </select>
                  </td>
                  <td>
                    <span className={getStatusBadgeClass(lead.source)}>{lead.source}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => navigate(`/leads/${lead._id}`)}
                      style={{ marginRight: '0.5rem' }}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(lead._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p>No leads found. Create your first lead!</p>
          <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>
            + New Lead
          </button>
        </div>
      )}
    </div>
  );
};

export default Leads;
