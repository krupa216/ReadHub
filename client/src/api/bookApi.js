const BASE_URL = '/api/books';

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

export async function fetchBooks(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.genre && params.genre !== 'All') query.set('genre', params.genre);
  if (params.status && params.status !== 'All') query.set('status', params.status);
  if (params.sort) query.set('sort', params.sort);
  if (params.favorite) query.set('favorite', 'true');

  const queryString = query.toString();
  const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

  const response = await fetch(url);
  return handleResponse(response);
}

export async function fetchBookById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  return handleResponse(response);
}

export async function fetchStats() {
  const response = await fetch(`${BASE_URL}/stats`);
  return handleResponse(response);
}

export async function createBook(bookData) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData),
  });
  return handleResponse(response);
}

export async function updateBook(id, bookData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData),
  });
  return handleResponse(response);
}

export async function toggleFavorite(id) {
  const response = await fetch(`${BASE_URL}/${id}/favorite`, {
    method: 'PATCH',
  });
  return handleResponse(response);
}

export async function updateRating(id, rating) {
  const response = await fetch(`${BASE_URL}/${id}/rating`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating }),
  });
  return handleResponse(response);
}

export async function deleteBook(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
