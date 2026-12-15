const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = 'Ошибка сервера';
    try {
      const data = await res.json();
      if (data && data.error) message = data.error;
    } catch {
      // ignore JSON parse error
    }
    throw new Error(message);
  }

  return res.json();
}

export const newsApi = {
  getAll: () => request('/news'),
  getById: (id) => request(`/news/${id}`),
  create: (payload) =>
    request('/news', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`/news/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/news/${id}`, { method: 'DELETE' }),
};

export const reviewsApi = {
  getAll: (type) => request(type ? `/reviews?type=${encodeURIComponent(type)}` : '/reviews'),
  create: (payload) =>
    request('/reviews', { method: 'POST', body: JSON.stringify(payload) }),
  remove: (id) => request(`/reviews/${id}`, { method: 'DELETE' }),
};

export const questionsApi = {
  getAll: () => request('/questions'),
  create: (payload) =>
    request('/questions', { method: 'POST', body: JSON.stringify(payload) }),
  toggleAnswered: (id, answered) =>
    request(`/questions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ answered }),
    }),
  remove: (id) => request(`/questions/${id}`, { method: 'DELETE' }),
};
