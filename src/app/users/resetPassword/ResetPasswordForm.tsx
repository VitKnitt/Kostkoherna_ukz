'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { JSX } from 'react';
import { resetPassword } from '@/src/data access/EmailData';
import { useRouter } from 'next/navigation';

const ResetPasswordForm = (): JSX.Element => {
  const [userName, setUserName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [confirm, setConfirm] = useState<boolean>(false);
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setButtonLoading(true);

    try {
      const result = await resetPassword(userName, email);
      if (result.success) {
        console.log('E-mail odeslán');
        setEmail('');
        setUserName('');
        setConfirm(true);
      } else {
        console.log('Chyba při odesílání e-mailu:', result.success);
      }
    } catch (err) {
      console.log('Odeslání e-mailu nebylo úspěšné:', err);
    } finally {
      setButtonLoading(false);
    }
  };

  useEffect(() => {
    if (confirm) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [confirm, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md flex flex-col gap-4"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">Obnova hesla</h2>
        <p className="text-gray-600 text-sm text-center mb-4">
          Zadejte své uživatelské jméno a e-mail. Pokud existuje, pošleme vám odkaz pro obnovení
          hesla.
        </p>

        <label className="flex flex-col text-sm text-gray-700">
          Jméno
          <input
            type="text"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="mt-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm text-gray-700">
          E-mail
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <button
          type="submit"
          disabled={buttonLoading}
          className={`mt-2 w-full py-2 rounded text-white font-medium transition ${
            buttonLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {buttonLoading ? 'Odesílání...' : 'Obnovit heslo'}
        </button>
      </form>

      {confirm && (
        <p className="text-green-600 text-center mt-6 px-4 max-w-md">
          Pokud je tento e-mail registrován, poslali jsme na něj odkaz pro obnovení hesla. Budete
          přesměrováni na hlavní stránku za 10 sekund.
        </p>
      )}
    </div>
  );
};

export default ResetPasswordForm;
