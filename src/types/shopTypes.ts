/* eslint-disable prettier/prettier */
export type AddressType = {
  name: string;
  city: string;
  street: string;
  email: string;
  phoneNumber: string;
  zipCode: string;
  setName: (name: string) => void;
  setCity: (city: string) => void;
  setStreet: (street: string) => void;
  setEmail: (email: string) => void;
  setPhoneNumber: (phoneNumber: string) => void;
  setZipCode: (zipCode: string) => void;
};

export type DeliveryType = {
  shippingType: string;
  paymentType: string;
  onShippingChange: (value: string) => void;
  onPaymentChange: (payment: string) => void;
};

export type SummaryType = {
  currentPrice: number;
  loading: boolean;
  invoiceAddress: boolean;
  setInvoiceAddress: (invoiceAddress: boolean) => void;
  personalDataProcessing: boolean;
  setPersonalDataProcessing: (personalDataProcessing: boolean) => void;
  registrationAndOrder: boolean;
  setRegistrationAndOrder: (registrationAndOrder: boolean) => void;
  note: string;
  setNote: (note: string) => void;
  router: () => void;
  company: string;
  setCompany: (company: string) => void;
  ICO: string;
  setICO: (ICO: string) => void;
  country: string;
  setCountry: (country: string) => void;
  DIC: string;
  setDIC: (DIC: string) => void;
};

export type FieldsType = {
    key: string;
    label: string;
    type: string;
    value: string;
    setter: (value: string) => void;
    required?: boolean;
  };

export type OptionType = {
  value: string;
  label: string;
  price: string;
};

export type PriceType = {
  value: number;
}

export interface Item extends Product {
  secondItemImage?: string;
  theme?: string;
  investmentPotential?: boolean;
  productType?: string;
  description?: string;
  additionalDescription?: string;
  size: string;
};

export interface Product {
  id: number;
  name?: string;
  price?: number;
  itemImage?: string;
};

export type GoPayType = {
  url: string;
}
