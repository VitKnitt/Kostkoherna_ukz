import build from '../../assets/imgHerna/activity/build.jpg';
import type { CardItemType } from '@/src/types/infoTypes';
import clovece from '../../assets/imgHerna/activity/clovece.png';
import Image from 'next/image';
import type { JSX } from 'react';
import pool from '../../assets/imgHerna/activity/pool.webp';

export function PlayzoneCard(): JSX.Element {
  const cards: CardItemType[] = [
    {
      title: 'LEGO a DUPLO bazénnky',
      description:
        'Pro malé stavitele máme bazénky plné LEGO a DUPLO kostek. Děti tu mohou bezpečně tvořit a rozvíjet svou fantazii.',
      path: pool,
      alt: 'img',
    },
    {
      title: 'Stavění stavebnic',
      description:
        'Vyzkoušejte si stavění menších LEGO modelů pro děti i dospělé. Najdete tu inspiraci i prostor pro vlastní nápady.',
      path: build,
      alt: 'img',
    },
    {
      title: 'LEGO hry',
      description:
        'Zahrajte si LEGO Člověče, nezlob se! nebo LEGO šachy. Skvělá zábava pro rodiny i přátele.',
      path: clovece,
      alt: 'img',
    },
  ];

  return (
    <section
      aria-label="Features"
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center"
    >
      {cards.map((feature, index) => (
        <article
          key={index}
          className="flex flex-col justify-center items-center w-[300px] rounded-xl shadow-2xl shadow-shadow"
        >
          <div className="relative w-full h-40">
            <Image
              src={feature.path}
              alt={feature.alt}
              className="object-cover rounded-t-xl"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 300px"
            />
          </div>
          <div className="p-5 text-seven [&_*]:text-inherit">
            <h2 className="text-xl">{feature.title}</h2>
            <p className="mt-2">{feature.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
