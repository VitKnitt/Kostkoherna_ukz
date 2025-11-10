import type { DeliveryType, OptionType } from '@/src/types/shopTypes';
import type { JSX } from 'react';

const ShippingAndPaymentsDelivery = ({
  shippingType,
  paymentType,
  onShippingChange,
  onPaymentChange,
}: DeliveryType): JSX.Element => {
  const shippingOptions = [
    { value: 'PERSONAL_PICKUP', label: 'Osobní odběr', price: 'ZDARMA' },
    { value: 'PPL', label: 'PPL', price: '99 Kč' },
  ];

  const paymentOptions = [
    { value: 'VISA', label: 'VISA', price: 'ZDARMA' },
    { value: 'payByCash', label: 'Hotově', price: 'ZDARMA' },
    { value: 'payByTransfer', label: 'Převodem', price: 'ZDARMA' },
  ];

  const renderOptions = (
    options: OptionType[],
    type: 'shipping' | 'payment',
    selected: string,
    onChange: (value: string) => void
  ): JSX.Element[] =>
    options.map((option) => (
      <label
        key={option.value}
        className="flex items-center justify-between border rounded-md p-4 cursor-pointer hover:bg-gray-50"
      >
        <div className="flex items-center gap-3">
          <input
            type="radio"
            name={type}
            value={option.value}
            checked={selected === option.value}
            onChange={(e) => onChange(e.target.value)}
            className="accent-blue-500"
          />
          <span>{option.label}</span>
        </div>
        <span className="font-semibold pl-5">{option.price}</span>
      </label>
    ));

  return (
    <div className="text-seven [&_*]:text-inherit space-y-8">
      <div>
        <p className="font-semibold mb-4 text-lg">Zvolte způsob dopravy:</p>
        <div className="flex flex-col max-w-[25rem] gap-4">
          {renderOptions(shippingOptions, 'shipping', shippingType, onShippingChange)}
        </div>
      </div>

      <div>
        <p className="font-semibold mb-4 text-lg">Zvolte způsob platby:</p>
        <div className="flex flex-col max-w-[25rem] gap-4">
          {renderOptions(paymentOptions, 'payment', paymentType, onPaymentChange)}
        </div>
      </div>
    </div>
  );
};

export default ShippingAndPaymentsDelivery;
