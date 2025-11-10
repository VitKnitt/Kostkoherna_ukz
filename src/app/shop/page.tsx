import type { JSX } from 'react';
import ShopForm from './ShopForm';

export default function Shop(): JSX.Element {
  return (
    <section className="bg-ten min-h-screen py-20 bg-gradient-to-b from-[#9ed8e9ff] to-ten">
      <ShopForm />
    </section>
  );
}
