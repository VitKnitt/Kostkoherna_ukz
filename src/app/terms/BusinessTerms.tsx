import type { JSX } from 'react';

const BusinessTerms = (): JSX.Element => {
  return (
    <div className="terms">
      <h1>Všeobecné obchodní podmínky</h1>

      <section>
        <h2>1. Úvodní ustanovení</h2>
        <p>
          Tyto všeobecné obchodní podmínky (dále jen „VOP“) upravují vzájemná práva a povinnosti
          mezi provozovatelem e-shopu (dále jen „Prodávající“) a kupujícím (dále jen „Zákazník“) při
          nákupu zboží nebo služeb prostřednictvím internetových stránek Prodávajícího.
        </p>
      </section>

      <section>
        <h2>2. Objednávka a uzavření smlouvy</h2>
        <p>
          Veškeré objednávky podané prostřednictvím webových stránek jsou závazné. Odesláním
          objednávky Zákazník potvrzuje, že se seznámil s těmito VOP a souhlasí s nimi. Kupní
          smlouva je uzavřena okamžikem potvrzení objednávky Prodávajícím.
        </p>
      </section>

      <section>
        <h2>3. Ceny a platební podmínky</h2>
        <p>
          Ceny uvedené na webových stránkách jsou konečné, včetně všech daní a poplatků, pokud není
          uvedeno jinak. Zákazník může cenu uhradit převodem na účet, platební kartou nebo dobírkou,
          není-li dohodnuto jinak.
        </p>
      </section>

      <section>
        <h2>4. Dodací podmínky</h2>
        <p>
          Prodávající zajistí dodání zboží prostřednictvím smluvního přepravce na adresu uvedenou
          Zákazníkem v objednávce. Termín dodání závisí na dostupnosti zboží a zvoleném způsobu
          dopravy. Náklady na dopravu jsou uvedeny při objednávce.
        </p>
      </section>

      <section>
        <h2>5. Odstoupení od smlouvy</h2>
        <p>
          Zákazník má právo odstoupit od smlouvy bez udání důvodu do 14 dnů od převzetí zboží. O
          odstoupení je nutné informovat Prodávajícího písemně nebo e-mailem. Zákazník je povinen
          vrátit zboží nepoškozené, v původním obalu a na vlastní náklady.
        </p>
      </section>

      <section>
        <h2>6. Reklamační řád</h2>
        <p>
          Na zboží se vztahuje zákonná záruční lhůta 24 měsíců. V případě vady má Zákazník právo na
          opravu, výměnu nebo odstoupení od smlouvy v souladu s platnými právními předpisy.
          Reklamaci je nutné uplatnit bez zbytečného odkladu.
        </p>
      </section>

      <section>
        <h2>7. Ochrana osobních údajů</h2>
        <p>
          Prodávající zpracovává osobní údaje Zákazníků v souladu s platnými právními předpisy a
          zásadami ochrany osobních údajů zveřejněnými na webových stránkách.
        </p>
      </section>

      <section>
        <h2>8. Závěrečná ustanovení</h2>
        <p>
          Tyto VOP nabývají účinnosti dnem jejich zveřejnění. Prodávající si vyhrazuje právo tyto
          podmínky měnit a doplňovat. Právní vztahy, které nejsou těmito VOP upraveny, se řídí
          platnými právními předpisy České republiky.
        </p>
      </section>
    </div>
  );
};

export default BusinessTerms;
