import type { JSX } from 'react';
import NejlepsiGallery from './NejlepsiGallery';
import { NejlepsiText } from './NejlepsiText';

export default function Galerie(): JSX.Element {
  return (
    <section className="bg-gradient-to-b from-[#9ed8e9ff] to-ten flex flex-col justify-center items-center py-20 pt-40">
      <NejlepsiText />
      <NejlepsiGallery />
    </section>
  );
}
