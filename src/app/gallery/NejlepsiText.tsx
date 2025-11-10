import type { JSX } from 'react';

export function NejlepsiText(): JSX.Element {
  return (
    <article className="max-w-prose p-4 pl-10">
      <h2 className="text-6xl text-seven font-bold mb-3">Galerie</h2>
      <p className="text-base text-seven text-xl leading-relaxed">
        Nahlédněte do světa plného barevných LEGO kostek a nápaditých modelů. Naše galerie zachycuje
        atmosféru KostkoHerny, momenty tvoření, hry i radosti dětí a dospělých. Inspirujte se a
        objevte, co všechno lze z lega postavit!
      </p>
    </article>
  );
}
