import React, { useState } from 'react';
import { API_BASE } from '../config';

export default function Auth({ onLogin }){
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });

  async function submit(e){
    e.preventDefault();
    const url = `${API_BASE}/auth/${mode==='login'?'login':'register'}`;
    const res = await fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    if(res.ok) onLogin(data);
    else alert(data.msg || 'Error');
  }

  return (<div>
    <form onSubmit={submit}>
      {mode==='register' && <input placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />}
      <input placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <button type='submit'>{mode==='login'?'Login':'Register'}</button>
      <button type='button' onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'Create account':'Have account?'}</button>
    </form>
  </div>);
}
