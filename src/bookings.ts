export interface Booking { id: number; title: string; price: number; }
const KEY = 'travelnest.bookings';
export const readBookings = (): Booking[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
export const writeBookings = (list: Booking[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage unavailable */ }
  window.dispatchEvent(new Event('bookings'));
};
export const addBooking = (title: string, price: number) =>
  writeBookings([...readBookings(), { id: Date.now(), title, price }]);
