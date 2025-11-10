'use client';

import { useEffect, useState } from 'react';
import { allArticles } from '../../data access/BlogData';
import type { ArticleType } from '@/src/types/blogTypes';
import Image from 'next/image';
import type { JSX } from 'react';
import loadingImg from '@/public/loadingGif.gif';
import { useRouter } from 'next/navigation';

const Blog = (): JSX.Element => {
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const loadArticles = async (): Promise<void> => {
      try {
        setLoading(true);
        const data = await allArticles();
        setArticles(data);
      } catch (err) {
        console.error('Fetch single article failed:', err);
      } finally {
        setLoading(false);
      }
    };
    loadArticles();
  }, []);

  return (
    <article className="p-8 pt md:p-16 min-h-screen flex justify-center items-center">
      <article className="p-8 md:p-16 min-h-screen">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Image src={loadingImg} alt="Načítání" width={100} height={100} unoptimized />
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-8 pt-10">
            {articles.map((article: ArticleType) => (
              <div
                key={article.id}
                className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition cursor-pointer flex flex-col items-center max-w-[400px]"
                onClick={() => router.push(`/blog/${article.id}`)}
              >
                {article.images.length > 0 && (
                  <Image
                    src={`data:image/${article.images[0].content_type};base64,${article.images[0].image}`}
                    className="max-w-64"
                    alt="article image"
                    width={400}
                    height={300}
                    unoptimized
                  />
                )}
                <h2 className="text-seven">
                  {JSON.parse(article.content).blocks?.[0]?.data?.text?.slice(0, 200)}
                </h2>
                <p className="text-black">
                  {JSON.parse(article.content).blocks?.[1]?.data?.text?.slice(0, 200)}...
                </p>
              </div>
            ))}
          </div>
        )}
      </article>
    </article>
  );
};

export default Blog;
