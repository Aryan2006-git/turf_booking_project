import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL;

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // user or admin
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

const endpoint =
  role === 'owner'
    ? `${API_BASE_URL}/api/owners/login`
    : `${API_BASE_URL}/api/users/login`;


  try {
    const response = await axios.post(endpoint, {
      email,
      password,
    });

    const data = response.data;

    localStorage.setItem('token', data.token);

    if (role === 'owner') {
      navigate('/owner/dashboard');
    } else {
      navigate('/booking');
    }
  } catch (error) {
    console.error('Login error:', error);
    const msg =
      error.response && error.response.data && error.response.data.msg
        ? error.response.data.msg
        : 'Server error';
    alert(msg);
  }
  };


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>TurfZone Login</h1>

        <form onSubmit={handleLogin} style={styles.form}>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.select}
          >
            <option value="user">Login as User</option>
            <option value="owner">Login as Turf Owner</option>
          </select>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        
        <p style={styles.footerText}>
          Don't have an account?{' '}
          <span style={styles.link} onClick={() => navigate('/register')}>
            Sign up
          </span>
        </p>
        
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom right, #d2f8d2, #a5e6a5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '40px',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
  },
  heading: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#2e7d32',
    textAlign: 'center',
    marginBottom: '24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  select: {
    padding: '12px 16px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #b2dfdb',
    outline: 'none',
  },
  input: {
    padding: '12px 16px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #b2dfdb',
    outline: 'none',
    transition: '0.2s ease',
  },
  button: {
    padding: '12px',
    backgroundColor: '#43a047',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
  },
  footerText: {
    marginTop: '16px',
    fontSize: '14px',
    textAlign: 'center',
    color: '#2e7d32',
  },
  link: {
    textDecoration: 'underline',
    cursor: 'pointer',
    color: '#1b5e20',
  },
};

export default LoginPage;
