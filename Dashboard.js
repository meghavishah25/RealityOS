import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProfile, getMyDecisions } from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('realityos_user')));
  const [decisions, setDecisions] = useState([]);

  useEffect(() => {
    getProfile().then(r => { setUser(r.data); localStorage.setItem('realityos_user', JSON.stringify({...r.data, token: user.token})); }).catch(()=>{});
    getMyDecisions().then(r => setDecisions(r.data)).catch(()=>{});
  }, []);

  if (!user) return null;
  const completed = decisions.filter(d => d.status === 'completed');
  const avgAcc = completed.length ? Math.round(completed.reduce((s,d) => s + (d.accuracy||0), 0) / completed.length) : 0;
  const trustColor = user.trustScore >= 70 ? 'green' : user.trustScore >= 40 ? 'yellow' : 'red';

  return (
    <div className="animate-fade-in" style={{maxWidth:'1280px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.8rem',fontWeight:700}}>⚡ Welcome, <span className="neon-text">{user.name}</span></h1>
      <p style={{color:'var(--text-muted)',fontSize:'0.8rem',letterSpacing:'0.15em',textTransform:'uppercase',marginTop:'4px'}}>Your RealityOS Dashboard · Trust & Transparency</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'16px',marginTop:'24px'}}>
        <div className="stat-card">
          <p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Trust Score</p>
          <p className="font-heading neon-text-green" style={{fontSize:'2rem',fontWeight:700}}>{user.trustScore}</p>
          <div className="trust-bar" style={{marginTop:'12px'}}><div className={`trust-bar-fill ${trustColor}`} style={{width:`${user.trustScore}%`}} /></div>
        </div>
        <div className="stat-card">
          <p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Total Decisions</p>
          <p className="font-heading" style={{fontSize:'2rem',fontWeight:700}}>{decisions.length}</p>
        </div>
        <div className="stat-card">
          <p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Completed</p>
          <p className="font-heading neon-text-green" style={{fontSize:'2rem',fontWeight:700}}>{completed.length}</p>
        </div>
        <div className="stat-card">
          <p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Avg Accuracy</p>
          <p className="font-heading neon-text" style={{fontSize:'2rem',fontWeight:700}}>{avgAcc}%</p>
        </div>
      </div>
      <div className="glass-card" style={{padding:'24px',marginTop:'24px'}}>
        <h2 className="font-heading neon-text-green" style={{fontSize:'0.8rem',marginBottom:'12px'}}>🔧 Quick Actions</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'12px'}}>
          <Link to="/decisions" className="neon-btn" style={{fontSize:'0.7rem'}}>📋 Decisions</Link>
          <Link to="/profile" className="neon-btn" style={{fontSize:'0.7rem'}}>👤 Profile</Link>
          <Link to="/insights" className="neon-btn" style={{fontSize:'0.7rem'}}>📊 Insights</Link>
          <Link to="/verify" className="neon-btn" style={{fontSize:'0.7rem'}}>🔍 Verify User</Link>
        </div>
      </div>
      <div className="glass-card" style={{padding:'24px',marginTop:'24px'}}>
        <h2 className="font-heading neon-text-green" style={{fontSize:'0.8rem',marginBottom:'8px'}}>🛡️ Account Status</h2>
        <p style={{fontSize:'0.85rem'}}>Verified: {user.isVerified ? <span className="badge badge-yes">✅ Verified</span> : <span className="badge badge-no">❌ Not Verified</span>}</p>
        <p style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:'8px'}}>Complete your profile and get admin verification to increase your trust score.</p>
      </div>
    </div>
  );
};
export default Dashboard;
