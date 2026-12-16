'use server';

import fs from 'node:fs/promises';
import path from 'node:path';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const DATA_DIR = path.join(process.cwd(), 'data');
const REVIEWS_FILE = path.join(DATA_DIR, 'recenzje.json');

const DOSTEPNE_FILMY = [
    { id: 1, tytul: 'Incepcja', rok: 2010 },
    { id: 2, tytul: 'Parasite', rok: 2019 },
    { id: 3, tytul: 'Ida', rok: 2013 },
    { id: 4, tytul: 'Interstellar', rok: 2014 },
    { id: 5, tytul: 'Skazani na Shawshank', rok: 1994 },
    { id: 6, tytul: 'Ojciec chrzestny', rok: 1972 },
    { id: 7, tytul: 'Pulp Fiction', rok: 1994 },
    { id: 8, tytul: 'Forrest Gump', rok: 1994 },
    { id: 9, tytul: 'Lista Schindlera', rok: 1993 },
    { id: 10, tytul: 'Władca Pierścieni: Powrót króla', rok: 2003 },
    { id: 11, tytul: 'Dwunastu gniewnych ludzi', rok: 1957 },
    { id: 12, tytul: 'Podziemny krąg', rok: 1999 },
];

async function odczytajRecenzje() {
    try {
        const raw = await fs.readFile(REVIEWS_FILE, 'utf8');
        if (!raw || !raw.trim()) {
            return [];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        if (err.code === 'ENOENT' || err instanceof SyntaxError) {
            return [];
        }
        throw err;
    }
}

async function zapiszRecenzjeDoPliku(recenzja) {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const obecne = await odczytajRecenzje();
    const nowaLista = [recenzja, ...obecne];
    await fs.writeFile(REVIEWS_FILE, JSON.stringify(nowaLista, null, 2), 'utf8');
}

export async function dodajRecenzje(prevState, formData) {
    const filmId = Number(formData.get('filmId'));
    const wybranyFilm = DOSTEPNE_FILMY.find((f) => f.id === filmId);
    const autor = formData.get('autor')?.trim();
    const ocena = Number(formData.get('ocena'));
    const tresc = formData.get('tresc')?.trim();

    if (!filmId || Number.isNaN(filmId) || !wybranyFilm) {
        return {
            success: false,
            message: 'Wybierz poprawny film z listy.',
        };
    }

    if (!autor || autor.length < 2) {
        return {
            success: false,
            message: 'Podaj swoje imię lub pseudonim (minimum 2 znaki).',
        };
    }

    if (!ocena || ocena < 1 || ocena > 5) {
        return {
            success: false,
            message: 'Wybierz ocenę w skali od 1 do 5.',
        };
    }

    if (!tresc || tresc.length < 10) {
        return {
            success: false,
            message: 'Treść recenzji musi mieć minimum 10 znaków.',
        };
    }

    const nowaRecenzja = {
        id: Date.now(),
        filmId: wybranyFilm.id,
        filmTytul: wybranyFilm.tytul,
        autor,
        ocena,
        tresc,
        utworzono: new Date().toISOString(),
    };

    await zapiszRecenzjeDoPliku(nowaRecenzja);
    console.log('Zapisano recenzję:', nowaRecenzja);

    revalidatePath('/');
    revalidatePath(`/filmy/${wybranyFilm.id}`);
    redirect('/');
}
