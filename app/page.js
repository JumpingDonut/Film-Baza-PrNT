import Link from 'next/link';
import './globals.css';

const filmy = [
  { id: 1, tytul: "Incepcja", rok: 2010, gatunek: "Sci-Fi", kolor: "from-sky-700 to-slate-900" },
  { id: 2, tytul: "Parasite", rok: 2019, gatunek: "Thriller", kolor: "from-emerald-700 to-slate-900" },
  { id: 3, tytul: "Ida", rok: 2013, gatunek: "Dramat", kolor: "from-zinc-500 to-zinc-900" },
  { id: 4, tytul: "Interstellar", rok: 2014, gatunek: "Sci-Fi", kolor: "from-amber-700 to-slate-900" },
];

export default function FilmyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto max-w-5xl px-4 pt-16 pb-10">
        <h1 className="text-5xl font-extrabold tracking-tight">FilmBaza</h1>
        <p className="mt-3 max-w-md text-lg text-slate-400">
          Przeglądaj filmy, sprawdzaj oceny i dziel się własnymi recenzjami.
        </p>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-4 text-xl font-semibold">Polecane filmy</h2>
        <img src="/R.jpg" alt="h amogus h didy" className="h" />
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {filmy.map((film) => (
            <li key={film.id} className="flex flex-col">
              <div className={`flex aspect-[2/3] items-end rounded-xl bg-gradient-to-b ${film.kolor} p-4`}>
                <span className="text-xl font-bold">{film.tytul}</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                {film.gatunek}, {film.rok}
              </p>
              <Link
                href={`/filmy/${film.id}/recenzja`}
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
              >
                Dodaj recenzję
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        FilmBaza, projekt zespołowy
      </footer>
    </div>
  );
}
