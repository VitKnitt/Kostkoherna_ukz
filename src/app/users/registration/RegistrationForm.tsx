'use client';

import { googleSignup, signUpUser } from '@/src/data access/UserData';
import type { FormEvent } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import type { JSX } from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const RegistrationForm = (): JSX.Element => {
  const router = useRouter();

  const [userName, setUserName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setButtonLoading(true);

    try {
      await signUpUser(userName, email, password);
      router.push('/users/login');
    } catch (err) {
      console.log('Registrace nebyla úspěšná:', err);
    } finally {
      setButtonLoading(false);
    }
  };

  const handleGoogleRegistration = async (credential?: string): Promise<void> => {
    if (credential === '' || credential === undefined) return;

    try {
      await googleSignup(credential);
      console.log('Uživatel přihlášen přes Google');
      router.push('/login');
    } catch (err) {
      console.log('Chyba při přihlášení přes Google:', err);
    }
  };

  return (
    <div className="registration flex flex-col items-center gap-4">
      <form
        onSubmit={handleSubmit}
        className="registration-submit flex flex-col gap-2 w-full max-w-md"
      >
        <label>
          jméno
          <input
            required
            type="text"
            placeholder="jméno"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
        </label>

        <label>
          email
          <input
            required
            type="email"
            placeholder="joeDoe@email.cz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
        </label>

        <label>
          heslo
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            pattern=".{6,}"
            title="Heslo musí mít alespoň 6 znaků"
            className="border px-2 py-1 rounded w-full"
          />
        </label>

        <label>
          kontrola hesla
          <input
            required
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            pattern=".{6,}"
            title="Heslo musí mít alespoň 6 znaků"
            className="border px-2 py-1 rounded w-full"
          />
        </label>

        <button
          type="submit"
          className={`shippingAndPayments-payButton px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 ${
            buttonLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={buttonLoading}
        >
          {buttonLoading ? 'Načítání...' : 'Registrace'}
        </button>
      </form>

      <GoogleLogin
        onSuccess={(credentialResponse) => handleGoogleRegistration(credentialResponse?.credential)}
        onError={() => console.log('Login Failed')}
        theme="outline"
        size="large"
        text="signin_with"
        shape="rectangular"
        logo_alignment="center"
        width="500"
      />
    </div>
  );
};

export default RegistrationForm;
