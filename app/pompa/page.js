'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './pompa.module.css';

const IMG_1 = '/moj.jpg';
const IMG_2 = '/drugi.jpg';

const TEKSTY_BRAWO = [
    'BRAWO! Odkryłeś ukryty easter egg i odpaliłeś pełną pompę!',
    'Gratulacje! Znalazłeś sekretny przycisk, teraz niech się kręci!',
    'Easter egg zaliczony! Oczopląs i dobra zabawa na pełnych obrotach!',
];

const EMOTKI = [
    '🤡', '🔥', '💀', '🚀', '⚡', '🚨',
    '🤯', '👑', '💣', '🎯', '🫠', '👀',
    '🍕', '🧠', '🛸', '🧨', '🎉', '😎',
];

export default function PompaPage() {
    const [turbo, setTurbo] = useState(true);
    const [indeksTekstu, setIndeksTekstu] = useState(0);
    const [klikniecia, setKlikniecia] = useState(1);

    function zmienTekstIPompe() {
        setKlikniecia((n) => n + 1);
        setIndeksTekstu((i) => (i + 1) % TEKSTY_BRAWO.length);
        setTurbo(true);
    }

    return (
        <main className={`${styles.arena} ${turbo ? styles.strobe : styles.darkArena}`}>
            {/* Kręcące się i powiększające obrazki */}
            <img
                src={IMG_1}
                alt="Obrazek 1"
                className={`${styles.pic} ${styles.pic1} ${turbo ? styles.picFast : ''}`}
            />
            <img
                src={IMG_2}
                alt="Obrazek 2"
                className={`${styles.pic} ${styles.pic2} ${turbo ? styles.picFast : ''}`}
            />
            <img
                src={IMG_1}
                alt="Obrazek 1 duplikat"
                className={`${styles.pic} ${styles.pic3} ${turbo ? styles.picFast : ''}`}
            />
            <img
                src={IMG_2}
                alt="Obrazek 2 duplikat"
                className={`${styles.pic} ${styles.pic4} ${turbo ? styles.picFast : ''}`}
            />

            {/* Chmara wirujących emotek po całym ekranie */}
            <div className={styles.emojiField} aria-hidden="true">
                {EMOTKI.map((emo, idx) => (
                    <span
                        key={`${emo}-${idx}`}
                        className={`${styles.emojiItem} ${styles[`e${idx % 6}`]} ${turbo ? styles.emojiFast : ''
                            }`}
                    >
                        {emo}
                    </span>
                ))}
            </div>

            {/* Paski góra / dół */}
            <div className={styles.bannerTop}>
                🚨 BRAWO • EASTER EGG ODKRYTY • POMPA #{klikniecia} 🚨
            </div>

            {/* Główny panel na środku */}
            <section className={`${styles.box} ${turbo ? styles.boxShake : ''}`}>
                <div className={styles.pills}>
                    <span className={styles.pillYellow}>EASTER EGG</span>
                    <span className={styles.pillPink}>BRAWO!</span>
                    <span className={styles.pillCyan}>POMPA x{klikniecia}</span>
                </div>

                <h1 className={styles.title}>
                    BRAWO! ODKRYŁEŚ EASTER EGG!
                </h1>

                <p className={styles.funnyText}>
                    {TEKSTY_BRAWO[indeksTekstu]}
                </p>

                <div className={styles.actions}>
                    <button
                        type="button"
                        onClick={zmienTekstIPompe}
                        className={styles.btnBoom}
                    >
                        💥 ZMIEŃ TEKST I POMPUJ
                    </button>

                    <button
                        type="button"
                        onClick={() => setTurbo((prev) => !prev)}
                        className={styles.btnToggle}
                    >
                        {turbo ? '🕶️ WYŁĄCZ STROBOSKOP' : '⚡ WŁĄCZ STROBOSKOP'}
                    </button>

                    <Link href="/" className={styles.btnBack}>
                        &larr; Powrót do filmów
                    </Link>
                </div>
            </section>

            <div className={styles.bannerBottom}>
                🎉 BRAWO ZA ODKRYCIE • OCZOPLĄS AKTYWNY • PEŁNA POMPA 🎉
            </div>
        </main>
    );
}
