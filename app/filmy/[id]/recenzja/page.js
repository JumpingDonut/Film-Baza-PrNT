import { Suspense } from 'react';
import RecenzjaForm from './RecenzjaForm';
import styles from './recenzja.module.css';

// 1. Komponent serwerowy odczytuje params (w Next.js 15/16 params to Promise)
async function RecenzjaContent({ params }) {
  const { id } = await params;
  return <RecenzjaForm filmId={id} />;
}

// 2. Główna strona z <Suspense> wymaganym przez Next.js 16
export default function DodajRecenzjePage({ params }) {
  return (
    <main className={styles.pageWrapper}>
      <Suspense fallback={<div className={styles.card}>Ładowanie formularza...</div>}>
        <RecenzjaContent params={params} />
      </Suspense>
    </main>
  );
}
