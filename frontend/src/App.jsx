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

  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <div className="nav">
      {!isAuthenticated && <Link to="/login">Login</Link>}
      {!isAuthenticated && <Link to="/register">Register</Link>}
      {isAuthenticated && <Link to="/users">Users List</Link>}
      {isAuthenticated && <Link to="/teachers">Teachers List</Link>}
      {isAuthenticated && <button onClick={handleLogout} style={{marginLeft: 'auto'}}>Logout</button>}
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="container">
        <h2>Web Application Portal</h2>
        <Navigation />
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
