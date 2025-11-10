import coffee from '../../assets/imgHerna/activity/coffee.jpg';
import Image from 'next/image';
import type { JSX } from 'react';

export function Coffee(): JSX.Element {
  return (
    <section className="flex justify-evenly items-center flrx-row flex-wrap pt-20 pb-40">
      <Image src={coffee} alt="lego figure collage" className="max-w-[40%] h-auto" unoptimized />

      <article className="max-w-prose p-4 text-seven [&_*]:text-inherit">
        <h2 className="text-4xl text-three font-bold mb-3 pb-4">Káva a LEGO odpočinek</h2>
        <p className="text-base text-xl text-six leading-relaxed">
          Dopřejte si šálek skvělé kávy a chvíli klidu uprostřed světa LEGO. U našeho kavárenského
          stolku si můžete postavit drobný model, zahrát deskovky jako LEGO Člověče, nezlob se! nebo
          LEGO šachy a užít si pohodové chvíle s rodinou či přáteli. Naše útulné posezení i
          přátelský personál se postarají o váš příjemný zážitek.
        </p>
      </article>
    </section>
  );
}
