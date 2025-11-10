import FAQ from './FAQ';
import type { JSX } from 'react';

export function IntroFAQ(): JSX.Element {
  return (
    <section className="flex justify-center flex-wrap gap-10 p-5 pb-20">
      <article className="max-w-prose p-4 flex flex-col items-center">
        <h2 className="text-5xl font-bold text-one mb-3 pb-3">ČASTO KLADENÉ DOTAZY</h2>
        <p className="text-base leading-relaxed text-one pb-3">
          Máš dotaz? Super — jsme tu pro tebe! Ale mrkni nejdřív sem, možná už jsme na tvoji otázku
          odpovídali.
        </p>

        <div>
          <FAQ
            question="Co je Kostkoherna?"
            answer="Kostkoherna je herna a výstava LEGO modelů v Hradci Králové, kde si děti i dospělí mohou hrát, stavět a obdivovat různé LEGO modely a dioramata. Nabízíme zábavu pro všechny věkové kategorie, od nejmenších s DUPLO kostičkami až po dospělé LEGO fanoušky."
          />
          <FAQ
            question="Kde se Kostkoherna nachází?"
            answer="Najdete nás v Hradci Králové na adrese Dukelská třída 3/5 – naproti OC ATRIUM (naproti lékárně BENU)."
          />
          <FAQ
            question="Lze platit kartou?"
            answer="Ano, v Kostkoherně je možné platit platební kartou nebo v hotovosti."
          />
          <FAQ
            question="Je nutné rezervovat návštěvu předem?"
            answer="Rezervace není nutná, ale doporučujeme ji pro větší skupiny nebo při pořádání oslav narozenin. Kontaktujte nás na info@kostkoherna.cz nebo 733 694 159 pro více informací."
          />
          <FAQ
            question="Jak probíhají oslavy narozenin v Kostkoherně?"
            answer="Oslavu narozenin lze naplánovat v naší herně s LEGO kostičkami individuálně dle Vašich představ, a to od Vaší organizace až po kompletní zajištění včetně případného pohoštění. Pro podrobnější informace nás kontaktujte."
          />
          <FAQ
            question="Jsou v Kostkoherně k dispozici LEGO sety k prodeji?"
            answer="Ano, nabízíme různé LEGO sety a suvenýry k zakoupení přímo v herně."
          />
          <FAQ
            question="Jaké jsou vaše otevírací hodiny?"
            answer="Kostkoherna je otevřená každý den 10 – 17:30. Pro speciální akce a svátky sledujte náš web nebo sociální sítě."
          />
          <FAQ
            question="Je vstup vhodný i pro nejmenší děti?"
            answer="Ano, pro nejmenší návštěvníky máme DUPLO zónu s většími kostičkami, které jsou bezpečné a ideální pro malé děti."
          />
          <FAQ
            question="Můžu v Kostkoherně jíst nebo pít?"
            answer="Prostory jsou vybaveny malým občerstvením, kde si můžete zakoupit nápoje a drobné občerstvení. Konzumace jídla v hracím prostoru je omezena na vyhrazené zóny."
          />
          <FAQ
            question="Jak mohu Kostkohernu podpořit nebo se stát partnerem?"
            answer="Rádi navazujeme spolupráci s dalšími nadšenci a firmami. Kontaktujte nás na info@kostkoherna.cz nebo 733 694 159 pro více informací o možnostech sponzorství nebo partnerství."
          />
        </div>
      </article>
    </section>
  );
}
