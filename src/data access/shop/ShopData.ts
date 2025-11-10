/* eslint-disable prettier/prettier */
import type { Item } from '@/src/types/shopTypes';

const API_URL = 'http://localhost:8080/';

export async function getAllShopItems(): Promise<Item[]> {
  try {
    const response = await fetch(`${API_URL}shop/findAllItems`);

    if (!response.ok) {
      throw new Error(`Failed to fetch shop items: ${response.status}`);
    }

    const data = await response.json();
    return data; // vrací pole ItemType[]
  } catch (err) {
    console.log('Error during fetching shop items:', err);
    throw err;
  }
}

export async function getItemById(id: string): Promise<Item> {
  try {
    const response = await fetch(`${API_URL}shop/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch shop items: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.log('Error during fetching shop items:', err);
    throw err;
  }
}

export async function deleteCartItems(ids: number[]): Promise<Response> {
  if (!ids || ids.length === 0) {
    throw new Error('Missing item IDs to delete');
  }

  const response = await fetch(`${API_URL}shop/deleteShopItems`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ids),
  });

  if (!response.ok) {
    throw new Error(`Failed to delete items: ${response.status}`);
  }

  return response;
}

