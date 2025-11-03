import React, { useEffect, useState } from 'react';
import { API_BASE } from '../config';

export default function Tours({ token }){
  const [tours, setTours] = useState([]);
  const [selected, setSelected] = useState(null);
  const [seats, setSeats] = useState(1);

  useEffect(()=>{ fetchTours(); }, []);
  async function fetchTours(){
    const res = await fetch(`${API_BASE}/tours`);
    const data = await res.json();
    setTours(data);
  }

  async function book(tourId){
    if(!token){ return alert('Please login to book'); }
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST', headers: { 'Content-Type':'application/json', 'Authorization': 'Bearer '+token },
      body: JSON.stringify({ tourId, seats })
    });
    const data = await res.json();
    if(res.ok) { alert('Booked!'); fetchTours(); }
    else alert(data.msg || 'Error booking');
  }

  return (<section>
    <h2>Tours</h2>
    {tours.map(t=> (<div className='tour-card' key={t._id}>
      <h3>{t.title} - ${t.price}</h3>
      <p>{t.description}</p>
      <p>Duration: {t.durationDays || '-'} days | Seats: {t.seatsAvailable}</p>
      <div>
        <input type='number' min='1' value={seats} onChange={e=>setSeats(Number(e.target.value))} />
        <button onClick={()=>book(t._id)}>Book</button>
      </div>
    </div>))}
  </section>);
}
