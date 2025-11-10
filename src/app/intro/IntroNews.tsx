'use client';

import { useEffect, useState } from 'react';
import { allArticles } from '@/src/data access/BlogData';
import type { ArticleType } from '@/src/types/blogTypes';
import Image from 'next/image';
import type { JSX } from 'react';
import type { SortType } from '@/src/types/types';
import { useRouter } from 'next/navigation';

export function IntroNews(): JSX.Element {
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const router = useRouter();

  useEffect(() => {
    const loadArticles = async (): Promise<void> => {
      try {
        const data = await allArticles();
        const sorted = data.sort((a: SortType, b: SortType) => a.id - b.id);
        const lastThree = sorted.slice(-3);
        setArticles(lastThree);
      } catch (err) {
        console.error('Fetch single article failed:', err);
      }
    };
    loadArticles();
  }, []);

  return (
    <article className="bg-gradient-to-r from-[#ff8000] to-[#fac400]">
      <div className="bg-[url('/BGHerna/news.svg')] bg-cover p-4 pl-[10%] sm:pl-[5rem] flex flex-col text-seven [&_*]:text-inherit">
        <div className="flex flex-col gap-8 pt-10">
          {articles.map((article: ArticleType) => (
            <div
              key={article.id}
              className="rounded-2xl shadow p-6 hover:shadow-xl transition cursor-pointer flex items-center justify-around"
              onClick={() => router.push(`/blog/${article.id}`)}
            >
              {article.images.length > 0 && (
                <Image
                  src={`data:image/${article.images[0].content_type};base64,${article.images[0].image}`}
                  className="max-w-[20%] h-auto w-auto"
                  alt="article image"
                  width={400}
                  height={300}
                  unoptimized
                />
              )}
              <div className="self-center pr-[10%] max-w-[40rem] bg-three p-5 rounded-xl">
                <h2 className="text-4xl font-bold mb-3 max-w-128">
                  {JSON.parse(article.content).blocks?.[0]?.data?.text?.slice(0, 200)}
                </h2>
                <p className="text-base text-xl leading-relaxed pb-6">
                  {JSON.parse(article.content).blocks?.[1]?.data?.text?.slice(0, 200)}
                  ...
                </p>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => router.push('/blog')}
          className="text-xl text-one hover:text-three hover:bg-four max-w-32 mt-5"
        >
          více článků
        </button>
      </div>
    </article>
  );
}
