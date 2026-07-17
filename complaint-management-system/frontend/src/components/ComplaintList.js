import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintForm from './ComplaintForm';
import { getComplaintsByUser } from '../services/api';

function ComplaintList({ currentUser, setCurrentUser }) {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  const fetchComplaints = useCallback(async () => {
    if (!currentUser) return;
    const res = await getComplaintsByUser(currentUser.id);
    setComplaints(res.data);
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    fetchComplaints();
  }, [currentUser, navigate, fetchComplaints]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <div>
      <div className="nav-bar">
        <h3>Complaint Management System</h3>
        <div>
          <span style={{ marginRight: 16 }}>Hi, {currentUser.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="container">
        <ComplaintForm currentUser={currentUser} onComplaintRaised={fetchComplaints} />

        <div className="card">
          <h3>My Complaints</h3>
          {complaints.length === 0 ? (
            <p>No complaints raised yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Raised On</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <td>{c.category}</td>
                    <td>{c.description}</td>
                    <td>{c.priority}</td>
                    <td><span className={`badge ${c.status}`}>{c.status.replace('_', ' ')}</span></td>
                    <td>{new Date(c.createdDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ComplaintList;
