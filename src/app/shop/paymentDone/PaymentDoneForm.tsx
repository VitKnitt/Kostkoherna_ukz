'use client';

import { emptyCart } from '@/src/redux/cart/cartSlice';
import greenTick from '../../../assets/imgHerna/check.gif';
import Image from 'next/image';
import type { JSX } from 'react';
import { useAppDispatch } from '../../../redux/hook';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const PaymentDoneForm = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(emptyCart());
    const timer = setTimeout(() => {
      router.push('/');
    }, 5000);

    return () => clearTimeout(timer);
  }, [dispatch, router]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 pt-40">
      <h1 className="text-2xl font-semibold mb-4 text-seven">Děkujeme za váš nákup!</h1>
      <Image
        src={greenTick}
        alt="Děkujeme za nákup"
        width={150}
        height={150}
        className="mb-4"
        unoptimized
      />
      <p className="text-seven">Budete přesměrováni na hlavní stránku za pár sekund...</p>
    </div>
  );
};

export default PaymentDoneForm;
