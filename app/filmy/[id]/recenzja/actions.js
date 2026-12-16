'use server';

import fs from 'node:fs/promises';
import path from 'node:path';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const DATA_DIR = path.join(process.cwd(), 'data');
const REVIEWS_FILE = path.join(DATA_DIR, 'recenzje.json');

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
    const autor = formData.get('autor')?.trim();
    const ocena = Number(formData.get('ocena'));
    const tresc = formData.get('tresc')?.trim();

    if (!filmId || Number.isNaN(filmId)) {
        return {
            success: false,
            message: 'Nieprawidłowy identyfikator filmu.',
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
        filmId,
        autor,
        ocena,
        tresc,
        utworzono: new Date().toISOString(),
    };

    await zapiszRecenzjeDoPliku(nowaRecenzja);
    console.log('Zapisano recenzję:', nowaRecenzja);

    revalidatePath('/');
    revalidatePath(`/filmy/${filmId}`);
    redirect('/');
}
