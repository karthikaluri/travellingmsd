import React, { useEffect, useState } from 'react';
import { API_BASE } from '../config';

export default function Bookings({ token }){
  const [bookings, setBookings] = useState([]);
  useEffect(()=>{ load(); }, []);
  async function load(){
    const res = await fetch(`${API_BASE}/bookings/me`, { headers: { 'Authorization': 'Bearer '+token } });
    const data = await res.json();
    setBookings(data);
  }
  return (<section>
    <h2>Your Bookings</h2>
    {bookings.length===0 && <p>No bookings yet</p>}
    {bookings.map(b=> (<div className='tour-card' key={b._id}>
      <h3>{b.tour.title} - ${b.totalPrice}</h3>
      <p>Seats: {b.seats} | Status: {b.status}</p>
    </div>))}
  </section>);
}
