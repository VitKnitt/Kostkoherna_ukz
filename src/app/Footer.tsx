import Image from 'next/image';
import type { JSX } from 'react';
import kudyznudy from '../assets/imgHerna/kudyznudy.png';
import Link from 'next/link';
import logo from '../assets/icons/logo.png';

const Footer = (): JSX.Element => {
  return (
    <footer id="Kontakt" className="bg-one text-gray-300 py-10 border-t-4 border-three">
      <div className="max-w-7xl mx-auto px-6 flex justify-between flex-wrap">
        {/* Logo + krátký text */}
        <div>
          <Image
            src={logo}
            alt="logoMini"
            className="mb-3 w-auto h-auto max-w-[10rem]"
            unoptimized
          />
        </div>

        {/* Kontakt */}
        <div>
          <h3 className="text-white font-semibold mb-3">Kontakt</h3>
          <ul className="space-y-2 text-sm">
            <li>email: info@kostkoherna.cz</li>
            <li>tel: 733 694 159</li>
          </ul>
        </div>

        {/* Adresa */}
        <div>
          <h3 className="text-white font-semibold mb-3">Adresa</h3>
          <ul className="space-y-2 text-sm">
            <li>Dukelská třída 3/5</li>
            <li>500 02 Hradec Králové</li>
          </ul>
        </div>

        {/* provozni doba */}
        <div>
          <h3 className="text-white font-semibold mb-3">Provozní doba</h3>
          <div className="text-sm flex flex-row gap-4">
            <p className="space-y-2 text-sm">Po - Ne</p>
            <p className="space-y-2 text-sm">10:00 - 17:30</p>
          </div>
        </div>
      </div>
      <div></div>
      {/* partneři */}
      <div className="mt-10 flex flex-col items-center gap-2 pt-4 text-sm">
        <h3 className="text-white font-semibold mb-3">partneři</h3>
        <a href="https://www.kudyznudy.cz/?utm_source=kzn&utm_medium=partneri_kzn&utm_campaign=banner">
          <Image
            src={kudyznudy}
            alt="kudyznudy.cz CzechTourism"
            className="w-[20rem] h-auto bg-six"
            unoptimized
          />
        </a>
      </div>

      {/* spodní lišta */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} KostkoHerna, Všechna práva vyhrazena.</p>
        <Link href="/terms" className="text-six border-b-2">
          Obchodní podmínky
        </Link>
        <p className="space-y-2 text-sm pt-2">
          Radim Jakubínský, se sídlem Dukelská třída 3/5, 500 02 Hradec Králové, IČ: 87787474,
          zapsaný v živnostenském rejstříku vedeném na Magistrátu města Hradce Králové.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
