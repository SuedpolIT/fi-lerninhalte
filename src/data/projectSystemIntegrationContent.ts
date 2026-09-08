import type { ReviewedLessonContent } from '@/data/hardwareContent'
import { projectExecutionContent } from '@/data/projectExecutionContent'
import { projectPresentationContent } from '@/data/projectPresentationContent'
import { projectTechnicalDiscussionContent } from '@/data/projectTechnicalDiscussionContent'

export const projectSystemIntegrationContent: Record<string, ReviewedLessonContent> = {
  ...projectExecutionContent,
  ...projectPresentationContent,
  ...projectTechnicalDiscussionContent,
  praktikum: {
    reviewedOn: '8. September 2026',
    intro: 'Das Praktikum verbindet die bisherige Ausbildung mit echten betrieblichen Abläufen. Für angehende Fachinformatikerinnen und Fachinformatiker für Systemintegration ist es zugleich die wichtigste Gelegenheit, ein geeignetes Umfeld, mögliche Projektaufgaben und einen betrieblichen Auftrag für die Abschlussprüfung kennenzulernen.',
    sections: [
      {
        heading: 'Das besondere Profil der Systemintegration',
        paragraphs: [
          'Systemintegration bedeutet, einzelne Komponenten zu einem dauerhaft betreibbaren Gesamtsystem zu verbinden. Im Praktikum sollte deshalb nicht nur die Bedienung eines Produkts kennengelernt werden. Entscheidend sind die Beziehungen zwischen Netzwerk, Server- und Cloud-Diensten, Identitäten, Endgeräten, Sicherheit, Überwachung, Datensicherung und den betrieblichen Prozessen.',
          'Ein geeigneter Einsatz lässt Auszubildende schrittweise Verantwortung übernehmen: zunächst Systeme und Abhängigkeiten erfassen, danach Änderungen planen, Risiken bewerten, in einer kontrollierten Umgebung umsetzen, mit reproduzierbaren Tests prüfen und schließlich an Betrieb oder Kunden übergeben.',
        ],
        table: {
          headers: ['FISI-Kompetenz', 'Geeignete praktische Erfahrung'],
          rows: [
            ['Systemzusammenhänge', 'Datenflüsse, Abhängigkeiten, Schnittstellen und Fehlerfolgen über mehrere Komponenten hinweg nachvollziehen'],
            ['Betriebsfähigkeit', 'Monitoring, Backup, Patchen, Berechtigungen, Wartung und Wiederanlauf von Anfang an mitdenken'],
            ['Sichere Administration', 'Netze segmentieren, Rechte begrenzen, Änderungen protokollieren und sensible Daten schützen'],
            ['Serviceorientierung', 'Anforderungen verständlich aufnehmen und technische Ergebnisse zielgruppengerecht übergeben'],
          ],
        },
      },
      {
        heading: 'Ein geeigneter Praktikumsbetrieb',
        paragraphs: [
          'Ein geeigneter Betrieb bietet reale Aufgaben der Systemintegration und eine fachliche Betreuung. Typische Einsatzfelder sind Rechenzentren, IT-Servicehäuser, IT-Service-Provider sowie IT-Abteilungen in vernetzten Produktions- und Verwaltungsumgebungen. Für ein späteres Abschlussprojekt muss der Betrieb die Durchführung eines echten betrieblichen Auftrags ermöglichen.',
          'Vor Beginn sollte geklärt werden, wer fachlich anleitet, welche Systeme bearbeitet werden dürfen, welche Sicherheits- und Datenschutzregeln gelten und ob der Betrieb Erfahrung mit der IHK-Ausbildung beziehungsweise der betrieblichen Projektarbeit besitzt.',
        ],
        table: {
          headers: ['Prüfpunkt', 'Woran ein geeigneter Betrieb erkennbar ist'],
          rows: [
            ['Fachlicher Einsatz', 'Aufgaben aus Netzwerk, Server, Infrastruktur, IT-Sicherheit, Support oder Systembetrieb'],
            ['Betreuung', 'Feste Ansprechperson, regelmäßige Rückmeldungen und ausreichend Zeit für Anleitung'],
            ['Betriebliche Realität', 'Arbeit an echten Anforderungen statt ausschließlich vorbereiteter Übungsaufgaben'],
            ['Projektmöglichkeit', 'Abgrenzbarer Auftrag mit eigenständiger Planung, Entscheidung, Umsetzung und Übergabe'],
            ['Rahmenbedingungen', 'Geregelte Zugänge, Datenschutz, Arbeitsschutz, Dokumentation und zulässige Tätigkeiten'],
          ],
        },
      },
      {
        heading: 'Fachliche Inhalte des Praktikums',
        paragraphs: ['Die konkrete Auswahl richtet sich nach dem Einsatzgebiet des Betriebs. Nicht jeder Praktikumsplatz deckt alle Bereiche ab. Entscheidend ist, dass Aufgaben nicht nur beobachtet, sondern unter Anleitung zunehmend selbstständig geplant, umgesetzt, geprüft und dokumentiert werden.'],
        bullets: [
          'Anforderungen aufnehmen und in technische sowie organisatorische Arbeitsschritte übersetzen',
          'vernetzte IT-Systeme installieren, konfigurieren, in Betrieb nehmen und in bestehende Umgebungen integrieren',
          'komplexe Hard- und Softwaresysteme analysieren, planen, erweitern und betreiben',
          'IT-Sicherheit und Datenschutz bei Planung, Kundenberatung, Umsetzung und Betrieb berücksichtigen',
          'neue oder veränderte Systeme einführen, testen, dokumentieren und geordnet übergeben',
          'Kundinnen, Kunden und Beschäftigte beraten, betreuen, einweisen oder schulen',
          'Projektplanung, Zeitplanung, Abstimmung, Qualitätssicherung und nachvollziehbare Dokumentation anwenden',
          'digitale Systeme und Medien verantwortungsvoll einsetzen sowie betriebliche Regeln beachten',
        ],
      },
      {
        heading: 'Vom Praktikum zum betrieblichen Abschlussprojekt',
        paragraphs: [
          'Ein geeignetes Abschlussprojekt ist ein realer betrieblicher Auftrag oder ein klar abgegrenzter Teilauftrag. Es wird nicht ausschließlich für die Prüfung erfunden und ist keine reine Facharbeit, in der lediglich eine Technik erklärt wird. Ausgangssituation, Auftraggeber, Projektziel und betrieblicher Nutzen müssen erkennbar sein.',
          'Bei einem Teilprojekt werden die Schnittstellen zum Gesamtprojekt, die übernommenen Ausgangspunkte und die eigene Übergabe eindeutig beschrieben. Die eigene Leistung muss fachlich bewertbar bleiben. Für Fachinformatikerinnen und Fachinformatiker der Fachrichtung Systemintegration stehen für Durchführung und Dokumentation zusammen höchstens 40 Stunden zur Verfügung.',
        ],
        timeline: [
          { label: '1. Beobachten', text: 'Betriebliche Abläufe, Systeme, wiederkehrende Probleme und geplante Änderungen kennenlernen.' },
          { label: '2. Bedarf erkennen', text: 'Einen realen Auftrag mit klarer Ausgangssituation, Zielgruppe und nachvollziehbarem Nutzen identifizieren.' },
          { label: '3. Auftrag abgrenzen', text: 'Eigene Verantwortung, Schnittstellen, Abhängigkeiten, Ergebnis und Zeitrahmen eindeutig festlegen.' },
          { label: '4. Varianten bewerten', text: 'Mindestens sinnvolle Lösungsalternativen technisch, wirtschaftlich und qualitativ vergleichen.' },
          { label: '5. Abstimmen', text: 'Machbarkeit mit Betrieb, Betreuung und den Vorgaben der zuständigen IHK abgleichen.' },
        ],
      },
      {
        heading: 'Was ein prüfungsgeeignetes Projekt zeigen muss',
        paragraphs: ['Die technische Umsetzung allein genügt nicht. Der Arbeitsprozess muss eigene Analyse-, Planungs- und Entscheidungsanteile enthalten. Beschafft oder verwendet der Betrieb nur eine bestimmte Lösung, können trotzdem fachliche Alternativen als Entscheidungsgrundlage betrachtet und begründet ausgeschlossen werden.'],
        table: {
          headers: ['Kompetenz', 'Möglicher Nachweis im Projekt'],
          rows: [
            ['Anforderungsanalyse', 'Ist-Zustand, Auftrag, Beteiligte, Muss-Kriterien und Randbedingungen erfassen'],
            ['Lösungsplanung', 'Alternativen nach Leistung, Sicherheit, Wirtschaftlichkeit, Erweiterbarkeit und Support vergleichen'],
            ['Umsetzung', 'Systemänderung oder -erweiterung fachgerecht durchführen und in die Gesamtinfrastruktur integrieren'],
            ['Qualitätssicherung', 'Tests, Abnahmekriterien, Fehlerbehandlung und Schutzmaßnahmen nachvollziehbar anwenden'],
            ['Übergabe', 'Ergebnis dokumentieren, adressatengerecht erläutern und geordnet an den Betrieb übergeben'],
          ],
        },
      },
      {
        heading: 'Der betriebliche Nutzen',
        paragraphs: ['Zu jedem Projekt gehört ein begründeter Nutzen. Dieser muss nicht ausschließlich eine direkte Kosteneinsparung sein, sollte aber zur Ausgangssituation und zum Projektziel passen und soweit möglich messbar werden.'],
        bullets: [
          'Arbeitszeit, Betriebs- oder Lizenzkosten reduzieren',
          'Leistung, Verfügbarkeit oder benötigte Verarbeitungsgeschwindigkeit verbessern',
          'Fehleranfälligkeit, manuelle Nacharbeit oder Ausfallrisiken verringern',
          'IT-Sicherheit, Datenschutz, Wiederherstellbarkeit oder Nachvollziehbarkeit erhöhen',
          'Administration standardisieren oder bisher gebundene Beschäftigte entlasten',
          'notwendige Migrationen, Herstellerwechsel oder vorgeschriebene Systemumstellungen sicher umsetzen',
        ],
      },
      {
        heading: 'Mögliche Themenfelder',
        paragraphs: ['Die folgenden Felder dienen als Orientierung. Ein Produktname allein macht noch kein Projekt aus. Entscheidend sind der konkrete betriebliche Auftrag, eine angemessene Komplexität und erkennbare eigene Entscheidungen. Die Machbarkeit muss immer mit dem Betrieb und den regionalen IHK-Vorgaben geprüft werden.'],
        table: {
          headers: ['Themenfeld', 'Beispiele für betriebliche Aufgaben'],
          rows: [
            ['Netzwerk', 'Standorte koppeln, Netzwerk segmentieren, WLAN-Zugang planen, IP-Adressmanagement oder Monitoring einführen'],
            ['Server und Infrastruktur', 'Verzeichnis-, Datei-, Druck-, DNS-, Proxy-, Update- oder Softwareverteilungsdienste bereitstellen beziehungsweise modernisieren'],
            ['Virtualisierung und Storage', 'Virtuelle Infrastruktur erweitern, Workloads migrieren, Hochverfügbarkeit planen oder SAN/NAS einbinden'],
            ['IT-Sicherheit', 'VPN, PKI, zentrale Authentifizierung, Firewall/DMZ, Verschlüsselung, Schwachstellen- oder Sicherheitsmonitoring umsetzen'],
            ['Betrieb und Verwaltung', 'Inventarisierung, Konfigurationsmanagement, Incident-Management, Backup oder zentrale Überwachung einführen'],
            ['Cloud und hybride Systeme', 'Cloud-Backup, Identitätsdienste oder hybride Dienste sicher in vorhandene Prozesse integrieren'],
            ['Kommunikation', 'VoIP- oder andere Kommunikationsdienste modernisieren und in Netzwerk, Identität und Betrieb einbinden'],
          ],
        },
      },
      {
        heading: 'Praktikumsaufgaben sinnvoll dokumentieren',
        paragraphs: ['Kurze, regelmäßige Aufzeichnungen helfen später bei Projektfindung, Antrag und Dokumentation. Vertrauliche Betriebsdaten, Zugangsdaten und personenbezogene Informationen gehören dabei nicht in private Notizen.'],
        bullets: [
          'Datum, Aufgabe, Ziel und beteiligte Systeme festhalten',
          'eigene Tätigkeit von Beobachtung oder Unterstützung anderer unterscheiden',
          'Entscheidungen, Probleme, Lösungen und Testergebnisse knapp dokumentieren',
          'offene Fragen frühzeitig mit der Betreuung klären',
          'mögliche Projektideen mit Nutzen, Umfang, Risiken und benötigten Freigaben sammeln',
        ],
      },
    ],
    notes: [
      'Die Projektzeit wurde an der geltenden Fachinformatikerausbildungsverordnung geprüft: Für Systemintegration sind Projektarbeit und Dokumentation zusammen auf höchstens 40 Stunden begrenzt.',
      'Ältere produktbezogene Themenbeispiele wurden technologieoffen eingeordnet, damit der Lerninhalt auch bei Produkt- und Versionswechseln nutzbar bleibt.',
      'Das Praktikum und die betriebliche Projektarbeit werden getrennt betrachtet: Das Praktikum schafft Erfahrung und Projektzugang, das Prüfungsprojekt bleibt ein genehmigungspflichtiger betrieblicher Auftrag.',
    ],
    sources: [
      { label: 'Fachinformatikerausbildungsverordnung - § 20 Systemintegration', url: 'https://www.gesetze-im-internet.de/fiausbv/__20.html' },
      { label: 'IHK Nord Westfalen - Handreichung zur betrieblichen Projektarbeit Systemintegration', url: 'https://www.ihk.de/nordwestfalen/bildung/ausbildung/ausbildungsberufe-a-z/handreichung-fachinformatiker-systemintegration-6717602' },
    ],
  },
  projektantrag: {
    reviewedOn: '8. September 2026',
    intro: 'Der Projektantrag beschreibt, welches reale betriebliche Problem gelöst werden soll, welchen eigenen Anteil der Prüfling übernimmt und wie das Vorhaben innerhalb des zulässigen Zeitrahmens geplant wird. Er ist keine vorweggenommene Projektdokumentation, muss dem Prüfungsausschuss aber bereits eine klare Beurteilung von Berufsbezug, Komplexität, Vorgehen und Machbarkeit ermöglichen.',
    sections: [
      {
        heading: 'FISI-Projektideen vom Produkt zur bewertbaren Aufgabe entwickeln',
        paragraphs: [
          'Ein Projektthema wird nicht allein dadurch geeignet, dass eine anspruchsvolle Technik eingesetzt wird. Bewertbar wird es, wenn ein realer betrieblicher Bedarf mehrere eigene Entscheidungen erfordert und das Ergebnis als integrierter, sicher betreibbarer Service übergeben wird. Der Antrag beschreibt daher nicht „Installation von Produkt X“, sondern die Veränderung eines Systemzusammenhangs.',
          'Die 40 Stunden umfassen beim FISI die betriebliche Projektarbeit einschließlich der Dokumentation mit praxisbezogenen Unterlagen. Der Umfang zwingt zu einer klaren Abgrenzung: Ein Standort, ein Dienst oder ein definierter Migrationsabschnitt kann passend sein; die vollständige Erneuerung einer Unternehmens-IT ist es regelmäßig nicht.',
        ],
        table: {
          headers: ['Zu allgemein oder ausführungsorientiert', 'Als FISI-Projekt sinnvoll konkretisiert'],
          rows: [
            ['„Firewall installieren“', 'Segmentierung eines Verwaltungsnetzes mit Schutzbedarfsanalyse, Variantenvergleich, Regelkonzept, Migration, Tests und Übergabe'],
            ['„Server migrieren“', 'Ablösung eines Dateidienstes mit Kapazitätsanalyse, Berechtigungskonzept, Migrations- und Rückfallplan sowie Abnahmetests'],
            ['„WLAN einrichten“', 'Planung eines getrennten Mitarbeiter- und Gast-WLANs mit Ausleuchtung, Authentisierung, Netztrennung, Datenschutz und Monitoring'],
            ['„Backup einführen“', 'Entwicklung und Umsetzung eines Sicherungs- und Wiederherstellungskonzepts mit RPO/RTO, Variantenvergleich und Restore-Test'],
            ['„Monitoring aufsetzen“', 'Einführung einer zentralen Überwachung mit Servicezielen, Alarmwegen, Rollen, Pilotierung und Betriebsübergabe'],
          ],
        },
      },
      {
        heading: 'Einstiegsvoraussetzungen und Zuständigkeit',
        paragraphs: [
          'Das Abschlussprojekt wird im Praktikums- beziehungsweise Ausbildungsbetrieb durchgeführt. Deshalb sollten Projektmöglichkeiten frühzeitig mit der betrieblichen Betreuung besprochen werden. Der Betrieb muss ein reales Einsatzgebiet bieten, die notwendigen Arbeitsmittel bereitstellen und die Durchführung im betrieblichen Umfeld ermöglichen.',
          'Maßgeblich sind immer die Vorgaben der zuständigen regionalen IHK. Formulare, Portalablauf, Einreichungsfristen, Bearbeitungszeitraum und geforderte Anlagen können sich unterscheiden. Nach der Prüfungsanmeldung werden die verbindlichen Informationen in der Regel über das jeweilige IHK-Portal oder durch den zuständigen Standort bereitgestellt.',
        ],
        timeline: [
          { label: '1. Zuständige IHK klären', text: 'Portal, Merkblätter, Antragsformular, Bewertungsmaßstab und verbindliche Termine prüfen.' },
          { label: '2. Projekt mit dem Betrieb abstimmen', text: 'Realen Bedarf, Ansprechpartner, Ausstattung, Berechtigungen und möglichen Durchführungszeitraum klären.' },
          { label: '3. Antrag entwerfen', text: 'Projektbezeichnung, Ausgangssituation, Ziel, eigener Anteil, Schnittstellen und Zeitplanung ausarbeiten.' },
          { label: '4. Antrag prüfen lassen', text: 'Betriebliche Betreuung und eine fachkundige, projektfremde Person auf Verständlichkeit prüfen lassen.' },
          { label: '5. Fristgerecht einreichen', text: 'Vollständigkeit kontrollieren, vorgeschriebenes Portal beziehungsweise Formular verwenden und Eingangsstatus sichern.' },
          { label: '6. Entscheidung beachten', text: 'Erst nach Genehmigung und innerhalb des freigegebenen Zeitraums durchführen; Auflagen oder Ablehnungsgründe vollständig auswerten.' },
          { label: '7. Dokumentation abgeben', text: 'Format, Uploadweg sowie Datum und Uhrzeit der zuständigen IHK verbindlich einhalten.' },
        ],
      },
      {
        heading: 'Projektmanagement: das Modell der vollständigen Handlung',
        paragraphs: [
          'Das Modell der vollständigen Handlung strukturiert den gesamten Arbeitsprozess. Die sechs Schritte müssen im Projekt nicht gleich lang sein, aber fachlich erkennbar und durch geeignete Unterlagen nachvollziehbar werden. Zu jeder wesentlichen Entscheidung gehört die Frage: Warum wurde diese Vorgehensweise gewählt und welche Alternative wurde verworfen?',
          'Die Phasen sind nicht nur Überschriften für die Dokumentation. Sie beschreiben tatsächliche Tätigkeiten, aus denen beispielsweise Gesprächsnotizen, Anforderungsunterlagen, Variantenvergleiche, Pläne, Testprotokolle, Abnahmeunterlagen und eine Abschlussbewertung entstehen.',
        ],
        image: {
          src: '/images/project/vollstaendige-handlung.svg',
          alt: 'Sechs Schritte der vollständigen Handlung vom Informieren bis zum Bewerten',
          caption: 'Informieren, planen, entscheiden, ausführen, kontrollieren und bewerten bilden einen nachvollziehbaren Arbeitsprozess. Erkenntnisse aus der Bewertung fließen in spätere Vorhaben ein.',
        },
        table: {
          headers: ['Schritt', 'Leitfrage', 'Mögliche Nachweise'],
          rows: [
            ['Informieren', 'Was soll getan werden und welche Anforderungen gelten?', 'Projektstartgespräch, Ist-Analyse, Lastenheft, Ziel- und Schnittstellenklärung'],
            ['Planen', 'Wie kann der Auftrag umgesetzt werden?', 'Soll-Konzept, Pflichtenheft, Varianten, Ressourcen-, Termin-, Kosten- und Risikoplanung'],
            ['Entscheiden', 'Welche Lösung wird aus welchen Gründen gewählt?', 'Nutzwert- oder Kostenvergleich, Entscheidungsmatrix, Freigabe beziehungsweise Gesprächsprotokoll'],
            ['Ausführen', 'Wie wird die gewählte Lösung fachgerecht umgesetzt?', 'Arbeitsnachweise, Konfiguration, Änderungs- und Kundendokumentation'],
            ['Kontrollieren', 'Entspricht das Ergebnis den Anforderungen?', 'Testfälle, Testprotokolle, Soll-Ist-Vergleich, Fehler- und Abnahmeprotokoll'],
            ['Bewerten', 'Was wurde erreicht und was lässt sich verbessern?', 'Zielbewertung, Wirtschaftlichkeitsbetrachtung, Projektabschlussgespräch und Lessons Learned'],
          ],
        },
      },
      {
        heading: 'Ein geeignetes Projekt abgrenzen',
        paragraphs: [
          'Für die Fachrichtung Systemintegration muss das Projekt einen komplexen IT-Systemzusammenhang betreffen. Geeignet sind beispielsweise das Realisieren oder Anpassen eines Systems sowie das Erweitern eines Gesamtsystems durch neue Komponenten. Anforderungsanalyse, Planung, technische und wirtschaftliche Entscheidungen, Inbetriebnahme und Übergabe müssen zum eigenen Auftrag gehören.',
          'Eine reine Installation nach vorgegebener Schrittfolge besitzt häufig zu wenig eigenen Entscheidungsanteil. Auch eine Migration kann geeignet sein, wenn sie um Analyse, Variantenentscheidung, Testkonzept, Rückfallplanung, Sicherheits- und Wirtschaftlichkeitsbetrachtung sowie eine geregelte Übergabe ergänzt wird. Ein Pflichtenheft kann dabei die Verbindung zwischen Anforderungen, Umsetzung, Tests und Dokumentation herstellen.',
        ],
        bullets: [
          'Projektbezeichnung nennt Tätigkeit und Gegenstand, nicht nur einen Produktnamen.',
          'Ausgangssituation erklärt das konkrete betriebliche Problem und die betroffenen Bereiche.',
          'Projektziel ist erreichbar, berufsbezogen, messbar und nach Projektende überprüfbar.',
          'Eigener Anteil und Schnittstellen zu Betrieb, Kunden, Dienstleistern oder anderen Teilprojekten sind eindeutig.',
          'Technische, wirtschaftliche, organisatorische und sicherheitsbezogene Anforderungen werden berücksichtigt.',
          'Das Projekt ist realistisch, praxisnah, vollständig dokumentierbar und innerhalb der zulässigen Zeit durchführbar.',
        ],
      },
      {
        heading: 'Grundgerüst des Projektantrags',
        table: {
          headers: ['Antragsbereich', 'Was er verständlich beantworten muss'],
          rows: [
            ['Projekttitel', 'Welche eigene Tätigkeit wird an welchem System oder Prozess durchgeführt?'],
            ['Kurzbeschreibung', 'Worum geht es, ohne den Antrag mit technischen Einzelheiten oder Wiederholungen zu überladen?'],
            ['Projektumfeld', 'Wer ist Auftraggeber, wo findet das Projekt statt und welche Systeme oder Beteiligten bilden den Rahmen?'],
            ['Ist-Zustand', 'Welches Problem, welcher Bedarf oder welche Einschränkung besteht vor Projektbeginn?'],
            ['Soll-Zustand und Ziele', 'Was soll verbessert werden und woran lässt sich die Zielerreichung später belegen?'],
            ['Eigene Tätigkeiten', 'Welche Analysen, Planungen, Entscheidungen, Umsetzungen und Prüfungen führt der Prüfling selbst durch?'],
            ['Abgrenzung', 'Was ist nicht Teil des Projekts und welche Übergabe- beziehungsweise Übernahmepunkte bestehen?'],
            ['Wirtschaftlichkeit', 'Welcher betriebliche Nutzen entsteht und wie werden Kosten oder Alternativen verglichen?'],
            ['Qualitätssicherung', 'Welche Testfälle, Abnahmekriterien und Nachweise prüfen die erfolgreiche Umsetzung?'],
            ['Zeitplanung', 'Wie verteilen sich die nachvollziehbaren Tätigkeiten auf Projektphasen und Teilaufgaben?'],
            ['Dokumentation und Hilfsmittel', 'Welche praxisbezogenen Unterlagen, Werkzeuge und Dokumentationsformen werden verwendet?'],
          ],
        },
      },
      {
        heading: 'Zeitplanung nachvollziehbar aufbauen',
        paragraphs: [
          'Für Fachinformatikerinnen und Fachinformatiker der Fachrichtung Systemintegration dürfen Projektarbeit und Dokumentation zusammen höchstens 40 Stunden beanspruchen. Die Zeitplanung muss die eigenen Tätigkeiten abbilden und rechnerisch vollständig sein. Große, unspezifische Stundenblöcke erschweren die Bewertung und sollten in aussagekräftige Teilaufgaben zerlegt werden.',
          'Planungs-, Entscheidungs-, Ressourcen-, Kosten-, Risiko-, Test-, Übergabe- und Dokumentationsanteile dürfen nicht fehlen. Tests sind fachliche Projektarbeit: Testfälle müssen aus den Anforderungen abgeleitet, durchgeführt und protokolliert werden. Der konkrete Umfang einzelner Blöcke richtet sich nach dem Projekt und den Vorgaben der zuständigen IHK; starre Musterwerte sind keine allgemeingültige Vorgabe.',
        ],
        table: {
          headers: ['Phase', 'Typische Tätigkeiten'],
          rows: [
            ['Analyse', 'Projektstart, Ist-Aufnahme, Anforderungen, Ziele, Risiken und Schnittstellen'],
            ['Planung und Entscheidung', 'Soll-Konzept, Varianten, Wirtschaftlichkeit, Ressourcen, Termine und begründete Auswahl'],
            ['Durchführung', 'Technische Umsetzung, Konfiguration, Integration und laufende Arbeitsnachweise'],
            ['Kontrolle', 'Testvorbereitung, Testdurchführung, Fehlerkorrektur und Soll-Ist-Vergleich'],
            ['Abschluss', 'Übergabe, Abnahme, Kundendokumentation, Bewertung und Projektdokumentation'],
          ],
        },
      },
      {
        heading: 'Qualitätsprüfung vor der Abgabe',
        bullets: [
          'Ausschließlich das Formular beziehungsweise Portal der zuständigen IHK verwenden.',
          'Alle Pflichtfelder, Daten, Bestätigungen und betrieblichen Ansprechpartner vollständig angeben.',
          'Überschriften und Eingabefelder zuerst vollständig sichten und Inhalte ohne unnötige Dopplungen zuordnen.',
          'Kurze, eindeutige Sätze verwenden und nur projektbezogene Informationen aufnehmen.',
          'Berufsbezug, angemessenes Niveau, betriebliche Verankerung und eigener Anteil müssen ohne Vermutungen erkennbar sein.',
          'Projektziel, Nutzen, Übergabe und Abnahmekriterien müssen messbar beziehungsweise prüfbar sein.',
          'Stundenplanung addieren und auf vollständige Phasen, realistische Dauer sowie nachvollziehbare Teilaufgaben prüfen.',
          'Eine projektfremde Person soll nach dem Lesen erklären können, was vorher besteht, was verändert wird und was der Prüfling selbst tut.',
        ],
      },
      {
        heading: 'Wenn der Projektantrag abgelehnt wurde',
        paragraphs: [
          'Eine Ablehnung bedeutet nicht automatisch, dass das gesamte Thema ungeeignet ist. Zuerst werden Entscheidung, Hinweise und gegebenenfalls Auflagen des Prüfungsausschusses vollständig gelesen. Anschließend wird gezielt die beanstandete Stelle überarbeitet; allgemeine Best-Practice-Hinweise ersetzen dabei nicht die konkrete Rückmeldung der IHK.',
        ],
        timeline: [
          { label: '1. Rückmeldung auswerten', text: 'Ablehnungsgrund in konkrete Anforderungen übersetzen und bei Unklarheiten den vorgesehenen IHK-Kontaktweg nutzen.' },
          { label: '2. Thema und Tätigkeit schärfen', text: 'Projektbezeichnung so formulieren, dass Handlung, Systembezug und Berufsbild erkennbar werden.' },
          { label: '3. Ziel messbar machen', text: 'Zielkriterien ergänzen, die durch Tests, Soll-Ist-Vergleich oder Abnahme nachgewiesen werden können.' },
          { label: '4. Eigenen Anteil erläutern', text: 'Nicht nur den späteren Systemzustand beschreiben, sondern Analyse, Entscheidung, Umsetzung und Prüfung des Teilnehmenden.' },
          { label: '5. Zeitplanung überarbeiten', text: 'Unklare Blöcke aufteilen, fehlende Phasen ergänzen und Dokumentations- sowie Testaufwand realistisch einplanen.' },
          { label: '6. Erneut gegenlesen', text: 'Überarbeitete Fassung mit betrieblicher und fachlicher Betreuung prüfen und fristgerecht neu einreichen.' },
        ],
      },
      {
        heading: 'IBB-interne Projektbegleitung',
        paragraphs: ['Neben der betrieblichen Betreuung können Fragen zur Projektvorbereitung über die fachlichen Ansprechpartner der IBB US geklärt werden. Die ILIAS-Benutzernamen stehen in Klammern. Für verbindliche Prüfungsentscheidungen und regionale Vorgaben bleibt die zuständige IHK maßgeblich.'],
        table: {
          headers: ['Ansprechpartner', 'ILIAS', 'Zuständigkeit'],
          rows: [
            ['Sebastian Regenberg', 'sregenberg', 'Anwendungsentwicklung sowie Daten- und Prozessanalyse'],
            ['Mark Kevin Braun', 'mabraun', 'Systemintegration'],
            ['Bernd Weißflog', 'beweissflog', 'Systemintegration'],
            ['Erik Fries', 'efries', 'Allgemeine Projektfragen'],
            ['Tomas Krenz', '—', 'Allgemeine Projektfragen'],
          ],
        },
      },
    ],
    notes: [
      'Feste Einreichungsmonate und pauschale Bearbeitungszeiträume wurden nicht als allgemeingültig übernommen, da regionale IHK-Termine und Verfahren Vorrang haben.',
      'Die Höchstdauer von 40 Stunden einschließlich Dokumentation entspricht der geltenden Fachinformatikerausbildungsverordnung für Systemintegration.',
      'Ältere Produktversionen des Musterantrags dienen ausschließlich als Beispiel für die Antragsstruktur und nicht als aktuelle technische Empfehlung.',
      'Die IBB-Ansprechpartner und ILIAS-Namen sind interne Unterstützungsangaben; verbindliche Genehmigungen trifft ausschließlich der zuständige IHK-Prüfungsausschuss.',
    ],
    sources: [
      { label: 'Fachinformatikerausbildungsverordnung - § 20 Systemintegration', url: 'https://www.gesetze-im-internet.de/fiausbv/__20.html' },
      { label: 'IHK Nord Westfalen - Handreichung zur betrieblichen Projektarbeit Systemintegration', url: 'https://www.ihk.de/nordwestfalen/bildung/ausbildung/ausbildungsberufe-a-z/handreichung-fachinformatiker-systemintegration-6717602' },
    ],
  },
}
