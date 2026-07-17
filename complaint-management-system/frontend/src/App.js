import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import ComplaintList from './components/ComplaintList';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/complaints"
          element={<ComplaintList currentUser={currentUser} setCurrentUser={setCurrentUser} />}
        />
        <Route
          path="/admin"
          element={<AdminDashboard currentUser={currentUser} setCurrentUser={setCurrentUser} />}
        />
        <Route path="*" element={<Navigate to={currentUser ? '/complaints' : '/login'} />} />
      </Routes>
    </Router>
  );
}

export default App;
