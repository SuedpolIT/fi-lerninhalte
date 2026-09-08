export type DatabaseLesson = { slug: string; title: string; sourcePath: string; sourceType: 'PDF'; group: string | null }
export type DatabaseChapter = { slug: string; title: string; order: number; lessons: DatabaseLesson[] }

const lesson = (order: number, slug: string, title: string): DatabaseLesson => ({
  slug,
  title: `${order}.1 ${title}`,
  sourcePath: `DBSQL 16.pdf – Punkt ${order}`,
  sourceType: 'PDF',
  group: null,
})

export const databaseChapters: DatabaseChapter[] = [
  { slug: '1-grundlagen', title: 'Datenbanken und SQL – Grundlagen', order: 1, lessons: [lesson(1, 'datenbanken-und-sql-grundlagen', 'Datenbanken und SQL – Grundlagen')] },
  { slug: '2-verwaltung', title: 'Datenbanken und Benutzer verwalten', order: 2, lessons: [lesson(2, 'datenbanken-und-benutzer-verwalten', 'Datenbanken und Benutzer verwalten')] },
  { slug: '3-tabellen-views', title: 'Tabellen und Views verwalten', order: 3, lessons: [lesson(3, 'tabellen-und-views-verwalten', 'Tabellen und Views verwalten')] },
  { slug: '4-datenabfragen', title: 'Daten abfragen und verändern', order: 4, lessons: [lesson(4, 'daten-abfragen-und-veraendern', 'Daten abfragen und verändern')] },
  { slug: '5-joins', title: 'JOINs und Unterabfragen', order: 5, lessons: [lesson(5, 'joins-und-unterabfragen', 'JOINs und Unterabfragen')] },
  { slug: '6-modellierung', title: 'Grundlagen der Datenbankmodellierung', order: 6, lessons: [lesson(6, 'grundlagen-der-datenbankmodellierung', 'Grundlagen der Datenbankmodellierung')] },
  { slug: '7-normalisierung', title: 'Normalisierung', order: 7, lessons: [lesson(7, 'normalisierung', 'Normalisierung')] },
  { slug: '8-datenanalyse', title: 'Datenanalyse für die Modellierung', order: 8, lessons: [lesson(8, 'datenanalyse-fuer-die-modellierung', 'Datenanalyse für die Modellierung')] },
  { slug: '9-er-modell', title: 'Vom ER-Modell zu Tabellen', order: 9, lessons: [lesson(9, 'er-modell-in-tabellen-ueberfuehren', 'Vom ER-Modell zu Tabellen')] },
  { slug: '10-datenbankobjekte', title: 'Indizes, Transaktionen, Trigger und Routinen', order: 10, lessons: [lesson(10, 'indizes-transaktionen-trigger-routinen', 'Indizes, Transaktionen, Trigger und Routinen')] },
  { slug: '11-integritaet', title: 'Referenzielle Integrität und Konsistenz', order: 11, lessons: [lesson(11, 'referenzielle-integritaet-und-konsistenz', 'Referenzielle Integrität und Konsistenz')] },
  { slug: '12-architektur-cap', title: 'CAP-Theorem und Drei-Schema-Architektur', order: 12, lessons: [lesson(12, 'cap-theorem-und-drei-schema-architektur', 'CAP-Theorem und Drei-Schema-Architektur')] },
  { slug: '13-sql-nosql', title: 'Relationale Datenbanken und NoSQL', order: 13, lessons: [lesson(13, 'relationale-datenbanken-und-nosql', 'Relationale Datenbanken und NoSQL')] },
]

export const databaseLessons = databaseChapters.flatMap((chapter) => chapter.lessons.map((item) => ({ ...item, chapter })))
