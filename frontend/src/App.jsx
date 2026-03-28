import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Users from './pages/Users';
import Teachers from './pages/Teachers';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

function Navigation() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <button onClick={handleLogout}>Logout</button>
  );
}

function App() {
  const isAuthenticated = !!localStorage.getItem('token');
  
  return (
    <Router>
      <div className="container">
        <div className="nav">
          <div style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.05em', marginRight: '2rem' }}>
            MONOLITH<span style={{ fontWeight: 300, opacity: 0.5 }}>.SYS</span>
          </div>
          {!isAuthenticated && <Link to="/login">Login</Link>}
          {!isAuthenticated && <Link to="/register">Register</Link>}
          {isAuthenticated && <Link to="/users">Users</Link>}
          {isAuthenticated && <Link to="/teachers">Teachers</Link>}
          {isAuthenticated && <Navigation />}
        </div>
        
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
          <Route path="/teachers" element={<PrivateRoute><Teachers /></PrivateRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
