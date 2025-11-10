'use client';

import { Menu, X } from 'lucide-react';
import head from '../assets/imgHerna/head.png';
import Image from 'next/image';
import type { JSX } from 'react';
import Link from 'next/link';
import logo from '../assets/icons/logo.png';
import UserComponents from './users/components/UserComponents';
import { useState } from 'react';

const Header = (): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { href: '/', label: 'O nás' },
    { href: '/aktivity', label: 'aktivity' },
    { href: '/gallery', label: 'galerie' },
    { href: '/blog', label: 'blog' },
    { href: '/price', label: 'vstupné' },
    { href: '/shop', label: 'shop' },
    { href: '/contact', label: 'kontakt' },
  ];

  return (
    <header className="fixed top-0 z-20 w-full bg-one opacity-95">
      <div className="flex justify-end gap-5 pr-16 pt-2">
        <Image src={head} alt="lego head" unoptimized className="w-auto max-h-[40px]" />
        <UserComponents />
      </div>
      <div className="flex h-[60px] items-center justify-between px-6 md:px-12 shadow ">
        {/* Logo */}
        <Link href="/">
          <Image
            src={logo}
            alt="Logo"
            className="max-w-[140px] h-auto w-auto"
            priority
            unoptimized
          />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 list-none pt-3">
          {menuItems.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-three text-xl transition-colors duration-300 hover:bg-four px-2 py-1 rounded"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger button */}
        <button
          className="md:hidden flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-[70px] left-0 w-full bg-one flex flex-col items-center gap-4 py-6 shadow-md md:hidden">
            {menuItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-six transition-colors duration-300 hover:text-one px-4 py-2 rounded"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
