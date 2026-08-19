// Browser Notification Helper

export function isNotificationSupported() {
  return 'Notification' in window;
}

export async function requestNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  const permission = await Notification.requestPermission();
  return permission;
}

export function sendLocalNotification(title, options = {}) {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return null;
  }
  try {
    return new Notification(title, {
      icon: '/vite.svg',
      badge: '/vite.svg',
      ...options
    });
  } catch (err) {
    console.warn('Could not send notification:', err);
    return null;
  }
}

export function checkAndNotifyRevisions(dueCount, overdueCount) {
  if (dueCount === 0 && overdueCount === 0) return;
  if (!isNotificationSupported() || Notification.permission !== 'granted') return;

  const title = `🔔 DSA Revision Tracker`;
  let body = '';
  if (dueCount > 0 && overdueCount > 0) {
    body = `You have ${dueCount} problems due today and ${overdueCount} overdue!`;
  } else if (dueCount > 0) {
    body = `You have ${dueCount} problems scheduled for revision today.`;
  } else if (overdueCount > 0) {
    body = `⚠️ ${overdueCount} DSA revisions are overdue. Keep your streak alive!`;
  }

  sendLocalNotification(title, { body, tag: 'dsa-revision-reminder' });
}
