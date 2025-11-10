import type { JSX } from 'react';

const PersonalTerms = (): JSX.Element => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 leading-relaxed text-seven [&_*]:text-inherit">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center border-b-4 border-secondary pb-4">
        Ochrana vašich osobních údajů
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">1. Úvod</h2>
        <p>
          Ochrana osobních údajů je pro nás důležitá. Vaše data zpracováváme v souladu s platnými
          právními předpisy, zejména s nařízením GDPR (EU) 2016/679 a příslušnými zákony České
          republiky.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">2. Správce osobních údajů</h2>
        <p>
          Správcem osobních údajů je provozovatel těchto webových stránek. V případě dotazů nás
          můžete kontaktovat prostřednictvím e-mail formuláře umístěného na našich stránkách.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">3. Jaké údaje zpracováváme</h2>
        <p>
          Zpracováváme pouze údaje, které nám sami poskytnete (např. při objednávce, registraci nebo
          komunikaci), a technické údaje získané při používání webu (IP adresa, cookies, logy).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">4. Účely zpracování</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>plnění smlouvy a vyřízení objednávek,</li>
          <li>komunikace se zákazníky,</li>
          <li>plnění zákonných povinností,</li>
          <li>zlepšování služeb a uživatelského prostředí webu,</li>
          <li>marketingové účely (pokud k tomu dáte souhlas).</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">5. Cookies</h2>
        <p className="mb-3">
          Naše webové stránky používají soubory cookies, které nám pomáhají zajistit správné
          fungování stránek, analyzovat návštěvnost a přizpůsobit obsah. Cookies dělíme na:
        </p>
        <ul className="list-disc list-inside space-y-1 mb-3">
          <li>
            <strong>Nutné cookies</strong> – nezbytné pro funkčnost webu,
          </li>
          <li>
            <strong>Analytické cookies</strong> – slouží k měření výkonu a návštěvnosti,
          </li>
          <li>
            <strong>Marketingové cookies</strong> – umožňují personalizovanou reklamu.
          </li>
        </ul>
        <p>
          Používání cookies můžete kdykoliv změnit ve svém prohlížeči nebo prostřednictvím cookie
          lišty na webu.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">6. Doba uchovávání</h2>
        <p>
          Osobní údaje uchováváme po dobu nezbytnou pro splnění účelu zpracování nebo po dobu
          stanovenou právními předpisy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">7. Práva subjektů údajů</h2>
        <p className="mb-3">Máte právo:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>požadovat přístup k vašim osobním údajům,</li>
          <li>na opravu nebo výmaz,</li>
          <li>na omezení zpracování,</li>
          <li>na přenositelnost údajů,</li>
          <li>vznést námitku proti zpracování,</li>
          <li>odvolat souhlas se zpracováním,</li>
          <li>podat stížnost u Úřadu pro ochranu osobních údajů.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">8. Závěr</h2>
        <p>
          Tyto zásady ochrany osobních údajů jsou účinné od data jejich zveřejnění. Vyhrazujeme si
          právo je měnit a aktualizovat.
        </p>
      </section>

      <p className="italic text-sm mt-12 border-t border-secondary pt-4 text-center opacity-80">
        Tento dokument má pouze informativní charakter. Pro závazné znění se poraďte s právníkem.
      </p>
    </div>
  );
};

export default PersonalTerms;
