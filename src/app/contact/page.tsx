import ContactForm from './ContaktForm';
import { ContaktMap } from './ContaktMap';
import ContaktOpening from './ContaktOpening';
import type { JSX } from 'react';

export default function Kontakt(): JSX.Element {
  return (
    <section className="bg-gradient-to-b from-[#9ed8e9ff] to-ten flex flex-col justify-evenly pt-40">
      <ContaktMap />
      <div className="flex flex-wrap justify-center pb-20">
        <ContactForm />
        <ContaktOpening />
      </div>
    </section>
  );
}
