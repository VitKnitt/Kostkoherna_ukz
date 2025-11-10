'use client';

import { use, useEffect, useState } from 'react';
import { changePassword } from '@/src/data access/UserData';
import type { FormEvent } from 'react';
import type { JSX } from 'react';
import type { NewPasswordPageProps } from '@/src/types/userTypes';
import { useRouter } from 'next/navigation';

export default function NewPasswordPage({ params }: NewPasswordPageProps): JSX.Element {
  const router = useRouter();
  const { token } = use(params);

  const [newPassword, setNewPassword] = useState('');
  const [checkNewPassword, setCheckNewPassword] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePasswordReset = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (newPassword !== checkNewPassword) {
      setError('Hesla se neshodují!');
      return;
    }

    setError('');
    setButtonLoading(true);

    try {
      await changePassword(token, newPassword);
      setConfirm(true);
    } catch (err) {
      console.log('Reset hesla selhal:', err);
      setError('Nastala chyba při komunikaci se serverem.');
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
    <div className="bg-ten flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handlePasswordReset}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4 text-seven [&_*]:text-inherit"
      >
        <h2 className="text-xl font-semibold text-center mb-2">Nastavení nového hesla</h2>

        <label className="flex flex-col">
          <span className="mb-1 text-sm font-medium">Nové heslo</span>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            pattern=".{6,}"
            title="Heslo musí mít alespoň 6 znaků"
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </label>

        <label className="flex flex-col">
          <span className="mb-1 text-sm font-medium">Kontrola hesla</span>
          <input
            type="password"
            value={checkNewPassword}
            onChange={(e) => setCheckNewPassword(e.target.value)}
            pattern=".{6,}"
            title="Heslo musí mít alespoň 6 znaků"
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </label>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {confirm && (
          <p className="text-green-600 text-sm">
            Heslo bylo úspěšně změněno. Budete přesměrováni na hlavní stránku.
          </p>
        )}

        <button
          type="submit"
          disabled={buttonLoading}
          className={`bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition ${
            buttonLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {buttonLoading ? 'Probíhá změna...' : 'Změnit heslo'}
        </button>
      </form>
    </div>
  );
}
