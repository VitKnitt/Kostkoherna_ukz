/* eslint-disable prettier/prettier */

import type { ArticleType } from '../types/blogTypes';

const API_URL = 'http://localhost:8080/';

export async function allArticles(): Promise<ArticleType[]> {
  try {
    const response = await fetch(`${API_URL}articles/allArticles`);

    if (!response.ok) {
      throw new Error('Chyba při načítání článků');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log('Fetch articles failed:', error);
    throw error;
  }
}

export async function getSingleArticle(id: string): Promise<ArticleType> {
  if (!id) throw new Error('Missing article ID');

  const response = await fetch(`${API_URL}articles/article/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch article');
  }

  return response.json();
}
