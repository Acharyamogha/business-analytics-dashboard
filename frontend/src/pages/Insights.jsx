import { useState, useEffect } from 'react';
import './Insights.css';
import { insightsAPI } from '../api';

export default function Insights({ token, onNavigate }) {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInsights();
  }, []);

  async function fetchInsights() {
    setLoading(true);
    setError('');
    try {
      const response = await insightsAPI.getInsights(token);
      setInsights(response.data.insights);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch insights');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="insights-container">
      <div className="insights-header">
        <h2>Business Insights</h2>
        <div className="insights-nav">
          <button
            onClick={() => onNavigate('inquiries')}
            className="nav-btn"
          >
            Inquiries
          </button>
          <button
            onClick={() => onNavigate('analytics')}
            className="nav-btn"
          >
            Analytics
          </button>
          <button
            onClick={() => onNavigate('insights')}
            className="nav-btn active"
          >
            Insights
          </button>
        </div>
      </div>

      {loading && <div className="insights-loading">Generating insights...</div>}
      {error && <div className="insights-error">{error}</div>}

      {!loading && !error && (
        <div className="insights-content">
          {insights.length === 0 ? (
            <p className="no-insights">No insights available yet.</p>
          ) : (
            <div className="insights-list">
              {insights.map((insight, index) => (
                <div key={index} className="insight-card">
                  <div className="insight-icon">💡</div>
                  <p className="insight-text">{insight}</p>
                </div>
              ))}
            </div>
          )}
          <button onClick={fetchInsights} className="refresh-btn">
            Refresh Insights
          </button>
        </div>
      )}
    </div>
  );
}
