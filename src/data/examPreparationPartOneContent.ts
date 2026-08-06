import type { ReviewedLessonContent } from '@/data/hardwareContent'

export const partOneContent: Record<string, ReviewedLessonContent> = {
  kundenbedarfe: {
    reviewedOn: '5. August 2026',
    intro: 'Vor der Auswahl einer IT-Lösung muss geklärt werden, wer den Arbeitsplatz nutzt, welche Aufgaben damit erledigt werden und welche betrieblichen Rahmenbedingungen gelten. Eine saubere Bedarfsanalyse übersetzt diese Informationen in nachvollziehbare Anforderungen und bildet damit die Grundlage für Beratung, Angebot und spätere Abnahme.',
    sections: [
      {
        heading: 'Markt, Zielgruppe und konkrete Kundensituation unterscheiden',
        paragraphs: [
          'Eine Marktbetrachtung beschreibt das Umfeld, in dem Anbieter und Nachfragende zusammentreffen. In Prüfungsaufgaben können dafür Marktformen wie Monopol, Oligopol und Polypol sowie der Käufer- und Verkäufermarkt relevant sein. Für die eigentliche Arbeitsplatzplanung ist anschließend die Zielgruppe entscheidend: Ein Büroarbeitsplatz, ein Entwicklungsplatz und ein mobiler Außendienstplatz stellen unterschiedliche Anforderungen.',
          'Die Zielgruppe beschreibt eine Gruppe mit ähnlichen Merkmalen. Der konkrete Kundenbedarf entsteht dagegen aus einer bestimmten Arbeitssituation. Alter oder Berufsbezeichnung allein reichen deshalb nicht aus; maßgeblich sind Aufgaben, Arbeitsabläufe, vorhandene Systeme, Kenntnisse und Einschränkungen.',
        ],
        table: { headers: ['Begriff', 'Bedeutung für die Aufgabe'], rows: [
          ['Markt', 'Angebot, Nachfrage, Wettbewerb, Preise und Konditionen einordnen'],
          ['Zielgruppe', 'Personengruppe mit vergleichbaren Anforderungen abgrenzen'],
          ['Bedarf', 'Benötigte Funktionen und Rahmenbedingungen feststellen'],
          ['Anforderung', 'Bedarf eindeutig, prüfbar und lösungsneutral formulieren'],
        ] },
      },
      {
        heading: 'Bedarf systematisch ermitteln',
        paragraphs: ['Die Bedarfsermittlung beginnt mit offenen Fragen und wird anschließend durch gezielte Rückfragen konkretisiert. Neben einer Kundenbefragung dürfen vorhandene Daten ausgewertet werden, zum Beispiel Gerätebestand, Benutzerzahlen, Anwendungen, Störungsmeldungen oder Anforderungen an Büroarbeitsplätze.'],
        timeline: [
          { label: '1. Ausgangssituation', text: 'Wer arbeitet wo, mit welchen Aufgaben und mit welcher vorhandenen Ausstattung?' },
          { label: '2. Anforderungen', text: 'Welche Anwendungen, Daten, Schnittstellen, Leistungswerte und Sicherheitsvorgaben werden benötigt?' },
          { label: '3. Rahmenbedingungen', text: 'Budget, Termin, Ergonomie, Barrierefreiheit, Datenschutz und betriebliche Standards festhalten.' },
          { label: '4. Priorisierung', text: 'Muss-Anforderungen von sinnvollen Ergänzungen und bloßen Wünschen trennen.' },
          { label: '5. Bestätigung', text: 'Ergebnisse zusammenfassen und vom Kunden bestätigen lassen, bevor eine Lösung ausgewählt wird.' },
        ],
      },
      {
        heading: 'Funktionale und nichtfunktionale Anforderungen',
        paragraphs: ['Funktionale Anforderungen beschreiben, was die Lösung leisten muss. Nichtfunktionale Anforderungen legen fest, unter welchen Qualitäts- und Rahmenbedingungen dies geschehen soll. Beide Arten müssen möglichst messbar formuliert werden.'],
        table: { headers: ['Art', 'Unklare Aussage', 'Prüfbare Formulierung'], rows: [
          ['Funktional', 'Der Arbeitsplatz braucht Videokonferenzen.', 'Kamera, Mikrofon und die betriebliche Konferenzsoftware müssen nutzbar sein.'],
          ['Nichtfunktional', 'Der Rechner soll schnell sein.', 'Die freigegebene Fachanwendung muss innerhalb der vorgegebenen Reaktionszeit starten.'],
          ['Rahmenbedingung', 'Das Gerät darf nicht zu teuer sein.', 'Das festgelegte Gesamtbudget einschließlich Zubehör und Lizenzkosten ist einzuhalten.'],
        ] },
      },
      {
        heading: 'Zielgruppengerecht beraten und kommunizieren',
        paragraphs: [
          'Eine Beratung ist zielgruppengerecht, wenn Sprache, Detailtiefe und Darstellung zum Gegenüber passen. Fachbegriffe werden erklärt; technische Eigenschaften werden mit dem Nutzen für den Arbeitsablauf verbunden. Rückfragen und eine kurze Zusammenfassung helfen, Missverständnisse früh zu erkennen.',
          'Beim Sender-Empfänger-Modell kann eine Nachricht durch unklare Begriffe, Vorwissen oder die Übertragungssituation verändert verstanden werden. Das Vier-Ohren-Modell unterscheidet Sachinhalt, Selbstoffenbarung, Beziehung und Appell. In der Prüfung ist weniger das Auswendiglernen der Modelle entscheidend als ihre Anwendung auf eine konkrete Gesprächssituation.',
        ],
        bullets: ['offene Fragen einsetzen, um Aufgaben und Probleme zu erfassen', 'geschlossene Fragen verwenden, um konkrete Angaben zu bestätigen', 'Annahmen kenntlich machen und nicht als feststehenden Bedarf behandeln', 'deutsche und englische Fachbegriffe sicher zuordnen', 'Ergebnisse adressatengerecht zusammenfassen und präsentieren'],
      },
      {
        heading: 'Informationen und Angebote beurteilen',
        paragraphs: [
          'Für eine Empfehlung werden technische und kaufmännische Informationen aus geeigneten Quellen zusammengeführt. Dazu gehören Herstellerunterlagen, Leistungsbeschreibungen, Lizenzbedingungen, Serviceangaben sowie Preise und Konditionen. Angebote sind nur vergleichbar, wenn sie dieselben Anforderungen und denselben Leistungsumfang abdecken.',
          'Marketing beschreibt die Ausrichtung von Leistungen auf Markt und Zielgruppe. Der Vertrieb bringt die Leistung zum Kunden, direkt durch den Anbieter oder indirekt über Handelspartner. Für die Bedarfsanalyse genügt diese Einordnung; im Mittelpunkt bleibt eine fachlich begründete und nicht werbliche Empfehlung.',
        ],
      },
      {
        heading: 'Typischer Lösungsweg in der Prüfung',
        bullets: ['Auftrag und Kundensituation vollständig lesen.', 'Anforderungen, Wünsche und Randbedingungen getrennt notieren.', 'Fehlende Informationen erkennen und passende Rückfragen formulieren.', 'Anforderungen priorisieren und in prüfbare Kriterien übersetzen.', 'Erst danach Produkte oder Lösungsvarianten vergleichen.', 'Entscheidung mit Bedarf, Wirtschaftlichkeit und Rahmenbedingungen begründen.'],
      },
    ],
    notes: ['Der Inhalt folgt dem Themenkreis „Informieren und Beraten von Kunden und Kundinnen“ des ZPA-Prüfungskatalogs für AP1.', 'Marketing und Vertrieb sind bewusst auf die für eine Bedarfsanalyse notwendige Einordnung begrenzt.'],
    sources: [],
  },
  'hard-und-software': {
    reviewedOn: '5. August 2026',
    intro: 'Aus den bestätigten Anforderungen wird eine passende Kombination aus Hardware, Software und Dienstleistungen ausgewählt. In der Prüfung zählt nicht die teuerste Lösung, sondern eine nachvollziehbare Entscheidung, die Leistungsfähigkeit, Wirtschaftlichkeit, Nutzungsdauer, Barrierefreiheit und betriebliche Vorgaben gemeinsam berücksichtigt.',
    sections: [
      { heading: 'IT-Systeme bedarfsgerecht zuordnen', paragraphs: ['Je nach Einsatz kommen Desktop-PC, Notebook, Thin Client, Tablet oder ein virtueller Desktop infrage. Hinzu kommen Peripherie, Netzwerkzugang, Betriebssystem, Anwendungen und gegebenenfalls Cloud-Dienste. Die Auswahl beginnt immer beim Einsatzzweck und nicht bei einem einzelnen Produktmerkmal.'], table: { headers: ['Einsatz', 'Typische Kriterien'], rows: [
        ['Stationärer Büroplatz', 'Ergonomie, leiser Betrieb, mehrere Bildschirme, standardisierte Verwaltung'],
        ['Mobiler Arbeitsplatz', 'Akkulaufzeit, Gewicht, Docking, WLAN, Geräteschutz'],
        ['Entwicklung oder Medien', 'CPU-/GPU-Leistung, Arbeitsspeicher, Datenträger, benötigte Schnittstellen'],
        ['Thin Client / VDI', 'Netzabhängigkeit, zentrale Bereitstellung, Peripherieunterstützung, Lizenzierung'],
      ] } },
      { heading: 'Leistungsfähigkeit sinnvoll bemessen', paragraphs: ['Kenngrößen werden im Zusammenhang bewertet: CPU, RAM, Massenspeicher, Grafik, Netzwerk und Peripherie müssen zur Anwendung passen. Überdimensionierung erhöht Anschaffungs- und Energiekosten, Unterdimensionierung beeinträchtigt Arbeitsabläufe und Nutzungsdauer. Auch Übertragungsraten, Datenmengen, Stromverbrauch und Wirkungsgrad können Gegenstand von Berechnungen sein.'], bullets: ['Mindest- und empfohlene Systemanforderungen unterscheiden', 'Engpässe des gesamten Systems statt einzelner Spitzenwerte betrachten', 'Erweiterbarkeit und erwartete Nutzungsdauer einplanen', 'Barrierefreiheit und ergonomische Anpassungen berücksichtigen'] },
      { heading: 'Software und Lizenzmodell auswählen', paragraphs: ['Bei Software werden Funktionsumfang, Kompatibilität, Wartbarkeit, Schnittstellen und Support geprüft. Standard- und Individualsoftware, Open Source und proprietäre Software sowie lokale Installation und Cloud-Dienst sind keine pauschalen Qualitätsstufen, sondern unterschiedliche Bereitstellungsmodelle.', 'Lizenzbedingungen bestimmen, wer die Software auf welchen Geräten und in welchem Umfang verwenden darf. Begriffe wie EULA, OEM, GNU-Lizenzen oder Pay-per-Use müssen im jeweiligen Sachverhalt eingeordnet werden.'], table: { headers: ['Kriterium', 'Prüffrage'], rows: [
        ['Funktion', 'Deckt die Software alle Muss-Anforderungen ab?'],
        ['Integration', 'Passt sie zu Betriebssystem, Datenformaten und vorhandenen Schnittstellen?'],
        ['Lizenz', 'Sind Nutzerzahl, Gerätezahl und Nutzungsart abgedeckt?'],
        ['Betrieb', 'Wer übernimmt Updates, Datensicherung, Support und Verfügbarkeit?'],
      ] } },
      { heading: 'Wirtschaftlichkeit und Nachhaltigkeit vergleichen', paragraphs: ['Neben dem Kaufpreis gehören laufende Lizenz-, Betriebs-, Energie-, Support- und Finanzierungskosten in den Vergleich. Bei gleicher Eignung kann ein Preisvergleich genügen; bei unterschiedlich gewichteten Kriterien ist eine Nutzwertanalyse geeignet. Ökologische Aspekte umfassen insbesondere Energieverbrauch, Reparierbarkeit, Nutzungsdauer und Recyclingfähigkeit.'], bullets: ['Anschaffungskosten und laufende Kosten getrennt ausweisen', 'Kauf, Leasing, Finanzierung und nutzungsabhängige Modelle vergleichbar machen', 'qualitative Kriterien nicht ohne Begründung in Geldwerte umwandeln', 'Wertschöpfung und Nutzen der Lösung dem Aufwand gegenüberstellen'] },
      { heading: 'Beschaffung einleiten', timeline: [
        { label: '1. Kriterien festlegen', text: 'Muss-Anforderungen, Bewertungskriterien, Menge, Termin und Budget dokumentieren.' },
        { label: '2. Angebote einholen', text: 'Vergleichbaren Leistungsumfang einschließlich Zubehör, Lizenzen und Service anfragen.' },
        { label: '3. Angebote prüfen', text: 'Spezifikationen, Konditionen, Lieferzeit, Gewährleistung und Folgekosten vergleichen.' },
        { label: '4. Auswahl begründen', text: 'Entscheidung auf Bedarf, Wirtschaftlichkeit und betriebliche Vorgaben zurückführen.' },
        { label: '5. Bestellung vorbereiten', text: 'Freigaben, Bestellweg und Dokumentation nach betrieblichem Prozess einhalten.' },
      ] },
    ],
    notes: ['Der Inhalt bündelt die ZPA-Themen zu marktgängigen IT-Systemen, Hardware- und Softwareauswahl, Lizenzierung, Wirtschaftlichkeit und Angebotsvergleich.', 'Technische Detailthemen werden über die bestehenden Grundlagen verlinkt und nicht vollständig wiederholt.'],
    sources: [],
  },
  'arbeitsplatz-konfigurieren': {
    reviewedOn: '5. August 2026',
    intro: 'Nach Beschaffung und Bereitstellung wird der IT-Arbeitsplatz nach einem dokumentierten Plan installiert, konfiguriert und geprüft. Dabei müssen technische Funktion, IT-Sicherheit, Datenschutz und Qualitätssicherung gemeinsam betrachtet werden.',
    sections: [
      { heading: 'Installation vorbereiten', paragraphs: ['Vor Beginn werden Soll-Konfiguration, benötigte Installationsmedien, Lizenzen, Zugangsdaten, Netzparameter und betriebliche Vorgaben geprüft. Bei bestehenden Geräten gehört eine Datensicherung beziehungsweise ein abgestimmter Rückfallweg zur Vorbereitung.'], bullets: ['Hardware auf Vollständigkeit und sichtbare Schäden prüfen', 'Firmware-, Betriebssystem- und Treibervorgaben festhalten', 'Partitionierung, Dateisystem und Netzwerkanbindung planen', 'Benutzer-, Rechte- und Softwarekonzept vorbereiten', 'Abnahmekriterien und Testfälle vor der Umsetzung festlegen'] },
      { heading: 'Arbeitsplatz konfigurieren', timeline: [
        { label: '1. Grundsystem', text: 'Hardware anschließen, BIOS/UEFI prüfen und Betriebssystem entsprechend den Vorgaben installieren.' },
        { label: '2. Netzwerk', text: 'IPv4/IPv6, DHCP oder feste Parameter, DNS, WLAN beziehungsweise LAN und gegebenenfalls VPN konfigurieren.' },
        { label: '3. Anwendungen', text: 'Freigegebene Software, Lizenzen, Updates und benötigte Datenzugriffe einrichten.' },
        { label: '4. Benutzerumgebung', text: 'Konten, Rechte, Drucker, Laufwerke, Ergonomie- und Barrierefreiheitsoptionen konfigurieren.' },
        { label: '5. Dokumentation', text: 'Abweichungen, eingesetzte Versionen und relevante Einstellungen nachvollziehbar festhalten.' },
      ] },
      { heading: 'IT-Sicherheit und Datenschutz umsetzen', paragraphs: ['Schutzmaßnahmen leiten sich aus Schutzbedarf, Risiken und betrieblichen Vorgaben ab. Die Schutzziele Vertraulichkeit, Integrität und Verfügbarkeit helfen bei der Begründung. Technische, organisatorische und personelle Maßnahmen ergänzen sich; ein einzelnes Sicherheitsprodukt genügt nicht.'], table: { headers: ['Bereich', 'Beispiele am Arbeitsplatz'], rows: [
        ['Zugang', 'individuelle Konten, angemessene Rechte, Mehrfaktor-Authentifizierung'],
        ['Systemschutz', 'Updates, Malware-Schutz, Firewall, abgesicherte Konfiguration'],
        ['Daten', 'Verschlüsselung, Backup, geregelte Ablage und Löschung'],
        ['Organisation', 'Richtlinien, Zuständigkeiten, Freigaben und Sensibilisierung'],
      ] } },
      { heading: 'Testen und Qualität sichern', paragraphs: ['Ein Testprotokoll verbindet Anforderung, Prüfschritt, erwartetes Ergebnis und tatsächliches Ergebnis. Neben einem Funktionstest gehören Sicherheits-, Rechte-, Netzwerk- und Wiederanlauftests dazu, soweit sie für den Arbeitsplatz vorgesehen sind. Mängel werden reproduzierbar beschrieben und nach der Behebung erneut geprüft.', 'Der PDCA-Zyklus ordnet Qualitätssicherung als Planen, Umsetzen, Prüfen und Verbessern. Zertifizierung oder eine Norm ersetzt dabei nicht den konkreten Nachweis, dass der eingerichtete Arbeitsplatz die vereinbarten Anforderungen erfüllt.'], table: { headers: ['Testfall', 'Erwarteter Nachweis'], rows: [
        ['Anmeldung', 'vorgesehener Benutzer erhält nur die freigegebenen Rechte'],
        ['Fachanwendung', 'Start, Kernfunktion und Datenzugriff funktionieren'],
        ['Netzwerk', 'erforderliche Ziele sind erreichbar; Namensauflösung funktioniert'],
        ['Sicherung', 'Sicherungsstatus und gegebenenfalls Wiederherstellung sind geprüft'],
      ] } },
      { heading: 'Fehler systematisch eingrenzen', bullets: ['Fehlerbild und Rahmenbedingungen aufnehmen', 'Soll- und Ist-Zustand vergleichen', 'eine begründete Hypothese bilden und gezielt prüfen', 'Änderungen einzeln durchführen und Wirkung kontrollieren', 'Ursache, Maßnahme und Ergebnis dokumentieren', 'bei Bedarf Rückfallweg nutzen oder gemäß Eskalationsweg weitergeben'] },
    ],
    notes: ['Der Inhalt konzentriert sich auf die AP1-Handlung „Arbeitsplatz konfigurieren und testen“ einschließlich Sicherheit, Datenschutz und Qualitätssicherung.', 'Programmier- und Datenbankthemen des allgemeinen Prüfungskatalogs werden hier nicht vertieft, da sie nicht den Schwerpunkt dieses Kapitels bilden.'],
    sources: [],
  },
  'nutzung-einweisen': {
    reviewedOn: '5. August 2026',
    intro: 'Eine Einweisung übergibt nicht nur ein Gerät, sondern befähigt die Nutzerinnen und Nutzer zum sicheren und zweckmäßigen Arbeiten. Umfang, Sprache und praktische Übungen richten sich nach Arbeitsplatz, Vorkenntnissen und vereinbarten Leistungen.',
    sections: [
      { heading: 'Einweisung planen', paragraphs: ['Aus Bedarfsanalyse, Leistungsbeschreibung und Testprotokoll wird abgeleitet, was gezeigt werden muss. Eine kurze Einweisung konzentriert sich auf typische Arbeitsabläufe, Sicherheitsregeln und bekannte Grenzen; sie ersetzt keine vollständige Produktschulung.'], bullets: ['Zielgruppe, Vorwissen und mögliche Barrieren berücksichtigen', 'Lern- beziehungsweise Handlungsziele festlegen', 'Reihenfolge vom alltäglichen Ablauf zu Ausnahmefällen wählen', 'Demonstration und eigenes Ausprobieren kombinieren', 'geeignete Kurzanleitung oder Kontaktdaten vorbereiten'] },
      { heading: 'Inhalte eines Arbeitsplatzes', table: { headers: ['Bereich', 'Mögliche Einweisung'], rows: [
        ['Start und Anmeldung', 'sicheres Anmelden, Sperren, Abmelden und Mehrfaktor-Verfahren'],
        ['Arbeitsablauf', 'Anwendungen öffnen, Daten speichern, Drucker und Freigaben verwenden'],
        ['Sicherheit', 'Phishing erkennen, Passwörter schützen, Updates und Warnmeldungen beachten'],
        ['Störungen', 'Fehler erfassen, keine unzulässigen Änderungen durchführen, Supportweg nutzen'],
        ['Ergonomie', 'Bildschirm, Eingabegeräte und Arbeitsplatz passend einstellen'],
      ] } },
      { heading: 'Verständlich erklären', paragraphs: ['Die Einweisung verwendet kurze, eindeutige Schritte und erklärt Fachbegriffe nur soweit nötig. Die Teach-back-Methode eignet sich zur Kontrolle: Die eingewiesene Person führt einen Ablauf selbst aus oder erklärt ihn mit eigenen Worten. So wird Verständnis geprüft, ohne lediglich nach „Alles verstanden?“ zu fragen.'], bullets: ['Nutzen und Handlung vor technischen Hintergrund stellen', 'pro Schritt nur eine wesentliche Handlung vermitteln', 'Rückfragen zulassen und Beobachtungen ernst nehmen', 'kritische Sicherheitsregeln ausdrücklich hervorheben', 'englische Oberflächenbegriffe bei Bedarf gemeinsam zuordnen'] },
      { heading: 'Veränderungen begleiten', paragraphs: ['Neue Systeme verändern häufig bekannte Arbeitsabläufe. Widerstand kann aus fehlenden Informationen, Wissenslücken, Zeitdruck oder Sorge vor Kompetenzverlust entstehen. Eine sachliche Einweisung zeigt Chancen und Grenzen, beteiligt Betroffene und nennt verlässliche Ansprechpartner.'], table: { headers: ['Reaktion', 'Sinnvolle Unterstützung'], rows: [
        ['Unsicherheit', 'Ablauf vormachen, üben lassen und Kurzanleitung bereitstellen'],
        ['Skepsis', 'Nutzen und Auswirkungen transparent erklären'],
        ['Wissenslücke', 'gezielte Schulung oder weiterführende Unterlage anbieten'],
        ['Fehlfunktion', 'nicht überreden, sondern dokumentieren und beheben beziehungsweise eskalieren'],
      ] } },
      { heading: 'Einweisung dokumentieren', paragraphs: ['Dokumentiert werden mindestens Gegenstand, Datum, Beteiligte, behandelte Inhalte und offene Punkte. Eine Unterschrift bestätigt die Durchführung, beweist aber nicht automatisch die technische Mangelfreiheit. Abnahme und Einweisung sind deshalb fachlich zu unterscheiden.'] },
    ],
    notes: ['Die Seite übernimmt die ZPA-Anforderung, Kunden und Kundinnen in Produkte und Dienstleistungen einzuweisen.', 'Change-Management wird auf die unmittelbar prüfungsrelevante Begleitung einer Arbeitsplatzumstellung begrenzt.'],
    sources: [],
  },
  'leistungserbringung': {
    reviewedOn: '5. August 2026',
    intro: 'Zum Auftragsabschluss wird geprüft, ob die vereinbarte Leistung vollständig, termingerecht und in der geforderten Qualität erbracht wurde. Abweichungen, Restarbeiten und die Übergabe werden nachvollziehbar dokumentiert.',
    sections: [
      { heading: 'Vertragliche und betriebliche Vorgaben prüfen', paragraphs: ['Maßgeblich sind Auftrag, Leistungsbeschreibung, Termine, Mengen, Qualitätskriterien und vereinbarte Serviceleistungen. Je nach Fall können Kauf-, Miet-, Leasing-, Werk-, Dienst-, Lizenz- oder Serviceverträge relevant sein. Für die Bewertung ist entscheidend, welche Leistung beziehungsweise welcher Erfolg tatsächlich geschuldet ist.'], table: { headers: ['Unterlage', 'Kontrollfrage'], rows: [
        ['Auftrag / Leistungsbeschreibung', 'Was wurde in welchem Umfang vereinbart?'],
        ['Termin- und Arbeitsplan', 'Wurde fristgerecht und in der vorgesehenen Reihenfolge gearbeitet?'],
        ['Testprotokoll', 'Sind die festgelegten Abnahmekriterien erfüllt?'],
        ['Lizenz- und Serviceangaben', 'Sind Nutzungsrechte, Support und Laufzeiten korrekt dokumentiert?'],
      ] } },
      { heading: 'Soll-Ist-Vergleich durchführen', paragraphs: ['Der Soll-Ist-Vergleich stellt jedem vereinbarten Kriterium das festgestellte Ergebnis gegenüber. Abweichungen werden nicht nur benannt, sondern nach Ursache, Auswirkung und notwendiger Maßnahme bewertet. Kosten und Zeiten müssen nachvollziehbar erfasst werden.'], timeline: [
        { label: '1. Soll festlegen', text: 'Vereinbarte Leistung und messbare Kriterien aus den Auftragsunterlagen übernehmen.' },
        { label: '2. Ist erfassen', text: 'Ergebnis durch Prüfung, Messung oder Dokumentenkontrolle feststellen.' },
        { label: '3. Abweichung bewerten', text: 'Auswirkung, Verantwortlichkeit und Handlungsbedarf klären.' },
        { label: '4. Maßnahme festlegen', text: 'Nachbesserung, Restarbeit, Freigabe oder Eskalation dokumentieren.' },
      ] },
      { heading: 'Mängel und Abnahme unterscheiden', paragraphs: ['Bei der Übergabe können Schlechtleistung, Falschlieferung oder Minderlieferung festgestellt werden. Ein Abnahmeprotokoll hält den geprüften Zustand, festgestellte Mängel, Vorbehalte und vereinbarte Fristen fest. Es sollte keine uneindeutigen Aussagen enthalten und nur tatsächlich geprüfte Punkte als erfüllt kennzeichnen.'], bullets: ['Schlechtleistung: Leistung ist vorhanden, erfüllt aber die vereinbarte Qualität nicht', 'Falschlieferung: eine andere als die vereinbarte Leistung wurde bereitgestellt', 'Minderlieferung: die vereinbarte Menge oder der Umfang wurde nicht vollständig erbracht', 'Restarbeit: noch ausstehende Tätigkeit mit Verantwortlichkeit und Termin festhalten'] },
      { heading: 'Leistung und Dokumentation übergeben', paragraphs: ['Zur Übergabe gehören je nach Auftrag System- und Konfigurationsdaten, Test- und Abnahmeprotokolle, Benutzerunterlagen, Lizenznachweise sowie Support- und Kontaktdaten. Passwörter und andere Geheimnisse werden nicht ungeschützt in allgemeine Dokumentationen übernommen.'], bullets: ['Dokumente vollständig und verständlich benennen', 'Änderungen gegenüber der Planung kenntlich machen', 'offene Punkte und Zuständigkeiten sichtbar festhalten', 'Übergabe und Einweisung getrennt, aber aufeinander abgestimmt dokumentieren'] },
      { heading: 'Auftrag abschließen und auswerten', paragraphs: ['Nach Abschluss werden Zeit- und Kostenwerte mit der Planung verglichen. Eine Nachkalkulation zeigt, ob die Leistung wirtschaftlich erbracht wurde. Lessons Learned halten übertragbare Erkenntnisse fest; sie sind keine Schuldzuweisung, sondern eine Grundlage für bessere Folgeaufträge.'], bullets: ['Zeit- und Kostenabweichungen begründen', 'wiederkehrende Fehler und erfolgreiche Maßnahmen festhalten', 'Dokumentation revisionssicher beziehungsweise nach betrieblicher Vorgabe ablegen', 'möglichen Folgeauftrag nur aus einem tatsächlich erkannten Bedarf ableiten'] },
    ],
    notes: ['Der Inhalt folgt dem ZPA-Themenkreis „Erbringen der Leistungen und Auftragsabschluss“ und den AP1-Handlungen Kontrolle, Protokollierung, Übergabe und Einweisung.', 'Vertragsarten werden nur soweit erläutert, wie sie für Leistungsumfang und Abnahme relevant sind.'],
    sources: [],
  },
}
