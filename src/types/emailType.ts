/* eslint-disable prettier/prettier */
export type EmailType = {
  jmeno: string;
  prijmeni: string;
  email: string;
  dotaz: string;
  souhlas: boolean;
};

export type SendEmail = {
  success: boolean;
};

export type PurchaseType = {
  ids: number[];
  shippingType: string;
  paymentType: string;
  name: string;
  city: string;
  street: string;
  email: string;
  phoneNumber: string;
  zipCode: string;
  note?: string;
  company?: string;
  ICO?: string;
  country?: string;
  DIC?: string;
};