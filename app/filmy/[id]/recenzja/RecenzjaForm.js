'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { dodajRecenzje } from './actions';
import styles from './recenzja.module.css';

const initialState = {
    success: false,
    message: '',
};

export default function RecenzjaForm({ filmId }) {
    const [state, formAction, isPending] = useActionState(dodajRecenzje, initialState);

    return (
        <div className={styles.card}>
            <div className={styles.topBar}>
                <Link href="/" className={styles.backLink}>
                    &larr; Strona główna
                </Link>
                <span className={styles.filmBadge}>Film #{filmId}</span>
            </div>

            <h1 className={styles.title}>Dodaj recenzję filmu</h1>
            <p className={styles.subtitle}>
                Podziel się swoją opinią — oceń seans i napisz kilka słów od siebie.
            </p>

            {state?.message && !state?.success && (
                <div role="alert" className={styles.alertError}>
                    {state.message}
                </div>
            )}

            <form action={formAction} className={styles.form}>
                <input type="hidden" name="filmId" value={filmId} />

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
                        placeholder="Co najbardziej Ci się podobało, jak gra aktorska, klimat i muzyka?"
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
        </div>
    );
}
