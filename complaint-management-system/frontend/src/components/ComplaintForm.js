import React, { useState } from 'react';
import { raiseComplaint } from '../services/api';

function ComplaintForm({ currentUser, onComplaintRaised }) {
  const [form, setForm] = useState({ category: 'Electricity', description: '', priority: 'MEDIUM' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    try {
      await raiseComplaint({ ...form, user: { id: currentUser.id } });
      setSuccess(true);
      setForm({ category: 'Electricity', description: '', priority: 'MEDIUM' });
      if (onComplaintRaised) onComplaintRaised();
    } catch (err) {
      setError('Could not raise complaint. Try again.');
    }
  };

  return (
    <div className="card">
      <h3>Raise a Complaint</h3>
      {error && <p className="error-text">{error}</p>}
      {success && <p style={{ color: '#10b981' }}>Complaint raised successfully!</p>}
      <form onSubmit={handleSubmit}>
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Electricity">Electricity</option>
          <option value="Water">Water</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Security">Security</option>
          <option value="Other">Other</option>
        </select>
        <textarea
          name="description"
          placeholder="Describe your complaint..."
          rows="3"
          value={form.description}
          onChange={handleChange}
          required
        />
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <button type="submit">Submit Complaint</button>
      </form>
    </div>
  );
}

export default ComplaintForm;
