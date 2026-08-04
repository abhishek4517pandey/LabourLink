import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BrowseServices from './BrowseServices';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('q') || '';

  return <BrowseServices initialSearch={initialSearch} title="Search results" subtitle="Find the right professional for your next project with instant search and filters." />;
}
