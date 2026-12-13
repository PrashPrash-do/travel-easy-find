import { useEffect, useState } from 'react';
import { readBookings, writeBookings } from '@/bookings';

const MyBookings = () => {
  const [list, setList] = useState(readBookings);
  useEffect(() => {
    const sync = () => setList(readBookings());
    window.addEventListener('bookings', sync);
    return () => window.removeEventListener('bookings', sync);
  }, []);
  return (
    <section id="bookings" className="max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-2">My Bookings</h2>
      <p className="text-gray-500 mb-4">Demo bookings, saved only in this browser.</p>
      {!list.length && <p>No bookings yet.</p>}
      {list.map((b) => (
        <div key={b.id} className="flex items-center justify-between gap-3 border-b py-3">
          <span>{b.title}</span>
          <span className="whitespace-nowrap">₹{b.price.toFixed(2)}
            <button className="ml-4 text-red-600" onClick={() => writeBookings(list.filter((x) => x.id !== b.id))}>Cancel</button>
          </span>
        </div>
      ))}
    </section>
  );
};

export default MyBookings;
