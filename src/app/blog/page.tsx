import Blog from './Blog';
import type { JSX } from 'react';

export default function Home(): JSX.Element {
  return (
    <section className="flex flex-col justify-evenly bg-gradient-to-b from-[#9ed8e9ff] to-ten">
      <Blog />
    </section>
  );
}
