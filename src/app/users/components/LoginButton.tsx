'use client';

import { useAppDispatch, useAppSelector } from '../../../redux/hook';
import { useEffect, useRef, useState } from 'react';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { JSX } from 'react';
import Link from 'next/link';
import { logoutUser } from '@/src/data access/UserData';
import { saveUsersName } from '../../../redux/users/usersSlice';
import { useRouter } from 'next/navigation';

const LoginButton = (): JSX.Element => {
  const userName = useAppSelector((state) => state.users.name);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Zavírá menu při kliknutí mimo dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogOut = async (): Promise<void> => {
    try {
      await logoutUser();
      console.log('logged out');
      dispatch(saveUsersName(''));
      router.push('/');
    } catch (err) {
      console.log('Chyba při logoutu:', err);
    }
  };

  if (!userName || userName === '') {
    return (
      <>
        <button
          onClick={() => router.push('/users/login')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 max-h-[40px]"
        >
          Log in
        </button>
        <button
          onClick={() => router.push('/users/registration')}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 ml-2 max-h-[40px]"
        >
          Sign up
        </button>
      </>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="px-4 py-2 rounded flex items-center gap-2 max-h-[40px] text-one hover:bg-four hover:text-three"
      >
        {userName} <FontAwesomeIcon icon={faBars} size="lg" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded border z-50">
          <div className="flex flex-col">
            <Link
              href="/users/profile"
              className="px-4 py-2 hover:bg-four hover:text-three rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Profil
            </Link>
            <button
              type="button"
              onClick={handleLogOut}
              className="px-4 py-2 text-left hover:bg-four hover:text-three w-full bg-white text-seven"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginButton;
