import './globals.css';

import FilmKarta from './FilmKarta';

 

const filmy = [

  {

    id: 1,

    tytul: 'Incepcja',

    rok: 2010,

    gatunek: 'Sci-Fi',

    kolor: 'from-sky-700 to-slate-900',

    opis: `Dom Cobb specjalizuje się w wykradaniu najcenniejszych informacji z ludzkich umysłów w momencie, gdy śnią. Tym razem staje przed zadaniem odwrotnym: ma wszczepić w myślach odbiorcy nową ideę.

 

W świecie, w którym każdy poziom snu rządzi się własnymi zasadami, a granica między rzeczywistością a iluzją staje się coraz cieńsza, liczy się precyzja i chłodna głowa.`,

  },

  {

    id: 2,

    tytul: 'Parasite',

    rok: 2019,

    gatunek: 'Thriller',

    kolor: 'from-emerald-700 to-slate-900',

    opis: `Bezrobotna rodzina Kimów żyje w półsuterenie i próbuje wiązać koniec z końcem, wykonując dorywcze prace. Szansa na zmianę losu pojawia się, gdy najstarszy syn dostaje posadę korepetytora w zamożnym domu państwa Park.

 

Z pozoru drobne kłamstwa i przysługi uruchamiają łańcuch zdarzeń, który krok po kroku zmienia układ sił między dwoma zupełnie różnymi światami.`,

  },

  {

    id: 3,

    tytul: 'Ida',

    rok: 2013,

    gatunek: 'Dramat',

    kolor: 'from-zinc-500 to-zinc-900',

    opis: `Akcja rozgrywa się w Polsce na początku lat 60. Młoda sierota i nowicjuszka Anna, tuż przed złożeniem ślubów zakonnych, dowiaduje się od swojej ciotki Wandy o prawdziwej historii swojej rodziny.

 

Wspólna podróż przez powojenny krajobraz staje się dla obu kobiet powolnym odkrywaniem bolesnej przeszłości, ciszy i pytań o to, kim naprawdę są i jaką drogę chcą wybrać.`,

  },

  {

    id: 4,

    tytul: 'Interstellar',

    rok: 2014,

    gatunek: 'Sci-Fi',

    kolor: 'from-amber-700 to-slate-900',

    opis: `Ziemię niszczą kolejne klęski nieurodzaju i burze pyłowe, a przyszłość ludzkości stoi pod znakiem zapytania. Grupa astronautów i naukowców wyrusza przez tunel czasoprzestrzenny w poszukiwaniu planety nadającej się do zamieszkania.

 

Wyprawa w nieznane oznacza nie tylko walkę z bezmiarem kosmosu, ale też z upływem czasu, który na pokładzie statku płynie zupełnie inaczej niż na Ziemi.`,

  },

  {

    id: 5,

    tytul: 'Skazani na Shawshank',

    rok: 1994,

    gatunek: 'Dramat',

    kolor: 'from-blue-800 to-slate-950',

    opis: `Niesłusznie skazany na dożywocie bankier Andy Dufresne trafia do surowego więzienia Shawshank, gdzie z czasem zyskuje szacunek współwięźniów i nawiązuje głęboką przyjaźń z Redem.

 

Przez kolejne lata w zamknięciu Andy zachowuje godność, cierpliwość i nadzieję, która w takich murach bywa najtrudniejsza do utrzymania.`,

  },

  {

    id: 6,

    tytul: 'Ojciec chrzestny',

    rok: 1972,

    gatunek: 'Dramat / Gangsterski',

    kolor: 'from-stone-700 to-neutral-950',

    opis: `Opowieść o potężnej rodzinie mafijnej Corleone w powojennym Nowym Jorku oraz o najmłodszym synu Michaela, który stopniowo przejmuje stery rodzinnego imperium.

 

To historia o lojalności, władzy i cenie, jaką trzeba zapłacić za wejście w świat rodzinnych interesów, od którego początkowo chciał trzymać się z daleka.`,

  },

  {

    id: 7,

    tytul: 'Pulp Fiction',

    rok: 1994,

    gatunek: 'Gangsterski',

    kolor: 'from-yellow-700 to-zinc-950',

    opis: `Przeplatające się historie płatnych zabójców, drobnych rzezimieszków, boksera i gangsterów z Los Angeles, opowiedziane w nielinearny sposób z charakterystycznym dla Tarantino czarnym humorem.

 

Poszczególne wątki splatają się w nieoczekiwanych momentach, tworząc mozaikę pełną ciętych dialogów i zaskakujących zwrotów sytuacji.`,

  },

  {

    id: 8,

    tytul: 'Forrest Gump',

    rok: 1994,

    gatunek: 'Dramat / Komedia',

    kolor: 'from-teal-700 to-slate-950',

    opis: `Prostolinijny, wielkoduszny mężczyzna o niskim ilorazie inteligencji przez przypadek bierze udział w najważniejszych wydarzeniach amerykańskiej historii XX wieku, nie tracąc wiary w miłość i przyjaźń.

 

Jego życiowa wędrówka pokazuje, że nawet z pozoru zwyczajne podejście do świata może prowadzić do niezwykłych spotkań i doświadczeń.`,

  },

  {

    id: 9,

    tytul: 'Lista Schindlera',

    rok: 1993,

    gatunek: 'Dramat / Wojenny',

    kolor: 'from-neutral-600 to-zinc-950',

    opis: `Prawdziwa historia niemieckiego przedsiębiorcy Oskara Schindlera, który podczas II wojny światowej zatrudnia w swojej fabryce żydowskich robotników, ratując ponad tysiąc osób przed Zagładą.

 

Film ukazuje przemianę człowieka nastawionego początkowo na zysk, który krok po kroku wykorzystuje swoje wpływy i majątek, by chronić ludzkie życie.`,

  },

  {

    id: 10,

    tytul: 'Władca Pierścieni: Powrót króla',

    rok: 2003,

    gatunek: 'Fantasy / Przygodowy',

    kolor: 'from-indigo-800 to-slate-950',

    opis: `Ostatnia część epickiej trylogii, w której losy Śródziemia ważą się na polach bitwy o Gondor oraz na zboczach Góry Przeznaczenia, gdzie Frodo i Sam próbują zniszczyć Jedyny Pierścień.

 

Na szali leży przyszłość wolnych ludów, a ciężar drogi i rosnącego mroku wystawia przyjaźń bohaterów na najcięższą próbę.`,

  },

  {

    id: 11,

    tytul: 'Dwunastu gniewnych ludzi',

    rok: 1957,

    gatunek: 'Dramat sądowy',

    kolor: 'from-slate-600 to-slate-950',

    opis: `Dwunastu przysięgłych zamyka się w jednym pokoju, aby zdecydować o losie młodego oskarżonego o morderstwo. Jeden głos wątpliwości wywołuje gorącą dyskusję i obnaża uprzedzenia.

 

W dusznej atmosferze zamkniętego pomieszczenia każdy argument i każde uprzedzenie zostaje poddane ostrej próbie.`,

  },

  {

    id: 12,

    tytul: 'Podziemny krąg',

    rok: 1999,

    gatunek: 'Thriller psychologiczny',

    kolor: 'from-rose-800 to-zinc-950',

    opis: `Cierpiący na bezsenność pracownik korporacji poznaje charyzmatycznego Tylera Durdena. Razem zakładają nielegalny klub walki, który szybko przeradza się w coś znacznie bardziej niebezpiecznego.

 

To opowieść o buntcie wobec konsumpcyjnej codzienności, utracie kontroli i konsekwencjach idei, które wymykają się spod nadzoru.`,

  },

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

            <FilmKarta key={film.id} film={film} />

          ))}

        </ul>

      </main>

 

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">

        FilmBaza, projekt zespołowy

      </footer>

    </div>

  );

}