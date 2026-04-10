import React, { useEffect, useState } from 'react';
import { getAllUsers, getAllDecisions, verifyUser, deleteUser } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [tab, setTab] = useState('users');

  const loadData = () => {
    getAllUsers().then(r=>setUsers(r.data)).catch(()=>{});
    getAllDecisions().then(r=>setDecisions(r.data)).catch(()=>{});
  };
  useEffect(loadData, []);

  const handleVerify = async (id, isVerified) => { await verifyUser(id, { isVerified }); loadData(); };
  const handleDelete = async (id) => { await deleteUser(id); loadData(); };

  const totalUsers = users.length;
  const highTrust = users.filter(u=>u.trustScore>=70).length;
  const lowTrust = users.filter(u=>u.trustScore<40).length;
  const avgTrust = totalUsers ? Math.round(users.reduce((s,u)=>s+u.trustScore,0)/totalUsers) : 0;

  const trustData = users.map(u=>({name:u.name?.split(' ')[0],score:u.trustScore}));
  const zoneData = [
    {name:'Safe (70+)',value:users.filter(u=>u.trustScore>=70).length},
    {name:'Moderate (40-70)',value:users.filter(u=>u.trustScore>=40&&u.trustScore<70).length},
    {name:'Risk (<40)',value:users.filter(u=>u.trustScore<40).length},
  ];
  const ZONE_COLORS = ['#00ffaa','#f59e0b','#ef4444'];
  const tooltipStyle = {background:'#0f172a',border:'1px solid rgba(6,182,212,0.3)',borderRadius:'8px',color:'#e0f7ff'};

  return (
    <div className="animate-fade-in" style={{maxWidth:'1280px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.8rem',fontWeight:700}}>⚡ <span className="neon-text">RealityOS Admin Dashboard</span></h1>
      <p style={{color:'var(--text-muted)',fontSize:'0.8rem',letterSpacing:'0.15em',textTransform:'uppercase',marginTop:'4px'}}>Monitor · Control · Analyze · Trust Systems</p>

      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px',marginTop:'24px'}}>
        <div className="stat-card"><p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Total Users</p><p className="font-heading" style={{fontSize:'2rem',fontWeight:700}}>{totalUsers}</p></div>
        <div className="stat-card"><p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>High Trust</p><p className="font-heading neon-text-green" style={{fontSize:'2rem',fontWeight:700}}>{highTrust}</p></div>
        <div className="stat-card"><p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Low Trust</p><p className="font-heading neon-text-red" style={{fontSize:'2rem',fontWeight:700}}>{lowTrust}</p></div>
        <div className="stat-card"><p style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Avg Trust</p><p className="font-heading neon-text" style={{fontSize:'2rem',fontWeight:700}}>{avgTrust}</p></div>
      </div>

      <div className="glass-card" style={{padding:'24px',marginTop:'24px'}}>
        <h2 className="font-heading neon-text-green" style={{fontSize:'0.8rem',marginBottom:'8px'}}>🏥 System Health</h2>
        <div style={{display:'flex',alignItems:'center',gap:'8px'}}><span style={{width:'12px',height:'12px',borderRadius:'50%',background:'var(--neon-green)'}} className="glow-pulse" /><span style={{fontSize:'0.85rem'}}>All Systems Operational</span></div>
      </div>

      <div style={{display:'flex',gap:'8px',marginTop:'24px'}}>
        {['users','decisions','trust'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={tab===t?'neon-btn':'neon-btn-outline'} style={{fontSize:'0.7rem'}}>
            {t==='users'?'👥 Manage Users':t==='decisions'?'📋 Decisions':'📊 Trust Monitor'}
          </button>
        ))}
      </div>

      {tab==='users'&&(
        <div className="glass-card" style={{marginTop:'24px',overflow:'hidden'}}>
          <div style={{padding:'16px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem'}}>👥 All Users</h2></div>
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Trust</th><th>Verified</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u._id}>
                  <td style={{fontWeight:600}}>{u.name}</td>
                  <td style={{color:'var(--text-muted)'}}>{u.email}</td>
                  <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                  <td className="font-heading" style={{fontWeight:700}}>{u.trustScore}</td>
                  <td><span className={`badge ${u.isVerified?'badge-yes':'badge-no'}`}>{u.isVerified?'Yes':'No'}</span></td>
                  <td>
                    <div style={{display:'flex',gap:'8px'}}>
                      <button onClick={()=>handleVerify(u._id,!u.isVerified)} style={{padding:'4px 12px',borderRadius:'4px',fontSize:'0.7rem',fontWeight:600,border:'none',cursor:'pointer',background:u.isVerified?'rgba(249,115,22,0.2)':'rgba(0,255,170,0.2)',color:u.isVerified?'var(--neon-orange)':'var(--neon-green)'}}>{u.isVerified?'✖ Unverify':'✅ Verify'}</button>
                      {u.role!=='admin'&&<button onClick={()=>handleDelete(u._id)} style={{padding:'4px 12px',borderRadius:'4px',fontSize:'0.7rem',fontWeight:600,border:'none',cursor:'pointer',background:'rgba(239,68,68,0.2)',color:'var(--neon-red)'}}>🗑️</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==='decisions'&&(
        <div className="glass-card" style={{marginTop:'24px',overflow:'hidden'}}>
          <div style={{padding:'16px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem'}}>📋 All Decisions</h2></div>
          <table>
            <thead><tr><th>User</th><th>Decision</th><th>Status</th><th>Accuracy</th><th>Date</th></tr></thead>
            <tbody>
              {decisions.map(d=>(
                <tr key={d._id}>
                  <td style={{fontWeight:600}}>{d.userName}</td>
                  <td>{d.title}</td>
                  <td><span className={`badge badge-${d.status}`}>{d.status}</span></td>
                  <td className="font-heading" style={{fontWeight:700}}>{d.accuracy!=null?<span className="neon-text-green">{d.accuracy}%</span>:'—'}</td>
                  <td style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>{new Date(d.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {decisions.length===0&&<tr><td colSpan={5} style={{textAlign:'center',padding:'32px',color:'var(--text-muted)'}}>No decisions</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {tab==='trust'&&(
        <div style={{marginTop:'24px'}}>
          <div className="glass-card" style={{padding:'24px',marginBottom:'24px'}}>
            <h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>📊 Advanced Trust Monitor</h2>
            <p style={{fontSize:'0.85rem',color:'var(--text-muted)',marginBottom:'16px'}}>Average Trust Score: <strong style={{color:'var(--text)'}}>{avgTrust}</strong></p>
            <ResponsiveContainer width="100%" height={300}><BarChart data={trustData}><XAxis dataKey="name" stroke="#64748b" fontSize={12}/><YAxis stroke="#64748b" fontSize={12} domain={[0,100]}/><Tooltip contentStyle={tooltipStyle}/><Bar dataKey="score" radius={[6,6,0,0]}>{trustData.map((e,i)=><Cell key={i} fill={e.score>=70?'#00ffaa':e.score>=40?'#f59e0b':'#ef4444'}/>)}</Bar></BarChart></ResponsiveContainer>
          </div>
          <div className="glass-card" style={{padding:'24px'}}>
            <h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>Risk Zones</h2>
            <ResponsiveContainer width="100%" height={250}><PieChart><Pie data={zoneData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({name,value})=>`${name}: ${value}`}>{zoneData.map((_,i)=><Cell key={i} fill={ZONE_COLORS[i]}/>)}</Pie><Tooltip contentStyle={tooltipStyle}/></PieChart></ResponsiveContainer>
          </div>
        </div>
      )}

      <div style={{marginTop:'24px'}}>
        <h2 className="font-heading neon-text-yellow" style={{fontSize:'0.8rem',marginBottom:'12px'}}>⚡ Quick Control Panel</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'12px'}}>
          <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>setTab('users')}>👥 Manage Users</button>
          <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>setTab('decisions')}>📋 Decisions</button>
          <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>setTab('trust')}>📊 Trust Monitor</button>
          <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>{window.location.href='/leaderboard'}}>🏆 Leaderboard</button>
        </div>
      </div>
    </div>
  );
};
export default AdminPanel;
