import { useEffect } from 'react'
import styles from './ComingSoon.module.css'

// The public placeholder served on byproxima.com while the real site is being
// reworked. Only the deployed build shows it (VITE_COMING_SOON=1 in
// .github/workflows/deploy.yml); a local `npm run dev` still renders the full site.
export default function ComingSoon() {
  useEffect(() => {
    document.title = 'PROXIMA — Coming soon'
  }, [])

  return (
    <main className={styles.page}>
      <h1 className={styles.word}>PROXIMA</h1>
      <p className={styles.tag}>coming soon</p>
    </main>
  )
}
