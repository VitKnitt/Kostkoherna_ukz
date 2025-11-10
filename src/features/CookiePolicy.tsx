'use client';

import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import type { CookieSettingsType } from '../types/types';
import type { JSX } from 'react';

const CookiePolicy = (): JSX.Element => {
  const [cookieApprove, setCookieApprove] = useState(false);
  const [cookiesSetUp, setCookiesSetUp] = useState(false);
  const [cookieSettings, setCookieSettings] = useState<CookieSettingsType>({
    necessary: true,
    functional: true,
    performance: false,
    analytic: false,
    commercial: false,
    others: false,
  });

  useEffect(() => {
    const cookiePolicySet = Cookies.get('cookie-policy');
    if (!cookiePolicySet) setCookieApprove(true);

    // Nastaví cookies, pokud ještě nejsou uložené
    Object.entries(cookieSettings).forEach(([key, value]) => {
      if (Cookies.get(key) === undefined) {
        Cookies.set(key, JSON.stringify(value), { expires: 365 });
      }
    });
  }, []);

  const handleCookiePolicyConfirm = (): void => {
    Cookies.set('cookie-policy', 'true', { expires: 365 });
    setCookiesSetUp(false);
    setCookieApprove(false);
  };

  const handleCookieToggle = (type: keyof CookieSettingsType): void => {
    if (type === 'necessary') return;
    setCookieSettings((prev) => {
      const updated = { ...prev, [type]: !prev[type] };
      Cookies.set(type, JSON.stringify(updated[type]), { expires: 365 });
      return updated;
    });
  };

  const handleCookieBox = (): void => setCookiesSetUp((prev) => !prev);

  return (
    <>
      {(cookieApprove || cookiesSetUp) && (
        <aside className="cookie-overlay fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="cookie-box bg-white rounded-xl shadow-2xl p-6 max-w-lg w-full">
            {cookiesSetUp ? (
              <>
                <h2 className="text-2xl font-semibold mb-3">Nastavení cookies</h2>
                <p className="text-sm mb-4 text-gray-700">
                  Tento web používá soubory cookies ke zlepšení vašeho zážitku. Můžete si vybrat,
                  které typy cookies chcete povolit.
                </p>
                <div className="space-y-2 mb-4">
                  {Object.entries(cookieSettings).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center border-b py-1">
                      <span className="capitalize">{key}</span>
                      <label className="switch relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={value}
                          disabled={key === 'necessary'}
                          onChange={() => handleCookieToggle(key as keyof CookieSettingsType)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"></div>
                      </label>
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleCookiePolicyConfirm}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  Uložit nastavení
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-700 text-sm mb-4">
                  Tento web používá soubory cookies ke zlepšení vašeho zážitku. Některé jsou
                  nezbytné pro fungování webu, jiné nám pomáhají s analýzou návštěvnosti a
                  vylepšováním obsahu.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={handleCookieBox}
                    className="border border-gray-400 px-4 py-2 rounded hover:bg-gray-100 transition"
                  >
                    Nastavení
                  </button>
                  <button
                    onClick={handleCookiePolicyConfirm}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Přijmout vše
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>
      )}
    </>
  );
};

export default CookiePolicy;
