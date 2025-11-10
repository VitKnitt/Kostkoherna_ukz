import { ExhibitionCard } from './ExhibitionCard';
import type { JSX } from 'react';

export function Exhibition(): JSX.Element {
  return (
    <section className="flex justify-evenly flex-wrap gap-10 p-5 pb-40">
      <article className="max-w-prose p-4 text-seven [&_*]:text-inherit">
        <h2 className="text-4xl font-bold mb-3">Výstava lego modelů</h2>
        <p className="text-base text-xl leading-relaxed">
          Prozkoumejte naši úžasnou výstavu lego modelů v Hradci Králové. Naše výstava zahrnuje
          širokou škálu tematických modelů, které potěší návštěvníky všech věkových kategorií. Každý
          model je pečlivě vyroben a představuje skvělý zdroj inspirace pro vaše vlastní stavby:
        </p>
      </article>
      <ExhibitionCard />
    </section>
  );
}
