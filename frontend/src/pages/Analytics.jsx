import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './Analytics.css';
import { analyticsAPI } from '../api';

const COLORS = ['#667eea', '#764ba2', '#f57c00', '#388e3c'];

export default function Analytics({ token, onNavigate }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    setLoading(true);
    setError('');
    try {
      const response = await analyticsAPI.getAnalytics(token);
      setAnalytics(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="analytics-loading">Loading analytics...</div>;

  if (error) return <div className="analytics-error">{error}</div>;

  if (!analytics) return <div>No data available</div>;

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <div className="analytics-nav">
          <button
            onClick={() => onNavigate('inquiries')}
            className="nav-btn"
          >
            Inquiries
          </button>
          <button
            onClick={() => onNavigate('analytics')}
            className="nav-btn active"
          >
            Analytics
          </button>
          <button
            onClick={() => onNavigate('insights')}
            className="nav-btn"
          >
            Insights
          </button>
        </div>
      </div>

      {/* Total Inquiries Card */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Inquiries</h3>
          <p className="stat-number">{analytics.totalCount}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Category Distribution Pie Chart */}
        <div className="chart-box">
          <h3>Inquiries by Category</h3>
          {analytics.categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} (${value})`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No category data</p>
          )}
        </div>

        {/* Trend Line Chart */}
        <div className="chart-box">
          <h3>Inquiry Trends (Last 30 Days)</h3>
          {analytics.trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 12 }}
                />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#667eea"
                  dot={{ fill: '#667eea', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No trend data</p>
          )}
        </div>
      </div>

      <button onClick={fetchAnalytics} className="refresh-btn">
        Refresh Analytics
      </button>
    </div>
  );
}
