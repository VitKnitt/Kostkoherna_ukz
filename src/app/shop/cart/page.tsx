import CartForm from './CartForm';
import type { JSX } from 'react';

export default function Cart(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20 text-seven [&_*]:text-inherit">
      <CartForm />
    </section>
  );
}
