import React, { useEffect, useState } from 'react';
import { getAllUsers, getAllDecisions, getMyDecisions } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';

const Insights = () => {
  const user = JSON.parse(localStorage.getItem('realityos_user'));
  const [users, setUsers] = useState([]);
  const [decisions, setDecisions] = useState([]);

  useEffect(() => {
    if (user.role === 'admin') {
      getAllUsers().then(r=>setUsers(r.data)).catch(()=>{});
      getAllDecisions().then(r=>setDecisions(r.data)).catch(()=>{});
    } else {
      setUsers([user]);
      getMyDecisions().then(r=>setDecisions(r.data)).catch(()=>{});
    }
  }, []);

  const trustDist = [
    { name: '0-25', value: users.filter(u=>u.trustScore<=25).length, fill: '#ef4444' },
    { name: '26-50', value: users.filter(u=>u.trustScore>25&&u.trustScore<=50).length, fill: '#f59e0b' },
    { name: '51-75', value: users.filter(u=>u.trustScore>50&&u.trustScore<=75).length, fill: '#06b6d4' },
    { name: '76-100', value: users.filter(u=>u.trustScore>75).length, fill: '#00ffaa' },
  ];
  const decStats = [
    { name: 'Pending', value: decisions.filter(d=>d.status==='pending').length },
    { name: 'Completed', value: decisions.filter(d=>d.status==='completed').length },
    { name: 'Failed', value: decisions.filter(d=>d.status==='failed').length },
  ];
  const PIE_COLORS = ['#f59e0b','#00ffaa','#ef4444'];
  const accTrend = decisions.filter(d=>d.accuracy!=null).map((d,i)=>({name:`D${i+1}`,accuracy:d.accuracy}));
  const topUsers = [...users].sort((a,b)=>b.trustScore-a.trustScore).slice(0,5).map(u=>({name:u.name?.split(' ')[0],score:u.trustScore}));
  const tooltipStyle = { background:'#0f172a', border:'1px solid rgba(6,182,212,0.3)', borderRadius:'8px', color:'#e0f7ff' };

  return (
    <div className="animate-fade-in" style={{maxWidth:'1280px',margin:'0 auto',padding:'24px'}}>
      <h1 className="font-heading" style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'24px'}}>📊 Insights & Analytics</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(400px,1fr))',gap:'24px'}}>
        <div className="glass-card" style={{padding:'24px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>Trust Score Distribution</h2><ResponsiveContainer width="100%" height={250}><BarChart data={trustDist}><XAxis dataKey="name" stroke="#64748b" fontSize={12}/><YAxis stroke="#64748b" fontSize={12}/><Tooltip contentStyle={tooltipStyle}/><Bar dataKey="value" radius={[6,6,0,0]}>{trustDist.map((e,i)=><Cell key={i} fill={e.fill}/>)}</Bar></BarChart></ResponsiveContainer></div>
        <div className="glass-card" style={{padding:'24px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>Decision Status</h2><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={decStats} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({name,value})=>`${name}: ${value}`}>{decStats.map((_,i)=><Cell key={i} fill={PIE_COLORS[i]}/>)}</Pie><Tooltip contentStyle={tooltipStyle}/></PieChart></ResponsiveContainer></div>
        <div className="glass-card" style={{padding:'24px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>Decision Accuracy Trend</h2>{accTrend.length>0?<ResponsiveContainer width="100%" height={250}><LineChart data={accTrend}><CartesianGrid strokeDasharray="3 3" stroke="rgba(6,182,212,0.15)"/><XAxis dataKey="name" stroke="#64748b" fontSize={12}/><YAxis stroke="#64748b" fontSize={12}/><Tooltip contentStyle={tooltipStyle}/><Line type="monotone" dataKey="accuracy" stroke="#00ffaa" strokeWidth={2} dot={{fill:'#00ffaa',r:4}}/></LineChart></ResponsiveContainer>:<p style={{textAlign:'center',color:'var(--text-muted)',padding:'60px 0'}}>No completed decisions yet</p>}</div>
        <div className="glass-card" style={{padding:'24px'}}><h2 className="font-heading neon-text" style={{fontSize:'0.8rem',marginBottom:'16px'}}>Top Trusted Users</h2><ResponsiveContainer width="100%" height={250}><BarChart data={topUsers} layout="vertical"><XAxis type="number" stroke="#64748b" fontSize={12} domain={[0,100]}/><YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={80}/><Tooltip contentStyle={tooltipStyle}/><Bar dataKey="score" fill="#06b6d4" radius={[0,6,6,0]}/></BarChart></ResponsiveContainer></div>
      </div>
    </div>
  );
};
export default Insights;
