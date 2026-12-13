// lib/cache.js
const store = new Map();

export async function getCache(key) {
  const data = store.get(key);
  if (!data) return null;

  if (Date.now() > data.expireAt) {
    store.delete(key);
    return null;
  }
  return data.value;
}

export async function setCache(key, value, ttl) {
  store.set(key, {
    value,
    expireAt: Date.now() + ttl * 1000,
  });
}
