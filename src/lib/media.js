export const photo = (id, width = 900) => /^https?:\/\//.test(id || '')
  ? id
  : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;

export const photoSrcSet = (id, widths = [240, 360, 480, 720, 960, 1200]) => /^https?:\/\//.test(id || '')
  ? undefined
  : widths.map(width => `${photo(id, width)} ${width}w`).join(', ');
