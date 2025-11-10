import type { JSX } from 'react';
import ShippingAndPayments from './ShippingAndPayments';

export default function Shop(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20 pt-32">
      <ShippingAndPayments />
    </section>
  );
}
