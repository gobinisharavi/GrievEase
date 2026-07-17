import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllComplaints, updateComplaintStatus, deleteComplaint, getDashboardStats } from '../services/api';

function AdminDashboard({ currentUser, setCurrentUser }) {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    const [complaintsRes, statsRes] = await Promise.all([
      getAllComplaints(),
      getDashboardStats(),
    ]);
    setComplaints(complaintsRes.data);
    setStats(statsRes.data);
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'ADMIN') {
      navigate('/login');
      return;
    }
    fetchData();
  }, [currentUser, navigate, fetchData]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleStatusChange = async (id, status) => {
    await updateComplaintStatus(id, status);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this complaint?')) {
      await deleteComplaint(id);
      fetchData();
    }
  };

  if (!currentUser) return null;

  const filteredComplaints =
    filter === 'ALL' ? complaints : complaints.filter((c) => c.status === filter);

  return (
    <div>
      <div className="nav-bar">
        <h3>Admin Dashboard</h3>
        <div>
          <span style={{ marginRight: 16 }}>Hi, {currentUser.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="container">
        <div className="stats-row">
          <div className="stat-box">
            <h2>{stats.total}</h2>
            <p>Total</p>
          </div>
          <div className="stat-box">
            <h2>{stats.pending}</h2>
            <p>Pending</p>
          </div>
          <div className="stat-box">
            <h2>{stats.inProgress}</h2>
            <p>In Progress</p>
          </div>
          <div className="stat-box">
            <h2>{stats.resolved}</h2>
            <p>Resolved</p>
          </div>
        </div>

        <div className="card">
          <h3>All Complaints</h3>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 200 }}>
            <option value="ALL">All</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>

          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Category</th>
                <th>Description</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.map((c) => (
                <tr key={c.id}>
                  <td>{c.user?.name}</td>
                  <td>{c.category}</td>
                  <td>{c.description}</td>
                  <td>{c.priority}</td>
                  <td><span className={`badge ${c.status}`}>{c.status.replace('_', ' ')}</span></td>
                  <td>
                    <select
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                      style={{ marginBottom: 6 }}
                    >
                      <option value="PENDING">Pending</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                    <button className="danger" onClick={() => handleDelete(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
