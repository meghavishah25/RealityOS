import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('realityos_user') || 'null');

  if (!user) return null;

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/decisions', label: 'Decisions' },
    { to: '/profile', label: 'Profile' },
    { to: '/insights', label: 'Insights' },
    { to: '/verify', label: 'Verify' },
    { to: '/leaderboard', label: 'Leaderboard' },
    ...(user.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : []),
  ];

  const logout = () => {
    localStorage.removeItem('realityos_user');
    navigate('/login');
  };

  return (
    <nav>
      <div className="nav-inner">
        <Link to="/dashboard" className="font-heading neon-text" style={{fontWeight:700,fontSize:'1.1rem',letterSpacing:'0.15em'}}>RealityOS</Link>
        <div style={{display:'flex',alignItems:'center',gap:'4px'}}>
          {links.map(l => (
            <Link key={l.to} to={l.to} className={location.pathname === l.to ? 'active' : ''}>{l.label}</Link>
          ))}
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
