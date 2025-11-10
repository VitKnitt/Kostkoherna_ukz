import type { JSX } from 'react';

export function IntroIntro(): JSX.Element {
  return (
    <section
      className="relative
          bg-[url('/BGHerna/hernaIntro.jpeg')]
          bg-center bg-no-repeat bg-cover bg-fixed
          flex justify-start flex-wrap gap-10 p-5 py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-0"></div>
      <article className="max-w-prose p-4 pl-10 z-10 bg-one bg-opacity-[70%]">
        <h1 className="mb-4 text-6xl sm:text-7xl pb-3 font-bold text-three">
          První Lego herna v Hradci Králové
        </h1>
        <h2 className="mb-4 text-2xl font-bold pb-3 border-b-4">
          Kostkoherna v Hradci Králové je herna a výstava LEGO modelů, kde si děti i dospělí užijí
          svět plný barevných kostek.
        </h2>
      </article>
    </section>
  );
}
