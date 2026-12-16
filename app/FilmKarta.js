'use client';

 

import { useState } from 'react';

import Link from 'next/link';

 

export default function FilmKarta({ film }) {

  const [pokazOpis, setPokazOpis] = useState(false);

 

  return (

    <li className="flex flex-col">

      <div

        onClick={() => setPokazOpis((prev) => !prev)}

        role="button"

        tabIndex={0}

        onKeyDown={(e) => {

          if (e.key === 'Enter' || e.key === ' ') {

            e.preventDefault();

            setPokazOpis((prev) => !prev);

          }

        }}

        className={`flex aspect-[2/3] cursor-pointer items-end rounded-xl bg-gradient-to-b ${film.kolor} p-4 transition-transform hover:scale-[1.01]`}

      >

        <span className="text-xl font-bold">{film.tytul}</span>

      </div>

 

      <p className="mt-2 text-sm text-slate-400">

        {film.gatunek}, {film.rok}

      </p>

 

      {pokazOpis && (

        <div className="mt-2.5 rounded-xl border border-slate-800 bg-slate-900/95 p-3.5 text-xs leading-relaxed text-slate-300 shadow-lg">

          <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-amber-400 uppercase">

            Opis przed seansem

          </p>

          <p className="whitespace-pre-line text-slate-300">{film.opis}</p>

        </div>

      )}

 

      <div className="mt-3 flex flex-col gap-2">

        <button

          type="button"

          onClick={() => setPokazOpis((prev) => !prev)}

          className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"

        >

          {pokazOpis ? 'Ukryj opis' : 'Opis filmu'}

        </button>

 

        <Link

          href={`/filmy/${film.id}/recenzja`}

          className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"

        >

          Dodaj recenzję

        </Link>

      </div>

    </li>

  );

}