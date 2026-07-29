'use client'

import { FormEvent, useMemo, useState } from 'react'

type Line = { kind: 'command' | 'output' | 'error'; text: string }

const responses: Record<string, string> = {
  help: 'Verfügbar: pwd, ls, ls -la, whoami, cat aufgabe.txt, cat dokument.txt, stat dokument.txt, clear',
  pwd: '/home/azubi/lab',
  ls: 'aufgabe.txt  dokument.txt  projekte',
  'ls -la': 'drwxr-xr-x  azubi azubi  .\ndrwxr-xr-x  root  root   ..\n-rw-r--r--  azubi azubi  aufgabe.txt\n-rw-r-----  azubi azubi  dokument.txt\ndrwxr-xr-x  azubi azubi  projekte',
  whoami: 'azubi',
  'cat aufgabe.txt': 'Untersuche das aktuelle Verzeichnis. Finde Besitzer, Gruppe und Rechte von dokument.txt.',
  'cat dokument.txt': 'Interne Übungsdatei für das Linux-Lab.',
  'stat dokument.txt': 'Datei: dokument.txt\nGröße: 42 Byte\nZugriff: (0640/-rw-r-----)\nBesitzer: azubi\nGruppe: azubi',
}

export function LabTerminal() {
  const initial = useMemo<Line[]>(() => [
    { kind: 'output', text: 'Lernraum Lab-Simulation' },
    { kind: 'output', text: 'Dies ist noch kein echter Linux-Container. Gib „help“ ein.' },
  ], [])
  const [lines, setLines] = useState<Line[]>(initial)
  const [command, setCommand] = useState('')

  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = command.trim().replace(/\s+/g, ' ')
    if (!normalized) return
    if (normalized === 'clear') {
      setLines([])
      setCommand('')
      return
    }
    const output = responses[normalized]
    setLines((current) => [...current, { kind: 'command', text: `$ ${normalized}` }, output ? { kind: 'output', text: output } : { kind: 'error', text: `Befehl in der Simulation nicht verfügbar: ${normalized}` }])
    setCommand('')
  }

  return <div className="lab-terminal" aria-label="Simuliertes Linux-Terminal">
    <div className="lab-terminal-bar"><span></span><span></span><span></span><strong>azubi@lernraum: ~/lab</strong></div>
    <div className="lab-terminal-output" aria-live="polite">{lines.map((line, index) => <pre className={line.kind} key={`${index}-${line.text}`}>{line.text}</pre>)}</div>
    <form onSubmit={run}><label htmlFor="lab-command">$</label><input id="lab-command" value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" autoFocus spellCheck={false} /><button type="submit">Ausführen</button></form>
  </div>
}
