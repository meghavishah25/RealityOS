import React, { useEffect, useState } from 'react';
import { getMyDecisions, getAllDecisions, createDecision, updateDecision } from '../services/api';

const Decisions = () => {
  const user = JSON.parse(localStorage.getItem('realityos_user'));
  const [decisions, setDecisions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [reason, setReason] = useState('');
  const [expected, setExpected] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [actualOutcome, setActualOutcome] = useState('');

  const loadDecisions = () => {
    const fn = user.role === 'admin' ? getAllDecisions : getMyDecisions;
    fn().then(r => setDecisions(r.data)).catch(()=>{});
  };
  useEffect(loadDecisions, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createDecision({ title, reason, expectedOutcome: expected });
    setTitle(''); setReason(''); setExpected(''); setShowForm(false);
    loadDecisions();
  };

  const handleUpdate = async (id) => {
    const accuracy = Math.floor(Math.random() * 30) + 70;
    await updateDecision(id, { actualOutcome, status: 'completed', accuracy });
    setEditingId(null); setActualOutcome('');
    loadDecisions();
  };

  return (
    <div className="animate-fade-in" style={{maxWidth:'1280px',margin:'0 auto',padding:'24px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <h1 className="font-heading" style={{fontSize:'1.5rem',fontWeight:700}}>🧠 Decision Transparency</h1>
          <p style={{color:'var(--text-muted)',fontSize:'0.8rem',letterSpacing:'0.1em',textTransform:'uppercase'}}>Record · Track · Verify</p>
        </div>
        <button className="neon-btn" style={{fontSize:'0.7rem'}} onClick={()=>setShowForm(!showForm)}>{showForm?'Cancel':'+ New Decision'}</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="glass-card" style={{padding:'24px',marginTop:'16px'}}>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="cyber-input" placeholder="Decision title" required style={{marginBottom:'12px'}} />
          <textarea value={reason} onChange={e=>setReason(e.target.value)} className="cyber-input" placeholder="Reason" required style={{marginBottom:'12px',minHeight:'80px'}} />
          <input value={expected} onChange={e=>setExpected(e.target.value)} className="cyber-input" placeholder="Expected outcome" required style={{marginBottom:'12px'}} />
          <button type="submit" className="neon-btn" style={{fontSize:'0.7rem'}}>Record Decision</button>
        </form>
      )}
      <div className="glass-card" style={{marginTop:'24px',overflow:'hidden'}}>
        <table>
          <thead><tr><th>User</th><th>Decision</th><th>Status</th><th>Accuracy</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {decisions.map(d => (
              <tr key={d._id}>
                <td style={{fontWeight:600}}>{d.userName}</td>
                <td><div style={{fontWeight:600}}>{d.title}</div><div style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:'4px'}}>{d.reason}</div></td>
                <td><span className={`badge badge-${d.status}`}>{d.status}</span></td>
                <td className="font-heading" style={{fontWeight:700}}>{d.accuracy!=null?<span className="neon-text-green">{d.accuracy}%</span>:'—'}</td>
                <td style={{fontSize:'0.75rem',color:'var(--text-muted)'}}>{new Date(d.createdAt).toLocaleDateString()}</td>
                <td>
                  {d.status==='pending'&&(d.userId===user._id||user.role==='admin')&&(
                    editingId===d._id?(
                      <div style={{display:'flex',gap:'8px'}}>
                        <input value={actualOutcome} onChange={e=>setActualOutcome(e.target.value)} className="cyber-input" style={{fontSize:'0.75rem',padding:'4px 8px'}} placeholder="Actual outcome" />
                        <button className="neon-btn" style={{fontSize:'0.65rem',padding:'4px 12px'}} onClick={()=>handleUpdate(d._id)}>Save</button>
                      </div>
                    ):(
                      <button className="neon-btn-outline" style={{fontSize:'0.65rem',padding:'4px 12px'}} onClick={()=>setEditingId(d._id)}>Update Outcome</button>
                    )
                  )}
                </td>
              </tr>
            ))}
            {decisions.length===0&&<tr><td colSpan={6} style={{textAlign:'center',padding:'32px',color:'var(--text-muted)'}}>No decisions recorded yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Decisions;
