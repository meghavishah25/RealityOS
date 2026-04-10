import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../services/api';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => { getAllUsers().then(r => setUsers(r.data.sort((a,b)=>b.trustScore-a.trustScore))).catch(()=>{}); }, []);

  const medals = ['🥇','🥈','🥉'];
  const tier = (s) => s>=90?'💎 Diamond':s>=75?'🏅 Gold':s>=50?'🥈 Silver':'🥉 Bronze';
  const trustColor = (s) => s>=70?'neon-text-green':s>=40?'neon-text-yellow':'neon-text-red';
  const barColor = (s) => s>=70?'green':s>=40?'yellow':'red';

  const top3 = users.slice(0,3);
  const rest = users.slice(3);

  return (
    <div className="animate-fade-in" style={{maxWidth:'1000px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'24px'}}>🏆 Trust Leaderboard</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'16px',marginBottom:'24px'}}>
        {top3.map((u,i)=>(
          <div key={u._id} className={`glass-card ${i===0?'glow-pulse':''}`} style={{padding:'24px',textAlign:'center',...(i===0?{boxShadow:'0 0 20px rgba(6,182,212,0.3)',border:'2px solid rgba(6,182,212,0.5)'}:{})}}>
            <div style={{fontSize:'2.5rem',marginBottom:'8px'}}>{medals[i]}</div>
            <div style={{width:'48px',height:'48px',borderRadius:'50%',background:'rgba(6,182,212,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.2rem',margin:'0 auto 8px'}} className="font-heading neon-text">{u.name?.charAt(0)}</div>
            <p className="font-heading" style={{fontWeight:700,fontSize:'0.85rem'}}>{u.name}</p>
            <p className={`font-heading ${trustColor(u.trustScore)}`} style={{fontSize:'1.5rem',fontWeight:700,marginTop:'4px'}}>{u.trustScore}</p>
            <p style={{fontSize:'0.7rem',color:'var(--text-muted)',marginTop:'4px'}}>{tier(u.trustScore)}</p>
            {u.isVerified && <span style={{fontSize:'0.7rem'}} className="neon-text-green">✅ Verified</span>}
          </div>
        ))}
      </div>
      {rest.length>0&&(
        <div className="glass-card" style={{overflow:'hidden'}}>
          <table>
            <thead><tr><th>Rank</th><th>Name</th><th>Trust</th><th>Tier</th><th>Verified</th><th>Score Bar</th></tr></thead>
            <tbody>
              {rest.map((u,i)=>(
                <tr key={u._id}>
                  <td className="font-heading" style={{fontWeight:700}}>#{i+4}</td>
                  <td style={{fontWeight:600}}>{u.name}</td>
                  <td className={`font-heading ${trustColor(u.trustScore)}`} style={{fontWeight:700}}>{u.trustScore}</td>
                  <td style={{fontSize:'0.75rem'}}>{tier(u.trustScore)}</td>
                  <td>{u.isVerified?'✅':'❌'}</td>
                  <td style={{width:'120px'}}><div className="trust-bar"><div className={`trust-bar-fill ${barColor(u.trustScore)}`} style={{width:`${u.trustScore}%`}} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default Leaderboard;
