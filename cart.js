const KEY = "shopfront-cart";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const write = (c) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} };

export const getCart = read;
export const count = () => Object.values(read()).reduce((a, b) => a + b, 0);
export function add(id) { const c = read(); c[id] = (c[id] || 0) + 1; write(c); }
export function remove(id) {
  const c = read();
  if (c[id] > 1) c[id]--; else delete c[id];
  write(c);
}
export function clear() { write({}); }
