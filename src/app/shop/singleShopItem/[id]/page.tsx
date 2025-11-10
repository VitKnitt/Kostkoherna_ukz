import type { JSX } from 'react';
import SingleShopItemForm from './SingleShopItemForm';

export default async function SingleShopItem({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<JSX.Element> {
  const { id } = await params;

  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20">
      <SingleShopItemForm id={id} />
    </section>
  );
}
