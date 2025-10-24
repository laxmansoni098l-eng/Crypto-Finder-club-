'use client';

import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BookIntro() {
  const [isClient, setIsClient] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => {
      setAnimationFinished(true);
    }, 5000); // Total duration of the animation

    return () => clearTimeout(timer);
  }, []);

  if (animationFinished && isClient) {
    return null;
  }

  return (
    <div className="book-intro-container fixed inset-0 z-50 flex items-center justify-center bg-[#0a0000]">
      <div className="book relative h-[600px] w-[400px]">
        {/* Back Cover / Initial State */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 to-neutral-800 shadow-2xl"></div>

        {/* Pages */}
        <div
          className="book-page absolute inset-0 bg-neutral-200"
          style={{ animationDelay: '2.5s' }}
        ></div>
        <div
          className="book-page absolute inset-0 bg-neutral-200"
          style={{ animationDelay: '2.7s' }}
        ></div>

        {/* Front Cover */}
        <div className="book-cover absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a0000] via-[#2d0a0a] to-[#3d0000] text-white shadow-2xl [backface-visibility:hidden]">
          <Globe className="h-24 w-24 animate-pulse text-primary" />
          <h1 className="mt-4 text-3xl font-bold tracking-widest text-primary-foreground">
            Crypto Finder Club
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The adventure begins...
          </p>
        </div>
      </div>
    </div>
  );
}
