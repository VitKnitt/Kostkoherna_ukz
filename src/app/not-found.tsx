'use client';

import type { JSX } from 'react';
import { useRouter } from 'next/navigation';

export default function NotFound(): JSX.Element {
  const router = useRouter();

  const handleGoBack = (): void => {
    router.back();
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-6 bg-one">
      <h1 className="text-7xl font-extrabold text-three mb-4">404</h1>
      <h2 className="text-4xl font-bold text-five mb-6">Ups! Stránka nenalezena</h2>
      <p className="text-xl mb-6">
        Vypadá to, že tahle stránka se někam zatoulala mezi kostkami. <br /> 🧱 Zkus se vrátit na
        hlavní stránku a postavit si cestu znovu!
      </p>
      <button
        className="px-6 py-3 bg-three text-white rounded-lg hover:bg-three/80 transition"
        onClick={handleGoBack}
      >
        zpět
      </button>
    </div>
  );
}
