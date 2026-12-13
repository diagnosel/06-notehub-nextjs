import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';

export const dynamic = 'force-dynamic';

export default async function Notes() {
  const queryClient = new QueryClient();
  const queryKey = ['notes', '', 1];

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: ({ signal }) => fetchNotes({ search: '', page: 1, signal }),
  });

  // Prefetch stores errors instead of throwing them to the route boundary.
  if (queryClient.getQueryState(queryKey)?.status === 'error') {
    throw new Error('Please try again later.');
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
