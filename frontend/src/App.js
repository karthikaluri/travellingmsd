import React, { useState, useEffect } from 'react';
import { API_BASE } from './config';
import Tours from './components/Tours';
import Auth from './components/Auth';
import Bookings from './components/Bookings';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  function handleLogin(data){
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token); setUser(data.user);
  }
  function handleLogout(){ localStorage.removeItem('token'); localStorage.removeItem('user'); setToken(null); setUser(null); }

  return (<div className='app'>
    <header><h1>Travel Booking</h1>
      <div className='auth'>
        {user ? (<><span>Hi, {user.name}</span><button onClick={handleLogout}>Logout</button></>) : <Auth onLogin={handleLogin} />}
      </div>
    </header>
    <main>
      <Tours token={token} />
      {user && <Bookings token={token} />}
    </main>
  </div>);
}
