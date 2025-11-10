/* eslint-disable prettier/prettier */

import type { Item } from '@/src/types/shopTypes';

const API_URL = 'http://localhost:8080/';

export async function getCartData(itemList: number[]): Promise<Item[] | []> {
  if (!itemList || itemList.length === 0) {
    return [];
  }

  try {
    const response = await fetch(`${API_URL}shop/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemList),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error fetching cart data:', err);
    throw err;
  }
}
