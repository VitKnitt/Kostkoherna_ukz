import type { JSX } from 'react';
import PaymentDoneForm from './PaymentDoneForm';

export default function PaymentDone(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20">
      <PaymentDoneForm />
    </section>
  );
}
