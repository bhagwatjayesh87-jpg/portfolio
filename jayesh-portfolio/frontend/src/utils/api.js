const API_BASE = '/api';

export async function submitContact(data) {
  const response = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to send message');
  }

  return response.json();
}

export async function fetchGitHubStats() {
  const response = await fetch(`${API_BASE}/github/stats`);
  if (!response.ok) throw new Error('Failed to fetch GitHub stats');
  return response.json();
}

export async function fetchGitHubEvents() {
  const response = await fetch(`${API_BASE}/github/events`);
  if (!response.ok) throw new Error('Failed to fetch GitHub events');
  return response.json();
}
