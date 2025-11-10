'use client';

import { useEffect, useState } from 'react';
import { addItemToCart } from '@/src/redux/cart/cartSlice';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getItemById } from '@/src/data access/shop/ShopData';
import Image from 'next/image';
import type { Item } from '../../../../types/shopTypes';
import type { JSX } from 'react';
import loadingImg from '@/public/loadingGif.gif';
import type { ParamType } from '@/src/types/types';
import { useAppDispatch } from '../../../../redux/hook';
import { useRouter } from 'next/navigation';

const SingleShopItemForm = ({ id }: ParamType): JSX.Element => {
  const [item, setItem] = useState<Item>();
  const [size, setSize] = useState('S');
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const findSingleItem = async (): Promise<void> => {
      try {
        setLoading(true);
        if (!id) return;
        const itemData = await getItemById(id);
        setItem(itemData);
      } catch (err) {
        console.log('Fsingle shop item cannot be found:', err);
      } finally {
        setLoading(false);
      }
    };

    findSingleItem();
  }, [id]);

  const handleAddItemToCart = (itemId: number, size: string): void => {
    dispatch(addItemToCart({ id: itemId, size }));
  };

  return (
    <article className="p-8 md:p-16 bg-ten min-h-screen flex justify-center items-center">
      {loading ? (
        <div className="flex justify-center items-center">
          <Image src={loadingImg} alt="Loading..." width={100} height={100} unoptimized />
        </div>
      ) : !item ? (
        <p className="text-center text-lg font-medium">Produkt nenalezen</p>
      ) : (
        <section
          className="flex flex-col md:flex-row gap-10 md:gap-16 
                     bg-ten p-6 rounded-xl shadow-lg shadow-black
                     max-w-5xl w-full transition-all duration-300"
        >
          {/*Obrázky produktu */}
          <div className="flex flex-col gap-4 items-center md:items-start">
            {item.itemImage && (
              <div className="overflow-hidden rounded-lg shadow-md">
                <Image
                  src={`data:image/jpeg;base64,${item.itemImage}`}
                  alt={item.name ?? 'Produkt'}
                  width={350}
                  height={350}
                  unoptimized
                  className="hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            {item.secondItemImage && (
              <div className="overflow-hidden rounded-lg shadow-md">
                <Image
                  src={`data:image/jpeg;base64,${item.secondItemImage}`}
                  alt={`${item.name} - druhý obrázek`}
                  width={350}
                  height={350}
                  unoptimized
                  className="hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
          </div>

          {/*Textový obsah */}
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-4xl text-seven font-bold mb-4">{item.name}</h2>

            <p className="text-gray-700 mb-2">{item.description}</p>
            <p className="text-gray-700">{item.theme}</p>
            <p className="text-gray-700">{item.productType}</p>
            <p className="text-gray-700">
              investiční potenciál: {item.investmentPotential === true ? 'ANO' : 'NE'}
            </p>
            <p className="text-gray-600 mb-4">{item.additionalDescription}</p>

            {item.size && (
              <div className="mb-4">
                <label className="block mb-2 font-medium text-gray-800">Velikost:</label>
                <select
                  onChange={(e) => setSize(e.target.value)}
                  className="border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  value={size}
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
              </div>
            )}

            <h3 className="text-2xl font-bold text-seven mb-6">{item.price} Kč</h3>

            <button
              onClick={() => {
                handleAddItemToCart(item.id, item.size ? size : '');
              }}
              className="
                  w-full mt-2 py-2 text-one rounded-lg 
                  active:scale-95 transition mb-4
                  flex items-center justify-center gap-2
                "
            >
              <FontAwesomeIcon icon={faCartPlus} />
              Přidat do košíku
            </button>

            <div>
              <button
                onClick={() => router.push('/shop')}
                className="px-6 py-3 bg-four text-six rounded-lg 
                           hover:bg-  one active:scale-95 
                           transition font-medium"
              >
                Zpět do obchodu
              </button>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default SingleShopItemForm;
