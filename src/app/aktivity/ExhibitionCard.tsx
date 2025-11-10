import type { CardItemType } from '@/src/types/infoTypes';
import city from '../../assets/imgHerna/activity/city.jpg';
import disney from '../../assets/imgHerna/activity/disney.webp';
import harryPotter from '../../assets/imgHerna/activity/harry potter.jpeg';
import Image from 'next/image';
import type { JSX } from 'react';
import medievil from '../../assets/imgHerna/activity/medievil.jpg';
import pirates from '../../assets/imgHerna/activity/pirates.jpg';
import startWars from '../../assets/imgHerna/activity/star wars.png';

export function ExhibitionCard(): JSX.Element {
  const cards: CardItemType[] = [
    {
      title: 'Star Wars',
      description:
        'Obdivujte modely vesmírných lodí a postav z legendární ságy Star Wars. Nechybí ikonický Millennium Falcon, X-wing ani další slavné scény.',
      path: startWars,
      alt: 'Motivační obrázek',
    },
    {
      title: 'Středověk',
      description:
        'Prozkoumejte svět rytířů, princezen, králů a hradů z dob středověku. Objevte detailní modely bitev, pevností a života za hradbami.',
      path: medievil,
      alt: 'Tréninkový obrázek',
    },
    {
      title: 'Piráti',
      description:
        'Vydejte se na moře s piráty a vikingy za poklady i dobrodružstvím. Čekají vás pevnosti, lodě a příběhy plné odvahy.',
      path: pirates,
      alt: 'Obrázek výsledků',
    },
    {
      title: 'Harry Potter',
      description:
        'Vstupte do kouzelného světa Harryho Pottera. Uvidíte Bradavice, Příčnou ulici i další ikonická místa plná magie a detailů.',
      path: harryPotter,
      alt: 'Obrázek odpočinku',
    },
    {
      title: 'Lego město',
      description:
        'Objevte rušné LEGO město plné aut, domů a obyvatel. Detailní modely zachycují každodenní život plný pohybu a zábavy.',
      path: city,
      alt: 'Obrázek odpočinku',
    },
    {
      title: 'Disney',
      description:
        'Nechte se unést do světa Disney pohádek. Naše modely přinášejí oblíbené postavy a kouzelné scény pro malé i velké fanoušky.',
      path: disney,
      alt: 'Obrázek odpočinku',
    },
  ];

  return (
    <section
      aria-label="Features"
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center"
    >
      {cards.map((card, index) => (
        <article
          key={index}
          className="relative flex flex-col justify-end items-center w-[300px] h-[300px] rounded-xl overflow-hidden shadow-2xl group cursor-pointer"
        >
          {/* Pozadí */}
          <div className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-110">
            <Image
              src={card.path}
              alt={card.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 300px"
              unoptimized
            />
          </div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10 transition-colors duration-700 group-hover:from-black/80 group-hover:via-black/40" />

          {/* Obsah */}
          <div className="relative bg-seven bg-cover bg-opacity-[60%] z-10 p-5 text-center transition-transform duration-700 group-hover:translate-y-[-5px] hover:bg-transparent">
            <h2 className="text-4xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-xl text-sm">{card.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
