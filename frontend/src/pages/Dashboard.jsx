import { useState, useEffect } from 'react';
import './Dashboard.css';
import { inquiryAPI } from '../api';

export default function Dashboard({ token, onLogout, onNavigate }) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const admin = JSON.parse(localStorage.getItem('admin') || '{}');

  useEffect(() => {
    fetchInquiries();
  }, []);

  async function fetchInquiries() {
    setLoading(true);
    setError('');
    try {
      const response = await inquiryAPI.getAll(token);
      setInquiries(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    onLogout();
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="header-right">
          <span>Welcome, {admin.name}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button
          onClick={() => onNavigate('inquiries')}
          className="nav-btn"
        >
          Inquiries
        </button>
        <button onClick={() => onNavigate('analytics')} className="nav-btn">
          Analytics
        </button>
        <button onClick={() => onNavigate('insights')} className="nav-btn">
          Insights
        </button>
      </nav>

      <main className="dashboard-content">
        <div className="dashboard-section">
          <h2>Customer Inquiries</h2>
          <button onClick={fetchInquiries} className="refresh-btn">
            Refresh
          </button>

          {loading && <p className="loading">Loading inquiries...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && inquiries.length === 0 && (
            <p className="no-data">No inquiries yet</p>
          )}

          {!loading && inquiries.length > 0 && (
            <div className="inquiries-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Category</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry._id}>
                      <td>{inquiry.name}</td>
                      <td>{inquiry.email}</td>
                      <td>{inquiry.subject}</td>
                      <td>
                        <div className="category-cell">
                          <span className={`category ${inquiry.category}`}>
                            {inquiry.category}
                          </span>
                          {inquiry.predictedByML && <span className="ml-chip">AI</span>}
                        </div>
                      </td>
                      <td className="message-cell">{inquiry.message}</td>
                      <td className="date-cell">
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
