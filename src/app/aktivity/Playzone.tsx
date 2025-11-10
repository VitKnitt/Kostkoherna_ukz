import type { JSX } from 'react';
import { PlayzoneCard } from './PlayzoneCard';

export function Playzone(): JSX.Element {
  return (
    <section className="flex justify-evenly flex-wrap gap-10 p-5 pb-40">
      <article className="max-w-prose p-4 text-seven [&_*]:text-inherit">
        <h2 className="text-4xl font-bold mb-3">Herní zóna</h2>
        <p className="text-base text-xl leading-relaxed">
          V naší herní zóně si můžete užít široký výběr lego kostiček a nechat volně probíhat svou
          fantazii. Naše herní zóna je rozdělena do několika sekcí, které jsou vhodné pro různé
          věkové kategorie a úrovně dovedností:
        </p>
      </article>
      <PlayzoneCard />
    </section>
  );
}
