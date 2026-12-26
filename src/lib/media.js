export const photo = (id, width = 900) => /^https?:\/\//.test(id || '')
  ? id
  : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
