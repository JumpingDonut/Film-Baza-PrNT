import { Suspense } from 'react';
import RecenzjaForm from './RecenzjaForm';
import styles from './recenzja.module.css';

async function RecenzjaContent({ params }) {
  const { id } = await params;
  return <RecenzjaForm filmId={id} />;
}

export default function DodajRecenzjePage({ params }) {
  return (
    <main className={styles.pageWrapper}>
      <Suspense fallback={<div className={styles.card}>Ładowanie formularza...</div>}>
        <RecenzjaContent params={params} />
      </Suspense>
    </main>
  );
}
