import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-9xl font-light tracking-tighter text-divider mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-12 uppercase tracking-widest">Page Not Found</p>
        <Link 
          to="/" 
          className="inline-block bg-text-primary text-white px-10 py-4 rounded-full text-sm tracking-widest uppercase"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
