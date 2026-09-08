import config from '@payload-config'
import { getPayload } from 'payload'
import { getHeiseNews } from '@/lib/heiseNews'
import { Brand } from '@/components/Brand'
import { SiteHeader } from '@/components/SiteHeader'

type Material = { id: number | string; title?: string | null; filename?: string | null; url?: string | null }
type Module = { id?: string | null; title: string; description?: string | null; materials?: (number | string | Material)[] | null }
type LearningPath = { id: number | string; title: string; category: 'foundations' | 'exam'; description?: string | null; modules?: Module[] | null }

const fallbackPaths: LearningPath[] = [
  { id: 'foundations', title: 'Grundlagenfächer', category: 'foundations', modules: [
    { title: 'Netzwerkgrundlagen' },
    { title: 'Hardwaregrundlagen' },
    { title: 'Datenbanken' },
  ]},
  { id: 'exam', title: 'Prüfungsvorbereitung', category: 'exam', modules: [
    { title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 1' },
    { title: 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 2' },
    { title: 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt, die Präsentation und das Fachgespräch' },
  ]},
]

const projectPathTitle = 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt, die Präsentation und das Fachgespräch'
const previousProjectPathTitles = new Set(['Prüfungsvorbereitung Abschlussprojekt', 'Prüfungsvorbereitung Teil 2 - Das Abschlussprojekt'])
const partOneTitle = 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 1'
const partTwoTitle = 'Prüfungsvorbereitung für die schriftliche Abschlussprüfung Teil 2'

const resolvedMaterials = (module: Module): Material[] =>
  (module.materials || []).filter((material): material is Material => typeof material === 'object' && material !== null)

const formatDate = (value: string) => {
  if (!value) return ''
  return new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(value))
}

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const [result, news] = await Promise.all([
    payload.find({ collection: 'learning-paths', sort: 'order', limit: 10, depth: 2 }),
    getHeiseNews(6),
  ])
  const paths = ((result.docs.length ? result.docs : fallbackPaths) as LearningPath[]).map((path) => {
    if (path.category === 'foundations') {
      const modules = path.modules || []
      return { ...path, modules: modules.some((module) => module.title === 'Datenbanken') ? modules : [...modules, { title: 'Datenbanken' }] }
    }
    if (path.category !== 'exam' || !path.modules) return path
    const modules = path.modules.map((module) => previousProjectPathTitles.has(module.title) ? { ...module, title: projectPathTitle } : module.title === 'Prüfungsvorbereitung Teil 1' ? { ...module, title: partOneTitle } : module.title === 'Prüfungsvorbereitung Teil 2 - FISI' ? { ...module, title: partTwoTitle } : module)
    const projectModule = modules.find((module) => module.title === projectPathTitle)
    return { ...path, modules: projectModule ? [...modules.filter((module) => module !== projectModule), projectModule] : modules }
  })

  return <>
    <SiteHeader />

    <main>
      <section className="hero" id="start">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Lerninhalte für die Umschulung</span>
            <h1>Fachinformatik<br/><em>strukturiert lernen.</em></h1>
            <p>Grundlagenfächer und Prüfungsvorbereitung an einem Ort.</p>
            <div className="hero-actions"><a className="button button-primary" href="#lernpfade">Lernpfade ansehen</a><a className="button button-secondary" href="#news">Aktuelle IT-News</a></div>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <svg viewBox="0 0 560 430" role="img">
              <circle cx="280" cy="220" r="185" fill="#e6eef2"/>
              <path d="M133 315h294l34 52H99l34-52Z" fill="#3d4245"/>
              <rect x="167" y="105" width="226" height="218" rx="12" fill="#fff" stroke="#3d4245" strokeWidth="8"/>
              <rect x="193" y="133" width="174" height="132" rx="4" fill="#e6eef2"/>
              <path d="M218 234l35-35 27 25 49-53" fill="none" stroke="#0075aa" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="329" cy="171" r="8" fill="#0075aa"/>
              <path d="M225 291h110" stroke="#3d4245" strokeWidth="8" strokeLinecap="round"/>
              <rect x="79" y="190" width="94" height="116" rx="8" fill="#0075aa"/>
              <path d="M96 218h60M96 239h45M96 260h52" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
              <circle cx="434" cy="126" r="43" fill="#0075aa"/>
              <path d="m415 126 13 13 25-28" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </section>

      <section className="quick-links"><div className="container quick-grid">
        <a href="#grundlagen"><span className="quick-number">01</span><div><strong>Grundlagenfächer</strong><small>3 Lernbereiche</small></div><span>→</span></a>
        <a href="#pruefung"><span className="quick-number">02</span><div><strong>Prüfungsvorbereitung</strong><small>3 Lernbereiche</small></div><span>→</span></a>
        <a href="#news"><span className="quick-number">03</span><div><strong>IT-News</strong><small>Quelle: heise online</small></div><span>→</span></a>
      </div></section>

      <section className="section" id="lernpfade">
        <div className="container">
          <div className="section-heading centered"><span className="section-kicker">Lernpfade</span><h2>Unterrichtsmaterial nach Themen</h2></div>
          <div className="path-list">{paths.map((path, pathIndex) => <article className="path-block" id={path.category === 'exam' ? 'pruefung' : 'grundlagen'} key={path.id}>
            <div className="path-sidebar"><span>Lernpfad {String(pathIndex + 1).padStart(2, '0')}</span><h3>{path.title}</h3>{path.description && <p>{path.description}</p>}<small>{path.modules?.length || 0} Lernbereiche</small></div>
            <div className="course-grid">{path.modules?.map((module, moduleIndex) => {
              const materials = resolvedMaterials(module)
              const moduleTitle = module.title
              const learningPathHref = moduleTitle === 'Hardwaregrundlagen' ? '/lernpfade/hardwaregrundlagen' : moduleTitle === 'Netzwerkgrundlagen' ? '/lernpfade/netzwerkgrundlagen' : moduleTitle === 'Datenbanken' ? '/lernpfade/datenbanken' : moduleTitle === partOneTitle ? '/lernpfade/pruefungsvorbereitung-teil-1' : moduleTitle === partTwoTitle ? '/lernpfade/pruefungsvorbereitung-teil-2' : moduleTitle === projectPathTitle ? '/lernpfade/abschlussprojekt' : null
              return <section className="course-card" key={module.id || `${path.id}-${moduleIndex}`}>
                <div className="course-index">{String(moduleIndex + 1).padStart(2, '0')}</div>
                <div className="course-body"><span className="course-type">{path.title}</span><h4>{moduleTitle}</h4>{module.description && <p>{module.description}</p>}
                  {learningPathHref ? <div className="downloads"><a className="course-open" href={learningPathHref}>Lernpfad öffnen <span>→</span></a></div> : <div className="downloads">{materials.length ? materials.map((material) => material.url && <a href={material.url} download key={material.id}><span>PDF</span>{material.title || material.filename || 'Unterlage herunterladen'}</a>) : <span className="no-material">Noch keine Inhalte hinterlegt</span>}</div>}
                </div>
              </section>
            })}</div>
          </article>)}</div>
        </div>
      </section>

      <section className="section news-section" id="news"><div className="container">
        <div className="section-heading split"><div><span className="section-kicker">IT-News</span><h2>Aktuelles aus der IT</h2></div><p>Quelle: heise online</p></div>
        {news.length ? <div className="news-grid">{news.map((item) => <article className="news-card" key={item.url}><div className="news-meta"><span>heise online</span><time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time></div><h3>{item.title}</h3>{item.summary && <p>{item.summary}</p>}<a href={item.url} target="_blank" rel="noopener noreferrer">Artikel bei heise.de öffnen <span>↗</span></a></article>)}</div> : <div className="news-empty">Der Heise-Newsfeed ist derzeit nicht erreichbar.</div>}
      </div></section>
    </main>

    <footer><div className="container footer-inner"><Brand href="#start" light /><p>Grundlagenfächer · Prüfungsvorbereitung · IT-News</p><a href="/admin">Administration</a></div></footer>
  </>
}
