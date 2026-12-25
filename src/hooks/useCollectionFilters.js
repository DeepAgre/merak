import { useState } from 'react';

export default function useCollectionFilters() {
  const [category, setCategory] = useState('All creations');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('curated');

  return { category, setCategory, query, setQuery, sort, setSort };
}
