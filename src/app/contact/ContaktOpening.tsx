import type { JSX } from 'react';

export default function ContaktOpening(): JSX.Element {
  const openingHours = [
    { day: 'Pondělí', hours: '10:00 - 17:30' },
    { day: 'Úterý', hours: '10:00 - 17:30' },
    { day: 'Středa', hours: '10:00 - 17:30' },
    { day: 'Čtvrtek', hours: '10:00 - 17:30' },
    { day: 'Pátek', hours: '10:00 - 17:30' },
    { day: 'Sobota', hours: '10:00 - 17:30' },
    { day: 'Neděle', hours: '10:00 - 17:30' },
  ];

  return (
    <section className="bg-one bg-opacity-[95%] flex flex-col w-[18rem] justify-center p-8 pb-20 mx-auto border-4 border-three rounded-xl">
      <h2 className="text-4xl font-bold text-six mb-4 text-center">Otevírací hodiny</h2>
      <ul className="divide-y divide-six">
        {openingHours.map((day, index) => (
          <li key={index} className="flex justify-between py-2 text-xl">
            <span className="font-medium text-six">{day.day}</span>
            <span className="text-six">{day.hours}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
