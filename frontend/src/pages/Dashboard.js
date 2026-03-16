import React, { useState, useEffect } from 'react';
import { leadsAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await leadsAPI.getAnalytics();
      setAnalytics(response.data.analytics);
      setError('');
    } catch (err) {
      setError('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">CRM Dashboard</h1>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </div>

      {analytics && (
        <>
          <div className="dashboard">
            <div className="stat-card">
              <div className="stat-label">Total Leads</div>
              <div className="stat-value">{analytics.totalLeads}</div>
            </div>

            <div className="stat-card warning">
              <div className="stat-label">New Leads</div>
              <div className="stat-value">{analytics.newLeads}</div>
            </div>

            <div className="stat-card">
              <div className="stat-label">Contacted</div>
              <div className="stat-value">{analytics.contactedLeads}</div>
            </div>

            <div className="stat-card success">
              <div className="stat-label">Converted</div>
              <div className="stat-value">{analytics.convertedLeads}</div>
            </div>

            <div className="stat-card danger">
              <div className="stat-label">Lost</div>
              <div className="stat-value">{analytics.lostLeads}</div>
            </div>

            <div className="stat-card">
              <div className="stat-label">Conversion Rate</div>
              <div className="stat-value">{analytics.conversionRate}%</div>
            </div>

            <div className="stat-card success">
              <div className="stat-label">Total Value</div>
              <div className="stat-value">${analytics.totalValue}</div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Quick Stats</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <p style={{ margin: '0.5rem 0', color: 'var(--light-text)' }}>Avg leads per day</p>
                <p style={{ margin: '0.5rem 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {analytics.totalLeads}
                </p>
              </div>
              <div>
                <p style={{ margin: '0.5rem 0', color: 'var(--light-text)' }}>Pending follow-up</p>
                <p style={{ margin: '0.5rem 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {analytics.newLeads + analytics.contactedLeads}
                </p>
              </div>
              <div>
                <p style={{ margin: '0.5rem 0', color: 'var(--light-text)' }}>Win rate</p>
                <p style={{ margin: '0.5rem 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {analytics.conversionRate}%
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
