// Stockage partagé : Firebase Realtime Database si configuré,
// sinon « mode démo » local (localStorage, synchronisé entre onglets).
import { FIREBASE_CONFIG } from './config.js?v=2';

const ROOT = 'mf2027';
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';

function setPath(obj, path, value) {
  const keys = path.split('/');
  let o = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (typeof o[keys[i]] !== 'object' || o[keys[i]] === null) o[keys[i]] = {};
    o = o[keys[i]];
  }
  const last = keys[keys.length - 1];
  if (value === null || value === undefined) delete o[last];
  else o[last] = value;
}

function localStore() {
  const KEY = 'mf2027.demo';
  let state = {};
  const listeners = new Set();
  let chan = null;
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { state = {}; }
  try { chan = new BroadcastChannel(KEY); } catch { chan = null; }
  const emit = () => listeners.forEach((cb) => cb(structuredClone(state)));
  if (chan) chan.onmessage = (e) => { state = e.data || {}; emit(); };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* plein ou bloqué */ }
    if (chan) chan.postMessage(state);
    emit();
  };
  return {
    mode: 'demo',
    subscribe(cb) { listeners.add(cb); setTimeout(() => cb(structuredClone(state)), 0); },
    onConnection(cb) { cb(true); },
    async set(path, value) { setPath(state, path, value); save(); },
    async update(changes) { for (const [p, v] of Object.entries(changes)) setPath(state, p, v); save(); },
  };
}

async function firebaseStore(cfg) {
  const { initializeApp } = await import(FB + 'firebase-app.js');
  const { getDatabase, ref, onValue, set, update } = await import(FB + 'firebase-database.js');
  const db = getDatabase(initializeApp(cfg));
  return {
    mode: 'firebase',
    subscribe(cb, onError) {
      onValue(ref(db, ROOT), (snap) => cb(snap.val() || {}), (err) => onError && onError(err));
    },
    onConnection(cb) {
      onValue(ref(db, '.info/connected'), (snap) => cb(snap.val() === true));
    },
    set(path, value) { return set(ref(db, ROOT + '/' + path), value ?? null); },
    update(changes) {
      const c = {};
      for (const [p, v] of Object.entries(changes)) c[p] = v ?? null;
      return update(ref(db, ROOT), c);
    },
  };
}

export async function openStore() {
  if (FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL) return firebaseStore(FIREBASE_CONFIG);
  return localStore();
}
