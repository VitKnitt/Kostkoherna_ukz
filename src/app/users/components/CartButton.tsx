'use client';

import { useEffect, useState } from 'react';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { JSX } from 'react';
import { useAppSelector } from '../../../redux/hook';
import { useRouter } from 'next/navigation';

const CartButton = (): JSX.Element => {
  const router = useRouter();
  const items = useAppSelector((state) => state.cart);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => router.push('/shop/cart')}
        className="relative p-2 text-xl text-one hover:text-three hover:bg-four"
        style={{ maxHeight: 40 }} // stabilní hodnota mimo Tailwind
      >
        <FontAwesomeIcon icon={faShoppingCart} />
        {mounted && items.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {items.length}
          </span>
        )}
      </button>
    </div>
  );
};

export default CartButton;
