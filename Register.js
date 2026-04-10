import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be 6+ characters'); return; }
    try {
      const { data } = await register({ name, email, password });
      localStorage.setItem('realityos_user', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'16px'}}>
      <div className="glass-card animate-fade-in" style={{padding:'32px',width:'100%',maxWidth:'420px'}}>
        <div style={{textAlign:'center',marginBottom:'32px'}}>
          <h1 className="font-heading neon-text" style={{fontSize:'1.8rem',fontWeight:700}}>Join RealityOS</h1>
          <p style={{color:'var(--text-muted)',fontSize:'0.85rem',letterSpacing:'0.15em',textTransform:'uppercase'}}>Create your verifiable identity</p>
        </div>
        <form onSubmit={handleSubmit}>
          {error && <div className="neon-text-red" style={{textAlign:'center',fontSize:'0.85rem',background:'rgba(239,68,68,0.1)',padding:'8px',borderRadius:'8px',marginBottom:'16px'}}>{error}</div>}
          <div style={{marginBottom:'16px'}}>
            <label style={{display:'block',fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:'4px'}}>Full Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} className="cyber-input" placeholder="Your name" required />
          </div>
          <div style={{marginBottom:'16px'}}>
            <label style={{display:'block',fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:'4px'}}>Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="cyber-input" placeholder="you@example.com" required />
          </div>
          <div style={{marginBottom:'20px'}}>
            <label style={{display:'block',fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:'4px'}}>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="cyber-input" placeholder="Min 6 characters" required />
          </div>
          <button type="submit" className="neon-btn" style={{width:'100%'}}>Initialize Profile</button>
        </form>
        <p style={{textAlign:'center',marginTop:'20px',fontSize:'0.85rem',color:'var(--text-muted)'}}>
          Already registered? <Link to="/login" style={{color:'var(--neon-blue)'}}>Login</Link>
        </p>
      </div>
    </div>
  );
};
export default Register;
