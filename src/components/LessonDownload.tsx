import Link from 'next/link'
import { headers } from 'next/headers'
import { getLabUser } from '@/lib/labs/auth'

type Props = {
  downloadHref: string
  lessonHref: string
  includesFormulas?: boolean
}

export async function LessonDownload({ downloadHref, lessonHref, includesFormulas = false }: Props) {
  const user = await getLabUser(await headers())

  return <section className={`lesson-download${user ? '' : ' is-locked'}`} aria-labelledby="lesson-download-heading">
    <div>
      <span className="section-kicker">Unterlage mitnehmen</span>
      <h2 id="lesson-download-heading">{user ? 'Diese Lernseite als PDF' : 'PDF-Download nach Anmeldung'}</h2>
      <p>{user
        ? `Die PDF wird aus demselben Inhalt wie diese Lernseite erstellt und enthält Texte, Tabellen, ${includesFormulas ? 'Formeln, ' : ''}Abbildungen sowie Quellen.`
        : 'Zum Schutz der Unterrichtsunterlagen steht der PDF-Download ausschließlich angemeldeten Nutzern zur Verfügung.'}</p>
    </div>
    {user
      ? <a className="lesson-download-button" href={downloadHref} download>PDF herunterladen <span aria-hidden="true">↓</span></a>
      : <Link className="lesson-download-button lesson-download-login" href={`/login?next=${encodeURIComponent(lessonHref)}`}>Anmelden <span aria-hidden="true">→</span></Link>}
  </section>
}
