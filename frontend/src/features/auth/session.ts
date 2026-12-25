const KEY = 'infipaths:prototype-session';
export function hasSession() { return sessionStorage.getItem(KEY) === 'active'; }
export function startSession() { sessionStorage.setItem(KEY, 'active'); }
export function endSession() { sessionStorage.removeItem(KEY); }
