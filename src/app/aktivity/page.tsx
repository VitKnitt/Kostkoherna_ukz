import { AktivityShop } from './AktivityShop';
import { Coffee } from './Coffee';
import { Exhibition } from './Exhibition';
import type { JSX } from 'react';
import { Playzone } from './Playzone';

export default function Aktivity(): JSX.Element {
  return (
    <section className="bg-gradient-to-b from-[#9ed8e9ff] to-ten flex flex-col justify-evenly py-20 pt-40">
      <Playzone />
      <Exhibition />
      <Coffee />
      <AktivityShop />
    </section>
  );
}
