import type { JSX } from 'react';
import Profile from './Profile';

export default function Users(): JSX.Element {
  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20 text-seven [&_*]:text-inherit">
      <Profile />
    </section>
  );
}
