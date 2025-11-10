'use client';

import { googleSignup, loginUser } from '@/src/data access/UserData';
import { useEffect, useState } from 'react';
import { AuthMe } from '../authMe/AuthMe';
import type { FormEvent } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import type { JSX } from 'react';
import { useAppDispatch } from '../../../redux/hook';
import { useRouter } from 'next/navigation';

const LogIn = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [userName, setUserName] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [wrongNameOrPassword, setWrongNameOrPassword] = useState<boolean>(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      await loginUser(userName, password);
      console.log('uživatel přihlášen ' + userName);
      AuthMe(dispatch);
      router.push('/');
    } catch (err) {
      setWrongNameOrPassword(true);
      console.log('Chyba v přihlášení:', err);
    }
  };

  useEffect(() => {
    if (wrongNameOrPassword) {
      const timer = setTimeout(() => setWrongNameOrPassword(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [wrongNameOrPassword]);

  const handleGoogleLogin = async (credential?: string): Promise<void> => {
    if (credential === '' || credential === undefined) return;

    try {
      await googleSignup(credential);
      console.log('uživatel přihlášen přes Google');
      router.push('/');
    } catch (err) {
      console.log('Chyba při Google přihlášení:', err);
    }
  };

  const handleNavigatePWDReset = (): void => {
    router.push('/users/resetPassword');
  };

  return (
    <div className="registration flex flex-col items-center gap-4">
      <form
        onSubmit={handleLogin}
        className="registration-submit flex flex-col gap-2 w-full max-w-md"
      >
        <label>
          jméno:
          <input
            required
            type="text"
            placeholder="jméno"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-2 py-1 border rounded"
          />
        </label>

        <label>
          heslo:
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-2 py-1 border rounded"
          />
        </label>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Log in
        </button>
      </form>

      <GoogleLogin
        onSuccess={(credentialResponse) => handleGoogleLogin(credentialResponse?.credential)}
        onError={() => console.log('Login Failed')}
        theme="outline"
        size="large"
        text="signin_with"
        shape="rectangular"
        logo_alignment="center"
        width="450"
      />

      <button
        onClick={handleNavigatePWDReset}
        className="mt-2 px-4 py-2 bg-two text-six rounded hover:bg-[#00903eff]"
      >
        Zapomenuté heslo
      </button>

      {wrongNameOrPassword && <p className="text-red-600">špatné jméno nebo heslo</p>}
    </div>
  );
};

export default LogIn;
