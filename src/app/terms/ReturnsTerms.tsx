import type { JSX } from 'react';

const ReturnsTerms = (): JSX.Element => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 leading-relaxed text-seven [&_*]:text-inherit">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center border-b-4 border-secondary pb-4">
        Reklamační podmínky
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">1. Úvodní ustanovení</h2>
        <p>
          Tyto reklamační podmínky vycházejí z platných právních předpisů České republiky a upravují
          způsob uplatnění práv z vadného plnění (reklamace) mezi prodávajícím a zákazníkem.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">2. Záruční doba</h2>
        <p>
          Na prodané zboží se vztahuje zákonná záruční doba 24 měsíců, pokud není uvedeno jinak. U
          služeb se záruka vztahuje na provedení v souladu se smlouvou a běžnými standardy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">3. Uplatnění reklamace</h2>
        <p>
          Zákazník je povinen uplatnit reklamaci bez zbytečného odkladu po zjištění vady. Reklamace
          se podává písemně nebo elektronicky na kontakty prodávajícího. Reklamované zboží je nutné
          dodat kompletní a pokud možno v původním obalu.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">4. Práva z vadného plnění</h2>
        <p className="mb-3">Zákazník má právo zejména na:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>bezplatné odstranění vady opravou,</li>
          <li>přiměřenou slevu z ceny,</li>
          <li>výměnu vadného zboží za nové (pokud je to možné),</li>
          <li>odstoupení od smlouvy v případě podstatného porušení smlouvy.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">
          5. Lhůty pro vyřízení reklamace
        </h2>
        <p>
          Prodávající vyřídí reklamaci nejpozději do 30 dnů od jejího uplatnění, pokud se se
          zákazníkem nedohodne na delší lhůtě.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">
          6. Náklady spojené s reklamací
        </h2>
        <p>
          Náklady na dopravu reklamovaného zboží nese zákazník. V případě oprávněné reklamace
          prodávající tyto náklady zákazníkovi nahradí.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-secondary">7. Závěrečná ustanovení</h2>
        <p>
          Tyto reklamační podmínky jsou nedílnou součástí všeobecných obchodních podmínek. Právní
          vztahy, které nejsou zde výslovně uvedeny, se řídí příslušnými ustanoveními občanského
          zákoníku a dalšími právními předpisy České republiky.
        </p>
      </section>

      <p className="italic text-sm mt-12 border-t border-secondary pt-4 text-center opacity-80">
        Tento dokument slouží jako vzor. Pro plně závazný text doporučujeme konzultaci s právním
        odborníkem.
      </p>
    </div>
  );
};

export default ReturnsTerms;
