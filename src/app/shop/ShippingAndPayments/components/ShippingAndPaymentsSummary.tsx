import type { JSX } from 'react';
import type { SummaryType } from '@/src/types/shopTypes';

const ShippingAndPaymentsSummary = ({
  currentPrice,
  loading,
  invoiceAddress,
  setInvoiceAddress,
  personalDataProcessing,
  setPersonalDataProcessing,
  registrationAndOrder,
  setRegistrationAndOrder,
  note,
  setNote,
  router,
  company,
  setCompany,
  ICO,
  setICO,
  country,
  setCountry,
  DIC,
  setDIC,
}: SummaryType): JSX.Element => {
  const checkboxes = [
    {
      label: 'Souhlasím s obchodními podmínkami a beru na vědomí zpracování osobních údajů.',
      checked: personalDataProcessing,
      onChange: setPersonalDataProcessing,
      required: true,
    },
    {
      label: 'Vytvořit objednávku s registrací',
      checked: registrationAndOrder,
      onChange: setRegistrationAndOrder,
    },
    {
      label: 'Chci jinou fakturační adresu',
      checked: invoiceAddress,
      onChange: setInvoiceAddress,
    },
  ];

  const billingInputs = [
    { label: 'Název firmy', value: company, onChange: setCompany },
    { label: 'IČO', value: ICO, onChange: setICO },
    { label: 'Členský stát', value: country, onChange: setCountry },
    { label: 'DIČ', value: DIC, onChange: setDIC },
  ];

  return (
    <div className="text-seven [&_*]:text-inherit space-y-8">
      {/* Checkboxy */}
      <div className="flex flex-col gap-4">
        {checkboxes.map((cb, idx) => (
          <label key={idx} className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={cb.checked}
              onChange={(e) => cb.onChange(e.target.checked)}
              required={cb.required}
              className="mt-1 accent-blue-500"
            />
            <p>{cb.label}</p>
          </label>
        ))}
      </div>

      {/* Fakturační adresa */}
      {invoiceAddress && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {billingInputs.map((input, idx) => (
            <div key={idx} className="flex flex-col space-y-1">
              <label className="font-medium">{input.label}</label>
              <input
                type="text"
                value={input.value}
                onChange={(e) => input.onChange(e.target.value)}
                className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      )}

      {/* Poznámka */}
      <div className="flex flex-col space-y-1">
        <label className="font-medium">Zadat poznámku</label>
        <textarea
          placeholder="poznámka"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      {/* Cena */}
      <p className="text-lg font-semibold">Celkem k úhradě: {currentPrice} Kč</p>

      {/* Tlačítka */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={router}
          className="px-4 py-2 border rounded-md hover:bg-gray-100 transition"
        >
          Zpět do košíku
        </button>
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Načítám...' : 'Objednat'}
        </button>
      </div>
    </div>
  );
};

export default ShippingAndPaymentsSummary;
