import barad_dur from '../../assets/imgHerna/intro/bard-dur.webp';
import house from '../../assets/imgHerna/intro/house.webp';
import Image from 'next/image';
import type { JSX } from 'react';

export function IntroWhoWeAre(): JSX.Element {
  return (
    <section className="bg-gradient-to-tl from-[#00659bff] to-one pt-20 ">
      <div className="bg-[url('/BGHerna/llline(3).svg')] bg-cover flex justify-evenly items-center flrx-row flex-wrap pb-36 pl-16">
        <Image
          src={barad_dur}
          alt="lego figure collage"
          className="hidden xl:block max-w-[20rem] h-auto translate-y-[6rem] xl:translate-y-[0]"
          unoptimized
        />
        <article className="max-w-prose p-4 translate-x-[-5rem] translate-y-[-5rem]">
          <h2 className="text-4xl text-three font-bold mb-3 pb-4">
            Vítejte v Kostkoherně – místě, kde se svět LEGO kostek mění v dobrodružství plné
            kreativity, zábavy a fantazie přímo v Hradci Králové.
          </h2>
          <p className="text-base text-xl text-three leading-relaxed p-5">
            Kostkoherna v Hradci Králové je herna a výstava LEGO modelů, kde si děti i dospělí užijí
            stavění, kreativitu a zábavu v barevném světě kostek.
          </p>
        </article>

        <Image
          src={house}
          alt="lego figure collage"
          className="max-w-[40%] h-auto translate-x-[-8rem] translate-y-[-5rem]"
          unoptimized
        />
      </div>
    </section>
  );
}
