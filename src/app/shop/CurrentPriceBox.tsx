'use client';
import type { JSX } from 'react';
import { selectPrice } from '@/src/redux/price/priceSlice';
import { useAppSelector } from '@/src/redux/hook';

const CurrentPriceBox = (): JSX.Element => {
  const currentPrice = useAppSelector(selectPrice);

  return (
    <div className="p-4 border-b-4 border-seven text-4xl text-six">
      celková cena: {currentPrice} Kč
    </div>
  );
};

export default CurrentPriceBox;
