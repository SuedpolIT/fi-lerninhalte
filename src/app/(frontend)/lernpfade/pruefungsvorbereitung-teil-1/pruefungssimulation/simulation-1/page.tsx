import { AssessmentPage } from '@/components/AssessmentPage'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Prüfungssimulation 01 | Abschlussprüfung Teil 1' }

export default function PartOneSimulationOnePage() {
  return <AssessmentPage path="pruefungsvorbereitung-teil-1-simulation-1" returnPath="/lernpfade/pruefungsvorbereitung-teil-1/pruefungssimulation/simulation-1" />
}
