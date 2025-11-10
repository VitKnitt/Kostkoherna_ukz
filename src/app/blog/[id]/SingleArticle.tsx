'use client';

import type { ArticleType, EditorBlock, EditorContent } from '@/src/types/blogTypes';
import { useEffect, useState } from 'react';
import { getSingleArticle } from '@/src/data access/BlogData';
import Image from 'next/image';
import type { JSX } from 'react';
import loadingImg from '@/public/loadingGif.gif';
import type { ParamType } from '@/src/types/types';
import { useRouter } from 'next/navigation';

const SingleArticle = ({ id }: ParamType): JSX.Element => {
  const [article, setArticle] = useState<ArticleType | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadArticle = async (): Promise<void> => {
      try {
        setLoading(true);
        const data = await getSingleArticle(id);
        setArticle(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  const renderContent = (): JSX.Element | JSX.Element[] | null => {
    if (article?.content == null) return null;

    let contentObj;
    try {
      contentObj = JSON.parse(article.content) as EditorContent;
    } catch (err) {
      console.error('Invalid JSON in article content:', err);
      return <p>Chyba při načítání obsahu článku.</p>;
    }

    if (contentObj.blocks.length === 0) {
      return <p>Článek je prázdný.</p>;
    }

    return contentObj.blocks
      .map((block: EditorBlock) => {
        switch (block.type) {
          case 'header':
            const HeadingTag = `h${block.data.level}` as keyof JSX.IntrinsicElements;
            return (
              <HeadingTag
                key={block.id}
                className={`mt-8 mb-3 font-semibold text-black ${
                  block.data.level === 1
                    ? 'text-7xl'
                    : block.data.level === 2
                      ? 'text-5xl'
                      : block.data.level === 3
                        ? 'text-3xl'
                        : 'text-xl'
                }`}
              >
                {block.data.text}
              </HeadingTag>
            );

          case 'paragraph':
            return (
              <p
                key={block.id}
                className="leading-relaxed my-2 text-seven"
                dangerouslySetInnerHTML={{ __html: block.data.text }}
              />
            );

          case 'list': {
            const ListTag = block.data.style === 'unordered' ? 'ul' : 'ol';
            return (
              <ListTag
                key={block.id}
                className={`${
                  block.data.style === 'unordered' ? 'list-disc' : 'list-decimal'
                } list-inside my-3 text-seven`}
              >
                {block.data.items.map((item, index) => (
                  <li key={index} dangerouslySetInnerHTML={{ __html: item.content }} />
                ))}
              </ListTag>
            );
          }

          case 'marker':
            return null;

          default:
            return null;
        }
      })
      .filter((el): el is JSX.Element => el !== null);
  };

  return (
    <article className="p-8 md:p-16 bg-ten min-h-screen flex flex-col justify-center items-center">
      {loading ? (
        <div className="flex justify-center items-center">
          <Image src={loadingImg} alt="Loading..." width={100} height={100} unoptimized />
        </div>
      ) : !article ? (
        <p className="text-center text-lg font-medium">Článek nenalezen</p>
      ) : (
        <div className="max-w-3xl bg-white rounded-2xl shadow p-8">
          {article.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {article.images.map((img, index) => (
                <div key={index} className="flex justify-center">
                  <Image
                    src={`data:${img.content_type};base64,${img.image}`}
                    alt={`${article.title} image ${index + 1}`}
                    width={600}
                    height={400}
                    unoptimized
                    className="rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          )}

          {renderContent()}
        </div>
      )}
      <button
        onClick={() => router.push('/blog')}
        className="self-start mt-5 text-xl text-one hover:text-three hover:bg-four"
      >
        ← zpět na články
      </button>
    </article>
  );
};

export default SingleArticle;
