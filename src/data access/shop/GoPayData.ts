/* eslint-disable prettier/prettier */
import type { GoPayType } from '@/src/types/shopTypes';

const API_URL = 'http://localhost:8080/';

export async function createPayment(ids: number[], shippingType: string, paymentType: string): Promise<GoPayType> {
  if (!ids || ids.length === 0) {
    throw new Error('Missing product IDs for payment creation');
  }

  try {
    const response = await fetch(`${API_URL}payment/create-payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids, shippingType, paymentType }),
    });

    if (!response.ok) {
      throw new Error(`Failed to create payment: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error during payment creation:', err);
    throw err;
  }
}
