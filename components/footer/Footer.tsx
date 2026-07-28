import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface py-8 mt-12">
      <div className="container text-sm text-muted flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {year} TeleTransformers — All rights reserved.</div>
        <div className="flex gap-4">
          <a href="/privacy" className="hover:text-white">Privacy</a>
          <a href="/terms" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}
