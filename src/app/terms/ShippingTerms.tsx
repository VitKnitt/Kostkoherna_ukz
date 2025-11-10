import type { JSX } from 'react';

const ShippingTerms = (): JSX.Element => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 leading-relaxed text-seven [&_*]:text-inherit">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center border-b-4 border-secondary pb-4">
        Dodací a platební podmínky
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">1. Úvod</h2>
        <p>
          Tyto dodací a platební podmínky upravují způsob dodání zboží a podmínky úhrady mezi
          prodávajícím a zákazníkem při objednávkách prostřednictvím internetového obchodu.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">2. Způsoby dodání</h2>
        <ul className="list-disc list-inside space-y-1 mb-3">
          <li>Standardní doručení prostřednictvím smluvního přepravce na adresu zákazníka.</li>
          <li>Osobní odběr na provozovně prodávajícího (pokud je tato možnost dostupná).</li>
        </ul>
        <p>Prodávající si vyhrazuje právo zvolit vhodného přepravce dle typu a velikosti zboží.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">3. Doba dodání</h2>
        <p>
          Termín dodání závisí na dostupnosti zboží a způsobu dopravy. Obvykle se zboží dodává do
          3–7 pracovních dní od potvrzení objednávky, pokud není uvedeno jinak.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">4. Náklady na dopravu</h2>
        <p>
          Náklady na dopravu jsou uvedeny při objednávce a mohou se lišit podle zvoleného způsobu
          dopravy a hmotnosti zásilky. V případě osobního odběru jsou náklady na dopravu nulové.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">5. Způsoby platby</h2>
        <ul className="list-disc list-inside space-y-1 mb-3">
          <li>Platba bankovním převodem předem</li>
          <li>Platba kartou online (Visa, MasterCard)</li>
          <li>Dobírka při převzetí zásilky</li>
        </ul>
        <p>
          Prodávající si vyhrazuje právo dočasně upravit dostupné způsoby platby, vždy však budou
          zobrazeny při objednávce.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">6. Přepravní pojištění</h2>
        <p>
          Zboží je po dobu přepravy pojištěno proti poškození nebo ztrátě. V případě poškození při
          přepravě je zákazník povinen tuto skutečnost ihned nahlásit přepravci a kontaktovat
          prodávajícího.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">7. Závěrečná ustanovení</h2>
        <p>
          Tyto podmínky jsou nedílnou součástí všeobecných obchodních podmínek a nabývají účinnosti
          dnem zveřejnění. Právní vztahy, které nejsou upraveny, se řídí platnými právními předpisy
          České republiky.
        </p>
      </section>

      <p className="italic text-sm mt-12 border-t border-secondary pt-4 text-center opacity-80">
        Tento dokument slouží pouze jako vzor. Pro závazný text doporučujeme právní konzultaci.
      </p>
    </div>
  );
};

export default ShippingTerms;
