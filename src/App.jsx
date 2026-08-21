import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import ListingPage from './pages/ListingPage';

export default function App() {
  return (
    <>
      <ListingPage />
      <Analytics />
    </>
  );
}

