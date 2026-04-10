import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../services/api';

const Profile = () => {
  const stored = JSON.parse(localStorage.getItem('realityos_user'));
  const [user, setUser] = useState(stored);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name||'');
  const [bio, setBio] = useState(user?.bio||'');
  const [phone, setPhone] = useState(user?.phone||'');
  const [skills, setSkills] = useState(user?.skills?.join(', ')||'');

  useEffect(() => { getProfile().then(r=>{ setUser(r.data); setName(r.data.name); setBio(r.data.bio); setPhone(r.data.phone); setSkills(r.data.skills?.join(', ')); }).catch(()=>{}); }, []);

  const handleSave = async () => {
    const skillArr = skills.split(',').map(s=>s.trim()).filter(Boolean);
    const { data } = await updateProfile({ name, bio, phone, skills: skillArr });
    setUser(data);
    localStorage.setItem('realityos_user', JSON.stringify({...data, token: stored.token}));
    setEditing(false);
  };

  if (!user) return null;
  const trustColor = user.trustScore >= 70 ? 'green' : user.trustScore >= 40 ? 'yellow' : 'red';

  return (
    <div className="animate-fade-in" style={{maxWidth:'800px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'24px'}}>👤 Your Profile</h1>
      <div className="glass-card" style={{padding:'24px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'16px',marginBottom:'24px'}}>
          <div style={{width:'64px',height:'64px',borderRadius:'50%',background:'rgba(6,182,212,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem'}} className="font-heading neon-text">{user.name?.charAt(0)}</div>
          <div>
            <h2 className="font-heading" style={{fontSize:'1.2rem',fontWeight:700}}>{user.name}</h2>
            <p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>{user.email}</p>
            <div style={{display:'flex',gap:'8px',marginTop:'4px'}}>
              <span className={`badge badge-${user.role}`}>{user.role}</span>
              {user.isVerified && <span className="badge badge-yes">✅ Verified</span>}
            </div>
          </div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'16px',marginBottom:'24px'}}>
          <div className="stat-card"><p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Trust Score</p><p className="font-heading neon-text-green" style={{fontSize:'1.5rem',fontWeight:700}}>{user.trustScore}</p><div className="trust-bar" style={{marginTop:'8px'}}><div className={`trust-bar-fill ${trustColor}`} style={{width:`${user.trustScore}%`}} /></div></div>
          <div className="stat-card"><p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Completeness</p><p className="font-heading neon-text" style={{fontSize:'1.5rem',fontWeight:700}}>{user.profileCompleteness}%</p><div className="trust-bar" style={{marginTop:'8px'}}><div className="trust-bar-fill blue" style={{width:`${user.profileCompleteness}%`}} /></div></div>
          <div className="stat-card"><p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Activity</p><p className="font-heading" style={{fontSize:'1.5rem',fontWeight:700}}>{user.activityCount||0}</p></div>
        </div>
        {editing ? (
          <div>
            <div style={{marginBottom:'12px'}}><label style={{display:'block',fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:'4px'}}>Name</label><input value={name} onChange={e=>setName(e.target.value)} className="cyber-input" /></div>
            <div style={{marginBottom:'12px'}}><label style={{display:'block',fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:'4px'}}>Bio</label><textarea value={bio} onChange={e=>setBio(e.target.value)} className="cyber-input" style={{minHeight:'80px'}} /></div>
            <div style={{marginBottom:'12px'}}><label style={{display:'block',fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:'4px'}}>Phone</label><input value={phone} onChange={e=>setPhone(e.target.value)} className="cyber-input" /></div>
            <div style={{marginBottom:'16px'}}><label style={{display:'block',fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:'4px'}}>Skills (comma separated)</label><input value={skills} onChange={e=>setSkills(e.target.value)} className="cyber-input" /></div>
            <div style={{display:'flex',gap:'12px'}}><button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={handleSave}>Save Profile</button><button className="neon-btn-outline" style={{fontSize:'0.7rem'}} onClick={()=>setEditing(false)}>Cancel</button></div>
          </div>
        ) : (
          <div>
            <p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Bio</p><p style={{marginBottom:'12px'}}>{user.bio||'No bio set'}</p>
            <p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Phone</p><p style={{marginBottom:'12px'}}>{user.phone||'Not provided'}</p>
            <p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>Skills</p>
            <div style={{display:'flex',flexWrap:'wrap',gap:'8px',margin:'8px 0 16px'}}>
              {user.skills?.length > 0 ? user.skills.map(s=><span key={s} style={{padding:'4px 8px',borderRadius:'4px',fontSize:'0.75rem',background:'rgba(6,182,212,0.1)',color:'var(--neon-blue)'}}>{s}</span>) : <span style={{color:'var(--text-muted)',fontSize:'0.85rem'}}>No skills added</span>}
            </div>
            <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>setEditing(true)}>Edit Profile</button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Profile;
