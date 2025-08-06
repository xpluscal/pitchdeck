'use client';
import { useState, useEffect } from 'react';
import PitchDeck from '../components/PitchDeck';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <PitchDeck />
    </div>
  );
}
