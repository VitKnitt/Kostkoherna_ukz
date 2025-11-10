'use client';
import React, { useState } from 'react';
import type { SwitchElementsType } from '@/src/types/types';

const TermsSwitcher = ({ children }: SwitchElementsType): React.ReactNode => {
  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = React.Children.toArray(children);

  const buttonName: string[] = [
    'Ochrana osobních údajů',
    'Reklamační podmínky',
    'Dodací a platební podmínky',
  ];

  return (
    <div className="mx-5 md:mx-[10%] pt-[100px]">
      <div className="flex space-x-2 flex-wrap mb-4">
        {tabs.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`flex-1 mb-3 py-2 px-4 rounded-lg font-medium transition mx-2 border-2 hover:bg-four bg-four text-six ${
              activeIndex === index ? 'text-white' : 'bg-one'
            }`}
          >
            {buttonName[index]}
          </button>
        ))}
      </div>
      <div className="border-t-8 flex justify-center">{tabs[activeIndex]}</div>
    </div>
  );
};

export default TermsSwitcher;
