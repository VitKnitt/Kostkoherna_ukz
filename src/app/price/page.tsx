import type { JSX } from 'react';

export default function Price(): JSX.Element {
  return (
    <section className="bg-gradient-to-b from-[#9ed8e9ff] to-ten  flex flex-col justify-center items-center py-20 pt-40">
      <section className="max-w-3xl mx-auto text-center py-10 px-6">
        <h2 className="text-4xl font-bold text-seven mb-6">Ceník</h2>
        <p className="text-base text-seven mb-10">
          Přijďte si užít svět LEGO kostek bez omezení! Vstupné platí na neomezenou dobu a zahrnuje
          všechny herní zóny i výstavu modelů.
        </p>

        <div className="bg-three text-six rounded-2xl shadow-lg p-8 space-y-4 max-w-md mx-auto">
          <div className="flex justify-between text-xl font-semibold border-b border-six pb-2">
            <span>Děti od 2 do 15 let</span>
            <span>80 Kč</span>
          </div>
          <div className="flex justify-between text-xl font-semibold">
            <span>Dospělí</span>
            <span>120 Kč</span>
          </div>
        </div>

        <div className="mt-10 bg-four text-white rounded-2xl shadow-md p-8">
          <h3 className="text-2xl font-bold mb-3">Dárkové poukazy</h3>
          <p className="text-base leading-relaxed">
            Darujte radost z hraní! Nabízíme dárkové poukazy v libovolné hodnotě, které potěší malé
            i velké fanoušky LEGO. Zakoupíte je přímo u nás v KostkoHerně.
          </p>
        </div>
      </section>
    </section>
  );
}
