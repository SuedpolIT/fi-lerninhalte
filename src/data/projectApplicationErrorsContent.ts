import type { ReviewedLessonContent } from '@/data/hardwareContent'

export const projectApplicationErrorsContent: ReviewedLessonContent = {
  reviewedOn: '2. September 2026',
  intro: 'Viele Projektanträge scheitern nicht an der technischen Idee, sondern daran, dass der Antrag den eigenen Projektprozess nicht erkennen lässt. Diese Zusatzseite zeigt typische Schwachstellen und erklärt, wie aus einer betrieblichen Aufgabe ein verständlicher, entscheidungsoffener und prüfbarer Projektantrag wird. Die Hinweise gelten fachrichtungsübergreifend für IT-Berufe; verbindlich bleiben immer Formular, Fristen und Vorgaben der zuständigen IHK.',
  sections: [
    {
      heading: 'Fehler 1: Eine Arbeitsanweisung wird als Projekt beschrieben',
      paragraphs: [
        'Eine Folge wie „installieren, konfigurieren, anschließen und testen“ beschreibt vor allem die Ausführung. Ein Prüfungsprojekt muss zusätzlich zeigen, wie Anforderungen ermittelt, Möglichkeiten geplant, Entscheidungen getroffen, Ergebnisse kontrolliert und der Erfolg bewertet werden. Der Antrag muss diesen eigenen Handlungsspielraum bereits erkennen lassen.',
        'Die technische Umsetzung darf einen wichtigen Anteil bilden. Sie wird aber erst durch Analyse, begründete Auswahl, Qualitätssicherung und Abschluss zu einem nachvollziehbaren Projektprozess.',
      ],
      table: {
        headers: ['Zu schwach', 'Besser erkennbarer Projektcharakter'],
        rows: [
          ['„System installieren und in Betrieb nehmen“', 'Ausgangssituation analysieren, Anforderungen ableiten, Lösungswege bewerten, gewählte Lösung umsetzen und anhand definierter Kriterien abnehmen'],
          ['Nur einzelne Arbeitsschritte aufzählen', 'Informieren, planen, entscheiden, ausführen, kontrollieren und bewerten als zusammenhängenden Prozess darstellen'],
          ['Ergebnis ohne betrieblichen Anlass nennen', 'Problem, Auftraggeber, Zielgruppe, Nutzen und messbaren Soll-Zustand erklären'],
        ],
      },
    },
    {
      heading: 'Fehler 2: Die Entscheidung ist schon vor Projektbeginn gefallen',
      paragraphs: [
        'Problematisch wird ein Antrag, wenn Titel und Beschreibung bereits ein bestimmtes Produkt festlegen, während später eine angeblich offene Produktauswahl geplant wird. Das wirkt wie eine nachträglich erfundene Entscheidung. Ist eine Lösung betrieblich zwingend vorgegeben, sollte diese Randbedingung offen benannt werden.',
        'Auch bei festen Produkten können echte Entscheidungen verbleiben: Architektur, Dimensionierung, Sicherheitskonzept, Betriebsmodell, Migrationsweg, Testverfahren oder Rolloutstrategie. Sind hingegen noch mehrere Lösungen möglich, bleibt der Titel ergebnisoffen und beschreibt das Ziel statt des späteren Produkts.',
      ],
      table: {
        headers: ['Ausgangslage', 'Saubere Darstellung'],
        rows: [
          ['Lösung ist noch offen', 'Zielorientierter Titel; Kriterien und Alternativen werden erst im Projekt bewertet.'],
          ['Produkt ist betriebliche Vorgabe', 'Vorgabe transparent nennen; die tatsächlich offenen fachlichen Entscheidungen abgrenzen.'],
          ['Vorstudie hat bereits entschieden', 'Ergebnisse und übernommene Entscheidungen als Ausgangspunkt kennzeichnen; eigenen Projektanteil klar davon trennen.'],
        ],
      },
    },
    {
      heading: 'Fehler 3: Der Antrag verrät Ergebnisse statt das Vorgehen',
      paragraphs: [
        'Der Antrag beschreibt, was im Projekt untersucht und erarbeitet wird. Er sollte nicht so formuliert sein, als seien Analyse und Planung bereits abgeschlossen. Konkrete Endergebnisse gehören nur dann hinein, wenn sie tatsächlich vorgegebene Rahmenbedingungen sind.',
      ],
      table: {
        headers: ['Ergebnis vorweggenommen', 'Vorgehen nachvollziehbar'],
        rows: [
          ['„Es werden vier Rollen mit den Berechtigungen A bis D eingerichtet.“', '„Die benötigten Rollen und Berechtigungen werden aus Aufgaben, Schutzbedarf und Trennungsanforderungen abgeleitet.“'],
          ['„Anbieter X ist die wirtschaftlichste Lösung.“', '„Geeignete Varianten werden anhand von Kosten, Nutzen, Betrieb, Sicherheit und Erweiterbarkeit bewertet.“'],
          ['„Die neue Lösung verkürzt den Prozess um 30 Prozent.“', '„Die angestrebte Verbesserung wird über vorher festgelegte Messgrößen im Soll-Ist-Vergleich geprüft.“'],
        ],
      },
    },
    {
      heading: 'Fehler 4: Zu viel Umsetzung, zu wenig Planung und Entscheidung',
      paragraphs: [
        'Ein großer Installationsblock und wenige Minuten für Analyse, Tests oder Übergabe machen den Projektcharakter unglaubwürdig. Der Zeitplan muss nicht nach einer starren Prozentvorgabe aufgebaut sein. Er muss aber die für das konkrete Vorhaben notwendigen Denk-, Entscheidungs-, Prüf- und Abschlussleistungen realistisch abbilden.',
      ],
      bullets: [
        'Ist-Zustand, Anforderungen, Beteiligte, Schnittstellen und Risiken untersuchen',
        'Lösungsalternativen beziehungsweise echte Gestaltungsoptionen bewerten',
        'Ressourcen, Kosten, Termine und Abhängigkeiten planen',
        'Umsetzung mit eigener fachlicher Verantwortung durchführen',
        'Tests aus Anforderungen ableiten, protokollieren und Abweichungen bearbeiten',
        'Ergebnis übergeben, abnehmen, wirtschaftlich einordnen und reflektieren',
      ],
    },
    {
      heading: 'Fehler 5: Zeitplanung ist rechnerisch oder inhaltlich unplausibel',
      paragraphs: [
        'Die Summe aller Tätigkeiten muss exakt zum beantragten Gesamtumfang passen, der für den jeweiligen Ausbildungsberuf und die zuständige IHK gilt. Ein künstlicher „Puffer“ ersetzt keine Tätigkeit. Große Sammelblöcke erschweren die Beurteilung; sehr kleine Standardwerte für Tests, Übergabe oder Dokumentation wirken dagegen häufig unrealistisch.',
        'Abhängigkeiten und Wartezeiten sind vom eigenen Arbeitsaufwand zu unterscheiden. Dokumentiert wird nicht nur am Ende: Projektnotizen, Entscheidungen und Testergebnisse entstehen während der Durchführung. Wie die finale Dokumentation zeitlich behandelt wird, richtet sich nach den regionalen Vorgaben.',
      ],
      bullets: [
        'Stundensumme zweimal prüfen und nur eigene Prüfungsleistungen ansetzen.',
        'Blöcke so aufteilen, dass konkrete Tätigkeiten und Ergebnisse erkennbar werden.',
        'Testaufwand an Anzahl, Risiko und Umfang der Abnahmekriterien ausrichten.',
        'Zeit für Fehlerbehebung nicht als beliebigen Puffer tarnen, sondern über geplante Prüf- und Korrekturschritte abbilden.',
        'Vorgaben der zuständigen IHK zur Dokumentationszeit wörtlich beachten.',
      ],
    },
    {
      heading: 'Fehler 6: Der Umfang ist zu klein oder nicht beherrschbar',
      paragraphs: [
        'Ein einzelner Standardvorgang bietet oft zu wenig Analyse- und Entscheidungsraum. Ein Vorhaben, das zugleich mehrere Plattformen, Standorte, Prozesse, Sicherheitsbereiche und einen vollständigen Rollout umfasst, ist innerhalb der Prüfungszeit meist nicht glaubwürdig. Ein guter Antrag grenzt einen fachlich anspruchsvollen, aber vollständig bearbeitbaren Kern ab.',
      ],
      table: {
        headers: ['Zu klein', 'Angemessen abgegrenzt', 'Zu groß'],
        rows: [
          ['Ein Standardgerät nach Anleitung einrichten', 'Eine betriebliche Anforderung mit Variantenentscheidung, Integration, Tests und Übergabe lösen', 'Die komplette IT-Landschaft eines Unternehmens in einem Projekt erneuern'],
          ['Nur ein bekanntes Skript ausführen', 'Einen Prozess analysieren, Lösung konzipieren, implementieren und anhand von Kriterien prüfen', 'Mehrere voneinander unabhängige Prozesse und Systeme gleichzeitig neu entwickeln'],
        ],
      },
    },
    {
      heading: 'Fehler 7: Wirtschaftlichkeit wird erfunden oder nur behauptet',
      paragraphs: [
        'Nicht jedes Projekt erzeugt sofort eine direkte Einsparung. Der Antrag sollte deshalb keine konstruierten Zahlen versprechen. Wirtschaftlichkeit kann je nach Vorhaben Anschaffungs-, Lizenz-, Betriebs-, Personal-, Wartungs- und Ausfallkosten sowie Risiken, Nutzungsdauer und vorhandene Ressourcen umfassen.',
        'Verglichen werden nur Varianten, die tatsächlich zur Entscheidung stehen. Ist beispielsweise eine Plattform gesetzt, kann die wirtschaftliche Entscheidung an anderer Stelle liegen: Eigenleistung oder Dienstleistung, Weiterverwendung oder Ersatz, Betriebsmodell, Umfang, Lizenzmodell oder Migrationsweg.',
      ],
    },
    {
      heading: 'Fehler 8: Ziele, Tests und Abnahme bleiben allgemein',
      paragraphs: [
        'Formulierungen wie „das System wird getestet“ zeigen weder Prüftiefe noch Zielerreichung. Gute Abnahmekriterien entstehen aus den Anforderungen und benennen Ausgangslage, erwartetes Verhalten und Nachweis. Je nach Projekt können Funktion, Leistung, Berechtigungen, Wiederherstellung, Fehlerszenarien, Schnittstellen oder Bedienbarkeit geprüft werden.',
      ],
      table: {
        headers: ['Unklare Aussage', 'Prüfbare Formulierung'],
        rows: [
          ['„Funktionstest durchführen“', 'Definierte Kernfunktionen mit Normal-, Fehler- und Berechtigungsfällen prüfen und protokollieren.'],
          ['„Ausfallsicherheit testen“', 'Festgelegtes Ausfallszenario auslösen und Wiederanlauf, Datenstand sowie vereinbarte Wiederherstellungszeit nachweisen.'],
          ['„Kunde nimmt das Ergebnis ab“', 'Abnahmekriterien vorab vereinbaren und ihre Erfüllung in einem Abnahmeprotokoll bestätigen lassen.'],
        ],
      },
    },
    {
      heading: 'Fehler 9: Sicherheit und Datenschutz werden mit Absolutheiten beworben',
      paragraphs: [
        'Sicherheit und Datenschutz gehören in den Antrag, wenn sie für Anforderungen, Risiken oder Entscheidungen relevant sind. Pauschale Versprechen wie „vollständig ausfallsicher“ oder „DSGVO-konform“ sind jedoch kaum belastbar. Besser ist, konkrete Schutzbedarfe, Maßnahmen, Restrisiken und Prüfungen zu benennen.',
      ],
      table: {
        headers: ['Zu absolut', 'Sachlich belastbar'],
        rows: [
          ['„vollständig ausfallsicher“', '„reduziert das Ausfallrisiko; Wiederanlauf und definierte Fehlerszenarien werden geprüft“'],
          ['„DSGVO-konform“', '„berücksichtigt die für das Projekt ermittelten Datenschutzanforderungen“'],
          ['„maximale Sicherheit“', '„setzt die aus Schutzbedarf und Risikoanalyse abgeleiteten Maßnahmen um“'],
        ],
      },
    },
    {
      heading: 'Fehler 10: Unpräzise oder übertriebene Sprache',
      paragraphs: [
        'Der Prüfungsausschuss muss den Antrag auch ohne Spezialwissen zum eingesetzten Produkt verstehen. Abkürzungen werden erklärt, Werbesprache und übertriebene Fachbegriffe vermieden. Tätigkeiten werden so benannt, dass ihr fachlicher Inhalt erkennbar ist.',
      ],
      table: {
        headers: ['Ungünstig', 'Präziser'],
        rows: [
          ['„Unboxing und Aufbau“', '„Bereitstellung und Grundkonfiguration der Komponenten“'],
          ['„Penetrationstest“ für einfache Erreichbarkeitsprüfungen', '„strukturierte Funktions-, Sicherheits- und Isolationstests“'],
          ['„Fazit-Generierung“', '„Projektfazit und Reflexion“'],
          ['„Labor-Spielwiese“', '„Validierung in einer abgegrenzten Testumgebung“'],
        ],
      },
    },
    {
      heading: 'Fehler 11: Anlagen ersetzen den Antrag oder belegen nur Aktivität',
      paragraphs: [
        'Der Antrag muss in den vorgesehenen Feldern verständlich und vollständig sein. Ein Verweis auf einen Anhang darf zentrale Angaben nicht ersetzen. Sinnvolle Anlagen unterstützen die Beurteilung oder dokumentieren später den Projektprozess; eine Sammlung von Screenshots belegt allein weder Planung noch Entscheidungskompetenz.',
      ],
      bullets: [
        'Nur ausdrücklich zugelassene Anlagen im verlangten Format einreichen.',
        'Skizzen oder Übersichten nur ergänzend verwenden und im Antrag verständlich einordnen.',
        'Eigene und fremde Unterlagen eindeutig kennzeichnen.',
        'Für die spätere Dokumentation aussagekräftige Nachweise planen: Anforderungen, Entscheidungsmatrix, Ablaufplan, Test- und Abnahmeprotokolle.',
      ],
    },
    {
      heading: 'Der überzeugende Ablauf in Kurzform',
      timeline: [
        { label: '1. Projektstart und Analyse', text: 'Betrieblichen Anlass, Ist-Zustand, Beteiligte, Anforderungen, Grenzen und Risiken erfassen.' },
        { label: '2. Lösungskonzept', text: 'Reale Varianten oder Gestaltungsoptionen entwickeln und nach nachvollziehbaren Kriterien vergleichen.' },
        { label: '3. Entscheidung', text: 'Auswahl technisch, wirtschaftlich und organisatorisch begründen und freigeben lassen.' },
        { label: '4. Umsetzung', text: 'Gewählte Lösung im genehmigten Umfang eigenständig realisieren und Abweichungen dokumentieren.' },
        { label: '5. Qualitätssicherung', text: 'Aus Anforderungen abgeleitete Testfälle durchführen, Fehler bearbeiten und Zielerreichung nachweisen.' },
        { label: '6. Projektabschluss', text: 'Soll-Ist-Vergleich, Übergabe, Abnahme, wirtschaftliche Bewertung und Reflexion durchführen.' },
      ],
    },
    {
      heading: 'Checkliste vor dem Absenden',
      bullets: [
        'Ist ein reales betriebliches Problem mit Auftraggeber oder Zielgruppe beschrieben?',
        'Sind Ausgangssituation, Ziel und betrieblicher Nutzen verständlich?',
        'Ist mein eigener Anteil gegenüber Vorarbeiten, Teamaufgaben und Dienstleistern abgegrenzt?',
        'Enthält das Vorhaben echte Analyse-, Planungs- und Entscheidungsanteile?',
        'Sind vorgegebene und im Projekt zu treffende Entscheidungen widerspruchsfrei getrennt?',
        'Ist der Umfang anspruchsvoll, aber innerhalb der zulässigen Zeit vollständig bearbeitbar?',
        'Ergibt die Zeitplanung exakt die vorgeschriebene Gesamtdauer und bildet konkrete Tätigkeiten ab?',
        'Sind Wirtschaftlichkeit, Risiken, Sicherheit und Datenschutz passend zum Projekt berücksichtigt?',
        'Sind Ziele, Tests und Abnahmekriterien messbar beziehungsweise nachweisbar?',
        'Versteht eine fachkundige, aber projektfremde Person den Antrag ohne Rückfragen?',
        'Sind alle Pflichtfelder, Freigaben, Fristen und regionalen IHK-Vorgaben erfüllt?',
        'Beginnt die Durchführung nachweislich erst nach der Genehmigung?',
      ],
    },
  ],
  notes: [],
  sources: [
    { label: 'IHK Darmstadt – Die Projektarbeit in den IT-Berufen', url: 'https://www.ihk.de/darmstadt/produktmarken/pruefungen/downloads/muther/it-hinweise-projektantrag-2551070' },
    { label: 'IHK Halle-Dessau – Vorgaben für Projektarbeiten in IT-Berufen (Stand 2025)', url: 'https://www.ihk.de/halle/produktmarken/aus-und-weiterbildung/pruefungen/ausbildungspruefungen/ausbildungsberufe-channel/it-berufe-vorgaben-projektarbeit-4894914' },
    { label: 'IHK Hanau – Informationen zur betrieblichen Projektarbeit', url: 'https://www.ihk.de/hanau/ausbildung/ausbildung/berufe-von-a-bis-z/fachinformatiker/genehmigung-der-fachaufgabe-6181580' },
  ],
}
