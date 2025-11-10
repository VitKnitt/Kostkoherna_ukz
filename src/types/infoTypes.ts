/* eslint-disable prettier/prettier */
import type { StaticImageData } from 'next/image';

export type CardItemType = {
  title: string;
  description: string;
  path: StaticImageData;
  alt: string;
};

export type mapType = {
  name: string;
  address: string;
  mapUrl: string;
  showEmbed: boolean;
};

export type FAQType = {
  question: string;
  answer: string;
};
