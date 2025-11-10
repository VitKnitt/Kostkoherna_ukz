import boxes from '../../assets/imgHerna/activity/sell.png';
import Image from 'next/image';
import type { JSX } from 'react';
import Link from 'next/link';

export function AktivityShop(): JSX.Element {
  return (
    <section className="flex justify-evenly items-center flrx-row flex-wrap pt-20 pb-36">
      <article className="max-w-prose p-4 text-seven [&_*]:text-inherit">
        <h2 className="text-4xl text-three font-bold mb-3 pb-4">Prodej LEGO stavebnic</h2>
        <p className="text-base text-xl text-six leading-relaxed">
          Odneste si domů kousek světa LEGO! V našem obchodě najdete široký výběr stavebnic,
          minifigurek i speciálních edic pro děti, dospělé i sběratele. Nabízíme nejnovější sety i
          oblíbené klasiky, které vám připomenou chvíle strávené v KostkoHerně.
        </p>
        <Link
          href={'/shop'}
          className="text-one text-2xl p-2 border-2
         border-three rounded-xl 
        bg-three hover:bg-four hover:border-four hover:text-three"
        >
          Shop
        </Link>
      </article>

      <Image src={boxes} alt="lego figure collage" className="max-w-[40%] h-auto" unoptimized />
    </section>
  );
}
