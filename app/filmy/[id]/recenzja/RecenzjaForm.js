'use client';

import { useState, useActionState } from 'react';
import Link from 'next/link';
import { dodajRecenzje } from './actions';
import styles from './recenzja.module.css';

const FILMY_LISTA = [
    { id: 1, tytul: 'Incepcja', rok: 2010, gatunek: 'Sci-Fi' },
    { id: 2, tytul: 'Parasite', rok: 2019, gatunek: 'Thriller' },
    { id: 3, tytul: 'Ida', rok: 2013, gatunek: 'Dramat' },
    { id: 4, tytul: 'Interstellar', rok: 2014, gatunek: 'Sci-Fi' },
    { id: 5, tytul: 'Skazani na Shawshank', rok: 1994, gatunek: 'Dramat' },
    { id: 6, tytul: 'Ojciec chrzestny', rok: 1972, gatunek: 'Dramat / Gangsterski' },
    { id: 7, tytul: 'Pulp Fiction', rok: 1994, gatunek: 'Gangsterski' },
    { id: 8, tytul: 'Forrest Gump', rok: 1994, gatunek: 'Dramat / Komedia' },
    { id: 9, tytul: 'Lista Schindlera', rok: 1993, gatunek: 'Dramat / Wojenny' },
    { id: 10, tytul: 'Władca Pierścieni: Powrót króla', rok: 2003, gatunek: 'Fantasy / Przygodowy' },
    { id: 11, tytul: 'Dwunastu gniewnych ludzi', rok: 1957, gatunek: 'Dramat sądowy' },
    { id: 12, tytul: 'Podziemny krąg', rok: 1999, gatunek: 'Thriller psychologiczny' },
];

const initialState = {
    success: false,
    message: '',
};

export default function RecenzjaForm({ filmId }) {
    const domyslneId = FILMY_LISTA.some((f) => f.id === Number(filmId))
        ? String(filmId)
        : String(FILMY_LISTA[0].id);

    const [wybranyFilmId, setWybranyFilmId] = useState(domyslneId);
    const [state, formAction, isPending] = useActionState(dodajRecenzje, initialState);

    const aktualnyFilm =
        FILMY_LISTA.find((f) => f.id === Number(wybranyFilmId)) || FILMY_LISTA[0];

    return (
        <div className={styles.card}>
            <div className={styles.topBar}>
                <Link href="/" className={styles.backLink}>
                    &larr; Strona główna
                </Link>
                <span className={styles.filmBadge}>
                    {aktualnyFilm.tytul} (#{aktualnyFilm.id})
                </span>
            </div>

            <h1 className={styles.title}>Dodaj recenzję filmu</h1>
            <p className={styles.subtitle}>
                Oceniasz teraz: <strong>{aktualnyFilm.tytul}</strong> ({aktualnyFilm.rok}) — możesz też zmienić film poniżej.
            </p>

            {state?.message && !state?.success && (
                <div role="alert" className={styles.alertError}>
                    {state.message}
                </div>
            )}

            <form action={formAction} className={styles.form}>
                <div className={styles.fieldGroup}>
                    <div className={styles.labelRow}>
                        <label htmlFor="filmId" className={styles.label}>
                            Recenzowany film
                        </label>
                        <span className={styles.hint}>wybierz z listy</span>
                    </div>
                    <select
                        id="filmId"
                        name="filmId"
                        value={wybranyFilmId}
                        onChange={(e) => setWybranyFilmId(e.target.value)}
                        required
                        disabled={isPending}
                        className={styles.select}
                    >
                        {FILMY_LISTA.map((film) => (
                            <option key={film.id} value={String(film.id)}>
                                {film.tytul} ({film.rok}) — {film.gatunek}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.fieldGroup}>
                    <div className={styles.labelRow}>
                        <label htmlFor="autor" className={styles.label}>
                            Twoje imię lub pseudonim
                        </label>
                        <span className={styles.hint}>min. 2 znaki</span>
                    </div>
                    <input
                        id="autor"
                        name="autor"
                        type="text"
                        placeholder="np. Szymon"
                        required
                        minLength={2}
                        disabled={isPending}
                        className={styles.input}
                    />
                </div>

                <div className={styles.fieldGroup}>
                    <div className={styles.labelRow}>
                        <label htmlFor="ocena" className={styles.label}>
                            Ocena filmu
                        </label>
                        <span className={styles.hint}>skala 1–5</span>
                    </div>
                    <select
                        id="ocena"
                        name="ocena"
                        defaultValue="5"
                        required
                        disabled={isPending}
                        className={styles.select}
                    >
                        <option value="5">★★★★★ — 5/5 (Arcydzieło)</option>
                        <option value="4">★★★★☆ — 4/5 (Bardzo dobry)</option>
                        <option value="3">★★★☆☆ — 3/5 (Przeciętny)</option>
                        <option value="2">★★☆☆☆ — 2/5 (Słaby)</option>
                        <option value="1">★☆☆☆☆ — 1/5 (Strata czasu)</option>
                    </select>
                </div>

                <div className={styles.fieldGroup}>
                    <div className={styles.labelRow}>
                        <label htmlFor="tresc" className={styles.label}>
                            Treść recenzji
                        </label>
                        <span className={styles.hint}>min. 10 znaków</span>
                    </div>
                    <textarea
                        id="tresc"
                        name="tresc"
                        rows={5}
                        placeholder={`Napisz, co sądzisz o filmie „${aktualnyFilm.tytul}”...`}
                        required
                        minLength={10}
                        disabled={isPending}
                        className={styles.textarea}
                    />
                </div>

                <div className={styles.actions}>
                    <Link href="/" className={styles.btnCancel}>
                        Anuluj
                    </Link>
                    <button type="submit" disabled={isPending} className={styles.btnSubmit}>
                        {isPending ? 'Zapisywanie...' : 'Opublikuj recenzję'}
                    </button>
                </div>
            </form>

            {/* Ukryty przycisk 🔫 w prawym dolnym rogu — przekierowuje na /pompa */}
            <Link
                href="/pompa"
                aria-label="Sekretna strona"
                className={styles.hiddenTrigger}
            >
                🔫
            </Link>
        </div>
    );
}
