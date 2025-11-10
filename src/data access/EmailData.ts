/* eslint-disable prettier/prettier */

import type { EmailType, PurchaseType, SendEmail } from '../types/emailType';

const API_URL = 'http://localhost:8080/';

export async function sendContactEmail(form: EmailType): Promise<SendEmail> {
  if (!form?.email || !form?.dotaz) {
    throw new Error('Missing form data');
  }

  const response = await fetch(`${API_URL}email/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subject: `${form.jmeno} ${form.prijmeni}`,
      email: form.email,
      message: form.dotaz,
    }),
  });

  if (response.status === 200) {
    return { success: true };
  } else if (response.status === 400) {
    throw new Error('Bad Request: Invalid input data');
  } else if (response.status === 401) {
    throw new Error('Unauthorized: Not authorized to perform this action');
  } else {
    throw new Error('Server Error: Something went wrong on the server');
  }
}

export async function sendPurchaseEmail({
  ids,
  shippingType,
  paymentType,
  name,
  city,
  street,
  email,
  phoneNumber,
  zipCode,
  note,
  company,
  ICO,
  country,
  DIC,
}: PurchaseType): Promise<SendEmail> {
  try {
    const response = await fetch(`${API_URL}email/purchase`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ids,
        shippingType,
        paymentType,
        name,
        city,
        street,
        email,
        phoneNumber,
        zipCode,
        note,
        company,
        ICO,
        country,
        DIC,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email purchase request failed: ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    console.error('Error when sending email:', err);
    throw err;
  }
}

export async function resetPassword(userName: string, email: string): Promise<SendEmail> {
  if (!userName || !email) {
    throw new Error('Missing username or email');
  }

  try {
    const response = await fetch(`${API_URL}email/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, email }),
    });

    if (!response.ok) {
      throw new Error(`Password reset request failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error when sending email:', err);
    throw err;
  }
}