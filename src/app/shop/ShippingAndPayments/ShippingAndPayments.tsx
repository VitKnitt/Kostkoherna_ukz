'use client';

import { useEffect, useState } from 'react';
import { createPayment } from '@/src/data access/shop/GoPayData';
import { deleteCartItems } from '@/src/data access/shop/ShopData';
import { emptyCart } from '@/src/redux/cart/cartSlice';
import { getCartData } from '@/src/data access/shop/CartData';
import { getUserInfo } from '@/src/data access/UserData';
import type { Item } from '@/src/types/shopTypes';
import type { JSX } from 'react';
import type { ProfileType } from '@/src/types/userTypes';
import { sendPurchaseEmail } from '@/src/data access/EmailData';
import { setPrice } from '../../../redux/price/priceSlice';
import ShippingAndPaymentsAddress from './components/ShippingAndPaymentsAddress';
import ShippingAndPaymentsDelivery from './components/ShippingAndPaymentsDelivery';
import ShippingAndPaymentsSummary from './components/ShippingAndPaymentsSummary';
import { useAppSelector } from '@/src/redux/hook';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

const ShippingAndPayments = (): JSX.Element => {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useAppSelector((state) => state.cart);
  const currentPrice = useAppSelector((state) => state.price);

  const [loading, setLoading] = useState(false);
  const [userInfo, setUserInfo] = useState<Partial<ProfileType>>({});
  const [cartData, setCartData] = useState<Item[]>([]);
  const [additionalCost, setAdditionalCost] = useState(0);

  const [shippingType, setShippingType] = useState('');
  const [paymentType, setPaymentType] = useState('');

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [note, setNote] = useState('');

  const [company, setCompany] = useState('');
  const [ICO, setICO] = useState('');
  const [country, setCountry] = useState('');
  const [DIC, setDIC] = useState('');

  const [invoiceAddress, setInvoiceAddress] = useState(false);
  const [personalDataProcessing, setPersonalDataProcessing] = useState(false);
  const [registrationAndOrder, setRegistrationAndOrder] = useState(false);

  useEffect(() => {
    const loadUser = async (): Promise<void> => {
      try {
        const data = await getUserInfo();
        setUserInfo(data);
      } catch (err) {
        console.error('Nepodařilo se načíst uživatele:', err);
      }
    };

    loadUser();
  }, []);

  useEffect(() => {
    setName(userInfo.firstName + ' ' + userInfo.secondName || '');
    setCity(userInfo.town ?? '');
    setStreet(userInfo.street + ' ' + userInfo.houseNumber || '');
    setEmail(userInfo.email ?? '');
    setPhoneNumber(userInfo.phoneNumber ?? '');
    setZipCode(userInfo.zipCode ?? '');
  }, [userInfo]);

  useEffect(() => {
    const showData = async (): Promise<void> => {
      try {
        const data = await getCartData(items.map((item) => item.id));
        setCartData(data);
      } catch (err) {
        console.log('Chyba při načítání košíku:', err);
      }
    };
    showData();
  }, []);

  useEffect(() => {
    const totalPrice = items.reduce((acc, item) => {
      const product = cartData.find((p) => p.id === item.id);
      return acc + (product?.price ?? 0);
    }, 0);
    dispatch(setPrice(totalPrice));
  }, [cartData, items]);

  const handleShippingChange = (value: string): void => {
    let shippingPrice = value === 'PPL' ? 99 : 0;
    setShippingType(value);

    const newPrice = currentPrice.value - additionalCost + shippingPrice;
    dispatch(setPrice(newPrice));
    setAdditionalCost(shippingPrice);
  };

  const handlePayment = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);

    const ids = items.map((item) => item.id);

    try {
      const existingItems = await getCartData(items.map((item) => item.id));

      if (!existingItems || existingItems.length === 0) {
        console.log('Položky už nejsou v databázi — košík je prázdný.');
        return;
      }

      // 2️ Odeslání potvrzovacího e-mailu
      const emailResponse = await sendPurchaseEmail({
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
      });

      // 3️ Zpracování platby
      if (paymentType === 'VISA') {
        // SMAZAT POLOŽKY JEŠTĚ PŘED PŘESMĚROVÁNÍM
        const deleteResponse = await deleteCartItems(ids);

        if (deleteResponse.ok) {
          console.log('Položky byly úspěšně smazány z databáze.');
          dispatch(emptyCart());
        } else {
          console.log('Položky se nepodařilo smazat.');
        }

        //  přesměrování
        const data = await createPayment(ids, shippingType, paymentType);

        window.location.href = data.url; // přesměrování na GoPay
      } else {
        // ne-VISA platby (např. dobírka)
        const deleteResponse = await deleteCartItems(ids);

        if (deleteResponse.ok) {
          console.log('Položky byly úspěšně smazány z databáze.');
          dispatch(emptyCart());
        }
        router.push('/shop/paymentDone');
      }
    } catch (err) {
      console.error('Chyba při zpracování objednávky:', err);
    } finally {
      setLoading(false);
    }
  };

  const goToCart = (): void => {
    router.push('/shop/cart');
  };

  return (
    <div className="shippingAndPayments">
      <form onSubmit={handlePayment}>
        <ShippingAndPaymentsAddress
          name={name}
          city={city}
          street={street}
          email={email}
          phoneNumber={phoneNumber}
          zipCode={zipCode}
          setName={setName}
          setCity={setCity}
          setStreet={setStreet}
          setEmail={setEmail}
          setPhoneNumber={setPhoneNumber}
          setZipCode={setZipCode}
        />

        <ShippingAndPaymentsDelivery
          shippingType={shippingType}
          paymentType={paymentType}
          onShippingChange={handleShippingChange}
          onPaymentChange={setPaymentType}
        />

        <ShippingAndPaymentsSummary
          currentPrice={currentPrice.value}
          loading={loading}
          invoiceAddress={invoiceAddress}
          setInvoiceAddress={setInvoiceAddress}
          personalDataProcessing={personalDataProcessing}
          setPersonalDataProcessing={setPersonalDataProcessing}
          registrationAndOrder={registrationAndOrder}
          setRegistrationAndOrder={setRegistrationAndOrder}
          note={note}
          setNote={setNote}
          router={goToCart}
          company={company}
          setCompany={setCompany}
          ICO={ICO}
          setICO={setICO}
          country={country}
          setCountry={setCountry}
          DIC={DIC}
          setDIC={setDIC}
        />
      </form>
    </div>
  );
};

export default ShippingAndPayments;
