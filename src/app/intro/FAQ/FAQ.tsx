'use client';

import type { FAQType } from '@/src/types/infoTypes';
import type { JSX } from 'react';
import { useState } from 'react';

export default function FAQ({ question, answer }: FAQType): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-[80%] sm:w-[45rem] border-2 border-three">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-2 py-1 flex flex-row justify-between items-center rounded-none hover:bg-one"
      >
        <p className="text-[1.7rem] m-0">{question}</p>
        <span className="text-[2.2rem] m-0">{open ? '−' : '+'}</span>
      </button>

      <div
        className={`transition-all duration-250 ease-in-out overflow-hidden ${
          open
            ? 'px-2 py-2 text-[1.7rem] border-md border-three text-five bg-six'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 py-2 text-[1.7rem] text-seven">{answer}</div>
      </div>
    </div>
  );
}
