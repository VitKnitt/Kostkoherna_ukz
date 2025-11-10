'use client';

import type { Item, Product } from '@/src/types/shopTypes';
import { useAppDispatch, useAppSelector } from '../../../redux/hook';
import { useEffect, useState } from 'react';
import { calculateTotalPrice } from '@/src/redux/price/priceSlice';
import cartImg from '../../../assets/imgHerna/cart.webp';
import CurrentPriceBox from '../CurrentPriceBox';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getCartData } from '@/src/data access/shop/CartData';
import Image from 'next/image';
import type { JSX } from 'react';
import loadingGif from '@/public/loadingGif.gif';
import { removeItemFromCart } from '@/src/redux/cart/cartSlice';
import { useRouter } from 'next/navigation';

const CartForm = (): JSX.Element => {
  const items = useAppSelector((state) => state.cart);
  const totalPrice = useAppSelector((state) => state.price);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [cartData, setCartData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCart = async (): Promise<void> => {
      setIsLoading(true);
      try {
        const data = await getCartData(items.map((item) => item.id));
        setCartData(data);
        console.log('✅ Cart loaded');
      } catch (err) {
        console.error('Failed to load cart:', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (items.length > 0) {
      fetchCart();
    } else {
      setCartData([]);
    }
  }, [items]);

  useEffect(() => {
    dispatch(calculateTotalPrice({ items, products: cartData }));
  }, [cartData, items, dispatch]);

  const handleRemoveItemFromCart = (id: number, size?: string): void => {
    dispatch(removeItemFromCart({ id, size }));
  };

  return (
    <div className="pt-20">
      <div className="cart-container">
        <div className="cart-container-items">
          {isLoading ? (
            <div className="loading">
              <Image src={loadingGif} alt="Loading..." unoptimized />
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty text-center">
              <Image
                src={cartImg}
                alt="Prázdný košík"
                className="w-auto h-auto max-w-[20rem]"
                unoptimized
              />
              <p>Košík je prázdný</p>
            </div>
          ) : (
            items.map((item: Item, index: number) => {
              const matchingProduct = cartData.find((product) => product.id === item.id);
              if (!matchingProduct) return null;

              return (
                <div key={index} className="cart-item flex items-center gap-4 p-2">
                  <div onClick={() => router.push(`/shop/singleShopItem/${item.id}`)}>
                    <Image
                      src={`data:image/jpeg;base64,${matchingProduct.itemImage}`}
                      alt={matchingProduct.name ?? ''}
                      width={80}
                      height={80}
                      className="rounded cursor-pointer"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold">{matchingProduct.name}</h2>
                    {item.size && typeof item.size === 'string' && <p>Velikost: {item.size}</p>}
                  </div>
                  <p>{matchingProduct.price} Kč</p>
                  <button
                    onClick={() => handleRemoveItemFromCart(item.id, item.size)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FontAwesomeIcon icon={faTrash} size="lg" />
                  </button>
                </div>
              );
            })
          )}
        </div>
        <CurrentPriceBox />

        <div className="cart-buttons mt-4 flex justify-between">
          <button
            onClick={() => router.push('/shop')}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
          >
            Zpět
          </button>

          <button
            onClick={() => {
              if (totalPrice.value > 0) router.push('/shop/ShippingAndPayments');
            }}
            disabled={totalPrice.value === 0}
            className={`px-4 py-2 rounded text-white ${
              totalPrice.value === 0
                ? 'cursor-not-allowed bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            Pokračovat na doručovací údaje
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartForm;
