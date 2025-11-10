import type { AddressType, FieldsType } from '@/src/types/shopTypes';
import type { JSX } from 'react';

const ShippingAndPaymentsAddress = ({
  name,
  city,
  street,
  email,
  phoneNumber,
  zipCode,
  setName,
  setCity,
  setStreet,
  setEmail,
  setPhoneNumber,
  setZipCode,
}: AddressType): JSX.Element => {
  const fields = [
    {
      key: 'name',
      label: 'Jméno a příjmení',
      value: name,
      setter: setName,
      type: 'text',
      required: true,
    },
    { key: 'city', label: 'Město', value: city, setter: setCity, type: 'text', required: true },
    {
      key: 'street',
      label: 'Ulice a číslo popisné',
      value: street,
      setter: setStreet,
      type: 'text',
      required: true,
    },
    { key: 'email', label: 'Email', value: email, setter: setEmail, type: 'email', required: true },
    {
      key: 'phoneNumber',
      label: 'Telefon',
      value: phoneNumber,
      setter: setPhoneNumber,
      type: 'text',
      required: false,
    },
    {
      key: 'zipCode',
      label: 'PSČ',
      value: zipCode,
      setter: setZipCode,
      type: 'text',
      required: true,
    },
  ];

  const leftFields = fields.slice(0, 3);
  const rightFields = fields.slice(3);

  const renderFields = (fieldsArray: FieldsType[]): JSX.Element[] =>
    fieldsArray.map((field) => (
      <div key={field.key} className="flex flex-col space-y-1">
        <label className="font-medium">{field.label}</label>
        <input
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          type={field.type}
          value={field.value}
          onChange={(e) => field.setter(e.target.value)}
          required={field.required}
        />
      </div>
    ));

  return (
    <div className="text-seven [&_*]:text-inherit space-y-6">
      <h3 className="text-xl font-semibold mb-4">Vaše adresa</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col space-y-4">{renderFields(leftFields)}</div>
        <div className="flex flex-col space-y-4">{renderFields(rightFields)}</div>
      </div>
    </div>
  );
};

export default ShippingAndPaymentsAddress;
