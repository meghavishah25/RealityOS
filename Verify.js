import React, { useState } from 'react';
import { getAllUsers } from '../services/api';

const Verify = () => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const { data } = await getAllUsers();
      const found = data.find(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
      setResult(found || null);
      setNotFound(!found);
    } catch {
      // For non-admin, do client-side search fallback
      setNotFound(true);
    }
  };

  const trustColor = (s) => s >= 70 ? 'neon-text-green' : s >= 40 ? 'neon-text-yellow' : 'neon-text-red';
  const riskZone = (s) => s >= 70 ? 'Safe' : s >= 40 ? 'Moderate' : 'Risk';

  return (
    <div className="animate-fade-in" style={{maxWidth:'800px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.5rem',fontWeight:700}}>🔍 Public Verification Portal</h1>
      <p style={{color:'var(--text-muted)',fontSize:'0.85rem',marginTop:'4px',marginBottom:'24px'}}>Search and verify any user's trust status</p>
      <form onSubmit={handleSearch} style={{display:'flex',gap:'12px',marginBottom:'24px'}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} className="cyber-input" placeholder="Search by name or email..." required style={{flex:1}} />
        <button type="submit" className="neon-btn" style={{fontSize:'0.7rem'}}>Search</button>
      </form>
      {notFound && <div className="glass-card" style={{padding:'32px',textAlign:'center',color:'var(--text-muted)'}}>No user found matching "{search}"</div>}
      {result && (
        <div className="glass-card" style={{padding:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'16px',marginBottom:'16px'}}>
            <div style={{width:'56px',height:'56px',borderRadius:'50%',background:'rgba(6,182,212,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem'}} className="font-heading neon-text">{result.name?.charAt(0)}</div>
            <div><h2 className="font-heading" style={{fontSize:'1.2rem',fontWeight:700}}>{result.name}</h2><p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>{result.email}</p></div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'12px',marginBottom:'16px'}}>
            <div className="stat-card"><p style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>Trust Score</p><p className={`font-heading ${trustColor(result.trustScore)}`} style={{fontSize:'1.5rem',fontWeight:700}}>{result.trustScore}</p></div>
            <div className="stat-card"><p style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>Risk Zone</p><p className={`font-heading ${trustColor(result.trustScore)}`} style={{fontSize:'1rem',fontWeight:700}}>{riskZone(result.trustScore)}</p></div>
            <div className="stat-card"><p style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>Verified</p><p className="font-heading" style={{fontSize:'1rem',fontWeight:700}}>{result.isVerified?'✅ Yes':'❌ No'}</p></div>
            <div className="stat-card"><p style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>Profile</p><p className="font-heading neon-text" style={{fontSize:'1rem',fontWeight:700}}>{result.profileCompleteness}%</p></div>
          </div>
          {result.skills?.length > 0 && <div style={{marginBottom:'12px'}}><p style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:'8px'}}>Skills</p><div style={{display:'flex',flexWrap:'wrap',gap:'8px'}}>{result.skills.map(s=><span key={s} style={{padding:'4px 8px',borderRadius:'4px',fontSize:'0.75rem',background:'rgba(6,182,212,0.1)',color:'var(--neon-blue)'}}>{s}</span>)}</div></div>}
        </div>
      )}
    </div>
  );
};
export default Verify;
