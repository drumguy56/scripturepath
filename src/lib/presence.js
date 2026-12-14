import { getToken } from '@/api/client';

// Tells the server this user is in the app. Runs while the tab is visible, about once a minute.
export function startPresence() {
  let timer = null;
  const ping = async () => {
    if (document.visibilityState !== 'visible') return;
    const token = await getToken().catch(() => null);
    if (!token) return;
    fetch('/api/presence/ping', {
      method: 'POST',
      credentials: 'include',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  };
  ping();
  timer = window.setInterval(ping, 60000);
  const onVisible = () => document.visibilityState === 'visible' && ping();
  document.addEventListener('visibilitychange', onVisible);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}
