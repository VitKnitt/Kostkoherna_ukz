import type { JSX } from 'react';
import PersonalTerms from './PersonalTerms';
import ReturnsTerms from './ReturnsTerms';
import ShippingTerms from './ShippingTerms';
import TermsSwitcher from './TermsSwitcher';

export default function Home(): JSX.Element {
  return (
    <section className="flex flex-col justify-evenly pt-32">
      <TermsSwitcher>
        <PersonalTerms />
        <ReturnsTerms />
        <ShippingTerms />
      </TermsSwitcher>
    </section>
  );
}
