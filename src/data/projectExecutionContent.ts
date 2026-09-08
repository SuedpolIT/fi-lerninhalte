import type { ReviewedLessonContent } from '@/data/hardwareContent'

const officialSources = [
  { label: 'Fachinformatikerausbildungsverordnung - § 20 Systemintegration', url: 'https://www.gesetze-im-internet.de/fiausbv/__20.html' },
  { label: 'IHK Nord Westfalen - Handreichung zur betrieblichen Projektarbeit Systemintegration', url: 'https://www.ihk.de/nordwestfalen/bildung/ausbildung/ausbildungsberufe-a-z/handreichung-fachinformatiker-systemintegration-6717602' },
  { label: 'BIBB - Umsetzungshilfe Fachinformatiker/Fachinformatikerin', url: 'https://www.bibb.de/dienst/publikationen/de/16661' },
]

export const projectExecutionContent: Record<string, ReviewedLessonContent> = {
  projektdurchfuehrung: {
    reviewedOn: '8. September 2026',
    intro: 'Während der Projektdurchführung wird aus dem genehmigten Plan ein nachvollziehbares Arbeitsergebnis. Für Fachinformatikerinnen und Fachinformatiker der Fachrichtung Systemintegration zählen dabei nicht möglichst viele Konfigurationsschritte, sondern eine fachlich begründete Vorgehensweise, kontrollierte Änderungen, aussagekräftige Tests und eine geregelte Übergabe.',
    sections: [
      {
        heading: 'FISI-Projektarbeit: Integration statt Installationsprotokoll',
        paragraphs: [
          'Die fachliche Leistung liegt in der Beherrschung des Gesamtsystems. Zu einer Änderung gehören deshalb neben der Zielkomponente auch Kommunikationsbeziehungen, Namensauflösung, Identitäten, Berechtigungen, Protokollierung, Datensicherung, Überwachung und die Einbindung in vorhandene Betriebsprozesse. Die Durchführung zeigt, welche Abhängigkeiten vorab erkannt und wie Auswirkungen begrenzt wurden.',
          'Als durchgehendes Beispiel kann die Einführung eines neuen zentralen Dateidienstes dienen: Kapazität und Berechtigungen werden analysiert, On-Premises-, Appliance- und Cloud-Varianten verglichen, Zielarchitektur und Migration geplant, Pilotdaten übertragen, Rechte und Zugriffspfade getestet, Rückfallkriterien bewertet und der Dienst anschließend dokumentiert übergeben. Das Kopieren der Daten ist dabei nur ein Arbeitsschritt – nicht das gesamte Projekt.',
        ],
        table: {
          headers: ['Projektphase', 'FISI-spezifischer Arbeitsnachweis'],
          rows: [
            ['Analyse', 'Ist-Netzplan, Dienstabhängigkeiten, Schutzbedarf, Kapazitäts- und Verfügbarkeitsdaten'],
            ['Entscheidung', 'Gewichteter Vergleich zu Sicherheit, Kompatibilität, Kosten, Wartbarkeit und Betriebsaufwand'],
            ['Umsetzung', 'Freigegebener Change, gesicherter Ausgangszustand, Konfigurationsstand und Rückfallmöglichkeit'],
            ['Kontrolle', 'Funktions-, Rechte-, Negativ-, Leistungs-, Wiederanlauf- und gegebenenfalls Restore-Tests'],
            ['Übergabe', 'Betriebsdokumentation, Monitoring, Backup, Patchweg, Zuständigkeit und Abnahme'],
          ],
        },
      },
      {
        heading: 'Verbindlicher Rahmen der Durchführung',
        paragraphs: [
          'Das Projekt darf erst nach der Genehmigung und innerhalb des von der zuständigen IHK freigegebenen Zeitraums bearbeitet werden. Projektarbeit und Dokumentation mit praxisbezogenen Unterlagen dürfen bei Systemintegration zusammen höchstens 40 Stunden beanspruchen. Regionale Vorgaben können zusätzliche Nachweise, Portale und Formate bestimmen.',
          'Ändern sich im Projekt Details, wird nicht stillschweigend vom Antrag abgewichen. Die Änderung, ihre Ursache, die geprüften Folgen und die Entscheidung werden festgehalten. Verändert sich der wesentliche Projektgegenstand oder ist die genehmigte Durchführung nicht mehr möglich, muss vor einer eigenmächtigen Fortsetzung der vorgesehene Kontaktweg der zuständigen IHK genutzt werden.',
        ],
        bullets: [
          'Genehmigung, Auflagen, Durchführungszeitraum und Abgabefrist vor dem Start prüfen.',
          'Den genehmigten Eigenanteil von Tätigkeiten des Teams, des Kunden und externer Dienstleister trennen.',
          'Projektzeit und Dokumentationszeit fortlaufend gegen die genehmigte Planung kontrollieren.',
          'Betriebliche Freigaben, Wartungsfenster, Datenschutz, Arbeitsschutz und Geheimhaltung beachten.',
        ],
      },
      {
        heading: 'Vom Lastenheft zum Pflichtenheft',
        paragraphs: [
          'Das Lastenheft beschreibt aus Sicht des Auftraggebers, was erreicht werden soll. Das Pflichtenheft beschreibt aus Sicht des Auftragnehmers, wie und womit diese Anforderungen umgesetzt und geprüft werden. Ob beide Dokumente verlangt werden und welchen Umfang sie besitzen, richtet sich nach Projekt, Betrieb und IHK. Entscheidend ist die eindeutige Verbindung von Anforderung, Umsetzung und Abnahmekriterium.',
          'Für ein FISI-Projekt gehören dazu beispielsweise Verfügbarkeit, Leistung, Benutzer- und Administrationszugänge, Netzwerkzonen, Protokollierung, Datensicherung, Wiederherstellung, Kompatibilität, Wartbarkeit und IT-Sicherheit. Anforderungen wie „sicher“ oder „schnell“ sind erst verwertbar, wenn sie messbar oder eindeutig prüfbar formuliert werden.',
        ],
        table: {
          headers: ['Lastenheft: Was wird benötigt?', 'Pflichtenheft: Wie wird es umgesetzt?'],
          rows: [
            ['Ziel, Umfang und Abgrenzung', 'Lösungsarchitektur, Komponenten und Verantwortungsgrenzen'],
            ['Funktionale und nicht-funktionale Anforderungen', 'Konkrete technische Spezifikation und Konfiguration'],
            ['Betriebliche und technische Rahmenbedingungen', 'Voraussetzungen, Schnittstellen, Migrations- und Rückfallweg'],
            ['Zielgruppen und notwendige Dokumentation', 'Betriebs-, Benutzer-, Wartungs- und Übergabedokumente'],
            ['Qualitäts- und Abnahmeanforderungen', 'Testfälle, erwartete Ergebnisse, Abnahme- und Freigabekriterien'],
            ['Risiken und Annahmen', 'Schutzmaßnahmen, Überwachung und Ausweichmaßnahmen'],
          ],
        },
      },
      {
        heading: 'Projektstart und Arbeitsgrundlage',
        paragraphs: ['Vor dem ersten produktiven Eingriff werden Auftrag, Ansprechpartner, Kommunikationsweg, Zugänge, Abhängigkeiten und Abnahmekriterien gemeinsam geprüft. Ein kurzes Projektstartprotokoll verhindert, dass wichtige Annahmen erst während der Umsetzung auffallen.'],
        timeline: [
          { label: '1. Ausgangslage sichern', text: 'Ist-Zustand, relevante Versionen, Netz- und Systembeziehungen sowie vorhandene Sicherungs- und Rückfallmöglichkeiten erfassen.' },
          { label: '2. Voraussetzungen prüfen', text: 'Berechtigungen, Wartungsfenster, Material, Lizenzen, Namens- und IP-Plan, Backup, Ansprechpartner und Freigaben kontrollieren.' },
          { label: '3. Vorgehen abstimmen', text: 'Arbeitspakete, Meilensteine, Kommunikationspunkte und Abbruch- beziehungsweise Rückfallkriterien festlegen.' },
          { label: '4. Tests vorbereiten', text: 'Testfälle vor der Umsetzung aus den Anforderungen ableiten und erwartete Ergebnisse festlegen.' },
        ],
      },
      {
        heading: 'Das Projekttagebuch als Gedächtnisstütze',
        paragraphs: [
          'Ein Projekttagebuch ist kein zweiter Projektbericht. Es hält während der Arbeit knapp fest, was tatsächlich passiert ist, und liefert später belastbare Angaben für Soll-Ist-Vergleich, Entscheidungen und Dokumentation. Zugangsdaten, personenbezogene Daten und vertrauliche Inhalte werden darin nicht ungeschützt gespeichert.',
        ],
        table: {
          headers: ['Täglich festhalten', 'Beispiel aus der Systemintegration'],
          rows: [
            ['Arbeit und Ergebnis', 'VLAN und Firewall-Regel im Testnetz eingerichtet; Erreichbarkeit wie geplant geprüft'],
            ['Zeit und Abweichung', 'Treiberinkompatibilität verursachte 45 Minuten Mehraufwand; Puffer genutzt'],
            ['Entscheidung und Grund', 'Stufenweise Migration gewählt, damit der bestehende Dienst bis zur Abnahme verfügbar bleibt'],
            ['Gespräch und Freigabe', 'Änderungsfenster und Testkonto mit Betrieb abgestimmt'],
            ['Problem und Lösung', 'DNS-Auflösung schlug fehl; fehlerhaften Suchsuffix erkannt und korrigiert'],
            ['Nachweis', 'Testprotokoll T-04, Konfigurationsstand C-03, Abnahmeprotokoll A-01'],
          ],
        },
      },
      {
        heading: 'Änderungen sicher und nachvollziehbar umsetzen',
        paragraphs: [
          'Produktive Änderungen benötigen einen kontrollierten Ablauf. Vorher wird geprüft, was betroffen ist und wie der vorherige Zustand wiederhergestellt werden kann. Während der Umsetzung werden nur projektbezogene Konfigurationen dokumentiert; Passwörter, Schlüssel und andere Geheimnisse gehören in vorgesehene sichere Systeme, nicht in Screenshots oder den Projektbericht.',
        ],
        bullets: [
          'Konfigurationsstand oder Systemzustand vor der Änderung nachvollziehbar sichern.',
          'Änderungsreihenfolge, Abhängigkeiten und Rückfallkriterien vorab festlegen.',
          'Änderungen möglichst zuerst in einer geeigneten Test- oder Staging-Umgebung prüfen.',
          'Herstellerfreigaben, Kompatibilität, Lizenzen und Supportfähigkeit berücksichtigen.',
          'Administrationszugriffe mit minimal notwendigen Rechten und protokollierbar durchführen.',
          'Nach jedem wesentlichen Schritt einen definierten Zwischenzustand kontrollieren.',
        ],
      },
      {
        heading: 'FISI-spezifische Qualitäts- und Sicherheitsprüfung',
        paragraphs: ['Ein erfolgreicher Ping beweist nur einen kleinen Teil der Funktion. Testfälle werden aus den Anforderungen abgeleitet und enthalten Ausgangslage, Durchführung, erwartetes Ergebnis, tatsächliches Ergebnis und Bewertung. Auch ein fehlgeschlagener Test ist wertvoll, wenn Ursache, Korrektur und Wiederholung nachvollziehbar sind.'],
        table: {
          headers: ['Prüfbereich', 'Geeignete Nachweise'],
          rows: [
            ['Funktion', 'Dienststart, Namensauflösung, Anmeldung, Datei- oder Anwendungszugriff und definierte Geschäftsprozesse'],
            ['Netzwerk', 'Erreichbarkeit über vorgesehene Pfade, VLAN-/Routing-Trennung, DNS, DHCP und erlaubte Ports'],
            ['Sicherheit', 'Rollen und Rechte, unerlaubter Zugriff, Protokollierung, Verschlüsselung, Patch- und Härtungsstand'],
            ['Leistung', 'Messwerte mit definierter Last, Ausgangswert und Zielwert statt subjektiver Eindrücke'],
            ['Verfügbarkeit', 'Neustart, Ausfall eines vorgesehenen Elements, Monitoring-Alarm und Wiederanlauf nach Konzept'],
            ['Datenschutz und Backup', 'Datenminimierung, geregelte Zugriffe, Sicherung sowie mindestens ein sinnvoller Wiederherstellungstest'],
            ['Betrieb', 'Monitoring, Wartung, Aktualisierung, Dokumentation und Übergabe an zuständige Personen'],
          ],
        },
      },
      {
        heading: 'Abweichungen und Probleme fachlich behandeln',
        paragraphs: [
          'Ein glaubwürdiges Projekt kann Abweichungen enthalten. Bewertbar wird die eigene Leistung durch die Analyse: Was war geplant, was ist eingetreten, welche Möglichkeiten bestanden, welche Entscheidung wurde getroffen und welche Folgen hatte sie für Zeit, Kosten, Sicherheit, Qualität und Projektziel?',
          'Nicht jedes Problem gehört ausführlich in den Projektbericht. Relevant sind Ereignisse, die eine fachliche Bewertung, Anpassung oder Entscheidung zeigen. Flüchtigkeitsfehler werden nicht künstlich aufgebläht; technische oder organisatorische Folgen werden dagegen nicht verschwiegen.',
        ],
        timeline: [
          { label: 'Feststellen', text: 'Abweichung mit Zeitpunkt, betroffenem Arbeitspaket und tatsächlichem Zustand erfassen.' },
          { label: 'Bewerten', text: 'Auswirkung auf Ziel, Betrieb, Sicherheit, Termine, Kosten und abhängige Systeme prüfen.' },
          { label: 'Entscheiden', text: 'Alternativen vergleichen, Entscheidung fachlich begründen und erforderliche Freigabe einholen.' },
          { label: 'Umsetzen', text: 'Korrektur oder angepassten Plan kontrolliert ausführen und erneut testen.' },
          { label: 'Nachführen', text: 'Zeitplan, Risikoübersicht, Konfiguration, Projekttagebuch und spätere Dokumentation aktualisieren.' },
        ],
      },
      {
        heading: 'Übergabe und Projektabschluss',
        paragraphs: ['Die Übergabe ist ein eigener Projektschritt. Ein technisch funktionierendes System ist nicht vollständig abgeschlossen, solange Betrieb, Zuständigkeiten, bekannte Einschränkungen, Wartung und Abnahme ungeklärt sind.'],
        bullets: [
          'Abnahmekriterien gemeinsam prüfen und Ergebnisse protokollieren.',
          'Offene Punkte, Restrisiken und vereinbarte Nacharbeiten mit Verantwortlichen und Terminen festhalten.',
          'Kunden- und Betriebsdokumentation in passender Zielgruppentiefe übergeben.',
          'Monitoring, Backup, Wiederherstellung, Patchprozess und Eskalationsweg erläutern.',
          'Zugänge und temporäre Berechtigungen bereinigen; Geheimnisse sicher übergeben oder erneuern.',
          'Soll-Ist-Vergleich für Leistung, Zeit, Kosten und Zielerreichung vorbereiten.',
        ],
      },
      {
        heading: 'Tipps aus der Praxis',
        bullets: [
          'Testfälle vor der Konfiguration schreiben: So wird nicht nur geprüft, was zufällig umgesetzt wurde.',
          'Bei Netzwerkänderungen immer Managementzugang und Rückfallweg getrennt vom zu ändernden Pfad planen.',
          'Konfigurationsausschnitte nur dann sichern, wenn sie eine Entscheidung oder einen Nachweis tragen; Geheimnisse vorher entfernen.',
          'Messwerte mit Einheit, Werkzeug, Zeitpunkt und Rahmenbedingungen dokumentieren.',
          'Bei Migrationen Datenkonsistenz, Unterbrechung, Parallelbetrieb und Rückmigration ausdrücklich behandeln.',
          'Bei Automatisierung Skriptversion, Eingaben, Fehlerbehandlung und sicheren Wiederholungsfall festhalten.',
          'Nach jedem Meilenstein sofort zwei Sätze notieren: Was wurde erreicht? Was muss als Nächstes entschieden werden?',
        ],
      },
    ],
    notes: [
      'Der bundesweit verbindliche Höchstrahmen von 40 Stunden für Projektarbeit und Dokumentation wurde beibehalten; regionale Detailvorgaben werden nicht verallgemeinert.',
      'Lasten- und Pflichtenheft werden als mögliche, projektabhängige Arbeitsmittel eingeordnet und nicht als bundesweit zwingende Anlage dargestellt.',
      'Die Durchführung wurde auf typische FISI-Nachweise zu Netzwerk, Server, Identität, Sicherheit, Backup, Monitoring, Migration und Übergabe ausgerichtet.',
    ],
    sources: officialSources,
  },
  abschlussdokumentation: {
    reviewedOn: '8. September 2026',
    intro: 'Die Abschlussdokumentation macht den eigenen Arbeitsprozess für den Prüfungsausschuss bewertbar. Sie beschreibt nicht jeden Klick, sondern Ausgangslage, Planung, Entscheidungen, Umsetzung, Kontrollen, Abweichungen und Ergebnis in einer fachlich nachvollziehbaren Linie. Verbindlich sind stets die aktuellen Form- und Abgabevorgaben der zuständigen IHK.',
    sections: [
      {
        heading: 'Welche FISI-Leistung im Bericht sichtbar werden muss',
        paragraphs: [
          'Ein FISI-Projektbericht erklärt Architektur- und Betriebsentscheidungen. Er macht nachvollziehbar, wie eine Änderung in die vorhandene Infrastruktur integriert wurde und warum sie unter den gegebenen Anforderungen sicher, wirtschaftlich und wartbar ist. Eine Folge von Screenshots oder Befehlen belegt diese Kompetenz nicht.',
          'Besonders aussagekräftig sind reduzierte Soll- und Ist-Netzpläne, Datenfluss- oder Zonenmodelle, Tabellen zu Kapazität und Kosten, eine begründete Variantenentscheidung sowie ausgewählte Test- und Messwerte. Adressen, Namen, Schlüssel und andere schutzwürdige Angaben werden anonymisiert, ohne den fachlichen Zusammenhang zu zerstören.',
        ],
        table: {
          headers: ['FISI-Projektart', 'Zentrale Nachweise in der Dokumentation'],
          rows: [
            ['Netzwerk und Security', 'Zonen- und Kommunikationsmodell, Regelbedarf, Routing, Negativtests und verbleibende Risiken'],
            ['Server- oder Dienstmigration', 'Abhängigkeiten, Dimensionierung, Migrationswellen, Datenprüfung, Downtime und Rückfallplan'],
            ['Virtualisierung oder Storage', 'Ressourcenberechnung, Redundanz, Kompatibilität, Ausfallszenario und Monitoring'],
            ['Backup und Wiederherstellung', 'Schutzbedarf, RPO/RTO, Aufbewahrung, Verschlüsselung und protokollierter Restore-Test'],
            ['Identitäts- und Zugriffsdienst', 'Rollenmodell, Authentisierung, Berechtigungsfluss, Protokollierung und Sperrtests'],
          ],
        },
      },
      {
        heading: 'Drei Dokumentarten, drei Zielgruppen',
        paragraphs: ['Projektbericht, Kundendokumentation und Pflichtenheft erfüllen unterschiedliche Aufgaben. Inhalte dürfen sich sinnvoll ergänzen, sollten aber nicht ohne Zielgruppenbezug mehrfach wiederholt werden.'],
        table: {
          headers: ['Dokument', 'Zielgruppe', 'Kernfrage'],
          rows: [
            ['Projektbericht', 'Prüfungsausschuss', 'Wie wurde vorgegangen, entschieden, kontrolliert und bewertet?'],
            ['Kundendokumentation', 'Anwendende, Administration oder nachfolgende Technik', 'Wie wird das Ergebnis sicher benutzt, betrieben, gewartet oder wiederhergestellt?'],
            ['Pflichtenheft', 'Auftraggeber und Auftragnehmer', 'Wie werden die vereinbarten Anforderungen technisch umgesetzt und abgenommen?'],
          ],
        },
      },
      {
        heading: 'Der rote Faden des Projektberichts',
        paragraphs: [
          'Die Gliederung folgt dem tatsächlichen Vorgehen und den Begriffen der regionalen Bewertungshilfe. Eine starre Mustergliederung passt nicht zu jedem Projekt. Trotzdem müssen Analyse, Planung, Durchführung, Kontrolle und Abschluss schnell auffindbar bleiben.',
          'Jeder wesentliche Abschnitt beantwortet vier Fragen: Was war die Ausgangslage? Was habe ich getan? Warum habe ich es so getan? Welches Ergebnis beziehungsweise welcher Nachweis entstand daraus?',
        ],
        timeline: [
          { label: 'Ausgangssituation', text: 'Auftrag, Ist-Zustand, Projektumfeld, Schnittstellen, Ziel, Nutzen und Abgrenzung.' },
          { label: 'Planung und Konzeption', text: 'Anforderungen, Alternativen, begründete Auswahl, Wirtschaftlichkeit, Ressourcen, Ablauf, Risiken und Qualitätssicherung.' },
          { label: 'Durchführung', text: 'Eigene Prozessschritte, technische Umsetzung, Entscheidungen, Änderungen, Probleme und Schutzmaßnahmen.' },
          { label: 'Kontrolle und Ergebnis', text: 'Testauswertung, Soll-Ist-Vergleich, Zielerreichung, Abweichungen und Abnahme.' },
          { label: 'Abschluss', text: 'Übergabe, Fazit, kritische Reflexion, offene Punkte und sinnvoller Ausblick.' },
          { label: 'Anlagen und Quellen', text: 'Gezielt referenzierte praxisbezogene Unterlagen, Verzeichnisse, Glossar und nachvollziehbare Quellen.' },
        ],
      },
      {
        heading: 'Bewertungsschwerpunkte richtig lesen',
        paragraphs: [
          'Die bereitgestellte Bewertungsmatrix zeigt ein regionales Beispiel. Darin entfallen 15 Prozent auf Ausgangssituation, 15 Prozent auf Ressourcen- und Ablaufplanung, 30 Prozent auf Durchführung und Auftragsbearbeitung, 15 Prozent auf Projektergebnisse, 15 Prozent auf die Gestaltung und 10 Prozent auf die Kundendokumentation. Andere IHKs verwenden abweichende Kategorien oder Gewichtungen.',
          'Die Matrix ist keine Textschablone. Sie hilft zu kontrollieren, ob bewertbare Leistung sichtbar ist. Fehlt beispielsweise die begründete Alternativenentscheidung oder der Soll-Ist-Vergleich, kann der Ausschuss diese Leistung nicht aus der technischen Umsetzung erraten.',
        ],
        table: {
          headers: ['Beispielkriterium', 'Im Bericht sichtbar machen', 'Möglicher Beleg im Anhang'],
          rows: [
            ['Ausgangssituation', 'Ziel, Kundenbedarf, Projektumfeld und betriebliche Schnittstellen', 'Ist-Aufnahme, Lastenheft oder Startprotokoll'],
            ['Ressourcen und Ablauf', 'Zeit, Kosten, Material, Personal, Risiken und Qualitätssicherung', 'Zeitplan, Kostenvergleich oder Pflichtenheft'],
            ['Durchführung', 'Vorgehen, eigene Entscheidungen, Anpassungen und technische Begründungen', 'Konfigurationsauszug, Änderungs- oder Testprotokoll'],
            ['Projektergebnis', 'Abnahme, Soll-Ist-Vergleich, Zielerreichung und Reflexion', 'Abnahmeprotokoll und Messergebnisse'],
            ['Gestaltung', 'Lesbare Struktur, beschriftete Abbildungen, konsistente Verweise und Quellen', 'Verzeichnisse und Glossar'],
            ['Kundendokumentation', 'Adressatengerechte Betriebs-, Benutzer- oder Wartungsinformation', 'Eigenständiger Dokumentationsauszug'],
          ],
        },
      },
      {
        heading: 'Fachkompetent begründen statt Tätigkeiten aufzählen',
        paragraphs: [
          '„Firewall-Regel erstellt“ beschreibt eine Tätigkeit, aber noch keine Kompetenz. Eine aussagekräftige Darstellung nennt die Anforderung, geprüfte Alternativen, Entscheidungskriterien, Auswirkung und Kontrolle. Produktnamen ersetzen keine Begründung.',
          'Bei FISI-Projekten sind unter anderem Sicherheit, Kompatibilität, Verfügbarkeit, Leistung, Betriebsaufwand, Erweiterbarkeit, Support, Kosten und Rückfallfähigkeit sinnvolle Entscheidungskriterien. Nur tatsächlich relevante Kriterien werden verwendet.',
        ],
        table: {
          headers: ['Zu schwach', 'Aussagekräftiger'],
          rows: [
            ['„Ich installierte den Server.“', '„Die Rolle wurde auf einer separaten virtuellen Instanz bereitgestellt, um Wartungsfenster und Berechtigungen vom bestehenden Dienst zu trennen; die Ressourcen wurden aus Messwerten und Herstelleranforderungen abgeleitet.“'],
            ['„Anschließend testete ich alles.“', '„Aus den Muss-Anforderungen wurden sechs Testfälle abgeleitet. Funktion, unerlaubter Zugriff, Namensauflösung und Wiederanlauf wurden mit erwarteten Ergebnissen protokolliert.“'],
            ['„Produkt A war am besten.“', '„Produkt A erfüllte die Muss-Kriterien und erreichte im gewichteten Vergleich Vorteile bei vorhandener Integration, Support und Betriebsaufwand; die höheren Lizenzkosten wurden durch den geringeren Einführungsaufwand begründet.“'],
          ],
        },
      },
      {
        heading: 'Abbildungen, Tabellen und technische Details',
        paragraphs: [
          'Eine Abbildung muss eine Aussage tragen. Netzplan, Architekturübersicht, Ablauf, Entscheidungsmatrix oder Messwertvergleich helfen oft mehr als Bildschirmfotos von Assistenten. Jede Abbildung und Tabelle erhält eine Bezeichnung, wird im Text erklärt und bei Bedarf mit Quelle versehen.',
          'Lange Konsolenausgaben, vollständige Konfigurationen und Klickfolgen gehören nur dann in den Bericht, wenn sie für eine Entscheidung unverzichtbar sind. Sinnvolle Ausschnitte oder praxisbezogene Unterlagen können in den Anhang; Betriebsanleitungen gehören in die Kundendokumentation.',
        ],
        bullets: [
          'Netzpläne mit Legende, Zonen, relevanten Schnittstellen und klarer Leserichtung versehen.',
          'IP-Adressen, Hostnamen, Kundennamen und Zugangsdaten bei Bedarf konsistent anonymisieren.',
          'Messdiagramme mit Einheit, Ausgangswert, Zielwert, Messmethode und Rahmenbedingungen beschriften.',
          'Screenshots zuschneiden, sensible Daten entfernen und nur lesbare, im Text referenzierte Inhalte verwenden.',
          'Quellcode oder Skripte auf den entscheidenden Ausschnitt begrenzen und deren Zweck erklären.',
        ],
      },
      {
        heading: 'Praxisbezogene Unterlagen und Anlagen',
        paragraphs: [
          'Der Anhang ist kein Ablageort für alles, was während des Projekts entstanden ist. Jede Anlage benötigt einen Zweck und einen Verweis aus dem Bericht. Der Prüfungsausschuss soll erkennen, welche Aussage damit belegt wird.',
        ],
        table: {
          headers: ['Unterlage', 'Nutzen'],
          rows: [
            ['Projektstart- oder Gesprächsprotokoll', 'Anforderungen, Beteiligte, Freigaben und Entscheidungen belegen'],
            ['Zeit-, Ressourcen- oder Kostenplanung', 'Planung und wirtschaftliche Betrachtung nachvollziehbar machen'],
            ['Lasten-/Pflichtenheft', 'Verbindung zwischen Bedarf, technischer Lösung und Abnahmekriterien zeigen'],
            ['Entscheidungsmatrix', 'Alternativen und gewichtete Auswahl transparent darstellen'],
            ['Netz- oder Architekturplan', 'Systemgrenzen, Komponenten und Schnittstellen verständlich machen'],
            ['Testprotokoll', 'Prüfschritte, erwartete und tatsächliche Ergebnisse sowie Bewertung belegen'],
            ['Übergabe-/Abnahmeprotokoll', 'Projektabschluss, offene Punkte und Zustimmung dokumentieren'],
            ['Kundendokumentation', 'Sicheren Betrieb, Anwendung, Wartung oder Wiederherstellung ermöglichen'],
          ],
        },
      },
      {
        heading: 'Kundendokumentation für Systemintegration',
        paragraphs: [
          'Die Zielgruppe entscheidet über Tiefe und Sprache. Ein Anwender benötigt andere Informationen als eine Administratorin oder ein nachfolgender Servicetechniker. Eine einzige „Kundendokumentation für alle“ wird schnell entweder zu oberflächlich oder unnötig technisch.',
        ],
        table: {
          headers: ['Zielgruppe', 'Geeignete Inhalte'],
          rows: [
            ['Anwendende', 'Zugang, zentrale Arbeitsabläufe, verständliche Fehlermeldungen und Supportweg'],
            ['Administration', 'Architektur, Rollen, Dienste, Konfiguration, Monitoring, Backup, Wiederherstellung und Wartung'],
            ['Service und Nachfolge', 'Abhängigkeiten, Diagnosewege, bekannte Einschränkungen, Eskalation und Änderungsprozess'],
            ['Auftraggeber', 'Ergebnis, Abnahme, Verantwortlichkeiten, offene Punkte und vereinbarte Betriebsleistung'],
          ],
        },
      },
      {
        heading: 'Soll-Ist-Vergleich und Fazit',
        paragraphs: [
          'Der Soll-Ist-Vergleich prüft nicht nur die Stunden. Ziele, Anforderungen, Kosten, Termine und Qualitätswerte werden dem tatsächlichen Ergebnis gegenübergestellt. Abweichungen werden nicht beschönigt, sondern mit Ursache, Entscheidung und Folge bewertet.',
          'Ein gutes Fazit wiederholt nicht die Einleitung. Es beantwortet, ob der Auftrag erfüllt wurde, welchen Nutzen das Ergebnis besitzt, welche Grenzen verbleiben und was bei einer erneuten Durchführung fachlich oder organisatorisch verbessert würde.',
        ],
        bullets: [
          'Für jedes Ziel: erreicht, teilweise erreicht oder nicht erreicht - jeweils mit Nachweis.',
          'Plan- und Ist-Zeit je Projektphase vergleichen und wesentliche Abweichungen erklären.',
          'Geplante und tatsächliche Kosten beziehungsweise Nutzen gegenüberstellen, sofern projektbezogen relevant.',
          'Offene Punkte und Erweiterungen klar vom genehmigten Projektumfang trennen.',
          'Eigene Entscheidungen kritisch bewerten, ohne das gesamte Projekt künstlich schlechtzureden.',
        ],
      },
      {
        heading: 'Qualitätskontrolle vor der Abgabe',
        timeline: [
          { label: '1. IHK-Vorgaben', text: 'Aktuelle Handreichung, Umfang, Dateiformat, Benennung, Erklärung, Anlagen und Uploadweg prüfen.' },
          { label: '2. Bewertbarkeit', text: 'Jedes regionale Bewertungskriterium einer konkreten Stelle im Bericht oder einer referenzierten Anlage zuordnen.' },
          { label: '3. Roter Faden', text: 'Ziele, Anforderungen, Entscheidungen, Umsetzung, Tests und Ergebnis auf Widersprüche prüfen.' },
          { label: '4. Technikcheck', text: 'Adressierung, Ports, Versionen, Einheiten, Diagramme, Messergebnisse und Sicherheitsangaben fachlich kontrollieren.' },
          { label: '5. Datenschutz', text: 'Personen-, Kunden-, Zugangsdaten, Schlüssel und interne Informationen entfernen oder zulässig anonymisieren.' },
          { label: '6. Formcheck', text: 'Verzeichnisse, Nummerierung, Beschriftungen, Verweise, Quellen und Seitenangaben aktualisieren.' },
          { label: '7. Gegenlesen', text: 'Fachkundige und projektfremde Person getrennt auf Technik beziehungsweise Verständlichkeit prüfen lassen.' },
          { label: '8. Endkontrolle', text: 'Finale PDF auf jedem Endgerät öffnen, Vollständigkeit und Lesbarkeit kontrollieren und fristgerecht hochladen.' },
        ],
      },
      {
        heading: 'Tipps für eine starke FISI-Dokumentation',
        bullets: [
          'Den Bericht während der Durchführung abschnittsweise vorbereiten, aber erst nach dem tatsächlichen Ergebnis finalisieren.',
          'Für jede wichtige Behauptung überlegen: Ist sie erklärt, gemessen oder durch eine Anlage belegt?',
          'Nicht die Technik allgemein erklären, sondern die konkrete Anwendung im eigenen Projekt begründen.',
          'Eine Entscheidungsmatrix nur verwenden, wenn Kriterien und Gewichtungen projektbezogen hergeleitet sind.',
          'Tests als Tabelle planen, Ergebnisse aber im Text bewerten; ein grüner Haken allein erklärt nichts.',
          'Anlagen eindeutig benennen und im Bericht präzise referenzieren, statt „siehe Anhang“ zu schreiben.',
          'Vor dem Export alle automatischen Verzeichnisse und Querverweise aktualisieren und anschließend die PDF visuell prüfen.',
        ],
      },
    ],
    notes: [
      'Die bereitgestellte Gewichtung wird ausdrücklich als regionales Bewertungsbeispiel behandelt. Verbindlich ist die Matrix der zuständigen IHK.',
      'Pauschale Seitenzahlen, Schriften und Prozentangaben wurden nicht verallgemeinert, weil aktuelle IHK-Handreichungen voneinander abweichen.',
      'Lasten- und Pflichtenheft sind als mögliche praxisbezogene Unterlagen eingeordnet; eine pauschale Notenverbesserung durch ihre bloße Existenz wird nicht behauptet.',
      'Die Musterprojekte dienen als Struktur- und Nachweisbeispiele. Ältere Produktstände und regionale Formalien sind keine aktuelle technische oder formale Vorgabe.',
    ],
    sources: [
      ...officialSources,
      { label: 'IHK Köln - Formale Vorgaben für IT-Projektdokumentationen', url: 'https://www.ihk.de/koeln/hauptnavigation/ausbildung/pruefungen/formale-vorgaben-fuer-die-it-projektdokumentation-5700424' },
    ],
  },
}
