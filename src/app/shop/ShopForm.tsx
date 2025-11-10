'use client';

import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { useEffect, useState } from 'react';
import { addItemToCart } from '../../redux/cart/cartSlice';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getAllShopItems } from '@/src/data access/shop/ShopData';
import Image from 'next/image';
import type { Item } from '../../types/shopTypes';
import type { JSX } from 'react';
import loadingImg from '@/public/loadingGif.gif';
import { selectUrl } from '../../redux/url/urlSlice';
import { useRouter } from 'next/navigation';

const ShopForm = (): JSX.Element => {
  const [shopData, setShopData] = useState<Item[]>([]);
  const [size, setSize] = useState('S');
  const [hidden, setHidden] = useState(true);
  const [alreadyAdded, setAlreadyAdded] = useState(false);
  const [itemImage, setItemImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [filterData, setFilterData] = useState<Item[]>([]);

  const [theme, setTheme] = useState('');
  const [productType, setProductType] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [investmentPotential, setInvestmentPotential] = useState(false);

  const dispatch = useAppDispatch();
  const URL = useAppSelector(selectUrl);
  const router = useRouter();

  useEffect(() => {
    const showData = async (): Promise<void> => {
      try {
        setLoading(true);
        const data = await getAllShopItems();
        setShopData(data);
      } catch (err) {
        console.log('Interní chyba při fetchi:', err);
      } finally {
        setLoading(false);
      }
    };
    showData();
  }, [URL]);

  const handleAddItemToCart = (itemId: number, size: string): void => {
    dispatch(addItemToCart({ id: itemId, size }));
    if (alreadyAdded) return;
    setHidden(false);
    setAlreadyAdded(true);
  };

  useEffect(() => {
    if (shopData.length === 0) return;

    let filtered = [...shopData];

    // Filter podle tématu
    if (theme) {
      filtered = filtered.filter(
        (item) => item.theme?.toLowerCase().includes(theme.toLowerCase()) ?? false
      );
    }

    // Filter podle typu produktu
    if (productType) {
      filtered = filtered.filter(
        (item) => item.productType?.toLowerCase() === productType.toLowerCase()
      );
    }

    // Filter podle ceny
    if (priceRange) {
      filtered = filtered.filter((item) => {
        const price = Number(item.price);
        if (isNaN(price)) return false;

        switch (priceRange) {
          case 'low':
            return price < 500;
          case 'mid':
            return price >= 500 && price < 2000;
          case 'high':
            return price >= 2000;
          default:
            return true;
        }
      });
    }

    // Filter podle investičního potenciálu
    if (investmentPotential) {
      const boolValue = investmentPotential === true;
      filtered = filtered.filter((item) => item.investmentPotential === boolValue);
    }

    setFilterData(filtered);
  }, [theme, productType, priceRange, investmentPotential, shopData]);

  const handleToCart = (): void => {
    router.push('/shop/cart');
  };

  return (
    <div className="px-10 pb-40 mt-[-20rem]">
      <aside
        className="sticky top-[300px] self-start flex flex-col max-w-[15rem] 
             gap-4 flex-wrap border-2 border-seven p-5 bg-white 
             shadow-lg rounded-lg"
      >
        <p className="text-seven font-semibold">Filtruj podle:</p>

        {/* Téma */}
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="border rounded-lg px-3 py-2 shadow-sm hover:shadow focus:outline-none min-w-40"
        >
          <option value="">Všechna témata</option>
          <option value="star wars">Star Wars</option>
          <option value="harry potter">Harry Potter</option>
          <option value="marvel">Marvel</option>
        </select>

        {/* Typ produktu */}
        <select
          value={productType}
          onChange={(e) => setProductType(e.target.value)}
          className="border rounded-lg px-3 py-2 shadow-sm hover:shadow focus:outline-none min-w-40"
        >
          <option value="">Všechny typy</option>
          <option value="figurka">Figurka</option>
          <option value="lego set">LEGO set</option>
        </select>

        {/* Cena */}
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="border rounded-lg px-3 py-2 shadow-sm hover:shadow focus:outline-none min-w-40"
        >
          <option value="">Všechny ceny</option>
          <option value="low">Do 500 Kč</option>
          <option value="mid">500–2000 Kč</option>
          <option value="high">Nad 2000 Kč</option>
        </select>

        {/* Investiční potenciál */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={investmentPotential}
            onChange={(e) => setInvestmentPotential(e.target.checked)}
            className="w-4 h-4 accent-seven"
          />
          <span className="text-seven">S investičním potenciálem</span>
        </label>

        <button
          onClick={() => {
            setTheme('');
            setProductType('');
            setPriceRange('');
            setInvestmentPotential(false);
          }}
          className="text-six px-4 py-2 rounded hover:underline"
        >
          Reset filtrů
        </button>
      </aside>

      <div className="flex justify-end">
        <button onClick={handleToCart} className="text-six">
          do košíku →
        </button>
      </div>
      <div className="flex flex-wrap gap-20 justify-center px-10 pt-5 pl-[13rem]">
        {loading ? (
          <div>
            <Image src={loadingImg} alt="Loading..." width={100} height={100} unoptimized />
          </div>
        ) : shopData.length === 0 ? (
          <p>Žádné produkty nejsou dostupné.</p>
        ) : (
          (filterData.length > 0 ? filterData : shopData).map((item: Item) => (
            <div
              key={item.id}
              className="
                border-4 border-black p-5 rounded-xl 
                bg-white shadow-md hover:shadow-2xl 
                w-72 cursor-pointer min-w-[320px]
              "
            >
              <div onClick={() => router.push(`/shop/singleShopItem/${item.id}`)}>
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src={`data:image/jpeg;base64,${item.itemImage}`}
                    alt={item.name ?? 'produkt'}
                    width={200}
                    height={200}
                    unoptimized
                    className="
                      w-full h-auto object-cover 
                      hover:scale-105 transition-transform duration-300
                    "
                  />
                </div>
                <h2 className="text-xl font-semibold mt-3 text-seven">{item.name}</h2>
                <p className="text-gray-700">{item.description}</p>
                <p className="text-gray-700">{item.theme}</p>
                <p className="text-gray-700">{item.productType}</p>
                <p className="text-gray-700">
                  investiční potenciál: {item.investmentPotential === true ? 'ANO' : 'NE'}
                </p>
                <p className="text-lg font-bold text-seven mt-1">{item.price} Kč</p>
              </div>

              {item.size && (
                <div className="pb-3 flex items-center gap-3 mt-3">
                  <p className="text-seven">velikost:</p>
                  <select
                    onChange={(e) => setSize(e.target.value)}
                    className="border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>
              )}

              <button
                onClick={() => {
                  handleAddItemToCart(item.id, item.size ? size : '');
                  setItemImage(`data:image/jpeg;base64,${item.itemImage}`);
                }}
                className="
                  w-full mt-2 py-2 text-white rounded-lg 
                  active:scale-95 transition 
                  flex items-center justify-center gap-2
                "
              >
                <FontAwesomeIcon icon={faCartPlus} />
                Přidat do košíku
              </button>
            </div>
          ))
        )}
      </div>

      {/* ✅ Overlay modal */}
      {!hidden && (
        <div
          id="overlay"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center gap-4 max-w-sm w-full mx-4 animate-fadeIn">
            {itemImage && (
              <Image
                src={itemImage}
                alt="itemImage"
                width={150}
                height={150}
                unoptimized
                className="rounded"
              />
            )}
            <p className="text-lg font-medium text-center text-green-700">
              ✅ Zboží bylo přidáno do košíku
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => router.push('/shop/cart')}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Do košíku
              </button>
              <button
                onClick={() => setHidden(true)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Pokračovat v nákupu
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="flex justify-end mt-5">
        <button onClick={handleToCart} className="text-six">
          do košíku →
        </button>
      </div>
    </div>
  );
};

export default ShopForm;
