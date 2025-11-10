import type { JSX } from 'react';
import SingleArticle from './SingleArticle';

export default async function SingleShopItem({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<JSX.Element> {
  const { id } = await params;

  return (
    <section className="bg-ten flex flex-col justify-center items-center py-20">
      <SingleArticle id={id} />
    </section>
  );
}
