import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BookingPage from './pages/BookingPage'
import OwnerDashboard from './pages/OwnerDashboard';
import UserBookingsPage from './pages/UserBookingsPage';
import GamesPage from './pages/GamesPage';
import { Navigate } from 'react-router-dom';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/booking"
          element={isAuthenticated ? <BookingPage /> : <Navigate to="/" />}
        />  
        <Route
          path="/my-bookings"
          element={isAuthenticated ? <UserBookingsPage /> : <Navigate to="/" />}
        />
        <Route
          path="/owner/dashboard"
          element={isAuthenticated ? <OwnerDashboard /> : <Navigate to="/" />}
        />
        <Route
        path="/games"
        element={isAuthenticated ? <GamesPage /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}


export default App;