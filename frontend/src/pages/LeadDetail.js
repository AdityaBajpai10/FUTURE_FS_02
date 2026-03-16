import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { leadsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const LeadDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const response = await leadsAPI.getLead(id);
      setLead(response.data.lead);
      setFormData(response.data.lead);
      setError('');
    } catch (err) {
      setError('Failed to load lead');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      await leadsAPI.updateLead(id, formData);
      setLead(formData);
      setEditMode(false);
      setError('');
    } catch (err) {
      setError('Failed to save lead');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    try {
      const response = await leadsAPI.addNote(id, { text: noteText });
      setLead(response.data.lead);
      setNoteText('');
    } catch (err) {
      setError('Failed to add note');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!lead) return <div className="container"><p>Lead not found</p></div>;

  return (
    <div className="container">
      {error && <div className="alert alert-error">{error}</div>}

      <div className="lead-detail">
        <div>
          <div className="card">
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 className="card-title">
                {lead.firstName} {lead.lastName}
              </h1>
              <div>
                {!editMode && (
                  <>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditMode(true)}>
                      Edit
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate('/leads')} style={{ marginLeft: '0.5rem' }}>
                      Back
                    </button>
                  </>
                )}
              </div>
            </div>

            {editMode ? (
              <form>
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} disabled style={{ backgroundColor: 'var(--light-bg)' }} />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company || ''}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Deal Value ($)</label>
                  <input
                    type="number"
                    name="value"
                    value={formData.value || 0}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Next Follow-up Date</label>
                  <input
                    type="date"
                    name="nextFollowUp"
                    value={formData.nextFollowUp ? formData.nextFollowUp.split('T')[0] : ''}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="button" className="btn btn-primary" onClick={handleSave} style={{ marginRight: '0.5rem' }}>
                  Save
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditMode(false)}>
                  Cancel
                </button>
              </form>
            ) : (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Email</p>
                    <p style={{ fontWeight: '500' }}>{lead.email}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Phone</p>
                    <p style={{ fontWeight: '500' }}>{lead.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Company</p>
                    <p style={{ fontWeight: '500' }}>{lead.company || 'N/A'}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Status</p>
                    <p style={{ fontWeight: '500' }}>
                      <span className={`badge badge-${lead.status}`}>{lead.status}</span>
                    </p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Source</p>
                    <p style={{ fontWeight: '500' }}>{lead.source}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--light-text)', fontSize: '0.875rem' }}>Deal Value</p>
                    <p style={{ fontWeight: '500' }}>${lead.value || 0}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="notes-section">
            <h3>Notes</h3>

            <form onSubmit={handleAddNote} style={{ marginBottom: '1.5rem' }}>
              <div className="form-group">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add a note..."
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Add Note
              </button>
            </form>

            <div>
              {lead.notes && lead.notes.length > 0 ? (
                lead.notes.map((note, idx) => (
                  <div key={idx} className="note-item">
                    <div className="note-author">{note.createdBy}</div>
                    <div className="note-text">{note.text}</div>
                    <div className="note-time">
                      {new Date(note.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--light-text)', textAlign: 'center', padding: '1rem' }}>
                  No notes yet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
