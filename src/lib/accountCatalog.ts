import { assessments, assessmentTotalPoints, type AssessmentPath } from '@/data/assessmentData'
import { partOneChapters, systemIntegrationPartTwoChapters } from '@/data/examPreparationPaths'
import { hardwareLessons } from '@/data/hardwareStructure'
import { networkLessons } from '@/data/networkStructure'
import { databaseLessons } from '@/data/databaseStructure'

export type AccountLesson = { slug: string; title: string }
export type AccountPath = {
  slug: string
  title: string
  kind: string
  baseHref: string
  lessons: AccountLesson[]
}

const projectLessons: AccountLesson[] = [
  { slug: 'praktikum', title: 'Das Praktikum' },
  { slug: 'projektantrag', title: 'Der Projektantrag' },
  { slug: 'projektdurchfuehrung', title: 'Die Durchführung des Projekts' },
  { slug: 'abschlussdokumentation', title: 'Die Abschlussdokumentation' },
  { slug: 'abschlusspraesentation', title: 'Die Abschlusspräsentation' },
  { slug: 'fachgespraech', title: 'Das Fachgespräch' },
]

export const accountPaths: AccountPath[] = [
  { slug: 'hardwaregrundlagen', title: 'Hardwaregrundlagen', kind: 'Grundlagenfach', baseHref: '/lernpfade/hardwaregrundlagen', lessons: hardwareLessons.map(({ slug, title }) => ({ slug, title })) },
  { slug: 'netzwerkgrundlagen', title: 'Netzwerkgrundlagen', kind: 'Grundlagenfach', baseHref: '/lernpfade/netzwerkgrundlagen', lessons: networkLessons.map(({ slug, title }) => ({ slug, title })) },
  { slug: 'datenbanken', title: 'Datenbanken', kind: 'Grundlagenfach', baseHref: '/lernpfade/datenbanken', lessons: databaseLessons.map(({ slug, title }) => ({ slug, title })) },
  { slug: 'pruefungsvorbereitung-teil-1', title: 'Prüfungsvorbereitung Teil 1', kind: 'Prüfungsvorbereitung', baseHref: '/lernpfade/pruefungsvorbereitung-teil-1', lessons: partOneChapters.filter((chapter) => chapter.slug !== 'pruefungssimulation').map(({ slug, title }) => ({ slug, title })) },
  { slug: 'pruefungsvorbereitung-teil-2-systemintegration', title: 'Prüfungsvorbereitung Teil 2 - Systemintegration', kind: 'Prüfungsvorbereitung', baseHref: '/lernpfade/pruefungsvorbereitung-teil-2/systemintegration', lessons: systemIntegrationPartTwoChapters.map(({ slug, title }) => ({ slug, title })) },
  { slug: 'abschlussprojekt-systemintegration', title: 'Abschlussprojekt - Systemintegration', kind: 'Abschlussprojekt', baseHref: '/lernpfade/abschlussprojekt/systemintegration', lessons: projectLessons },
  { slug: 'abschlussprojekt-anwendungsentwicklung', title: 'Abschlussprojekt - Anwendungsentwicklung', kind: 'Abschlussprojekt', baseHref: '/lernpfade/abschlussprojekt/anwendungsentwicklung', lessons: projectLessons },
  { slug: 'abschlussprojekt-daten-und-prozessanalyse', title: 'Abschlussprojekt - Daten- und Prozessanalyse', kind: 'Abschlussprojekt', baseHref: '/lernpfade/abschlussprojekt/daten-und-prozessanalyse', lessons: projectLessons },
  { slug: 'abschlussprojekt-digitale-vernetzung', title: 'Abschlussprojekt - Digitale Vernetzung', kind: 'Abschlussprojekt', baseHref: '/lernpfade/abschlussprojekt/digitale-vernetzung', lessons: projectLessons },
]

export const accountAssessments = (Object.keys(assessments) as AssessmentPath[]).map((key) => ({
  key,
  title: assessments[key].title,
  total: assessmentTotalPoints(assessments[key]),
  passingPercent: assessments[key].passingPercent,
  href: key === 'hardwaregrundlagen'
    ? '/lernpfade/hardwaregrundlagen/lernerfolgskontrolle'
    : key === 'netzwerkgrundlagen'
      ? '/lernpfade/netzwerkgrundlagen/lernerfolgskontrolle'
      : '/lernpfade/pruefungsvorbereitung-teil-1/pruefungssimulation/simulation-1',
}))

export function accountPath(slug: string) { return accountPaths.find((path) => path.slug === slug) }
export function accountAssessment(key: string) { return accountAssessments.find((assessment) => assessment.key === key) }
