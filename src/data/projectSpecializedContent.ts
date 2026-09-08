import type { ReviewedLessonContent } from '@/data/hardwareContent'

type Profile = {
  title: string
  short: string
  projectName: string
  hours: number
  section: number
  profile: string
  competencies: string[]
  projects: string[][]
  evidence: string[][]
  quality: string[]
  presentation: string[][]
  questions: string[][]
}

const commonSource = { label: 'BIBB – Umsetzungshilfe für die vier Fachrichtungen der Fachinformatik', url: 'https://www.bibb.de/dienst/publikationen/de/16661' }

const profiles: Record<string, Profile> = {
  anwendungsentwicklung: {
    title: 'Anwendungsentwicklung', short: 'FIAE', projectName: 'Softwareprojekt', hours: 80, section: 12,
    profile: 'Im Mittelpunkt steht eine Softwareanwendung, die aus einem realen Kundenbedarf abgeleitet, fachlich entworfen, wirtschaftlich geplant, implementiert, getestet und für die Einführung vorbereitet wird. Bewertbar sind nicht möglichst viele Codezeilen, sondern nachvollziehbare Anforderungen, Architektur- und Implementierungsentscheidungen sowie nachgewiesene Softwarequalität.',
    competencies: [
      'kundenspezifische Anforderungen in überprüfbare Akzeptanzkriterien und Programmspezifikationen übersetzen',
      'Architektur, Datenmodell, Schnittstellen, Bibliotheken und Entwicklungswerkzeuge begründet auswählen',
      'eine Softwareanwendung erstellen oder einen fachlich wesentlichen Bestandteil anpassen',
      'Qualität durch automatisierte und manuelle Tests, Reviews, Fehlerbehandlung und sichere Verarbeitung nachweisen',
      'Deployment, Migration, Benutzerinformation und Übergabe der Anwendung vorbereiten',
    ],
    projects: [
      ['Workflow-Anwendung', 'Digitalisierung eines Freigabeprozesses mit Rollen, Statusmodell, Benachrichtigungen, Audit-Trail und Tests'],
      ['Schnittstellenintegration', 'Entwicklung eines Dienstes zur validierten Übernahme von Auftragsdaten zwischen zwei betrieblichen Systemen'],
      ['Bestandssoftware erweitern', 'Umsetzung eines abgegrenzten Fachmoduls mit Anforderungsanalyse, Refactoring, Tests und Releaseplanung'],
      ['Webanwendung', 'Entwicklung eines Self-Service-Portals mit Authentisierung, Rechtekonzept, Datenmodell und barrierearmen Oberflächen'],
      ['Automatisierung', 'Anwendung zur regelbasierten Verarbeitung wiederkehrender Vorgänge mit Protokollierung und Fehlerworkflow'],
    ],
    evidence: [
      ['Anforderungen', 'User Story oder Anwendungsfall, Akzeptanzkriterien, fachliche Regeln und klare Abgrenzung'],
      ['Entwurf', 'Architektur-, Komponenten- und Datenmodell sowie begründete Technologieentscheidung'],
      ['Realisierung', 'Aussagekräftige Codeausschnitte, Versionsstände, Fehlerbehandlung und eigene Implementierungsanteile'],
      ['Qualität', 'Teststrategie, Testfälle, Review- oder Analyseergebnisse und behobene Fehler'],
      ['Einführung', 'Deployment, Datenmigration, Rollback, Benutzerinformation und Abnahme'],
    ],
    quality: ['funktionale Akzeptanztests aus den Anforderungen', 'Unit- und Integrationstests an fachlich kritischen Stellen', 'Validierung, Berechtigungs- und Negativtests', 'Performanceprüfung bei relevanten Lastannahmen', 'Deployment- und Rollback-Test in geeigneter Umgebung'],
    presentation: [
      ['Problem', 'Welcher Geschäftsprozess oder welche Nutzeraufgabe war unzureichend unterstützt?'],
      ['Entscheidung', 'Warum wurden Architektur, Datenmodell, Framework oder Schnittstellenansatz gewählt?'],
      ['Realisierung', 'Welcher technisch anspruchsvolle eigene Anteil zeigt die Entwicklungskompetenz?'],
      ['Qualität', 'Welche Tests beweisen fachliche Korrektheit, Robustheit und sichere Nutzung?'],
      ['Nutzen', 'Welche messbare Verbesserung und welche Einführungsperspektive ergeben sich?'],
    ],
    questions: [
      ['Architektur', 'Warum diese Schichten oder Komponenten? Welche Kopplung, Skalierung und Wartbarkeit ergeben sich?'],
      ['Datenmodell', 'Wie werden Konsistenz, Transaktionen, Indizes, Migration und personenbezogene Daten behandelt?'],
      ['Schnittstelle', 'Wie funktionieren Authentisierung, Versionierung, Validierung, Fehlerfälle und Wiederholungen?'],
      ['Tests', 'Warum wurden diese Testebenen gewählt und welche Risiken bleiben ungetestet?'],
      ['Deployment', 'Wie werden Konfiguration, Geheimnisse, Rollback, Monitoring und Updates beherrscht?'],
    ],
  },
  'daten-und-prozessanalyse': {
    title: 'Daten- und Prozessanalyse', short: 'FIDPA', projectName: 'Projekt der Datenanalyse', hours: 40, section: 28,
    profile: 'Im Mittelpunkt steht eine betriebliche Fragestellung, die durch die Analyse von Prozessen und geeigneten Daten beantwortet wird. Daten werden rechtmäßig identifiziert, klassifiziert, modelliert, auf Qualität geprüft und mit passenden statistischen oder mathematischen Verfahren ausgewertet. Das Ergebnis muss zu nachvollziehbaren Optimierungsmöglichkeiten führen.',
    competencies: [
      'Kundenfrage, Prozessziel und messbare Erfolgskriterien präzisieren',
      'heterogene Datenquellen identifizieren sowie Nutzungsberechtigung und Schutzbedarf prüfen',
      'Datenmodell, Aufbereitung, Qualitätsregeln und Analyseverfahren begründet festlegen',
      'Ergebnisse korrekt interpretieren, Grenzen und Verzerrungen benennen und adressatengerecht visualisieren',
      'konkrete Optimierungsmaßnahmen für Arbeitsprozess oder Geschäftsmodell ableiten',
    ],
    projects: [
      ['Störungsanalyse', 'Service- und Monitoringdaten verbinden, Einflussfaktoren auf Lösungszeiten untersuchen und Prozessmaßnahmen ableiten'],
      ['Kapazitätsprognose', 'Historische Verbrauchsdaten aufbereiten, Prognosevarianten vergleichen und Beschaffungs- oder Betriebsplanung verbessern'],
      ['Prozessanalyse', 'Durchlaufzeiten eines Freigabeprozesses analysieren, Engpässe erkennen und eine messbare Soll-Variante entwickeln'],
      ['Datenqualität', 'Qualitätsregeln für Kunden- oder Artikeldaten entwickeln, Fehlerursachen quantifizieren und Bereinigungsprozess pilotieren'],
      ['Anomalieerkennung', 'Betriebsdaten klassifizieren und ein nachvollziehbares Verfahren zur Erkennung auffälliger Vorgänge evaluieren'],
    ],
    evidence: [
      ['Fragestellung', 'Prozessmodell, Zielgröße, Hypothesen, Stakeholder und klare Abgrenzung'],
      ['Datenbasis', 'Quellenkatalog, Berechtigungen, Klassifikation, Datenmodell und Qualitätsprofil'],
      ['Aufbereitung', 'Reproduzierbare Transformationsschritte, Umgang mit fehlenden Werten und Plausibilitätsregeln'],
      ['Analyse', 'Begründete Methodenwahl, Vergleich, Kennzahlen, Validierung und Grenzen der Aussage'],
      ['Optimierung', 'Visualisierte Ergebnisse, Maßnahme, Nutzen, Kontrollkennzahl und Übergabe'],
    ],
    quality: ['Vollständigkeit, Eindeutigkeit, Konsistenz, Aktualität und Plausibilität messen', 'Trainings-, Test- oder Vergleichsdaten sauber trennen, sofern ein Modell eingesetzt wird', 'Verzerrungen, Ausreißer und Scheinkorrelationen fachlich prüfen', 'Ergebnisse gegen Ausgangsfrage und Prozesswissen validieren', 'Datenschutz, Zweckbindung, Löschung und Zugriffsrechte nachweisen'],
    presentation: [
      ['Prozessproblem', 'Welche Entscheidung oder welcher Ablauf sollte mithilfe von Daten verbessert werden?'],
      ['Datenbasis', 'Welche Quellen waren geeignet, zulässig und qualitativ belastbar?'],
      ['Methode', 'Warum passt das Analyseverfahren zur Frage und welche Alternative wurde verworfen?'],
      ['Erkenntnis', 'Welche Visualisierung zeigt Ergebnis, Unsicherheit und Grenze ohne Irreführung?'],
      ['Maßnahme', 'Welche Prozessoptimierung wird empfohlen und wie lässt sich ihre Wirkung kontrollieren?'],
    ],
    questions: [
      ['Datenqualität', 'Wie wurden fehlende, widersprüchliche, veraltete oder doppelte Werte erkannt und behandelt?'],
      ['Methodenwahl', 'Welche Voraussetzungen hat das Verfahren und warum ist eine Alternative weniger geeignet?'],
      ['Statistik', 'Was bedeuten Kennzahl, Streuung, Korrelation oder Prognosegüte im konkreten Projekt?'],
      ['Datenschutz', 'Auf welcher Grundlage wurden Daten verknüpft, minimiert, geschützt und gegebenenfalls anonymisiert?'],
      ['Prozessnutzen', 'Wie wird geprüft, ob die empfohlene Maßnahme den Prozess tatsächlich verbessert?'],
    ],
  },
  'digitale-vernetzung': {
    title: 'Digitale Vernetzung', short: 'FIDV', projectName: 'Projekt der digitalen Vernetzung', hours: 40, section: 36,
    profile: 'Im Mittelpunkt steht die sichere Verbindung heterogener IT-, Produktions- oder Prozesssysteme über mehrere Prozessebenen. Hardware- und Softwareschnittstellen, Übertragungssysteme und Datenflüsse werden analysiert, in eine bestehende Infrastruktur integriert, geprüft und für einen zuverlässigen Betrieb vorbereitet.',
    competencies: [
      'Systemarchitektur, Prozessabläufe und Datenflüsse über Feld-, Steuerungs-, Leit- und Unternehmensebene erfassen',
      'Protokolle, Gateways, Schnittstellen und Übertragungswege nach technischen und sicherheitsbezogenen Kriterien auswählen',
      'heterogene Komponenten konfigurieren, koppeln und kontrolliert in Betrieb nehmen',
      'Informationssicherheit, Segmentierung, Verfügbarkeit und sichere Fernwartung berücksichtigen',
      'Systemzustände überwachen und Wartungs- oder Prozessabläufe aus Betriebsdaten verbessern',
    ],
    projects: [
      ['Maschinendaten anbinden', 'Produktionsdaten über ein Gateway sicher an Monitoring oder MES übertragen und Datenfluss sowie Ausfallverhalten testen'],
      ['Netzsegmentierung OT/IT', 'Produktionszellen strukturieren, erlaubte Kommunikationspfade entwickeln und kontrolliert migrieren'],
      ['Zustandsüberwachung', 'Sensor- und Systemdaten erfassen, Grenzwerte entwickeln, Alarmkette einführen und Betrieb übergeben'],
      ['Protokollkopplung', 'Heterogene Feld- und Anwendungssysteme über eine begründet ausgewählte Schnittstelle integrieren'],
      ['Sichere Fernwartung', 'Rollen, Authentisierung, Zugriffspfad, Protokollierung und Freigabeprozess für externe Wartung umsetzen'],
    ],
    evidence: [
      ['Architekturanalyse', 'Ebenenmodell, Komponenten, Datenflüsse, Abhängigkeiten und Schutzbedarf'],
      ['Schnittstellenwahl', 'Protokolle, Datenmodell, Zyklus- oder Latenzbedarf, Kompatibilität und Alternativen'],
      ['Integration', 'Konfigurations- und Inbetriebnahmeplan, Segmentierung, Freigaben und Rückfallweg'],
      ['Qualität', 'Ende-zu-Ende-, Last-, Ausfall-, Wiederanlauf-, Sicherheits- und Negativtests'],
      ['Betrieb', 'Monitoring, Alarmierung, Diagnose, Wartungsablauf, Zuständigkeiten und Übergabe'],
    ],
    quality: ['Ende-zu-Ende-Datenfluss einschließlich Zeitstempel und Semantik prüfen', 'Latenz, Zykluszeit, Paketverlust oder Durchsatz unter definierten Bedingungen messen', 'Verbindungsabbruch, Pufferung und kontrollierten Wiederanlauf testen', 'unerlaubte Kommunikationspfade und Fernzugriffe als Negativtest prüfen', 'Monitoring, Alarmweg und sichere Betriebszustände nachweisen'],
    presentation: [
      ['Prozessbezug', 'Welcher physische oder digitale Prozess sollte über Ebenengrenzen hinweg verbessert werden?'],
      ['Architektur', 'Welche Komponenten, Netze, Protokolle und Datenflüsse mussten zusammenspielen?'],
      ['Entscheidung', 'Warum wurden Schnittstelle und Übertragungsweg unter Echtzeit-, Sicherheits- und Betriebsanforderungen gewählt?'],
      ['Inbetriebnahme', 'Wie wurden Stillstandsrisiko, Segmentierung, Rückfall und koordinierte Tests beherrscht?'],
      ['Ergebnis', 'Welche Ende-zu-Ende-Messung beweist Verfügbarkeit, Datenqualität und Prozessnutzen?'],
    ],
    questions: [
      ['Protokoll und Semantik', 'Wie werden Daten adressiert, typisiert, zeitlich eingeordnet und zwischen Systemen übersetzt?'],
      ['Netzarchitektur', 'Welche Ebenen, Zonen und Kommunikationspfade bestehen und wo werden Übergänge kontrolliert?'],
      ['Echtzeit und Leistung', 'Welche Latenz oder Zykluszeit wird benötigt, wie wurde gemessen und was geschieht bei Überlast?'],
      ['OT-Sicherheit', 'Wie werden Verfügbarkeit, minimale Rechte, Fernzugriff, Updates und Altkomponenten gemeinsam behandelt?'],
      ['Ausfallverhalten', 'Welcher sichere Zustand gilt, wie werden Daten gepuffert und wie läuft das System kontrolliert wieder an?'],
    ],
  },
}

function sources(profile: Profile) {
  return [
    { label: `Fachinformatikerausbildungsverordnung – § ${profile.section} ${profile.title}`, url: `https://www.gesetze-im-internet.de/fiausbv/__${profile.section}.html` },
    commonSource,
  ]
}

function buildContent(profile: Profile): Record<string, ReviewedLessonContent> {
  const sourceList = sources(profile)
  const reviewedOn = '8. September 2026'
  return {
    praktikum: { reviewedOn, intro: `Das Praktikum ist für angehende Fachinformatikerinnen und Fachinformatiker der Fachrichtung ${profile.title} der Ort, an dem aus Fachwissen berufliche Handlungskompetenz wird. Es eröffnet den Zugang zu realen Anforderungen, betrieblichen Daten und Systemen sowie zu einem geeigneten Abschlussprojekt.`, sections: [
      { heading: `Das Berufsprofil ${profile.title}`, paragraphs: [profile.profile], bullets: profile.competencies },
      { heading: 'Ein geeigneter Praktikumsbetrieb', paragraphs: ['Geeignet ist ein Betrieb, in dem nicht nur zugeschaut oder eine isolierte Übungsaufgabe bearbeitet wird. Es müssen reale Aufträge, fachliche Betreuung, erforderliche Zugänge und eine kontrollierte Möglichkeit zur selbstständigen Planung, Umsetzung, Prüfung und Dokumentation vorhanden sein.'], table: { headers: ['Prüfpunkt', 'Woran erkennbar'], rows: [['Fachlicher Einsatz', `Aufgaben und Systeme mit erkennbarem Bezug zur ${profile.title}`], ['Eigenständigkeit', 'Eigene Analyse, Planung, Entscheidung und Qualitätssicherung statt reiner Schrittfolge'], ['Betreuung', 'Feste Ansprechperson, regelmäßige Abstimmung und fachliches Feedback'], ['Projektchance', `Ein realer, abgrenzbarer ${profile.projectName} mit betrieblichem Nutzen`], ['Rahmen', 'Zulässige Daten und Zugänge, Datenschutz, Sicherheit, Arbeitsmittel und Dokumentationsmöglichkeit']] } },
      { heading: 'Mögliche Projektfelder früh erkennen', paragraphs: ['Die Beispiele sind keine fertigen Anträge. Erst ein konkreter betrieblicher Bedarf, ein angemessener eigener Entscheidungsanteil und überprüfbare Ziele machen daraus ein Prüfungsprojekt.'], table: { headers: ['Projektfeld', 'Mögliche betriebliche Aufgabenstellung'], rows: profile.projects } },
      { heading: 'Vom Praktikum zur Projektidee', timeline: [{ label: 'Beobachten', text: 'Wiederkehrende Probleme, Medienbrüche, Risiken und geplante Änderungen erkennen.' }, { label: 'Abgrenzen', text: 'Eigenen Anteil, Beteiligte, Ausgangszustand und erreichbares Ergebnis festlegen.' }, { label: 'Bewerten', text: `Komplexität, Daten- und Systemzugang sowie Machbarkeit innerhalb von höchstens ${profile.hours} Stunden prüfen.` }, { label: 'Abstimmen', text: 'Betrieblichen Nutzen, Betreuung, Geheimhaltung und regionale IHK-Vorgaben klären.' }], bullets: ['Projekttagebuch mit Aufgaben, Entscheidungen, Problemen und Ergebnissen führen', 'keine Zugangsdaten oder vertraulichen Inhalte in private Aufzeichnungen übernehmen', 'früh mehrere mögliche Projekte sammeln und anhand gleicher Kriterien vergleichen'] },
    ], notes: [`Der Zeitrahmen von höchstens ${profile.hours} Stunden für Projektarbeit und Dokumentation entspricht § ${profile.section} FIAusbV.`], sources: sourceList },
    projektantrag: { reviewedOn, intro: `Der Projektantrag macht einen realen betrieblichen ${profile.projectName} für den Prüfungsausschuss beurteilbar. Er zeigt Ausgangssituation, messbares Ziel, eigenen Anteil, fachliche Entscheidungen und eine realistische Zeitplanung innerhalb von höchstens ${profile.hours} Stunden einschließlich Dokumentation.`, sections: [
      { heading: `Prüfungsprofil und Zeitrahmen`, paragraphs: [profile.profile, `Die Projektbeschreibung wird vor der Durchführung genehmigt. Sie beschreibt Ausgangssituation und Projektziel und enthält eine Zeitplanung. Regionale Formulare, Fristen, Anlagen und Beurteilungshilfen der zuständigen IHK bleiben verbindlich.`], bullets: profile.competencies },
      { heading: 'Konkrete Projektbeispiele', paragraphs: ['Ein Produkt, Werkzeug oder Verfahren ist noch kein Projekt. Der Titel und die Kurzbeschreibung müssen den betrieblichen Veränderungsauftrag sowie die eigene fachliche Leistung erkennen lassen.'], table: { headers: ['Projektart', 'Bewertbarer Zuschnitt'], rows: profile.projects } },
      { heading: 'Der Antrag als nachvollziehbare Entscheidungskette', table: { headers: ['Antragsbereich', 'Leitfrage'], rows: [['Ausgangssituation', 'Welches konkrete Problem besteht für wen und in welchem betrieblichen Umfeld?'], ['Projektziel', 'Welcher überprüfbare Soll-Zustand soll erreicht werden?'], ['Eigener Anteil', 'Welche Analysen, Entscheidungen, Umsetzungen und Prüfungen werden selbst durchgeführt?'], ['Alternativen', 'Welche realistischen Wege werden nach technischen, wirtschaftlichen und qualitativen Kriterien verglichen?'], ['Abgrenzung', 'Was gehört ausdrücklich nicht zum Projekt und welche Schnittstellen bestehen?'], ['Qualität', 'Welche Test- und Abnahmekriterien belegen Zielerreichung?'], ['Nutzen', 'Welche messbare oder begründete Verbesserung entsteht?']] } },
      { heading: `Zeitplanung für ${profile.hours} Stunden`, paragraphs: [`Die ${profile.hours} Stunden sind kein Ziel für möglichst viel Umsetzung, sondern der äußere Rahmen für Analyse, Planung, wirtschaftliche Betrachtung, Durchführung, Tests, Übergabe und Dokumentation. Große Sammelblöcke werden in bewertbare Tätigkeiten zerlegt; die Summe muss vollständig und rechnerisch korrekt sein.`], bullets: ['Dokumentationszeit ausdrücklich einplanen', 'Puffer nicht als versteckte zusätzliche Projektzeit behandeln', 'fremde Tätigkeiten und Wartezeiten vom eigenen Anteil trennen', 'Test, Abnahme und Übergabe nicht hinter der Umsetzung verschwinden lassen'] },
      { heading: 'Prüfung vor der Einreichung', bullets: ['Projekt ist real, betrieblich veranlasst und noch nicht durchgeführt', `Fachrichtung ${profile.title} ist bereits an Aufgabe und Eigenanteil erkennbar`, 'Ziel ist messbar, Umfang realistisch und Abgrenzung eindeutig', 'Alternativen und Entscheidungskriterien sind vorgesehen', 'Datenschutz, Informationssicherheit und Geheimhaltung sind berücksichtigt', 'Zeitplanung ist vollständig und entspricht den Vorgaben der zuständigen IHK'] },
    ], notes: [`Für ${profile.short} gilt ein Höchstrahmen von ${profile.hours} Stunden einschließlich Dokumentation mit praxisbezogenen Unterlagen.`], sources: sourceList },
    projektdurchfuehrung: { reviewedOn, intro: `Während der Durchführung wird der genehmigte ${profile.projectName} kontrolliert umgesetzt. Bewertbar sind die eigene fachliche Vorgehensweise, der Umgang mit Abweichungen, belastbare Qualitätssicherung und eine geordnete Übergabe – nicht eine möglichst lange Tätigkeitsliste.`, sections: [
      { heading: `Die fachliche Leistung in der ${profile.title}`, paragraphs: [profile.profile], table: { headers: ['Projektphase', 'Fachrichtungsspezifischer Nachweis'], rows: profile.evidence } },
      { heading: 'Kontrollierter Projektablauf', timeline: [{ label: 'Start', text: 'Genehmigung, Auflagen, Ziel, Zuständigkeiten, Daten und Arbeitsgrundlage prüfen.' }, { label: 'Analyse', text: 'Ist-Zustand und Anforderungen mit belastbaren Fakten aufnehmen.' }, { label: 'Planung', text: 'Alternativen, Risiken, Ressourcen, Wirtschaftlichkeit und Testfälle vorbereiten.' }, { label: 'Umsetzung', text: 'Gewählte Lösung schrittweise realisieren und Entscheidungen protokollieren.' }, { label: 'Kontrolle', text: 'Ergebnis gegen vorher definierte Sollwerte und Akzeptanzkriterien prüfen.' }, { label: 'Übergabe', text: 'Dokumentation, offene Punkte, Betrieb und Abnahme verbindlich klären.' }] },
      { heading: 'Qualität fachrichtungsgerecht nachweisen', paragraphs: ['Testfälle werden vor der Umsetzung aus Anforderungen und Risiken abgeleitet. Sie enthalten Ausgangslage, Testdaten beziehungsweise Messbedingungen, erwartetes Ergebnis, tatsächliches Ergebnis und Bewertung.'], bullets: profile.quality },
      { heading: 'Abweichungen professionell behandeln', paragraphs: ['Abweichungen sind kein automatischer Mangel. Fachliche Kompetenz zeigt sich darin, Ursache und Auswirkung zu analysieren, Alternativen abzuwägen, erforderliche Freigaben einzuholen und nach der Korrektur erneut zu prüfen. Wesentliche Änderungen an Gegenstand oder Durchführbarkeit werden nicht eigenmächtig vorgenommen.'], table: { headers: ['Schritt', 'Dokumentation'], rows: [['Erkennen', 'Plan und tatsächlichen Zustand gegenüberstellen'], ['Bewerten', 'Auswirkungen auf Ziel, Zeit, Kosten, Qualität und Sicherheit bestimmen'], ['Entscheiden', 'Handlungsoptionen mit Begründung und Freigabe festhalten'], ['Nachweisen', 'Änderung umsetzen, erneut testen und Projektunterlagen nachführen']] } },
      { heading: 'Projekttagebuch und Abschluss', bullets: ['täglich Tätigkeit, Ergebnis, Zeit und Abweichung knapp festhalten', 'Entscheidungen mit Kriterien und verworfener Alternative dokumentieren', 'Nachweise eindeutig benennen und später im Bericht referenzieren', 'offene Punkte, Restrisiken, Zuständigkeiten und Abnahme festhalten', 'vertrauliche Daten, Schlüssel und Zugangsdaten konsequent schützen'] },
    ], notes: [`Durchführung und Dokumentation bleiben zusammen innerhalb des genehmigten Rahmens von höchstens ${profile.hours} Stunden.`], sources: sourceList },
    abschlussdokumentation: { reviewedOn, intro: `Die Abschlussdokumentation zeigt dem Prüfungsausschuss, wie der ${profile.projectName} geplant, fachlich entschieden, umgesetzt, geprüft und bewertet wurde. Sie ist kein Benutzerhandbuch und keine Sammlung von Bildschirmfotos, sondern der nachvollziehbare Nachweis der eigenen beruflichen Handlungskompetenz.`, sections: [
      { heading: `Fachkompetenz der ${profile.title} sichtbar machen`, paragraphs: [profile.profile], table: { headers: ['Leistungsbereich', 'Geeigneter Nachweis'], rows: profile.evidence } },
      { heading: 'Der rote Faden', timeline: [{ label: 'Ausgangssituation', text: 'Auftrag, Ist-Zustand, Beteiligte, Ziel, Nutzen und Abgrenzung.' }, { label: 'Analyse und Planung', text: 'Anforderungen, Alternativen, Entscheidung, Wirtschaftlichkeit, Risiken und Qualität.' }, { label: 'Durchführung', text: 'Eigene Arbeitsschritte, fachliche Begründungen, Probleme und Änderungen.' }, { label: 'Ergebnis', text: 'Tests, Soll-Ist-Vergleich, Zielerreichung, Abnahme und verbleibende Grenzen.' }, { label: 'Reflexion', text: 'Zeit, Kosten, Qualität, Erkenntnisse und begründeter Ausblick.' }] },
      { heading: 'Begründen statt aufzählen', paragraphs: ['Eine starke Dokumentation verbindet Tätigkeit und Entscheidung: Welche Anforderung bestand, welche Optionen waren realistisch, nach welchen Kriterien wurde gewählt und wodurch wurde das Ergebnis bestätigt? Produkt- oder Werkzeugnamen ersetzen diese Begründung nicht.'], table: { headers: ['Zu schwach', 'Bewertbar'], rows: [['„Werkzeug X wurde eingesetzt.“', 'Anforderung, Alternativen, Auswahlkriterien und Auswirkung der Entscheidung erläutern.'], ['„Anschließend wurde getestet.“', 'Testfall, Sollwert, Methode, Istwert und Bewertung nennen.'], ['„Das Ergebnis ist besser.“', 'Vorher-Nachher-Wert, betriebliche Wirkung und Grenze der Aussage zeigen.']] } },
      { heading: 'Projekt- und Kundendokumentation trennen', paragraphs: ['Der Projektbericht richtet sich an den Prüfungsausschuss und erklärt Vorgehen und Entscheidungen. Kundendokumentation unterstützt die spätere Nutzung, Administration oder Weiterentwicklung. Beide werden zielgruppengerecht erstellt und enthalten keine unnötigen Geheimnisse oder personenbezogenen Daten.'], bullets: ['Abbildungen und Tabellen im Text erklären und sauber beschriften', 'umfangreiche Rohdaten, Quelltexte oder Protokolle nur gezielt als Anlage verwenden', 'Quellen, übernommene Inhalte und eingesetzte Hilfsmittel korrekt angeben', 'regionale Form-, Umfangs- und Uploadvorgaben abschließend kontrollieren'] },
      { heading: 'Fachrichtungsspezifische Qualitätsbelege', bullets: profile.quality },
    ], notes: ['Regionale Gliederungs-, Umfangs- und Formatvorgaben können voneinander abweichen und sind zusätzlich zu prüfen.'], sources: sourceList },
    abschlusspraesentation: { reviewedOn, intro: `Die Präsentation verdichtet den ${profile.projectName} auf die fachlich wichtigsten Entscheidungen und Ergebnisse. Sie zeigt in höchstens 15 Minuten adressatengerecht, welches Problem gelöst, wie vorgegangen und wodurch die Zielerreichung nachgewiesen wurde.`, sections: [
      { heading: `Der fachrichtungsspezifische rote Faden`, paragraphs: ['Die Präsentation wiederholt nicht die Dokumentation Kapitel für Kapitel. Sie wählt die Inhalte, an denen eigene Kompetenz, schwierige Entscheidungen und betrieblicher Nutzen besonders deutlich werden.'], table: { headers: ['Präsentationsmoment', `Schwerpunkt ${profile.short}`], rows: profile.presentation } },
      { heading: '15 Minuten bewusst strukturieren', paragraphs: ['Präsentation und Fachgespräch dauern zusammen höchstens 30 Minuten; die Präsentation soll höchstens 15 Minuten dauern. Die verbindlichen Vorgaben der zuständigen IHK gehen vor. Mehrfaches lautes Proben ist notwendig, weil Folienwechsel, Denkpausen und Erklärungen zur tatsächlichen Zeit gehören.'], timeline: [{ label: 'Einstieg', text: 'Projektumfeld, Problem, Auftrag und Ziel knapp verständlich machen.' }, { label: 'Schwerpunkt', text: 'Zentrale Analyse, Entscheidung und eigene Umsetzung fachlich erklären.' }, { label: 'Nachweis', text: 'Test, Ergebnis und Soll-Ist-Vergleich mit wenigen aussagekräftigen Werten zeigen.' }, { label: 'Schluss', text: 'Zielerreichung, Nutzen, Grenze und klare Abschlussaussage formulieren.' }] },
      { heading: 'Visualisierung passend zum Projekt', bullets: ['pro Folie eine erkennbare Aussage', 'Diagramme, Modelle oder Abläufe statt unlesbarer Rohdaten', 'große Schrift, hoher Kontrast und konsistente Hervorhebungen', 'komplexe Zusammenhänge schrittweise, aber ohne dekorative Effekte erklären', 'Kunden-, Personen- und Betriebsdaten anonymisieren', 'Präsentation zusätzlich offline und als PDF bereithalten'] },
      { heading: 'Fachlich und sicher auftreten', bullets: ['nicht vorlesen, sondern Entscheidungen und Zusammenhänge erklären', 'eigene Leistung klar von Team- und Fremdleistungen unterscheiden', 'Messwerte immer mit Einheit und Rahmenbedingung zeigen', 'zeitlich kürzbare Stellen vorab festlegen', 'Technik, Adapter, Schriften und Ersatzformat realistisch testen', 'mit Ergebnis und Nutzen schließen statt mit einer reinen Dankesfolie'] },
    ], notes: ['Die Zielgruppe und zugelassenen Präsentationsmittel richten sich nach Einladung und Vorgaben der zuständigen IHK.'], sources: sourceList },
    fachgespraech: { reviewedOn, intro: `Das Fachgespräch knüpft an den ${profile.projectName}, die Dokumentation und die präsentierten Ergebnisse an. Erwartet wird kein auswendig gelerntes Lexikon, sondern die Fähigkeit, das eigene Vorgehen fachlich zu begründen, Alternativen einzuordnen und Fragen auf den konkreten Projektzusammenhang zu beziehen.`, sections: [
      { heading: `Typische Frageketten der ${profile.title}`, paragraphs: ['Fragen entwickeln sich häufig von einer sichtbaren Projektentscheidung zu Funktionsweise, Qualität, Sicherheit, Wirtschaftlichkeit und möglichen Alternativen.'], table: { headers: ['Ausgangspunkt', 'Mögliche Vertiefung'], rows: profile.questions } },
      { heading: 'Antworten nachvollziehbar strukturieren', timeline: [{ label: 'Aussage', text: 'Die konkrete Frage zuerst in einem klaren Satz beantworten.' }, { label: 'Begründung', text: 'Das entscheidende fachliche Kriterium erläutern.' }, { label: 'Projektbezug', text: 'Die Auswirkung im eigenen Projekt konkret machen.' }, { label: 'Abwägung', text: 'Alternative, Grenze oder verbleibendes Risiko einordnen.' }, { label: 'Nachweis', text: 'Auf Test, Messwert, Review, Protokoll oder Abnahme verweisen.' }] },
      { heading: 'Eigenes Projekt in fachlicher Tiefe beherrschen', bullets: [...profile.competencies, ...profile.quality.slice(0, 3)] },
      { heading: 'Mit schwierigen Fragen umgehen', bullets: ['unklare Fragen durch eine kurze Rückfrage präzisieren', 'gesichertes Wissen von einer Vermutung unterscheiden', 'einen erkannten Fehler ruhig und fachlich korrigieren', 'bei unbekannten Details einen sinnvollen Analyse- oder Prüfweg erläutern', 'Betriebsgeheimnisse benennen und den Zusammenhang auf zulässiger Abstraktionsebene erklären', 'Antworten knapp beginnen und nur bei Bedarf vertiefen'] },
      { heading: 'Realistisch vorbereiten', bullets: ['Antrag, Bericht und Folien auf mögliche Rückfragen markieren', 'jede wichtige Entscheidung mit Alternative, Kriterien und Auswirkung erklären können', 'mindestens ein Problem vollständig von Beobachtung bis Nachtest beherrschen', 'mehrere kurze Probe-Fachgespräche mit fachkundigen Personen durchführen', 'Wirtschaftlichkeit, Datenschutz, Informationssicherheit und betrieblichen Betrieb einordnen', 'aktuelle Bewertungsmatrix und regionale Hinweise der zuständigen IHK prüfen'] },
    ], notes: ['Präsentation und Fachgespräch dauern zusammen höchstens 30 Minuten; die Präsentation soll höchstens 15 Minuten dauern.'], sources: sourceList },
  }
}

export const projectSpecializedContent: Record<string, Record<string, ReviewedLessonContent>> = Object.fromEntries(
  Object.entries(profiles).map(([slug, profile]) => [slug, buildContent(profile)]),
)
