export type ContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  formulas?: { label: string; formula: string; example: string[] }[]
  timeline?: { label: string; text: string }[]
  table?: { headers: string[]; rows: string[][] }
  image?: { src: string; alt: string; caption: string }
  gallery?: { src: string; alt: string; caption: string }[]
}
export type ReviewedLessonContent = { reviewedOn: string; intro: string; sections: ContentSection[]; notes: string[]; sources: { label: string; url: string }[] }

export const hardwareContent: Record<string, ReviewedLessonContent> = {
  '1-grundlagen-rechentechnik-datenverarbeitung-1-1-rechentechnik-geschichte-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Die Geschichte der Rechentechnik reicht von einfachen Rechenhilfen über mechanische und elektromechanische Maschinen bis zu heutigen hochintegrierten Computersystemen. Viele Entwicklungen lösten ihre Vorgänger nicht schlagartig ab, sondern wurden über Jahre parallel eingesetzt.',
    sections: [
      { heading: 'Frühe Rechenhilfen und Zahlendarstellung', paragraphs: [
        'Der Abakus gehört zu den ältesten bekannten Rechenhilfen. Er speichert keine Programme, unterstützt aber das schnelle Addieren, Subtrahieren und weitere Rechenverfahren. Seine genaue Entstehungszeit lässt sich nicht auf ein einzelnes Jahr festlegen; frühe Formen sind bereits aus der Antike bekannt.',
        'Adam Ries (1492–1559) erklärte in seinen Rechenbüchern sowohl das Rechnen auf Linien als auch das schriftliche Rechnen mit indisch-arabischen Ziffern. Er führte das Dezimalsystem nicht in Deutschland ein, trug aber wesentlich zu seiner Verbreitung im Alltag bei.',
      ] },
      { heading: 'Mechanische Rechenmaschinen im 17. Jahrhundert', timeline: [
        { label: '1623', text: 'Wilhelm Schickard entwarf eine Rechenuhr mit Zahnrädern. Sie unterstützte Addition und Subtraktion; Multiplikation und Division wurden über Rechenstäbe und wiederholte Rechenschritte ausgeführt.' },
        { label: '1642', text: 'Blaise Pascal entwickelte die Pascaline. Sie addierte und subtrahierte Zahlen mithilfe gekoppelter Zählräder und automatischer Zehnerüberträge.' },
        { label: '1670er-Jahre', text: 'Gottfried Wilhelm Leibniz entwickelte die Staffelwalzenmaschine weiter. Mit ihr ließen sich die vier Grundrechenarten mechanisch ausführen. Leibniz untersuchte außerdem systematisch das Dualsystem, das später eine Grundlage digitaler Computer wurde.' },
      ] },
      { heading: 'Lochkarten und die Idee der Programmsteuerung', timeline: [
        { label: '1801', text: 'Der Jacquard-Webstuhl nutzte Lochkartenfolgen, um Webmuster zu steuern. Die Karten enthielten damit maschinenlesbare Steuerinformationen.' },
        { label: '1820er- und 1830er-Jahre', text: 'Charles Babbage entwarf die Difference Engine und später die Analytical Engine. Letztere war als allgemeiner programmierbarer Rechner mit Rechenwerk, Speicher und Ein-/Ausgabe gedacht, wurde aber nicht vollständig gebaut.' },
        { label: '1843', text: 'Ada Lovelace veröffentlichte ausführliche Notizen zur Analytical Engine. Darin beschrieb sie unter anderem ein Verfahren zur Berechnung von Bernoulli-Zahlen und erkannte Einsatzmöglichkeiten über reine Zahlenberechnungen hinaus.' },
        { label: '1890', text: 'Herman Hollerith wertete die US-Volkszählung mit elektromechanischen Lochkartenmaschinen aus. Lochkarten wurden danach jahrzehntelang zur Eingabe und Speicherung von Daten und Programmen eingesetzt.' },
      ], paragraphs: ['Die Industrialisierung erhöhte den Bedarf an automatisierter Berechnung, Statistik und Maschinensteuerung. Präzisere Fertigung und neue elektrische Bauteile ermöglichten zugleich komplexere Rechenmaschinen.'] },
      { heading: 'Programmgesteuerte und elektronische Rechner', timeline: [
        { label: '1941 – Z3', text: 'Konrad Zuses Z3 war ein binär arbeitender, programmgesteuerter elektromechanischer Rechner. Sie verwendete Relais und las Programme von gelochtem Filmstreifen.' },
        { label: '1943/1944 – Colossus', text: 'Die britischen Colossus-Rechner arbeiteten elektronisch mit Röhren und dienten der Entzifferung der Lorenz-Funkfernschreiber. Alan Turing prägte die Kryptoanalyse in Bletchley Park; Colossus wurde maßgeblich von Tommy Flowers und einem Team entwickelt.' },
        { label: '1944 – Harvard Mark I', text: 'Der von Howard Aiken konzipierte Mark I war ein großer elektromechanischer, automatisch arbeitender Rechner. Programme und Daten wurden über Lochstreifen beziehungsweise Schalter zugeführt.' },
        { label: '1946 – ENIAC', text: 'ENIAC wurde öffentlich vorgestellt. Er arbeitete vollständig elektronisch mit rund 18.000 Vakuumröhren. Programme wurden anfangs durch Verkabeln und Schalterstellungen eingerichtet.' },
      ] },
      { heading: 'Übersicht der Computergenerationen', paragraphs: ['Die Generationeneinteilung beschreibt jeweils die vorherrschende technische Grundlage der Rechner. Sie ist ein Lernmodell: Die Jahresgrenzen sind nicht weltweit einheitlich, und ältere Technologien wurden häufig parallel weitergenutzt.'], table: {
        headers: ['Generation', 'Zeitraum', 'Begründendes Merkmal', 'Auswirkungen und Beispiele'],
        rows: [
          ['Vorläufer', 'bis etwa 1945', 'Mechanik und elektromechanische Relais', 'Mechanische Rechenmaschinen, Lochkartenanlagen, Z3 und Mark I; langsamere Schaltvorgänge und bewegliche Bauteile.'],
          ['1. Generation', 'etwa 1945–1958', 'Vakuumröhren als elektronische Schaltelemente', 'Sehr hoher Platz- und Energiebedarf, starke Wärmeentwicklung; Maschinensprache und Lochkarten, beispielsweise ENIAC.'],
          ['2. Generation', 'etwa 1958–1965', 'Transistoren und Halbleiterdioden ersetzen Röhren', 'Kleinere, zuverlässigere und sparsamere Rechner; Magnetkern- und Bandspeicher sowie höhere Programmiersprachen verbreiten sich.'],
          ['3. Generation', 'etwa 1965–1975', 'Integrierte Schaltungen (ICs)', 'Viele Transistoren auf einem Chip: Leistung und Zuverlässigkeit steigen, während Größe und Kosten sinken.'],
          ['4. Generation', 'seit den 1970er-Jahren', 'Mikroprozessoren integrieren zentrale CPU-Funktionen auf einem Chip', '1971 erscheint der Intel 4004. Mikrocomputer und später PCs werden möglich. Der Apple I von 1976 ist ein frühes Beispiel, aber nicht der Beginn dieser Generation.'],
          ['Heutige Entwicklung', 'bis heute', 'Sehr hohe Integration, Mehrkernprozessoren und spezialisierte Beschleuniger', 'CPUs, GPUs, NPUs und System-on-Chip-Designs kombinieren Milliarden Transistoren.'],
        ],
      } },
      { heading: 'Gibt es eine fünfte Computergeneration?', paragraphs: [
        'Der Ausdruck „fünfte Generation“ wurde besonders in den 1980er-Jahren für wissensbasierte und stark parallel arbeitende Systeme verwendet. Heute besitzt er keine allgemein anerkannte technische Abgrenzung wie Röhre, Transistor, IC oder Mikroprozessor.',
        'Quantencomputer, neuromorphe Rechner, biologische Rechenansätze und KI-Beschleuniger sind wichtige Forschungs- und Spezialgebiete. Sie bilden jedoch nicht automatisch eine gemeinsame fünfte Generation und ersetzen klassische Computer derzeit nicht generell.',
      ] },
    ],
    notes: ['Die historischen Stationen wurden fachlich präzise eingeordnet.', 'Adam Ries wurde als Vermittler des schriftlichen Rechnens beschrieben, nicht als alleiniger Einführer des Dezimalsystems.', 'Die Computergenerationen wurden mit Begründung, Zeitraum, Auswirkungen und Beispielen ergänzt.', 'Der Apple I wurde als früher Mikrocomputer eingeordnet; die Mikroprozessorära beginnt technisch bereits mit Prozessoren wie dem Intel 4004 von 1971.', 'Colossus und die Rolle Alan Turings wurden historisch präzisiert.', 'Die vermeintliche fünfte Generation wurde als uneinheitlicher Begriff erklärt.'],
    sources: [
      { label: 'Computer History Museum: Computer-Timeline', url: 'https://www.computerhistory.org/timeline/computers/' },
      { label: 'Computer History Museum: Babbage und Ada Lovelace', url: 'https://www.computerhistory.org/babbage/history/' },
      { label: 'Computer History Museum: Z3 im Jahr 1941', url: 'https://www.computerhistory.org/timeline/1941/' },
      { label: 'Computer History Museum: Intel 4004', url: 'https://www.computerhistory.org/revolution/story/285' },
    ],
  },
  '1-grundlagen-rechentechnik-datenverarbeitung-1-2-pc-eva-zusammenfassung-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Ein Computersystem besteht aus Hardware und Software. Beim EVA-Prinzip werden Daten eingegeben, verarbeitet und ausgegeben. Speicher ist eine übergreifende Funktion, weil Daten und Programme vor, während und nach der Verarbeitung abgelegt werden können.',
    sections: [
      { heading: 'Hardware und Software', paragraphs: ['Hardware bezeichnet alle physischen Bestandteile: beispielsweise Gehäuse, Mainboard, Prozessor, Speicher, Tastatur und Bildschirm. Die Merkregel „alles, was man anfassen kann“ ist für den Einstieg hilfreich.', 'Software umfasst Programme und die dazugehörigen Daten. Dazu gehören Betriebssysteme, Anwendungsprogramme und Treiber. Treiber vermitteln zwischen Betriebssystem und Hardware.'] },
      { heading: 'Eingabe', paragraphs: ['Eingabegeräte wandeln Handlungen, Messwerte oder analoge Signale in Daten um.'], bullets: ['Tastatur und Maus', 'Scanner und Barcodeleser', 'Mikrofon', 'Digitalkamera und Webcam', 'Touchscreen, RFID-Leser und weitere Sensoren'] },
      { heading: 'Verarbeitung', paragraphs: ['Bei der Verarbeitung werden Programmbefehle ausgeführt und Eingangsdaten in Ergebnisse umgewandelt.'], bullets: ['Die CPU führt allgemeine Programmbefehle aus und koordiniert Arbeitsabläufe.', 'Die GPU übernimmt die Bildausgabe und stark parallelisierbare Berechnungen.', 'Funktionen klassischer Chipsätze befinden sich heute teilweise in der CPU und teilweise in einem Plattformcontroller.', 'Controller steuern konkrete Schnittstellen und Geräte, beispielsweise USB-, Netzwerk- oder Massenspeicherzugriffe.'] },
      { heading: 'Speicherung', paragraphs: ['Speicher unterscheiden sich nach Geschwindigkeit, Kapazität, Kosten und Dauerhaftigkeit. Je näher ein Speicher am Prozessor liegt, desto schneller und üblicherweise kleiner ist er.'], bullets: ['Register befinden sich direkt in der CPU und halten unmittelbar benötigte Werte.', 'CPU-Caches sind sehr schnelle Zwischenspeicher für häufig verwendete Befehle und Daten. Sie sind kein Auslagerungsspeicher.', 'Arbeitsspeicher (meist DDR-SDRAM) hält laufende Programme und Daten flüchtig bereit. Grafikspeicher wie GDDR oder HBM ist auf hohe Bandbreite ausgelegt.', 'SSD und HDD speichern Daten dauerhaft. Eine NVMe-SSD ist eine SSD, die das NVMe-Protokoll typischerweise über PCI Express verwendet.', 'USB-Sticks und SD-Karten sind wechselbare Flash-Speicher.', 'EEPROM ist elektrisch lösch- und programmierbarer, nichtflüchtiger Speicher. Moderne Mainboards speichern ihre UEFI-Firmware normalerweise in Flash-Speicher.'] },
      { heading: 'Ausgabe', paragraphs: ['Ausgabegeräte machen Ergebnisse für Menschen oder andere Systeme nutzbar. Ein Touchscreen ist beispielsweise gleichzeitig Ein- und Ausgabegerät.'], bullets: ['Bildschirm und Projektor beziehungsweise Beamer', 'Drucker', 'Lautsprecher und Headset', 'Aktoren, Signalleuchten und andere angeschlossene Systeme'] },
      { heading: 'Typische Geräteklassen', image: { src: '/images/hardware/geraeteklassen.webp', alt: 'Desktop-PC, All-in-One-PC, Notebook, Tablet, Smartphone und Barebone-Mini-PC', caption: 'Oben: Desktop-PC, All-in-One-PC und Notebook. Unten: Tablet, Smartphone und ein geöffnetes Barebone-Mini-PC-System.' }, bullets: [
        'Desktop-PC: Stationärer Arbeitsplatzrechner mit getrenntem Bildschirm. Standardisierte Komponenten ermöglichen häufig gute Erweiterbarkeit und Reparierbarkeit.',
        'All-in-One-PC: Rechnerkomponenten befinden sich im Bildschirmgehäuse. Das spart Platz, schränkt aber oft Erweiterung und Reparatur ein.',
        'Notebook: Mobiler PC mit integriertem Bildschirm, Tastatur, Zeigegerät und Akku. Leistung, Laufzeit, Gewicht und Kühlung müssen auf engem Raum ausbalanciert werden.',
        'Netbook: Historische Unterklasse besonders kleiner und preisgünstiger Notebooks. Der Begriff wird heute kaum noch für neue Geräte verwendet; entsprechende Einsatzbereiche übernehmen günstige Notebooks, Chromebooks und Tablets.',
        'Tablet: Flacher Mobilcomputer mit Touchscreen als primärer Bedienoberfläche. Eine mechanische Tastatur kann optional verbunden werden.',
        'Smartphone: Mobiltelefon mit Betriebssystem, Anwendungen, Netzwerkzugängen und zahlreichen Sensoren. Technisch ist es ein hochintegriertes Computersystem.',
        'Barebone: Teilvormontiertes Computersystem. Je nach Angebot sind Gehäuse, Netzteil und Mainboard oder bereits eine verlötete CPU vorhanden; RAM, Massenspeicher und Betriebssystem müssen häufig ergänzt werden. Mini-PCs sind eine typische heutige Bauform, aber nicht jeder Mini-PC ist ein Barebone.',
      ] },
      { heading: 'EVA an einem praktischen Beispiel', paragraphs: ['Beim Scannen eines Barcodes liest der Scanner das Muster ein. Ein Programm verarbeitet die Zeichenfolge und sucht den passenden Datensatz. Das Ergebnis erscheint auf dem Bildschirm oder wird an ein Warenwirtschaftssystem übertragen. Währenddessen liegen Programm und Arbeitsdaten im RAM; der Datensatz kann dauerhaft auf einer SSD oder einem Server gespeichert sein.'] },
    ],
    notes: ['Sämtliche Geräteklassen und Komponenten wurden ausführlich und zeitgemäß erklärt.', 'Cache wurde zu schnellem Zwischenspeicher korrigiert.', 'Speicherung wurde als übergreifende Funktion des EVA-Modells ergänzt.', 'NVMe wurde korrekt als Speicherprotokoll eingeordnet.', 'Die Rolle von Chipsatz und Plattformcontrollern wurde an moderne PC-Architekturen angepasst.', 'Netbooks bleiben als historischer Begriff erhalten und werden hinsichtlich ihrer heutigen Bedeutung eingeordnet.', 'Barebones werden allgemeingültig erklärt; die nicht mehr aktuelle Bindung an Intel NUC wurde entfernt.'],
    sources: [
      { label: 'Intel: Unterschied zwischen RAM und Prozessor', url: 'https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html' },
      { label: 'Intel: Speicherhierarchie und Cache', url: 'https://www.intel.com/content/www/us/en/developer/articles/technical/loop-optimizations-where-blocks-are-required.html' },
      { label: 'NVM Express: NVMe-Spezifikationen', url: 'https://nvmexpress.org/specifications/' },
      { label: 'Intel: Einstellung ausgewählter NUC-Produkte', url: 'https://cdrdv2-public.intel.com/798876/PCN119662-00.pdf' },
    ],
  },
  '2-periepherie-eingabegerate-2-1-tastatur-maus-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Maus und Tastatur gehören zu den wichtigsten Eingabegeräten eines PCs. Beide wandeln mechanische Bedienhandlungen in digitale Eingabedaten um, unterscheiden sich aber deutlich in Aufbau, Übertragung und Ergonomie.',
    sections: [
      { heading: 'Die Entwicklung der Computermaus', timeline: [
        { label: '1963/1964', text: 'Ein Team um Douglas Engelbart entwickelte experimentelle Zeigegeräte, darunter eine frühe Computermaus mit zwei rechtwinklig angeordneten Rädern.' },
        { label: '1968', text: 'Engelbart präsentierte die Maus gemeinsam mit weiteren Konzepten interaktiver Computersysteme öffentlich. Ohne weit verbreitete grafische Benutzeroberflächen blieb sie zunächst ein Spezialgerät.' },
        { label: '1970er-Jahre', text: 'Am Xerox PARC entstanden weiterentwickelte Zeigegeräte. Der Xerox Alto von 1973 verband eine grafische Oberfläche mit Mausbedienung; Kugelmäuse erfassten die Bewegung nun unabhängig von einer speziellen Richtung.' },
        { label: '1980er-Jahre', text: 'Apple ließ für Lisa und Macintosh eine günstig industriell herstellbare Maus entwickeln. Kugelmäuse mit serieller Schnittstelle wurden zunehmend verbreitet. Logitech brachte 1985 die dreitastige LogiMouse C7 auf den Markt.' },
        { label: '1990er-Jahre', text: 'PS/2-Anschlüsse waren bei PCs weit verbreitet. Scrollräder setzten sich nach frühen Modellen wie der Genius EasyScroll und besonders mit der Microsoft IntelliMouse ab 1996 durch. USB begann serielle und PS/2-Anschlüsse nach und nach zu ersetzen.' },
        { label: 'Seit Ende der 1990er-Jahre', text: 'Optische Sensoren verdrängten die wartungsintensive Kugelmechanik. Drahtlose Mäuse nutzen heute proprietäre Funkverbindungen oder Bluetooth; moderne Modelle arbeiten meist mit optischen LED- oder Lasersensoren.' },
      ] },
      { heading: 'Wie eine optomechanische Kugelmaus arbeitet', bullets: [
        'Die Bewegung der Maus dreht eine gummierte Kugel.',
        'Zwei rechtwinklig angeordnete Rollen übernehmen die Bewegung für X- und Y-Richtung.',
        'Die Rollen drehen Loch- oder Schlitzscheiben.',
        'Lichtschranken aus LED und Sensor erzeugen Impulsfolgen.',
        'Die Elektronik bestimmt aus Reihenfolge und Anzahl der Impulse Richtung und Strecke und übermittelt sie an den Rechner.',
      ], paragraphs: ['Staub und Abrieb beeinträchtigten Kugel und Rollen, weshalb diese Mäuse regelmäßig gereinigt werden mussten. Optische Mäuse erfassen dagegen fortlaufend Bilder der Oberfläche und berechnen daraus die relative Bewegung.'] },
      { heading: 'Anschlüsse und Datenübertragung', table: {
        headers: ['Technik', 'Einordnung'],
        rows: [
          ['RS-232', 'Historische serielle Verbindung. Die Maus benötigte ein passendes Protokoll und häufig einen speziellen Treiber.'],
          ['PS/2', 'Historischer Mini-DIN-Anschluss für Tastatur und Maus. Bei älteren Systemen war das Anschließen während des Betriebs nicht vorgesehen.'],
          ['USB HID', 'Heutiger Standard für kabelgebundene Tastaturen und Mäuse. Die USB-HID-Klasse beschreibt Eingabedaten so, dass Betriebssysteme meist generische Treiber verwenden können.'],
          ['2,4-GHz-Funk', 'Drahtlose Verbindung über einen herstellerspezifischen USB-Empfänger; häufig geringe Latenz.'],
          ['Bluetooth', 'Standardisierte Funkverbindung ohne separaten Empfänger, sofern der Computer Bluetooth unterstützt.'],
        ],
      } },
      { heading: 'Aufbau und Layout einer Tastatur', paragraphs: [
        'Computertastaturen besitzen zusätzlich zu Buchstaben und Ziffern Funktions-, Steuer-, Cursor- und häufig Ziffernblocktasten. Die konkrete Anordnung hängt von Sprache, Geräteklasse und Bauform ab. QWERTZ ist unter anderem im deutschsprachigen Raum verbreitet, QWERTY beispielsweise im englischsprachigen Raum.',
        'Die IBM-MF2-Anordnung prägte moderne PC-Tastaturen: 101 Tasten in der US-Ausführung beziehungsweise 102 Tasten in vielen internationalen Ausführungen. Spätere Windows-Tastaturen ergänzten zwei Windows-Tasten und eine Menütaste und kamen damit typischerweise auf 104 beziehungsweise 105 Tasten. Medien-, Sleep-, Wake- und Power-Tasten können die Zahl weiter erhöhen.',
      ] },
      { heading: 'Bauformen und Ergonomie', bullets: [
        'Inseltastatur: Zwischen den flachen Tasten liegen sichtbare Abstände; häufig bei Notebooks.',
        'Kompakttastatur: Verzichtet beispielsweise auf den separaten Ziffernblock, um Platz zu sparen.',
        'Einhandtastatur: Für besondere Arbeitsabläufe, Spiele oder barrierearme Bedienung.',
        'Ergonomische beziehungsweise geteilte Tastatur: Soll eine neutralere Hand- und Unterarmhaltung unterstützen.',
        'Großschrift- oder kontrastreiche Tastatur: Verbesserte Erkennbarkeit für Menschen mit eingeschränktem Sehvermögen.',
      ], paragraphs: ['Ergonomische Eingabegeräte können Belastungen reduzieren, ersetzen aber keine passende Arbeitshöhe, regelmäßige Pausen und abwechslungsreiche Bewegungen. Das Karpaltunnelsyndrom besitzt mehrere mögliche Ursachen; eine Tastatur allein erklärt es nicht.'] },
      { heading: 'Die Tastatur als persönliches Arbeitsmittel', paragraphs: [
        'Fachinformatiker arbeiten häufig über viele Stunden mit Tastatur und Maus. Die Tastatur ist deshalb kein beliebiges Zubehör, sondern ein täglich genutztes Arbeitsmittel. Layout, Größe, Neigung, Tastenform, Beschriftung und Schaltgefühl beeinflussen Komfort, Arbeitsfluss und langfristige Belastung.',
        'Leitgedanke dieses Lernpfads ist: Wer dauerhaft an einem PC-Arbeitsplatz arbeitet, sollte die Möglichkeit erhalten, die Tastatur innerhalb der betrieblichen Rahmenbedingungen ergonomisch, optisch und tastentechnisch an die eigenen Bedürfnisse anzupassen. Das kann eine andere Baugröße, ein geteiltes Gehäuse, kontrastreiche Tastenkappen, eine bestimmte Schaltercharakteristik, Handballenauflage oder eine individuelle Tastenbelegung bedeuten.',
        'Dabei handelt es sich nicht automatisch um einen uneingeschränkten gesetzlichen Anspruch auf jedes gewünschte Modell. Beschaffung, IT-Sicherheit, Barrierefreiheit, Reinigung und die Geräuschbelastung gemeinsam genutzter Räume müssen berücksichtigt werden. Die Arbeitsstättenverordnung verlangt jedoch, dass Form und Anschlag der Tasten zur Arbeitsaufgabe passen und eine ergonomische Bedienung ermöglichen. Eine begründete individuelle Auswahl ist daher fachlich sinnvoll.',
      ], bullets: [
        'Ergonomik: Bauform, Breite, Höhe, Neigung und Position sollen eine entspannte Hand- und Unterarmhaltung ermöglichen.',
        'Schaltgefühl: Lineare, taktile oder klickende Schalter erzeugen unterschiedliche Kraftverläufe und Rückmeldungen.',
        'Akustik: Klickende oder hart anschlagende Tastaturen können in Einzelbüros angenehm, in offenen Arbeitsbereichen aber störend sein.',
        'Optik und Lesbarkeit: Farbe, Kontrast, Beleuchtung und Beschriftung dürfen die sichere Bedienung unterstützen und persönliche Identifikation ermöglichen.',
        'Arbeitsaufgabe: Programmierung, Dokumentation, Administration, Dateneingabe und mobiles Arbeiten stellen unterschiedliche Anforderungen.',
      ] },
      { heading: 'Bekannte Cherry-MX-Schalter im Vergleich', paragraphs: [
        'Bei Cherry-MX-Schaltern bezeichnet die Farbe des Schaltstößels eine bestimmte Charakteristik. Linear bedeutet einen gleichmäßigen Kraftverlauf ohne fühlbaren Druckpunkt. Taktile Schalter geben am Schaltpunkt eine spürbare Rückmeldung. Klickende Varianten ergänzen diese durch ein deutliches Geräusch.',
        'Die Werte beziehen sich auf verbreitete aktuelle beziehungsweise klassische MX-Varianten. Einzelne Produktgenerationen und Sonderausführungen können abweichen. Vor einer Beschaffung ist ein praktischer Test aussagekräftiger als die Farbe allein.',
      ], table: {
        headers: ['Farbe und Bezeichnung', 'Charakteristik', 'Typische Kraft / Vorlauf', 'Einordnung für den Arbeitsplatz'],
        rows: [
          ['Rot – MX Red', 'Linear, kein Klick', 'ca. 45 cN / 2,0 mm', 'Leichtgängig und gleichmäßig. Für lange Eingaben angenehm, wenn kein fühlbarer Auslösepunkt benötigt wird.'],
          ['Schwarz – MX Black', 'Linear, kein Klick', 'ca. 60 cN / 2,0 mm', 'Deutlich höhere Federkraft. Kann unbeabsichtigte Eingaben reduzieren, ermüdet manche Nutzer aber schneller.'],
          ['Braun – MX Brown', 'Taktil, kein Klick', 'ca. 45 cN; Druckpunkt ca. 55 cN / 2,0 mm', 'Spürbare Rückmeldung bei vergleichsweise zurückhaltender Akustik. Häufig ein Kompromiss für Schreiben und allgemeine PC-Arbeit.'],
          ['Blau – MX Blue', 'Taktil und hörbar klickend', 'mittlere Kraft / etwa 2,2 mm', 'Sehr deutliche akustische und haptische Rückmeldung. Für Einzelarbeitsplätze geeignet, in gemeinsam genutzten Räumen möglicherweise störend.'],
          ['Silber – MX Speed Silver', 'Linear, kein Klick', 'ca. 45 cN / etwa 1,2 mm', 'Kurzer Vorlauf für eine frühe Auslösung. Reagiert schnell, kann bei ungeübter Nutzung aber leichter Fehleingaben erzeugen.'],
          ['Silent Red', 'Linear und gedämpft', 'ca. 45 cN / etwa 1,9 mm', 'Leichtgängige, geräuschreduzierte Variante für ruhige Büroumgebungen oder Audio- und Videokonferenzen.'],
          ['Grün – MX Green', 'Taktil und hörbar klickend', 'ca. 80 cN / etwa 2,2 mm', 'Kräftiger als MX Blue. Sehr deutliches Feedback, aber für lange Schreibarbeit nicht für jede Person geeignet.'],
          ['Clear – MX Clear', 'Taktil, kein Klick', 'ca. 65 cN / 2,0 mm', 'Kräftigere taktile Alternative zu MX Brown für Nutzer, die einen deutlichen Druckpunkt ohne Klickgeräusch bevorzugen.'],
        ],
      } },
      { heading: 'Tastentechniken', bullets: [
        'Mechanische Schalter: Jede Taste besitzt einen eigenen Schalter, beispielsweise Varianten der Cherry-MX-Familie. Schaltgefühl, Betätigungskraft und Geräusch unterscheiden sich.',
        'Rubberdome: Eine Gummimatte erzeugt Rückstellkraft und schließt beim Drücken einen Kontakt. Diese Technik ist kostengünstig und weit verbreitet.',
        'Hall-Effekt-Schalter: Erfassen die Position berührungslos über ein Magnetfeld und erlauben je nach Tastatur einen einstellbaren Auslösepunkt.',
        'Piezoelektrische Schalter: Nutzen eine durch mechanischen Druck erzeugte elektrische Ladung und kommen eher in Spezialanwendungen vor.',
      ] },
      { heading: 'Tastenmatrix und Entprellung', paragraphs: ['Die Tasten sind typischerweise als Matrix aus Zeilen und Spalten verschaltet. Ein Mikrocontroller tastet die Leitungen ab, erkennt geschlossene Kontakte, entprellt das Signal und sendet einen Tastencode an den Rechner. Dioden können verhindern, dass bei mehreren gleichzeitig gedrückten Tasten unerwünschte Phantomtasten entstehen.'] },
      { heading: 'ASCII, Zeichencodes und Tastatureingaben', paragraphs: [
        'ASCII steht für American Standard Code for Information Interchange. Der ursprüngliche Standard ist ein 7-Bit-Code mit 128 Werten von 0 bis 127. Die Werte 0 bis 31 sowie 127 sind Steuerzeichen; 32 ist das Leerzeichen. Druckbare lateinische Buchstaben, Ziffern und Satzzeichen liegen im Bereich 32 bis 126.',
        'Das Beispiel H besitzt den Dezimalwert 72, den Hexadezimalwert 48 und die Binärdarstellung 01001000. Ein oft sogenannter „erweiterter ASCII-Bereich“ von 128 bis 255 ist nicht einheitlich: Verschiedene 8-Bit-Codepages ordnen dort unterschiedliche Zeichen zu. Moderne Systeme verwenden überwiegend Unicode, meist in einer Kodierung wie UTF-8.',
        'Eine Tastatur übermittelt zunächst Tasten- beziehungsweise HID-Codes. Welches Zeichen daraus entsteht, bestimmen Betriebssystem, gewähltes Tastaturlayout, Zusatztasten wie Umschalt oder Alt Gr und die verwendete Software.',
      ] },
    ],
    notes: ['Die vollständige Maus-Zeitleiste, Kugelmaus-Funktion, Tastaturbauformen und Tastentechniken wurden beibehalten und erweitert.', 'Die Tastatur wurde als individuell anpassbares Arbeitsmittel für Fachinformatiker eingeordnet und um eine Cherry-MX-Vergleichstabelle ergänzt.', 'RS-232 und PS/2 bleiben als historische Schnittstellen enthalten; USB HID, 2,4-GHz-Funk und Bluetooth wurden ergänzt.', 'Die Aussage „ASCII ist ein 8-Bit-Code mit 256 Zeichen“ wurde korrigiert: Standard-ASCII verwendet 7 Bit und 128 Werte.', 'Der uneinheitliche Bereich 128 bis 255 wurde als Codepage-Thema erklärt und um Unicode/UTF-8 ergänzt.', 'Die Ergonomieaussage zum Karpaltunnelsyndrom wurde medizinisch vorsichtiger formuliert.'],
    sources: [
      { label: 'USB-IF: Human Interface Device Specifications', url: 'https://www.usb.org/hid' },
      { label: 'USB-IF: HID Usage Tables', url: 'https://www.usb.org/sites/default/files/hut1_21_0.pdf' },
      { label: 'Unicode Consortium: Unicode Standard', url: 'https://www.unicode.org/standard/standard.html' },
      { label: 'Arbeitsstättenverordnung: Anforderungen an Tastaturen', url: 'https://www.gesetze-im-internet.de/arbst_ttv_2004/anhang.html' },
      { label: 'Cherry: MX-Schalter im Überblick', url: 'https://www.cherry.de/de-de/produkte/switches/mx-standard' },
      { label: 'Cherry: MX Green, Grey und Clear', url: 'https://www.cherry.de/de-de/unternehmen/news/cherry-blog/artikel/cherry-mx-green-grey-und-clear-special-switches-im-ueberblick' },
    ],
  },
  '2-periepherie-eingabegerate-2-2-scanner-barcode-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Scanner erfassen optische Informationen und wandeln sie in digitale Bilddaten um. Barcodes sind maschinenlesbare Datenträger, deren Strich-, Flächen- oder Punktmuster von geeigneten Lesegeräten erkannt und decodiert werden.',
    sections: [
      { heading: 'Aufbau eines Dokumentenscanners', bullets: ['Lichtquelle zur gleichmäßigen Beleuchtung der Vorlage', 'Spiegel und Linsensystem zur Führung und Fokussierung des reflektierten Lichts', 'CCD- oder CIS-Zeilensensor zur Messung der Helligkeit', 'Farbfilter beziehungsweise getrennte Farbkanäle für Rot, Grün und Blau', 'Analog-Digital-Wandler und Bildverarbeitungselektronik'] },
      { heading: 'Vom Papier zur Bilddatei', bullets: [
        'Die Vorlage wird auf das Glas gelegt oder durch einen Einzug transportiert.',
        'Eine bewegte Abtasteinheit beleuchtet jeweils eine schmale Zeile der Vorlage.',
        'Das reflektierte Licht wird auf einen CCD- oder CIS-Sensor geführt. Ein CCD besteht aus lichtempfindlichen Elementen; CIS-Systeme kombinieren Sensorzeile, Optik und Beleuchtung besonders kompakt.',
        'Die gemessenen analogen Helligkeitswerte werden digitalisiert und zu Pixelzeilen zusammengesetzt.',
        'Farbwerte entstehen durch die getrennte Erfassung der roten, grünen und blauen Anteile.',
        'Treiber und Scan-Software übernehmen Farbkorrektur, Zuschnitt und Speicherung.',
      ] },
      { heading: 'Auflösung, Farbtiefe und OCR', paragraphs: [
        'Die optische Auflösung wird häufig in ppi (Pixel pro Zoll) angegeben. Hersteller verwenden oft dpi, obwohl dpi eigentlich die Punktdichte eines Ausgabegeräts beschreibt. Eine höhere Zahl erzeugt mehr Bildpunkte, aber auch größere Dateien; die interpolierte Auflösung fügt lediglich berechnete Pixel hinzu.',
        'OCR bedeutet Optical Character Recognition beziehungsweise optische Zeichenerkennung. OCR-Software analysiert ein gescanntes Bild und versucht, Buchstaben, Zahlen und Textstruktur zu erkennen. Das Ergebnis muss bei wichtigen Dokumenten kontrolliert werden.',
      ] },
      { heading: 'Scannerarten', bullets: ['Flachbettscanner', 'Einzugsscanner und Dokumentenscanner', 'Buchscanner', 'Großformatscanner', 'Trommelscanner für hochwertige Reproduktionen', 'Dia- und Filmscanner', 'Handscanner und mobile Kamerascanner', '2D-Bildscanner sowie 3D-Scanner zur Erfassung von Form und Tiefe'] },
      { heading: 'Der Begriff Scanner in der Lichttechnik', paragraphs: ['In der Veranstaltungstechnik bezeichnet „Scanner“ außerdem einen Profilscheinwerfer, dessen Lichtstrahl durch einen motorisch bewegten Spiegel abgelenkt wird. Diese Bedeutung ist von einem Bild- oder Dokumentenscanner zu unterscheiden.'] },
      { heading: 'Was ein Barcode speichert', paragraphs: [
        'Ein eindimensionaler Barcode codiert Zeichen durch unterschiedlich breite Striche und Zwischenräume. Die Klartextzeile unter dem Symbol unterstützt Menschen, ist aber nicht der eigentliche maschinenlesbare Code.',
        'Nicht jedes Produkt trägt zwingend einen Barcode. Bei einer GTIN-13 bestehen die Daten aus einem GS1-Unternehmenspräfix, einer Artikelreferenz und einer Prüfziffer. Die ersten Stellen zeigen nicht zuverlässig das Herstellungsland: Sie verweisen auf die GS1-Organisation, die den Nummernbereich vergeben hat. Produktinformationen wie Preis oder Bezeichnung werden normalerweise über die Nummer in einer Datenbank gefunden.',
      ] },
      { heading: 'Herstellung und Lesegeräte', table: {
        headers: ['Bereich', 'Beispiele'],
        rows: [
          ['Kennzeichnung', 'Flexo-, Tief- oder Offsetdruck, Thermodruck, Etikettendruck, Laserbeschriftung, Ätzen, Fräsen, Stanzen oder Nadelprägen – abhängig von Material und Einsatzumgebung.'],
          ['Lesegeräte', 'Lesestift, Laser- oder CCD-Zeilenscanner sowie kamerabasierte Imager. Smartphones lesen viele 2D-Codes mit der Kamera.'],
          ['Qualität', 'Kontrast, Kanten, Modulbreite, Beschädigungen und Ruhezone beeinflussen die Lesbarkeit. Ein Prüfgerät bewertet definierte Qualitätsmerkmale reproduzierbar.'],
        ],
      } },
      { heading: '1D- und 2D-Codes', bullets: [
        'Lineare 1D-Codes: EAN-13, Code 39 und Code 128.',
        'Matrixcodes: QR Code, Data Matrix, Aztec Code und MaxiCode.',
        'Gestapelte 2D-Codes: PDF417 und Codablock.',
        '2D-Codes können meist deutlich mehr Daten speichern und besitzen je nach Symbologie eine Fehlerkorrektur. Sie benötigen in der Regel einen Kamerasensor beziehungsweise 2D-Imager.',
      ] },
      { heading: '„3D-“ und „4D-Barcodes“ richtig einordnen', paragraphs: ['Die Begriffe werden uneinheitlich verwendet und bezeichnen keine allgemeine Fortsetzung von 1D und 2D nach einer einzigen Norm. „3D-Barcode“ kann beispielsweise eine dauerhaft in ein Bauteil eingebrachte Markierung, eine farb- oder höhenbasierte Codierung oder eine überlagerte Darstellung meinen. „4D-Code“ wird teils für zeitlich veränderliche beziehungsweise animierte Codes verwendet. Für konkrete Anwendungen ist deshalb immer die tatsächlich verwendete Symbologie und Spezifikation anzugeben.'] },
      { heading: 'Barcodequalität und Normen', paragraphs: ['ISO/IEC 15416:2025 beschreibt die Prüfung linearer Barcodes. Die Qualitätsstufen werden numerisch von 4 bis 0 angegeben und häufig zusätzlich den Buchstaben A bis F zugeordnet: 4/A ist sehr gut, 0/F nicht bestanden. Für zweidimensionale Symbole gelten andere Prüfverfahren, beispielsweise ISO/IEC 15415.'] },
    ],
    notes: ['Der vollständige Scanneraufbau, Ablauf, OCR, Auflösung und alle Scannerarten wurden übernommen und erweitert.', 'CCD wurde um heute verbreitete CIS-Technik ergänzt.', 'Die pauschale Aussage „auf jedem Produkt“ wurde korrigiert.', 'GS1-Präfixe wurden korrekt eingeordnet; sie geben nicht zuverlässig das Herstellungsland an.', '1D-, Matrix- und gestapelte Codes bleiben vollständig enthalten.', '„3D-“ und „4D-Codes“ wurden als uneinheitliche Begriffe statt als allgemein normierte Folgestufen erklärt.', 'Die Barcode-Prüfnorm wurde auf ISO/IEC 15416:2025 aktualisiert.'],
    sources: [
      { label: 'GS1: GTIN, EAN, UPC und Barcode', url: 'https://support.gs1.org/support/solutions/articles/43000734124-what-is-the-difference-between-a-gs1-gtin-a-barcode-an-ean-and-a-upc-' },
      { label: 'GS1: Aufbau einer GTIN im Barcode', url: 'https://support.gs1.org/support/solutions/articles/43000734137-what-is-the-gs1-barcode-commonly-used-for-trade-item-identification-' },
      { label: 'ISO: ISO/IEC 15416:2025', url: 'https://www.iso.org/standard/83390.html' },
    ],
  },
  '2-periepherie-eingabegerate-2-3-rfid-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'RFID steht für Radio Frequency Identification. Die Technik identifiziert Gegenstände oder Datenträger über Funk, ohne dass zwischen Tag und Lesegerät zwingend Sichtkontakt bestehen muss.',
    sections: [
      { heading: 'Bestandteile eines RFID-Systems', bullets: ['RFID-Tag beziehungsweise Transponder mit Antenne und – außer bei einfachen EAS-Sicherungselementen – einem Chip', 'RFID-Lese-/Schreibgerät mit Antenne', 'Software und Hintergrundsystem zur Zuordnung und Verarbeitung der gelesenen Kennungen und Daten'] },
      { heading: 'Funktionsprinzip eines passiven Tags', bullets: [
        'Das Lesegerät erzeugt ein elektromagnetisches beziehungsweise hochfrequentes Feld.',
        'Die Antenne des Tags nimmt Energie aus diesem Feld auf; der Chip wird aktiviert.',
        'Das Lesegerät sendet Befehle. Der Tag antwortet, indem er bei LF/HF die Kopplung beziehungsweise bei UHF das zurückgestreute Signal gezielt verändert.',
        'Der Reader demoduliert die Antwort und übergibt Kennung oder Nutzdaten an das Hintergrundsystem.',
        'Der Vorgang ist möglich, solange Kopplung, Signalstärke, Protokoll und Energieversorgung ausreichen.',
      ] },
      { heading: 'Passive, aktive und semi-passive Tags', table: {
        headers: ['Tag-Typ', 'Energie und Kommunikation', 'Typische Eigenschaften'],
        rows: [
          ['Passiv', 'Keine eigene Batterie; Energie kommt vom Lesegerät.', 'Klein und kostengünstig. Reichweite reicht je nach Frequenz, Antenne und Umgebung von wenigen Zentimetern bis deutlich über zehn Meter.'],
          ['Aktiv', 'Eigene Energiequelle und aktiver Funksender.', 'Größere Reichweite und Sensorfunktionen möglich, aber höherer Preis, größere Bauform und begrenzte Batterielebensdauer.'],
          ['Semi-passiv', 'Batterie versorgt Chip oder Sensorik; Antwort erfolgt häufig per Backscatter.', 'Geeignet für Sensor- und Zustandsdaten, ohne ständig aktiv zu senden.'],
        ],
      } },
      { heading: 'Frequenzbereiche und NFC', bullets: ['LF: kurze Reichweiten, vergleichsweise unempfindlich gegenüber Wasser und Gewebe; beispielsweise Tierkennzeichnung.', 'HF: typischerweise 13,56 MHz; unter anderem Bibliotheken, Zugangskarten und Smartcards.', 'NFC: standardisierte Nahbereichskommunikation bei 13,56 MHz. Typische Anwendungen sind kontaktloses Bezahlen, Smartphones, Wearables und Tags.', 'UHF beziehungsweise RAIN RFID: hohe Leseraten und Reichweiten bis deutlich über zehn Meter möglich; häufig in Logistik und Warenwirtschaft.'] },
      { heading: 'Anwendungen in Industrie und Alltag', bullets: [
        'Erfassung und Nachverfolgung von Warenströmen sowie Lagerbeständen',
        'Automatisierte Produktionslinien und Identifikation von Werkstücken',
        'Arbeitszeit- und Zutrittserfassung',
        'Bibliotheken, Museen, Audioguides und Skipässe',
        'Tierkennzeichnung',
        'Kontaktloses Bezahlen über NFC',
        'Füllstands- oder Zustandsüberwachung, sofern Tag und System geeignete Sensorik besitzen',
        'Behälter- und Abfallmanagement, etwa zur Identifikation von Tonnen und Zuordnung von Leerungen',
      ], gallery: [
        { src: '/images/hardware/rfid/rfid-logistik.webp', alt: 'Palette mit RFID-gekennzeichneten Kartons fährt durch ein UHF-RFID-Lesetor im Lager', caption: 'Logistik: Ein UHF-Lesetor kann viele gekennzeichnete Kartons während der Durchfahrt erfassen. Antikollisionsverfahren koordinieren die Antworten der Tags.' },
        { src: '/images/hardware/rfid/rfid-zutrittskontrolle.webp', alt: 'Person hält eine RFID-Zutrittskarte vor ein Lesegerät an einer Bürotür', caption: 'Zutrittskontrolle: Das Hintergrundsystem prüft die gelesene Kartenkennung und entscheidet, ob die Tür freigegeben wird.' },
        { src: '/images/hardware/rfid/rfid-nfc-bezahlen.webp', alt: 'Smartphone wird für eine kontaktlose NFC-Zahlung an ein Bezahlterminal gehalten', caption: 'NFC-Bezahlung: Smartphone und Terminal kommunizieren nur über eine kurze Distanz. Sicherheitsprotokolle und das Zahlungssystem übernehmen die Autorisierung.' },
      ] },
      { heading: 'RFID im Einzelhandel', paragraphs: [
        'RFID kann Barcodes ergänzen, weil mehrere eindeutig gekennzeichnete Artikel ohne direkten Sichtkontakt in kurzer Zeit erfasst werden können. Ein vollständiger Ersatz ist nicht immer wirtschaftlich: Barcodeetiketten sind sehr günstig und mit bloßem Auge beziehungsweise Kamera nachvollziehbar.',
        'Speicherkapazitäten sind nicht pauschal auf 128 Bit begrenzt. Viele EPC-Tags speichern eine kompakte eindeutige Kennung; andere RFID-Chips besitzen zusätzlichen Benutzer- und Sicherheitsbereich. Produktdaten liegen häufig im Hintergrundsystem und nicht vollständig auf dem Tag.',
        'Elektronische Preisschilder können per Funk aktualisiert werden, sind aber nicht automatisch RFID-Tags. Häufig verwenden sie eigene Funkprotokolle und energiearme Displays.',
      ] },
      { heading: 'Elektronische Warensicherung (EAS)', paragraphs: ['Einfache Warensicherungsetiketten können ohne RFID-Chip auskommen. Ein resonanter Schwingkreis oder ein anderes Sicherungselement reagiert auf das Feld der Torschleuse. Das System erkennt damit das Vorhandensein des Etiketts, aber nicht zwingend eine eindeutige Produktkennung.'] },
      { heading: 'Datenschutz und Sicherheit', paragraphs: [
        'RFID-Kommunikation kann ohne sichtbare Interaktion stattfinden. Datenschutzrisiken entstehen insbesondere, wenn eine eindeutige Kennung mit einer Person, einem Kundenkonto, einem Aufenthaltsort oder weiteren Datensätzen verknüpft wird.',
        'Für die heutige rechtliche und organisatorische Einordnung gelten unter anderem die Datenschutz-Grundverordnung und die Grundsätze Zweckbindung, Datenminimierung, Transparenz sowie Datenschutz durch Technikgestaltung.',
        'Mögliche Schutzmaßnahmen sind kurze erforderliche Lesereichweiten, Authentisierung und Verschlüsselung, Zugriffskontrollen, Pseudonymisierung, Deaktivierungs- oder Kill-Funktionen, sichtbare Kennzeichnung von RFID-Anwendungen und das Löschen nicht mehr benötigter Zuordnungsdaten.',
      ] },
    ],
    notes: ['Funktionsprinzip, Industrie- und Alltagsbeispiele, EAS und Datenschutz wurden vollständig übernommen.', 'Die pauschale Beschreibung der Antwort durch Feldmodulation wurde nach LF/HF und UHF differenziert.', 'Passive, aktive und semi-passive Tags sowie aktuelle Frequenzbereiche wurden ergänzt.', 'Die veraltete pauschale Speicherangabe von 128 Bit wurde korrigiert.', 'Elektronische Preisschilder wurden von RFID-Tags abgegrenzt.', 'Personen und Unternehmensbeispiele aus der alten Datenschutzdebatte wurden als historischer Kontext ersetzt und der Abschnitt auf heutige Datenschutzgrundsätze aktualisiert.'],
    sources: [
      { label: 'GS1: RFID-Standards und EPC', url: 'https://www.gs1.org/standards/rfid' },
      { label: 'GS1: Aktive und passive Tags', url: 'https://support.gs1.org/support/solutions/articles/43000733398-what-is-the-difference-between-passive-and-active-tags-' },
      { label: 'NFC Forum: NFC Technology', url: 'https://nfc-forum.org/learn/nfc-technology/' },
      { label: 'EUR-Lex: Datenschutzprinzipien für RFID-Anwendungen', url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32009H0387' },
    ],
  },
  '2-periepherie-eingabegerate-2-4-vergleich-rfid-barcode-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Barcode und RFID dienen der automatischen Identifikation. Welche Technik geeigneter ist, hängt von Datenmenge, Umgebung, Lesereichweite, Geschwindigkeit, Datenschutz und Kosten ab.',
    sections: [
      { heading: 'Direkter Vergleich', table: {
        headers: ['Kriterium', 'Barcode', 'RFID'],
        rows: [
          ['Typische Datenmenge', 'Von wenigen Zeichen bis zu mehreren Kilobyte bei bestimmten 2D-Codes; abhängig von Symbologie, Zeichensatz und Fehlerkorrektur.', 'Von kompakten Kennungen bis zu mehreren Kilobyte; abhängig von Chip, Speicheraufteilung und Standard.'],
          ['Datenzugriff', 'Üblicherweise nur lesbar. Neu erzeugen bedeutet neu drucken beziehungsweise markieren.', 'Viele Tags sind nur lesbar oder einmal beschreibbar; andere erlauben wiederholtes Schreiben und geschützte Speicherbereiche.'],
          ['Kommunikation', 'Optische Erfassung in Richtung des Symbols.', 'Funkkommunikation zwischen Reader und Tag; je nach System bidirektionaler Protokollablauf.'],
          ['Sichtkontakt', 'Der Code muss optisch erkennbar sein; Ausrichtung und Ruhezone beeinflussen die Lesung.', 'Kein direkter Sichtkontakt erforderlich. Material und Abschirmung können die Funkverbindung dennoch verhindern.'],
          ['Entfernung', 'Von Nahbereich bis zu mehreren Metern, abhängig von Symbolgröße, Optik, Auflösung und Beleuchtung.', 'Von Millimetern bei NFC bis deutlich über zehn Meter bei geeigneten passiven UHF-Systemen; aktive Tags erreichen mehr.'],
          ['Störungen', 'Verschmutzung, Beschädigung, schwacher Kontrast, Reflexion, schlechte Beleuchtung oder verdeckter Code.', 'Metall, Flüssigkeiten, gegenseitige Abschattung, Funkstörungen, ungeeignete Antennen und Tag-Ausrichtung.'],
          ['Mehrfacherfassung', 'Klassisch einzeln; Kamerasysteme können mehrere sichtbare Codes in einem Bild erfassen.', 'Viele Tags lassen sich mit Antikollisionsverfahren in kurzer Zeit erfassen.'],
          ['Lesebestätigung', 'Scanner beziehungsweise Software können eine erfolgreiche Decodierung bestätigen.', 'Reader und Software können eine erfolgreiche Kommunikation ebenfalls bestätigen.'],
          ['Datenänderung', 'Gedruckter Inhalt ist nicht änderbar; neues Symbol erforderlich.', 'Bei beschreibbaren Tags möglich, sofern Speicherrechte und Protokoll dies erlauben.'],
          ['Diebstahlschutz', 'Nicht automatisch. Ein Barcode kann Bestandteil eines Kassensystems sein, löst aber keine Funkschleuse aus.', 'Nicht automatisch. RFID oder einfachere EAS-Tags können in Warensicherungssysteme eingebunden werden.'],
          ['Kosten', 'Sehr niedrige Kennzeichnungskosten; Druck oft in Verpackung integriert.', 'Tag, Reader und Systemintegration sind typischerweise teurer, können aber Automatisierungsvorteile bieten.'],
        ],
      } },
      { heading: 'Wann Barcode sinnvoll ist', bullets: ['Sehr niedrige Stückkosten sind entscheidend.', 'Einzelne Artikel werden mit Sichtkontakt gelesen.', 'Die Kennzeichnung soll einfach gedruckt und visuell kontrolliert werden.', 'Eine zentrale Datenbank enthält die verknüpften Produktdaten.'] },
      { heading: 'Wann RFID sinnvoll ist', bullets: ['Viele Objekte sollen schnell oder ohne Sichtkontakt erfasst werden.', 'Jedes einzelne Objekt benötigt eine eigene Identität.', 'Daten sollen auf geeigneten Tags geändert oder geschützt gespeichert werden.', 'Der höhere Preis wird durch Prozessautomatisierung, Reichweite oder robuste Einbettung gerechtfertigt.'] },
      { heading: 'Keine pauschale Rangfolge', paragraphs: ['RFID ist nicht grundsätzlich „zuverlässiger“ als Barcode. Ein gut gedruckter Barcode kann in seiner vorgesehenen Umgebung extrem zuverlässig sein; RFID kann durch Metall, Flüssigkeiten und Funkbedingungen scheitern. In vielen realen Prozessen werden beide Technologien kombiniert, damit günstige Sichtprüfung und automatisierte Funkerfassung nebeneinander möglich sind.'] },
    ],
    notes: ['Alle relevanten Vergleichskriterien wurden berücksichtigt.', 'Reichweiten und Datenmengen wurden von starren Einzelwerten auf technikabhängige Bereiche korrigiert.', 'RFID-Systeme können eine erfolgreiche Kommunikation bestätigen.', 'Diebstahlschutz wurde bei beiden Technologien als zusätzliche Systemfunktion eingeordnet.', 'Mehrfacherfassung mit modernen Kamerasystemen wurde beim Barcode ergänzt.'],
    sources: [
      { label: 'GS1: RFID-Standards', url: 'https://www.gs1.org/standards/rfid' },
      { label: 'GS1: 2D-Barcodes im Einzelhandel', url: 'https://ref.gs1.org/guidelines/2d-in-retail/' },
      { label: 'NFC Forum: NFC-Reichweite und Technik', url: 'https://nfc-forum.org/learn/nfc-technology/' },
    ],
  },
  '2-periepherie-eingabegerate-2-5-touchpad-touchscreen-pdf': {
    reviewedOn: '22. Juli 2026',
    intro: 'Touchscreens verbinden Anzeige und direkte Eingabe auf derselben Fläche. Touchpads erfassen Fingerbewegungen auf einer separaten Sensorfläche und steuern damit normalerweise einen Mauszeiger.',
    sections: [
      { heading: 'Bedienung eines Touchscreens', paragraphs: ['Ein kurzes Tippen entspricht häufig einem Mausklick. Ziehen kann Elemente verschieben oder markieren. Moderne Oberflächen erkennen zusätzlich Gesten wie Wischen, Scrollen, Drehen oder Zoomen. Ein sichtbarer Mauszeiger ist bei direkter Fingerbedienung meist nicht erforderlich, kann bei Stift- oder Mausbedienung aber weiterhin angezeigt werden.'] },
      { heading: 'Resistive Touchscreens', paragraphs: ['Zwei transparente leitfähige Schichten liegen mit sehr kleinem Abstand übereinander. Druck bringt sie lokal in Kontakt. Der Controller misst die Spannungsverhältnisse in X- und Y-Richtung und bestimmt daraus den Berührungspunkt.', 'Praxisbeispiel: An industriellen Bedienpanelen kann eine resistive Oberfläche sinnvoll sein, wenn Beschäftigte mit Arbeitshandschuhen bedienen oder ein einfacher Kunststoffstift verwendet werden soll. Entscheidend sind zusätzlich die konkrete Schutzart und die Eignung für die Umgebungsbedingungen.'], bullets: ['Bedienung mit Finger, Handschuh oder einfachem Stift möglich', 'Funktioniert durch Druck und nicht durch die elektrische Leitfähigkeit des Fingers', 'Zusätzliche Folien können Lichtdurchlässigkeit, Kontrast und Kratzfestigkeit beeinträchtigen', 'Weiterhin sinnvoll in Industrie, Medizintechnik und robusten Spezialgeräten'], image: { src: '/images/hardware/touchscreen/touchscreen-resistiv-industrie-neu.webp', alt: 'Ein Beschäftigter bedient ein robustes Industriepanel mit einem Arbeitshandschuh', caption: 'Beispiel Industriepanel: Die druckabhängige Eingabe eines resistiven Touchscreens ermöglicht die Bedienung mit Arbeitshandschuhen. KI-generiertes Beispielbild.' } },
      { heading: 'Kapazitive Touchscreens', paragraphs: ['Projiziert-kapazitive Systeme bilden mit transparenten Elektroden ein Sensorfeld. Ein leitfähiger Finger verändert die lokale Kapazität; der Controller berechnet daraus die Position. Die vereinfachte Aussage, der Benutzer „erde“ den Bildschirm, beschreibt moderne Mehrpunkt-Systeme nur unvollständig.', 'Praxisbeispiel: Smartphones und Tablets verwenden projiziert-kapazitive Sensorik für leichte Berührungen und gleichzeitige Mehrfingergesten.'], bullets: ['Heute bei Smartphones, Tablets und vielen Notebooks vorherrschend', 'Sehr leichte Berührung und Mehrfingergesten möglich', 'Normale Handschuhe oder passive Kunststoffstifte funktionieren nicht immer', 'Aktive oder speziell kapazitive Stifte können zusätzliche Präzision bieten'], image: { src: '/images/hardware/touchscreen/touchscreen-multitouch-tablet.webp', alt: 'Zwei Finger führen auf einem Tablet eine Vergrößerungsgeste aus', caption: 'Beispiel Tablet: Der Controller erfasst mehrere Berührungspunkte gleichzeitig und die Software interpretiert deren Bewegung als Zoom-Geste.' } },
      { heading: 'Induktive beziehungsweise elektromagnetische Stifteingabe', paragraphs: ['Eine Sensormatrix erzeugt oder erfasst ein elektromagnetisches Feld und kommuniziert mit einem passenden Stift. Systeme können Position, Abstand, Druck, Neigung und teilweise Stifttasten erfassen. Je nach Technik wird der Stift induktiv versorgt oder besitzt eine eigene Energiequelle. Diese Technik wird häufig mit einem kapazitiven Touchscreen kombiniert.', 'Praxisbeispiel: Grafiktabletts und Stift-Displays werden für digitales Zeichnen, Bildbearbeitung, technische Skizzen und handschriftliche Eingaben eingesetzt. Die separate Stifterkennung ermöglicht eine deutlich präzisere Eingabe als ein Finger.'], image: { src: '/images/hardware/touchscreen/touchscreen-induktiv-grafiktablett.webp', alt: 'Grafiktablett mit passendem elektromagnetisch erfasstem Stift', caption: 'Beispiel Grafiktablett: Die Sensorfläche erfasst den passenden Stift präzise und kann je nach System auch Abstand, Druck und Neigung auswerten. Bild: Tobias Rütten/Metoc und Keraunoscopia, CC BY-SA 3.0, via Wikimedia Commons; für das Web konvertiert.' } },
      { heading: 'SAW – Surface Acoustic Wave', paragraphs: ['Sender, Empfänger und Reflektoren erzeugen Ultraschall-Oberflächenwellen über einer Glasscheibe. Eine Berührung absorbiert einen Teil der Welle; aus Zeitpunkt und Stärke der Veränderung wird die Position bestimmt.', 'Praxisbeispiel: SAW wurde und wird für größere Informations-, Kiosk- und Automatendisplays in kontrollierten Innenbereichen eingesetzt. Bei der Auswahl muss geprüft werden, ob Schmutz, Tropfen oder abgelegte Gegenstände die Messung stören können. Das abgebildete Terminal zeigt das Einsatzumfeld; seine konkrete Sensortechnik ist nicht aus dem äußeren Erscheinungsbild ableitbar.'], bullets: ['Hohe optische Klarheit, weil keine flächige leitfähige Folie benötigt wird', 'Für größere und robuste Bedienflächen geeignet', 'Verschmutzungen, Flüssigkeiten oder Gegenstände auf der Oberfläche können die Messung beeinflussen', 'Historische und spezielle Einsatzgebiete sind Terminals, Informationssysteme sowie Geräte mit erhöhten Anforderungen an robuste Glasoberflächen'], image: { src: '/images/hardware/touchscreen/touchscreen-fahrkartenautomat.webp', alt: 'Reisender bedient ein großes Touchscreen-Terminal an einem Bahnhof', caption: 'Beispiel Einsatzumfeld: Größere Kiosk- und Automatendisplays sind ein mögliches Anwendungsfeld für SAW. Die tatsächlich verbaute Touchtechnik muss anhand der Gerätedokumentation geprüft werden.' } },
      { heading: 'Das Touchpad', paragraphs: ['Ein Touchpad arbeitet meist kapazitiv. Es misst die Position und Bewegung eines oder mehrerer Finger auf einer Sensorfläche. Die Software setzt relative Bewegung in Zeigerbewegung um und interpretiert Tippen, Scrollen sowie Mehrfingergesten. Mechanische oder haptisch simulierte Klickflächen ergänzen die Positionsmessung.'], bullets: ['In Notebooks integrierte Alternative zur Maus', 'Multi-Touch-Gesten für Scrollen, Zoomen, Arbeitsflächenwechsel und weitere Betriebssystemfunktionen', 'Handballenerkennung soll unbeabsichtigte Eingaben beim Tippen verhindern', 'Einstellungen für Geschwindigkeit, Gesten und Barrierefreiheit hängen von Betriebssystem und Treiber ab'] },
      { heading: 'Typische Einsatzgebiete', bullets: ['Smartphones, Tablets und interaktive Displays', 'Notebooks und konvertierbare Geräte', 'Geldautomaten und Bankterminals', 'Fahrkartenautomaten und Reiseinformationssysteme', 'Industriebedienfelder und Medizingeräte', 'Kiosksysteme und Geräte mit erhöhtem Schutz gegen Vandalismus'] },
      { heading: 'Auswahlkriterien', table: {
        headers: ['Anforderung', 'Geeignete Überlegung'],
        rows: [
          ['Handschuh- oder Stiftbedienung', 'Resistiv, speziell ausgelegte kapazitive Technik oder ein aktiver Digitizer.'],
          ['Mehrfingergesten', 'Projiziert-kapazitive Sensorik.'],
          ['Hohe Zeichengenauigkeit', 'Induktiver beziehungsweise elektromagnetischer Digitizer mit passendem Stift.'],
          ['Robuste große Glasfläche', 'Je nach Umgebung SAW, Infrarot oder industriell ausgelegte kapazitive Technik.'],
          ['Umgebung mit Wasser oder Schmutz', 'Schutzart, Fehlberührungserkennung und konkrete Sensortechnik gemeinsam betrachten.'],
        ],
      } },
    ],
    notes: ['Alle relevanten Touchscreen-Techniken und Einsatzgebiete wurden ausführlich erklärt.', 'Die kapazitive Funktion wurde für moderne projiziert-kapazitive Mehrpunkt-Systeme präzisiert.', 'Die technische Einordnung wurde zeitunabhängig formuliert.', 'Nachteile von SAW bei Schmutz und Flüssigkeiten wurden ergänzt.', 'Touchpads wurden als eigenständige Eingabetechnik vollständig ergänzt.'],
    sources: [
      { label: 'USB-IF: HID Usage Tables für Touch- und Zeigegeräte', url: 'https://www.usb.org/hid' },
      { label: 'Microsoft Learn: Pointer and touch input', url: 'https://learn.microsoft.com/en-us/windows/apps/design/input/handle-pointer-input' },
      { label: 'Wikimedia Commons: Grafiktablett und Stift (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:Wacom_graphics_tablet_and_pen.png' },
    ],
  },
  '3-periepherie-ausgabegerate-3-1-drucker-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Drucker übertragen digitale Inhalte auf Papier, Etiketten, Folien oder andere Trägermedien. Hinter dem gemeinsamen Zweck stehen sehr unterschiedliche Druckverfahren. Für Auswahl, Betrieb und Administration sind deshalb nicht nur Auflösung und Geschwindigkeit, sondern auch Medien, Folgekosten, Druckvolumen, Schnittstellen, Treibermodell und Sicherheitsanforderungen entscheidend.',
    sections: [
      { heading: 'Aufgabe und Bauformen', paragraphs: [
        'Ein Drucker gibt Texte, Zahlen, Zeichen, Grafiken und Fotos dauerhaft oder für eine begrenzte Zeit auf einem physischen Medium aus. Ein Multifunktionsgerät verbindet den Drucker gewöhnlich mit Scanner und Kopierfunktion; je nach Modell kommen Fax, automatischer Dokumenteneinzug und Finishing-Funktionen hinzu. Für sehr hohe Auflagen oder industrielle Produktion werden keine typischen Arbeitsplatzdrucker, sondern Digitaldrucksysteme oder Druckmaschinen eingesetzt.',
        'Monochromdrucker besitzen nur ein schwarzes Farbmittel. Farbdrucker arbeiten meist mit Cyan, Magenta, Gelb und Schwarz (CMYK); Fotodrucker können zusätzliche Tinten verwenden. Randlosdruck, automatischer Duplexdruck, Sortieren, Heften oder Lochen sind geräteabhängige Funktionen und keine Eigenschaften eines bestimmten Druckverfahrens.',
      ] },
      { heading: 'Wichtige Kenngrößen und Leistungsmerkmale', table: {
        headers: ['Merkmal', 'Bedeutung in der Praxis'],
        rows: [
          ['Unterstützte Medien', 'Formate wie A4 oder A3, Grammatur, Umschläge, Etiketten, Rollen- oder Endlospapier und bedruckbarer Bereich.'],
          ['Auflösung', 'Druckpunkte pro Zoll (dpi). Hohe Zahlen allein garantieren keine hohe Bildqualität; Rasterung, Tröpfchengröße, Toner, Papier und Farbmanagement wirken ebenfalls mit.'],
          ['Geschwindigkeit', 'Seiten pro Minute (ppm) oder Images per Minute (ipm). Vergleichbar sind Werte nur bei gleichen Testbedingungen, Qualitätsstufen, Formaten und Simplex-/Duplexmodus.'],
          ['Druckvolumen', 'Das empfohlene monatliche Volumen beschreibt den sinnvollen Dauerbetrieb. Die maximale Einschaltdauer ist eine Belastungsgrenze und nicht das empfohlene Regelvolumen.'],
          ['Kosten', 'Neben Kaufpreis zählen Tinte oder Toner, Trommel, Fixiereinheit, Resttonerbehälter, Druckkopf, Wartung, Energie und Papier. Entscheidend sind Seitenkosten und Gesamtkosten (TCO).'],
          ['Konnektivität', 'USB, Ethernet und WLAN sind verbreitet. Für Netzwerkdruck sind unterstützte Protokolle, Authentifizierung, Verschlüsselung und zentrale Verwaltung wichtiger als die Buchse allein.'],
          ['Funktionen', 'Farbe, Duplex, randloser Druck, mehrere Papierzuführungen, Scanner, Dokumenteneinzug und Weiterverarbeitung müssen zum Arbeitsablauf passen.'],
        ],
      } },
      { heading: 'Typen-, Matrix-, Impact- und Non-Impact-Drucker', paragraphs: [
        'Ein Typendrucker besitzt vorgeformte Zeichen, beispielsweise auf einem Typenrad, und schlägt ein vollständiges Zeichen über ein Farbband auf das Papier. Solche Geräte sind heute historische Spezialtechnik. Ein Matrixdrucker setzt Zeichen und Grafiken dagegen aus einzelnen Punkten zusammen. Im weiten technischen Sinn arbeiten viele moderne Verfahren rasterförmig; im üblichen Sprachgebrauch meint „Matrixdrucker“ jedoch meist den Nadeldrucker.',
        'Impact-Drucker erzeugen das Bild durch einen mechanischen Anschlag auf Farbband und Medium. Non-Impact-Verfahren wie Tintenstrahl-, Laser- und viele Thermodrucker benötigen diesen Anschlag nicht. Die Einteilung ist unabhängig davon, ob monochrom oder farbig gedruckt wird.',
      ] },
      { heading: 'Nadeldrucker', paragraphs: [
        'Elektromagnetisch angesteuerte Nadeln schlagen durch ein Farbband auf das Papier. Während sich der Druckkopf zeilenweise bewegt, entsteht aus vielen Punkten das Druckbild. Häufige Bauformen besitzen 9 oder 24 Nadeln; mehr Nadeln ermöglichen feinere Zeichen, die Qualität hängt aber zusätzlich von Ansteuerung, Mechanik und Druckmodus ab.',
        'Der mechanische Druck kann mehrere Papierlagen beziehungsweise Durchschreibesätze beschriften. Traktoreinzüge transportieren Endlospapier über seitliche Führungslöcher. Deshalb bleiben Nadeldrucker beispielsweise für Lieferscheine, Werkstattaufträge, Protokolle und Formulare in rauen Umgebungen relevant. Nachteile sind Geräusch, begrenzte Grafik- und Fotoqualität sowie eine meist geringere Geschwindigkeit im hochwertigen Modus.',
      ], bullets: ['Impact-Verfahren mit Farbband', 'Original und mehrere Durchschläge in einem Arbeitsgang möglich', 'Geeignet für Endlospapier und robuste Spezialanwendungen', 'Auflösung wird in dpi angegeben; die Nadelzahl allein ist keine dpi-Angabe'], image: { src: '/images/hardware/drucker/nadeldrucker-endlospapier.webp', alt: 'Nadeldrucker mit mehrlagigem Endlospapier und seitlichen Führungslöchern', caption: 'Praxisbeispiel Nadeldruck: Der Traktoreinzug transportiert das perforierte Endlospapier; der mechanische Anschlag ermöglicht auch Durchschreibesätze. KI-generiertes Beispielbild.' } },
      { heading: 'Tintenstrahl- und Bubble-Jet-Druck', paragraphs: [
        'Tintenstrahldrucker erzeugen das Raster aus sehr kleinen Tintentröpfchen. Bei verbreiteten Drop-on-Demand-Systemen wird nur bei Bedarf ein Tropfen ausgestoßen. Thermische Tintenstrahltechnik erhitzt Tinte kurzzeitig und erzeugt eine Dampfblase; „Bubble Jet“ ist eine bekannte Bezeichnung für dieses Prinzip. Piezoelektrische Druckköpfe verformen dagegen ein Piezoelement und drücken dadurch Tinte aus der Düse.',
        'Tintenstrahler arbeiten leise und eignen sich je nach Tinte, Papier und Farbmanagement sehr gut für Farbgrafiken und Fotos. Längere Stillstandszeiten können Düsen eintrocknen lassen; Reinigungszyklen verbrauchen Tinte. Geräte mit Tintentanks können bei hohem Volumen deutlich niedrigere Seitenkosten erreichen als kleine Patronensysteme. Wischfestigkeit, Lichtbeständigkeit und Dokumentenechtheit hängen von Tinte, Medium und einer gegebenenfalls vorhandenen Zertifizierung ab.',
      ] },
      { heading: 'Elektrofotografie: Laser- und LED-Drucker', paragraphs: [
        'Laser- und LED-Drucker arbeiten beide elektrofotografisch. Eine Fotoleitertrommel wird zunächst gleichmäßig elektrisch geladen. Licht entlädt oder verändert gezielt die Stellen, die zum Druckbild gehören. Geladene Tonerpartikel haften am latenten Bild, werden auf das Papier übertragen und anschließend in der Fixiereinheit durch Wärme und Druck dauerhaft mit dem Papier verbunden. Zum Schluss wird die Trommel gereinigt und für die nächste Seite vorbereitet.',
        'Beim Laserdruck lenkt eine Optik den modulierten Laserstrahl zeilenweise über die Trommel. Beim LED-Druck belichtet eine feststehende LED-Zeile die Seitenbreite. Daraus folgt nicht automatisch, dass jedes LED-Gerät schneller, billiger oder zuverlässiger als jedes Lasergerät ist; die konkrete Konstruktion entscheidet. Moderne Geräte erreichen sehr unterschiedliche Geschwindigkeiten, weshalb die alte pauschale Angabe von 6 bis 25 Seiten pro Minute nicht mehr aussagekräftig ist.',
        'Text und Linien wirken meist sehr scharf, Ausdrucke sind unmittelbar nach dem Fixieren weitgehend wischfest. „Dokumentenecht“ darf ein Ausdruck aber nur genannt werden, wenn das Gesamtsystem aus Gerät, Toner und Papier die dafür geforderten Eigenschaften beziehungsweise Nachweise erfüllt. Moderne Geräte weisen nur geringe Ozonwerte auf; bei Beschaffung und Aufstellung sind trotzdem Emissionswerte, Wartung und die Herstellerhinweise zu beachten. Großgeräte gehören nach dem Vorsorgeprinzip möglichst in einen separaten, gut belüfteten Raum.',
      ] },
      { heading: 'Thermodruckverfahren', table: {
        headers: ['Verfahren', 'Prinzip und typische Anwendung'],
        rows: [
          ['Thermodirektdruck', 'Heizelemente schwärzen eine wärmeempfindliche Beschichtung. Typisch für Kassenbons, Tickets und kurzlebige Versandetiketten; Wärme, Licht und Chemikalien können die Lesbarkeit beeinträchtigen.'],
          ['Thermotransferdruck', 'Der Druckkopf löst Wachs, Harz oder eine Mischung davon aus einem Farbband und überträgt sie auf Etikett oder Folie. Geeignet für haltbare Barcode-, Lager- und Typenschilder.'],
          ['Thermosublimation', 'Farbstoff wird durch Wärme in das Aufnahmemedium übertragen. Die regelbare Wärmemenge ermöglicht Farbabstufungen; verbreitet bei kompakten Fotodruckern und Ausweissystemen.'],
          ['ZINK', 'Farbbildner befinden sich bereits im Spezialpapier und werden durch unterschiedlich gesteuerte Wärme aktiviert. Das Verfahren benötigt keine Tintenpatrone, aber proprietäres Papier.'],
        ],
      }, paragraphs: ['Thermodirekt-, Thermotransfer- und Thermosublimationsdruck müssen technisch getrennt werden: Sie verwenden unterschiedliche Verbrauchsmaterialien und erzeugen Ausdrucke mit unterschiedlichen Eigenschaften.'], image: { src: '/images/hardware/drucker/thermotransfer-etikettendrucker.webp', alt: 'Industrieller Etikettendrucker gibt eine Reihe von Logistiketiketten aus', caption: 'Praxisbeispiel Thermotransfer: Rollenetiketten werden in Lager und Logistik dauerhaft mit maschinenlesbaren Kennzeichnungen bedruckt. KI-generiertes Beispielbild.' } },
      { heading: 'Plotter und Großformatdruck', paragraphs: [
        'Klassische Stiftplotter bewegen einen Stift über das Papier und zeichnen Vektoren als Linien. Für CAD-Zeichnungen, Baupläne, Karten, Poster, Banner, Fotodrucke und Reproduktionen werden heute überwiegend Großformat-Tintenstrahldrucker eingesetzt. Der Begriff „Plotter“ wird im Alltag trotzdem weiterhin für viele dieser Großformatgeräte verwendet.',
        'Ein Schneideplotter führt statt eines Stifts ein Messer durch Folie, Papier oder andere geeignete Materialien. Beim Schleppmesser richtet sich die frei drehbare Klinge durch die Bewegung aus; enge Ecken benötigen einen Messer-Offset und können durch Überfahrt korrigiert werden. Ein Tangentialmesser wird aktiv in Schneidrichtung gedreht, kann an einer Ecke angehoben und neu ausgerichtet werden und eignet sich deshalb für präzise Konturen sowie anspruchsvollere Materialien. Kombinationsgeräte können zuerst drucken und danach anhand von Passmarken konturgenau schneiden.',
        'Ein sogenannter Laserplotter ist fachlich meist ein Laserschneider oder Lasergravierer: Eine fokussierte Strahlquelle schneidet oder graviert geeignete Werkstoffe berührungslos. Materialeignung, Absaugung, Brandschutz, Einhausung und Laserschutz sind zwingend zu beachten. PVC darf wegen korrosiver und gesundheitsschädlicher Zersetzungsprodukte nicht einfach laserbearbeitet werden.',
      ], image: { src: '/images/hardware/drucker/grossformatdrucker-cad.webp', alt: 'Großformatdrucker gibt einen großformatigen technischen Plan aus', caption: 'Praxisbeispiel Großformatdruck: Ein rollenbasierter Tintenstrahldrucker gibt CAD-Pläne über die gesamte Medienbreite aus. KI-generiertes Beispielbild.' } },
      { heading: 'Druckdaten und Seitenbeschreibungssprachen', table: {
        headers: ['Technik', 'Heutige Einordnung'],
        rows: [
          ['Hostbasiert / GDI', 'Der Rechner bereitet große Teile der Seite auf. Solche Geräte können günstig sein, sind aber stärker von passender Hersteller-Software und unterstützten Betriebssystemen abhängig. „GDI-Drucker“ ist keine allgemeine moderne Schnittstelle.'],
          ['PCL', 'Eine von HP entwickelte Familie von Drucker- und Seitenbeschreibungssprachen. Unterstützung, Funktionsumfang und Treiber entscheiden über die Plattformkompatibilität; PCL bedeutet nicht automatisch Betriebssystemunabhängigkeit.'],
          ['PostScript', 'Programmierbare, geräteunabhängige Seitenbeschreibungssprache von Adobe, weiterhin relevant in Publishing- und Prepress-Workflows. Sie ist weder nur für Apple-Systeme vorgesehen noch dort die einzige Druckmöglichkeit.'],
          ['PDF', 'Dokumentenformat mit festem Seitenlayout. PDF übernahm Konzepte des PostScript-Abbildungsmodells, ist aber nicht einfach ein eingeschränkter PostScript-Befehlssatz. Drucker oder Drucksysteme können PDF direkt oder nach vorheriger Rasterung verarbeiten.'],
          ['IPP Everywhere / modernes Drucken', 'IPP-basierter, herstellerübergreifender Ansatz für Erkennung, Fähigkeiten und Druckaufträge ohne modellspezifischen Treiber. Moderne Windows-Druckfunktionen, Linux/CUPS, macOS und weitere Systeme unterstützen IPP-basierte Workflows.'],
        ],
      } },
      { heading: 'Spooler, Warteschlange und sicherer Betrieb', paragraphs: [
        'Der Druck-Spooler nimmt Druckaufträge entgegen, legt sie vorübergehend ab und übergibt sie in der passenden Reihenfolge an Drucker oder Printserver. Benutzer können Aufträge pausieren oder löschen; Administratoren verwalten Berechtigungen, Treiber beziehungsweise Print-Support-Anwendungen, Warteschlangen, Protokolle und Quoten.',
        'Drucker sind Netzwerkgeräte und müssen wie andere IT-Systeme abgesichert werden. Dazu gehören Firmware-Updates, starke Administrationskennwörter, HTTPS und verschlüsseltes IPP, deaktivierte Altprotokolle, getrennte Netze oder geeignete Firewallregeln sowie geschütztes Drucken mit Freigabe am Gerät. Nicht mehr unterstützte Geräte können trotz funktionierender Mechanik ein Sicherheits- und Kompatibilitätsrisiko darstellen.',
      ] },
      { heading: 'Auswahl in typischen Szenarien', table: {
        headers: ['Szenario', 'Naheliegende Technik'],
        rows: [
          ['Viele Textseiten im Büro', 'Monochromer elektrofotografischer Drucker mit passendem empfohlenem Volumen, Duplex und sicherer Netzwerkanbindung.'],
          ['Fotos und hochwertige Farbgrafiken', 'Geeigneter Tintenstrahl- oder Thermosublimationsdrucker mit abgestimmtem Papier und Farbmanagement.'],
          ['Durchschreibesätze und Endlospapier', 'Nadeldrucker mit Traktoreinzug.'],
          ['Kurzlebige Bons und Tickets', 'Thermodirektdrucker.'],
          ['Haltbare Barcode- und Industrieetiketten', 'Thermotransferdrucker mit zum Material passendem Farbband.'],
          ['CAD-Pläne, Karten und Poster', 'Großformat-Tintenstrahldrucker; für Folienkonturen ein Schneide- oder Print-and-Cut-System.'],
        ],
      } },
    ],
    notes: [
      'Behandelt werden Kenngrößen, Einteilungen, Nadel-, Tintenstrahl-, Bubble-Jet-, Laser-, LED- und Thermodruck, Plotterarten sowie GDI, PCL und PostScript.',
      'Der elektrofotografische Ablauf wurde korrigiert: Der Toner wird vor der Fixierung auf das Papier übertragen; das Papier wird nicht zuerst erwärmt und danach über die Trommel geführt.',
      'Veraltete pauschale Aussagen zu Druckgeschwindigkeit, Dokumentenechtheit, Ozon, LED-Vorteilen und Betriebssystemabhängigkeit wurden durch geräte- und standardbezogene Einordnungen ersetzt.',
      'Thermodirektdruck, Thermotransfer, Thermosublimation und ZINK wurden fachlich getrennt; moderne IPP-basierte Druckwege und grundlegende Druckersicherheit wurden ergänzt.',
    ],
    sources: [
      { label: 'Microsoft: Modern Print Platform und Windows Protected Print Mode', url: 'https://support.microsoft.com/en-us/windows/modern-print-platform-4f59fa38-3419-41c7-a6a7-8ca4e21f70bc' },
      { label: 'Printer Working Group: IPP Everywhere', url: 'https://pwg.org/ipp/everywhere.html' },
      { label: 'ISO/IEC 24734:2021 – Messung der Druckproduktivität', url: 'https://www.iso.org/standard/74235.html' },
      { label: 'ISO/IEC 24711:2021 – Reichweite von Tintenpatronen', url: 'https://www.iso.org/standard/77902.html' },
      { label: 'Adobe: PostScript Language Reference', url: 'https://www.adobe.com/jp/print/postscript/pdfs/PLRM.pdf' },
      { label: 'Umweltbundesamt: Emissionsarme Laserdrucker und Blauer Engel', url: 'https://www.umweltbundesamt.de/themen/laserdrucker-dem-blauen-engel' },
      { label: 'BAuA: Tonerstaub und Emissionen von Druckern und Kopierern', url: 'https://www.baua.de/DE/Angebote/Publikationen/Fokus/artikel17' },
    ],
  },
  '3-periepherie-ausgabegerate-3-2-bildschirme-neu-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Bildschirme wandeln digitale Bildsignale in sichtbare Informationen um. Die Entwicklung reicht von schweren Kathodenstrahlröhren über Plasma- und LCD-Technik bis zu heutigen OLED- und Mini-LED-Geräten. Für die Beurteilung eines Monitors müssen Paneltechnik, Bildqualität, Signalweg, Ergonomie und Einsatzgebiet gemeinsam betrachtet werden.',
    sections: [
      { heading: 'CRT-Monitor: die Kathodenstrahlröhre', paragraphs: [
        'Die Kathodenstrahlröhre (Cathode Ray Tube, CRT) entwickelte sich aus der Ende des 19. Jahrhunderts entstandenen Braunschen Röhre. Max Dieckmann und Gustav Glage demonstrierten 1906 eine frühe Bildübertragung mit einer Kathodenstrahlröhre. Die pauschale Aussage, dies sei die erste technische Umsetzung eines bildgebenden Verfahrens gewesen, ist zu weitgehend: Mechanische und fotografische Bildverfahren existierten bereits zuvor.',
        'Im evakuierten Glaskolben erzeugt eine Elektronenkanone einen gebündelten Elektronenstrahl. Ablenkspulen führen ihn zeilenweise über die Leuchtstoffschicht an der Innenseite der Frontscheibe. Die Strahlintensität bestimmt die Helligkeit. Farb-CRTs verwenden drei Farbkomponenten und eine Loch- oder Streifenmaske, damit die Strahlen die passenden roten, grünen und blauen Leuchtstoffe treffen.',
        'CRT-Monitore besitzen keine feste Pixelmatrix wie ein LCD und können verschiedene Auflösungen ohne die typische Skalierungsunschärfe eines Flachbildschirms darstellen. Dem stehen große Bautiefe, hohes Gewicht, Leistungsaufnahme, geometrische Verzerrungen und mögliche Flimmerwahrnehmung gegenüber. Heute sind CRTs vor allem historisch, in Sammlungen und in wenigen Spezialanwendungen relevant.',
      ] },
      { heading: 'Progressive und Interlaced', paragraphs: [
        'Beim Progressive Scan wird jedes Bild vollständig Zeile für Zeile übertragen. Beim Interlaced-Verfahren besteht ein Bild aus zwei zeitlich versetzten Halbbildern: zunächst werden beispielsweise die ungeraden, danach die geraden Zeilen übertragen. Das Verfahren reduzierte bei historischen Fernsehstandards die erforderliche Übertragungsbandbreite und zugleich das wahrgenommene Großflächenflimmern.',
        'Interlacing verbessert nicht grundsätzlich die Bildqualität. Bewegung zwischen den Halbbildern kann Kammartefakte und verringerte vertikale Bewegungsauflösung verursachen. Moderne Computermonitore arbeiten deshalb normalerweise progressiv; älteres Interlaced-Material wird für progressive Displays deinterlaced.',
      ] },
      { heading: 'Additive und subtraktive Farbdarstellung', table: {
        headers: ['Farbmodell', 'Prinzip und Einsatz'],
        rows: [
          ['RGB – additiv', 'Rotes, grünes und blaues Licht werden addiert. Schwarz bedeutet kein ausgesandtes Licht, Weiß entsteht bei hoher Intensität aller drei Komponenten. Typisch für Monitore, Projektoren und Lichttechnik.'],
          ['CMYK – subtraktiv', 'Cyan, Magenta, Gelb und Schwarz absorbieren Anteile des einfallenden Lichts. Typisch für Druckverfahren mit Tinte oder Toner.'],
        ],
      }, paragraphs: ['Scanner erfassen häufig rote, grüne und blaue Messkanäle, sind aber kein selbstleuchtendes additives Ausgabegerät. CMYK gehört zur subtraktiven Farbmischung; selbstleuchtende Anzeigen verwenden normalerweise RGB beziehungsweise ein erweitertes additives System.'] },
      { heading: 'RGB, sRGB und digitale Farbwerte', paragraphs: [
        'RGB beschreibt Farben durch drei Komponenten. Der Zahlenwert allein legt jedoch noch keine eindeutig wahrnehmbare Farbe fest; dafür werden ein konkreter Farbraum, ein Weißpunkt und eine Übertragungsfunktion benötigt. sRGB ist der verbreitete Standardfarbraum für Web- und Büroinhalte und wurde als IEC 61966-2-1 standardisiert. Größere Farbräume wie Display P3 oder Adobe RGB können stärker gesättigte Farben abbilden, benötigen aber einen farbverwalteten Arbeitsablauf.',
        'Bei 8 Bit pro Kanal stehen 256 Codewerte je Rot-, Grün- und Blaukanal zur Verfügung. Daraus entstehen 256³ = 16.777.216 mögliche RGB-Kombinationen. 10 Bit pro Kanal ergeben 1.024 Stufen und über eine Milliarde Kombinationen; dies kann feinere Farbverläufe ermöglichen. 16-Bit-Dateiformate sind für Bearbeitung und Messdaten sinnvoll, bedeuten aber nicht, dass ein gewöhnlicher Monitor tatsächlich 16 Bit pro Kanal darstellen kann.',
      ], table: {
        headers: ['Darstellung', 'Rot', 'Grün', 'Blau'],
        rows: [
          ['Dezimal', '80', '200', '130'],
          ['Binär', '0101 0000', '1100 1000', '1000 0010'],
          ['Hexadezimal', '50', 'C8', '82'],
        ],
      }, bullets: ['Das Beispiel ergibt die CSS-Farbe #50C882.', 'Farbtiefe beschreibt Codewerte; Farbraumabdeckung beschreibt den erreichbaren Bereich realer Farben.', 'Ein großer Farbraum ist nur mit korrekten Profilen und passenden Inhalten zuverlässig nutzbar.'] },
      { heading: 'Qualitätsparameter eines Monitors', table: {
        headers: ['Kennwert', 'Aussage und mögliche Falle'],
        rows: [
          ['Auflösung und Pixeldichte', '1920 × 1080, 2560 × 1440 oder 3840 × 2160 nennen die Pixelzahl. Erst zusammen mit der Diagonale ergibt sich die Pixeldichte in ppi und damit die wahrgenommene Feinheit.'],
          ['Bildwiederholfrequenz', 'Hertz gibt vollständige Aktualisierungen pro Sekunde an. Mehr Hertz kann Bewegungen und Eingaben flüssiger wirken lassen, setzt aber eine passende Signalquelle und Schnittstelle voraus.'],
          ['Reaktionszeit', 'Beschreibt Pixelübergänge, nicht die gesamte Eingabeverzögerung. Herstellerwerte sind wegen unterschiedlicher Messmethoden nur eingeschränkt vergleichbar.'],
          ['Input Lag', 'Zeit zwischen Eingangssignal und sichtbarer Reaktion. Für interaktive Anwendungen wichtiger als die Pixelreaktionszeit allein.'],
          ['Helligkeit', 'Leuchtdichte in cd/m². Benötigte Werte hängen von Umgebungslicht, Reflexionen, SDR/HDR und Anwendung ab.'],
          ['Kontrast', 'Verhältnis zwischen Weiß- und Schwarzwert. Statischer Kontrast ist hilfreicher als kaum vergleichbare dynamische Marketingwerte. Local Dimming verändert den wahrgenommenen Kontrast szenenabhängig.'],
          ['Farbraum und Farbgenauigkeit', 'Abdeckung etwa von sRGB, Display P3 oder Adobe RGB ist von Farbabweichung und Kalibrierbarkeit zu trennen. Für farbkritische Arbeit zählen Messwerte und Profile.'],
          ['Farbtiefe und HDR', '8 oder 10 Bit pro Kanal beeinflussen Abstufungen. HDR benötigt zusätzlich ausreichende Helligkeit, Kontrast, Farbraum, passende Inhalte und korrektes Tone Mapping.'],
          ['Blickwinkel', 'Gibt an, aus welchem Winkel das Bild noch bestimmte Mindestkriterien erfüllt. Angaben wie 178°/178° bedeuten nicht, dass Farbe und Kontrast bis zum Rand unverändert bleiben.'],
          ['Energie', 'Das EU-Label von A bis G nennt für elektronische Displays Verbrauchswerte für SDR und gegebenenfalls HDR sowie Diagonale und Auflösung.'],
        ],
      } },
      { heading: 'Bildsynchronisation und Bewegungsdarstellung', paragraphs: [
        'V-Sync begrenzt die Bildausgabe der Grafikkarte auf den festen Aktualisierungsrhythmus des Monitors und verhindert damit sichtbare Bildrisse (Tearing), kann aber Wartezeit und Verzögerung erzeugen. Variable Refresh Rate (VRR) lässt den Monitor seinen Aktualisierungszeitpunkt innerhalb eines unterstützten Bereichs an die Ausgabe der Grafikkarte anpassen.',
        'FreeSync und G-SYNC bezeichnen Implementierungen beziehungsweise Ökosysteme für variable Bildwiederholraten. Entscheidend sind die tatsächlich unterstützte Spanne, Schnittstelle, Zertifizierung und Kombination aus Grafikkarte, Treiber, Kabel und Monitor. Eine hohe Hertz-Zahl, VRR und kurze Pixelreaktionszeit lösen jeweils unterschiedliche Probleme.',
      ] },
      { heading: 'Monitoranschlüsse im Überblick', table: {
        headers: ['Anschluss', 'Signal und heutige Einordnung'],
        rows: [
          ['VGA / DE-15', 'Analoges RGB-Signal, 1987 mit IBMs VGA verbreitet. Heute veraltet und anfällig für Qualitätsverluste durch Wandlung, Kabel und hohe Pixeltakte.'],
          ['DVI-A', 'Nur analoges Videosignal; selten und veraltet.'],
          ['DVI-D', 'Digitales Videosignal. Single Link und Dual Link unterscheiden sich in der verfügbaren Datenrate. Audio ist nicht als allgemeine DVI-Funktion vorauszusetzen.'],
          ['DVI-I', 'Führt digitale und analoge Signalanteile; passive Adapter funktionieren nur, wenn die benötigte Signalart tatsächlich vorhanden ist.'],
          ['HDMI', 'Digitales Video und Audio für Unterhaltungselektronik und PCs. Die aktuelle HDMI-2.2-Spezifikation erhöht die maximale Bruttodatenrate auf bis zu 96 Gbit/s; konkrete Geräte müssen aber nicht alle Funktionen einer Spezifikation beherrschen.'],
          ['DisplayPort', 'Digitales Video und Audio, für PC-Monitore besonders verbreitet. Unterstützt je nach Version und Gerät unter anderem MST, Adaptive-Sync und Display Stream Compression. DisplayPort 2.1 definiert UHBR-Betriebsarten; Kabel und Endgeräte müssen die gewünschte Datenrate unterstützen.'],
          ['USB-C', 'Der Stecker allein garantiert kein Bildsignal. Video ist beispielsweise über DisplayPort Alt Mode oder Thunderbolt möglich; verfügbare Lanes, Datenrate, USB-Daten und Ladeleistung hängen von beiden Geräten und dem Kabel ab.'],
        ],
      }, gallery: [
        { src: '/images/hardware/bildschirme/anschluesse/vga.webp', alt: 'Blauer VGA-Stecker mit 15 Kontaktstiften', caption: 'VGA (DE-15): analoger Monitoranschluss mit 15 Kontaktstiften. Foto: Swift.Hg, CC BY-SA 3.0, via Wikimedia Commons; zugeschnitten und für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/dvi.webp', alt: 'Weißer digitaler DVI-D-Stecker', caption: 'DVI-D: digitaler Monitoranschluss; die Kontaktbelegung unterscheidet Single Link und Dual Link. Foto: Greg Ebdon (Vanderdecken), CC BY-SA 3.0, via Wikimedia Commons; zugeschnitten und für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/hdmi.webp', alt: 'HDMI-Stecker vom Typ A', caption: 'HDMI Typ A: verbreiteter digitaler Anschluss für Bild und Ton. Foto: Evan-Amos, gemeinfrei, via Wikimedia Commons; zugeschnitten und für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/displayport.webp', alt: 'Nahaufnahme eines DisplayPort-Steckers in voller Größe', caption: 'DisplayPort: Der Stecker in voller Größe besitzt eine charakteristisch abgeschrägte Ecke. Foto: D-Kuru/Wikimedia Commons, CC BY-SA 3.0 AT; zugeschnitten und für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/usb-c.webp', alt: 'USB-C-Stecker vor einer USB-C-Buchse', caption: 'USB-C: beidseitig steckbare Bauform. Der Anschluss kann ein Bildsignal übertragen, wenn Geräte und Kabel beispielsweise DisplayPort Alt Mode unterstützen. Foto: Wikideas1, CC0 1.0, via Wikimedia Commons; zugeschnitten und für das Web optimiert.' },
      ] },
      { heading: 'HDMI, DisplayPort, Kabel und Adapter', paragraphs: [
        'HDMI überträgt Bild, Mehrkanalton und Steuerinformationen seriell. HDCP ist ein optional beziehungsweise in bestimmten Geräteklassen erforderlicher Kopierschutzmechanismus für geschützte Inhalte, aber keine Voraussetzung dafür, dass HDMI grundsätzlich ein Bild überträgt. Seit HDMI 2.1 gehören unter anderem höhere Datenraten, Dynamic HDR, VRR und eARC zum möglichen Funktionsumfang; HDMI 2.2 ergänzt höhere Linkraten. Hersteller müssen deshalb die tatsächlich unterstützten Funktionen nennen, nicht nur eine Versionsnummer.',
        'DisplayPort unterstützt neben Bild und Ton beispielsweise Multi-Stream Transport für mehrere Displays und VESA Display Stream Compression. Mini DisplayPort bezeichnet eine kleinere Steckerform. USB-C kann DisplayPort-Signale über Alternate Mode führen; ein Kabel kann außerdem USB-Daten und USB Power Delivery transportieren. Welche Auflösung und Frequenz funktionieren, ergibt sich aus Auflösung, Farbtiefe, Chroma-Unterabtastung, HDR, Kompression und der schwächsten Komponente im gesamten Signalweg.',
        'Passive Adapter funktionieren nur zwischen elektrisch kompatiblen Signalarten und passenden Betriebsarten. Ein DVI-zu-HDMI-Adapter überträgt üblicherweise das digitale Videosignal; Audio hängt von Quelle und Umsetzung ab. Für VGA ist wegen der Digital-Analog-Wandlung ein aktiver Konverter erforderlich, wenn die Quelle kein analoges Signal bereitstellt.',
      ] },
      { heading: 'Plasmabildschirme – historisch relevante Flachbildtechnik', paragraphs: [
        'Bei einem Plasma Display Panel (PDP) bilden mit Edelgas gefüllte Zellen die Subpixel. Eine elektrische Entladung erzeugt ultraviolettes Licht, das rote, grüne oder blaue Leuchtstoffe anregt. Adressierungs-, Halte- und Löschphasen steuern die Zellen. Das Bild entsteht damit selbstleuchtend und benötigt keine separate Hintergrundbeleuchtung.',
        'Plasmafernseher boten gute Bewegungsschärfe, große Blickwinkel und für ihre Zeit starke Schwarz- und Kontrastwerte. Hohe Leistungsaufnahme und Wärmeentwicklung, Gewicht, Alterung der Leuchtstoffe und die Gefahr bleibender Einbrenneffekte waren Nachteile. Plasmadisplays sind heute keine verbreitete Präsentationstechnik mehr; die Massenproduktion endete bereits in den 2010er-Jahren.',
      ] },
      { heading: 'LCD, TFT und LED richtig einordnen', paragraphs: [
        'Ein Liquid Crystal Display (LCD) moduliert Licht mithilfe elektrisch ausgerichteter Flüssigkristalle, Polarisationsfiltern und Farbfiltern. Bei Aktiv-Matrix-LCDs steuert mindestens ein Dünnfilmtransistor (TFT) jedes Subpixel. Deshalb sind „LCD“ und „TFT“ keine konkurrierenden heutigen Bildschirmarten: Ein typischer LCD-Monitor ist zugleich ein TFT-LCD.',
        '„LED-Monitor“ bezeichnet im üblichen Handel meist ein LCD mit LED-Hintergrundbeleuchtung. Ältere LCDs verwendeten CCFL-Röhren. Edge-LED sitzt am Rand, Direct LED beziehungsweise Full Array verteilt LEDs hinter dem Panel; Full Array Local Dimming kann Zonen separat dimmen. Mini-LED verwendet sehr kleine LEDs und ermöglicht mehr Dimmzonen. QLED bezeichnet üblicherweise ein LCD mit Quantum-Dot-Farbumwandlung und ist nicht mit dem selbstleuchtenden OLED zu verwechseln.',
      ] },
      { heading: 'LCD-Paneltypen: TN, IPS und VA', table: {
        headers: ['Paneltyp', 'Typische Stärken', 'Typische Grenzen'],
        rows: [
          ['TN (Twisted Nematic)', 'Günstig, sehr schnelle Übergänge und hohe Bildraten möglich.', 'Farb- und Kontraständerungen aus schrägen Blickwinkeln; meist geringerer statischer Kontrast als VA.'],
          ['IPS (In-Plane Switching)', 'Stabile Blickwinkel, gute Farbdarstellung und große Auswahl für Büro, Kreativarbeit und Gaming.', 'Typischerweise geringerer Schwarzwert als VA; mögliches IPS-Glow. Preis und Geschwindigkeit hängen stark vom konkreten Modell ab.'],
          ['VA (Vertical Alignment)', 'Hoher nativer Kontrast und tieferer Schwarzwert als viele IPS- oder TN-Panels.', 'Einige Übergänge, besonders nahe Schwarz, können langsamer sein; Blickwinkel meist weniger farbstabil als bei guten IPS-Panels.'],
        ],
      }, paragraphs: ['Aus dem Paneltyp allein lassen sich Preis, Stromverbrauch, Geschwindigkeit und Gaming-Eignung nicht zuverlässig ableiten. Moderne Varianten überschneiden sich stark. Messwerte des konkreten Monitors sind deshalb verlässlicher als das Kürzel allein.'] },
      { heading: 'Passiv-Matrix-Displays', paragraphs: [
        'Bei einer Passivmatrix kreuzen sich Zeilen- und Spaltenelektroden; ein Pixel besitzt keinen eigenen dauerhaften TFT-Schalter. Das vereinfacht den Aufbau, führt bei klassischen LCDs aber zu Übersprechen, niedrigem Kontrast und langen Reaktionszeiten.',
        'Für PC-Monitore ist die klassische Passivmatrix praktisch bedeutungslos. Verwandte einfache Matrixansteuerungen existieren weiterhin in Segmentanzeigen und spezialisierten kleinen Displays. Aktiv-Matrix-Technik dominiert Computerbildschirme, Smartphones und Fernseher.',
      ] },
      { heading: 'OLED und MicroLED', paragraphs: [
        'Organic Light Emitting Diodes erzeugen Licht direkt in den einzelnen Subpixeln. Eine Hintergrundbeleuchtung ist nicht erforderlich; vollständig abgeschaltete Pixel ermöglichen sehr tiefes Schwarz, hohen wahrgenommenen Kontrast, schnelle Übergänge und große Blickwinkel. OLED ist eine etablierte Displaytechnik und wird in Smartphones, Fernsehern, Notebooks und Monitoren eingesetzt.',
        'Organische Materialien altern abhängig von Helligkeit, Temperatur und Nutzungsdauer. Lange statische Inhalte können ungleichmäßige Alterung und sichtbares Einbrennen begünstigen. Schutzmechanismen wie Pixelverschiebung, Logo-Dimmung und Ausgleichszyklen reduzieren das Risiko, beseitigen es aber nicht. Der Energiebedarf hängt stark vom Bildinhalt ab.',
        'MicroLED verwendet anorganische, selbstleuchtende LEDs als Subpixel und verbindet prinzipiell sehr hohe Helligkeit mit tiefem Schwarz. Herstellung, Ausbeute und Kosten sind jedoch anspruchsvoll; deshalb ist MicroLED derzeit vor allem in sehr großen oder hochpreisigen Spezialanzeigen zu finden.',
      ] },
      { heading: 'Allgemeine Vor- und Nachteile heutiger Flachbildschirme', table: {
        headers: ['Vorteile', 'Zu prüfende Grenzen'],
        rows: [
          ['Geringe Bautiefe und geringes Gewicht', 'Standfuß, Netzteil und Kühlung beeinflussen den tatsächlichen Platzbedarf.'],
          ['Scharfe Darstellung in nativer Auflösung', 'Abweichende Auflösungen benötigen Skalierung; Text und Linien können dadurch unschärfer werden.'],
          ['Hohe Auflösungen, Bildraten und große Diagonalen verfügbar', 'Schnittstelle, Kabel, GPU und Betriebssystemskalierung müssen dazu passen.'],
          ['LCDs zeigen kein CRT-typisches Rasterflimmern', 'PWM-Dimmung, Reflexionen, Helligkeit und Bewegungsdarstellung können trotzdem die Wahrnehmung beeinflussen.'],
          ['LCDs sind gegenüber dauerhaftem Einbrennen robuster als Plasma und OLED', 'Vorübergehende Bildretention und Defekte sind dennoch möglich; OLED benötigt bei statischen Inhalten besondere Aufmerksamkeit.'],
          ['Deutlich geringerer Raumbedarf als CRT', 'Paneltyp, Hintergrundbeleuchtung und Oberflächenbeschichtung bestimmen Kontrast und Blickwinkel.'],
        ],
      } },
      { heading: 'Pixelfehler, Ergonomie und Auswahl', paragraphs: [
        'Ein Pixelfehler kann ein dauerhaft helles oder dunkles Pixel beziehungsweise Subpixel sein. Die frühere ISO 13406-2 ist nicht mehr der aktuelle Bezugspunkt; Herstellerbedingungen und einschlägige Normen der ISO-9241-Reihe sind zu prüfen. Garantie und zulässige Fehlerzahl unterscheiden sich nach Produkt und Anbieter.',
        'Für einen PC-Arbeitsplatz sind Höhenverstellung, Neigung, ausreichender Sehabstand, blendfreie Aufstellung und passende Betriebssystemskalierung oft wichtiger als ein einzelner Spitzenwert. Blaulicht- oder Warmtonmodi können die Farbtemperatur am Abend verändern, ersetzen aber keine Pausen, angemessene Helligkeit und ergonomische Arbeitsgestaltung.',
      ], table: {
        headers: ['Einsatzgebiet', 'Sinnvolle Prioritäten'],
        rows: [
          ['Büro und Programmierung', 'Lesbare Pixeldichte, ergonomischer Standfuß, gute Skalierung, USB-C-Docking nach Bedarf und angemessene Helligkeit.'],
          ['Bild- und Videobearbeitung', 'Passender Farbraum, geringe Farbabweichung, Hardware- oder Softwarekalibrierung, gleichmäßige Ausleuchtung und geeignete HDR-Eigenschaften.'],
          ['Gaming und Echtzeitgrafik', 'Bildrate, VRR-Bereich, geringe Eingabeverzögerung, passende Reaktionszeiten und ausreichende Schnittstellenbandbreite.'],
          ['Dauerhafte statische Anzeigen', 'Einbrennrisiko, Betriebsdauer, Helligkeit, Kühlung und Signage-Freigabe berücksichtigen.'],
          ['Notebook-Docking', 'USB-C/Thunderbolt-Funktionen, Ladeleistung, Datenrate, Anzahl der Displays und Betriebssystemunterstützung gemeinsam prüfen.'],
        ],
      } },
    ],
    notes: [
      'Behandelt werden CRT, Interlacing, RGB/CMYK, Farbtiefe, Qualitätsparameter, VGA/DVI/HDMI/DisplayPort, Plasma, LCD/TFT, TN/IPS/VA, Passivmatrix und OLED.',
      'Plasma wurde als historische Technik und OLED als heute etablierte Displaytechnik eingeordnet; Mini-LED, QLED und MicroLED wurden zur aktuellen Abgrenzung ergänzt.',
      'Interlacing, LCD/LED-Begriffe, Panel-Vergleiche, Pixelfehlernormen und Farbtiefen wurden fachlich präzisiert beziehungsweise korrigiert.',
      'Die Schnittstellenübersicht wurde um HDMI 2.2, DisplayPort 2.1, USB-C DisplayPort Alt Mode, VRR, HDR und heutige Adaptergrenzen erweitert.',
    ],
    sources: [
      { label: 'W3C: sRGB und IEC 61966-2-1', url: 'https://www.w3.org/Graphics/Color/sRGB' },
      { label: 'W3C: CSS Color 4 – sRGB und moderne Farbräume', url: 'https://www.w3.org/TR/css-color-4/' },
      { label: 'HDMI Licensing Administrator: HDMI 2.2', url: 'https://www.hdmi.org/spec/hdmi2_1' },
      { label: 'VESA: DisplayPort 2.1', url: 'https://vesa.org/featured-articles/vesa-releases-displayport-2-1-specification/' },
      { label: 'VESA: DisplayPort Alt Mode über USB-C', url: 'https://vesa.org/featured-articles/vesa-brings-displayport-to-new-usb-type-c-connector/' },
      { label: 'VESA: DisplayHDR, Adaptive-Sync und ClearMR Standards', url: 'https://vesa.org/vesa-standards/' },
      { label: 'Europäische Kommission: Energielabel für elektronische Displays', url: 'https://energy-efficient-products.ec.europa.eu/product-list/electronic-displays_en' },
      { label: 'ISO: Ergonomie und Sichtbarkeit von Pixelfehlern', url: 'https://www.iso.org/standard/54117.html' },
      { label: 'Wikimedia Commons: VGA-Stecker – Swift.Hg (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:Male_VGA_connector.jpg' },
      { label: 'Wikimedia Commons: DVI-D-Stecker – Greg Ebdon / Vanderdecken (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:DVI_Connector.jpg' },
      { label: 'Wikimedia Commons: HDMI-Stecker – Evan-Amos (gemeinfrei)', url: 'https://commons.wikimedia.org/wiki/File:HDMI-Connector.jpg' },
      { label: 'Wikimedia Commons: DisplayPort-Stecker – D-Kuru (CC BY-SA 3.0 AT)', url: 'https://commons.wikimedia.org/wiki/File:DisplayPort_connector-male-front_PNr%C2%B00442.jpg' },
      { label: 'Wikimedia Commons: USB-C-Stecker und Buchse – Wikideas1 (CC0 1.0)', url: 'https://commons.wikimedia.org/wiki/File:USB-C_connector_and_receptacle.webp' },
    ],
  },
  '4-peripherie-schnittstellen-4-1-aufbau-architektur-pc-systeme-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Eine Rechnerarchitektur beschreibt, aus welchen Funktionseinheiten ein Computersystem besteht, wie diese zusammenarbeiten und welche Schnittstellen Software nutzen kann. Das Von-Neumann-Modell liefert dafür ein grundlegendes Denkmodell. Reale PCs, Server, Smartphones und eingebettete Systeme erweitern es heute durch Speicherhierarchien, mehrere Rechenkerne, spezialisierte Beschleuniger, Firmware und komplexe Ein-/Ausgabewege.',
    sections: [
      { heading: 'Rechnerarchitektur und Einsatzgebiet', paragraphs: [
        'Computer folgen nicht einem einzigen Bauplan. Ein modularer Desktop-PC setzt andere Prioritäten als ein Notebook, Server, Smartphone oder Industrie-PC. Entscheidend sind unter anderem Leistung, Energiebedarf, Kühlung, Erweiterbarkeit, Zuverlässigkeit, Echtzeitfähigkeit, Wartbarkeit und Kosten.',
        'Desktop-PCs bieten häufig austauschbare Massenspeicher, Arbeitsspeicher, Grafikkarten oder weitere PCI-Express-Karten. Notebooks und kompakte Systeme integrieren mehr Komponenten, können aber weiterhin über USB, USB4, Thunderbolt, Netzwerke und teils interne Steckplätze erweitert werden. Server ergänzen beispielsweise mehrere Prozessorsockel, große Speicherausstattung, Fehlerkorrektur, redundante Komponenten und Verwaltungsfunktionen. Industrie-PCs sind oft für lange Verfügbarkeit, definierte Schnittstellen, robuste Gehäuse und besondere Umgebungsbedingungen ausgelegt.',
      ], table: {
        headers: ['Systemklasse', 'Typische Prioritäten', 'Typische Bauweise'],
        rows: [
          ['Desktop-PC / Workstation', 'Leistung, Austauschbarkeit, lokale Erweiterungen', 'Modulares Mainboard, PCI Express, wechselbare Laufwerke und Kühllösungen'],
          ['Notebook', 'Mobilität, Energieeffizienz, geringe Bauhöhe', 'Viele verlötete oder hochintegrierte Komponenten; externe Erweiterung je nach Modell'],
          ['Server', 'Verfügbarkeit, Skalierbarkeit, Fernverwaltung und Datendurchsatz', 'ECC-Speicher, redundante Versorgung, mehrere Netzwerk- und Massenspeicherpfade'],
          ['Smartphone / Tablet', 'Sehr niedriger Energiebedarf, kompakte Abmessungen, abgestimmtes Gesamtsystem', 'System-on-Chip mit CPU, GPU, Medien-, KI-, Sicherheits- und I/O-Funktionen'],
          ['Industrie- und Embedded-PC', 'Robustheit, lange Produktpflege, definierte Schnittstellen oder Echtzeitverhalten', 'Anwendungsspezifisch; von modularen IPCs bis zu vollständig integrierten Systemen'],
        ],
      } },
      { heading: 'Das IBM-PC-Konzept und moderne Plattformen', paragraphs: [
        'Der 1981 vorgestellte IBM PC 5150 verwendete zahlreiche marktübliche Komponenten und veröffentlichte technische Informationen. Dadurch konnten andere Hersteller kompatible Hardware und Software entwickeln. Diese Entwicklung förderte einen großen Markt aus austauschbaren Komponenten, Erweiterungskarten, Betriebssystemen und Anwendungen. Der heutige PC ist jedoch kein unverändertes IBM-System: PCI Express, UEFI, ACPI, USB, moderne Speichercontroller und viele weitere Standards haben die Plattform grundlegend weiterentwickelt.',
        'Ein stärker integrierter Plattformansatz stimmt Hardware, Firmware, Betriebssystem und Treiber für eine begrenzte Zahl von Gerätekonfigurationen aufeinander ab. Das kann Energieeffizienz, Sicherheit und Testbarkeit verbessern, schränkt aber häufig Reparatur und Austauschbarkeit ein. Auch Smartphones und Tablets erkennen Hardware, initialisieren Geräte und verwenden Treiber; diese Komponenten werden lediglich meist vom Plattformhersteller vorgegeben und gemeinsam ausgeliefert.',
        'Modularität und Integration bilden keinen harten Gegensatz. Moderne PCs integrieren Speichercontroller, Grafikeinheiten und weitere Funktionen im Prozessor oder Chipsatz, bleiben aber über standardisierte interne und externe Schnittstellen erweiterbar. Umgekehrt können hochintegrierte Geräte über Dockingstationen, Netzwerke oder drahtlose Verbindungen umfangreiche Peripherie nutzen.',
      ] },
      { heading: 'Das Von-Neumann-Modell', paragraphs: [
        'John von Neumanns Bericht von 1945 beschrieb wesentliche Prinzipien eines speicherprogrammierten elektronischen Rechners. Beim Von-Neumann-Modell liegen Programmbefehle und zu verarbeitende Daten im selben Speicher und werden über gemeinsame Verbindungswege übertragen. Die vier grundlegenden Funktionseinheiten sind Rechenwerk, Steuerwerk, Speicher sowie Ein- und Ausgabe.',
        'Rechenwerk und Steuerwerk werden im vereinfachten Modell zur Central Processing Unit (CPU) zusammengefasst. Die Arithmetic Logic Unit (ALU) führt arithmetische und logische Operationen aus. Das Steuerwerk koordiniert den Befehlsablauf. Register halten unmittelbar benötigte Befehle, Adressen und Zwischenergebnisse. Speicher und Ein-/Ausgabe kommunizieren über ein Bussystem beziehungsweise über moderne Punkt-zu-Punkt-Verbindungen und Controller.',
      ], image: { src: '/images/hardware/architektur/von-neumann-modell.svg', alt: 'Blockdiagramm des Von-Neumann-Modells mit CPU, gemeinsamem Speicher und Ein- und Ausgabe', caption: 'Vereinfachtes Von-Neumann-Modell: Befehle und Daten liegen in einem gemeinsamen Speicher. Eigene, fachlich aktualisierte Darstellung.' } },
      { heading: 'Befehlszyklus: Holen, Dekodieren und Ausführen', paragraphs: [
        'Im Grundmodell arbeitet die CPU Befehle der Reihe nach ab. Der Befehlszähler enthält die Adresse des nächsten Befehls. Beim Fetch wird der Befehl aus dem Speicher geholt, beim Decode interpretiert das Steuerwerk Operation und Operanden, beim Execute führen Rechenwerk oder andere Funktionseinheiten die Operation aus. Danach werden Ergebnisse gespeichert und der Befehlszähler fortgeführt oder durch einen Sprung verändert.',
        'Moderne Prozessoren beschleunigen diesen Ablauf unter anderem durch Pipelines, mehrere Ausführungseinheiten, Out-of-Order-Ausführung, Sprungvorhersage, SIMD-Befehle und mehrere Kerne. Für Software bleibt dennoch ein definiertes Instruction Set Architecture (ISA) sichtbar, beispielsweise x86-64 oder Arm. Die interne Mikroarchitektur darf Befehle parallel oder in anderer Reihenfolge bearbeiten, muss aber das architektonisch festgelegte Ergebnis liefern.',
      ], timeline: [
        { label: '1. Fetch', text: 'Die CPU fordert den nächsten Maschinenbefehl über seine Speicheradresse an.' },
        { label: '2. Decode', text: 'Das Steuerwerk bestimmt Operation, Operanden und benötigte Funktionseinheiten.' },
        { label: '3. Execute', text: 'ALU, Lade-/Speichereinheit oder eine spezialisierte Einheit führt die Operation aus.' },
        { label: '4. Write-back', text: 'Das Ergebnis wird in ein Register oder den Speicher geschrieben; anschließend folgt der nächste Befehl.' },
      ] },
      { heading: 'Datenbus, Adressbus und Steuerbus', paragraphs: [
        'Das klassische Bussystem wird funktional in Datenbus, Adressbus und Steuerbus gegliedert. Diese Einteilung beschreibt die Aufgabe der übertragenen Signale. In einer vereinfachten Parallelbus-Darstellung können dafür eigene Leitungsgruppen existieren. Moderne serielle Punkt-zu-Punkt-Verbindungen wie PCI Express übertragen Adressen, Nutzdaten und Steuerinformationen dagegen als strukturierte Pakete über gemeinsame Lanes.',
        'Die Busbreite darf nicht pauschal mit der Wortbreite der CPU gleichgesetzt werden. Adress-, Daten- und Übertragungsbreiten hängen von Prozessor, Betriebsart und konkreter Schnittstelle ab. Auch die physisch vorhandene Adressbreite kann kleiner sein als der theoretische Adressraum einer Befehlssatzarchitektur.',
      ], table: {
        headers: ['Busart', 'Aufgabe', 'Typische Richtung'],
        rows: [
          ['Datenbus', 'Transportiert Befehle, Operanden und Ergebnisse zwischen CPU, Speicher und Ein-/Ausgabe.', 'Bidirektional: Daten werden gelesen und geschrieben.'],
          ['Adressbus', 'Bestimmt, welche Speicherzelle oder welches adressierbare Gerät angesprochen wird.', 'Im Grundmodell überwiegend von der CPU beziehungsweise dem Bus-Master zum Ziel.'],
          ['Steuerbus', 'Überträgt Steuersignale und Zustände, beispielsweise Lesen, Schreiben, Interrupt, Takt- oder Bestätigungssignale.', 'Je nach Signal in beide Richtungen.'],
        ],
      } },
      { heading: 'Von-Neumann-Flaschenhals und Speicherhierarchie', paragraphs: [
        'Wenn Befehle und Daten denselben Übertragungsweg zum Speicher nutzen, begrenzt dessen Bandbreite den möglichen Datendurchsatz. Dieses Missverhältnis zwischen schneller Verarbeitung und vergleichsweise langsamer Speicherbereitstellung wird als Von-Neumann-Flaschenhals bezeichnet.',
        'Moderne Systeme mildern den Engpass mit Registern, mehreren Cache-Stufen, Prefetching, breiten Speicherkanälen, getrennten Befehls- und Datencaches sowie Direct Memory Access (DMA). Viele CPUs folgen damit intern einer modifizierten Harvard-Architektur, obwohl Programme weiterhin einen weitgehend gemeinsamen Adressraum sehen. Der Engpass verschwindet nicht: Cache-Fehler, Speicherlatenz, NUMA-Effekte und begrenzte Bandbreite beeinflussen die Leistung weiterhin erheblich.',
      ] },
      { heading: 'Erweiterte Architektur eines heutigen PC-Systems', paragraphs: [
        'Eine erweiterte Darstellung ergänzt CPU, Speicher und Ein-/Ausgabe um Taktgeber, Verbindungsstrukturen und Peripherie. In heutigen Systemen enthält die CPU mehrere Kerne und Cache-Stufen; ein integrierter Speichercontroller verbindet den Arbeitsspeicher. PCI Express stellt serielle Punkt-zu-Punkt-Verbindungen für Grafikkarten, NVMe-SSDs und weitere Controller bereit. Ein Plattformcontroller bündelt je nach System zusätzliche USB-, Audio-, Netzwerk- und Massenspeicherfunktionen.',
        'Ein einzelner gemeinsamer Systembus ist daher kein vollständiges Abbild eines modernen PCs. Komponenten kommunizieren über unterschiedliche Verbindungsstrukturen mit jeweils eigener Bandbreite, Latenz und Aufgabe. Die logischen Funktionen von Daten-, Adress- und Steuerbus bleiben erhalten, werden auf seriellen Links jedoch häufig in Paketen und Protokollschichten abgebildet. SoCs integrieren einen großen Teil dieser Funktionen auf einem Chip oder Chip-Package. Taktgeber und Spannungsversorgung werden dynamisch gesteuert; nicht alle Komponenten laufen mit demselben Takt.',
      ], image: { src: '/images/hardware/architektur/moderne-pc-architektur.svg', alt: 'Blockdiagramm einer modernen PC-Architektur mit CPU, Arbeitsspeicher, PCI Express, Plattformcontroller, Peripherie sowie Daten-, Adress- und Steuerinformationen', caption: 'Erweiterte PC-Architektur: Die drei klassischen Busfunktionen bleiben logisch erhalten; moderne Verbindungen übertragen sie häufig paketbasiert über spezialisierte Links. Eigene Darstellung.' } },
      { heading: 'Schichtenmodell der Computertechnik', paragraphs: [
        'Schichtenmodelle reduzieren Komplexität: Jede Ebene nutzt Dienste der darunterliegenden Ebene und stellt der darüberliegenden Ebene abstraktere Funktionen bereit. Die Grenzen sind Lehrmodelle und keine überall verbindliche Norm. In der Praxis reichen manche Aufgaben über mehrere Ebenen, etwa Gerätetreiber, Virtualisierung, Compiler oder Sicherheitsfunktionen.',
      ], table: {
        headers: ['Schicht', 'Gegenstand', 'Beispiel und Bedeutung'],
        rows: [
          ['7. Nutzer', 'Aufgabe oder Problemstellung', 'Der Mensch nutzt Funktionen einer Anwendung, ohne die vollständige technische Umsetzung kennen zu müssen.'],
          ['6. Anwendung', 'Anwendungssoftware und anwendungsbezogene Logik', 'Browser, Entwicklungsumgebung oder Warenwirtschaft verwenden Betriebssystemdienste und Bibliotheken.'],
          ['5. Betriebssystem', 'Prozesse, Speicher, Dateien, Geräte und Schutzmechanismen', 'Kernel, Systemdienste und APIs abstrahieren Hardware und verwalten Ressourcen.'],
          ['4. Architektur', 'Programmiermodell und Aufbau des Rechners', 'ISA, Register, Speicheradressierung, CPU, Speicher- und I/O-Struktur.'],
          ['3. Logische Ebene', 'Digitaltechnik und Schaltalgebra', 'Logikgatter, Flipflops, Addierer, Zustandsautomaten und Zahlendarstellung.'],
          ['2. Elektrische Ebene', 'Elektronik und Halbleiterschaltungen', 'Transistoren, Signalpegel, Taktung, Leitungen und integrierte Schaltungen.'],
          ['1. Physikalische Ebene', 'Physikalische Grundlagen', 'Ladungsträger, elektromagnetische Effekte, Materialeigenschaften und Wärme.'],
        ],
      } },
      { heading: 'Software-, Firmware- und Hardwareebene', paragraphs: [
        'Ein vereinfachtes alternatives Modell gruppiert Anwendung, Framework und Betriebssystem als Softwareebene, Treiber und Bootloader als Firmwareebene sowie CPU und übrige Hardware als Hardwareebene. Diese Zuordnung ist als grobe Orientierung nützlich, fachlich aber nicht trennscharf.',
        'Treiber sind normalerweise Betriebssystemsoftware. Firmware ist Code, der in oder nahe an einem Gerät gespeichert ist und dessen Hardware steuert, beispielsweise UEFI-Plattformfirmware, SSD-Firmware oder der Mikrocontroller eines Netzwerkadapters. Ein Bootloader ist Software, die ein Betriebssystem lädt; er kann mit Firmwarediensten zusammenarbeiten, ist aber nicht automatisch Firmware. Auch CPUs führen intern aktualisierbaren Mikrocode aus. Entscheidend ist daher die Funktion und Ausführungsumgebung, nicht nur der Speicherort.',
      ], table: {
        headers: ['Ebene', 'Typische Bestandteile', 'Schnittstelle zur nächsten Ebene'],
        rows: [
          ['Software', 'Anwendungen, Frameworks, Bibliotheken, Betriebssystem und Treiber', 'APIs, Systemaufrufe und Treiberschnittstellen'],
          ['Firmware', 'UEFI, Gerätefirmware und CPU-Mikrocode', 'Standardisierte Protokolle, Register und Firmwaredienste'],
          ['Hardware', 'CPU, RAM, Mainboard, Controller, Massenspeicher und Peripherie', 'Elektrische Signale und definierte Bus- beziehungsweise Linkprotokolle'],
        ],
      } },
    ],
    notes: [
      'Behandelt werden Rechnerklassen, IBM-PC-Konzept, Plattformansatz, Von-Neumann-Einheiten, Bussystem, Flaschenhals, erweiterte Architektur und beide Schichtenmodelle.',
      'Die Prognose einer ausschließlich externen Erweiterung über USB 3.0 und Thunderbolt wurde durch die heutige Kombination aus PCI Express, USB4, Thunderbolt, Netzwerken und hochintegrierten SoCs ersetzt.',
      'Die Aussagen zu Hardwareerkennung und Treibern mobiler Geräte wurden korrigiert: Auch integrierte Plattformen benötigen Initialisierung und Treibersoftware, liefern diese jedoch meist fest abgestimmt aus.',
      'Das historische Ein-Bus-Bild wurde um Speichercontroller, Cache-Hierarchie, PCI Express, Plattformcontroller, DMA und moderne Beschleuniger erweitert.',
      'Datenbus, Adressbus und Steuerbus wurden mit Aufgabe, Richtung und ihrer Umsetzung in modernen paketbasierten Verbindungen ergänzt.',
      'Treiber und Bootloader wurden fachlich von Firmware abgegrenzt; das alternative Modell bleibt als vereinfachte Sicht erhalten.',
    ],
    sources: [
      { label: 'Computer History Museum: Der IBM PC und seine veröffentlichten Konstruktionsdetails', url: 'https://www.computerhistory.org/revolution/personal-computers/17/301' },
      { label: 'Computer History Museum: Einführung des IBM PC 5150 im Jahr 1981', url: 'https://www.computerhistory.org/tdih/august/12/' },
      { label: 'Intel: Intel 64 and IA-32 Architectures Software Developer Manuals', url: 'https://www.intel.com/content/www/us/en/support/articles/000006715/processors.html' },
      { label: 'UEFI Forum: UEFI-Spezifikationen', url: 'https://uefi.org/specifications' },
      { label: 'UEFI Forum: Schnittstelle zwischen Betriebssystem und Plattformfirmware', url: 'https://uefi.org/specs/UEFI/2.9_A/01_Introduction.html' },
    ],
  },
  '4-peripherie-schnittstellen-4-2-schnittstellen-allgemein-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Schnittstellen schaffen einen definierten Übergang zwischen Komponenten und Systemen. Eine funktionsfähige Verbindung benötigt mehr als einen passenden Stecker: Mechanik, elektrische beziehungsweise optische Signale, Datenübertragung, Protokolle, Rollen und unterstützte Funktionen müssen zusammenpassen. Standards ermöglichen dabei, Geräte verschiedener Hersteller zuverlässig miteinander zu verbinden.',
    sections: [
      { heading: 'Was eine Schnittstelle definiert', paragraphs: [
        'Eine Computerschnittstelle legt gemeinsame Regeln für die Kommunikation zweier Funktionseinheiten fest. Sie kann physisch vorhanden sein, beispielsweise als Buchse, Kabel oder Steckplatz, oder als logische beziehungsweise softwareseitige Schnittstelle auftreten. Dieses Kapitel betrachtet vor allem Hardware- und Übertragungsschnittstellen.',
        'Die Spezifikation kann Abmessungen und Verriegelung, Kontakte und Belegung, Spannungen und Signalpegel, Codierung, Taktung, Übertragungsrichtung, Adressierung, Fehlerbehandlung, Protokollabläufe und Leistungsversorgung beschreiben. Erst die Kombination dieser Ebenen sorgt für Interoperabilität. Ein mechanisch passender Stecker garantiert deshalb noch keine bestimmte Funktion oder Geschwindigkeit.',
      ], image: { src: '/images/hardware/schnittstellen/schnittstellen-ebenen.svg', alt: 'Schaubild der mechanischen, elektrischen, Übertragungs-, Protokoll- und Funktionsebene einer Schnittstelle', caption: 'Eine Schnittstelle besteht aus mehreren aufeinander abgestimmten Ebenen. Steckerform und Protokoll sind nicht dasselbe. Eigene Darstellung.' } },
      { heading: 'Physische und logische Schnittstellen', table: {
        headers: ['Ebene', 'Festlegungen', 'Beispiele'],
        rows: [
          ['Mechanisch', 'Stecker, Buchse, Kontaktzahl, Abmessungen, Verriegelung und Kabel', 'USB Type-C, RJ45-Bauform, M.2-Keying, PCIe-Steckplatz'],
          ['Elektrisch / optisch', 'Signalpegel, Impedanz, Adernpaare, Lichtwellenlängen und Stromversorgung', 'Differenzielle Leitungspaare, Glasfaser, USB Power Delivery'],
          ['Übertragung', 'Codierung, Taktgewinnung, Duplexbetrieb, Lanes und Fehlererkennung', 'PCIe-Link, Ethernet-PHY, USB-Datenlink'],
          ['Protokoll', 'Nachrichten, Adressen, Rollen, Zustände und Ablaufregeln', 'USB-Geräteklassen, NVMe über PCIe, TCP/IP über Ethernet'],
          ['Funktion / Anwendung', 'Vom Benutzer erwartete Fähigkeit', 'Massenspeicher, Bildausgabe, Netzwerk, Audio oder Laden'],
        ],
      } },
      { heading: 'Interne und externe Schnittstellen', paragraphs: [
        'Interne Schnittstellen verbinden Komponenten innerhalb eines Geräts. Sie erscheinen als Sockel, Slot, Kartenkante, Board-to-Board-Verbindung oder Leiterbahn zwischen Controllern. Typische heutige Beispiele sind PCI Express, M.2, SATA, Speicherkanäle und interne USB-Header.',
        'Externe Schnittstellen verbinden Peripherie oder andere Systeme außerhalb des Gehäuses. Dazu zählen USB, Ethernet, Audioanschlüsse, HDMI, DisplayPort und Thunderbolt. Die Grenze ist nicht technisch absolut: PCI Express kann über Thunderbolt beziehungsweise USB4 getunnelt werden, und externe Massenspeicher können intern SATA, NVMe oder USB verwenden.',
      ], table: {
        headers: ['Merkmal', 'Intern', 'Extern'],
        rows: [
          ['Umgebung', 'Geschützt innerhalb des Gehäuses', 'Mechanisch zugänglich und häufiger gesteckt'],
          ['Typische Anforderungen', 'Hohe Integration und kurze Signalwege', 'Robuste Kontakte, Hot-Plug, Kabel- und EMV-Anforderungen'],
          ['Beispiele', 'PCIe-Slot, M.2, DIMM, SATA, interne Header', 'USB, Ethernet, HDMI, DisplayPort, Audio, Thunderbolt'],
        ],
      } },
      { heading: 'Bus, Link und Punkt-zu-Punkt-Verbindung', paragraphs: [
        'Bei einem klassischen Bus teilen mehrere Teilnehmer einen gemeinsamen Übertragungsweg. Zugriffsregeln entscheiden, wer senden darf. ISA und konventionelles PCI sind historische Beispiele für parallele Busse. Ihre Teilnehmer beeinflussen sich stärker gegenseitig, und die gemeinsame Bandbreite wird geteilt.',
        'Moderne Hochgeschwindigkeitsschnittstellen verwenden überwiegend serielle Punkt-zu-Punkt-Links. PCI Express verbindet Geräte über einzelne oder gebündelte Lanes mit einem Root Complex oder Switch. SATA verbindet Host und Laufwerk direkt. Ethernet nutzt Links zwischen Stationen und Switchports. Trotzdem wird „Bus“ im Alltag oft als Oberbegriff verwendet.',
        'Halbduplex erlaubt Übertragung in beide Richtungen, aber nicht gleichzeitig. Vollduplex stellt gleichzeitig Kapazität in beide Richtungen bereit. Die Angabe muss stets im Kontext gelesen werden: Eine beworbene Gesamtbandbreite kann beide Richtungen oder mehrere Lanes zusammenfassen.',
      ] },
      { heading: 'Bridge, Adapter und Konverter', paragraphs: [
        'Sind zwei Schnittstellen nicht direkt kompatibel, kann eine Bridge zwischen ihnen vermitteln. Sie nimmt Daten auf einer Seite entgegen und setzt Adressierung, Protokoll oder Übertragungsform für die andere Seite um. Historisch verband eine PCI-zu-ISA-Bridge einen PCI-Bus mit älteren ISA-Geräten. Moderne Beispiele sind USB-zu-SATA-Bridges in externen Laufwerksgehäusen und PCIe-Switches in Servern.',
        'Ein passiver Adapter ändert nur die mechanische Kontaktierung oder führt bereits vorhandene kompatible Signale anders heraus. Ein aktiver Konverter besitzt Elektronik und wandelt Signal oder Protokoll um. Ein USB-C-auf-DisplayPort-Kabel funktioniert beispielsweise nur, wenn die Quelle DisplayPort Alt Mode bereitstellt; ein VGA-Ausgang aus einer rein digitalen Quelle benötigt eine aktive Digital-Analog-Wandlung.',
      ], image: { src: '/images/hardware/schnittstellen/adapter-bridge-konverter.svg', alt: 'Vergleich von passivem Adapter, aktivem Konverter, Bridge und Hub beziehungsweise Switch', caption: 'Nicht jede Zwischenkomponente erfüllt dieselbe Aufgabe: Kontaktführung, Umwandlung, Protokollvermittlung und Verteilung müssen unterschieden werden. Eigene Darstellung.' }, table: {
        headers: ['Bauteil', 'Was wird verändert?', 'Beispiel'],
        rows: [
          ['Passiver Adapter', 'Steckerform oder Kontaktführung bei bereits kompatiblem Signal', 'DisplayPort Dual-Mode auf HDMI, sofern Quelle und Adaptermodus passen'],
          ['Aktiver Konverter', 'Elektrisches Signal, Codierung oder Protokoll', 'HDMI auf VGA mit Digital-Analog-Wandler'],
          ['Bridge', 'Vermittlung zwischen zwei Bussystemen oder Protokollen', 'USB-zu-SATA-Bridge in einem externen SSD-Gehäuse'],
          ['Hub / Switch', 'Verteilung einer Schnittstelle auf mehrere Teilnehmer oder Links', 'USB-Hub, Ethernet-Switch oder PCIe-Switch'],
        ],
      } },
      { heading: 'Historische interne Schnittstellen', paragraphs: [
        'Die folgenden Schnittstellen gehören zur Entwicklungsgeschichte des PCs. Sie sind in aktuellen Standard-PCs meist nicht mehr vorhanden, können aber in Altanlagen, Industrieumgebungen und Prüfungsaufgaben weiterhin relevant sein.',
        'Als „Legacy“ bezeichnet man ältere Technik, die durch neuere Standards weitgehend abgelöst wurde, aber aus Kompatibilitätsgründen oder in bestehenden Anlagen weiterhin vorkommt. Legacy bedeutet daher nicht automatisch unbrauchbar, sondern vor allem historisch und für Neuentwicklungen meist nicht mehr bevorzugt.',
      ], table: {
        headers: ['Schnittstelle', 'Einordnung', 'Typische maximale Größenordnung'],
        rows: [
          ['ISA', 'Paralleler Erweiterungsbus früher PCs; durch PCI abgelöst.', 'Je nach Variante wenige MByte/s'],
          ['PCI 32 Bit / 33 MHz', 'Geteilter paralleler Bus für Erweiterungskarten.', '133 MByte/s gemeinsam'],
          ['PCI 64 Bit und PCI-X', 'Breitere beziehungsweise höher getaktete PCI-Varianten, besonders in Servern.', 'Bis etwa 4 GByte/s bei PCI-X 2.0 533'],
          ['AGP 1x bis 8x', 'Dedizierter Grafikport vor PCI Express.', 'Von 266 MByte/s bis etwa 2,1 GByte/s'],
          ['AMR, CNR und ACR', 'Herstellerspezifische beziehungsweise kurzlebige Riser-Konzepte für Modem, Audio und Kommunikation.', 'Nicht sinnvoll allein durch eine universelle Nutzdatenrate beschrieben'],
          ['IDE / PATA / EIDE', 'Parallele ATA-Verbindung für Laufwerke.', 'Bis 133 MByte/s bei Ultra ATA/133'],
          ['Parallel SCSI', 'Geteilter Bus für Laufwerke und Peripherie, häufig in Workstations und Servern.', 'Je nach Generation bis 640 MByte/s'],
        ],
      } },
      { heading: 'FireWire und weitere historische externe Anschlüsse', paragraphs: [
        'FireWire beziehungsweise IEEE 1394 wurde für isochrone Audio-/Videoübertragung und externe Massenspeicher genutzt. FireWire 400 erreicht nominell etwa 400 Mbit/s, FireWire 800 etwa 800 Mbit/s. Schnellere IEEE-1394b-Modi wurden spezifiziert, blieben aber wenig verbreitet. USB und Thunderbolt verdrängten FireWire im Massenmarkt.',
        'Zu den Legacy-Anschlüssen zählen außerdem parallele Centronics-/LPT-Ports, serielle RS-232-/COM-Ports, PS/2 für Tastatur und Maus sowie der Game-/MIDI-Port. PCMCIA/PC Card und ExpressCard dienten der Notebook-Erweiterung. eSATA führte SATA extern heraus; WUSB und DockPort konnten sich nicht breit durchsetzen. AC’97 und High Definition Audio sind primär Audioarchitekturen beziehungsweise interne Verbindungen und nicht einfach gleichartige externe Steckerstandards.',
      ] },
      { heading: 'Heutige Schnittstellen und Datenraten', paragraphs: [
        'Eine Spezifikationsrate beschreibt die Übertragungsfähigkeit der jeweiligen Verbindung und nicht automatisch die Geschwindigkeit einer Dateiübertragung. Zudem sind aktuelle Spezifikationen nicht sofort flächendeckend in Endgeräten verfügbar. Die Tabelle ordnet deshalb verbreitete und neu definierte Techniken getrennt ein.',
      ], table: {
        headers: ['Schnittstelle', 'Nominelle Linkrate', 'Wichtige Einordnung'],
        rows: [
          ['USB 2.0', '480 Mbit/s', 'High-Speed; reale Nutzdatenrate liegt deutlich darunter.'],
          ['USB 5 / 10 / 20 Gbit/s', '5, 10 oder 20 Gbit/s', 'Aktuelle USB-IF-Verbraucherbezeichnungen nennen möglichst direkt die Datenrate. Steckerform USB-C garantiert keine davon.'],
          ['USB4', '20, 40 oder mit USB4 Version 2.0 bis 80 Gbit/s', 'Kann mehrere Protokolle tunneln; konkrete Funktionen, Kabel und Geräte müssen zusammenpassen.'],
          ['Thunderbolt 4', '40 Gbit/s', 'Zertifiziertes USB-C-Ökosystem mit Mindestanforderungen für Daten, Display und PCIe.'],
          ['Thunderbolt 5', '80 Gbit/s bidirektional; Bandwidth Boost bis 120 Gbit/s in einer Richtung', 'Die 120-Gbit/s-Angabe ist kein symmetrischer 120-Gbit/s-Datenkanal.'],
          ['SATA 6 Gbit/s', '6 Gbit/s', '8b/10b-Codierung begrenzt die theoretische Nutzdatenrate auf 600 MByte/s; Geräte liegen darunter.'],
          ['Gigabit Ethernet', '1 Gbit/s vollduplex', 'Mit geringem Protokolloverhead sind bei Dateiübertragungen oft rund 110 bis 118 MByte/s erreichbar.'],
          ['2.5 / 5 / 10 Gigabit Ethernet', '2,5 / 5 / 10 Gbit/s pro Richtung', 'Kabel, Transceiver, Switch und Endgeräte müssen die jeweilige Variante unterstützen.'],
          ['PCIe 3.0 x1', '8 GT/s; knapp 1 GByte/s pro Richtung nach Codierung', 'Lanes werden als x1, x4, x8 oder x16 gebündelt.'],
          ['PCIe 4.0 / 5.0 x1', '16 / 32 GT/s', 'Etwa 2 beziehungsweise 4 GByte/s pro Richtung und Lane vor weiterem Protokolloverhead.'],
          ['PCIe 6.0 / 7.0 x1', '64 / 128 GT/s', 'PAM4 und FLIT-Modus; PCIe 7.0 wurde 2025 spezifiziert, ist aber nicht mit heutiger Massenverfügbarkeit gleichzusetzen.'],
        ],
      } },
      { heading: 'Brutto, Netto und reale Transferrate', paragraphs: [
        'Bitrate, Transferrate und Nutzdatenrate dürfen nicht vermischt werden. Zur Umrechnung gilt zunächst: 8 bit entsprechen 1 Byte. Eine nominelle Rate von 1 Gbit/s ergibt daher höchstens 125 MByte/s, bevor Codierung, Paketköpfe, Prüfsummen, Bestätigungen und Pausen berücksichtigt werden.',
        'Die reale Geschwindigkeit hängt zusätzlich von Controller, Treiber, CPU, Speichermedium, Dateisystem, Dateigröße, Gegenstelle, Kabellänge und Fehlerwiederholungen ab. Burstwerte können nur kurzfristig gelten, etwa solange ein SSD-Schreibcache nicht gefüllt ist. Für Vollduplex-Links werden Richtungen teils getrennt angegeben; aggregierte Marketingwerte müssen deshalb genau gelesen werden.',
      ], image: { src: '/images/hardware/schnittstellen/brutto-netto-datenrate.svg', alt: 'Trichterdarstellung von der beworbenen Bruttodatenrate bis zur tatsächlich messbaren Anwendungsrate', caption: 'Von der Linkrate bis zur Anwendung reduzieren Codierung, Protokoll und Gerätegrenzen die nutzbare Datenrate. Die Breiten sind schematisch und keine festen Prozentwerte. Eigene Darstellung.' }, bullets: [
        'Bruttodatenrate: gesamte auf dem Link übertragene Bit- oder Symbolrate.',
        'Codierungsnutzrate: verbleibende Rate nach Leitungscodierung und physikalischem Overhead.',
        'Protokollnutzrate: verbleibende Nutzlast nach Headern, Prüfsummen und Steuerpaketen.',
        'Anwendungsrate: tatsächlich messbare Datei- oder Datenrate einschließlich Software- und Gerätegrenzen.',
      ] },
      { heading: 'Sicherheit von Schnittstellen', paragraphs: [
        'Peripheriegeräte besitzen häufig eigene Firmware und können mehrere Funktionen gleichzeitig anmelden. Ein vermeintlicher USB-Stick kann sich zusätzlich als Tastatur, Netzwerkadapter oder anderes Gerät ausgeben. Betriebssysteme laden zwar häufig vorhandene Klassentreiber automatisch, führen aber nicht grundsätzlich beliebigen Programmcode von jedem USB-Gerät aus. Risiken entstehen durch manipulierte Geräte, fehlerhafte Firmware, verwundbare Treiber, automatische Aktionen und unkontrollierte Geräteklassen.',
        'DMA-fähige PCIe-Geräte können den Arbeitsspeicher ohne ständige CPU-Beteiligung lesen oder schreiben. Externe PCIe-Pfade über Thunderbolt, USB4 oder CFexpress erweitern das physische Angriffsszenario. Moderne Systeme nutzen eine IOMMU und DMA-Remapping, um Geräte auf zugewiesene Speicherbereiche zu beschränken. Unter Windows kann der Kernel-DMA-Schutz nicht kompatible externe Geräte bis zur Anmeldung blockieren. Firmware, Betriebssystem, Treiber und Sicherheitsrichtlinien müssen dafür zusammenarbeiten.',
      ], bullets: [
        'Nur vertrauenswürdige Geräte, Kabel, Adapter und Dockingstationen verwenden.',
        'Firmware, Betriebssystem und Treiber aktuell halten; unnötige Schnittstellen deaktivieren oder per Richtlinie beschränken.',
        'Bei verwalteten Endgeräten Geräteklassen, USB-Speicher und externe DMA-Geräte kontrollieren.',
        'IOMMU beziehungsweise VT-d/AMD-Vi, Secure Boot und vorhandenen Kernel-DMA-Schutz prüfen.',
        'Physische Sicherheit beachten: Ein gesperrter Bildschirm schützt nicht automatisch vor jeder Hardwareattacke.',
      ] },
      { heading: 'Schnittstellen nach Einsatzgebiet', table: {
        headers: ['Einsatzgebiet', 'Heute üblich', 'Historisch oder speziell'],
        rows: [
          ['Erweiterungskarten', 'PCI Express; PEG bezeichnet typischerweise einen für Grafik vorgesehenen PCIe-Pfad', 'ISA, PCI, PCI-X, AGP, AMR/CNR/ACR'],
          ['Massenspeicher', 'NVMe über PCIe/M.2, SATA, SAS in Servern, USB/Thunderbolt extern', 'IDE/PATA, Parallel-SCSI, SATA Express, eSATA'],
          ['Allgemeine Peripherie', 'USB 2.0, USB 5/10/20 Gbit/s, USB4, Bluetooth', 'FireWire, WUSB, PS/2, Parallelport, serieller Port, Gameport'],
          ['Notebook-Erweiterung', 'USB-C, USB4, Thunderbolt, M.2 und herstellerspezifische Docks', 'PCMCIA/PC Card, ExpressCard, DockPort'],
          ['Bild und Ton', 'DisplayPort, HDMI, USB-C mit Alt Mode, USB-Audio und 3,5-mm-Audio', 'VGA, DVI, MHL, AC’97-basierte Altgeräte'],
          ['Netzwerk', 'Ethernet, WLAN und je nach Gerät Mobilfunk', 'Ältere Koax- oder proprietäre Netzwerkschnittstellen'],
        ],
      } },
    ],
    notes: [
      'Behandelt werden Definition und Standardisierung, interne und externe Verbindungen, Bridges, historische und aktuelle Datenraten, Sicherheit und sämtliche Schnittstellengruppen.',
      'Die veraltete Tabelle „aktuelle Schnittstellen“ wurde bis USB 80 Gbit/s, Thunderbolt 5, moderne Ethernet- und PCIe-Generationen erweitert.',
      'PCIe 3.0 x1 ist mit 8 GT/s und knapp 1 GByte/s pro Richtung nach Leitungscodierung korrekt eingeordnet.',
      'Die Sicherheitsdarstellung wurde präzisiert: USB führt nicht pauschal Schadcode aus; Risiken entstehen durch Geräteklassen, Firmware, Treiber und manipulierte Peripherie. DMA-Schutz durch IOMMU und Remapping wurde ergänzt.',
      'AC’97 und HDA wurden als Audioarchitekturen statt gleichartiger externer Stecker eingeordnet; passive Adapter, aktive Konverter, Bridges, Hubs und Switches wurden abgegrenzt.',
    ],
    sources: [
      { label: 'USB-IF: Aktuelle Bezeichnungen für USB-Datenraten', url: 'https://www.usb.org/sites/default/files/usb_data_performance_language_usage_guidelines_jan_2024.pdf' },
      { label: 'USB-IF: USB4 Version 2.0 und USB 80 Gbit/s', url: 'https://www.usb.org/sites/default/files/2022-10/USB-IF%20USB%2080Gbps%20Announcement_FINAL_v2.pdf' },
      { label: 'Intel: Thunderbolt 4 und Thunderbolt 5 im Vergleich', url: 'https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html' },
      { label: 'PCI-SIG: PCI Express 7.0 mit 128 GT/s', url: 'https://pcisig.com/faq?field_category_value%5B%5D=pci_express_7.0' },
      { label: 'PCI-SIG: Bitraten von PCI Express 5.0 und früheren Generationen', url: 'https://pcisig.com/what-bit-rates-does-pcie-50-specification-support-and-how-does-it-compare-prior-pcie-generations' },
      { label: 'SATA-IO: Offizielle SATA-Bezeichnungen und Datenraten', url: 'https://sata-io.org/developers/sata-naming-guidelines' },
      { label: 'Microsoft Learn: Kernel-DMA-Schutz für externe PCIe-Geräte', url: 'https://learn.microsoft.com/de-de/windows/security/hardware-security/kernel-dma-protection-for-thunderbolt' },
    ],
  },
  '4-peripherie-schnittstellen-4-2-1-schnittstellenubersicht-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Computeranschlüsse lassen sich an Form, Größe, Kontaktanordnung und Kennzeichnung erkennen. Für eine sichere Zuordnung müssen Steckerfamilie, Signalstandard und Verwendungszweck getrennt betrachtet werden. Diese Übersicht ordnet aktuelle und historische USB-, Netzwerk-, Audio-, Video- und Peripherieschnittstellen systematisch ein.',
    sections: [
      { heading: 'Steckerform, Schnittstelle und Funktion unterscheiden', paragraphs: [
        'Eine Buchse verrät nicht immer, welche Funktionen ein Gerät unterstützt. USB-C kann je nach Gerät nur USB-2.0-Daten, schnelle USB-Verbindungen, DisplayPort Alt Mode, USB Power Delivery, USB4 oder Thunderbolt bereitstellen. Umgekehrt kann dasselbe Protokoll unterschiedliche Stecker verwenden: USB 2.0 existiert beispielsweise mit Standard-A, Standard-B, Mini-B, Micro-B und USB-C.',
        'Auch identisch aussehende D-Sub- oder Mini-DIN-Stecker wurden für verschiedene Signale verwendet. Vor dem Anschließen müssen deshalb Beschriftung, Handbuch und Pinbelegung berücksichtigt werden. Niemals allein nach Form oder Farbe anschließen, wenn der Zweck nicht eindeutig ist.',
        'Der Begriff „Legacy“ bezeichnet ältere Technik, die durch neuere Standards weitgehend abgelöst wurde, aber aus Kompatibilitätsgründen oder in bestehenden Anlagen weiterhin vorkommt. Legacy bedeutet nicht automatisch funktionslos oder unbrauchbar; für neue Systeme wird die Technik jedoch normalerweise nicht mehr bevorzugt.',
      ], bullets: [
        'Mechanik: Passt der Stecker ohne Kraft und stimmt die Verriegelung?',
        'Signal: Liefert die Quelle analog, digital, elektrisch oder optisch das erwartete Signal?',
        'Protokoll: Sprechen beide Seiten dieselben Kommunikationsregeln?',
        'Leistung: Sind Spannung, Strom und Power-Delivery-Profil kompatibel?',
        'Kabel: Unterstützt es Datenrate, Video, Laden und erforderliche Länge?',
      ] },
      { heading: 'Heute häufig anzutreffende Anschlüsse', paragraphs: [
        'Die folgenden realen Fotos zeigen typische aktuelle Anschlüsse. VGA und DVI sind heute Legacy-Technik, kommen aber weiterhin an älteren Monitoren, Beamern und Industrieanlagen vor und gehören deshalb zur praktischen Wiedererkennung.',
      ], gallery: [
        { src: '/images/hardware/schnittstellen/anschluesse/usb-a.webp', alt: 'USB-Stecker vom Typ Standard-A', caption: 'USB Standard-A: rechteckiger, nicht beidseitig steckbarer Host-Stecker. Farbe und Einsatzmaterial sind keine verlässliche Geschwindigkeitsangabe. Foto: Grich, gemeinfrei, via Wikimedia Commons; für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/usb-c.webp', alt: 'USB-C-Stecker vor einer USB-C-Buchse', caption: 'USB-C: beidseitig steckbar; die Form allein garantiert weder USB4, Thunderbolt, Bildausgabe noch eine bestimmte Ladeleistung. Foto: Wikideas1, CC0 1.0, via Wikimedia Commons; für das Web optimiert.' },
        { src: '/images/hardware/schnittstellen/anschluesse/ethernet-8p8c.webp', alt: 'Modularstecker mit acht Kontakten für Ethernet', caption: '8P8C-Modularstecker, umgangssprachlich meist RJ45 genannt: typisch für Twisted-Pair-Ethernet. Foto: Jonas Bergsten, gemeinfrei, via Wikimedia Commons; für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/hdmi.webp', alt: 'HDMI-Stecker vom Typ A', caption: 'HDMI Typ A: digitaler Bild- und Tonanschluss, besonders an Fernsehern, Monitoren und Konsolen. Foto: Evan-Amos, gemeinfrei, via Wikimedia Commons; für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/displayport.webp', alt: 'DisplayPort-Stecker in voller Größe', caption: 'DisplayPort: digitaler Bild- und Tonanschluss mit einer charakteristisch abgeschrägten Ecke. Foto: D-Kuru/Wikimedia Commons, CC BY-SA 3.0 AT; für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/dvi.webp', alt: 'Digitaler DVI-D-Stecker', caption: 'DVI-D: älterer digitaler Monitoranschluss. DVI-A und DVI-I unterscheiden sich durch Signalart und Kontaktbild. Foto: Greg Ebdon (Vanderdecken), CC BY-SA 3.0, via Wikimedia Commons; für das Web optimiert.' },
        { src: '/images/hardware/bildschirme/anschluesse/vga.webp', alt: 'Blauer VGA-Stecker mit 15 Kontaktstiften', caption: 'VGA beziehungsweise DE-15: analoger Monitoranschluss und heute technisch veraltet. Foto: Swift.Hg, CC BY-SA 3.0, via Wikimedia Commons; für das Web optimiert.' },
      ] },
      { heading: 'USB-Anschlussfamilie', table: {
        headers: ['Bauform', 'Typische Verwendung', 'Heutige Einordnung'],
        rows: [
          ['Standard-A', 'Hostseite an PCs, Ladegeräten, Hubs und Konsolen', 'Sehr verbreitet; USB 2.0 und schnellere Varianten existieren. Nicht beidseitig steckbar.'],
          ['Standard-B', 'Drucker, Scanner, Audiointerfaces und Messgeräte', 'Weiterhin an spezialisierten Geräten; größere nahezu quadratische Form.'],
          ['Mini-B', 'Ältere Kameras, Navigationsgeräte und externe Laufwerke', 'Legacy; weitgehend durch Micro-B und USB-C ersetzt.'],
          ['Micro-B', 'Ältere Smartphones, Zubehör und USB-2.0-Geräte', 'Legacy, aber noch häufig vorhanden. USB-3.x-Micro-B besitzt einen breiteren Zusatzteil.'],
          ['USB-C', 'Computer, Smartphones, Docks, Displays und Stromversorgung', 'Aktuelle universelle Steckerform. Datenrate und Zusatzfunktionen müssen separat angegeben sein.'],
        ],
      } },
      { heading: 'Netzwerk, Telefon und serielle Kommunikation', table: {
        headers: ['Anschluss', 'Erkennungsmerkmal', 'Verwendung und Status'],
        rows: [
          ['8P8C („RJ45“)', 'Breiter Modularstecker mit acht Kontaktpositionen und Rastnase', 'Twisted-Pair-Ethernet. Die technisch genaue Bezeichnung der Steckerbauform ist 8P8C; RJ45 wird umgangssprachlich verwendet.'],
          ['RJ11/RJ12-artige Modularstecker', 'Schmaler als 8P8C und mit weniger Kontaktpositionen', 'Telefon, Analogmodem oder andere Niederspannungsanwendungen; mechanische Ähnlichkeit bedeutet keine Ethernet-Kompatibilität.'],
          ['DE-9 für RS-232', 'D-Sub mit neun Kontakten in zwei Reihen', 'Serielle COM-Schnittstelle für Modems, Konsolen, Mess- und Industriehardware. Häufig ungenau „DB9“ genannt.'],
          ['DB-25 für RS-232', 'Großer D-Sub mit 25 Kontakten', 'Frühere vollständige RS-232-Belegung; dieselbe Bauform wurde am PC auch für parallele Ports verwendet.'],
          ['Apple Desktop Bus (ADB)', 'Mini-DIN mit vier Kontakten', 'Historische Apple-Schnittstelle für Tastatur, Maus und weitere Eingabegeräte.'],
          ['Macintosh Serial', 'Mini-DIN, typischerweise acht Kontakte', 'Historische serielle Apple-Schnittstelle für Drucker, Modem und AppleTalk.'],
          ['AAUI', 'Kompakter 14-poliger Apple-Anschluss', 'Historische Apple Attachment Unit Interface für externe Ethernet-Transceiver.'],
        ],
      } },
      { heading: 'Tastatur-, Maus- und Game-Anschlüsse', table: {
        headers: ['Anschluss', 'Erkennungsmerkmal', 'Einordnung'],
        rows: [
          ['PS/2', 'Sechspolige Mini-DIN-Buchse; häufig violett für Tastatur und grün für Maus', 'Legacy-Schnittstelle. Farbkennzeichnung ist eine Konvention, keine technische Garantie; Kombibuchsen unterstützen beide Gerätearten.'],
          ['AT-Tastatur', 'Großer fünfpoliger DIN-Stecker', 'Vorgänger des PS/2-Tastaturanschlusses und heute historisch.'],
          ['Game-/MIDI-Port', 'DA-15-D-Sub mit 15 Kontakten in zwei Reihen', 'Historisch für analoge Joysticks und über Adapter für MIDI. Nicht mit VGA-DE-15 verwechseln.'],
        ],
      } },
      { heading: 'Parallele Ports und SCSI', paragraphs: [
        'Breite mehrpolige Anschlüsse dürfen nicht allein anhand ihrer äußeren Form identifiziert werden. D-Sub-, Centronics- und Mini-D-Ribbon-Bauformen wurden für unterschiedliche Protokolle verwendet.',
      ], table: {
        headers: ['Anschluss', 'Typische Verwendung', 'Status'],
        rows: [
          ['DB-25 Parallel / LPT', 'Parallele PC-Druckerschnittstelle; das Druckerkabel endete häufig an Centronics 36', 'Legacy. DB-25 kann optisch einem seriellen DB-25-Port gleichen.'],
          ['Centronics 36', 'Paralleler Anschluss an Druckern', 'Legacy; durch USB und Netzwerkdruck verdrängt.'],
          ['Centronics 50 / Mini-D-Ribbon 50', 'Externe ältere SCSI-Verbindungen', 'Legacy; Terminierung und eindeutige SCSI-IDs waren erforderlich.'],
          ['High-Density SCSI, 50/68-polig', 'SCSI-Geräte und Controller in Workstations und Servern', 'Historisch beziehungsweise in Altanlagen; moderne Server verwenden vor allem SAS und PCIe/NVMe.'],
        ],
      } },
      { heading: 'FireWire, SATA und externe Laufwerke', table: {
        headers: ['Anschluss', 'Erkennungsmerkmal', 'Einordnung'],
        rows: [
          ['FireWire 400, 4-polig', 'Kleine Buchse ohne Versorgungsadern', 'IEEE 1394a, besonders an älteren Kameras und Notebooks.'],
          ['FireWire 400, 6-polig', 'Größer und mit zwei zusätzlichen Kontakten für Stromversorgung', 'IEEE 1394a; frühere Macs, Audio-/Videotechnik und externe Laufwerke.'],
          ['FireWire 800, 9-polig', 'Abweichende rechteckige Bauform', 'IEEE 1394b mit höheren Datenraten; heute Legacy. Schnellere 1394b-Varianten bis S3200 blieben selten.'],
          ['eSATA', 'Flache externe SATA-Buchse mit robusterer Mechanik als internes SATA', 'Externe Laufwerke ohne USB-Bridge; weitgehend von USB 3.x, USB4 und Thunderbolt verdrängt.'],
          ['eSATAp', 'Kombination aus eSATA und USB mit zusätzlicher Stromversorgung', 'Herstellerabhängige Kombibuchse und heute selten.'],
        ],
      } },
      { heading: 'Analoge und digitale Audioanschlüsse', paragraphs: [
        '3,5-mm-Klinkenbuchsen übertragen je nach Belegung analoge Ein- oder Ausgangssignale. Desktop-PCs verwenden häufig Grün für Line-out beziehungsweise Kopfhörer, Rosa für Mikrofon und Blau für Line-in. Weitere Farben können Center/Subwoofer, Rear oder Side Surround kennzeichnen. Diese Farbcodierung ist verbreitet, aber Beschriftung und Handbuch sind maßgeblich.',
        'Ein einzelner TRRS-Kombianschluss kann Kopfhörer und Mikrofon gemeinsam führen; CTIA- und ältere OMTP-Belegungen unterscheiden sich. S/PDIF überträgt digitales Audio entweder elektrisch über Cinch/RCA oder optisch über TOSLINK. Ein optischer TOSLINK-Anschluss darf nicht mit einer elektrischen Klinkenbuchse verwechselt werden; manche Geräte besitzen kombinierte Mini-TOSLINK-/Klinkenbuchsen.',
      ], table: {
        headers: ['Anschluss', 'Signal', 'Typische Verwendung'],
        rows: [
          ['3,5-mm-TRS/TRRS', 'Analog; je nach Belegung Stereo, Mikrofon oder Headset', 'Kopfhörer, Lautsprecher, Mikrofon, Line-in und Headsets'],
          ['RCA/Cinch', 'Analoges Audio oder elektrisches S/PDIF', 'Stereoanlagen, Koax-Digitalaudio und ältere AV-Geräte'],
          ['TOSLINK', 'Optisches S/PDIF', 'Galvanisch getrennte digitale Audioübertragung'],
        ],
      } },
      { heading: 'Analoge Videoschnittstellen', table: {
        headers: ['Anschluss', 'Signal und Einsatz', 'Einordnung'],
        rows: [
          ['Composite Video über RCA', 'Helligkeit, Farbe und Synchronisation in einem analogen Signal; häufig gelbe Buchse', 'Geringe Bildqualität und heute Legacy.'],
          ['S-Video', 'Trennt Helligkeits- und Farbsignal; meist vierpolige Mini-DIN-Bauform', 'Besser als Composite, aber heute Legacy.'],
          ['Component Video', 'Getrennte analoge Komponenten, häufig YPbPr über drei RCA-Buchsen', 'Für ältere hochwertige Videoquellen; nicht mit RGB oder Audiofarben verwechseln.'],
          ['F-Connector RF/Koax', 'Schraubbarer Koaxanschluss für Antenne, Kabel-TV oder Satellit', 'Führt Hochfrequenzsignale, nicht direkt dasselbe Signal wie Composite Video.'],
          ['VGA / DE-15', 'Analoges RGBHV für Computermonitore', 'Legacy; an Altgeräten weiterhin relevant.'],
        ],
      } },
      { heading: 'Digitale und proprietäre Bildschirmanschlüsse', table: {
        headers: ['Anschluss', 'Verwendung', 'Status'],
        rows: [
          ['HDMI Typ A', 'Digitales Bild und Audio für Monitore, Fernseher, Konsolen und AV-Geräte', 'Aktuell und verbreitet.'],
          ['DisplayPort / Mini DisplayPort', 'Digitales Bild und Audio; Mini DisplayPort ist die kleinere Steckerform', 'DisplayPort aktuell; Mini DisplayPort seltener, Steckerform auch bei Thunderbolt 1/2 verwendet.'],
          ['DVI-D / DVI-I / DVI-A', 'Digital, kombiniert digital/analog oder analog; Single- und Dual-Link-Kontaktbilder', 'Legacy, aber an älteren Monitoren und Grafikkarten verbreitet.'],
          ['Mini-DVI / Micro-DVI / Mini-VGA', 'Kompakte herstellerspezifische Notebook-Ausgänge', 'Historische Übergangslösungen, besonders bei älteren Apple-Geräten.'],
          ['Apple Display Connector (ADC)', 'Proprietärer Apple-Anschluss für Bild, USB und Stromversorgung', 'Historisch.'],
          ['HDI-45', 'Proprietärer Apple-Anschluss für Bild, Audio und weitere Signale', 'Historisch.'],
          ['LFH-60 / DMS-59', 'Kompakte Mehrfachausgänge, die über Kabelpeitschen zwei Displays versorgen', 'An älteren professionellen Grafikkarten; die beiden Bauformen sind nicht identisch.'],
          ['DA-15 Apple Video', 'Historischer analoger Macintosh-Monitoranschluss', 'Nicht mit dem zweireihigen Gameport oder dreireihigen VGA-DE-15 gleichsetzen.'],
        ],
      } },
      { heading: 'Schnelle Entscheidung in der Praxis', table: {
        headers: ['Aufgabe', 'Bevorzugte heutige Verbindung', 'Prüfpunkte'],
        rows: [
          ['Maus, Tastatur, Drucker und Standardperipherie', 'USB-A oder USB-C', 'Steckerform, benötigte Datenrate, Kabellänge und Strombedarf'],
          ['Docking und universelle Notebook-Verbindung', 'USB-C mit USB4 oder Thunderbolt', 'Datenrate, Display-Unterstützung, Ladeleistung und Zertifizierung'],
          ['Kabelgebundenes Netzwerk', '8P8C-Ethernet', 'Kategorie und Qualität des Kabels, Portgeschwindigkeit, Switch und Autonegotiation'],
          ['Monitor am PC', 'DisplayPort, HDMI oder USB-C mit DisplayPort Alt Mode', 'Auflösung, Bildrate, HDR, VRR, Kabel und tatsächliche Portfunktion'],
          ['Externer Massenspeicher', 'USB 10/20/40 Gbit/s, USB4 oder Thunderbolt', 'Controller, SSD-Leistung, Kabel und Protokoll; Linkrate ist nicht Dateirate'],
          ['Analoge Audiowiedergabe', '3,5-mm-Klinke oder USB-Audio', 'TRS/TRRS-Belegung, Mikrofonunterstützung und gewünschte Audioqualität'],
          ['Altgerät', 'Passender Originalanschluss oder geprüfter aktiver Konverter', 'Signalart, Richtung des Konverters, Auflösung und Treiberunterstützung'],
        ],
      } },
    ],
    notes: [
      'Aktuelle und historische Anschlussfamilien wurden vollständig nach ihrer heutigen Verwendung geordnet.',
      'Reale, lokal eingebundene Anschlussfotos werden durch fachlich getrennte Tabellen ergänzt.',
      'RJ45 wurde als gebräuchliche, aber für den Ethernetstecker mechanisch ungenaue Bezeichnung erklärt; die Bauform ist 8P8C.',
      'DE-9, DB-25, DA-15 und DE-15 werden korrekt unterschieden, da diese D-Sub-Bezeichnungen im Alltag häufig vermischt werden.',
      'USB-C, Thunderbolt, DisplayPort Alt Mode und Power Delivery wurden ergänzt; die Steckerform wurde ausdrücklich von Fähigkeiten und Datenrate getrennt.',
      'Apple-spezifische Ports, FireWire, eSATA, SCSI, Composite, S-Video und weitere Legacy-Anschlüsse bleiben für Altanlagen und Wiedererkennung enthalten.',
    ],
    sources: [
      { label: 'USB-IF: USB Type-C und Datenraten getrennt kennzeichnen', url: 'https://www.usb.org/sites/default/files/usb_type-c_language_product_and_packaging_guidelines_20230320.pdf' },
      { label: 'Intel: Thunderbolt nutzt USB-C, verlangt aber definierte Zusatzfunktionen', url: 'https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html' },
      { label: 'VESA: DisplayPort Alt Mode über USB-C', url: 'https://vesa.org/featured-articles/vesa-brings-displayport-to-new-usb-type-c-connector/' },
      { label: 'Wikimedia Commons: USB-A-Stecker – Grich (gemeinfrei)', url: 'https://commons.wikimedia.org/wiki/File:Type_A_USB.JPG' },
      { label: 'Wikimedia Commons: 8P8C/RJ45-Stecker – Jonas Bergsten (gemeinfrei)', url: 'https://commons.wikimedia.org/wiki/File:RJ45_20070127_001.jpg' },
      { label: 'Wikimedia Commons: USB-C-Stecker und Buchse – Wikideas1 (CC0 1.0)', url: 'https://commons.wikimedia.org/wiki/File:USB-C_connector_and_receptacle.webp' },
      { label: 'Wikimedia Commons: VGA-Stecker – Swift.Hg (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:Male_VGA_connector.jpg' },
      { label: 'Wikimedia Commons: DVI-D-Stecker – Greg Ebdon / Vanderdecken (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:DVI_Connector.jpg' },
      { label: 'Wikimedia Commons: HDMI-Stecker – Evan-Amos (gemeinfrei)', url: 'https://commons.wikimedia.org/wiki/File:HDMI-Connector.jpg' },
      { label: 'Wikimedia Commons: DisplayPort-Stecker – D-Kuru (CC BY-SA 3.0 AT)', url: 'https://commons.wikimedia.org/wiki/File:DisplayPort_connector-male-front_PNr%C2%B00442.jpg' },
    ],
  },
  '4-peripherie-schnittstellen-4-2-2-usb-firewire-thunderbolt-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'USB, FireWire und Thunderbolt verbinden Computer mit Peripherie, verfolgen aber unterschiedliche Architekturideen. USB entwickelte sich vom hostgesteuerten Universalanschluss zur Plattform für Daten, Display-Signale und Stromversorgung. FireWire war auf zeitkritische Audio-/Videoströme und direkte Gerätekommunikation ausgelegt. Thunderbolt bündelt Hochgeschwindigkeitsprotokolle wie PCI Express und DisplayPort über eine externe Verbindung.',
    sections: [
      { heading: 'Vier Eigenschaften getrennt prüfen', paragraphs: [
        'Bei USB-C und Thunderbolt müssen Steckerform, Datenprotokoll, Video-Unterstützung und Stromversorgung getrennt betrachtet werden. Ein USB-C-Stecker bestätigt nur die mechanische Bauform. Welche Funktionen verfügbar sind, bestimmen Host, Gerät, Controller, Betriebssystem und Kabel gemeinsam.',
        'Logos und Datenblätter sollten die konkrete Datenrate und Ladeleistung nennen. Farben im Inneren einer USB-A-Buchse sind keine verbindliche Norm und dürfen nicht als sichere Geschwindigkeitsangabe verwendet werden.',
      ], image: { src: '/images/hardware/schnittstellen/usb-firewire-thunderbolt/usb-faehigkeiten.svg', alt: 'Schaubild mit den getrennten Eigenschaften Steckerform, Datenrate, Bildausgabe und Stromversorgung bei USB-C', caption: 'USB-C ist eine Steckerform. Daten, Display und Stromversorgung sind eigenständige Fähigkeiten und müssen für jede Verbindung geprüft werden. Eigene Darstellung.' }, gallery: [
        { src: '/images/hardware/schnittstellen/anschluesse/usb-a.webp', alt: 'USB-Stecker vom Typ Standard-A', caption: 'USB Standard-A: nicht beidseitig steckbare Bauform für die klassische Hostseite.' },
        { src: '/images/hardware/schnittstellen/usb-firewire-thunderbolt/usb-b.webp', alt: 'Vollständig sichtbarer USB-3.x-Stecker vom Typ Standard-B', caption: 'USB-3.x-Standard-B: Der vollständige Stecker mit den zusätzlichen SuperSpeed-Kontakten ist gut erkennbar. Standard-B wird weiterhin unter anderem an Druckern, Scannern, Audiointerfaces und Messgeräten eingesetzt.' },
        { src: '/images/hardware/bildschirme/anschluesse/usb-c.webp', alt: 'USB-C-Stecker vor einer USB-C-Buchse', caption: 'USB-C: beidseitig steckbare Bauform mit je nach Gerät sehr unterschiedlichem Funktionsumfang.' },
      ] },
      { heading: 'USB-Steckerfamilien', table: {
        headers: ['Steckerform', 'Typische Rolle und Verwendung', 'Einordnung'],
        rows: [
          ['Standard-A', 'Klassische Hostseite an PCs, Konsolen, Hubs und Ladegeräten', 'USB 1.x/2.0 und USB-3.x-Varianten existieren; nicht beidseitig steckbar.'],
          ['Standard-B', 'Geräteseite bei Druckern, Scannern und Audiointerfaces', 'USB-3.x-Standard-B besitzt zusätzliche Kontakte und eine veränderte Form.'],
          ['Mini-A / Mini-B / Mini-AB', 'Ältere mobile Geräte, Kameras und USB On-The-Go', 'Legacy; Mini-A und Mini-AB blieben deutlich seltener als Mini-B.'],
          ['Micro-A / Micro-B / Micro-AB', 'Ältere Smartphones, Zubehör und USB On-The-Go', 'Legacy; USB-3.x-Micro-B besitzt einen breiten Zusatzteil für SuperSpeed-Kontakte.'],
          ['USB-C', 'Host, Gerät oder Dual-Role-Port; Daten, Video und Laden je nach Umsetzung', 'Aktuelle beidseitig steckbare Bauform mit 24 Kontakten.'],
        ],
      } },
      { heading: 'USB-Farben und ihre häufige Bedeutung', paragraphs: [
        'Die Farbe des Kunststoffeinsatzes in einer USB-Buchse oder einem Stecker ist nicht verbindlich durch die USB-IF genormt. Hersteller verwenden zwar häufig ähnliche Farbschemata, dürfen davon aber abweichen. Eine Farbe ist deshalb nur ein erster Hinweis; zuverlässig sind die aufgedruckte Geschwindigkeitskennzeichnung, das Handbuch und die technischen Daten des Geräts.',
      ], table: {
        headers: ['Häufige Farbe', 'Typische Zuordnung', 'Wichtige Einschränkung'],
        rows: [
          ['Weiß', 'Häufig USB 1.x, teilweise auch USB 2.0', 'Keine sichere Unterscheidung zwischen Low-Speed, Full-Speed und High-Speed.'],
          ['Schwarz', 'Häufig USB 2.0 mit bis zu 480 Mbit/s', 'Wird ebenfalls für andere USB-Generationen und reine Ladeanschlüsse verwendet.'],
          ['Blau', 'Häufig SuperSpeed USB mit 5 Gbit/s, ursprünglich USB 3.0', 'Die Farbe garantiert weder 5 Gbit/s noch eine bestimmte heutige USB-Bezeichnung.'],
          ['Türkis oder Hellblau', 'Teilweise SuperSpeed mit 10 oder 20 Gbit/s', 'Herstellerspezifisch; nicht jeder entsprechend schnelle Anschluss verwendet diese Farbe.'],
          ['Rot, Gelb oder Orange', 'Oft Ladefunktion, höherer Ladestrom oder Stromversorgung bei ausgeschaltetem beziehungsweise schlafendem Computer', 'Kann je nach Hersteller auch einen besonders schnellen Datenanschluss oder eine andere Sonderfunktion markieren.'],
          ['Grün, Violett oder weitere Farben', 'Mitunter herstellerspezifische Schnelllade- oder Produktkennzeichnung', 'Keine allgemeingültige USB-Bedeutung; zwingend die Gerätedokumentation prüfen.'],
        ],
      }, bullets: [
        'Ein blaues USB-A-Innenteil ist ein verbreiteter Hinweis auf SuperSpeed, aber kein technischer Nachweis.',
        'Bei USB-C ist eine Farbcodierung besonders ungeeignet: Datenrate, DisplayPort, Thunderbolt und Power Delivery müssen über Symbole oder technische Daten geprüft werden.',
        'Für Fehlersuche und Beschaffung niemals allein nach der Farbe entscheiden.',
      ] },
      { heading: 'USB-Datenraten und heutige Bezeichnungen', paragraphs: [
        'USB-IF empfiehlt für Produkte verbraucherfreundliche Namen, die direkt die zertifizierte Datenrate nennen. Technische Versionsnamen wie „USB 3.2 Gen 2x2“ bleiben für Spezifikationen relevant, sind auf Verpackungen aber weniger hilfreich. Die nominelle Linkrate ist stets höher als die praktisch messbare Dateirate.',
      ], image: { src: '/images/hardware/schnittstellen/usb-firewire-thunderbolt/usb-generationen.svg', alt: 'Zeitleiste der USB-Datenraten von 1,5 Megabit pro Sekunde bis USB 80 Gigabit pro Sekunde', caption: 'USB-Datenraten im Überblick. Die Zeitpunkte markieren die Veröffentlichung wichtiger Spezifikationen, nicht die sofortige Marktverfügbarkeit. Eigene Darstellung.' }, table: {
        headers: ['Technische Einordnung', 'Verbrauchernahe Bezeichnung', 'Nominelle Datenrate'],
        rows: [
          ['USB 1.x Low-Speed', 'USB Low-Speed', '1,5 Mbit/s'],
          ['USB 1.x Full-Speed', 'USB Full-Speed', '12 Mbit/s'],
          ['USB 2.0 High-Speed', 'Hi-Speed USB', '480 Mbit/s'],
          ['USB 3.2 Gen 1x1, früher USB 3.0', 'USB 5Gbps', '5 Gbit/s'],
          ['USB 3.2 Gen 2x1', 'USB 10Gbps', '10 Gbit/s'],
          ['USB 3.2 Gen 2x2', 'USB 20Gbps', '20 Gbit/s über zwei Lanes; setzt USB-C voraus'],
          ['USB4, je nach Umsetzung', 'USB 20Gbps oder USB 40Gbps', '20 oder 40 Gbit/s'],
          ['USB4 Version 2.0', 'USB 80Gbps', '80 Gbit/s; optional asymmetrisch bis 120 Gbit/s in einer und 40 Gbit/s in der Gegenrichtung'],
        ],
      } },
      { heading: 'Aktuelle USB-Symbole und Kennzeichnungen', paragraphs: [
        'Die abgebildeten Zeichen sind auf Anschlüssen, Kabeln, Geräten und Verpackungen anzutreffen. Das klassische USB-Dreizacksymbol nennt keine Geschwindigkeit. „SS“ steht für SuperSpeed; die ergänzte Zahl 5, 10 oder 20 bezeichnet die nominelle Datenrate in Gbit/s. Die neueren Geschwindigkeitszeichen schreiben 20 Gbps oder 40 Gbps direkt in das USB-Symbol. Das Blitzzeichen ganz rechts kennzeichnet Thunderbolt.',
        'Das DisplayPort-Zeichen neben dem USB-Symbol weist auf eine mögliche Bildausgabe hin. Die dunkle, eingerahmte Variante kennzeichnet in dieser Übersicht zusätzlich Power Delivery. Die vier Zeilen unterscheiden deshalb die Kombinationen ohne oder mit DisplayPort sowie ohne oder mit Power Delivery. Ein USB-C-Anschluss kann nur einen Teil dieser Funktionen anbieten; Symbol und technische Dokumentation müssen gemeinsam geprüft werden.',
        'Die Geschwindigkeitszahl beschreibt die nominelle Schnittstellenrate und nicht die praktisch erreichbare Dateitransferrate. Fehlt eine eindeutige Kennzeichnung, darf eine Fähigkeit nicht allein aus der USB-C-Steckerform abgeleitet werden.',
      ], image: { src: '/images/hardware/schnittstellen/usb-firewire-thunderbolt/usb-originalsymbole.webp', alt: 'Vollständige Tabelle der USB-Kennzeichnungen für USB 2.0, USB 3.2, USB4 und Thunderbolt 4 mit Transferraten, DisplayPort und Power Delivery', caption: 'Die vollständige Kennzeichnungstabelle ordnet USB 2.0, USB 3.2, USB4 und Thunderbolt 4 ihren maximalen Transferraten sowie den Kombinationen mit DisplayPort und Power Delivery zu.' } },
      { heading: 'USB-Übertragung und Hostarchitektur', paragraphs: [
        'Klassisches USB arbeitet hostzentriert. Der Hostcontroller erkennt Geräte, vergibt Adressen, plant Transfers und stellt über Hubs eine Baumtopologie bereit. Ein USB-Gerät sendet nicht einfach ungefragt; der Host stößt Transaktionen an. USB On-The-Go und USB-C Dual-Role ermöglichen, dass geeignete Geräte die Datenrolle wechseln, dennoch existiert für eine konkrete Verbindung jeweils eine ausgehandelte Host- beziehungsweise Gerätefunktion.',
        'USB 2.0 verwendet ein gemeinsames differentielles Leitungspaar und überträgt nicht gleichzeitig in beide Richtungen. SuperSpeed-USB ergänzt getrennte Sende- und Empfangspaare. Die Aussage „ab USB 3.0 immer Full Duplex“ ist dennoch zu grob: Gleichzeitige Übertragung hängt vom Protokoll, den Endpunkten, dem Controller und der Anwendung ab. USB4 verwendet Router und Tunnel, um mehrere Protokollströme dynamisch über den Link zu verteilen.',
        'Die häufig genannte Grenze von 127 USB-Geräteadressen stammt aus dem klassischen sieben Bit breiten Adressfeld. Hubs und Hostcontroller benötigen selbst Ressourcen; Betriebssystem, Controller, Stromversorgung und Topologietiefe setzen in der Praxis frühere Grenzen. Moderne xHCI-Controller verwalten ihre Geräte intern über Slots, weshalb eine pauschale „128-Bit-Codierung für 127 Geräte“ fachlich falsch ist.',
      ] },
      { heading: 'USB-Transferarten', table: {
        headers: ['Transferart', 'Priorität', 'Typische Anwendung'],
        rows: [
          ['Control', 'Konfiguration und Steuerung; für jedes Gerät erforderlich', 'Enumeration, Deskriptoren und Gerätezustände'],
          ['Bulk', 'Hohe Zuverlässigkeit, nutzt verbleibende Bandbreite, keine feste Latenzgarantie', 'Massenspeicher, Drucker und große Datenblöcke'],
          ['Interrupt', 'Regelmäßig reservierte Abfrage mit begrenzter Latenz', 'Tastaturen, Mäuse und Statusmeldungen'],
          ['Isochronous', 'Zeitlich planbare Bandbreite; verspätete Daten werden nicht beliebig wiederholt', 'Audio- und Video-Streaming'],
        ],
      } },
      { heading: 'USB-Stromversorgung ohne Power Delivery', paragraphs: [
        'USB transportiert Daten und stellt zugleich eine Grundversorgung bereit. Die zulässige Stromaufnahme hängt von USB-Generation, Port, erfolgreicher Enumeration, Battery Charging und USB-C-Stromankündigung ab. Geräte dürfen nicht allein aufgrund der Steckerform von einer hohen Leistung ausgehen.',
      ], table: {
        headers: ['Versorgungsart', 'Typische Obergrenze', 'Hinweis'],
        rows: [
          ['USB 2.0 Standard Downstream Port', 'Nach Konfiguration bis 5 V × 0,5 A = 2,5 W', 'Vor der Konfiguration ist die zulässige Last geringer.'],
          ['USB 3.x Standard Downstream Port', 'Nach Konfiguration bis 5 V × 0,9 A = 4,5 W', 'Bezieht sich auf die Grundversorgung ohne USB PD.'],
          ['USB Battery Charging 1.2', 'Typischerweise bis 5 V × 1,5 A = 7,5 W', 'Ladeport-Erkennung nach eigener Spezifikation.'],
          ['USB-C Current', '5 V bei 1,5 A oder 3 A', 'Die Quelle signalisiert die Stromfähigkeit über die CC-Leitungen; kein vollständiges USB-PD-Profil erforderlich.'],
        ],
      } },
      { heading: 'USB Power Delivery bis 240 Watt', paragraphs: [
        'USB Power Delivery (USB PD) lässt Quelle und Verbraucher Rollen, Spannung und Strom aushandeln. Standard Power Range reicht bis 100 W. USB PD 3.1 ergänzt Extended Power Range mit festen Spannungen von 28 V, 36 V und 48 V sowie bis zu 5 A; daraus ergeben sich maximal 140 W, 180 W beziehungsweise 240 W.',
        'Für Leistungen oberhalb von 60 W beziehungsweise für EPR sind passend gekennzeichnete elektronisch markierte Kabel erforderlich. 240 W sind eine theoretische Obergrenze des Standards und keine Zusage, dass Netzteil, Kabel oder Endgerät diese Leistung anbieten. Die tatsächlich ausgehandelte Leistung entspricht immer der besten gemeinsamen Fähigkeit aller beteiligten Komponenten.',
        'Schnellladebezeichnungen wie USB PD, USB PD PPS, Qualcomm Quick Charge oder herstellerspezifische Verfahren sind nicht identisch. Ein Netzteil kann mehrere Verfahren unterstützen, dennoch müssen Telefon, Netzteil und Kabel dasselbe Profil aushandeln.',
      ], table: {
        headers: ['USB-PD-Bereich', 'Maximale feste Spannung', 'Maximale Leistung bei 5 A'],
        rows: [
          ['SPR', '20 V', '100 W'],
          ['EPR · 28 V', '28 V', '140 W'],
          ['EPR · 36 V', '36 V', '180 W'],
          ['EPR · 48 V', '48 V', '240 W'],
        ],
      } },
      { heading: 'USB-C Alt Modes und Display-Ausgabe', paragraphs: [
        'Ein Alternate Mode kann die Hochgeschwindigkeitsleitungen eines USB-C-Ports für ein anderes Protokoll verwenden. Besonders verbreitet ist DisplayPort Alt Mode. Dabei können je nach Konfiguration zwei oder vier Lanes für DisplayPort genutzt werden; die verbleibende USB-Datenrate hängt von Port, Kabel, Displaymodus und Lane-Aufteilung ab.',
        'Ein USB-C-auf-HDMI-Adapter enthält je nach Gerät eine aktive Umsetzung oder nutzt einen unterstützten HDMI-bezogenen Modus. Ein USB-C-Port ohne passenden Alt Mode beziehungsweise ohne USB4-Display-Tunneling liefert darüber kein Bild. Das DisplayPort-Symbol, Thunderbolt-Symbol oder die technische Dokumentation des Geräts ist daher entscheidend.',
      ] },
      { heading: 'FireWire / IEEE 1394', paragraphs: [
        'FireWire ist Apples Markenname für IEEE 1394; Sony verwendete unter anderem die Bezeichnung i.LINK. Die Technik wurde besonders für DV-Kameras, professionelle Audiointerfaces und externe Laufwerke eingesetzt. Sie unterstützt asynchrone Transfers für zuverlässige Daten sowie isochrone Kanäle mit reservierter Bandbreite für zeitkritische Audio- und Videoströme.',
        'FireWire ist peer-to-peer-fähig: Geräte können nach der Buskonfiguration direkt miteinander kommunizieren, ohne dass jede Nutzdatenübertragung durch einen PC-Host laufen muss. Bis zu 63 Knoten können zu einem Bus gehören. Diese Knotenanzahl ergibt sich aus der Busadressierung und nicht aus einer angeblichen „64-Bit-Codierung“. Geräte lassen sich in Baum- oder Daisy-Chain-Strukturen verbinden; Schleifen sind zu vermeiden.',
        'FireWire 400 erreicht je nach Modus ungefähr 100, 200 oder 400 Mbit/s. FireWire 800 verwendet IEEE 1394b und erreicht rund 800 Mbit/s. Die vierpolige 1394a-Variante führt keine Busversorgung, sechs- und neunpolige Varianten können Strom übertragen. Leistung und zulässige Spannung hängen von Implementierung und Kabel ab.',
        'Übliche Kupferkabel sind nur wenige Meter lang. IEEE 1394b ermöglicht mit geeigneten Medien deutlich längere Strecken; die oft genannten 100 Meter gelten nicht pauschal für jedes FireWire-800-Kupferkabel. FireWire ist heute Legacy-Technik, bleibt aber in Studios, Archiven und Altanlagen praktisch relevant.',
      ] },
      { heading: 'Thunderbolt von Version 1 bis 5', paragraphs: [
        'Thunderbolt transportiert mehrere Protokolle über eine gemeinsame Hochgeschwindigkeitsverbindung. Dazu gehören PCI Express für schnelle Geräte und DisplayPort für Monitore. Docks können zusätzlich USB, Ethernet, Audio und weitere Schnittstellen bereitstellen. Externe Grafikkarten und NVMe-Gehäuse nutzen den getunnelten PCIe-Pfad; ihre praktische Leistung bleibt unter der nominellen Linkbandbreite.',
        'Thunderbolt 1 und 2 verwendeten den Mini-DisplayPort-Stecker. Thunderbolt 3 wechselte zu USB-C und führte bis zu 40 Gbit/s ein. Thunderbolt 4 blieb bei 40 Gbit/s, definierte jedoch strengere Mindestanforderungen unter anderem für PCIe-Daten, Displays, Docks und DMA-Schutz. Thunderbolt 5 erhöht die bidirektionale Bandbreite auf 80 Gbit/s und kann für displaylastige Szenarien bis zu 120 Gbit/s in einer Richtung bei 40 Gbit/s in der Gegenrichtung bereitstellen.',
        'Thunderbolt-Kabel sind nicht grundsätzlich alle aktiv. Abhängig von Version, Datenrate und Länge existieren passive und aktive Kabel. Zertifizierung und Kennzeichnung sind besonders wichtig, weil USB-C-Kabel äußerlich gleich aussehen können, aber sehr unterschiedliche Fähigkeiten besitzen.',
      ], table: {
        headers: ['Generation', 'Stecker', 'Maximale Linkbandbreite', 'Wichtige Einordnung'],
        rows: [
          ['Thunderbolt 1', 'Mini DisplayPort', '10 Gbit/s pro Kanal', '2011 eingeführt; PCIe- und DisplayPort-Tunneling.'],
          ['Thunderbolt 2', 'Mini DisplayPort', '20 Gbit/s', 'Bündelt Kanäle für höhere nutzbare Bandbreite.'],
          ['Thunderbolt 3', 'USB-C', '40 Gbit/s', 'USB-Kompatibilität, DisplayPort und PCIe; Fähigkeiten einzelner PCs unterscheiden sich.'],
          ['Thunderbolt 4', 'USB-C', '40 Gbit/s', 'Höhere verbindliche Mindestanforderungen und USB4-Konformität.'],
          ['Thunderbolt 5', 'USB-C', '80 Gbit/s bidirektional; bis 120/40 Gbit/s asymmetrisch', 'USB4-Version-2-Architektur, höhere PCIe- und Display-Anforderungen.'],
        ],
      } },
      { heading: 'Topologien im Vergleich', paragraphs: [
        'Die Architektur bestimmt, wie Geräte angeordnet und gesteuert werden. USB bleibt grundsätzlich hostzentriert und erweitert Ports über Hubs. FireWire organisiert einen selbstkonfigurierenden Peer-Bus. Thunderbolt verwendet eine Controllerstruktur mit Docks, Hubs und je nach Generation Daisy Chains.',
      ], image: { src: '/images/hardware/schnittstellen/usb-firewire-thunderbolt/topologien.svg', alt: 'Vergleich einer USB-Baumtopologie, eines FireWire-Peer-Busses und einer Thunderbolt-Kette mit Dock', caption: 'Vereinfachter Topologievergleich. Die konkrete Anzahl, Reihenfolge und Funktion angeschlossener Geräte hängt von Generation, Controllern und Bandbreite ab. Eigene Darstellung.' } },
      { heading: 'USB, FireWire und Thunderbolt vergleichen', table: {
        headers: ['Merkmal', 'USB', 'FireWire', 'Thunderbolt'],
        rows: [
          ['Grundarchitektur', 'Hostzentriert; Hubs bilden einen Baum', 'Peer-to-peer-fähiger Bus mit Selbstkonfiguration', 'Protokolltunneling über Controller, Docks, Hubs und Chains'],
          ['Zeitkritische Medien', 'Isochrone USB-Transfers; heute sehr leistungsfähig', 'Isochrone Kanäle waren eine besondere Stärke', 'DisplayPort-Tunneling und hohe Bandbreite für Medien-Workflows'],
          ['Aktuelle Maximalrate', 'USB 80Gbps; optional 120/40 asymmetrisch', 'FireWire 800 war verbreitet; schnellere Modi blieben selten', 'Thunderbolt 5 mit 80 Gbit/s beziehungsweise 120/40 Gbit/s'],
          ['Stromversorgung', 'Grundversorgung, USB-C Current und USB PD bis 240 W', 'Busversorgung je nach Stecker und Gerät', 'USB-C/USB-PD-basiert; zertifizierte Generation definiert Mindestanforderungen'],
          ['Direkte Gerätekommunikation', 'Host beziehungsweise ausgehandelte Rollen erforderlich', 'Peer-to-peer möglich', 'Controller- und protokollabhängig; auch Thunderbolt Networking möglich'],
          ['Heutige Verbreitung', 'Universeller Massenstandard', 'Legacy und Nischen-/Altgeräte', 'Leistungsfähiges Premium- und Docking-Ökosystem'],
        ],
      } },
      { heading: 'Sicherheit und Fehlersuche', paragraphs: [
        'USB-Geräte können mehrere Geräteklassen gleichzeitig anmelden. Deshalb sollten unbekannte Sticks, Kabel und Adapter nicht an produktiven Systemen verwendet werden. Thunderbolt und USB4 können externe PCIe-Geräte anbinden; eine IOMMU und Kernel-DMA-Schutz begrenzen deren Speicherzugriffe. Firmware, Betriebssystem, Treiber und Sicherheitsrichtlinien müssen aktuell und passend konfiguriert sein.',
      ], bullets: [
        'Im Datenblatt jedes Ports Datenrate, Display-Funktion und Ladeleistung getrennt prüfen.',
        'Bei Problemen zuerst ein kurzes, zertifiziertes Kabel mit eindeutig passender Daten- und Leistungskennzeichnung testen.',
        'Die ausgehandelte USB- oder Thunderbolt-Verbindung im Betriebssystem beziehungsweise mit Herstellerwerkzeugen kontrollieren.',
        'Bandbreite eines Docks wird zwischen Displays, Netzwerk, Massenspeicher und weiterer Peripherie geteilt.',
        'Bei Altgeräten FireWire-Stecker, Busversorgung, Treiber und erforderliche Adapterkette prüfen; reine Steckeradapter ersetzen keine Protokollumsetzung.',
      ] },
    ],
    notes: [
      'USB, FireWire und Thunderbolt wurden zusammen mit USB-Steckerformen, aktuellen Logos, USB Power Delivery und Alternate Modes in einer gemeinsamen Lektion gebündelt.',
      'USB-C wurde konsequent als Steckerform von Datenrate, Display-Unterstützung und Ladeleistung getrennt.',
      'USB-Datenraten wurden bis USB 80Gbps sowie optional 120/40 Gbit/s ergänzt; veraltete Farbcodes wurden als unverbindlich eingeordnet.',
      'USB Power Delivery wurde von der früheren 100-W-Grenze auf USB PD 3.1 EPR bis 240 W aktualisiert.',
      'Thunderbolt 4 wurde als etablierter Standard und Thunderbolt 5 mit 80 beziehungsweise asymmetrisch 120/40 Gbit/s ergänzt.',
      'FireWire-Knotenanzahl, Peer-to-peer-Betrieb, Busversorgung und Kabellängen wurden fachlich präzisiert.',
    ],
    sources: [
      { label: 'USB-IF: USB4-Architektur und USB 80Gbps', url: 'https://www.usb.org/usb4' },
      { label: 'USB-IF: USB4 Version 2.0 mit optional 120/40 Gbit/s', url: 'https://www.usb.org/sites/default/files/2022-10/USB-IF%20USB%2080Gbps%20Announcement_FINAL_v2.pdf' },
      { label: 'USB-IF: Aktuelle Bezeichnungen für USB-Datenraten', url: 'https://www.usb.org/sites/default/files/usb_data_performance_language_usage_guidelines_jan_2024.pdf' },
      { label: 'USB-IF: USB Power Delivery bis 240 W', url: 'https://www.usb.org/usb-charger-pd' },
      { label: 'USB-IF: USB-C-Kabelkennzeichnung und Leistungsstufen', url: 'https://www.usb.org/sites/default/files/usb_type-c_cable_power_rating_logo_usage_guidelines_020222.pdf' },
      { label: 'USB-IF: Lizenz- und Nutzungsrichtlinien der USB-Kennzeichnungen', url: 'https://www.usb.org/logo-license' },
      { label: 'Wikimedia Commons: USB-3.x-Standard-B-Stecker – Winfried Gaenssler', url: 'https://commons.wikimedia.org/wiki/File:USB_3.0-Stecker_Typ_B.jpg' },
      { label: 'VESA: DisplayPort Alt Mode über USB-C', url: 'https://vesa.org/featured-articles/vesa-brings-displayport-to-new-usb-type-c-connector/' },
      { label: 'Intel: Thunderbolt 4 und Thunderbolt 5', url: 'https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html' },
      { label: 'Intel: Thunderbolt 5 Technology Brief', url: 'https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2023-09/thunderbolt-5-technology-brief.pdf' },
      { label: 'Microsoft Learn: USB-Gerätetopologie aus Hostcontroller, Hubs und Geräten', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/ddi/ucxusbdevice/ns-ucxusbdevice-_usb_device_port_path' },
      { label: 'Microsoft Learn: Kernel-DMA-Schutz für Thunderbolt- und USB4-Geräte', url: 'https://learn.microsoft.com/de-de/windows/security/hardware-security/kernel-dma-protection-for-thunderbolt' },
    ],
  },
  '4-peripherie-schnittstellen-4-3-signale-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Signale transportieren Information, indem sich eine physikalische Größe abhängig von Zeit oder Ort verändert. In Netzwerken setzt die physikalische Schicht Bits in elektrische, optische oder elektromagnetische Signalverläufe um und gewinnt sie am Empfänger zurück. Entscheidend ist die saubere Trennung zwischen digitalen Daten, übertragenen Symbolen und der stets physikalischen - damit realen und störbaren - Wellenform auf dem Medium.',
    sections: [
      { heading: 'Was ist ein Signal?', paragraphs: [
        'Ein Signal ist der zeitliche oder räumliche Verlauf einer messbaren Größe, der Information repräsentieren kann. Ein Signal muss nicht deterministisch sein: Nutzsignale können vorhersagbare und zufällige Anteile enthalten; Rauschen wird meist als stochastischer Prozess beschrieben.',
        'Viele physikalische Größen verlaufen im üblichen technischen Modell kontinuierlich. Sensoren wandeln sie häufig in Spannung, Strom, Widerstand, Kapazität, Frequenz oder eine digitale Nachricht um. Ein Mikrofon erzeugt beispielsweise ein elektrisches Abbild von Luftdruckschwankungen, ein Bildsensor elektrische Ladungen aus einfallendem Licht.',
      ], table: {
        headers: ['Physikalische Größe', 'Typischer Sensor oder Wandler', 'Elektrische beziehungsweise digitale Repräsentation'],
        rows: [
          ['Netzwerkdaten auf Kupfer', 'Ethernet-PHY und Leitungstreiber', 'differenzielle Spannungs- und Stromverläufe'],
          ['Netzwerkdaten auf Glasfaser', 'Laser oder LED und Fotodiode', 'modulierte optische Leistung und digitale Symbole'],
          ['Netzwerkdaten über Funk', 'Antenne und HF-Frontend', 'modulierte elektromagnetische Trägerwelle'],
          ['Schall / Luftdruck', 'Mikrofon', 'Spannungsverlauf oder digitaler Audiostrom'],
          ['Lichtstärke und Farbe', 'Fotodiode oder CMOS-Bildsensor', 'Ladung/Spannung und anschließend Pixelwerte'],
          ['Temperatur', 'Widerstandssensor, Thermoelement oder IC-Sensor', 'Widerstand, Spannung oder digitaler Messwert'],
          ['Position, Geschwindigkeit, Beschleunigung', 'Encoder, Hall-Sensor oder MEMS-Sensor', 'Impulse, Spannung oder digitaler Datenrahmen'],
          ['Kraft und Druck', 'Dehnungsmessstreifen oder Drucksensor', 'Widerstands- beziehungsweise Spannungsänderung'],
          ['Elektrische Größen', 'Messwiderstand, Tastkopf oder Messwandler', 'Spannung/Strom am ADC-Eingang'],
        ],
      } },
      { heading: 'Analog, zeitdiskret und digital', paragraphs: [
        'Ein analoges Signal besitzt im betrachteten Modell einen kontinuierlichen Verlauf. Ein zeitdiskretes Signal liegt nur zu bestimmten Zeitpunkten vor, kann aber zunächst noch kontinuierliche Amplitudenwerte besitzen. Erst die Quantisierung beschränkt die Amplitude auf endlich viele Stufen. Digital bedeutet im üblichen IT-Kontext, dass die diskreten Werte durch Codes - meist Binärzahlen - repräsentiert werden.',
        'Die Begriffe werden im Alltag oft verkürzt: Eine digitale Rechteckspannung auf einer Leitung ist physikalisch weiterhin analog und wird lediglich anhand definierter Pegelbereiche als 0 oder 1 interpretiert. Umgekehrt kann ein analoger Messwert bereits abgetastet sein, ohne quantisiert oder binär codiert zu sein.',
      ], table: {
        headers: ['Zeitverlauf', 'Wertebereich', 'Bezeichnung und Beispiel'],
        rows: [
          ['zeitkontinuierlich', 'wertkontinuierlich', 'klassisches Analogsignal, beispielsweise ein verstärkter Sensorspannungsverlauf'],
          ['zeitdiskret', 'wertkontinuierlich', 'ideale Abtastwerte vor der Quantisierung; zwischen den Abtastzeitpunkten mathematisch nicht definiert'],
          ['zeitkontinuierlich', 'wertdiskret', 'gehaltene Stufen oder logische Pegelbereiche; die physikalischen Übergänge bleiben real kontinuierlich'],
          ['zeitdiskret', 'wertdiskret', 'digitale Zahlenfolge aus quantisierten und codierten Samples'],
        ],
      } },
      { heading: 'Die vollständige Digitalisierungskette', paragraphs: [
        'Vor dem Analog-Digital-Wandler stehen fast immer weitere Baugruppen. Der Sensor erzeugt ein elektrisches Signal, das verstärkt, auf einen geeigneten Bereich verschoben und bandbegrenzt wird. Ein Sample-and-Hold hält den momentanen Wert während der Wandlung stabil; viele moderne ADCs integrieren diese Funktion.',
        'Nach der Wandlung können Daten gespeichert, übertragen, gefiltert oder ausgewertet werden. Für Lautsprecher, Motoren oder andere Aktoren führt der Rückweg über einen Digital-Analog-Wandler, ein Rekonstruktionsfilter und eine Leistungsstufe zurück zu einer physikalischen Wirkung.',
      ], image: { src: '/images/hardware/schnittstellen/signale/digitalisierungskette.svg', alt: 'Digitalisierungskette von einer physikalischen Größe über Sensor, Filter und ADC zu digitalen Daten sowie optional über DAC und Aktor zurück', caption: 'Eine reale Digitalisierung besteht aus mehr als dem ADC: Sensor, analoge Aufbereitung und Bandbegrenzung bestimmen die Qualität entscheidend mit.' } },
      { heading: 'Abtastung, Quantisierung und Codierung', paragraphs: [
        'Bei der Abtastung wird das Signal in gleichmäßigen Zeit- oder Ortsabständen gemessen. Die Abtastrate fS gibt die Messungen pro Sekunde in Hertz an; die Abtastperiode TS ist ihr Kehrwert: TS = 1 / fS. Bei Bildern übernehmen Pixelpositionen das räumliche Raster, bei Video kommt die zeitliche Bildrate hinzu.',
        'Die Quantisierung ordnet jeden Messwert einer verfügbaren Amplitudenstufe zu. Die Codierung stellt die Stufennummer anschließend als Bitfolge dar. Abtastung begrenzt damit die erfassbare zeitliche oder räumliche Struktur, die Bittiefe begrenzt die Amplituden- beziehungsweise Farbwertauflösung.',
      ], image: { src: '/images/hardware/schnittstellen/signale/abtastung-quantisierung.svg', alt: 'Analoge Kurve mit festen Abtastpunkten und anschließender Quantisierung auf diskrete Stufen mit Binärcodes', caption: 'Abtastung diskretisiert die Zeitachse, Quantisierung die Amplitudenachse; die Codierung erzeugt daraus digitale Wörter.' } },
      { heading: 'Bittiefe, Quantisierungsstufen und Quantisierungsfehler', paragraphs: [
        'Ein idealer N-Bit-Wandler besitzt 2 hoch N mögliche Codes. Bei 8 Bit sind es 256, bei 12 Bit 4096 und bei 16 Bit 65.536 Codes. Für einen ideal gleichmäßig quantisierenden ADC entspricht ein Schritt ungefähr dem Messbereich geteilt durch 2 hoch N. Der gerundete Messwert weicht beim idealen Wandler höchstens um etwa ein halbes LSB vom Eingangswert ab.',
        'Mehr Bits verringern die ideale Quantisierungsstufe, garantieren aber keine entsprechend hohe reale Genauigkeit. Rauschen, Offset, Verstärkungsfehler, Nichtlinearität, Referenzspannung, Taktjitter und das analoge Frontend begrenzen die effektiv nutzbaren Bits. Für einen idealen ADC und einen voll ausgesteuerten Sinus gilt näherungsweise SNR = 6,02 × N + 1,76 dB.',
      ], table: {
        headers: ['Bittiefe', 'Mögliche Codes', 'Typische Einordnung'],
        rows: [
          ['8 Bit', '256', 'einfache Sensorik oder ein Farbkanal klassischer 24-Bit-RGB-Bilder'],
          ['10 Bit', '1.024', 'Video und Displays mit feineren Helligkeitsabstufungen'],
          ['12 Bit', '4.096', 'Messwerterfassung und viele Mikrocontroller-ADCs'],
          ['16 Bit', '65.536', 'Audio-CD pro Kanal sowie präzisere Datenerfassung'],
          ['24 Bit', '16.777.216', 'professionelles Audioformat; reale effektive Auflösung ist geringer'],
        ],
      } },
      { heading: 'Analoge und digitale Übertragung', paragraphs: [
        'Bei einer analogen Übertragung bildet eine kontinuierlich veränderliche Signaleigenschaft die Information unmittelbar oder durch analoge Modulation ab. Rauschen, Verzerrung und Dämpfung verändern dabei den übertragenen Verlauf kontinuierlich. Ein analoger Verstärker vergrößert Nutzsignal und Störung gemeinsam.',
        'Bei einer digitalen Übertragung wird Information auf einen endlichen Vorrat unterscheidbarer Symbole abgebildet. Der Empfänger entscheidet anhand von Pegel, Phase, Frequenz oder einer Kombination daraus, welches Symbol am wahrscheinlichsten gesendet wurde. Ein Regenerator kann anschließend ideale Symbole neu erzeugen. Die Wellenform auf Kupfer, Glasfaser oder Funk bleibt trotzdem analog und kann beliebige Zwischenwerte annehmen.',
        'Digitale Daten können über ein analog moduliertes Trägersignal übertragen werden - beispielsweise bei WLAN, Mobilfunk oder DSL. Ebenso kann eine analoge Quelle zuerst digitalisiert und danach als digitale Symbolfolge übertragen werden. „Analoge Daten“, „digitale Daten“, „analoges Signal“ und „digitale Übertragung“ sind daher getrennt zu betrachten.',
      ], table: {
        headers: ['Aspekt', 'Analoge Übertragung', 'Digitale Übertragung'],
        rows: [
          ['Informationsabbildung', 'kontinuierliche Signaländerung', 'endlicher Symbolvorrat mit definierten Entscheidungsbereichen'],
          ['Störungen', 'verändern das Nutzsignal kontinuierlich', 'bleiben bis zur Entscheidungsgrenze oft ohne Bitfehler; danach entstehen falsche Symbole'],
          ['Zwischenstation', 'Verstärker verstärkt auch Rauschen', 'Regenerator entscheidet, taktet neu und erzeugt Symbole erneut'],
          ['Beispiele', 'klassisches analoges Telefon oder Rundfunk', 'Ethernet, Glasfasernetze, WLAN und Mobilfunkdaten'],
        ],
      } },
      { heading: 'Der Signalweg eines Netzwerklinks', paragraphs: [
        'Ein Netzwerkadapter übergibt keine abstrakten Nullen und Einsen direkt an das Kabel. Der PHY codiert und verwürfelt die Daten, ergänzt je nach Standard Synchronisations- oder Fehlerkorrekturinformationen und bildet Bits auf physikalische Symbole ab. Der Sender erzeugt daraus eine bandbegrenzte elektrische, optische oder elektromagnetische Wellenform.',
        'Auf dem Übertragungsweg wirken Dämpfung, frequenzabhängige Verzerrung, Rauschen, Übersprechen, Reflexionen und Laufzeitunterschiede. Der Empfänger verstärkt und entzerrt das Signal, gewinnt Takt und Symbole zurück und decodiert daraus Bits und Frames. Link Training und Autonegotiation können geeignete Betriebsparameter festlegen, ersetzen aber keine normgerechte Verkabelung.',
      ], image: { src: '/images/hardware/schnittstellen/signale/netzwerk-signalweg.svg', alt: 'Netzwerksignalweg von Bits und Frames über Codierung, Sender-PHY und Übertragungsmedium zum Empfänger-PHY und zurückgewonnenen Frames', caption: 'Zwischen MAC-Frame und empfangenen Bits liegen Codierung, physikalische Symbole, ein störungsbehafteter Kanal und die Signalverarbeitung des Empfängers.' }, table: {
        headers: ['Medium', 'Physikalische Signalgröße', 'Typische Beeinträchtigungen'],
        rows: [
          ['Twisted-Pair-Kupfer', 'differenzielle Spannung und Strom', 'Dämpfung, Nah- und Fernübersprechen, Rückflussdämpfung, elektromagnetische Einstrahlung'],
          ['Koaxialkabel', 'Spannungs- und Stromwelle mit definierter Impedanz', 'Dämpfung, Reflexionen, Schirmungsfehler und Einstrahlung'],
          ['Glasfaser', 'modulierte optische Leistung beziehungsweise Phase', 'Dämpfung, Dispersion, Steckerverluste und Verschmutzung'],
          ['Funk', 'Amplitude, Phase und Frequenz elektromagnetischer Wellen', 'Mehrwegeausbreitung, Interferenz, Abschattung, Doppler-Effekt und begrenztes Spektrum'],
        ],
      } },
      { heading: 'Digitale Qualität ist nicht automatisch perfekt', paragraphs: [
        'Analoge Störungen überlagern sich direkt mit einem analogen Nutzsignal und werden beim Kopieren oder Verstärken häufig mit übernommen. Digitale Empfänger entscheiden dagegen innerhalb definierter Pegel- und Zeitfenster, welcher Code gesendet wurde. Solange die Störung innerhalb der Toleranz bleibt, kann ein Repeater die vorgesehenen Bits regenerieren.',
        'Wird die Entscheidungsgrenze überschritten, entstehen Bitfehler oder der Link bricht ab - der sogenannte Cliff-Effekt. Prüfsummen erkennen viele Fehler; Fehlerkorrekturcodes können einen begrenzten Anteil korrigieren. Digitale Daten sind daher verlustfrei kopierbar, wenn alle Bits korrekt gelesen und geschrieben werden. Das bedeutet nicht, dass die ursprüngliche analoge Information verlustfrei digitalisiert wurde.',
        'Verlustfreie Kompression erhält alle digitalen Daten, verlustbehaftete Kompression verwirft gezielt Informationen. Auch Formate, Signalverarbeitung, erneute Skalierung oder Transcodierung können Qualität verändern, obwohl der Transport digital ist.',
      ], table: {
        headers: ['Digitaler Vorteil', 'Grenze oder Voraussetzung'],
        rows: [
          ['Regeneration eindeutiger Pegel', 'nur solange Signalqualität und Timing innerhalb der Toleranzen liegen'],
          ['Fehlererkennung und -korrektur', 'benötigt Redundanz und besitzt eine begrenzte Korrekturleistung'],
          ['Identische Kopien', 'gilt für korrekt gelesene Bits, nicht automatisch für die analoge Quelle'],
          ['Flexible Verarbeitung', 'kann Rechenleistung, Speicher und Bandbreite erfordern'],
        ],
      } },
      { heading: 'Datenrate und Speicherbedarf', paragraphs: [
        'Bitrate, Symbolrate und nutzbare Datenrate sind nicht identisch. Die Symbolrate wird in Baud beziehungsweise Symbolen pro Sekunde angegeben. Bei zwei möglichen Symbolen trägt ein Symbol höchstens ein Bit; PAM4 verwendet vier Pegel und kann zwei Bit pro Symbol abbilden. Leitungscodierung, Vorwärtsfehlerkorrektur, Synchronisation, Frame-Header und Pausen verursachen zusätzlichen Aufwand.',
        'Die Bruttodatenrate beschreibt die übertragene Bitmenge auf einer definierten Schicht. Die Nettodatenrate beziehungsweise der Goodput umfasst nur die tatsächlich nutzbaren Anwendungsdaten und liegt wegen Protokolloverhead, Wiederholungen und Wartezeiten darunter. Eine nominelle Linkrate ist deshalb keine Garantie für denselben Datei-Durchsatz.',
      ], table: {
        headers: ['Größe', 'Bedeutung', 'Beispiel'],
        rows: [
          ['Bitrate', 'übertragene Bits pro Sekunde auf einer betrachteten Schicht', '1 Gbit/s Ethernet-Linkrate'],
          ['Symbolrate', 'physikalische Symbole pro Sekunde', '1 GBd = eine Milliarde Symbole/s'],
          ['Bits pro Symbol', 'log2 der Anzahl ideal unterscheidbarer Zustände', 'NRZ/PAM2: 1 Bit; PAM4: 2 Bit'],
          ['Goodput', 'Nutzdaten der Anwendung pro Sekunde', 'Dateitransfer ohne Ethernet-, IP-, TCP- und Anwendungs-Overhead'],
        ],
      } },
      { heading: 'Frequenz, Bandbreite und zusammengesetzte Signale', paragraphs: [
        'Reale Signalformen bestehen meist aus einer Überlagerung vieler Frequenzanteile. Die Grundfrequenz beschreibt bei einem periodischen Signal dessen Wiederholrate; Oberwellen liegen bei ganzzahligen Vielfachen und prägen die Form. Die Kanalbandbreite beschreibt den Frequenzbereich, den Kabel, Funkkanal, Optik und Elektronik mit ausreichender Qualität übertragen.',
        'Eine ideale Rechteckflanke benötigt theoretisch unendlich viele hohe Frequenzanteile. Reale digitale Netzwerksignale sind deshalb niemals perfekte Rechtecke, sondern gezielt bandbegrenzte Wellenformen. Leitungscodierung, Pulsformung, Entzerrung und Modulation passen das Signalspektrum an das Medium an und unterstützen Taktgewinnung sowie Gleichspannungsfreiheit.',
      ] },
      { heading: 'Nyquist-Shannon-Abtasttheorem', paragraphs: [
        'Ein ideal bandbegrenztes Basisbandsignal mit der höchsten Frequenz fmax lässt sich aus gleichmäßig aufgenommenen Samples eindeutig rekonstruieren, wenn die Abtastrate fS größer als 2 × fmax ist. Die Hälfte der Abtastrate heißt Nyquist-Frequenz. Genau zwei Messpunkte pro Sinusperiode sind praktisch nicht ausreichend, weil eine ungünstige Phasenlage beispielsweise nur Nulldurchgänge erfassen kann.',
        'Reale Anti-Aliasing-Filter besitzen keine unendlich steile Flanke. Deshalb wird oberhalb der benötigten Nutzbandbreite eine Übergangszone eingeplant und meist deutlich schneller abgetastet als das theoretische Minimum. In Netzwerkempfängern gilt dieselbe Grundlage, wenn ADCs elektrische oder optische Empfangssignale digital erfassen. Abtastrate, analoge Frontend-Bandbreite und digitale Entzerrung müssen gemeinsam ausgelegt werden.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Abtastrate fS', 'Anzahl der Samples pro Sekunde'],
          ['Abtastperiode TS', 'Zeit zwischen zwei Samples; TS = 1 / fS'],
          ['Nyquist-Frequenz', 'fS / 2; obere theoretische Grenze der ersten Nyquist-Zone'],
          ['Nutzbandbreite', 'Frequenzbereich, der erhalten werden soll'],
          ['Übergangsband', 'Bereich, in dem das reale Filter unerwünschte Anteile zunehmend dämpft'],
        ],
      } },
      { heading: 'Aliasing: falsche niedrige Frequenzen', paragraphs: [
        'Ist die Abtastrate für vorhandene Frequenzanteile zu niedrig, können verschiedene analoge Signale dieselben Abtastwerte erzeugen. Hochfrequente Anteile erscheinen dann als falsche niedrigere Frequenzen und lassen sich nachträglich nicht mehr eindeutig vom Nutzsignal trennen.',
        'In Netzwerk- und Funkempfängern können nicht ausreichend gefilterte Störer oder benachbarte Kanäle beim Abtasten in den Nutzbereich gespiegelt werden und dort wie echte Signalanteile wirken. Dasselbe Prinzip erzeugt bei Kameras Moiré-Muster und lässt Räder im Video scheinbar rückwärts laufen. Audio ist ein weiteres, aber nicht das einzige Anwendungsgebiet.',
        'Für einen einzelnen Ton lässt sich die Aliasfrequenz vereinfacht als Abstand zur nächstgelegenen ganzzahligen Vielfachen der Abtastrate verstehen: fAlias = |fEingang - k × fS|, gewählt so, dass das Ergebnis in der ersten Nyquist-Zone liegt.',
      ], image: { src: '/images/hardware/schnittstellen/signale/aliasing.svg', alt: 'Hochfrequentes Signal und niedrigere Aliasfrequenz verlaufen durch dieselben Abtastpunkte', caption: 'Zu wenige Abtastpunkte machen unterschiedliche Signalverläufe ununterscheidbar. Die falsche niedrigere Frequenz ist ein Alias.' } },
      { heading: 'Aliasing verhindern', bullets: [
        'Das analoge Eingangssignal vor dem ADC mit einem Anti-Aliasing-Tiefpass auf die gewünschte Bandbreite begrenzen.',
        'Eine Abtastrate mit ausreichendem Abstand zur höchsten Nutzfrequenz wählen, damit das reale Filter ein Übergangsband erhält.',
        'Bei Bildverkleinerung vor dem neuen Abtasten passend tiefpassfiltern; Kameras nutzen optische und digitale Anti-Aliasing-Verfahren.',
        'Bei periodischen Störungen auch Netzfrequenz, Funkquellen, Sensoreigenrauschen und Oberwellen berücksichtigen.',
        'Oversampling kann Filteranforderungen entspannen und Quantisierungsrauschen über einen größeren Frequenzbereich verteilen, ersetzt aber keine fachgerechte Signalaufbereitung.',
      ] },
      { heading: 'Rekonstruktion und Digital-Analog-Wandlung', paragraphs: [
        'Das Abtasttheorem beschreibt eine ideale Rekonstruktion eines ideal bandbegrenzten Signals aus exakten Samples. Mathematisch erfolgt sie über eine Sinc-Interpolation beziehungsweise einen idealen Tiefpass. Reale DACs geben häufig stufen- oder impulsförmige Zwischenwerte aus; ein Rekonstruktionsfilter unterdrückt die daraus entstehenden Spektralbilder.',
        'Beim verbreiteten Zero-Order Hold hält der DAC jeden ausgegebenen Samplewert bis zum nächsten Sample konstant. Dadurch entsteht eine treppenförmige Ausgangskurve. Der Haltevorgang beeinflusst das Frequenzspektrum mit einem Sinc-förmigen Amplitudenverlauf: Höhere Frequenzen werden zunehmend abgesenkt, zusätzlich entstehen Spektralbilder um Vielfache der Abtastrate. Das nachgeschaltete Rekonstruktionsfilter glättet die Stufen nicht nur optisch, sondern unterdrückt vor allem diese unerwünschten hochfrequenten Anteile. Falls erforderlich, kann eine digitale oder analoge Entzerrung den verbleibenden Frequenzgangabfall ausgleichen.',
        'Die praktische Qualität hängt zusätzlich von Wandlerlinearität, Taktjitter, Rauschen, Ausgangsfilter, Verstärker und Aktor ab. Unterschiede zwischen Geräten entstehen daher nicht allein aus der nominellen Abtastrate oder Bittiefe.',
      ] },
      { heading: 'Aktuelle Anwendungsbeispiele', table: {
        headers: ['Anwendung', 'Signalweg'],
        rows: [
          ['Ethernet über Twisted Pair', 'Frame → PHY-Codierung → differenzielles Leitungssignal → Kabel → Entzerrung und Symbolentscheidung → Frame'],
          ['Glasfaserlink', 'Bits → optischer Sender → moduliertes Licht → Faser → Fotodiode und Empfänger → Bits'],
          ['WLAN', 'Bits → Fehlerkorrektur und Modulation → HF-Signal → Funkkanal → Demodulation und Decodierung'],
          ['Smartphone-Kamera', 'Licht → CMOS-Sensor → räumliche Abtastung und Quantisierung → Bildsignalprozessor → Datei/Stream'],
          ['Temperaturüberwachung', 'Sensor → analoges Frontend oder digitaler Sensor → Messwert → Protokoll/Monitoring'],
          ['Oszilloskop', 'Tastkopf → Eingangsstufe → ADC → Speicher → Darstellung und Messalgorithmen'],
          ['Audioverbindung', 'Mikrofon → ADC → Audioverarbeitung/Codec → Netzwerk oder Speicher → DAC → Lautsprecher'],
        ],
      } },
    ],
    notes: [
      'Die Definition von Signalen wurde erweitert: Signale können deterministische und stochastische Anteile besitzen.',
      'Abtastung, Quantisierung und Codierung wurden fachlich getrennt und um reale ADC-Signalaufbereitung ergänzt.',
      'Die Aussage zur Störunempfindlichkeit digitaler Signale wurde um Entscheidungsgrenzen, Bitfehler, Fehlerkorrektur und Cliff-Effekt präzisiert.',
      'Nyquist-Shannon wurde um Bandbegrenzung, Phasenproblem bei exakt zwei Samples und Übergangsband realer Filter ergänzt.',
      'Veraltete Medienbeispiele wurden durch aktuelle IT-, Sensor-, Audio-, Video- und Netzwerkanwendungen erweitert.',
      'Der Schwerpunkt wurde auf physikalische Netzwerkübertragung, Leitungscodierung, Modulation, Symbolrate und Übertragungsmedien erweitert.',
      'Die vollständige Klassifizierung nach Zeit- und Wertdiskretheit sowie Zero-Order Hold und Sinc-Frequenzgang wurden aus dem bisherigen Vertiefungsdokument übernommen.',
    ],
    sources: [
      { label: 'Analog Devices: Analog-Digital-Wandlung, Abtastung und Quantisierung', url: 'https://wiki.analog.com/university/courses/electronics/text/chapter-20' },
      { label: 'NI: Bandbreite, Abtastrate, Nyquist-Theorem und Aliasing', url: 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/acquiring-an-analog-signal--bandwidth--nyquist-sampling-theorem-.html' },
      { label: 'NI: Anti-Aliasing-Filter in der Praxis', url: 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/anti-aliasing-filters-and-their-usage-explained.html' },
      { label: 'Analog Devices: Bandbegrenzte Abtastung und Aliasing', url: 'https://www.analog.com/en/resources/technical-articles/basics-of-bandlimited-sampling-and-aliasing.html' },
      { label: 'Analog Devices: Quantisierungsrauschen und reale ADC-Eigenschaften', url: 'https://www.analog.com/en/resources/technical-articles/understanding-ac-behaviors-of-high-speed-adcs.html' },
      { label: 'Library of Congress: Lineares PCM-Audio und CD-Parameter', url: 'https://www.loc.gov/preservation/digital/formats/fdd/fdd000011.shtml' },
      { label: 'Keysight: Unterschied zwischen Bits, Symbolen und Baudrate', url: 'https://helpfiles.keysight.com/csg/d9300a/Help/Infiniium-UG/Content/Topics/Concepts/theory_bits_vs_symbols.htm' },
      { label: 'Keysight: Digitale Daten werden als analoge Wellenformen übertragen', url: 'https://www.keysight.com/nl/en/assets/7018-03411/white-papers/5991-0168.pdf' },
      { label: 'Ethernet Alliance: PAM4-Signalisierung in schnellen Ethernet-Verbindungen', url: 'https://ethernetalliance.org/blog/2018/09/28/pam4-is-here/' },
    ],
  },
  '4-peripherie-schnittstellen-4-4-schnittstelle-grafikkarte-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Eine Grafikkarte ist ein spezialisiertes Rechensystem für Bildausgabe, parallele Berechnungen und Medienverarbeitung. Sie besteht nicht nur aus der GPU: Grafikspeicher, Spannungsversorgung, PCIe-Anbindung, Firmware, Display- und Medien-Engines, Kühlung und Anschlüsse arbeiten als Gesamtsystem zusammen.',
    sections: [
      { heading: 'Aufgaben einer modernen Grafikeinheit', paragraphs: [
        'Die GPU erzeugt aus Geometrie-, Textur- und Beleuchtungsdaten fertige Bildpunkte. Ihre vielen parallel arbeitenden Recheneinheiten eignen sich außerdem für Simulationen, Bild- und Videoverarbeitung, wissenschaftliche Berechnungen sowie Verfahren des maschinellen Lernens. Nicht jede Grafikeinheit besitzt dafür dieselben spezialisierten Funktionsblöcke.',
        'Fest verdrahtete Einheiten übernehmen Aufgaben, die sich besonders effizient ausführen lassen: Rasterisierung, Texturfilterung, Video-Decodierung und -Encodierung oder die Ausgabe fertiger Bilder an einen Monitor. Moderne Architekturen können zusätzlich Beschleuniger für Strahlverfolgung oder Matrixoperationen enthalten. Produktnamen und genaue Aufteilung unterscheiden sich zwischen Herstellern und Generationen.',
      ] },
      { heading: 'Datenwege und Funktionsblöcke', paragraphs: [
        'Programme und Treiber übergeben Befehle über PCI Express. Ein Scheduler verteilt die Arbeit auf Rechen- und Festfunktionseinheiten. Arbeitsdaten liegen überwiegend im lokalen Grafikspeicher; Cache-Speicher vermindern dabei teure Speicherzugriffe. Das fertige Bild wird im Framebuffer abgelegt und von der Display-Engine mit passendem Timing und Signalformat ausgegeben.',
        'Die Grafik zeigt ein herstellerunabhängiges Funktionsmodell. Ein konkreter Chip kann Blöcke zusammenfassen, mehrfach ausführen oder anders benennen.',
      ], image: { src: '/images/hardware/schnittstellen/grafikkarte/grafikkarten-architektur.svg', alt: 'Blockdiagramm einer modernen Grafikkarte mit PCIe, GPU, Grafikspeicher, Medien- und Display-Engine', caption: 'Vereinfachter Datenfluss vom Betriebssystem über PCIe und GPU bis zum lokalen Grafikspeicher und zur Bildausgabe.' } },
      { heading: 'Bauteile einer dedizierten Grafikkarte', table: {
        headers: ['Bauteil', 'Aufgabe und Erkennungsmerkmal'],
        rows: [
          ['Leiterplatte (PCB)', 'Trägt und verbindet sämtliche Bauteile; Länge und Höhe bestimmen einen Teil des Platzbedarfs.'],
          ['GPU-Package', 'Großes Chipgehäuse unter dem Hauptkühler; enthält Grafik-, Compute- und Festfunktionseinheiten.'],
          ['Grafikspeicher (VRAM)', 'Mehrere Speicherbausteine nahe der GPU, meist GDDR; speichern Texturen, Geometrie, Framebuffer und Rechendaten.'],
          ['Spannungsversorgung (VRM)', 'Regler, Leistungsstufen, Spulen und Kondensatoren wandeln die 12-Volt-Versorgung in niedrige, stabile Chipspannungen um.'],
          ['PCIe-Kontaktleiste', 'Elektrische Verbindung zum Mainboard; überträgt Daten und versorgt die Karte anteilig mit Energie.'],
          ['Zusätzliche Stromanschlüsse', 'Versorgen leistungsstärkere Karten über separate Leitungen des Netzteils; Bauform und zulässige Belastung müssen zusammenpassen.'],
          ['Firmware-Speicher', 'Enthält vBIOS beziehungsweise UEFI-GOP-Code für Initialisierung, Leistungsgrenzen und frühe Bildausgabe.'],
          ['Slotblende und Ausgänge', 'Befestigen die Karte am Gehäuse und führen beispielsweise DisplayPort- oder HDMI-Buchsen nach außen.'],
          ['Kühlsystem', 'Kühlkörper, Heatpipes oder Vapor-Chamber, Lüfter, Wärmeleitpaste und Wärmeleitpads führen Verlustwärme ab.'],
          ['Abdeckung und Backplate', 'Schützen und stabilisieren je nach Modell; eine Backplate ist nicht automatisch ein wirksamer Kühlkörper.'],
        ],
      } },
      { heading: 'Grafikpipeline und parallele Rechenarbeit', paragraphs: [
        'In einer klassischen 3D-Pipeline werden Eckpunkte transformiert, primitive Flächen zusammengesetzt, auf Bildpunkte abgebildet und anschließend schattiert. Texturfilter wie anisotrope Filterung erhöhen die Detailtreue schräg betrachteter Flächen. Antialiasing vermindert sichtbare Treppenkanten. Viele Stufen sind programmierbar und werden durch Shader ausgeführt.',
        'Moderne GPUs verwenden überwiegend vereinheitlichte Recheneinheiten: Dieselben Kerne können je nach Arbeitsauftrag Vertex-, Pixel-, Compute- oder andere Shader ausführen. Die ältere Vorstellung fest getrennter Vertex- und Pixel-Prozessoren beschreibt aktuelle GPUs daher nicht mehr ausreichend. Rasterizer, Textureinheiten, Render-Backends, Caches und Speichercontroller bleiben spezialisierte Funktionsblöcke.',
        'Die Zahl beworbener Shader-Kerne ist nur innerhalb vergleichbarer Architekturen aussagekräftig. Takt, Rechenformat, Auslastung, Speicherbandbreite, Cache, Treiber und Software bestimmen gemeinsam die reale Leistung.',
      ] },
      { heading: 'Grafikspeicher: Kapazität ist nicht alles', paragraphs: [
        'Dedizierte Grafikkarten verwenden lokalen Speicher, häufig GDDR6, GDDR6X oder GDDR7. Hochleistungsbeschleuniger können HBM einsetzen. VRAM ist normalerweise verlötet und nicht nachrüstbar. Kapazität, Datenrate, Busbreite, Speichercontroller, Kompression und Cache bestimmen zusammen, wie schnell die GPU auf Daten zugreifen kann.',
        'Reicht der lokale Speicher nicht aus, müssen Daten über PCIe aus dem deutlich weiter entfernten Arbeitsspeicher nachgeladen werden. Das kann Wartezeiten, Ruckler oder reduzierte Detailstufen verursachen. Viel VRAM allein macht eine langsame GPU jedoch nicht schnell.',
        'Integrierte Grafikeinheiten teilen sich meist den Arbeitsspeicher mit der CPU. Dieser „Shared Memory“ besitzt keine fest reservierte Größe für alle Situationen und wird vom System dynamisch verwaltet. Aktuelle integrierte GPUs sind für Büroarbeit, Medienwiedergabe und je nach Modell auch anspruchsvollere Grafik geeignet; Leistung und Speicherbandbreite hängen stark von Prozessor, RAM-Konfiguration und Leistungsgrenzen ab.',
      ], table: {
        headers: ['Eigenschaft', 'Bedeutung'],
        rows: [
          ['Kapazität', 'Wie viele Texturen, Modelle, Framebuffer und Rechendaten gleichzeitig lokal gehalten werden können.'],
          ['Datenrate und Busbreite', 'Bestimmen zusammen die theoretische Rohbandbreite des Speichers.'],
          ['Cache', 'Hält häufig benötigte Daten nahe an den Recheneinheiten und senkt externe Speicherzugriffe.'],
          ['Speichertyp', 'Beschreibt Technologie und Signalisierung; die Bezeichnung allein erlaubt keinen vollständigen Leistungsvergleich.'],
        ],
      } },
      { heading: 'Grafik- und Compute-Schnittstellen (APIs)', paragraphs: [
        'Eine Programmierschnittstelle beschreibt, wie Software Rendering- oder Rechenaufträge formuliert. Der Treiber setzt diese Befehle für die konkrete Hardware um. Eine API ist damit keine physische Buchse und auch kein einzelner Grafikchip.',
      ], table: {
        headers: ['Schnittstelle', 'Typischer Einsatz'],
        rows: [
          ['Direct3D / DirectX', 'Grafik und Multimedia vor allem unter Windows und Xbox; Direct3D ist die 3D-Grafik-API innerhalb der DirectX-Familie.'],
          ['Vulkan', 'Hersteller- und plattformübergreifende Low-Level-Grafik- und Compute-API mit expliziter Ressourcenverwaltung.'],
          ['OpenGL', 'Plattformübergreifende Grafik-API, weiterhin in Bestands- und Fachanwendungen verbreitet.'],
          ['Metal', 'Apples Grafik- und Compute-API für die eigenen Plattformen.'],
          ['WebGPU', 'Moderne Grafik- und Compute-Schnittstelle für Webanwendungen; wird über Browser-APIs angesprochen.'],
          ['CUDA, OpenCL und SYCL', 'Schnittstellen beziehungsweise Programmiermodelle für allgemeine parallele Berechnungen; keine Monitoranschlüsse.'],
        ],
      } },
      { heading: 'Anbindung an das Mainboard: PCI Express', paragraphs: [
        'Aktuelle dedizierte Grafikkarten werden über PCI Express angebunden. Eine mechanisch lange x16-Karte kann elektrisch mit weniger Lanes arbeiten; tatsächlich verwendete Generation und Lane-Zahl werden beim Start zwischen den Geräten ausgehandelt. Beide Seiten fallen dabei auf die höchste gemeinsam unterstützte Konfiguration zurück.',
        'GT/s bezeichnet Übertragungen pro Sekunde und darf nicht direkt mit Gbit/s gleichgesetzt werden. Leitungscodierung, FLIT-Modus, Fehlerkorrektur und Protokoll-Overhead beeinflussen die nutzbare Datenrate. Die Werte der Tabelle sind deshalb gerundete theoretische Größen pro Richtung vor zusätzlichem Transaktions-Overhead.',
      ], table: {
        headers: ['Generation', 'Transferrate je Lane', 'ca. GB/s je Lane', 'ca. GB/s bei x16'],
        rows: [
          ['PCIe 1.0', '2,5 GT/s', '0,25', '4'],
          ['PCIe 2.0', '5,0 GT/s', '0,50', '8'],
          ['PCIe 3.0', '8,0 GT/s', '0,98', '15,8'],
          ['PCIe 4.0', '16 GT/s', '1,97', '31,5'],
          ['PCIe 5.0', '32 GT/s', '3,94', '63'],
          ['PCIe 6.0', '64 GT/s, PAM4', 'etwa 7,6', 'etwa 121'],
          ['PCIe 7.0', '128 GT/s, PAM4', 'etwa 15,1', 'etwa 242'],
        ],
      }, bullets: [
        'PCIe 6.0 und 7.0 verwenden PAM4 sowie FLIT-basierte Übertragung mit Vorwärtsfehlerkorrektur.',
        'PCIe ist abwärtskompatibel, die Verbindung arbeitet aber nur mit der gemeinsam unterstützten Generation und Lane-Zahl.',
        'Eine doppelte theoretische Linkbandbreite bedeutet nicht automatisch doppelte Bildrate: Viele Grafikdaten verbleiben während der Berechnung im VRAM.',
        'PCI und AGP sind ältere, heute als Legacy bezeichnete Grafikkartenbusse und mit PCIe nicht steckkompatibel.',
      ] },
      { heading: 'Bildausgänge und der Weg zum Monitor', paragraphs: [
        'Die Display-Engine liest fertige Frames, versieht sie mit Timing-, Farb- und Metadaten und sendet sie über einen Ausgang. Heute dominieren DisplayPort und HDMI; USB-C kann DisplayPort-Signale im Alternate Mode transportieren. DVI ist bei älteren Systemen verbreitet, VGA überträgt ausschließlich analog.',
        'Der früher übliche RAMDAC wandelte digitale Pixeldaten für VGA in analoge RGB-Signale um. Aktuelle GPUs und Grafikkarten besitzen häufig keinen analogen Ausgang mehr. Für einen VGA-Monitor ist dann ein aktiver Wandler erforderlich; ein rein mechanischer Adapter genügt nicht.',
      ], gallery: [
        { src: '/images/hardware/bildschirme/anschluesse/displayport.webp', alt: 'Realer DisplayPort-Stecker', caption: 'DisplayPort ist ein verbreiteter digitaler Monitoranschluss am PC.' },
        { src: '/images/hardware/bildschirme/anschluesse/hdmi.webp', alt: 'Realer HDMI-Stecker', caption: 'HDMI überträgt digitales Bild und Audio und ist auch an Fernsehern weit verbreitet.' },
        { src: '/images/hardware/bildschirme/anschluesse/usb-c.webp', alt: 'Realer USB-C-Stecker', caption: 'USB-C beschreibt die Steckerform; eine Bildausgabe setzt einen unterstützten Alternate Mode oder USB4 voraus.' },
        { src: '/images/hardware/bildschirme/anschluesse/dvi.webp', alt: 'Realer DVI-Stecker', caption: 'DVI ist ein älterer digitaler beziehungsweise je nach Variante kombinierter Anschluss.' },
        { src: '/images/hardware/bildschirme/anschluesse/vga.webp', alt: 'Realer VGA-Stecker', caption: 'VGA überträgt analoge Bildsignale und gehört zur Legacy-Technik.' },
      ] },
      { heading: 'Auflösung, Seitenverhältnis und Bildwiederholrate', paragraphs: [
        'Die Auflösung nennt die Zahl adressierbarer Bildpunkte, das Seitenverhältnis beschreibt das Verhältnis von Breite zu Höhe. Die Bildwiederholrate in Hertz gibt an, wie oft pro Sekunde ein neues Bildsignal übertragen wird. Höhere Farbtiefe, Auflösung und Wiederholrate erhöhen gemeinsam die benötigte Linkbandbreite.',
        'Ob eine Kombination funktioniert, hängt nicht nur von der GPU ab, sondern auch von Ausgangsversion, Monitor, Kabel, Farbcodierung und gegebenenfalls Display Stream Compression (DSC). Marketingbegriffe wie „4K“ ersetzen deshalb nicht die Prüfung der konkreten technischen Daten.',
      ], table: {
        headers: ['Bezeichnung', 'Pixel', 'Seitenverhältnis', 'Einordnung'],
        rows: [
          ['VGA', '640 × 480', '4:3', 'Legacy-Auflösung; nicht mit dem VGA-Anschluss gleichsetzen.'],
          ['Full HD', '1920 × 1080', '16:9', 'Weit verbreitete Desktop- und Videoauflösung.'],
          ['QHD / WQHD', '2560 × 1440', '16:9', 'Mehr Arbeitsfläche und Details als Full HD.'],
          ['UWQHD', '3440 × 1440', 'ca. 21:9', 'Ultrabreites Format; mathematisch 43:18.'],
          ['UHD / 4K UHD', '3840 × 2160', '16:9', 'Viermal so viele Pixel wie Full HD.'],
          ['Dual QHD', '5120 × 1440', '32:9', 'Sehr breites Format, entspricht zwei QHD-Flächen nebeneinander.'],
          ['5K', '5120 × 2880', '16:9', 'Hohe Pixeldichte für große oder hochauflösende Displays.'],
          ['8K UHD', '7680 × 4320', '16:9', 'Sehr hohe Anforderungen an Ausgabeweg und Rechenleistung.'],
        ],
      } },
      { heading: 'Kühlung, Leistungsaufnahme und Bauform', paragraphs: [
        'Elektrische Leistung wird überwiegend in Wärme umgewandelt. Überschreitet ein Bauteil seine Temperatur- oder Leistungsgrenze, reduziert die Steuerung Takt und Spannung; dieser Schutzmechanismus heißt Thermal beziehungsweise Power Throttling. Dauerhaft gute Leistung benötigt daher einen passenden Kühler und einen ungehinderten Luftstrom im Gehäuse.',
      ], table: {
        headers: ['Kühlkonzept', 'Eigenschaften'],
        rows: [
          ['Passiv', 'Geräuschlos, aber auf geringe Verlustleistung und gute Gehäusebelüftung begrenzt.'],
          ['Open-Air-Luftkühlung', 'Ein oder mehrere Axiallüfter verteilen einen Teil der erwärmten Luft im Gehäuse; häufig bei Desktopkarten.'],
          ['Radiallüfter / Blower', 'Drückt Luft entlang der Karte nach außen; kann in dichten Systemen helfen, ist unter Last oft lauter.'],
          ['Flüssigkeitskühlung', 'Transportiert Wärme zu einem Radiator; benötigt weiterhin Kühlung für Speicher und Spannungswandler und erhöht die Komplexität.'],
        ],
      }, bullets: [
        'Vor dem Kauf Länge, Kartenhöhe, Dicke in Slots und Freiraum für Kabel prüfen.',
        'Netzteilleistung, Anzahl und Art der PCIe-Stromstecker sowie Herstellerempfehlungen beachten; Stecker vollständig einsetzen.',
        'Schwere Karten gegebenenfalls abstützen und beim Transport eines PCs sichern.',
        'Lüfter, Kühlrippen und Filter regelmäßig staubfrei halten; niemals einen laufenden oder noch geladenen PC öffnen.',
      ] },
      { heading: 'Desktop-Grafikkarte, KI-Beschleuniger oder HPC-Beschleuniger?', paragraphs: [
        'Die Begriffe beschreiben vor allem den vorgesehenen Einsatz und nicht drei vollständig verschiedene Chiparten. Moderne GPUs führen Grafik- und allgemeine Parallelberechnungen aus. Ein und dieselbe Rechenarchitektur kann deshalb Varianten für Spiele, professionelle Visualisierung, KI und wissenschaftliches Rechnen hervorbringen. KI und HPC überschneiden sich zusätzlich: Große Sprachmodelle benötigen ähnliche Speicher- und Kommunikationssysteme wie verteilte wissenschaftliche Simulationen.',
        'Im Alltag wird fast jede PCIe-Karte mit GPU als „Grafikkarte“ bezeichnet. Bei Rechenprodukten ohne nutzbare Bildausgänge ist „GPU-Beschleuniger“ genauer. Solche Beschleuniger können als PCIe-Steckkarte, als Servermodul oder fest in einem Mehr-GPU-System ausgeführt sein. OAM-, SXM- und andere Rechenmodule sind daher keine normalen Desktop-Grafikkarten, obwohl sie GPUs enthalten.',
      ], table: {
        headers: ['Kategorie', 'Optimierung und typische Merkmale', 'Typische Aufgaben'],
        rows: [
          ['Desktop- und Gaming-Grafikkarte', 'Starke Raster-, Shader- und häufig Raytracing-Leistung; GDDR-Speicher; mehrere Bildausgänge; aktive Luftkühlung; Treiber für Spiele und Desktop-Anwendungen.', 'Spiele, Desktop, Medienwiedergabe, Streaming, leichte Inhaltsproduktion und kleinere lokale Compute- oder KI-Aufgaben.'],
          ['Professionelle Workstation-Grafikkarte', 'Ähnlicher Grundaufbau wie eine Desktopkarte, aber häufig mehr VRAM, validierte beziehungsweise zertifizierte Treiber, längere Produktpflege und auf Dauerbetrieb ausgelegte Modelle.', 'CAD, 3D-Konstruktion, Visualisierung, Video, virtuelle Arbeitsplätze und fachlich zertifizierte Anwendungen.'],
          ['KI-Beschleuniger', 'Hoher Durchsatz für Matrixoperationen und reduzierte Zahlenformate wie BF16, FP16, FP8 oder INT8; sehr großer HBM-Speicher, schnelle GPU-Verbindungen und optimierte Framework-Bibliotheken; häufig ohne Display-Ausgänge.', 'Training, Fine-Tuning und Inferenz neuronaler Netze sowie große Sprach-, Bild- und Empfehlungssysteme.'],
          ['HPC-Beschleuniger', 'Hohe FP64- und Vektorleistung, große Speicherbandbreite, ECC und RAS-Funktionen, schnelle Clusterkommunikation sowie auf lange Rechenläufe ausgelegte Kühlung und Überwachung.', 'Klima-, Strömungs- und Molekülsimulation, Physik, Wettervorhersage, numerische Forschung und technische Berechnungen.'],
          ['Kombinierter KI-/HPC-Beschleuniger', 'Unterstützt sowohl niedrige und gemischte Genauigkeiten für KI als auch FP64 und wissenschaftliche Bibliotheken; HBM und schnelle GPU-zu-GPU-Verbindungen dienen beiden Bereichen.', 'Rechenzentren und Supercomputer, die KI-Modelle, Datenanalyse und klassische Simulationen auf derselben Plattform betreiben.'],
        ],
      } },
      { heading: 'Die entscheidenden technischen Unterschiede', table: {
        headers: ['Merkmal', 'Desktop / Workstation', 'KI', 'HPC'],
        rows: [
          ['Priorisierte Rechenformate', 'Vor allem FP32 für Grafik; je nach GPU auch FP16, BF16 und Integerformate.', 'Sehr hoher Durchsatz bei Matrixoperationen und niedrigeren beziehungsweise gemischten Genauigkeiten.', 'FP64 ist für viele numerische Verfahren zentral; je nach Anwendung zusätzlich FP32, gemischte Genauigkeit oder Spezialformate.'],
          ['Speicher', 'Meist GDDR; Kapazität und Kosten auf Einzelarbeitsplätze abgestimmt.', 'Häufig großer HBM-Speicher für Modellparameter, Aktivierungen und hohe Bandbreite.', 'Häufig HBM mit ECC für große, bandbreitenintensive Datensätze und lange Rechenläufe.'],
          ['Ausgabe', 'Physische Monitoranschlüsse und vollständige Display-Engine sind wichtige Produktmerkmale.', 'Bildausgänge sind oft nicht vorhanden oder für den Betrieb bedeutungslos.', 'Bildausgänge sind meistens nicht erforderlich; Visualisierung erfolgt häufig über getrennte Systeme.'],
          ['Skalierung', 'Üblicherweise eine Karte, gelegentlich mehrere unabhängige GPUs.', 'Schnelle GPU-zu-GPU- und Knotenverbindungen für verteiltes Training und große Modelle.', 'Schnelle Interconnects, kollektive Kommunikation und Cluster-Netzwerke für viele Beschleuniger.'],
          ['Zuverlässigkeit', 'Desktop-Fehlerbehandlung und herstellerspezifische Garantien.', 'ECC, Telemetrie, Partitionierung und RAS-Funktionen für Rechenzentrumsbetrieb.', 'ECC, RAS, Fehlererkennung und planbares Verhalten bei sehr langen Jobs sind besonders wichtig.'],
          ['Software', 'Grafiktreiber, Direct3D/Vulkan/OpenGL/Metal sowie Kreativ- und CAD-Anwendungen.', 'Frameworks und Bibliotheken für Training und Inferenz; das Software-Ökosystem ist ein zentrales Auswahlkriterium.', 'Compiler, numerische Bibliotheken, MPI-/Kommunikationsbibliotheken, Profiler und wissenschaftliche Anwendungen.'],
        ],
      }, paragraphs: [
        'Rechenleistung darf nur für das benötigte Zahlenformat verglichen werden. Ein hoher INT8- oder FP8-Wert macht einen Beschleuniger nicht automatisch schnell bei FP64; umgekehrt ist eine starke FP64-GPU nicht zwangsläufig die wirtschaftlichste Inferenzlösung. Auch Angaben mit und ohne Sparsity, unterschiedliche Genauigkeitsbedingungen und Herstellerdefinitionen dürfen nicht ungeprüft nebeneinandergestellt werden.',
        'Für KI und HPC entscheidet das Gesamtsystem: nutzbarer Speicher, Speicherbandbreite, Interconnect, CPU-Anbindung, Netzwerk, Energiebedarf, Kühlung, Bibliotheken und Skalierbarkeit können wichtiger sein als der Spitzenwert einer einzelnen GPU. Eine Desktopkarte kann für Entwicklung und kleine Modelle sinnvoll sein, ersetzt aber nicht automatisch einen Rechenzentrumsbeschleuniger mit ECC, RAS und schneller Mehr-GPU-Kommunikation.',
      ] },
      { heading: 'Grafiklösung nach Arbeitslast auswählen', table: {
        headers: ['Einsatz', 'Wichtige Kriterien'],
        rows: [
          ['Büro, Web und Unterricht', 'Anzahl und Art der Ausgänge, unterstützte Auflösungen, leiser Betrieb, Hardware-Decodierung aktueller Videoformate.'],
          ['Gaming und Echtzeit-3D', 'Leistung in den tatsächlich genutzten Spielen, Zielauflösung und Bildrate, VRAM, Treiber, Leistungsaufnahme und Kühlung.'],
          ['Bild, Video und 3D-Produktion', 'VRAM-Kapazität, Medien-Engines und Codecs, Farbausgabe, Anwendungszertifizierung, Stabilität und Renderleistung.'],
          ['Compute, KI und Wissenschaft', 'Unterstützte Softwareplattform, Rechenformate, Speicherbandbreite und -kapazität, Skalierbarkeit und Dauerlastkühlung.'],
          ['Viele oder hochauflösende Monitore', 'Zahl der Display-Engines und physischen Ausgänge, maximale Kombinationen, MST/DSC sowie Monitor- und Kabelstandard.'],
        ],
      }, paragraphs: [
        'Starre Kategorien nach Preis oder Modellklasse altern schnell. Aussagekräftiger sind aktuelle, reproduzierbare Benchmarks der eigenen Anwendungen. Ergebnisse verschiedener Treiberversionen, Qualitätsstufen und Leistungsgrenzen dürfen nur mit identischen Testbedingungen verglichen werden.',
      ] },
      { heading: 'Typische Fehler systematisch eingrenzen', bullets: [
        'Kein Bild: Monitor am vorgesehenen Ausgang anschließen, Eingangsquelle prüfen, Stromstecker der Karte kontrollieren und Karte spannungsfrei neu einsetzen.',
        'Niedrige Leistung: Treiber, Energieprofil, Temperaturen, PCIe-Lane-Anbindung, CPU-Limit, VRAM-Auslastung und Hintergrundlast prüfen.',
        'Bildfehler oder Abstürze: Temperaturen und Stromversorgung kontrollieren, Übertaktung zurücksetzen und mit einer bekannten stabilen Treiberversion testen.',
        'Gewünschte Auflösung oder Bildrate fehlt: Ausgangsstandard, Kabel, Monitorport, Farbtiefe, DSC-Unterstützung und Betriebssystemeinstellung gemeinsam prüfen.',
        'Vor Arbeiten im PC ausschalten, Netzleitung trennen, Restenergie entladen und ESD-Schutz beachten. Komponenten nie unter Spannung ein- oder ausstecken.',
      ] },
    ],
    notes: [
      'Die alte Blockdarstellung wurde durch ein aktuelles, herstellerunabhängiges Modell mit Scheduler, vereinheitlichten Recheneinheiten, Medien- und Display-Engine ersetzt.',
      'GDDR5/GDDR6 wurde um aktuelle Speichertechniken und die Zusammenhänge zwischen Kapazität, Busbreite, Datenrate, Cache und realer Bandbreite erweitert.',
      'Die pauschale Aussage, integrierte Grafik sei leistungsschwach, wurde durch eine differenzierte aktuelle Einordnung ersetzt.',
      'RAMDAC und VGA sind nun eindeutig als Legacy-Technik eingeordnet; aktuelle digitale Ausgänge und aktive Wandlung werden erklärt.',
      'Die PCIe-Übersicht wurde bis PCIe 7.0 erweitert und unterscheidet GT/s, theoretische Bandbreite, Lane-Zahl und praktische Nutzdatenrate.',
      'Desktop- und Workstation-Grafikkarten, KI-Beschleuniger und HPC-Beschleuniger werden nach Rechenformaten, Speicher, Skalierung, Zuverlässigkeit, Software und Bildausgabe unterschieden; ihre heutigen Überschneidungen sind ausdrücklich erklärt.',
      'Die leere und schnell veraltende Preis-/Leistungsklassentabelle wurde durch belastbare Auswahlkriterien nach Arbeitslast ersetzt.',
      'Auflösungen, moderne APIs, Medienverarbeitung, Bauform, Stromversorgung, Kühlung und Fehlersuche wurden vollständig ergänzt.',
    ],
    sources: [
      { label: 'PCI-SIG: PCI Express 7.0 mit 128 GT/s', url: 'https://pcisig.com/specifications/pcie-70-specification-version-03-now-available-members' },
      { label: 'PCI-SIG: PCI Express 6.0, PAM4, FLIT und FEC', url: 'https://pcisig.com/sites/default/files/files/HOTI_PCIe6.0.pdf' },
      { label: 'Khronos Group: aktuelle Vulkan-Spezifikation', url: 'https://github.khronos.org/Vulkan-Site/spec/latest/index.html' },
      { label: 'Khronos Group: Einführung in Vulkan', url: 'https://github.khronos.org/Vulkan-Site/guide/latest/what_is_vulkan.html' },
      { label: 'Apple Developer: Metal', url: 'https://developer.apple.com/metal/' },
      { label: 'W3C: WebGPU-Spezifikation', url: 'https://www.w3.org/TR/webgpu/' },
      { label: 'NVIDIA: Tensor Cores für KI und HPC', url: 'https://www.nvidia.com/en-eu/data-center/tensorcore/' },
      { label: 'NVIDIA: NVLink und Mehr-GPU-Skalierung', url: 'https://www.nvidia.com/en-us/data-center/nvlink/' },
      { label: 'AMD: Instinct-Beschleuniger für KI und HPC', url: 'https://www.amd.com/en/products/accelerators/instinct.html' },
      { label: 'Intel: Data Center GPU Max Series für HPC und KI', url: 'https://www.intel.com/content/www/us/en/products/docs/processors/max-series/overview.html' },
      { label: 'Wikimedia Commons: offengelegte Grafikkarte und Bauteile', url: 'https://commons.wikimedia.org/wiki/File:A_Complex_Graphics_Card.jpg' },
    ],
  },
  '4-peripherie-schnittstellen-4-5-schnittstelle-soundkarte-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Ein Audiosystem verbindet analoge Schallwandler mit digitaler Verarbeitung. Mikrofonvorverstärker, Analog-Digital- und Digital-Analog-Wandler, Taktung, Treiber, Puffer, DSP und Anschlüsse bilden dabei eine Signalkette. Eine separate Soundkarte ist nur eine mögliche Bauform: Dieselben Funktionen finden sich heute auch auf Mainboards, in USB-Audiointerfaces, Monitoren, Headsets und Grafikkarten.',
    sections: [
      { heading: 'Vom Schall zur Datei und zurück', paragraphs: [
        'Ein Mikrofon wandelt Schalldruck in eine analoge elektrische Spannung. Vorverstärker und analoges Filter bereiten dieses schwache Signal auf, bevor ein Analog-Digital-Wandler (ADC) es abtastet und quantisiert. Das Betriebssystem übernimmt die digitalen Samples über den Audiotreiber und stellt sie Anwendungen zur Aufnahme oder Verarbeitung bereit.',
        'Bei der Wiedergabe läuft der Weg umgekehrt: Eine Anwendung decodiert beispielsweise eine Audio- oder Videodatei zu PCM-Samples. Nach Mischung, Lautstärkeregelung und gegebenenfalls Abtastratenwandlung gelangen die Samples zum Digital-Analog-Wandler (DAC). Eine Ausgangsstufe beziehungsweise ein Kopfhörerverstärker treibt anschließend Kopfhörer, Aktivlautsprecher oder einen Line-Eingang. Passive Lautsprecher benötigen zusätzlich einen Leistungsverstärker.',
      ], image: { src: '/images/hardware/schnittstellen/soundkarte/audio-signalkette.svg', alt: 'Blockdiagramm einer Soundkarte mit analogem Eingang, ADC, DSP, Puffer, DAC und digitalen Schnittstellen', caption: 'Aufnahme und Wiedergabe nutzen dieselben digitalen Verarbeitungsblöcke, aber entgegengesetzte Signalrichtungen.' } },
      { heading: 'Funktionsblöcke einer Soundkarte oder eines Audiointerfaces', table: {
        headers: ['Baustein', 'Aufgabe'],
        rows: [
          ['Analoge Eingangsstufe', 'Passt Pegel und Impedanz an, verstärkt Mikrofonsignale und begrenzt vor dem ADC unerwünschte Frequenzanteile.'],
          ['ADC', 'Erfasst die analoge Spannung in festen Zeitabständen und bildet sie als quantisierte digitale Samples ab.'],
          ['DAC', 'Erzeugt aus digitalen Samples eine analoge Ausgangsspannung; ein Rekonstruktionsfilter unterdrückt hochfrequente Spektralbilder.'],
          ['Audio-Codec', 'In PC-Hardware häufig ein integrierter Schaltkreis mit ADC, DAC, Mischern und analogen Ein-/Ausgängen. Der Begriff darf nicht mit einem reinen Dateicodec verwechselt werden.'],
          ['DSP', 'Verarbeitet digitale Audiodaten, etwa für Mischung, Filter, Equalizer, Raumklang, Echo-Unterdrückung oder Abtastratenwandlung.'],
          ['Puffer / RAM', 'Überbrückt Zeitunterschiede zwischen Anwendung, Treiber und Hardware; verhindert bei ausreichender Größe Unterbrechungen.'],
          ['Taktgenerator', 'Bestimmt den zeitlichen Abstand der Samples. Taktabweichungen und Jitter beeinflussen die Wandlung, werden in guten Geräten jedoch stark unterdrückt.'],
          ['Bus-Interface', 'Verbindet das Audiogerät über Intel HD Audio, PCIe, USB, Thunderbolt oder eine andere Schnittstelle mit dem System.'],
          ['Digitalschnittstelle', 'Überträgt Samples ohne analoge Wandlung, beispielsweise über S/PDIF, HDMI, DisplayPort oder USB.'],
          ['Firmware und Treiber', 'Initialisieren das Gerät, stellen Formate und Bedienelemente bereit und transportieren Audiopuffer zwischen Anwendung und Hardware.'],
        ],
      } },
      { heading: 'Abtastrate, Bittiefe und PCM', paragraphs: [
        'Die Abtastrate gibt die Zahl der Samples pro Sekunde an, beispielsweise 44,1 kHz oder 48 kHz. Nach dem Abtasttheorem muss sie für ein ideal bandbegrenztes Signal größer als das Doppelte der höchsten enthaltenen Frequenz sein. Reale Geräte benötigen zusätzlich ein Übergangsband für das Anti-Aliasing-Filter. Die Grundlagen zu Abtastung und Aliasing werden in Abschnitt 4.3 ausführlich erklärt.',
        'Die Bittiefe bestimmt die Zahl möglicher Amplitudenstufen. Bei idealem linearem PCM erhöht jedes zusätzliche Bit den theoretisch nutzbaren Dynamikbereich um ungefähr 6 dB. 16 Bit ergeben damit theoretisch etwa 96 dB, 24 Bit etwa 144 dB; reale Wandler erreichen wegen Eigenrauschen, analoger Elektronik und Versorgungseinflüssen weniger.',
        'Eine höhere Abtastrate verbessert nicht automatisch jede Aufnahme. Sie erweitert zunächst den darstellbaren Frequenzbereich und erleichtert unter Umständen Filterung und Bearbeitung, erhöht aber Datenrate, Speicherbedarf und Rechenlast. Entscheidend sind geeignete Pegel, gute Wandler, rauscharme Analogstufen und ein zum Einsatz passendes Format.',
      ], table: {
        headers: ['Begriff', 'Präzise Bedeutung'],
        rows: [
          ['Sampling', 'Zeitdiskrete Erfassung eines kontinuierlichen Signals. Im Alltag wird damit oft der gesamte Digitalisierungsprozess bezeichnet.'],
          ['Abtastrate', 'Samples pro Sekunde und Kanal, angegeben in Hz beziehungsweise kHz.'],
          ['Quantisierung', 'Zuordnung jedes Samples zu einer endlichen Amplitudenstufe.'],
          ['Bittiefe', 'Anzahl der Bits pro PCM-Sample und damit Zahl der möglichen Quantisierungswerte.'],
          ['PCM', 'Unkomprimierte Darstellung der zeitlich geordneten Samplewerte; kann in Dateien oder als Datenstrom vorkommen.'],
          ['Datenrate', 'Bei linearem PCM näherungsweise Abtastrate × Bittiefe × Kanalzahl. 48 kHz × 24 Bit × 2 Kanäle ergeben 2,304 Mbit/s.'],
        ],
      } },
      { heading: 'Pegel, Impedanz und symmetrische Übertragung', paragraphs: [
        'Mikrofon-, Instrumenten-, Line- und Lautsprecherpegel sind nicht austauschbar. Ein Mikrofoneingang erwartet ein sehr kleines Signal und besitzt einen Vorverstärker. Ein Line-Eingang verarbeitet deutlich höhere, bereits vorverstärkte Pegel. Ein hochohmiger Instrumenteneingang (Hi-Z) ist für passive Gitarren- oder Bass-Tonabnehmer ausgelegt. Ein Lautsprecherausgang liefert Leistung und darf nicht an einen empfindlichen Mikrofoneingang angeschlossen werden.',
        'Unsymmetrische Verbindungen wie typische 3,5-mm-Stereoklinke oder Cinch führen Signal und gemeinsame Masse. Symmetrische Leitungen übertragen das Signal auf zwei gegenphasigen Adern; der Empfänger unterdrückt gemeinsam eingekoppelte Störungen. XLR und 6,35-mm-TRS werden deshalb im professionellen Umfeld häufig symmetrisch genutzt. Die Steckerform allein garantiert die Beschaltung jedoch nicht.',
        'Mikrofone können außerdem Versorgung benötigen: Kondensatormikrofone arbeiten häufig mit 48-V-Phantomspeisung über XLR. Headset-Mikrofone an 3,5-mm-Buchsen verwenden dagegen meist eine kleine Plug-in-Speisespannung. Falsche Buchsen oder Adapter können zu sehr leisem, verzerrtem oder vollständig fehlendem Signal führen.',
      ] },
      { heading: 'Analoge Anschlüsse und ihre Farbcodierung', paragraphs: [
        'PC-Audio verwendet häufig 3,5-mm-Klinkenbuchsen. Die Farben sind eine verbreitete Orientierungshilfe, aber keine verlässliche elektrische Prüfung: Notebooks besitzen oft kombinierte Headset-Buchsen, Buchsen können per Software umbelegt werden und professionelle Geräte nutzen andere Steckverbinder. Beschriftung, Symbol und Gerätehandbuch haben Vorrang.',
        'TRS bezeichnet Tip, Ring und Sleeve und wird beispielsweise für Stereo oder eine symmetrische Mono-Verbindung verwendet. TRRS ergänzt einen zweiten Ring und kann Kopfhörer und Mikrofon in einem Headset-Stecker kombinieren. Bei TRRS existieren unterschiedliche Kontaktbelegungen; CTIA ist heute verbreitet, ältere OMTP-Geräte können einen Adapter benötigen.',
      ], image: { src: '/images/hardware/schnittstellen/soundkarte/fotos/audioanschluesse.webp', alt: 'Reale farbcodierte 3,5-mm-Audioanschlüsse und optischer TOSLINK-Ausgang an einem Mainboard', caption: 'Mainboard-Anschlussfeld mit farbcodierten analogen Klinkenbuchsen und einem quadratischen optischen Digitalausgang.' }, table: {
        headers: ['Farbe', 'Häufige Funktion bei PC-Surround-Audio'],
        rows: [
          ['Rosa', 'Mikrofoneingang, meist mono beziehungsweise Headset-Mikrofon.'],
          ['Hellblau', 'Line-In für externe analoge Stereoquellen.'],
          ['Hellgrün', 'Frontlautsprecher oder Stereo-Line-Out; häufig zugleich Kopfhörerausgang.'],
          ['Schwarz', 'Rücklautsprecher bei Mehrkanalwiedergabe.'],
          ['Orange', 'Center- und Subwoofer-Kanal.'],
          ['Grau', 'Seitenlautsprecher bei 7.1-Konfigurationen.'],
        ],
      } },
      { heading: 'Digitale und drahtlose Audioschnittstellen', table: {
        headers: ['Schnittstelle', 'Übertragung und Einordnung'],
        rows: [
          ['S/PDIF koaxial', 'Digitales Consumer-Audio über eine elektrische 75-Ohm-Verbindung, üblicherweise mit Cinch-Buchse. Unterstützt Stereo-PCM und je nach Geräten komprimierte Mehrkanal-Bitstreams.'],
          ['TOSLINK', 'Optische Übertragung von S/PDIF über Kunststofffaser. Sie vermeidet eine galvanische Masseverbindung, besitzt aber dieselben grundlegenden Formatgrenzen wie der S/PDIF-Datenstrom.'],
          ['HDMI und DisplayPort', 'Übertragen digitales Bild und Mehrkanal-Audio gemeinsam. Der Audio-Endpunkt sitzt häufig in der GPU; ARC beziehungsweise eARC transportieren Ton in definierter Gegenrichtung zwischen Fernseher und Audiosystem.'],
          ['USB Audio', 'Transportiert digitale Audiodaten zwischen Host und Audiointerface. Geräteklassen erlauben standardisierte Treiber; zusätzliche Hersteller-Treiber können erweiterte Mixer- oder Niedriglatenzfunktionen bieten.'],
          ['Thunderbolt', 'Bindet professionelle Audiointerfaces mit PCIe-ähnlicher Gerätekommunikation und hoher Gesamtbandbreite an; Thunderbolt allein garantiert keine bestimmte Audiolatenz.'],
          ['Bluetooth Classic Audio', 'Verwendet Profile und Codecs wie A2DP für Wiedergabe; Mikrofonbetrieb nutzt andere Profile und kann Qualität sowie Bandbreite reduzieren.'],
          ['Bluetooth LE Audio', 'Nutzt den LC3-Codec und Isochronous Channels; ermöglicht neue Funktionen wie Auracast, sofern beide Geräte sie unterstützen.'],
          ['MIDI', 'Überträgt überwiegend musikalische Steuerinformationen wie Note, Anschlagstärke und Controllerwerte, nicht den aufgenommenen Klang selbst. DIN-MIDI und USB-MIDI sind weiterhin aktuell.'],
          ['Gameport / DA-15', 'Historische Joystick- und MIDI-Schnittstelle älterer Soundkarten; heute Legacy und durch USB beziehungsweise separate MIDI-Interfaces ersetzt.'],
        ],
      }, paragraphs: [
        'DVI standardisiert keinen Audiotransport. Einige Grafikkarten konnten über herstellerspezifische DVI-zu-HDMI-Lösungen dennoch HDMI-kompatibles Audio bereitstellen; daraus darf nicht geschlossen werden, dass eine beliebige DVI-Verbindung Ton überträgt.',
        'Digital bedeutet nicht automatisch verlustfrei: Bluetooth verwendet häufig verlustbehaftete Codecs, S/PDIF kann einen komprimierten Bitstream führen und Betriebssysteme können Streams mischen oder auf eine andere Abtastrate umrechnen. Entscheidend ist der gesamte Signalweg.',
      ], image: { src: '/images/hardware/schnittstellen/soundkarte/fotos/spdif.webp', alt: 'Reale koaxiale und optische S/PDIF-Ausgänge an einem Abspielgerät', caption: 'Zwei physische Ausführungen desselben digitalen Audiostroms: orange Cinchbuchse für koaxiales S/PDIF und quadratische TOSLINK-Buchse für die optische Übertragung.' } },
      { heading: 'DSP, Audiocodecs und Dateiformate', paragraphs: [
        'Ein DSP ist für wiederholte mathematische Operationen auf Datenströmen optimiert. Er kann mischen, filtern, entzerren, räumliche Effekte berechnen, Echo unterdrücken oder Abtastraten umwandeln. Diese Arbeit kann auch auf der CPU oder GPU erfolgen. Moderne Hauptprozessoren sind schnell genug, sodass eine separate Soundkarte die CPU nicht grundsätzlich spürbar entlasten muss.',
        'MP3, AAC, Opus oder FLAC werden normalerweise von Softwarebibliotheken auf CPU, DSP oder anderen Medienblöcken codiert und decodiert. Eine Soundkarte komprimiert deshalb nicht automatisch jede Aufnahme und „WAV“ bezeichnet einen Container, keinen einzelnen Kompressionsalgorithmus. WAV kann beispielsweise unkomprimiertes PCM, aber auch andere codierte Daten enthalten.',
        'Das Wort Codec besitzt zwei gebräuchliche Ebenen: Ein Audio-Codec-Chip kombiniert in PC-Hardware häufig ADC, DAC, Mixer und analoge Anschlüsse. Ein Softwarecodec beschreibt dagegen Regeln und Algorithmen zum Codieren und Decodieren eines Datenformats. Der Kontext entscheidet, welche Bedeutung gemeint ist.',
      ], table: {
        headers: ['Format / Codec', 'Eigenschaft'],
        rows: [
          ['PCM', 'Unkomprimierte Samplewerte; Grundlage vieler Audio-Schnittstellen und Bearbeitungsformate.'],
          ['WAV', 'Containerformat, das häufig PCM enthält, aber nicht mit PCM gleichgesetzt werden darf.'],
          ['FLAC', 'Verlustfreie Kompression: Nach dem Decodieren entstehen wieder die ursprünglichen PCM-Daten.'],
          ['MP3 und AAC', 'Verlustbehaftete Kompression für Musik und Medien; entfernen nach psychoakustischen Modellen weniger relevante Informationen.'],
          ['Opus', 'Offener, latenzarmer und skalierbarer Codec für Sprache, Musik, Echtzeitkommunikation und Streaming.'],
          ['LC3', 'Codec von Bluetooth LE Audio mit Fokus auf Qualität, Effizienz und niedrigen Datenraten.'],
        ],
      } },
      { heading: 'FM-Synthese, Wavetable und Sampling', paragraphs: [
        'Bei der Frequenzmodulationssynthese moduliert ein Oszillator die Frequenz eines anderen. Durch Frequenzverhältnisse, Hüllkurven und Modulationsstärke entstehen komplexe Spektren. Die historische PC-FM-Synthese war für frühe Soundkarten prägend; moderne Software-Synthesizer verwenden FM weiterhin als bewusstes Klangverfahren.',
        'Wavetable-Synthese liest periodische Wellenformen aus Tabellen und durchläuft oder überblendet diese. Sample-basierte Synthese spielt dagegen digitalisierte Aufnahmen realer oder synthetischer Klänge in verschiedenen Tonhöhen und Dynamikstufen ab. Beide Verfahren werden häufig fälschlich gleichgesetzt, sind technisch aber nicht identisch.',
        'Ein Sample ist ein einzelner Abtastwert. Im Produktionsalltag bezeichnet „ein Sample“ außerdem einen aufgenommenen Klangausschnitt. Ein Synthesizer kann Oszillatoren, Samples, Filter, Hüllkurven und Effekte kombinieren. MIDI steuert dabei Noten und Parameter, enthält aber nicht automatisch die hörbaren Samples.',
      ] },
      { heading: 'Puffer, Latenz und Vollduplex', paragraphs: [
        'Audiostreams müssen in regelmäßigen Abständen verarbeitet werden. Ein Ringpuffer hält mehrere Audioblöcke bereit, damit kurze Verzögerungen des Betriebssystems nicht sofort hörbar werden. Ist der Puffer zu klein oder die Verarbeitung zu langsam, entstehen Aussetzer, Knackser oder verlorene Samples. Ein größerer Puffer erhöht dagegen die Verzögerung.',
        'Die Gesamtlatenz umfasst ADC- und DAC-Filter, Hardwarepuffer, USB- oder PCIe-Transport, Treiber, Betriebssystemmischer und Anwendung. Für Musikwiedergabe ist Stabilität wichtiger als eine extrem niedrige Latenz; bei Monitoring, Instrumenten und Echtzeitkommunikation muss sie gering sein. ASIO, WASAPI Exclusive oder vergleichbare Audiowege können unnötige Misch- und Pufferstufen umgehen, sofern Gerät und Anwendung sie unterstützen.',
        'Vollduplex bedeutet, dass ein Gerät gleichzeitig aufnehmen und wiedergeben kann. Das ist für Telefonie, Videokonferenzen, Streaming und Musiker-Monitoring notwendig. Es bedeutet nicht, dass zwingend zwei völlig getrennte physische Quellen verwendet werden oder dass Rückkopplungen automatisch verhindert werden.',
      ] },
      { heading: 'Onboard-Audio, interne Soundkarte oder externes Interface?', table: {
        headers: ['Bauform', 'Stärken und Grenzen'],
        rows: [
          ['Onboard-Audio', 'Kurze Wege und geringe Kosten; für Alltag und Kommunikation meist ausreichend. Qualität hängt von Codec, Platinenlayout, Ausgangsstufe und Gehäusestörungen ab.'],
          ['Interne PCIe-Soundkarte', 'Kann hochwertige Wandler, Kopfhörerverstärker und zusätzliche Ein-/Ausgänge bieten; bleibt jedoch im elektrisch störreichen PC-Gehäuse und ist in mobilen Systemen unpraktisch.'],
          ['Externes USB-Audiointerface', 'Flexible Platzierung, gut erreichbare Regler, häufig XLR-/Instrumenteneingänge und symmetrische Ausgänge; Treiberqualität und USB-Konfiguration beeinflussen die Latenz.'],
          ['Thunderbolt-Interface', 'Für viele Kanäle und professionelle Erweiterungen geeignet; höhere Kosten und genaue Prüfung der Plattformkompatibilität erforderlich.'],
          ['HDMI-/DisplayPort-Audio', 'Praktisch für Monitor, Fernseher oder AV-Receiver; analoger DAC und Lautstärkeregelung befinden sich im Zielgerät, nicht in der Grafikkarte.'],
          ['USB- oder Bluetooth-Headset', 'Enthält ein eigenes Audiogerät beziehungsweise einen Funkcodec; umgeht die analogen Buchsen des PCs. Funkbetrieb kann Latenz und Profilgrenzen mitbringen.'],
        ],
      }, image: { src: '/images/hardware/schnittstellen/soundkarte/fotos/audiointerface.webp', alt: 'Rückseite eines professionellen USB-Audiointerfaces mit XLR-TRS-Kombibuchsen, Klinkenausgängen, TOSLINK, USB und MIDI', caption: 'Ein externes Audiointerface bündelt unterschiedliche Anschlussarten: Mikrofon- und Instrumenteneingänge, analoge Line-Ausgänge, optisches Digitalaudio, USB und MIDI.' } },
      { heading: 'Fehlersuche im Audiosignalweg', bullets: [
        'Zuerst richtigen Wiedergabe- und Aufnahme-Endpunkt im Betriebssystem wählen; HDMI-Monitor, USB-Headset und Onboard-Audio erscheinen als getrennte Geräte.',
        'Buchsentyp und Pegel prüfen: Mikrofon, Line, Instrument, Kopfhörer und Lautsprecher benötigen unterschiedliche Ein- beziehungsweise Ausgangsstufen.',
        'Bei fehlendem Mikrofon Berechtigungen, Stummschaltung, Eingangsverstärkung, TRRS-Belegung und gegebenenfalls Phantomspeisung kontrollieren.',
        'Bei Knacksern Puffergröße erhöhen, CPU-Spitzen, DPC-Latenzen, Energiesparfunktionen, USB-Hubs und Treiber untersuchen.',
        'Bei Brummen Masseschleifen und unsymmetrische Leitungen prüfen; symmetrische Verbindungen oder galvanisch getrennte Digitalwege können helfen.',
        'Bei falscher Geschwindigkeit oder Tonhöhe müssen Anwendung, Betriebssystem und Gerät dieselbe beziehungsweise eine korrekt umgerechnete Abtastrate verwenden.',
        'Mehrkanalton benötigt eine passende Quelle, Kanalkonfiguration, Verbindung und Decoderkette; ein 7.1-Lautsprecherset allein erzeugt keinen echten 7.1-Inhalt.',
        'Lautstärke vor dem Umstecken reduzieren. Phantomspeisung nur für dafür geeignete Mikrofone und symmetrisch beschaltete Eingänge aktivieren.',
      ] },
    ],
    notes: [
      'Die Signalrichtung wurde korrigiert: Ein DAC erzeugt ein analoges Ausgangssignal, während digitale Ausgänge den DAC umgehen.',
      'DSP-Verarbeitung wurde von Datei- und Audiocodecs getrennt; Soundkarten übernehmen nicht automatisch MP3-/WAV-Kompression oder -Dekompression.',
      'WAV ist nun korrekt als Container und PCM als Sampledarstellung eingeordnet.',
      'DVI wurde als nicht standardisierter Audioweg korrigiert; HDMI, DisplayPort, USB Audio, Thunderbolt und Bluetooth LE Audio wurden ergänzt.',
      'Wavetable- und sample-basierte Synthese werden nicht mehr gleichgesetzt; MIDI wurde als Steuer- statt Audioschnittstelle erläutert.',
      'Die Farbcodierung analoger PC-Buchsen bleibt vollständig enthalten, wird aber als verbreitete Orientierung statt als sichere Norm behandelt.',
      'Abtastrate, Bittiefe, Quantisierung, Datenrate, Puffer, Latenz und Vollduplex wurden fachlich präzisiert und um moderne Praxisbeispiele erweitert.',
      'Onboard-Audio, PCIe-Soundkarten, USB-/Thunderbolt-Interfaces, GPU-Audio und Headsets werden als heutige alternative Bauformen verglichen.',
    ],
    sources: [
      { label: 'USB-IF: aktuelle USB-Audio-Geräteklassen und Spezifikationen', url: 'https://www.usb.org/documents?items_per_page=50&order=name&search=class+definition&sort=desc' },
      { label: 'Microsoft Learn: USB Audio 2.0 unter Windows', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/usb-2-0-audio-drivers' },
      { label: 'Microsoft Learn: USB-Audio-Klassentreiber', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/usb-audio-class-system-driver--usbaudio-sys-' },
      { label: 'Bluetooth SIG: technische Einführung in LC3', url: 'https://www.bluetooth.com/bluetooth-resources/a-technical-overview-of-lc3/' },
      { label: 'HDMI Licensing Administrator: HDMI-Spezifikationen und Audiotransport', url: 'https://www.hdmi.org/spec/index' },
      { label: 'IETF RFC 6716: Definition des Opus-Codecs', url: 'https://www.rfc-editor.org/rfc/rfc6716' },
      { label: 'MIDI Association: MIDI-Spezifikationen', url: 'https://midi.org/specifications' },
      { label: 'Wikimedia Commons: farbcodierte Mainboard-Audioanschlüsse', url: 'https://commons.wikimedia.org/wiki/File:Salida-entrada_de_audioplacamadre.jpg' },
      { label: 'Wikimedia Commons: koaxiale und optische S/PDIF-Buchsen', url: 'https://commons.wikimedia.org/wiki/File:Coaxial_and_optical_digitaljack.jpg' },
      { label: 'Wikimedia Commons: Rückseite eines professionellen USB-Audiointerfaces', url: 'https://commons.wikimedia.org/wiki/File:Apogee_Quartet_-_rear_panel_(photographed_and_edited_by_David_Podosek).jpg' },
    ],
  },
  '4-peripherie-schnittstellen-4-6-formelsammlung-berechnungen-pdf': {
    reviewedOn: '23. Juli 2026',
    intro: 'Diese Formelsammlung bündelt die für die behandelten Hardwarethemen benötigten Rechenwege. Jede Formel wird mit Einheiten, Umformung und einem vollständigen Beispiel gezeigt. Für Leistungsnachweise gilt: zunächst alle Größen in zueinander passende Basiseinheiten umrechnen, dann die Formel einsetzen und das Ergebnis erst am Ende sinnvoll runden.',
    sections: [
      { heading: 'Präfixe, Bit und Byte auf einen Blick', paragraphs: [
        'Ein kleines b steht für Bit, ein großes B für Byte. Ein Byte besteht aus acht Bit. Die Schreibweise ist prüfungsrelevant: 100 Mbit/s sind eine Datenrate, 100 MB eine Datenmenge. Zwischen Bit und Byte wird mit dem Faktor acht umgerechnet.',
        'Dezimalpräfixe sind Potenzen von 1000 und werden besonders bei Datenraten sowie Herstellerangaben für Datenträger verwendet. Binärpräfixe sind Potenzen von 1024 und beschreiben binäre Speichergrößen eindeutig. kB und KiB beziehungsweise GB und GiB sind deshalb nicht dasselbe.',
      ], image: { src: '/images/hardware/schnittstellen/formelsammlung/prefixe-bit-byte.svg', alt: 'Übersicht zu Bit, Byte sowie Dezimal- und Binärpräfixen von Kilo bis Peta', caption: 'Die Übersicht trennt zuerst Bit und Byte und stellt danach Dezimalpräfixe auf Basis 10 den Binärpräfixen auf Basis 2 gegenüber.' } },
      { heading: 'Schreibweise und Einheitenregeln', table: {
        headers: ['Schreibweise', 'Bedeutung', 'Typischer Einsatz'],
        rows: [
          ['bit / b', 'ein einzelnes Binärzeichen', 'Datenraten, beispielsweise Mbit/s'],
          ['Byte / B', '8 Bit', 'Datei- und Speicherkapazitäten'],
          ['k, M, G, T, P', 'SI-Präfixe mit 10³-Schritten', 'kbit/s, MB, GB und Herstellerkapazitäten'],
          ['Ki, Mi, Gi, Ti, Pi', 'IEC-Binärpräfixe mit 2¹⁰-Schritten', 'KiB, MiB, GiB und binäre Speicherangaben'],
          ['Hz', 'Ereignisse beziehungsweise Perioden pro Sekunde', 'Abtastrate und Taktfrequenz'],
          ['bit/s', 'übertragene Bits pro Sekunde', 'Netzwerk- und Codec-Bitrate'],
          ['px', 'Bildpunkt', 'Bild- und Scanauflösung'],
          ['dpi', 'dots per inch; Punkte pro 2,54 cm', 'Scan- und Druckauflösung'],
          ['W / VA', 'Wirkleistung / Scheinleistung', 'Leistungsaufnahme und USV-Dimensionierung'],
          ['Ah / Wh', 'Ladungsmenge / Energie', 'Batteriekapazität; Wh = V × Ah'],
        ],
      }, bullets: [
        'Zwischen Zahlenwert und Einheit steht ein Leerzeichen: 500 GB, 48 kHz, 10 Mbit/s.',
        'Präfixe sind groß-/kleinschreibungssensitiv: m steht für milli, M für mega; k wird kleingeschrieben.',
        'Zwischenergebnisse mit ausreichender Genauigkeit weiterverwenden und erst das Endergebnis runden.',
        'Das Ergebnis immer mit Einheit und einem zur Aufgabe passenden Zahlenformat angeben.',
      ] },
      { heading: 'Dezimal- und Binärpräfixe umrechnen', table: {
        headers: ['Stufe', 'Dezimal', 'Faktor', 'Binär', 'Faktor'],
        rows: [
          ['1', 'Kilobyte (kB)', '10³ B = 1.000 B', 'Kibibyte (KiB)', '2¹⁰ B = 1.024 B'],
          ['2', 'Megabyte (MB)', '10⁶ B = 1.000.000 B', 'Mebibyte (MiB)', '2²⁰ B = 1.048.576 B'],
          ['3', 'Gigabyte (GB)', '10⁹ B = 1.000.000.000 B', 'Gibibyte (GiB)', '2³⁰ B = 1.073.741.824 B'],
          ['4', 'Terabyte (TB)', '10¹² B', 'Tebibyte (TiB)', '2⁴⁰ B'],
          ['5', 'Petabyte (PB)', '10¹⁵ B', 'Pebibyte (PiB)', '2⁵⁰ B'],
        ],
      }, formulas: [
        { label: 'Bit und Byte', formula: 'Byte = Bit ÷ 8     |     Bit = Byte × 8', example: [
          '1.000 bit ÷ 8 = 125 B',
          '125 B × 8 = 1.000 bit',
        ] },
        { label: 'Dezimale in binäre Einheit', formula: 'Zielwert = Ausgangswert × Dezimalfaktor ÷ Binärfaktor', example: [
          '500 GB × 10⁹ B/GB ÷ 2³⁰ B/GiB',
          '= 465,66 GiB',
        ] },
        { label: 'Binäre in dezimale Einheit', formula: 'Zielwert = Ausgangswert × Binärfaktor ÷ Dezimalfaktor', example: [
          '500 MiB × 2²⁰ B/MiB ÷ 10⁹ B/GB',
          '= 0,524288 GB ≈ 0,52 GB',
        ] },
      ], paragraphs: [
        'Weitere Beispiele: 100 GB = 93,13 GiB; 50 MB = 47,68 MiB; 15 GB = 14.305,11 MiB; 150 MB = 0,1397 GiB. Der oft sichtbare Kapazitätsunterschied eines Datenträgers entsteht damit überwiegend aus unterschiedlichen Präfixen und nicht aus „fehlendem“ Speicher.',
      ] },
      { heading: 'Größe einer Bilddatei', paragraphs: [
        'Die unkomprimierte Bildgröße ergibt sich aus Pixelzahl und Farbtiefe. Ein angegebener Kompressionsfaktor liefert nur eine rechnerische Schätzung, weil reale Bildkompression vom Motiv, Format und Qualitätsparameter abhängt.',
      ], formulas: [
        { label: 'Unkomprimiertes Rasterbild', formula: 'Größe [Bit] = Breite [px] × Höhe [px] × Farbtiefe [bit/px]', example: [
          '7.000 px × 6.000 px × 16 bit/px = 672.000.000 bit',
          '672.000.000 ÷ 8 ÷ 2²⁰ = 80,11 MiB',
        ] },
        { label: 'Geschätzte komprimierte Bilddatei', formula: 'komprimierte Größe = unkomprimierte Größe ÷ Kompressionsfaktor', example: [
          '80,11 MiB ÷ 6',
          '= 13,35 MiB',
        ] },
      ] },
      { heading: 'Größe eines Scans', paragraphs: [
        'dpi bezieht sich auf Inch. Maße in Zentimetern werden deshalb durch 2,54 geteilt. Nach der Ermittlung von Breite und Höhe in Pixeln gilt dieselbe Bildgrößenformel. Das Ergebnis ist eine Näherung, weil Pixelzahlen ganzzahlig sein müssen und Dateiformate zusätzliche Metadaten enthalten können.',
      ], formulas: [
        { label: 'Kantenlänge in Pixel', formula: 'Pixel = Länge [cm] ÷ 2,54 [cm/in] × Auflösung [dpi]', example: [
          '21 cm ÷ 2,54 × 720 dpi ≈ 5.953 px',
          '29,7 cm ÷ 2,54 × 720 dpi ≈ 8.419 px',
        ] },
        { label: 'Komprimierter A4-Scan', formula: 'Größe [MiB] = Breite_px × Höhe_px × Farbtiefe ÷ Faktor ÷ 8 ÷ 2²⁰', example: [
          '5.953 × 8.419 × 24 ÷ 18 ÷ 8 ÷ 2²⁰',
          '≈ 7,97 MiB',
        ] },
      ] },
      { heading: 'Größe einer Audiodatei', paragraphs: [
        'Bei unkomprimiertem PCM sind Abtastrate, Bittiefe, Kanalzahl und Dauer bekannt. Bei MP3, AAC, Opus oder einem anderen datenratenbasierten Codec wird die Dateigröße dagegen aus der durchschnittlichen Bitrate berechnet. Ein pauschaler „MP3-Kompressionsfaktor“ ist keine verlässliche technische Eigenschaft.',
      ], formulas: [
        { label: 'Unkomprimiertes PCM', formula: 'Größe [Bit] = Dauer [s] × Abtastrate [Hz] × Bittiefe [bit] × Kanäle', example: [
          '40 min = 2.400 s',
          '2.400 × 48.000 × 16 × 2 = 3.686.400.000 bit',
          '÷ 8 ÷ 2²⁰ = 439,45 MiB',
        ] },
        { label: 'Komprimiertes Audio über Bitrate', formula: 'Größe [Byte] = Dauer [s] × Bitrate [bit/s] ÷ 8', example: [
          '2.400 s × 192.000 bit/s ÷ 8 = 57.600.000 B',
          '= 57,60 MB beziehungsweise 54,93 MiB',
        ] },
        { label: 'Vorgegebener Schätzfaktor', formula: 'geschätzte Größe = PCM-Größe ÷ Kompressionsfaktor', example: [
          '439,45 MiB ÷ 5',
          '= 87,89 MiB',
        ] },
      ] },
      { heading: 'Größe einer Videodatei', paragraphs: [
        'Die Rohdatenmenge eines Videos wird aus Bildern pro Sekunde, Pixelzahl, Farbtiefe und Dauer berechnet. Reale Codecs speichern jedoch nicht jedes Bild als unkomprimiertes Vollbild. Für eine praxisnahe Dateigröße ist daher die mittlere Gesamtbitrate von Video, Audio und weiteren Datenströmen maßgeblich.',
      ], formulas: [
        { label: 'Unkomprimiertes Video', formula: 'Größe [Bit] = Dauer × fps × Breite × Höhe × Farbtiefe', example: [
          '100 min = 6.000 s',
          '6.000 × 50 × 1.920 × 1.080 × 32 = 19.906.560.000.000 bit',
          '÷ 8 ÷ 2³⁰ = 2.317,43 GiB',
        ] },
        { label: 'Schätzung mit vorgegebenem Faktor', formula: 'komprimierte Größe = Rohgröße ÷ Kompressionsfaktor', example: [
          '2.317,43 GiB ÷ 50',
          '= 46,35 GiB',
        ] },
        { label: 'Praxisberechnung mit Bitraten', formula: 'Größe [Byte] = Dauer × (Video-Bitrate + Audio-Bitrate) ÷ 8', example: [
          '6.000 s × (8.000.000 + 192.000) bit/s ÷ 8',
          '= 6,144 GB beziehungsweise 5,72 GiB',
        ] },
      ] },
      { heading: 'Übertragungsdauer und Nettodatenrate', paragraphs: [
        'Datenmenge und Datenrate müssen dieselbe Grundeinheit verwenden. Bei einer Datei in MiB und einer Verbindung in Mbit/s treffen binäre und dezimale Faktoren aufeinander. Protokoll-Overhead oder eine vorgegebene Nettonutzungsquote werden auf die Bruttodatenrate angewendet.',
      ], formulas: [
        { label: 'Nettodatenrate', formula: 'Netto-Bitrate = Brutto-Bitrate × Nutzungsgrad', example: [
          '10 Mbit/s × 0,80 = 8 Mbit/s',
          '= 8.000.000 bit/s',
        ] },
        { label: 'Übertragungsdauer', formula: 'Dauer [s] = Datenmenge [bit] ÷ Netto-Bitrate [bit/s]', example: [
          '800 MiB × 8 × 2²⁰ = 6.710.886.400 bit',
          '6.710.886.400 ÷ 8.000.000 = 838,86 s',
          '= 13 min 58,86 s',
        ] },
        { label: 'Umgestellte Formel für Datenmenge', formula: 'Datenmenge = Datenrate × Dauer', example: [
          '100 Mbit/s × 60 s = 6.000 Mbit',
          '= 750 MB',
        ] },
      ] },
      { heading: 'Nutzbare RAID-Kapazität', paragraphs: [
        'In einem klassischen RAID begrenzt das kleinste beteiligte Laufwerk die pro Laufwerk nutzbare Kapazität Cmin. Hot-Spare-Laufwerke zählen nicht zur aktiven Laufwerkszahl. Die Formeln liefern die nominelle Array-Kapazität vor Dateisystem, Metadaten, Reserven und Herstellerbesonderheiten. RAID ersetzt kein Backup.',
      ], table: {
        headers: ['RAID-Level', 'Mindestzahl', 'Nutzbare Kapazität'],
        rows: [
          ['RAID 0', '2', 'N × Cmin'],
          ['RAID 1', '2', 'Cmin bei vollständiger Spiegelung'],
          ['RAID 5', '3', '(N − 1) × Cmin'],
          ['RAID 6', '4', '(N − 2) × Cmin'],
          ['RAID 10', '4 und gerade', '(N ÷ 2) × Cmin'],
        ],
      }, formulas: [
        { label: 'RAID 5', formula: 'C_nutzbar = (N − 1) × Cmin', example: [
          '10 Laufwerke × 4 TB, davon ein Kapazitätsanteil für Parität',
          '(10 − 1) × 4 TB = 36 TB',
        ] },
        { label: 'RAID 6 mit unterschiedlich großen Laufwerken', formula: 'C_nutzbar = (N − 2) × kleinstes Laufwerk', example: [
          '8 Laufwerke; kleinstes Laufwerk = 1.000 GiB',
          '(8 − 2) × 1.000 GiB = 6.000 GiB',
          '6.000 × 2³⁰ ÷ 10¹² = 6,44 TB',
        ] },
      ] },
      { heading: 'USV dimensionieren und Batterielaufzeit abschätzen', paragraphs: [
        'Wirkleistung P wird in Watt, Scheinleistung S in Voltampere angegeben. Wenn der Leistungsfaktor λ bekannt ist, gilt S = P ÷ λ. Manche Prüfungsaufgaben geben stattdessen direkt einen Umrechnungsfaktor von Watt zu VA vor. Eine zusätzliche Reserve wird als Faktor 1 + Reserve eingesetzt.',
        'Die Batterieenergie U × Q wird in Wh angegeben und darf nur durch eine Wirkleistung in W geteilt werden. Gibt eine vereinfachte Aufgabe ausschließlich VA an, muss die Annahme „VA zahlenmäßig wie W behandeln“ ausdrücklich erkennbar sein. Reale USV-Laufzeiten sind kürzer und nicht streng linear: Wirkungsgrad, Batteriezustand, Entladerate, Temperatur und die Lastkurve des Herstellers sind zu berücksichtigen.',
      ], formulas: [
        { label: 'Bemessung mit vorgegebenem W-zu-VA-Faktor', formula: 'S_Bemessung = P × Umrechnungsfaktor × (1 + Reserve)', example: [
          '7.500 W × 1,5 × 1,30',
          '= 14.625 VA',
        ] },
        { label: 'Bemessung mit Leistungsfaktor', formula: 'S_Bemessung = P ÷ λ × (1 + Reserve)', example: [
          '7.500 W ÷ 0,8 × 1,30',
          '= 12.187,5 VA',
        ] },
        { label: 'Ideale Überbrückungszeit', formula: 't [h] = U [V] × Q [Ah] × N_parallel × η ÷ P [W]', example: [
          'Vereinfachte Prüfungsannahme: 2.500 VA ≙ 2.500 W und η = 1',
          '24 V × 15 Ah ÷ 2.500 W = 0,144 h',
          '= 8 min 38,4 s',
        ] },
        { label: 'Benötigte Akkukapazität', formula: 'Q [Ah] = P [W] × t [h] ÷ (U [V] × η) × Reservefaktor', example: [
          '40 min = 0,6667 h; vereinfachend η = 1',
          '2.500 W × 0,6667 h ÷ 24 V × 1,20 = 83,34 Ah',
          '83,34 Ah ÷ 15 Ah = 5,56 → 6 parallele 24-V-Akkupacks',
          'Ist ein passendes Pack vorhanden, werden 5 weitere benötigt.',
        ] },
      ] },
      { heading: 'Rechenschema für Leistungsnachweise und Prüfungen', timeline: [
        { label: '1. Gegeben und gesucht', text: 'Alle bekannten Größen mit Einheiten notieren und die gesuchte Größe eindeutig benennen.' },
        { label: '2. Einheitensystem festlegen', text: 'Bit oder Byte, dezimal oder binär, Sekunden oder Stunden sowie W oder VA bewusst unterscheiden.' },
        { label: '3. Formel auswählen und umstellen', text: 'Zuerst symbolisch nach der gesuchten Größe auflösen. Dadurch bleiben Rechenweg und Einheiten nachvollziehbar.' },
        { label: '4. Werte einsetzen', text: 'Nur kompatible Einheiten einsetzen. Prozentwerte als Faktoren schreiben: 80 % = 0,80; 30 % Aufschlag = 1,30.' },
        { label: '5. Rechnen und Einheiten kürzen', text: 'Zwischenergebnisse nicht zu früh runden und kontrollieren, ob die verbleibende Einheit zur gesuchten Größe passt.' },
        { label: '6. Plausibilität prüfen', text: 'Vorzeichen, Größenordnung und Alltagserwartung kontrollieren. Eine komprimierte Datei darf beispielsweise nicht größer als die berechnete Rohdatei sein, wenn nur ein Faktor größer eins angegeben ist.' },
        { label: '7. Ergebnis formulieren', text: 'Sinnvoll runden, Einheit angeben und notwendige Annahmen ausdrücklich nennen.' },
      ] },
    ],
    notes: [
      'Die getrennte Seite „Präfixe Bit Byte“ wurde vollständig in die Formelsammlung integriert und aus dem Lernpfad entfernt.',
      'Die bisherige Paint-/Textdarstellung wurde durch eine skalierbare, lokal eingebundene SVG-Übersicht mit eindeutiger Trennung von Bit, Byte, Dezimal- und Binärpräfixen ersetzt.',
      'Alle vorhandenen Beispiele für Bild, Scan, Audio, Video, Übertragungsdauer, RAID und USV wurden übernommen, überprüft und schrittweise ausformuliert.',
      'Komprimiertes Audio und Video werden zusätzlich mit der technisch belastbaren Bitratenmethode berechnet; pauschale Kompressionsfaktoren sind als Aufgabenmodell gekennzeichnet.',
      'Die RAID-Kapazitätsberechnung wurde um RAID 0, 1 und 10 sowie Hot-Spare-, Metadaten- und Dateisystemhinweise ergänzt.',
      'USV-Rechnungen trennen nun W und VA. Die vereinfachte Prüfungsformel bleibt erhalten, wird aber klar von realer Laufzeitplanung mit Wirkungsgrad und Herstellerlastkurve abgegrenzt.',
      'Die SI-Schreibweise wurde aktualisiert: Dezimalpräfixe sind ausschließlich Zehnerpotenzen; für Zweierpotenzen werden IEC-Binärpräfixe verwendet.',
    ],
    sources: [
      { label: 'NIST: SI-Präfixe und aktuelle Faktoren', url: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes' },
      { label: 'NIST: Dezimal- und Binärpräfixe im Vergleich', url: 'https://www.nist.gov/pml/special-publication-330/sp-330-section-3' },
      { label: 'NIST: Definitionen der Binärpräfixe', url: 'https://physics.nist.gov/cuu/Units/binary.html' },
      { label: 'Schneider Electric: USV-Wirkungsgrad und reale Lastabhängigkeit', url: 'https://www.se.com/us/en/faqs/FAQ000244215/' },
      { label: 'Schneider Electric: Hinweise zur USV-Dimensionierung', url: 'https://www.se.com/us/en/faqs/FAQ000268376/' },
      { label: 'SNIA: RAID und nutzbare Kapazität', url: 'https://www.snia.org/sites/default/files/SDC/2021/pdfs/SNIA-SDC21-The-perspective-of-todays-storage-architectures.pdf' },
    ],
  },
  '5-hardware-mainboard-5-1-schulung-mainboard-aufbau-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Das Mainboard ist die zentrale Leiterplatte eines Computers. Es verbindet Prozessor, Arbeitsspeicher, Massenspeicher, Erweiterungskarten, Stromversorgung, Firmware und Peripherie zu einer gemeinsamen Plattform. Welche Komponenten zusammenarbeiten können, wird nicht durch einen einzelnen Anschluss bestimmt, sondern durch Formfaktor, CPU-Sockel, Chipsatz beziehungsweise Plattform-I/O, Firmware, elektrische Auslegung und die tatsächlich bereitgestellten Schnittstellen.',
    sections: [
      { heading: 'Aufgaben des Mainboards', paragraphs: [
        'Ein Mainboard stellt mechanische Steckplätze, elektrische Versorgungswege und Datenverbindungen bereit. Leiterbahnen und mehrlagige Kupferflächen führen Versorgungsspannungen, Taktsignale und schnelle differenzielle Datenverbindungen. Controller und Firmware initialisieren die Hardware und stellen dem Betriebssystem standardisierte Beschreibungen zur Verfügung.',
        'Bei aktuellen Desktopplattformen befinden sich Speichercontroller und ein Teil der PCI-Express-Anbindung direkt im Prozessor. Zusätzliche USB-, SATA-, Netzwerk- oder PCIe-Verbindungen werden je nach Plattform über einen Chipsatz beziehungsweise Platform Controller Hub bereitgestellt. Die klassische Aufteilung in Northbridge und Southbridge ist deshalb für moderne PC-Mainboards überwiegend nur noch historisch relevant.',
      ], image: { src: '/images/hardware/mainboard/aufbau/mainboard-anatomie-beschriftet.webp', alt: 'Beschriftetes reales Foto eines modernen ATX-Mainboards mit CPU-Sockel, Spannungsversorgung, DIMM-, PCIe-, M.2- und SATA-Anschlüssen sowie internen Headern', caption: 'Reales ATX-Mainboard als beschriftetes Beispiel. Position, Anzahl, Geschwindigkeit und Lane-Verteilung unterscheiden sich je nach Mainboard und Plattform.' } },
      { heading: 'Zentrale Komponenten und ihre Funktion', table: {
        headers: ['Komponente', 'Aufgabe und heutige Einordnung'],
        rows: [
          ['CPU-Sockel', 'Mechanische und elektrische Verbindung zum Prozessor. Sockelname allein genügt nicht als Kompatibilitätsnachweis; Chipsatz, Firmware, Leistungsgrenzen und Hersteller-CPU-Liste müssen ebenfalls passen.'],
          ['VRM / Spannungswandler', 'Wandelt die 12-V-Versorgung in niedrige, sehr präzise Spannungen für CPU und weitere Baugruppen. Phasen, MOSFETs, Spulen, Kondensatoren und Kühlung bestimmen die Belastbarkeit mit.'],
          ['DIMM-Steckplätze', 'Nehmen Arbeitsspeichermodule auf. DDR-Generation, Modulart, Kapazität, Geschwindigkeit, ECC-Unterstützung und Kanalbelegung müssen zur Plattform passen.'],
          ['Chipsatz / PCH', 'Bündelt zusätzliche Plattform-I/O-Funktionen. Die CPU stellt bei modernen Systemen wichtige Verbindungen wie Speicherkanäle und häufig primäre PCIe-Lanes selbst bereit.'],
          ['PCI-Express-Steckplätze', 'Verbinden Grafikkarten, Netzwerkadapter, Storage-Controller und andere Erweiterungskarten. Mechanische Länge, elektrische Lane-Zahl und PCIe-Generation sind getrennt zu betrachten.'],
          ['M.2-Steckplätze', 'Können je nach Keying und Mainboard PCIe/NVMe, SATA, USB oder Funkmodule anbinden. Bauform und Protokoll müssen beide passen; nicht jeder M.2-Steckplatz unterstützt jede M.2-Karte.'],
          ['SATA-Anschlüsse', 'Verbinden weiterhin SATA-SSDs, Festplatten und optische Laufwerke. SATA Express aus älteren Unterlagen hat sich im Desktopbereich nicht durchgesetzt und gilt als Legacy.'],
          ['UEFI-Flash', 'Nichtflüchtiger Speicher für die Plattformfirmware. UEFI initialisiert Hardware, bietet Pre-Boot-Dienste und startet den Betriebssystem-Bootloader.'],
          ['RTC-Batterie / CMOS-Batterie', 'Versorgt typischerweise die Echtzeituhr und den Erhalt bestimmter Firmwareeinstellungen bei getrennter Netzversorgung. Die Firmware selbst liegt nicht in der Batterie, sondern im Flash-Speicher.'],
          ['Super-I/O und Embedded Controller', 'Übernehmen je nach Board langsamere Verwaltungsfunktionen wie Lüfterregelung, Sensorik und Legacy-Schnittstellen. Umfang und Architektur sind herstellerabhängig.'],
          ['Onboard-Controller', 'Netzwerk, Audio, WLAN, zusätzliche USB- oder Storage-Funktionen können als eigene Controller auf dem Mainboard sitzen und intern meist über PCIe, USB oder serielle Busse angebunden sein.'],
        ],
      } },
      { heading: 'Formfaktoren und Gehäusekompatibilität', paragraphs: [
        'Der Formfaktor beschreibt mehr als die reine Platinengröße. Er beeinflusst Befestigungspunkte, Anschlussfeld, Lage der Erweiterungssteckplätze und damit die Kompatibilität zu Gehäusen. Ein kleineres Board kann häufig in ein Gehäuse für einen größeren ATX-Formfaktor eingebaut werden, sofern Abstandshalter, I/O-Ausschnitt und Erweiterungsplätze passen.',
        'Größere Platinen bieten meist mehr Platz für DIMM-, PCIe- und M.2-Steckplätze, zusätzliche Controller sowie stärkere Spannungsversorgung. Das ist eine typische Auslegung, aber keine Leistungsgarantie. Kühlkörper, Grafikkartenstärke, Radiatoren und Kabelführung müssen zusätzlich geprüft werden.',
      ], image: { src: '/images/hardware/mainboard/aufbau/mainboard-formfaktoren.svg', alt: 'Maßstäblicher Größenvergleich von ATX, Micro-ATX, FlexATX und Mini-ITX', caption: 'ATX, Micro-ATX, FlexATX und Mini-ITX im selben Maßstab. E-ATX wird von Herstellern nicht immer mit identischer Tiefe verwendet und muss deshalb anhand der konkreten Maße geprüft werden.' }, table: {
        headers: ['Formfaktor', 'Breite × Tiefe', 'Typische Einordnung'],
        rows: [
          ['ATX', '305 × 244 mm', 'Vollformat für Desktop-PCs und Workstations; üblicherweise viele Erweiterungs- und Speicherplätze.'],
          ['Micro-ATX', '244 × 244 mm', 'Kompakter als ATX, häufig weniger Erweiterungsplätze; passt in viele ATX-Gehäuse.'],
          ['FlexATX', '229 × 191 mm', 'Noch kompaktere ATX-Ableitung; heute seltener bei frei konfigurierbaren Desktop-PCs.'],
          ['Mini-ITX', '170 × 170 mm', 'Kompakte Systeme; typischerweise ein PCIe-Erweiterungsplatz und zwei DIMM-Steckplätze, konkrete Ausstattung modellabhängig.'],
          ['E-ATX', 'häufig etwa 305 × 330 mm, nicht einheitlich vermarktet', 'Große Enthusiasten- und Workstationboards; tatsächliche Maße und Gehäusefreigabe immer prüfen.'],
          ['Proprietäre Formate', 'herstellerspezifisch', 'Notebooks, Mini-PCs, Server und Komplettsysteme verwenden oft eigene Platinen, Stromanschlüsse oder Frontpanel-Belegungen.'],
        ],
      } },
      { heading: 'Stromversorgung und Spannungswandlung', paragraphs: [
        'Der 24-polige ATX-Hauptstromanschluss versorgt das Mainboard mit mehreren Spannungsschienen und Steuersignalen. Ein oder mehrere 4-/8-polige CPU-Stromanschlüsse führen 12 V zur CPU-Spannungsversorgung. Sie dürfen trotz ähnlicher Bauform nicht mit 8-poligen PCIe-Grafikkartensteckern verwechselt werden.',
        'Das VRM erzeugt aus 12 V die niedrigen Betriebsspannungen moderner Prozessoren. Eine hohe Anzahl beworbener Phasen ist allein kein Qualitätsmaßstab. Bauteilqualität, Regelung, Strombelastbarkeit, Kühlung und das vorgesehene CPU-Leistungsprofil sind gemeinsam zu bewerten. Vor Arbeiten am Mainboard Netzteil ausschalten, Netzkabel trennen und Restenergie entladen; Stecker nie mit Gewalt einsetzen.',
      ], bullets: [
        '24-Pin-ATX: Hauptversorgung und Steuersignale des Mainboards.',
        'EPS12V/ATX12V: CPU-Versorgung nahe dem Sockel; zusätzliche Buchsen können für hohe Lasten vorgesehen sein.',
        'PCIe-Zusatzversorgung: führt vom Netzteil direkt zur Grafikkarte und gehört nicht in den CPU-Stromanschluss.',
        'Lüfter- und Pumpenanschlüsse besitzen eigene Stromgrenzen; Leistungsaufnahme mit dem Handbuch abgleichen.',
      ] },
      { heading: 'Erweiterungs- und Massenspeicheranschlüsse', paragraphs: [
        'PCI Express ist eine serielle Punkt-zu-Punkt-Verbindung. Ein mechanischer x16-Steckplatz kann elektrisch beispielsweise nur mit x8 oder x4 angebunden sein. Lanes werden auf vielen Mainboards zwischen Grafikkartensteckplätzen, M.2-Slots und zusätzlichen Controllern geteilt. Dadurch kann das Bestücken eines M.2-Slots andere Anschlüsse deaktivieren oder deren Lane-Zahl reduzieren.',
        'M.2 bezeichnet zunächst Bauform und Steckverbinder. Für SSDs ist M-Key mit PCIe/NVMe verbreitet; ältere oder günstigere Systeme können zusätzlich M.2-SATA unterstützen. E-Key wird häufig für WLAN-/Bluetooth-Module verwendet. Unterstützte Längen wie 2230, 2242, 2260, 2280 oder 22110 geben Breite und Länge in Millimetern an.',
      ], table: {
        headers: ['Anschluss', 'Prüffragen vor dem Einbau'],
        rows: [
          ['PCIe-Steckplatz', 'Welche mechanische Länge, elektrische Lane-Zahl und PCIe-Generation liegen an? Werden Lanes mit anderen Steckplätzen geteilt?'],
          ['M.2 für SSD', 'Welches Keying, welche Modullänge und welches Protokoll werden unterstützt? Ist ein Kühlkörper erforderlich oder vorhanden?'],
          ['M.2 E-Key', 'Sind PCIe und USB für das Funkmodul geführt? Besitzt das System passende Antennenanschlüsse?'],
          ['SATA', 'Welche Ports werden durch M.2-Bestückung deaktiviert? Ist Hot-Plug in Firmware und Betriebssystem vorgesehen?'],
          ['Legacy PCI', 'Paralleler Vorgänger von PCI Express; auf aktuellen Consumer-Mainboards praktisch nicht mehr vorhanden.'],
        ],
      } },
      { heading: 'Externe Anschlüsse am Rear I/O', paragraphs: [
        'Das rückseitige Anschlussfeld ist Teil des Mainboards oder verwendet eine separate I/O-Blende. Ausstattung und Fähigkeiten müssen am konkreten Modell geprüft werden. Form und Farbe allein reichen nicht: Ein USB-C-Anschluss kann unterschiedliche Datenraten, DisplayPort Alternate Mode und Ladefunktionen bereitstellen oder auf reine Datenübertragung begrenzt sein.',
        'Bildausgänge des Mainboards funktionieren im Regelfall nur, wenn Prozessor beziehungsweise Plattform eine nutzbare integrierte Grafik bereitstellt. Bei einer dedizierten Grafikkarte werden Monitore normalerweise direkt an deren Ausgänge angeschlossen. Netzwerkbuchsen verwenden im PC-Umfeld meist 8P8C-Modularstecker; die verbreitete Bezeichnung RJ45 ist umgangssprachlich, technisch aber nicht für jede Ethernet-Buchse exakt.',
      ], table: {
        headers: ['Heute häufig', 'Optional oder plattformabhängig', 'Legacy / historisch'],
        rows: [
          ['USB-A und USB-C', 'Thunderbolt oder USB4', 'PS/2'],
          ['Ethernet über 8P8C', 'WLAN-Antennenanschlüsse', 'RS-232 / COM'],
          ['3,5-mm-Audio und gegebenenfalls S/PDIF', 'HDMI und DisplayPort bei integrierter Grafik', 'LPT / parallele Druckerschnittstelle'],
          ['Firmware-Flashback-Taste je nach Modell', 'Optisches oder koaxiales Digitalaudio', 'FireWire / IEEE 1394'],
        ],
      } },
      { heading: 'Interne Pin-Header und Frontanschlüsse', paragraphs: [
        'Pin-Header verbinden Gehäusetaster, LEDs, Front-USB, Front-Audio, Lüfter, Pumpen, Beleuchtung und optionale Module. Mechanische Kodierung und fehlende Pins reduzieren Verwechslungen, ersetzen aber nicht das Handbuch. Besonders Frontpanel-, COM-, TPM-, RGB- und Herstelleranschlüsse besitzen keine universell sichere Belegung über alle Mainboards hinweg.',
        'Bei LEDs muss die Polarität beachtet werden; Taster wie Power und Reset sind normalerweise nicht polarisiert. Ein 5-V-ARGB-Anschluss mit drei Kontakten darf nicht auf einen 12-V-RGB-Anschluss mit vier Kontakten gesteckt werden. Falsche Spannung oder falsche Belegung kann Komponenten beschädigen.',
      ], table: {
        headers: ['Header', 'Typische Funktion und Besonderheit'],
        rows: [
          ['F_PANEL / System Panel', 'Power-Taster, Reset-Taster, Power-LED, Laufwerksaktivitäts-LED und gegebenenfalls Systemlautsprecher. Belegung im Handbuch prüfen.'],
          ['HD_AUDIO / AAFP', 'Frontseitige Mikrofon- und Kopfhörerbuchsen; ältere AC’97-Belegung ist nicht gleichwertig.'],
          ['USB 2.0', 'Meist 2×5 Positionen mit Kodierstelle; versorgt häufig zwei Frontports oder interne Geräte.'],
          ['USB 3.x, 19-Pin', 'Interner Anschluss für zwei USB-A-Frontports; empfindliche Pins gerade und ohne seitliche Belastung stecken.'],
          ['USB-C Frontpanel', 'Eigener kompakter interner Steckverbinder; bereitgestellte Datenrate und Ladeleistung hängen vom Mainboard ab.'],
          ['CPU_FAN / SYS_FAN / PUMP', 'Drehzahlrückmeldung und PWM- oder Spannungsregelung; zulässigen Ausgangsstrom beachten.'],
          ['RGB 12 V / ARGB 5 V', 'Nicht untereinander austauschbar. ARGB steuert LEDs einzeln, klassisches RGB gemeinsame Farbkanäle.'],
          ['TPM', 'Optionales Sicherheitsmodul. Pinzahl und Belegung sind hersteller- und plattformspezifisch; viele aktuelle Plattformen unterstützen zusätzlich Firmware-TPM.'],
          ['COM, S/PDIF, Thunderbolt-AIC, Sensoren', 'Optionale Header, nur mit ausdrücklich kompatiblem Slotblech oder Zusatzmodul verwenden.'],
          ['CLR_CMOS', 'Setzt Firmwareeinstellungen nach Herstellervorgabe zurück. Nur spannungsfrei und exakt nach Handbuch verwenden.'],
        ],
      } },
      { heading: 'Firmware, Startvorgang und Konfiguration', paragraphs: [
        'Nach dem Einschalten stabilisiert das Netzteil seine Ausgänge und signalisiert Betriebsbereitschaft. Die Plattformfirmware initialisiert CPU, Arbeitsspeicher und Controller, führt Selbsttests aus, ermittelt Hardware und startet anschließend einen Bootloader. UEFI ist dabei die standardisierte Schnittstelle zwischen Plattformfirmware und Betriebssystemstart; die umgangssprachliche Bezeichnung BIOS wird weiterhin verwendet, ist bei aktuellen PCs technisch aber meist ungenau.',
        'Secure Boot prüft signierte Bootkomponenten anhand hinterlegter Vertrauensanker. TPM beziehungsweise Firmware-TPM kann kryptografische Schlüssel und Messwerte bereitstellen. Beides sind getrennte Funktionen. Firmwareupdates können Kompatibilität, Stabilität und Sicherheit verbessern, bergen aber bei falschem Image oder Stromausfall Risiken; Herstelleranleitung, Modellbezeichnung und Wiederherstellungsfunktion sind vorher zu prüfen.',
      ] },
      { heading: 'ACPI, Energiezustände, DMA und Interrupts', paragraphs: [
        'ACPI beschreibt, wie Firmware und Betriebssystem Geräte, Energieversorgung, thermische Zonen und Plattformereignisse koordinieren. Die Zustände gehören zu unterschiedlichen Ebenen und dürfen nicht vermischt werden. Moderne Systeme verwenden außerdem Low Power Idle und Collaborative Processor Performance Control; die sichtbaren Optionen hängen von Plattform und Betriebssystem ab.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['S-Zustände', 'Systemzustände: S0 ist der Arbeitszustand; klassische Schlafzustände S1 bis S4 und der Soft-Off-Zustand S5 beschreiben unterschiedliche Systemebenen. Moderne Systeme können S0 Low Power Idle verwenden.'],
          ['C-Zustände', 'Leerlaufzustände eines Prozessors oder Prozessorkerns. Tiefere Zustände sparen typischerweise mehr Energie, benötigen aber mehr Zeit zum Verlassen. C0 bedeutet aktiv.'],
          ['P-Zustände', 'Leistungszustände während C0. Sie beschreiben Kombinationen aus Leistung und Performance; aktuelle Plattformen können die Auswahl über CPPC feiner koordinieren.'],
          ['D-Zustände', 'Energiezustände einzelner Geräte, beispielsweise D0 aktiv bis D3 mit geringer beziehungsweise abgeschalteter Versorgung.'],
          ['DMA', 'Direct Memory Access erlaubt Geräten beziehungsweise Controllern Datentransfers zum Arbeitsspeicher mit weniger CPU-Eingriffen. Moderne Systeme verwenden verteilte DMA-Engines und eine IOMMU zur Adressübersetzung und Isolation; ein einzelner separater DMA-Controller ist kein allgemeines aktuelles Mainboardmodell mehr.'],
          ['Interrupts', 'Geräte melden Ereignisse an den Prozessor. APIC, Message Signaled Interrupts (MSI/MSI-X) und Betriebssystemrouting ersetzen weitgehend das einfache historische Bild eines einzelnen Interrupt-Controllers mit festen IRQ-Leitungen.'],
        ],
      } },
      { heading: 'Kompatibilität und Fehlersuche', bullets: [
        'Mainboardmodell und Revisionsstand eindeutig bestimmen; Handbuch und Supportliste des Herstellers verwenden.',
        'CPU-Sockel, konkrete CPU-Unterstützung, benötigte Firmwareversion und VRM-Auslegung gemeinsam prüfen.',
        'RAM-Generation, Modulart, Kapazität und empfohlene Steckplatzreihenfolge kontrollieren; Übertaktungsprofile sind keine garantierten Standardwerte.',
        'Abstandshalter im Gehäuse nur dort montieren, wo das Mainboard ein Befestigungsloch besitzt; zusätzliche Abstandshalter können Kurzschlüsse verursachen.',
        '24-Pin-ATX- und CPU-Stromanschlüsse vollständig einsetzen; CPU- und PCIe-Stromkabel nicht verwechseln.',
        'Bei fehlendem Start Minimalaufbau verwenden: Mainboard, unterstützte CPU mit Kühler, ein RAM-Modul, Netzteil und falls nötig Grafikausgabe.',
        'Diagnose-LEDs, POST-Code-Anzeige oder Signaltöne auswerten und CMOS nur nach Herstellervorgabe zurücksetzen.',
        'Bei fehlenden SATA- oder PCIe-Geräten die Lane-Sharing-Tabelle sowie deaktivierte Ports durch M.2-Bestückung prüfen.',
        'Vor dem Berühren elektrostatisch entladen und Kontakte, Sockelpins sowie Leiterbahnen nicht berühren oder mechanisch belasten.',
      ] },
    ],
    notes: [
      'Alle Bestandteile der Ausgangsunterlagen wurden übernommen und in aktuelle Funktionsgruppen eingeordnet.',
      'Das ältere Beispielmainboard wurde durch ein beschriftetes reales Foto eines modernen Z690-ATX-Mainboards mit PCI Express, M.2/NVMe und heutigen internen Headern ersetzt.',
      'ATX, Micro-ATX, FlexATX und Mini-ITX bleiben enthalten; Maße, Gehäusebezug und die uneinheitliche Vermarktung von E-ATX wurden präzisiert.',
      'SATA Express, PCI, LPT, RS-232, PS/2 und FireWire wurden nicht entfernt, sondern als Legacy-Techniken erkennbar eingeordnet.',
      'Die externen Anschlüsse wurden um USB-C, USB4/Thunderbolt, HDMI, DisplayPort, WLAN-Antennen und heutige Netzwerkvarianten erweitert.',
      'Die Pin-Header-Liste wurde um USB-C-Frontpanel, Lüfter und Pumpen, 5-V-ARGB, 12-V-RGB, Firmware-TPM und Clear-CMOS ergänzt. Modellabhängige Belegungen werden ausdrücklich nicht verallgemeinert.',
      'ACPI-Zustände wurden sauber nach S-, C-, P- und D-Zuständen getrennt und um Low Power Idle sowie CPPC ergänzt.',
      'DMA- und Interrupt-Controller wurden vom historischen Einzelbausteinmodell auf moderne verteilte Controller, IOMMU, APIC und MSI/MSI-X aktualisiert.',
      'UEFI, Secure Boot, Firmwareupdates, Lane-Sharing und systematische Fehlersuche wurden als heutige Praxis ergänzt.',
    ],
    sources: [
      { label: 'Intel: Mainboard-Formfaktoren und Auswahlkriterien', url: 'https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html' },
      { label: 'PCI-SIG: aktuelle PCI-Express-Basisspezifikation', url: 'https://pcisig.com/specification-overview/pci-express-base' },
      { label: 'PCI-SIG: Card Electromechanical Specification', url: 'https://pcisig.com/specification-overview/pci-express-cem' },
      { label: 'USB-IF: interner USB-3.1-/USB-C-Frontpanel-Steckverbinder', url: 'https://www.usb.org/sites/default/files/USB3p1_Front_Panel_CabCon_Implment_Doc_Rev1p1.pdf' },
      { label: 'USB-IF: USB Type-C Cable and Connector Specification', url: 'https://usb.org/usb-type-cr-cable-and-connector-specification' },
      { label: 'UEFI Forum: UEFI-, PI- und ACPI-Spezifikationen', url: 'https://uefi.org/specifications' },
      { label: 'UEFI Forum: ACPI 6.6 - Zustände und Plattformsteuerung', url: 'https://uefi.org/specs/ACPI/6.6/' },
      { label: 'Wikimedia Commons: ASUS ROG Strix Z690-A, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg' },
    ],
  },
  '5-hardware-mainboard-5-2-schulung-mainboard-chipsatz-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Der Chipsatz bestimmt gemeinsam mit Prozessor, Firmware und Mainboard-Layout, welche Ein- und Ausgabefunktionen eine Plattform bereitstellt. Seine Rolle hat sich stark verändert: Aus vielen Einzelbausteinen wurden Northbridge und Southbridge, später Controller-Hubs und schließlich ein einzelner Plattformcontroller neben einer CPU, die Speichercontroller, Grafik und schnelle PCI-Express-Verbindungen teilweise selbst enthält.',
    sections: [
      { heading: 'Was ein Chipsatz leistet', paragraphs: [
        'Ein Chipsatz verbindet Funktionsgruppen, die unterschiedliche Protokolle, Takte und elektrische Signale verwenden. Er stellt Controller bereit, leitet Datenverkehr weiter, verwaltet Energiezustände und wirkt beim Start sowie bei der Konfiguration der Plattform mit. Auf aktuellen Desktop-Mainboards wird der verbleibende zentrale I/O-Baustein bei Intel meist Platform Controller Hub (PCH) genannt. AMD verwendet je nach Plattform einen oder mehrere Chipsatzbausteine; die grundsätzliche Arbeitsteilung ist ähnlich.',
        'Die Aussage „alle Daten laufen durch den Chipsatz“ ist bei heutigen PCs falsch. Arbeitsspeicher und häufig auch Grafikkarte sowie eine primäre NVMe-SSD sind direkt mit der CPU verbunden. Zusätzliche PCIe-Steckplätze, USB-, SATA-, Netzwerk- oder Audiofunktionen können dagegen über den Chipsatz oder über separate Controller angebunden sein. Welche Verbindung tatsächlich genutzt wird, zeigt nur das Blockdiagramm des konkreten Mainboards beziehungsweise der Plattform.',
      ], bullets: [
        'Kompatibilität: CPU-Sockel, Prozessorgeneration, Chipsatz, Firmware und elektrische Auslegung müssen gemeinsam passen.',
        'Ausstattung: Der Chipsatz legt mögliche I/O-Ressourcen fest; der Mainboardhersteller entscheidet, welche davon auf dem Board herausgeführt werden.',
        'Bandbreite: Mehr vorhandene Anschlüsse bedeuten nicht, dass alle gleichzeitig ihre maximale Datenrate zur CPU erreichen.',
        'Funktionen: Übertaktung, RAID, Management- und Sicherheitsfunktionen sind an konkrete Chipsatz-, CPU- und Firmwarekombinationen gebunden.',
      ] },
      { heading: 'Vom TTL-Grab zur modernen Plattform', paragraphs: [
        'Bei frühen PC-Mainboards verteilten sich Logik- und Controllerfunktionen auf zahlreiche TTL-Bausteine in Dual-Inline-Gehäusen. Die dicht nebeneinander liegenden Chips führten zur anschaulichen Bezeichnung „TTL-Grab“. Festplattencontroller, Grafik und externe Schnittstellen befanden sich häufig auf eigenen Erweiterungskarten. Mit steigender Integrationsdichte wanderten immer mehr dieser Funktionen in wenige hochintegrierte Bausteine und schließlich teilweise in den Prozessor.',
        'Die drei folgenden Architekturmodelle sind Entwicklungsstufen und keine austauschbaren Bezeichnungen. Northbridge, Southbridge, MCH und ICH helfen beim Verständnis älterer Systeme. Bei aktuellen PCs muss dagegen zwischen direkt in der CPU enthaltenen Controllern und den zusätzlichen I/O-Ressourcen des Plattformcontrollers unterschieden werden.',
      ], image: { src: '/images/hardware/mainboard/chipsatz/chipsatz-entwicklung.svg', alt: 'Vergleich von klassischer Northbridge-Southbridge-Architektur, Hub-Architektur und moderner CPU-PCH-Plattform', caption: 'Die Architektur verschob zeitkritische Funktionen schrittweise in die CPU. Die gezeigten Verbindungen sind ein Funktionsmodell; Anzahl, Generation und Aufteilung der Lanes unterscheiden sich je nach Plattform.' } },
      { heading: 'Bridge-Architektur: Northbridge und Southbridge', paragraphs: [
        'In der klassischen Bridge-Architektur war die CPU über den Front-Side-Bus (FSB) mit der Northbridge verbunden. Diese steuerte den schnellen Datenverkehr zum Arbeitsspeicher und zur Grafikschnittstelle, zunächst PCI beziehungsweise AGP und später PCI Express. Außerdem verband sie die langsamere Southbridge mit dem System.',
        'Die Southbridge stellte Peripheriefunktionen bereit: PCI und teilweise ISA, Massenspeicheranschlüsse, USB, Audio, Firmwareanbindung sowie langsame Systembusse. Legacy-Schnittstellen wie COM, LPT, PS/2 oder das Diskettenlaufwerk wurden oft über einen Super-I/O-Baustein ergänzt. „Legacy“ bezeichnet hier ältere, aus Kompatibilitätsgründen weiter unterstützte Technik, nicht automatisch unbrauchbare Technik.',
      ], table: {
        headers: ['Baustein', 'Typische historische Aufgaben', 'Heutige Einordnung'],
        rows: [
          ['Northbridge', 'FSB zur CPU, Speichercontroller, AGP/PEG, Verbindung zur Southbridge', 'Als eigener Baustein im aktuellen Desktop-PC weitgehend verschwunden; Speichercontroller und CPU-nahe PCIe-Lanes sitzen überwiegend in der CPU.'],
          ['Southbridge', 'USB, SATA/ATA, PCI/ISA, Firmware, Audio und langsame Peripherie', 'Funktional zum Teil im heutigen PCH beziehungsweise Chipsatz und zum Teil in separaten Controllern wiederzufinden.'],
          ['Super-I/O', 'COM, LPT, PS/2, Diskettencontroller, Hardwareüberwachung', 'Kann weiterhin für Lüfter, Sensorik und einzelne langsame Schnittstellen vorhanden sein; über eSPI oder LPC angebunden.'],
        ],
      } },
      { heading: 'Hub-Architektur: MCH, ICH und Punkt-zu-Punkt-Verbindung', paragraphs: [
        'Bei Intels Hub-Architektur übernahm der Memory Controller Hub (MCH) die Rolle der Northbridge. Varianten mit integrierter Grafik wurden Graphics and Memory Controller Hub (GMCH) genannt. Der I/O Controller Hub (ICH) ersetzte funktional die Southbridge. Zwischen MCH und ICH lag nun eine dedizierte Hub-Verbindung statt eines gemeinsam genutzten PCI-Busses, wodurch der interne Engpass reduziert wurde.',
        'Der ICH bündelte unter anderem USB, ATA beziehungsweise SATA, PCI, Audio, Firmware- und Managementfunktionen. Traditionelle Anschlüsse konnten über LPC und einen Super-I/O-Controller weitergeführt werden. SMBus verband Verwaltungs- und Sensorkomponenten; Interruptleitungen signalisierten Ereignisse. Diese Architektur ist für Systeme der entsprechenden Generation korrekt, beschreibt aber keine moderne CPU-PCH-Plattform vollständig.',
      ], timeline: [
        { label: 'MCH / GMCH', text: 'Prozessor, Arbeitsspeicher und schnelle Grafikanbindung liefen im Memory Controller Hub zusammen; ein GMCH enthielt zusätzlich integrierte Grafik.' },
        { label: 'Hub Interface', text: 'Dedizierte Punkt-zu-Punkt-Verbindung zwischen den Controller-Hubs anstelle des PCI-Busses als interne Hauptverbindung.' },
        { label: 'ICH', text: 'I/O Controller Hub für Massenspeicher, USB, PCI, Audio, Firmware- und weitere Peripheriefunktionen.' },
        { label: 'LPC und Super-I/O', text: 'Low Pin Count führte ausgewählte Legacy- und Verwaltungsfunktionen mit deutlich weniger Signalleitungen als ISA weiter.' },
      ] },
      { heading: 'Moderne Architektur: CPU plus Plattformcontroller', paragraphs: [
        'Heute enthält die CPU typischerweise den Speichercontroller und direkte PCIe-Verbindungen. Je nach Prozessor können außerdem integrierte Grafik, Display-Ausgänge, USB4- beziehungsweise Thunderbolt-Funktionen oder weitere I/O-Blöcke enthalten sein. Der Chipsatz erweitert die Plattform um zusätzliche Anschlüsse und Controller. Bei Intel verbindet DMI den PCH mit der CPU; bei AMD-Plattformen wird eine PCIe-basierte Verbindung zwischen Prozessor und Chipsatz verwendet.',
        'Alle Geräte hinter dem Chipsatz teilen sich letztlich dessen Verbindung zur CPU. Das ist im Alltag häufig unproblematisch, weil nicht alle Geräte gleichzeitig Volllast erzeugen. Bei mehreren schnellen NVMe-SSDs, Hochgeschwindigkeitsnetzwerk, Capture-Karten und USB-Transfers kann die gemeinsame Anbindung jedoch relevant werden. CPU-direkte Lanes sind daher für besonders bandbreiten- oder latenzkritische Geräte meist vorzuziehen.',
      ], table: {
        headers: ['Direkt an der CPU - häufig', 'Über Chipsatz/PCH - häufig', 'Wichtiger Vorbehalt'],
        rows: [
          ['Arbeitsspeicherkanäle', 'Zusätzliche USB-Ports', 'Die tatsächliche Zuordnung ist pro CPU und Mainboard verschieden.'],
          ['Primärer PCIe-x16-Steckplatz', 'Zusätzliche PCIe-Steckplätze und Onboard-Controller', 'Mechanisches x16 sagt nichts über elektrische Lane-Zahl oder Herkunft der Lanes aus.'],
          ['Mindestens ein M.2-/NVMe-Pfad bei vielen Desktopplattformen', 'Weitere M.2-Slots und SATA-Ports', 'Bestückung kann Lanes teilen oder andere Ports deaktivieren.'],
          ['Integrierte Grafik und Display Engine, sofern vorhanden', 'Audio-, Netzwerk-, WLAN- oder Zusatzcontroller', 'Ein Controller kann auch direkt an CPU-PCIe oder USB angebunden sein.'],
        ],
      } },
      { heading: 'Lane-Sharing und gemeinsame Bandbreite richtig lesen', paragraphs: [
        'PCI-Express-Lanes sind Punkt-zu-Punkt-Verbindungen. Eine Plattform besitzt nur eine begrenzte Zahl davon. Mainboardhersteller können Lanes auf Steckplätze, M.2-Sockel und Onboard-Controller verteilen, umschalten oder multiplexen. Deshalb muss zwischen CPU-Lanes und Chipsatz-Lanes unterschieden werden. Die Summe aller beworbenen Anschlussraten kann größer sein als die Bandbreite der Verbindung zwischen Chipsatz und CPU.',
        'Ein Blockdiagramm zeigt die technische Topologie besser als eine reine Anschlussliste. Zusätzlich ist die Lane-Sharing-Tabelle im Handbuch wichtig: Sie nennt beispielsweise, ob ein zweiter M.2-Slot einen SATA-Port abschaltet, ob der Grafikkartensteckplatz von x16 auf x8 wechselt oder ob zwei Steckplätze nur alternativ nutzbar sind.',
      ], bullets: [
        'Zuerst ermitteln, ob ein Gerät direkt an der CPU oder hinter dem Chipsatz hängt.',
        'Elektrische Lane-Zahl, PCIe-Generation und gemeinsam genutzte Ressourcen prüfen.',
        'Vollduplex-Nutzdatenrate nicht mit der bloßen Symbolrate oder der Summe aller Ports verwechseln.',
        'Für Storage- oder Netzwerklast mehrere gleichzeitige Datenströme betrachten, nicht nur Einzelbenchmarks.',
        'Firmwareeinstellungen können Lane-Aufteilung, RAID-Modus und Portfreigaben verändern.',
      ] },
      { heading: 'Chipsatzwahl und Kompatibilität', paragraphs: [
        'Ein passender Sockel garantiert nicht, dass jede CPU auf jedem Mainboard funktioniert. Eine Plattform kann trotz identischem Sockel unterschiedliche Prozessorfamilien, Firmwarestände und elektrische Leistungsgrenzen besitzen. Maßgeblich sind die CPU-Supportliste des Mainboardherstellers und die dort genannte Mindest-Firmwareversion.',
        'Auch Arbeitsspeicher- und Übertaktungsfunktionen hängen nicht allein vom Chipsatz ab. Prozessor, Mainboard-Layout, Firmware und Speicherbestückung wirken zusammen. Herstellerangaben wie „bis zu“ beschreiben Maximalmöglichkeiten der Plattform; ein konkretes Board kann weniger Ports oder andere Aufteilungen umsetzen.',
      ], table: {
        headers: ['Prüfschritt', 'Frage'],
        rows: [
          ['1. Plattform', 'Passen Sockel, CPU-Generation und Chipsatzfamilie grundsätzlich zusammen?'],
          ['2. Supportliste', 'Ist die exakte Prozessorbezeichnung mit der vorhandenen Firmwareversion freigegeben?'],
          ['3. I/O-Bedarf', 'Genügen CPU- und Chipsatz-Lanes, M.2-, SATA-, USB- und Netzwerkanschlüsse für die geplante Ausstattung?'],
          ['4. Lane-Sharing', 'Welche Ports oder Steckplätze beeinflussen sich bei gleichzeitiger Belegung?'],
          ['5. Sonderfunktionen', 'Werden ECC, RAID, Overclocking, vPro/Manageability, USB4 oder mehrere GPUs tatsächlich unterstützt?'],
          ['6. Leistungsversorgung', 'Ist die Spannungsversorgung des Boards für die geplante CPU und Dauerlast ausgelegt?'],
        ],
      } },
      { heading: 'Typische Fehlannahmen', table: {
        headers: ['Fehlannahme', 'Korrekte Einordnung'],
        rows: [
          ['„Der Chipsatz bestimmt allein die PC-Leistung.“', 'Er beeinflusst Ausstattung und mögliche I/O-Pfade. CPU-, Speicher- und GPU-Leistung sowie Kühlung und Software sind eigenständige Faktoren.'],
          ['„Ein teurer Chipsatz macht den Prozessor automatisch schneller.“', 'Ohne eine konkret genutzte Funktion oder aufgehobene Begrenzung entsteht kein pauschaler Leistungsgewinn.'],
          ['„Alle M.2-Slots sind gleich schnell.“', 'Sie können unterschiedliche PCIe-Generationen, Lane-Zahlen und Anbindungen an CPU oder Chipsatz besitzen oder SATA statt PCIe unterstützen.'],
          ['„Jeder Anschluss erreicht gleichzeitig die beworbene Maximalrate.“', 'Mehrere Geräte können sich Controller, Lanes oder die Chipsatz-CPU-Verbindung teilen. Protokolloverhead reduziert zusätzlich die Nutzdatenrate.'],
          ['„Northbridge und Southbridge sitzen auf jedem Mainboard.“', 'Das gilt für ältere Architekturmodelle. Moderne Desktopplattformen integrieren die früheren Northbridge-Funktionen weitgehend in die CPU.'],
        ],
      } },
    ],
    notes: [
      'Die vollständige Entwicklung vom TTL-Grab über Bridge- und Hub-Architektur bis zur erweiterten Hub-Architektur wurde übernommen und in eine durchgängige Zeitleiste eingeordnet.',
      'Die pauschale Aussage, jeder Datenverkehr laufe über den Chipsatz, wurde korrigiert. Moderne CPUs enthalten Speichercontroller und wichtige PCIe-Verbindungen selbst.',
      'Northbridge, Southbridge, MCH, GMCH, ICH, FSB, Hub Interface, LPC, SMBus und Super-I/O bleiben enthalten, sind aber eindeutig als historische beziehungsweise ergänzende Begriffe gekennzeichnet.',
      'Das überholte feste Modell einzelner DMA- und Interrupt-Controller wird nicht erneut verallgemeinert; diese Funktionen wurden bereits in 5.1 modern eingeordnet.',
      'Neu ergänzt wurden CPU- und Chipsatz-Lanes, Lane-Sharing, gemeinsame Upstream-Bandbreite, heutige Intel-PCH- und AMD-Chipsatzmodelle sowie eine praxisnahe Kompatibilitätsprüfung.',
      'Die alten Blockgrafiken wurden durch eine einheitliche skalierbare Vergleichsgrafik ersetzt, die historische und moderne Architekturen klar trennt.',
    ],
    sources: [
      { label: 'Intel: 800 Series Platform Controller Hub - Überblick und I/O-Funktionen', url: 'https://edc.intel.com/content/www/us/en/design/products/platforms/details/arrow-lake-s/800-series-chipset-family-platform-controller-hub-pch-datasheet-volume/overview/' },
      { label: 'Intel: DMI-Konfiguration des 800 Series PCH', url: 'https://edc.intel.com/content/www/us/en/design/products/platforms/details/arrow-lake-s/800-series-chipset-family-platform-controller-hub-pch-datasheet-volume/dmi-configuration/' },
      { label: 'Intel: 800 Series Desktop-Chipsätze', url: 'https://www.intel.com/content/www/us/en/ark/products/series/237776/intel-800-series-desktop-chipsets.html' },
      { label: 'AMD: Socket-AM5-Chipsätze und bereitgestellte PCIe-, USB- und SATA-Ressourcen', url: 'https://www.amd.com/en/products/processors/chipsets/am5.html' },
      { label: 'PCI-SIG: PCI-Express-Spezifikationsübersicht', url: 'https://pcisig.com/specification-overview/pci-express-base' },
    ],
  },
  '6-hardware-prozessoren-6-1-schulung-prozessor-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Die Central Processing Unit (CPU) führt Maschinenbefehle aus und koordiniert zentrale Verarbeitungsabläufe. Moderne Prozessoren bestehen nicht nur aus einem Rechenwerk: Sie enthalten mehrere Kerne, eine mehrstufige Cache-Hierarchie, Speicher- und häufig PCIe-Controller, Einheiten für Ganzzahl-, Gleitkomma- und Vektoroperationen sowie Funktionen für Virtualisierung, Sicherheit und Energieverwaltung. Ihre reale Leistung ergibt sich aus dem Zusammenspiel von Architektur, Software, Takt, Speicherzugriffen, Leistungsgrenzen und Kühlung.',
    sections: [
      { heading: 'Prozessor, Mikroprozessor, CPU und Mikrocontroller', paragraphs: [
        'Ein Prozessor ist eine programmierbare digitale Verarbeitungseinheit. Als Mikroprozessor wird ein Prozessor bezeichnet, dessen zentrale Verarbeitungseinheiten in einem integrierten Schaltkreis beziehungsweise heute häufig in einem gemeinsamen Gehäuse aus mehreren Dies oder Chiplets realisiert sind. CPU bezeichnet im allgemeinen Sprachgebrauch den Hauptprozessor eines Computers. Daneben können GPUs, NPUs, Signalprozessoren, Netzwerkprozessoren und Controller eigenständige Aufgaben übernehmen.',
        'Ein Mikrocontroller kombiniert CPU-Kern, Programmspeicher, Arbeitsspeicher, Timer und digitale oder analoge Ein-/Ausgänge auf einem Baustein. Er steuert beispielsweise Sensoren, Maschinen oder Haushaltsgeräte und ist damit ein weitgehend vollständiges eingebettetes Computersystem. Ein System-on-Chip (SoC) integriert noch umfangreichere Funktionsgruppen wie CPU, GPU, NPU, Speichercontroller, Multimedia- und Funkblöcke. Die Grenzen der Begriffe überschneiden sich je nach Einsatzgebiet.',
      ], table: {
        headers: ['Begriff', 'Kennzeichen', 'Typische Verwendung'],
        rows: [
          ['CPU / Hauptprozessor', 'Allgemeine Befehlsverarbeitung und Steuerung; ein oder mehrere Kerne', 'Desktop, Notebook, Server, Smartphone, Embedded-System'],
          ['Mikroprozessor', 'Prozessor als hochintegrierter Baustein oder Mehrchip-Package', 'Allgemeiner technischer Oberbegriff für viele CPUs'],
          ['Mikrocontroller', 'CPU plus Speicher und Peripheriecontroller auf einem Chip', 'Steuerungen, Sensorik, IoT, Fahrzeuge, Maschinen'],
          ['SoC', 'Mehrere vollständige Subsysteme in einem Chip oder Package', 'Smartphones, kompakte PCs, Konsolen, Embedded-Systeme'],
          ['GPU / NPU / DSP', 'Spezialisierte Parallel- oder Signalverarbeitung', 'Grafik, KI, Audio, Video, wissenschaftliche Berechnungen'],
        ],
      } },
      { heading: 'Hersteller, Plattformen und Befehlssätze', paragraphs: [
        'Intel und AMD prägen den Markt für x86-64-Desktop-, Notebook- und Serverprozessoren. Arm-basierte Prozessoren sind in Smartphones, Embedded-Systemen und zunehmend auch in Notebooks und Servern verbreitet. Hinzu kommen unter anderem Apple, Qualcomm, IBM und Anbieter von RISC-V-Prozessoren. Arm ist dabei nicht einfach ein einzelner Prozessorhersteller, sondern stellt unter anderem Architekturen und Prozessorkern-Designs bereit, die von Lizenznehmern in eigene SoCs integriert werden können.',
        'Der Befehlssatz, die Instruction Set Architecture (ISA), beschreibt die für Software sichtbare Schnittstelle: Befehle, Register, Datentypen, Adressierung und Privilegienstufen. Die Mikroarchitektur beschreibt, wie ein konkreter Prozessor diese ISA intern umsetzt. Unterschiedliche Mikroarchitekturen können deshalb dieselben Programme ausführen, aber bei Leistung, Energiebedarf und interner Organisation stark voneinander abweichen. Die ausführliche Gegenüberstellung folgt in 6.2.',
      ] },
      { heading: 'Warum Taktfrequenz allein keine Leistung angibt', paragraphs: [
        'Die Taktfrequenz beschreibt, wie viele Taktzyklen pro Sekunde stattfinden. Sie sagt nicht, wie viele nützliche Befehle in jedem Zyklus abgeschlossen werden, wie lange Speicherzugriffe dauern oder wie gut ein Programm parallelisiert ist. Ein moderner Kern kann mehrere Mikrooperationen pro Takt bearbeiten, muss bei Datenabhängigkeiten, Fehlvorhersagen und Cache-Misses aber warten. Deshalb sind GHz-Werte nur innerhalb ähnlicher Architekturen und Betriebsbedingungen begrenzt vergleichbar.',
        'MIPS und FLOPS bleiben wichtige Begriffe, sind aber keine universellen Ranglisten. MIPS hängt stark vom Befehlssatz und der Art der Befehle ab. FLOPS misst Gleitkommaoperationen und ist nur für passende Rechenlasten aussagekräftig; theoretische Spitzenwerte werden in realen Anwendungen selten vollständig erreicht. Belastbare Vergleiche verwenden reproduzierbare Benchmarks, passende Datensätze und dieselben Systembedingungen.',
      ], table: {
        headers: ['Einflussgröße', 'Bedeutung für die reale Leistung'],
        rows: [
          ['Taktfrequenz', 'Zyklen pro Sekunde; dynamisch und abhängig von Last, Temperatur, Strom- und Leistungsgrenzen.'],
          ['IPC', 'Instructions per Cycle; abhängig von Mikroarchitektur und konkretem Programm.'],
          ['Kerne und Threads', 'Erhöhen Durchsatz nur, wenn ausreichend unabhängige Arbeit vorhanden ist.'],
          ['Cache und Speicher', 'Trefferquote, Latenz und Bandbreite entscheiden, wie oft Ausführungseinheiten auf Daten warten.'],
          ['Befehlssatzerweiterungen', 'SIMD-, Kryptografie- oder Matrixbefehle beschleunigen geeignete und entsprechend programmierte Software.'],
          ['Power und Kühlung', 'Bestimmen, wie lange hohe Frequenzen gehalten werden können; kurze und dauerhafte Leistung unterscheiden sich.'],
          ['Benchmark', 'Muss zur vorgesehenen Arbeitslast passen; ein einzelner Wert bildet nicht alle Anwendungen ab.'],
        ],
      } },
      { heading: 'Takt, Multiplikator und dynamischer Boost', paragraphs: [
        'Ein Referenztakt wird intern über Taktgeneratoren und Phase-Locked Loops (PLL) vervielfacht. Das vereinfachte Rechenschema lautet Taktfrequenz = Referenztakt × Multiplikator. Bei 100 MHz Referenztakt und Multiplikator 40 ergeben sich 4,0 GHz. Moderne Prozessoren verwenden jedoch nicht einen festen Takt für das gesamte Package, sondern regeln Kerne und Funktionsblöcke abhängig von Last und Betriebsgrenzen separat.',
        'Der Basistakt ist kein garantierter Dauertakt jeder Anwendung und der maximale Boost-Takt gilt typischerweise nur unter bestimmten Bedingungen. Anzahl aktiver Kerne, Befehlstyp, Leistungsaufnahme, Strom, Temperatur, Kühlung und Firmwareeinstellungen begrenzen den erreichbaren Takt. Übertaktung verändert Spezifikationen und kann Stabilität, Energieverbrauch, Lebensdauer und Garantie beeinflussen.',
      ], formulas: [
        { label: 'Vereinfachte Taktberechnung', formula: 'f_CPU = f_Referenz × Multiplikator', example: ['Referenztakt: 100 MHz', 'Multiplikator: 40', '100 MHz × 40 = 4.000 MHz = 4,0 GHz'] },
      ] },
      { heading: 'Mehrkernprozessoren, SMT und hybride Kerne', paragraphs: [
        'Mehrkernprozessoren enthalten mehrere physische CPU-Kerne. Betriebssysteme können dadurch mehrere Threads gleichzeitig ausführen. Browser, Entwicklungsumgebungen, virtuelle Maschinen, Compiler, Rendering, Datenbanken und Hintergrunddienste profitieren heute regelmäßig von mehr als zwei Kernen. Der Geschwindigkeitsgewinn bleibt dennoch durch serielle Programmteile, Synchronisation, Speicherbandbreite und Aufgabenverteilung begrenzt.',
        'Simultaneous Multithreading (SMT), bei Intel häufig Hyper-Threading genannt, lässt einen physischen Kern mehrere Hardwarethreads verwalten. Diese teilen sich Ausführungseinheiten und andere Ressourcen; zwei Threads entsprechen daher nicht zwei vollständigen Kernen. Hybride Prozessoren kombinieren unterschiedlich ausgelegte Kerne, beispielsweise leistungsorientierte und effizienzorientierte Kerne. Das Betriebssystem muss Threads passend planen und Eigenschaften der jeweiligen Plattform berücksichtigen.',
      ], table: {
        headers: ['Begriff', 'Nicht verwechseln mit', 'Praxis'],
        rows: [
          ['Physischer Kern', 'Hardwarethread', 'Besitzt eigene zentrale Ausführungsressourcen und meist private Cache-Anteile.'],
          ['Hardwarethread / logischer Prozessor', 'Vollständigem zusätzlichen Kern', 'Nutzt freie Ressourcen eines Kerns und erhöht häufig den Durchsatz.'],
          ['Softwarethread', 'Prozess', 'Vom Betriebssystem planbarer Ausführungsstrang innerhalb eines Prozesses.'],
          ['Hybride Kerne', 'Einfach nur verschiedenen Taktraten', 'Können unterschiedliche Mikroarchitektur, Leistung und Energieeffizienz besitzen.'],
        ],
      } },
      { heading: 'Vom Befehl zum Ergebnis', paragraphs: [
        'Das klassische Modell Fetch - Decode - Execute bleibt als Grundprinzip gültig. Der Befehlszähler verweist auf den nächsten Programmabschnitt. Befehle werden aus dem Speicher beziehungsweise Cache geholt, decodiert, mit Operanden versorgt, ausgeführt und ihre Ergebnisse architektonisch sichtbar gemacht. Moderne Hochleistungsprozessoren überlappen viele dieser Schritte und bearbeiten zahlreiche Befehle gleichzeitig.',
        'Out-of-Order-Ausführung lässt unabhängige Operationen vorziehen, wenn frühere Befehle beispielsweise auf Daten warten. Registerumbenennung verhindert falsche Abhängigkeiten; Sprungvorhersage und spekulative Ausführung halten die Pipeline gefüllt. Ergebnisse werden anschließend in der korrekten Programmreihenfolge abgeschlossen. Bei einer Fehlvorhersage müssen spekulative Arbeiten verworfen werden, was Zeit und Energie kostet.',
      ], image: { src: '/images/hardware/prozessor/cpu-befehlsweg.svg', alt: 'Blockdiagramm eines modernen Prozessorkerns mit Frontend, Scheduler, Ausführungseinheiten, Register, Cache, MMU und geordnetem Abschluss', caption: 'Vereinfachter Befehlsweg eines modernen Kerns. Mehrere Befehle befinden sich gleichzeitig in unterschiedlichen Stufen; genaue Breite und Organisation unterscheiden sich je nach Mikroarchitektur.' } },
      { heading: 'Steuerwerk, Rechenwerke und Register', paragraphs: [
        'Das Steuerwerk koordiniert Befehlsbereitstellung, Decodierung und Ausführung. Ein heutiger Kern enthält mehrere spezialisierte Ausführungseinheiten statt nur einer ALU. Ganzzahl-ALUs bearbeiten arithmetische und logische Operationen, Load/Store-Einheiten führen Speicherzugriffe aus und FPU-/Vektoreinheiten verarbeiten Gleitkomma- sowie SIMD-Operationen. Verzweigungseinheiten berechnen Sprungziele und Bedingungen.',
        'Register sind der schnellste direkt von Befehlen verwendete Speicher. Dazu zählen allgemeine Register, Vektorregister, Statusinformationen und der Instruction Pointer beziehungsweise Program Counter. Der historische Akkumulator war in frühen Architekturen besonders zentral; moderne ISAs verwenden meist zahlreiche Register. Flags halten unter anderem Ergebnisse von Vergleichen, Überläufen oder Nullresultaten fest.',
      ], bullets: [
        'ALU: Ganzzahlarithmetik, Vergleiche, Schiebe- und logische Operationen.',
        'FPU: Gleitkommarechnung; heute üblicherweise fest in allgemeine CPUs integriert.',
        'SIMD-/Vektoreinheit: verarbeitet mehrere Datenelemente mit einem Befehl.',
        'Load/Store: berechnet Speicheradressen und bewegt Daten zwischen Registern und Cache.',
        'Branch Unit: verarbeitet Verzweigungen und arbeitet mit der Sprungvorhersage zusammen.',
        'NPU-/Matrixeinheiten: optionale Beschleuniger für geeignete KI- und Matrixoperationen; nicht Bestandteil jeder CPU.',
      ] },
      { heading: 'Cache-Hierarchie und Speicherzugriffe', paragraphs: [
        'Register sind extrem schnell, aber sehr klein. Cache-Speicher hält häufig benötigte Befehle und Daten näher an den Kernen. L1 ist meist in Befehls- und Datencache getrennt und besonders klein sowie schnell. L2 ist größer und häufig einem Kern zugeordnet. L3 beziehungsweise Last-Level-Cache ist größer und kann von mehreren Kernen geteilt werden. Konkrete Größen, Exklusivität und Topologie unterscheiden sich stark.',
        'Bei einem Cache-Treffer stehen Daten schnell bereit. Bei einem Cache-Miss muss die nächste Ebene oder der Arbeitsspeicher angefragt werden. Prefetcher versuchen Zugriffe vorherzusehen. In Mehrkernsystemen sorgen Kohärenzprotokolle dafür, dass Kerne eine konsistente Sicht auf gemeinsam verwendete Speicherbereiche erhalten. Ein größerer Cache verbessert nicht jede Anwendung; Zugriffsmuster, Latenz und Bandbreite sind entscheidend.',
      ], table: {
        headers: ['Ebene', 'Typische Eigenschaft', 'Aufgabe'],
        rows: [
          ['Register', 'Wenige, direkt durch Befehle adressiert', 'Operanden, Adressen und Zwischenergebnisse.'],
          ['L1', 'Kleinste und schnellste Cache-Ebene', 'Sehr kurzfristig benötigte Befehle und Daten.'],
          ['L2', 'Größer, etwas höhere Latenz', 'Puffert Arbeitssätze eines Kerns oder Kernclusters.'],
          ['L3 / LLC', 'Noch größer, oft geteilt', 'Reduziert Zugriffe auf den Arbeitsspeicher und unterstützt Datenaustausch.'],
          ['RAM', 'Deutlich größer, aber höhere Latenz', 'Aktive Programme und Daten des Systems.'],
        ],
      } },
      { heading: 'MMU, virtueller Speicher und Speicherschutz', paragraphs: [
        'Die Memory Management Unit (MMU) übersetzt virtuelle in physische Adressen und prüft Zugriffsrechte. Seitentabellen werden vom Betriebssystem verwaltet; Translation Lookaside Buffers (TLBs) cachen bereits verwendete Übersetzungen. Dadurch erhält jeder Prozess einen eigenen virtuellen Adressraum, während das Betriebssystem Speicher flexibel zuordnen, teilen oder auslagern kann.',
        'NX beziehungsweise XD markiert Speicherseiten als nicht ausführbar und ist eine Grundlage der Data Execution Prevention. Die Funktion verhindert nicht allein alle Buffer-Overflow-Angriffe, erschwert aber das direkte Ausführen eingeschleuster Daten. Moderne Schutzkonzepte kombinieren Seitenrechte mit Adressraumrandomisierung, Privilegienstufen, Kontrollfluss-Schutz und regelmäßigen Software- sowie Firmwareupdates.',
      ] },
      { heading: 'Hardwarebeschleunigung und Virtualisierung', paragraphs: [
        'Hardwarebeschleunigung ist heute weit verbreitet. GPUs rendern Grafik und führen parallele Berechnungen aus; Videoeinheiten codieren und decodieren Medienformate; AES- und SHA-Befehle beschleunigen Kryptografie; NPUs und Matrixeinheiten bearbeiten geeignete KI-Modelle. Software benötigt passende Bibliotheken, Treiber und Codepfade und muss einen sicheren Fallback besitzen, wenn eine Funktion fehlt.',
        'CPU-Virtualisierungserweiterungen unterstützen Hypervisoren beim Trennen und Ausführen virtueller Maschinen. Zweite Ebenen der Adressübersetzung reduzieren den Verwaltungsaufwand für Gastspeicher. IOMMU-Technik wie Intel VT-d oder AMD-Vi übersetzt und isoliert Gerätezugriffe, was für sichere Gerätezuweisung wichtig ist. Hardwareunterstützung allein ersetzt weder Hypervisor noch Betriebssystemkonfiguration.',
      ], table: {
        headers: ['Beschleunigung', 'Beispiel', 'Voraussetzung'],
        rows: [
          ['SIMD / Vektor', 'Bildverarbeitung, Kompression, wissenschaftliche Berechnung', 'Passender Code oder optimierte Bibliothek und unterstützte ISA-Erweiterung.'],
          ['Kryptografie', 'AES, Hashfunktionen, TLS, Laufwerksverschlüsselung', 'Software nutzt die Hardwarebefehle korrekt und sicher.'],
          ['Medienblöcke', 'H.264/H.265/AV1-Decoding oder -Encoding', 'Unterstützter Codec, Profil, Treiber und Anwendung.'],
          ['GPU / NPU', 'Grafik, Machine Learning, Matrixoperationen', 'Geeignetes Modell, Laufzeitumgebung, Treiber und Speicherbudget.'],
          ['Virtualisierung', 'Virtuelle Maschinen und Gerätezuweisung', 'CPU-, Firmware-, Hypervisor- und gegebenenfalls IOMMU-Unterstützung.'],
        ],
      } },
      { heading: 'Fertigungsprozess, Chiplets und Energie', paragraphs: [
        'Herstellerbezeichnungen wie 7 nm, 5 nm oder 3 nm sind heute Prozessknoten-Namen und kein verlässliches direktes Maß einer einzelnen Leiterbahnbreite oder Transistorabmessung. Unterschiedliche Foundries können gleich benannte Knoten nicht unmittelbar vergleichen. Aussagekräftiger sind Messwerte des fertigen Produkts: Leistung in konkreten Anwendungen, Leistungsaufnahme, Temperatur, Fläche und Effizienz.',
        'Ein Prozessor kann monolithisch auf einem Die gefertigt oder aus mehreren Chiplets aufgebaut sein. Chiplets erlauben, Rechenkerne, I/O-Die und Cache in geeigneten Fertigungsprozessen zu kombinieren. Interconnect, Packaging und Speicheranbindung werden dadurch selbst zu wichtigen Teilen der Architektur. Leckströme und dynamische Schaltverluste erzeugen Wärme; Power-Gating, Clock-Gating, Spannungsregelung und Schlafzustände reduzieren den Verbrauch.',
      ] },
      { heading: 'Stepping, Errata, Microcode und Sicherheit', paragraphs: [
        'Prozessoren können Hardwarefehler besitzen. Hersteller dokumentieren bekannte Abweichungen als Errata. Ein neues Stepping bezeichnet eine überarbeitete physische Revision. Manche Fehler lassen sich durch Firmware, Betriebssystem, Compiler oder Microcode umgehen; andere erfordern eine neue Siliziumrevision oder den Austausch betroffener Produkte.',
        'Microcode-Updates verändern interne Abläufe bestimmter bereits vorgesehener Befehle und können Fehler sowie Sicherheitsprobleme entschärfen. Sie können eine CPU jedoch nicht beliebig um neue Hardwareeinheiten oder vollständige Befehlssätze erweitern. Updates werden häufig über UEFI-Firmware und zusätzlich beim Betriebssystemstart geladen. Nach öffentlich bekannten Seitenkanalproblemen gehören CPU-Microcode, Firmware und Betriebssystemupdates zur regulären Systemsicherheit.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Codename', 'Entwicklungs- oder Familienname; nicht immer eindeutig und kein Ersatz für die genaue Modellnummer.'],
          ['Stepping / Revision', 'Physischer Versionsstand eines Prozessordesigns.'],
          ['Erratum', 'Dokumentierte Abweichung vom vorgesehenen Verhalten.'],
          ['Microcode', 'Interne Steuerung komplexer Abläufe; aktualisierbar innerhalb der vorgesehenen Hardwaremöglichkeiten.'],
          ['Mitigation', 'Software- oder Firmwaregegenmaßnahme, die Sicherheit erhöhen, aber Leistung oder Funktionen beeinflussen kann.'],
        ],
      } },
      { heading: 'Sockel, Kühlung und Prozessorauswahl', paragraphs: [
        'Desktop-CPUs werden häufig in LGA- oder PGA-Sockeln montiert; viele Notebook-, Smartphone- und Embedded-Prozessoren sind fest verlötet. Derselbe Sockel garantiert keine vollständige Kompatibilität. Chipsatz, Firmwareversion, elektrische Leistungsgrenzen, RAM-Unterstützung und Herstellerfreigabe müssen passen. Eine neue Prozessorgeneration benötigt nicht zwangsläufig einen neuen Sockel, und derselbe Sockel kann mehrere technisch getrennte Plattformgenerationen umfassen.',
        'Für die Auswahl zählt die vorgesehene Arbeitslast: hohe Einzelthreadleistung, viele Kerne, große Caches, integrierte Grafik, Medienblöcke, NPU, ECC, Virtualisierung oder bestimmte PCIe-Ressourcen. Kühler, Gehäusebelüftung und Mainboard-Spannungsversorgung müssen Dauerlast bewältigen. TDP- oder Base-Power-Angaben sind herstellerspezifische Planungswerte und nicht automatisch die höchste reale Leistungsaufnahme.',
      ], bullets: [
        'Exakte CPU-Supportliste und erforderliche UEFI-Version des Mainboards prüfen.',
        'Kern-, Thread- und Cache-Ausstattung anhand realer Arbeitslast bewerten.',
        'Integrierte Grafik ist nicht bei jeder Desktop-CPU vorhanden oder aktiv; Modellangaben prüfen.',
        'Speichertyp, Kanäle, ECC-Fähigkeit und maximale Kapazität mit CPU und Mainboard abgleichen.',
        'Kühlerfreigabe, Montagekit, Package-Leistungsgrenzen und Gehäusehöhe kontrollieren.',
        'Anwendungsnahe Benchmarks aus mehreren unabhängigen Tests verwenden und Energiebedarf mitbewerten.',
      ] },
      { heading: 'Maschinensprache, Assembler und Compiler', paragraphs: [
        'Ein Prozessor führt codierte Maschinenbefehle aus. Assembler verwendet menschenlesbare Mnemonics, die ein Assemblerprogramm in Maschinencode übersetzt. Höhere Programmiersprachen werden je nach Laufzeitmodell kompiliert, interpretiert oder Just-in-Time übersetzt. Ein Compiler kann Optimierungen, Vektorisierung und Zielvarianten für unterschiedliche Prozessorfunktionen erzeugen.',
        'Grundlegende Befehlsgruppen sind arithmetische und logische Operationen, Datenübertragung, Vergleiche, Sprünge, Unterprogrammaufrufe, atomare Operationen und Systembefehle. Moderne ISAs ergänzen Vektor-, Kryptografie-, Virtualisierungs- und spezielle Matrixfunktionen. Die interne Decodierung kann einen sichtbaren Maschinenbefehl in mehrere Mikrooperationen zerlegen.',
      ] },
    ],
    notes: [
      'Alle Themen der Ausgangsunterlage wurden übernommen: Grundbegriffe, Hersteller, Takt, Multiplikator, Stepping, Hardwarebeschleunigung, Virtualisierung, Parallelisierung, Multicore, Fertigung, MIPS/FLOPS, Leckstrom, NX, Pipeline, In-/Out-of-Order, Sockel, Steuerwerk, ALU, Register, Cache, MMU, FPU, Befehlsausführung und Programmierung.',
      'Die Aussage, mehr als zwei Kerne hätten bei normaler Nutzung kaum Bedeutung, wurde durch eine heutige Einordnung von Mehrkernsoftware, SMT und hybriden Kernen ersetzt.',
      'Hardwarebeschleunigung wird nicht mehr als Ausnahme dargestellt, sondern mit GPU-, Medien-, Kryptografie-, NPU- und Virtualisierungsbeispielen erklärt.',
      'Die pauschale Aussage, Speichercontroller und Grafikausgabe seien Bestandteil jedes Desktopprozessors, wurde korrigiert; die konkrete Ausstattung ist modellabhängig.',
      'Nanometerangaben wurden von der überholten Gleichsetzung mit einer konkreten Leiterbahnbreite getrennt und als Prozessknoten-Bezeichnungen eingeordnet.',
      'MIPS, FLOPS und GHz bleiben enthalten, werden aber nicht mehr als universelle Leistungsrangliste verwendet.',
      'Microcode wird korrekt als begrenzte interne Aktualisierung beschrieben und nicht als Möglichkeit, beliebige neue Hardwarebefehle nachzurüsten.',
      'Die klassische Befehlsfolge wurde um Sprungvorhersage, Registerumbenennung, Out-of-Order-Ausführung, geordneten Abschluss, TLB und Cache-Kohärenz ergänzt.',
    ],
    sources: [
      { label: 'Intel: Prozessortechniken - Turbo Boost, Hyper-Threading, Virtualisierung und Speichercontroller', url: 'https://www.intel.com/content/www/us/en/support/articles/000006513/processors.html' },
      { label: 'Intel: Performance Hybrid Architecture mit Performance- und Efficient-Cores', url: 'https://www.intel.com/content/www/us/en/products/platforms/details/alder-lake-s.html' },
      { label: 'AMD: Zen-Core- und Chiplet-Architektur', url: 'https://www.amd.com/en/technologies/zen-core.html' },
      { label: 'AMD: EPYC-Architektur mit Core Complex Dies und I/O Die', url: 'https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/tuning-guides/58015-epyc-9004-tg-architecture-overview.pdf' },
      { label: 'AMD: Chiplet Ecosystem - Speicher, Kohärenz und Power Management', url: 'https://www.amd.com/content/dam/amd/en/documents/solutions/technologies/chiplet-architecture-white-paper.pdf' },
      { label: 'SPEC: herstellerunabhängige Benchmark-Suiten', url: 'https://www.spec.org/' },
    ],
  },
  '6-hardware-prozessoren-6-2-prozessorarchitekturen-neu-odt': {
    reviewedOn: '24. Juli 2026',
    intro: 'Eine Prozessorarchitektur beschreibt die für Software sichtbare Schnittstelle eines Prozessors: Befehle, Register, Datentypen, Adressierung, Speichermodell und Privilegienstufen. Dieselbe Instruction Set Architecture (ISA) kann durch sehr unterschiedliche Mikroarchitekturen umgesetzt werden. x86-64, Arm und RISC-V sind deshalb zunächst Softwareverträge - keine direkte Aussage über Takt, Leistungsaufnahme oder inneren Aufbau eines konkreten Chips.',
    sections: [
      { heading: 'Drei Ebenen auseinanderhalten', paragraphs: [
        'Die Begriffe ISA, Mikroarchitektur und SoC werden häufig vermischt. Die ISA legt fest, welchen Maschinencode Software verwenden darf. Die Mikroarchitektur entscheidet, wie ein Kern diese Befehle intern mit Pipeline, Caches, Ausführungseinheiten und Sprungvorhersage verarbeitet. Ein SoC oder Prozessor-Package kombiniert anschließend einen oder mehrere Kerne mit Speichercontrollern, Grafik, I/O, Beschleunigern und weiteren Funktionsblöcken.',
        'Kompatibler Maschinencode setzt nicht automatisch identische Leistung voraus. Zwei Prozessoren können dieselbe ISA unterstützen, aber unterschiedliche Befehlserweiterungen, Kernzahlen, Cachegrößen und Leistungsgrenzen besitzen. Umgekehrt kann Quellcode für verschiedene ISAs neu übersetzt werden, wenn Betriebssystem, Compiler und Bibliotheken das jeweilige Ziel unterstützen.',
      ], table: {
        headers: ['Ebene', 'Beschreibt', 'Beispiel'],
        rows: [
          ['ISA / Befehlssatzarchitektur', 'Befehle, Register, Adressierung, Ausnahme- und Speichermodell', 'x86-64, Armv9-A, RV64GC'],
          ['Mikroarchitektur', 'Interne Umsetzung mit Pipeline, Caches und Ausführungseinheiten', 'Unterschiedliche Kerndesigns für dieselbe ISA'],
          ['Prozessor / SoC / Package', 'Konkretes Produkt mit Kernen, I/O, Grafik und Beschleunigern', 'Desktop-CPU, Smartphone-SoC, Serverprozessor'],
          ['ABI', 'Binäre Regeln für Aufrufkonvention, Datentypen und Betriebssystemgrenzen', 'Legt fest, wie übersetzte Programme und Bibliotheken zusammenarbeiten'],
        ],
      } },
      { heading: 'Was 32 Bit und 64 Bit tatsächlich bedeuten', paragraphs: [
        'Die Bitangabe kann sich auf mehrere Eigenschaften beziehen: Breite der allgemeinen Register, Größe virtueller Adressen, unterstützte Datentypen oder Breite einzelner Rechenwerke. Bei einer 32-Bit-Adresse ergeben sich rechnerisch 2³² unterschiedliche Byteadressen, also 4 GiB Adressraum. Das ist nicht automatisch identisch mit nutzbarem Arbeitsspeicher: Gerätebereiche, Betriebssystemaufteilung und Erweiterungen wie PAE beeinflussen die praktische Nutzung.',
        'Eine 64-Bit-ISA bedeutet nicht, dass heutige Prozessoren alle 64 Adressbits physisch implementieren oder 16 EiB RAM ansprechen. Virtuelle und physische Adressbreiten sind begrenzt und modellabhängig. Der Wechsel zu 64 Bit brachte bei x86-64 zusätzlich mehr allgemeine Register, neue Betriebsmodi und modernisierte Aufrufkonventionen. Ein 64-Bit-Betriebssystem und passende Treiber sind nötig, damit 64-Bit-Anwendungen die Architektur vollständig nutzen.',
      ], table: {
        headers: ['Größe', 'Rechnung', 'Ergebnis'],
        rows: [
          ['32-Bit-Adressraum', '2³² Byte', '4 GiB theoretischer linearer Adressraum'],
          ['64-Bit-Adressraum', '2⁶⁴ Byte', '16 EiB theoretisch; reale CPUs implementieren weniger Adressbits'],
          ['Registerbreite', 'Breite eines allgemeinen Registers', 'Nicht automatisch gleich Bus-, Cache- oder Vektorbreite'],
          ['Vektorbreite', 'Mehrere Datenelemente pro Befehl', 'Kann 128, 256, 512 Bit oder skalierbar sein, unabhängig von „64-Bit-CPU“'],
        ],
      } },
      { heading: 'Architekturfamilien im Überblick', paragraphs: [
        'Die folgende Grafik ordnet die behandelten Familien ein. IA-64 ist bewusst als historischer Sonderweg dargestellt. x86-64, Arm und RISC-V werden aktiv weiterentwickelt, unterscheiden sich jedoch bei Lizenzmodell, Kompatibilitätsgeschichte und Erweiterungsstruktur. Keine der Spalten beschreibt automatisch ein vollständiges Produkt.',
      ], image: { src: '/images/hardware/prozessor/isa-architekturen-vergleich.svg', alt: 'Vergleich von x86-64, IA-64, Arm und RISC-V nach Herkunft, Befehlssatzprinzip, Kompatibilität und heutiger Einordnung', caption: 'Architekturen im Vergleich: Die ISA legt den Softwarevertrag fest. Mikroarchitektur, Fertigung und SoC-Ausstattung bestimmen die konkrete Umsetzung.' } },
      { heading: 'IA-32, x86 und x86-64', paragraphs: [
        'IA-32 bezeichnet Intels 32-Bit-x86-Architektur, die mit dem 80386 eingeführt wurde. x86 entwickelte sich aus den 16-Bit-Vorgängern und bewahrte umfangreiche Abwärtskompatibilität. Dieser Softwarebestand und die große Auswahl kompatibler Betriebssysteme, Anwendungen und Hardware wurden zum entscheidenden Erfolgsfaktor. Die Kompatibilität ist dennoch nicht grenzenlos: Betriebsmodus, Betriebssystem, Treiber, Befehlserweiterungen und alte Hardwareannahmen können Programme begrenzen.',
        'AMD64 erweiterte x86 auf 64 Bit und fügte unter anderem zusätzliche allgemeine Register sowie einen 64-Bit-Modus hinzu. Intel implementierte eine kompatible Variante, die heute Intel 64 genannt wird. Der gemeinsame Oberbegriff x86-64 beziehungsweise x64 ist daher treffender als die Gleichsetzung mit einem einzelnen Hersteller. 32-Bit-Anwendungen können auf vielen x86-64-Systemen über Kompatibilitätsmechanismen laufen; Betriebssysteme können diese Unterstützung jedoch einschränken oder entfernen.',
      ], table: {
        headers: ['Bezeichnung', 'Einordnung'],
        rows: [
          ['x86', 'Historische Prozessor- und ISA-Familie mit Wurzeln im Intel 8086.'],
          ['IA-32', '32-Bit-Erweiterung der x86-Architektur ab dem 80386.'],
          ['AMD64', 'Von AMD eingeführte 64-Bit-Erweiterung von x86.'],
          ['Intel 64', 'Intels zu AMD64 weitgehend kompatible x86-64-Implementierung.'],
          ['x86-64 / x64', 'Herstellerübergreifender Sammelbegriff für die heutige 64-Bit-x86-Plattform.'],
        ],
      } },
      { heading: 'IA-64 und EPIC - der historische Itanium-Weg', paragraphs: [
        'IA-64 war eine eigenständige 64-Bit-Architektur von Intel und HP für Itanium-Systeme und keine 64-Bit-Erweiterung von x86. Ihr EPIC-Konzept - Explicitly Parallel Instruction Computing - ließ den Compiler unabhängige Operationen in Bündeln kennzeichnen. Prädikation sollte Verzweigungen reduzieren, Spekulation Latenzen überdecken und eine große Registermenge parallele Arbeit bereitstellen.',
        'Das Konzept war stark von Compilerqualität und planbarer Parallelität abhängig. Dynamische Laufzeiteffekte wie Cache-Misses und schwer vorhersagbare Abhängigkeiten begrenzten statische Planung. x86-Kompatibilität war langsamer und komplexer als native Ausführung. Intel stellte die letzten Itanium-9700-Produkte ein; der letzte reguläre Auslieferungstermin war laut Produktabkündigung der 29. Juli 2021. IA-64 ist deshalb heute historisch relevant, aber keine aktuelle allgemeine Plattformempfehlung.',
      ], table: {
        headers: ['EPIC-Merkmal', 'Idee', 'Grenze'],
        rows: [
          ['Instruktionsbündel', 'Compiler markiert parallel ausführbare Operationen', 'Laufzeitverhalten ist nicht vollständig vorhersagbar.'],
          ['Prädikation', 'Bedingte Operationen vermeiden manche Sprünge', 'Nicht jeder Kontrollfluss lässt sich effizient prädizieren.'],
          ['Spekulation', 'Arbeit wird vorgezogen, bevor alle Bedingungen feststehen', 'Fehlspekulation verbraucht Ressourcen und muss verworfen werden.'],
          ['Viele Register', 'Mehr Zwischenwerte und parallele Operationen', 'Größere Zustände und Komplexität lösen nicht jedes Datenabhängigkeitsproblem.'],
        ],
      } },
      { heading: 'CISC und RISC - nützliche Herkunft, unscharfe Gegenwart', paragraphs: [
        'CISC steht für Complex Instruction Set Computing, RISC für Reduced Instruction Set Computing. Klassisch besitzen CISC-ISAs viele unterschiedlich lange, leistungsfähige Befehle und Adressierungsarten. RISC-ISAs setzen eher auf regelmäßige Codierung, viele Register sowie ein Load/Store-Modell, bei dem Rechenbefehle überwiegend auf Registern arbeiten. Diese Merkmale erklären die historische Entwicklung, bilden aber keine einfache Leistungsrangliste.',
        'Moderne x86-Kerne decodieren viele sichtbare Befehle in interne Mikrooperationen und führen sie parallel sowie Out-of-Order aus. Moderne Arm- und RISC-V-Kerne können ebenfalls breit, spekulativ und komplex aufgebaut sein und besitzen zahlreiche Erweiterungen. Aussagen wie „CISC braucht immer vier bis zehn Takte“ oder „RISC führt jeden Befehl in einem Takt aus“ sind daher falsch. Leistung entsteht aus Mikroarchitektur, Software, Speicherhierarchie und Leistungsbudget - nicht aus dem Etikett allein.',
      ], table: {
        headers: ['Klassisches Merkmal', 'CISC-Tendenz', 'RISC-Tendenz', 'Heutige Realität'],
        rows: [
          ['Befehlslänge', 'Oft variabel', 'Oft regelmäßig', 'Komprimierte und variable Formate existieren in mehreren Familien.'],
          ['Speicheroperanden', 'Viele Befehle können Speicher einbeziehen', 'Typisch Load/Store', 'Interne Mikrooperationen und Caches entkoppeln sichtbare ISA und Ausführung.'],
          ['Decodierung', 'Tendenziell aufwendiger', 'Tendenziell einfacher', 'Frontend-Breite, µOp-Cache und Vorhersage sind ebenso wichtig.'],
          ['Komplexität', 'Traditionell stärker im Prozessor', 'Traditionell stärker im Compiler', 'Beide Seiten sind heute hochkomplex.'],
        ],
      } },
      { heading: 'Arm-Architektur und Lizenzmodell', paragraphs: [
        'Arm entwickelt eine RISC-basierte Architektur und bietet Prozessor-IP wie Cortex, Neoverse und weitere Systembausteine zur Lizenzierung an. Partner können fertige Arm-Kerndesigns integrieren oder mit einer Architekturlizenz eigene kompatible Mikroarchitekturen entwickeln. Arm fertigt daher nicht pauschal die Endchips aller Geräte und ein Arm-Kern ist nicht automatisch ein vollständiges SoC.',
        'Die Profile trennen Einsatzgebiete: A-Profile für komplexe Betriebssysteme und hohe Anwendungsleistung, R-Profile für Echtzeitaufgaben und M-Profile für Mikrocontroller. Armv9-A führt die A-Profile-Entwicklung fort und ergänzt unter anderem SVE2 sowie Sicherheitsfunktionen. Arm-basierte Systeme reichen heute von Mikrocontrollern und Smartphones über PCs bis zu Servern und Supercomputern; „wenig Rechenleistung und wenige Schnittstellen“ ist keine allgemeingültige Einordnung mehr.',
      ], table: {
        headers: ['Profil', 'Schwerpunkt', 'Typische Systeme'],
        rows: [
          ['A-Profile', 'Anwendungsprozessoren, virtuelle Speicherverwaltung, umfangreiche Betriebssysteme', 'Smartphones, PCs, Server, Netzwerkgeräte'],
          ['R-Profile', 'Deterministische Echtzeit und funktionale Anforderungen', 'Fahrzeuge, Storage, Industrie- und Sicherheitssteuerungen'],
          ['M-Profile', 'Kleine energieeffiziente Mikrocontroller', 'Sensoren, IoT, Motorsteuerung, Embedded-Geräte'],
        ],
      } },
      { heading: 'System-on-Chip statt bloßer CPU', paragraphs: [
        'Ein SoC kombiniert CPU-Kerne mit weiteren Funktionsblöcken auf einem Chip oder in einem eng gekoppelten Package. Dazu können GPU, NPU, Speichercontroller, Display- und Medien-Engines, Sicherheitsmodule, Funkmodem, PCIe, USB und andere Schnittstellen gehören. Welche Blöcke enthalten sind, hängt vom Produkt ab - weder Arm noch x86 legt eine feste SoC-Ausstattung fest.',
        'Die Integration verkürzt Verbindungen und kann Energie, Platz und Stückkosten sparen. Sie reduziert jedoch häufig die Austauschbarkeit einzelner Komponenten und bindet Treiber, Firmware und Betriebssystem stärker an das konkrete Produkt. Auch aktuelle Desktop- und Notebookprozessoren besitzen zahlreiche SoC-Eigenschaften; die klassische Trennung aus CPU, Northbridge und vielen Zusatzchips ist deshalb zunehmend unpassend.',
      ], bullets: [
        'Qualcomm integriert eigene und lizenzierte IP in unterschiedliche SoC-Produkte.',
        'Apple entwickelt eigene Arm-kompatible CPU-Mikroarchitekturen und kombiniert sie mit weiteren Systemblöcken.',
        'NVIDIA verwendet Arm-Kerne oder eigene Arm-kompatible Designs zusammen mit GPU- und Beschleunigertechnik.',
        'AMD und Intel integrieren in Client- und Serverprodukten Speicher-, PCIe-, Grafik-, Medien- und Beschleunigerfunktionen in unterschiedlichem Umfang.',
        'Auftragsfertiger produzieren Chips nach den Designs ihrer Kunden; Entwurf, IP-Lizenzierung und Fertigung sind getrennte Rollen.',
      ] },
      { heading: 'RISC-V - offene und modulare ISA', paragraphs: [
        'RISC-V ist eine offene Befehlssatzfamilie. Ein Implementierer kann eine standardisierte Basis-ISA mit ratifizierten Erweiterungen kombinieren und darauf eine eigene Mikroarchitektur entwickeln. Offen ist die ISA-Spezifikation - nicht automatisch jedes konkrete Chipdesign, jede Firmware oder jedes Entwicklungswerkzeug. RISC-V International pflegt Spezifikationen und Ökosystem; ein standardkonformer Kern benötigt weiterhin Entwicklung, Verifikation, Speicher- und I/O-Systeme sowie Fertigung.',
        'Aktuelle Basisbezeichnungen beginnen unter anderem mit RV32I, RV32E, RV64I oder RV64E. Die nachfolgenden Buchstaben und Namen beschreiben Erweiterungen. G ist ein Kürzel für eine allgemeine Kombination, während zusätzliche Z-, S-, Sh-/Sm- oder herstellerspezifische X-Erweiterungen genauer benannt werden. Softwarekompatibilität verlangt daher ein definiertes ISA-Profil beziehungsweise eine exakt bekannte Erweiterungsmenge - „RISC-V“ allein genügt nicht.',
      ], table: {
        headers: ['Kennung', 'Bedeutung'],
        rows: [
          ['RV32I / RV64I', 'Basis-Ganzzahl-ISA mit 32- beziehungsweise 64-Bit-Adressraum und Registerbreite.'],
          ['E', 'Reduzierte Basis mit weniger Registern für kleine Implementierungen.'],
          ['M', 'Ganzzahlmultiplikation und -division.'],
          ['A', 'Atomare Speicheroperationen.'],
          ['F / D', 'Gleitkomma einfacher beziehungsweise doppelter Genauigkeit.'],
          ['C', 'Komprimierte 16-Bit-Codierungen häufiger Befehle zur Verringerung der Codegröße.'],
          ['V', 'Standard-Vektorerweiterung mit implementierungsabhängiger Vektorlänge innerhalb definierter Regeln.'],
          ['G', 'Kürzel für IMAFD plus Zicsr und Zifencei; keine einzelne Hardwareeinheit.'],
          ['Z... / S... / X...', 'Weitere Standard-, Privilegien- oder nicht standardisierte herstellerspezifische Erweiterungen.'],
        ],
      } },
      { heading: 'Warum Offenheit nicht automatisch Sicherheit oder Kostenfreiheit bedeutet', paragraphs: [
        'Eine offene ISA reduziert Lizenzabhängigkeiten und ermöglicht Forschung, eigene Beschleuniger und anwendungsspezifische Prozessoren. Sie garantiert jedoch weder einen kostenlosen fertigen Chip noch fehlerfreie oder hintertürfreie Hardware. Entwicklung, Verifikation, EDA-Werkzeuge, IP-Blöcke, Packaging, Masken, Fertigung, Firmware, Compiler und langfristige Pflege verursachen weiterhin Aufwand und Kosten.',
        'Sicherheit muss bei jeder Architektur durch überprüfbare Implementierung, dokumentierte Bootkette, Speicherisolation, Updatefähigkeit und Softwarepflege hergestellt werden. Proprietäre und offene Designs können jeweils sicher oder unsicher umgesetzt sein. Für kritische Systeme zählen Zertifizierung, Lieferkette, nachvollziehbarer Quellstand, Tests und Wartungszusagen stärker als ein einzelnes Lizenzetikett.',
      ] },
      { heading: 'Softwarekompatibilität und Übersetzung', paragraphs: [
        'Binärprogramme sind normalerweise an ISA und ABI gebunden. Ein x86-64-Programm läuft nicht nativ auf Arm64 oder RV64, auch wenn der Quellcode portabel ist. Neuübersetzung erzeugt passenden Maschinencode; Emulation oder dynamische Binärübersetzung kann fremden Code ausführen, kostet aber zusätzliche Ressourcen und unterstützt nicht automatisch alle Treiber oder hardwarenahen Funktionen.',
        'Vor einer Plattformwahl müssen Betriebssystem, Anwendungen, Bibliotheken, Container-Images, Gerätetreiber, Virtualisierung und Verwaltungswerkzeuge geprüft werden. Container teilen den Kernel des Hosts und ersetzen deshalb keine ISA-Kompatibilität. Multi-Architecture-Images können für mehrere Ziele getrennte Binärdateien enthalten.',
      ], table: {
        headers: ['Verfahren', 'Eigenschaft', 'Einsatz'],
        rows: [
          ['Native Ausführung', 'Binärcode passt zu ISA und ABI', 'Beste Vorhersagbarkeit und direkter Hardwarezugriff.'],
          ['Neuübersetzung', 'Quellcode wird für Zielarchitektur kompiliert', 'Bevorzugt bei verfügbarem und portablem Quellcode.'],
          ['Emulation', 'Bildet fremde Hardware oder ISA nach', 'Hohe Kompatibilität möglich, meist zusätzlicher Aufwand.'],
          ['Dynamische Binärübersetzung', 'Übersetzt Codeblöcke während der Laufzeit', 'Kann häufig genutzten Fremdcode beschleunigen.'],
          ['Virtualisierung', 'Gast nutzt im Regelfall dieselbe ISA wie der Host', 'Trennt Systeme, ersetzt keine allgemeine ISA-Emulation.'],
        ],
      } },
      { heading: 'Architektur sinnvoll auswählen', bullets: [
        'Zuerst benötigte Betriebssysteme, Anwendungen, Treiber und Managementwerkzeuge festlegen.',
        'Erforderliche ISA-Erweiterungen, ABI und Mindestplattformprofile dokumentieren.',
        'Leistung mit anwendungsnahen Benchmarks statt mit RISC/CISC-Etiketten vergleichen.',
        'Energiebedarf, Kühlung, Speicherbandbreite, I/O und Beschleuniger gemeinsam betrachten.',
        'Langzeitverfügbarkeit, Sicherheitsupdates, Firmwarezugang und Lieferkette bewerten.',
        'Bei Eigenentwicklungen Lizenzbedingungen aller verwendeten IP-Blöcke und Werkzeuge prüfen - nicht nur die ISA.',
      ] },
    ],
    notes: [
      'Alle Themen der ODT-Vorlage wurden übernommen: 32/64 Bit, IA-32, IA-64/Itanium, AMD64, EPIC, CISC, RISC, Arm, SoCs und RISC-V.',
      '64 Bit wird nicht mehr ausschließlich mit physisch adressierbarem RAM gleichgesetzt; Register-, virtuelle und physische Adressbreite sowie Vektorbreite sind getrennt.',
      'IA-64 wird als eingestellte historische Architektur eingeordnet. Die letzte reguläre Auslieferung der Itanium-9700-Serie erfolgte laut Intel-Abkündigung 2021.',
      'Die pauschalen Taktangaben und das „Nanoprozessor“-Modell der alten CISC-Grafik wurden durch eine moderne Erklärung von Decodierung und Mikrooperationen ersetzt.',
      'Arm wird korrekt als Architektur- und IP-Anbieter beschrieben; Partner können Arm-Kerne lizenzieren oder eigene kompatible Mikroarchitekturen entwickeln.',
      'Die Behauptung, Arm-Systeme müssten mit magerer Leistung und wenigen Schnittstellen auskommen, wurde aufgrund heutiger PC-, Server- und Supercomputeranwendungen entfernt.',
      'Die RISC-V-Liste wurde an die aktuelle modulare Benennung angepasst. Offenheit der ISA wird ausdrücklich von Offenheit und Sicherheit eines konkreten Chips getrennt.',
      'Softwarekompatibilität wurde um ABI, Neuübersetzung, Emulation, dynamische Übersetzung, Container und Multi-Architecture-Images ergänzt.',
    ],
    sources: [
      { label: 'AMD: aktuelles AMD64 Architecture Programmer’s Manual', url: 'https://docs.amd.com/v/u/en-US/40332_4.09_APM_PUB' },
      { label: 'Intel: Itanium 9700 - Produktabkündigung und letzter Liefertermin', url: 'https://cdrdv2-public.intel.com/806590/PCN116733-00.pdf' },
      { label: 'Arm: CPU-Architektur, Profile und Abgrenzung zur Mikroarchitektur', url: 'https://www.arm.com/architecture/cpu' },
      { label: 'Arm: Lizenzmodelle für Prozessor- und System-IP', url: 'https://www.arm.com/products/licensing' },
      { label: 'RISC-V: aktuelle Basis-ISA und modulare Architektur', url: 'https://docs.riscv.org/reference/isa/v20240411/unpriv/intro.html' },
      { label: 'RISC-V: Benennung standardisierter Erweiterungen', url: 'https://docs.riscv.org/reference/isa/v20260120/unpriv/naming.html' },
      { label: 'RISC-V: ratifizierte Vektorerweiterung V 1.0', url: 'https://docs.riscv.org/reference/isa/unpriv/v-st-ext' },
    ],
  },
  '7-hardware-speicher-7-1-schulung-speicher-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Computersysteme verwenden eine Speicherhierarchie, weil kein einzelner Speichertyp gleichzeitig minimale Latenz, maximale Bandbreite, hohe Kapazität, dauerhafte Datenhaltung und geringe Kosten bietet. Register und Caches halten besonders dringend benötigte Daten nahe an den Rechenkernen, DRAM bildet den Arbeitsspeicher, und nichtflüchtige Massenspeicher bewahren Betriebssystem, Programme und Dateien dauerhaft auf. Betriebssystem, Hardware und Anwendungen verschieben Daten fortlaufend zwischen diesen Ebenen.',
    sections: [
      { heading: 'Warum eine Speicherhierarchie notwendig ist', paragraphs: [
        'Speicher unterscheiden sich in Zugriffszeit, Bandbreite, Kapazität, Preis, Energiebedarf, Schreibfestigkeit und Datenhaltung ohne Strom. Je näher eine Ebene an den Ausführungseinheiten liegt, desto kleiner und schneller ist sie typischerweise. Je weiter sie entfernt liegt, desto größer und günstiger wird die Kapazität, aber desto länger dauert ein Zugriff.',
        'Die alte Zweiteilung in Primär- und Sekundärspeicher bleibt als Grundmodell nützlich, ist für moderne Systeme aber zu grob. Zwischen Registern und lokalem Massenspeicher liegen mehrere Cache- und DRAM-Ebenen; darunter können externe, netzwerkgebundene oder archivierende Speicher folgen. Persistent Memory, Speichererweiterungen und beschleunigernahe Speicher können zusätzliche Zwischenstufen bilden.',
      ], image: { src: '/images/hardware/speicher/speicherhierarchie.svg', alt: 'Speicherhierarchie von Registern und CPU-Caches über DRAM bis zu SSD, Festplatte, Netzwerkspeicher und Archiv', caption: 'Vereinfachte Speicherhierarchie. Nach unten steigen typischerweise Kapazität und Zugriffszeit, während Kosten pro Byte sinken. Konkrete Latenzen und Bandbreiten hängen stark von Plattform und Zugriffsmuster ab.' } },
      { heading: 'Primär-, Sekundär- und Tertiärspeicher', table: {
        headers: ['Ebene', 'Kennzeichen', 'Beispiele'],
        rows: [
          ['Register und Cache', 'Direkt im Prozessorkern oder Package, flüchtig, sehr geringe Latenz', 'Register, L1-, L2- und L3-/Last-Level-Cache'],
          ['Hauptspeicher', 'Vom Speichercontroller adressierbarer flüchtiger Arbeitsspeicher', 'DDR4-/DDR5-DRAM, LPDDR, Server-DIMMs'],
          ['Nichtflüchtiger Haupt- oder Erweiterungsspeicher', 'Plattform- und produktabhängige Zwischenebene', 'Bestimmte NVDIMM- oder CXL-Speicherlösungen'],
          ['Sekundärspeicher / Massenspeicher', 'Nichtflüchtig, block- oder geräteorientiert, über Controller und I/O angebunden', 'NVMe-SSD, SATA-SSD, HDD, Speicherkarte'],
          ['Tertiär- und Archivspeicher', 'Hohe Kapazität, häufig längere Zugriffszeit oder externe Bereitstellung', 'Magnetbandbibliothek, optisches Archiv, Object Storage, Offline-Medium'],
        ],
      }, paragraphs: [
        '„Sekundärspeicher“ bedeutet nicht zwingend extern außerhalb des Gehäuses. Eine interne NVMe-SSD ist ebenfalls Sekundärspeicher. Der Prozessor greift über Speicher- und I/O-Controller, Treiber sowie das Betriebssystem darauf zu. Daten werden typischerweise in Blöcken übertragen und durch Dateisysteme, Datenbanken oder andere Speicherschichten organisiert.',
      ] },
      { heading: 'Lokalität, Cache-Lines und Cache-Treffer', paragraphs: [
        'Caches nutzen zeitliche Lokalität - kürzlich verwendete Daten werden wahrscheinlich erneut benötigt - und räumliche Lokalität - benachbarte Adressen werden häufig gemeinsam genutzt. Deshalb wird nicht nur ein einzelnes Byte, sondern eine ganze Cache-Line übertragen. Hardware-Prefetcher versuchen zukünftige Zugriffe zu erkennen. Unregelmäßige Zugriffsmuster, große Arbeitssätze und zufällige Abhängigkeiten können diese Mechanismen jedoch aushebeln.',
        'Ein Cache-Hit liefert Daten aus der betrachteten Cache-Ebene. Bei einem Miss wird die nächste Ebene angefragt; die Wartezeit kann die Ausführung deutlich bremsen. Out-of-Order-Ausführung und mehrere Hardwarethreads können manche Latenzen überdecken, nicht aber unbegrenzt. Speicherbandbreite und -latenz haben deshalb sehr wohl großen Einfluss auf Datenbanken, virtuelle Maschinen, Kompilierung, Spiele, KI und wissenschaftliche Anwendungen.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Cache-Line', 'Kleinste gemeinsam übertragene und kohärent verwaltete Dateneinheit einer Cache-Hierarchie.'],
          ['Hit', 'Angefragte Daten liegen in der betrachteten Ebene vor.'],
          ['Miss', 'Daten müssen aus einer weiter entfernten Ebene geholt werden.'],
          ['Hit Rate', 'Anteil der Zugriffe, die in einer Cache-Ebene getroffen werden.'],
          ['Latenz', 'Zeit vom Anfordern bis zur Verfügbarkeit der Daten.'],
          ['Bandbreite', 'Datenmenge, die pro Zeit übertragen werden kann.'],
          ['Prefetch', 'Vorausschauendes Laden erwarteter Daten vor der eigentlichen Anforderung.'],
        ],
      } },
      { heading: 'L1-, L2- und L3-Cache', paragraphs: [
        'L1 ist meist der kleinste und schnellste Cache und häufig in Befehls- und Datencache getrennt. L2 ist größer und oft einem Kern zugeordnet. L3 beziehungsweise Last-Level-Cache ist nochmals größer und kann von mehreren Kernen geteilt oder in Slices organisiert sein. Einige Prozessoren verwenden zusätzliche Ebenen oder gestapelten Cache. Feste Größenbereiche sind nicht allgemeingültig; das Datenblatt der konkreten Mikroarchitektur entscheidet.',
        'L3 ist sowohl Datencache als auch Teil der Kommunikation und Kohärenz zwischen Kernen. Die Aussage, L3 diene „weniger als Cache“, ist deshalb irreführend. Ein größerer Cache kann bestimmte Arbeitssätze aufnehmen und RAM-Zugriffe vermeiden, garantiert aber keinen pauschalen Vorteil. Latenz, Assoziativität, Aufteilung, Softwarezugriffe und Speicherbandbreite wirken zusammen.',
      ], table: {
        headers: ['Ebene', 'Typische Organisation', 'Schwerpunkt'],
        rows: [
          ['L1-I', 'Pro Kern, Befehle', 'Sehr schneller Nachschub für das Frontend.'],
          ['L1-D', 'Pro Kern, Daten', 'Sehr schnelle Load-/Store-Zugriffe.'],
          ['L2', 'Häufig pro Kern oder Kerncluster', 'Größerer lokaler Arbeitssatz bei moderater Latenz.'],
          ['L3 / LLC', 'Häufig geteilt oder verteilt', 'Großer gemeinsamer Cache, Datenaustausch und Kohärenzunterstützung.'],
          ['Zusatzcache', 'Produktabhängig, teils gestapelt', 'Kapazität für besonders cacheabhängige Arbeitslasten.'],
        ],
      } },
      { heading: 'Inklusiv, exklusiv und nicht inklusiv', paragraphs: [
        'Die Begriffe beschreiben die Beziehung zwischen Cache-Ebenen, nicht einfach die Zuordnung eines Caches zu einem Kern. Bei einer inklusiven Hierarchie muss eine Line aus einer näheren Ebene auch in der übergeordneten Ebene vorhanden sein. Eine exklusive Hierarchie versucht, eine Line nur in einer der betrachteten Ebenen zu halten und erhöht damit die effektiv nutzbare Gesamtkapazität. Nicht inklusive beziehungsweise non-inclusive Hierarchien erzwingen keine vollständige Mengenbeziehung.',
        'Konkrete Prozessoren können Mischformen verwenden. Cache-Kohärenz sorgt unabhängig davon dafür, dass Kerne bei gemeinsam verwendeten Speicheradressen ein zulässiges und konsistentes Verhalten sehen. Dafür werden Zustände, Verzeichnisse und Kohärenznachrichten verwendet. Kohärenz bedeutet nicht, dass jede Cache-Line ständig vollständig in alle Kerne kopiert wird.',
      ] },
      { heading: 'Write-through, Write-back und Write-allocate', table: {
        headers: ['Strategie', 'Korrekte Bedeutung', 'Auswirkung'],
        rows: [
          ['Write-through', 'Ein Schreibzugriff aktualisiert Cache und die nächste Speicherebene unmittelbar.', 'Einfachere Sichtbarkeit, aber mehr Schreibverkehr.'],
          ['Write-back', 'Zunächst wird nur die Cache-Line geändert und als „dirty“ markiert; Rückschreiben erfolgt später beim Verdrängen oder durch eine explizite Operation.', 'Weniger externer Schreibverkehr, aber aufwendigere Verwaltung.'],
          ['Write-allocate', 'Bei einem Write-Miss wird die zugehörige Line zuerst in den Cache geholt und dort geändert.', 'Vorteilhaft, wenn weitere Zugriffe auf dieselbe Line folgen.'],
          ['No-write-allocate', 'Bei einem Write-Miss wird ohne vorherige Cache-Zuweisung in die nächste Ebene geschrieben.', 'Kann Streaming-Schreibvorgänge entlasten.'],
        ],
      }, paragraphs: [
        'Diese Strategien sind Eigenschaften der Cache-Mikroarchitektur beziehungsweise bestimmter Speicherbereiche und keine allgemeine BIOS-Option, die Anwender für den CPU-Cache einschalten. Betriebssystem und Software besitzen bei speziellen Architekturen Befehle zum Spülen, Invalidieren oder nicht-temporären Schreiben, müssen dabei aber Kohärenz- und Persistenzregeln beachten.',
      ] },
      { heading: 'Arbeitsspeicher: DRAM und Speichermodule', paragraphs: [
        'Dynamic RAM speichert Bits als Ladungszustände in Speicherzellen und muss regelmäßig aufgefrischt werden. Der Speicherinhalt geht ohne Energieversorgung verloren. DRAM bietet wesentlich mehr Kapazität pro Fläche als SRAM und eignet sich deshalb als Hauptspeicher; SRAM wird unter anderem für Caches verwendet. Random Access bedeutet, dass adressierbare Speicherstellen ohne serielles Durchlaufen vorheriger Daten erreicht werden können - nicht, dass jeder Zugriff exakt gleich lange dauert.',
        'Desktop- und Serversysteme verwenden meist DIMMs, kompakte Systeme häufig SO-DIMMs oder verlöteten Speicher. DDR steht für Double Data Rate. DDR4 und DDR5 sind elektrisch und mechanisch nicht austauschbar. DDR5-DIMMs besitzen zwei unabhängige Subchannels und zusätzliche Funktionen; On-Die-ECC innerhalb der DRAM-Chips ist nicht gleichbedeutend mit einem systemweiten ECC-DIMM, das Übertragungs- und Modulfehler gegenüber dem Speichercontroller absichert.',
      ], table: {
        headers: ['Modul/Funktion', 'Einordnung'],
        rows: [
          ['UDIMM', 'Ungepuffertes Modul, typisch im Desktopbereich.'],
          ['SO-DIMM', 'Kompakter Modulformfaktor, häufig in Notebooks und Mini-PCs.'],
          ['RDIMM', 'Registriertes Modul für Serverplattformen; nicht mit normalen UDIMMs austauschbar.'],
          ['ECC', 'Zusätzliche Fehlererkennung und -korrektur auf Systemebene; CPU, Mainboard und Modul müssen zusammenpassen.'],
          ['SPD', 'Serial Presence Detect enthält standardisierte Modul- und Timinginformationen für die Initialisierung.'],
          ['XMP / EXPO', 'Optionale Übertaktungsprofile; kein garantierter JEDEC-Standardbetrieb und abhängig von Plattformfreigabe.'],
        ],
      } },
      { heading: 'Speichercontroller, Kanäle und Bestückung', paragraphs: [
        'Der Speichercontroller koordiniert Befehle, Adressen, Datenübertragung, Refresh und Timings. Bei aktuellen PC- und Serverprozessoren ist er meist in die CPU beziehungsweise das Prozessor-Package integriert. Beim Start führt die Firmware Memory Training durch, liest SPD-Daten und ermittelt stabile Parameter. Das ist mehr als ein einfaches Übernehmen eines einzelnen Taktes.',
        'Mehrere Speicherkanäle erhöhen die mögliche Bandbreite, wenn sie passend bestückt und von der Arbeitslast genutzt werden. Anzahl der DIMMs pro Kanal, Modulranks, Kapazität, Signalqualität und CPU-Spezifikation beeinflussen den erreichbaren Takt. Mehr Module können zu niedrigeren freigegebenen Datenraten führen. Die Steckreihenfolge aus dem Mainboardhandbuch ist verbindlich.',
      ], bullets: [
        'DDR-Generation, Modulform, ECC-/Registered-Unterstützung und maximale Kapazität prüfen.',
        'Empfohlene Steckplätze für ein oder zwei Module verwenden.',
        'Kanäle möglichst symmetrisch bestücken, wenn Bandbreite wichtig ist.',
        'JEDEC-Betrieb von optionalen XMP-/EXPO-Profilen unterscheiden.',
        'Bei Instabilität zuerst Standardwerte, aktuelle Firmware und einzeln geprüfte Module verwenden.',
        'Qualified Vendor Lists sind getestete Stichproben, keine vollständige Liste jedes kompatiblen Moduls.',
      ] },
      { heading: 'Virtueller Speicher ist mehr als eine Auslagerungsdatei', paragraphs: [
        'Jeder Prozess arbeitet mit virtuellen Adressen. MMU und Betriebssystem übersetzen diese über Seitentabellen in physische RAM-Adressen. Virtuelle Adressräume trennen Prozesse, erlauben Schutzrechte, gemeinsam genutzte Bereiche, speicherabgebildete Dateien und flexible Platzierung. Diese Adressübersetzung wird auch verwendet, wenn genügend physischer RAM vorhanden ist.',
        'Paging beziehungsweise Swapping kann selten verwendete Speicherseiten in eine Auslagerungsdatei oder Swap-Partition verschieben. Wird intensiv zwischen RAM und Massenspeicher gewechselt, entsteht Thrashing und das System wird stark langsamer. Eine SSD macht ausgelagerten Speicher nicht so schnell wie RAM. Die Größe des virtuellen Adressraums, die Commit-Grenze und der aktuell im RAM liegende Working Set sind unterschiedliche Größen.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Virtueller Adressraum', 'Private logische Adressen eines Prozesses.'],
          ['Physischer Speicher', 'Tatsächlich vorhandene RAM-Seitenrahmen.'],
          ['Working Set', 'Teil der Prozessseiten, der aktuell im RAM liegt.'],
          ['Pagefile / Swap', 'Nichtflüchtiger Speicherbereich für ausgelagerte Seiten und Systemfunktionen.'],
          ['Page Fault', 'Zugriff auf eine Seite, die neu zugeordnet oder von einer anderen Ebene geladen werden muss.'],
          ['Thrashing', 'Übermäßiges Ein- und Auslagern mit starkem Leistungsverlust.'],
        ],
      } },
      { heading: '32-Bit-Grenze, PAE und Memory Remapping', paragraphs: [
        'Ein 32-Bit-Prozess besitzt grundsätzlich höchstens 2³² virtuelle Adressen, also 4 GiB. Historische 32-Bit-Windows-Konfigurationen teilten diesen Bereich typischerweise in Benutzer- und Kernelbereich, oft 2 GiB zu 2 GiB. Large-Address-Aware und spezielle Systeme konnten andere Aufteilungen verwenden. Diese Prozessgrenze ist von der insgesamt nutzbaren physischen RAM-Menge zu unterscheiden.',
        'PAE erweitert bei x86 die physischen Adressen auf mehr als 32 Bit, vergrößert aber nicht den virtuellen 4-GiB-Adressraum eines einzelnen 32-Bit-Prozesses. Client-Windows-Versionen begrenzten die nutzbare RAM-Menge aus Kompatibilitätsgründen unterschiedlich. Memory-Mapped I/O reserviert physische Adressbereiche für Geräte; Firmware kann über Memory Remapping überlagerte RAM-Bereiche oberhalb von 4 GiB verfügbar machen. Auf heutigen 64-Bit-PCs sind die konkreten Grenzen durch CPU, Mainboard, Firmware und Betriebssystemedition festgelegt.',
      ] },
      { heading: 'Halbleiterspeicher nach Zugriff und Datenhaltung', table: {
        headers: ['Art', 'Zugriff / Datenhaltung', 'Heutige Beispiele und Einordnung'],
        rows: [
          ['Schieberegister / serieller Speicher', 'Daten werden schrittweise weitergereicht', 'Logik, Signalverarbeitung und spezialisierte Puffer.'],
          ['RAM', 'Wahlfreier Schreib-/Lesezugriff; Oberbegriff', 'SRAM für Cache, DRAM für Hauptspeicher.'],
          ['CAM', 'Suche nach Inhalt statt nur nach Adresse', 'TLBs, Netzwerk- und Lookup-Strukturen; häufig spezialisierte Varianten.'],
          ['Masken-ROM / OTP / PROM', 'Nicht oder nur einmal programmierbar', 'Feste Konfigurationen, kleine Serien und eingebettete Systeme.'],
          ['EEPROM', 'Elektrisch löschbar, nichtflüchtig, meist byte-/seitenorientiert', 'Konfiguration, kleine Datenmengen, SPD-Speicher.'],
          ['NAND-Flash', 'Nichtflüchtig, blockweise gelöscht, begrenzte Schreibzyklen', 'SSDs, Speicherkarten und USB-Sticks.'],
          ['NOR-Flash', 'Nichtflüchtig, gut für Direktzugriff auf Code', 'Firmware- und Bootspeicher.'],
          ['FRAM / MRAM / ReRAM / PCM', 'Alternative nichtflüchtige Speicherprinzipien', 'Spezial- und Embedded-Anwendungen; Verfügbarkeit und Eigenschaften produktabhängig.'],
        ],
      }, paragraphs: [
        'Die ältere Einteilung „permanent“ und „semi-permanent“ kann Speicherprinzipien grob beschreiben, ist aber missverständlich: Flash, EEPROM und andere nichtflüchtige Speicher sind wiederbeschreibbar, behalten Daten ohne Strom und besitzen unterschiedliche Löschgranularität sowie Schreibfestigkeit. Flash hat EPROM in vielen Anwendungen ersetzt, EEPROM bleibt für kleine Konfigurationsdaten weiterhin relevant.',
      ] },
      { heading: 'Nichtflüchtige Massenspeicher', paragraphs: [
        'SSDs kombinieren NAND-Flash mit Controller, Fehlerkorrektur, Mappingtabellen, Wear Leveling, Garbage Collection und häufig Cache. Sie sind heute Standard für Betriebssysteme und Anwendungen, besitzen aber begrenzte Schreibfestigkeit und benötigen funktionierende Firmware sowie ausreichende Reserveblöcke. HDDs bieten weiterhin günstige große Kapazitäten, Magnetband hohe Archivkapazität und niedrige Kosten pro gespeichertem Byte. Optische Medien bleiben für bestimmte Verteilung, Offline- und Archivzwecke relevant.',
        'Lochkarten, Lochstreifen, Disketten und ZIP-Laufwerke sind historisch beziehungsweise Legacy. Sie bleiben als Entwicklungsschritte erhalten, sind aber keine aktuellen allgemeinen Speicherempfehlungen. Die Behauptung, fast alle Sekundärspeicher seien magnetisch oder optisch, ist überholt: Flash-basierte SSDs, Speicherkarten und USB-Speicher sind weit verbreitet. Cloud- oder Netzwerkspeicher bezeichnet einen Bereitstellungsort und ein Protokoll, nicht ein eigenes physikalisches Speicherprinzip.',
      ], table: {
        headers: ['Medium', 'Stärke', 'Grenze'],
        rows: [
          ['NVMe-SSD', 'Geringe Latenz, hohe Parallelität und Bandbreite', 'Kosten, thermische Drosselung und Schreibfestigkeit modellabhängig.'],
          ['SATA-SSD', 'Breite Kompatibilität und keine Mechanik', 'Durch SATA-Protokoll und -Schnittstelle begrenzt.'],
          ['HDD', 'Hohe Kapazität zu geringen Kosten', 'Mechanische Latenz, Stoßempfindlichkeit und begrenzte IOPS.'],
          ['Magnetband', 'Sehr günstig für große Offline-Archive', 'Sequentieller Zugriff und zusätzlicher Laufwerks-/Bibliotheksaufwand.'],
          ['Optischer Speicher', 'Offline, transportabel und je nach Medium schreibgeschützt', 'Kapazität, Laufwerksverfügbarkeit und Schreibgeschwindigkeit.'],
          ['Netzwerk-/Object Storage', 'Gemeinsame, skalierbare Bereitstellung', 'Latenz, Netzwerk, Dienstverfügbarkeit und Kostenmodell.'],
        ],
      } },
      { heading: 'Speicherleistung richtig beurteilen', bullets: [
        'Latenz und Bandbreite getrennt messen; hohe sequenzielle MB/s ersetzen keine niedrige Zufallslatenz.',
        'IOPS immer zusammen mit Blockgröße, Warteschlangentiefe, Lese-/Schreibanteil und Parallelität angeben.',
        'Cacheeffekte und Betriebssystempuffer bei Messungen dokumentieren.',
        'RAM-Kapazität nach realem Working Set, virtuellen Maschinen und Spitzenlast dimensionieren.',
        'Bei SSDs Dauerleistung nach erschöpftem Schreibcache, Temperatur und Füllstand berücksichtigen.',
        'Persistenz, Backup, Redundanz und Archivierung nicht mit hoher Verfügbarkeit oder Cache verwechseln.',
      ] },
    ],
    notes: [
      'Alle Themen der Vorlage wurden übernommen: Speicherarchitektur, Primär- und Sekundärspeicher, Cache-Ebenen, Inklusiv/Exklusiv, Schreibstrategien, RAM, virtueller Speicher, Module, Speichercontroller, 32-Bit-Grenze, Halbleiterspeicher und Massenspeicher.',
      'Die zweistufige Architektur wurde zu einer modernen mehrstufigen Hierarchie aus Registern, Caches, DRAM, optionalen Zwischenebenen, lokalem Massenspeicher und Archiv erweitert.',
      'Die Aussage, Speicheranbindung habe kaum Einfluss auf die Gesamtleistung, wurde korrigiert und nach Latenz, Bandbreite, Lokalität und Arbeitslast differenziert.',
      'L3 wurde als echter Last-Level-Cache und Kohärenzbestandteil eingeordnet. Inklusiv und exklusiv beschreiben nun korrekt die Mengenbeziehung zwischen Cache-Ebenen.',
      'Write-through, Write-back und Write-allocate wurden fachlich korrigiert; Write-allocate wird nicht mehr als allgemeine BIOS-Einstellung dargestellt.',
      'Virtueller Speicher wurde von bloßer Auslagerung getrennt. PAE, Prozessadressraum, physischer RAM und Memory-Mapped I/O sind nun eigenständig erklärt.',
      'DDR5, Subchannels, RDIMM, systemweites ECC, SPD, XMP/EXPO, Memory Training und Bestückungsregeln wurden ergänzt.',
      'Flash wird nicht mehr als Zukunftstechnik am Anfang ihrer Entwicklung dargestellt. SSDs, Wear Leveling, Garbage Collection, NVMe sowie Netzwerk- und Object Storage wurden ergänzt.',
    ],
    sources: [
      { label: 'Microsoft: virtueller Speicher, RAM, Pagefile und 32-Bit-Adressräume', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/ram-virtual-memory-pagefile-management' },
      { label: 'Microsoft: virtuelle Adressräume und physischer Speicher', url: 'https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space-and-physical-storage' },
      { label: 'Microsoft: Physical Address Extension (PAE)', url: 'https://learn.microsoft.com/en-us/windows/win32/memory/physical-address-extension' },
      { label: 'Intel: Cache Line Write Back und Dirty Cache Lines', url: 'https://edc.intel.com/content/www/us/en/design/ipla/software-development-platforms/client/platforms/alder-lake-desktop/12th-generation-intel-core-processors-datasheet-volume-1-of-2/005/cache-line-write-back/' },
      { label: 'Intel: Beispiel einer Write-back- und Write-allocate-Cacheimplementierung', url: 'https://www.intel.com/content/www/us/en/docs/programmable/683632/24-3/data-cache.html' },
      { label: 'Micron: DDR5 - Architektur, Subchannels und Burst Length', url: 'https://www.micron.com/content/dam/micron/global/public/products/white-paper/ddr5-more-than-a-generational-update-wp.pdf' },
      { label: 'SNIA: Speicherhierarchie von SRAM und DRAM bis SSD und HDD', url: 'https://www.snia.org/sites/default/files/technical-work/whitepapers/Intro-SNIA-PM-Performance-Test-Spec-TWP-2020-Oct.pdf' },
    ],
  },
  '7-hardware-speicher-7-1-1-aufbau-festplatte-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Eine Hard Disk Drive (HDD) speichert Daten als magnetische Zustände auf rotierenden Platten. Ein Aktuator positioniert winzige Schreib-/Leseköpfe über konzentrischen Spuren. Mechanik, Magnetköpfe, Servoinformationen, Controller, Cache und Fehlerkorrektur arbeiten als geschlossenes System zusammen. Das Betriebssystem adressiert dabei keine realen Zylinder oder Kopfpositionen mehr, sondern fortlaufende logische Blöcke, die der Laufwerkscontroller intern auf die physische Oberfläche abbildet.',
    sections: [
      { heading: 'Mechanischer und elektronischer Aufbau', paragraphs: [
        'Mehrere kreisförmige Platter können auf einer gemeinsamen Spindel montiert sein. Ihre nutzbaren Oberflächen tragen eine dünne magnetische Schicht. Der Spindelmotor hält die Platten mit konstanter Nenndrehzahl in Bewegung. Für jede nutzbare Oberfläche ist ein Kopf vorhanden; alle Köpfe sitzen an einem gemeinsamen Head Stack Assembly und werden durch einen Voice-Coil-Aktuator gleichzeitig radial bewegt.',
        'Die Köpfe berühren die Oberfläche im normalen Betrieb nicht. Durch die Rotation entsteht ein Luftpolster, auf dem der Slider in sehr geringem Abstand fliegt. Staub oder ein Stoß können einen Head-Crash verursachen. Das Gehäuse ist deshalb kontrolliert abgedichtet und verwendet interne Filter; die sichtbare Druckausgleichsöffnung darf nicht verschlossen werden. Eine HDD darf nicht außerhalb eines geeigneten Reinraums geöffnet werden, wenn die Daten erhalten bleiben sollen.',
      ], image: { src: '/images/hardware/speicher/hdd-aufbau.svg', alt: 'Beschriftete technische Darstellung einer geöffneten Festplatte mit Platter, Spindelmotor, Plattenarm, Schreib-Lesekopf, Spur, Sektoren, räumlichem Zylindermodell und Controllerplatine', caption: 'Vereinfachter HDD-Aufbau. Ein Zylinder umfasst die vollständigen Spuren gleichen Radius auf allen Plattenoberflächen. Ein Sektor ist dagegen nur ein Abschnitt einer Spur; übereinanderliegende Sektoren bilden keinen Zylinder.' } },
      { heading: 'Bauteile und ihre Aufgaben', table: {
        headers: ['Bauteil', 'Aufgabe'],
        rows: [
          ['Platter / Magnetscheibe', 'Rotierender Datenträger mit magnetisierbarer Oberfläche; ein Laufwerk kann mehrere Platter und Oberflächen besitzen.'],
          ['Spindel und Spindelmotor', 'Zentriert und dreht den Platterstapel mit definierter Drehzahl.'],
          ['Schreib-/Lesekopf', 'Schreibt magnetische Zustände und liest Feldänderungen; sitzt am Ende eines federnden Head-Gimbal-Assembly.'],
          ['Aktuator / Voice Coil', 'Bewegt alle Arme präzise radial und hält den gewählten Kopf über der Zielspur.'],
          ['Servoinformationen', 'Auf der Oberfläche gespeicherte Positionsdaten zur Nachregelung der Kopfposition.'],
          ['Vorverstärker', 'Verstärkt sehr kleine Kopfsignale und schaltet zwischen den Köpfen um.'],
          ['Controller', 'Verarbeitet Hostbefehle, LBA-Zuordnung, Fehlerkorrektur, Defektmanagement, Cache und Motorsteuerung.'],
          ['Cache / DRAM', 'Puffert Verwaltungsdaten und Transfers; ersetzt keine dauerhafte Datensicherung.'],
          ['Gehäuse und Filter', 'Schützen das Head-Disk-Assembly vor Partikeln und führen interne Luftströmungen.'],
          ['SATA-/SAS-Anschluss', 'Hostschnittstelle sowie Stromversorgung; Protokoll und mechanische Anschlüsse hängen von der Laufwerksklasse ab.'],
        ],
      } },
      { heading: 'Spur, Sektor und Zylinder', paragraphs: [
        'Eine Spur ist ein konzentrischer Datenbereich auf einer Platteroberfläche. Spuren sind in Sektoren beziehungsweise physische Datenblöcke gegliedert. Neben Nutzdaten enthalten die Oberflächen Servo-, Synchronisations- und Fehlerkorrekturinformationen, die dem Host nicht als normale Kapazität erscheinen.',
        'Ein Zylinder bezeichnet bei einem Stapel die Menge der Spuren gleichen Radius auf allen Oberflächen. Früher erlaubte die CHS-Angabe aus Cylinder, Head und Sector eine direkte geometrische Adressierung. Moderne HDDs verwenden Zoned Bit Recording mit unterschiedlich vielen Sektoren je nach Radius und verbergen ihre echte Geometrie. Die vom Laufwerk gemeldeten CHS-Werte sind daher höchstens Kompatibilitätswerte.',
      ], table: {
        headers: ['Begriff', 'Physische Bedeutung', 'Heutige Hostsicht'],
        rows: [
          ['Spur', 'Konzentrischer Bereich einer Oberfläche', 'Nicht direkt durch normale Hostbefehle ausgewählt.'],
          ['Sektor', 'Physische Aufzeichnungs- und Fehlerkorrektureinheit', 'Als logischer Block abstrahiert; physisches und logisches Format können abweichen.'],
          ['Zylinder', 'Spuren gleichen Radius auf mehreren Oberflächen', 'Historischer Geometriebegriff, für moderne LBA-Zugriffe nicht erforderlich.'],
          ['Zone', 'Gruppe von Spuren mit gleicher Sektoranzahl oder Verwaltungsregel', 'Bei ZBR intern; bei Host-managed SMR teilweise für Software sichtbar.'],
        ],
      } },
      { heading: 'LBA und Advanced Format', paragraphs: [
        'Logical Block Addressing nummeriert die für den Host sichtbaren Datenblöcke fortlaufend. Der Controller übersetzt eine LBA in eine interne Position und kann defekte Bereiche durch Reservesektoren ersetzen. Deshalb lässt sich aus einer LBA keine stabile reale Kopf-, Spur- oder Sektorposition ableiten.',
        'Advanced Format verwendet typischerweise physische 4-KiB-Sektoren. 512e-Laufwerke emulieren nach außen logische 512-Byte-Blöcke, während 4Kn-Laufwerke auch logisch 4 KiB bereitstellen. Partitionen und Dateisystemblöcke müssen korrekt ausgerichtet sein. Ein nicht ausgerichteter 512e-Schreibzugriff kann eine Read-Modify-Write-Operation über einen ganzen physischen Sektor auslösen.',
      ], table: {
        headers: ['Format', 'Logischer Block', 'Physischer Sektor', 'Kompatibilität'],
        rows: [
          ['512n', '512 Byte', '512 Byte', 'Historisches natives Format.'],
          ['512e', '512 Byte', '4 KiB', 'Hohe Kompatibilität; korrekte 4-KiB-Ausrichtung wichtig.'],
          ['4Kn', '4 KiB', '4 KiB', 'Keine 512-Byte-Emulation; Host, Firmware und Software müssen 4Kn unterstützen.'],
        ],
      } },
      { heading: 'So liest und schreibt eine HDD', timeline: [
        { label: '1. Hostbefehl', text: 'Betriebssystem und Treiber senden über SATA oder SAS einen Lese- oder Schreibbefehl mit LBA und Blockanzahl.' },
        { label: '2. Interne Zuordnung', text: 'Der Controller prüft Cache, Defektlisten und interne Mappinginformationen und bestimmt Zieloberfläche sowie Datenzone.' },
        { label: '3. Seek', text: 'Der Aktuator bewegt den Kopfstapel auf den benötigten Radius. Servodaten regeln die exakte Spurposition.' },
        { label: '4. Rotationslatenz', text: 'Das Laufwerk wartet, bis der gewünschte Sektor unter dem aktiven Kopf vorbeiläuft.' },
        { label: '5. Übertragung', text: 'Kopf, Vorverstärker und Signalverarbeitung lesen beziehungsweise schreiben die magnetischen Daten.' },
        { label: '6. Fehlerkorrektur', text: 'ECC prüft und korrigiert lesbare Bitfehler; problematische Bereiche können intern neu zugewiesen werden.' },
        { label: '7. Rückmeldung', text: 'Daten oder Abschlussstatus werden an den Host übertragen. Ein Schreibcache kann Abschluss melden, bevor Daten physisch geschrieben sind - sofern Schutz- und Flush-Regeln dies erlauben.' },
      ] },
      { heading: 'Zugriffszeit und Datenrate', paragraphs: [
        'Bei zufälligen Zugriffen dominieren mechanische Positionierungszeit und Rotationslatenz. Viele kleine, verteilte Anfragen liefern deshalb deutlich weniger IOPS als SSDs. Sequenzielle Transfers sind schneller, weil der Kopf auf benachbarten Daten bleibt. Äußere Spuren können wegen ihres größeren Umfangs mehr Sektoren enthalten und höhere sequenzielle Datenraten erreichen.',
        'Eine SATA-Linkrate von 6 Gbit/s ist nicht die reale dauerhafte Platter-Datenrate. Protokolloverhead, Laufwerksmechanik, Zone, Dateigröße, Warteschlangentiefe und Fragmentierung beeinflussen den Durchsatz. Cache-Benchmarks können kurzfristig Werte zeigen, die nicht der dauerhaften Medienleistung entsprechen.',
      ], formulas: [
        { label: 'Mittlere Rotationslatenz - vereinfachtes Modell', formula: 't_rot,mittel = 30 s / Drehzahl in U/min', example: ['7.200 U/min: 30 s / 7.200 = 0,00417 s', 'Mittlere Rotationslatenz ≈ 4,17 ms', 'Zusätzlich kommen Seek-Zeit, Controller- und Übertragungszeit hinzu.'] },
      ] },
      { heading: 'CMR, SMR und HAMR', paragraphs: [
        'Bei Conventional Magnetic Recording (CMR), als Ausprägung moderner senkrechter Aufzeichnung, können Spuren vergleichsweise unabhängig überschrieben werden. Shingled Magnetic Recording (SMR) überlappt benachbarte Spuren wie Dachziegel, weil der Schreibkopf breiter als der Lesekopf ist. Dadurch steigt die Flächendichte, zufälliges Überschreiben kann jedoch ganze Zonen reorganisieren und zu stark schwankender Schreibleistung führen.',
        'Device-managed SMR verbirgt die Zonenverwaltung weitgehend im Laufwerk. Host-aware oder host-managed Varianten beziehen die Software ein. Die Eignung muss anhand des konkreten Modells und Einsatzes geprüft werden, besonders für RAID-Rebuilds, NAS, Datenbanken und dauerhafte Zufallsschreiblast. HAMR erwärmt beim Schreiben einen winzigen Medienbereich kurzzeitig, damit dichteres magnetisches Material ummagnetisiert werden kann. HAMR und CMR/SMR beschreiben unterschiedliche Aspekte und können kombiniert auftreten.',
      ], table: {
        headers: ['Technik', 'Prinzip', 'Praxisfolge'],
        rows: [
          ['CMR / PMR', 'Spuren werden ohne SMR-typische Überlappung geschrieben', 'Vorhersagbarere Zufallsschreiblast und breite Kompatibilität.'],
          ['Device-managed SMR', 'Überlappende Spuren, interne Zonenverwaltung', 'Hohe Kapazität; längere Reorganisation und Leistungseinbrüche möglich.'],
          ['Host-managed SMR', 'Host schreibt zonengerecht und verwaltet Datenflüsse', 'Benötigt ausdrücklich SMR-fähigen Software-Stack.'],
          ['HAMR', 'Kurzzeitige lokale Erwärmung unterstützt das Schreiben dichter Medien', 'Erhöht mögliche Flächendichte; konkrete Produkteigenschaften bleiben modellabhängig.'],
        ],
      } },
      { heading: 'SATA, SAS und Laufwerksklassen', paragraphs: [
        'SATA-HDDs sind in Desktop-, NAS- und günstigen Storage-Systemen verbreitet. SAS-Laufwerke und Enterprise-Plattformen bieten andere Fehlerbehandlung, Dual-Port-Fähigkeit und Verwaltungsfunktionen. Ein mechanisch ähnlicher Anschluss bedeutet nicht, dass SATA-Controller SAS-Laufwerke betreiben können; viele SAS-Controller können dagegen SATA-Laufwerke anbinden, wenn Plattform und Backplane dies unterstützen.',
        'Desktop-, NAS-, Surveillance- und Enterprise-HDDs sind für unterschiedliche Workloads, Vibrationsumgebungen, Duty Cycles und Fehlerbehandlungszeiten ausgelegt. Drehzahl und Kapazität allein reichen zur Auswahl nicht. Datenblatt, CMR-/SMR-Typ, Workload-Rating, Garantie, Sensorik, Geräusch, Energiebedarf und RAID-Freigabe müssen zum Einsatz passen.',
      ] },
      { heading: 'SMART, Defektmanagement und Ausfallbilder', paragraphs: [
        'Self-Monitoring, Analysis and Reporting Technology (SMART) stellt Laufwerksattribute und Selbsttests bereit. Rohwerte und Grenzwerte sind herstellerspezifisch; ein allgemeiner „Gesundheitswert“ kann Probleme vereinfachen oder übersehen. Wiederzugewiesene, ausstehende oder nicht korrigierbare Sektoren, steigende Fehlerraten und fehlgeschlagene Selbsttests sind Warnsignale, aber SMART kann einen plötzlichen mechanischen oder elektronischen Ausfall nicht zuverlässig vorhersagen.',
        'Klickgeräusche, sehr lange Zugriffe, I/O-Fehler, CRC-Fehler oder verschwindende Laufwerke haben unterschiedliche Ursachen. CRC-Fehler können beispielsweise Kabel oder Verbindung betreffen, während wiederzugewiesene Sektoren auf Medienprobleme hindeuten. Bei wichtigen Daten gilt: Zugriffe minimieren, nicht auf dem Original reparieren und zuerst ein geeignetes Image beziehungsweise professionelle Datenrettung erwägen.',
      ], bullets: [
        'SMART-Werte immer mit Herstellerdokumentation und zeitlichem Verlauf bewerten.',
        'Kurze und lange Selbsttests lesen, aber bei instabilem Laufwerk keine unnötige Belastung erzeugen.',
        'SATA-Daten- und Stromversorgung, Port und Kabel getrennt von Medienfehlern prüfen.',
        'Eine Low-Level-Formatierung der realen Servo- und Spurstruktur ist mit normalen Hostwerkzeugen nicht möglich.',
        'Defekte Sektoren werden intern umverteilt; zunehmende Werte sind kein Ersatz für einen Laufwerkstausch.',
      ] },
      { heading: 'HDDs heute sinnvoll einsetzen', paragraphs: [
        'HDDs bleiben wirtschaftlich für große Datenmengen, Backup-Ziele, Archive, Medienbibliotheken und kapazitätsorientierte Storage-Systeme. Für Betriebssysteme, Anwendungen, Datenbanken und stark zufällige I/O-Lasten sind SSDs meist deutlich schneller. Hybride Systeme kombinieren SSD-Tiers oder Caches mit HDD-Kapazität.',
        'RAID erhöht je nach Level Verfügbarkeit oder Leistung, ersetzt aber kein Backup. Gegen versehentliches Löschen, Schadsoftware, Controllerfehler, Diebstahl und Standortschäden helfen getrennte, versionierte Sicherungskopien. Eine ausgemusterte HDD muss je nach Schutzbedarf sicher gelöscht, kryptografisch unbrauchbar gemacht oder physisch fachgerecht vernichtet und anschließend als Elektroschrott entsorgt werden.',
      ] },
    ],
    notes: [
      'Die Begriffe der Ausgangsgrafik - Magnetplatte, Plattenarme, Schreib-/Lesekopf, Spur, Sektoren und Zylinder - wurden vollständig übernommen und erklärt.',
      'Die unscharfe historische Zeichnung wurde durch eine lokale skalierbare SVG mit Aktuator, Spindel, Kopf, Platter, Controller und Detailansicht der Datenspuren ersetzt.',
      'CHS und Zylinder sind als historische Geometrie eingeordnet; heutige Laufwerke verwenden LBA und eine interne, nicht direkt sichtbare Zuordnung.',
      '512n, 512e, 4Kn, Advanced Format und korrekte Partitionsausrichtung wurden ergänzt.',
      'Zugriffszeit wurde in Seek, Rotationslatenz, Übertragung und Controllerzeit zerlegt und durch eine prüfungsgeeignete Beispielrechnung ergänzt.',
      'CMR, device-/host-managed SMR und HAMR wurden ergänzt, ohne die Begriffe als austauschbare Alternativen darzustellen.',
      'SATA, SAS, Laufwerksklassen, SMART, Defektmanagement, Datenrettung und heutige Einsatzgebiete wurden ergänzt.',
    ],
    sources: [
      { label: 'IBM: Spuren, Sektoren, Zylinder und LBA-Einordnung', url: 'https://developer.ibm.com/tutorials/l-lpic1-102-1/' },
      { label: 'IBM: physischer HDD-Aufbau, Aktuator, Köpfe und Defektmanagement', url: 'https://www.ibm.com/support/pages/understanding-hard-drive-media-defects-white-paper-servers' },
      { label: 'Seagate: CMR- und SMR-Einsatz sowie aktuelle Laufwerkszuordnung', url: 'https://www.seagate.com/ca/en/products/cmr-smr-list/' },
      { label: 'Western Digital: CMR und device-managed SMR unterscheiden', url: 'https://support-en.wd.com/app/answers/detailweb/a_id/50697/~/steps-to-determine-if-an-internal-drive-uses-cmr-or-smr-technology' },
      { label: 'Seagate: technische Entwicklung von PMR über SMR zu HAMR', url: 'https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/ti-dm/tech-insights/en-us/docs/TP707-1-1712US_HAMR.pdf' },
      { label: 'Seagate: Funktionsprinzip von HAMR', url: 'https://www.seagate.com/innovation/hamr/' },
    ],
  },
  '7-hardware-speicher-7-2-schulung-speichermedien-pdf': {
    reviewedOn: '24. Juli 2026',
    intro: 'Speichermedien unterscheiden sich nicht nur durch ihre Kapazität. Für die Auswahl zählen Zugriffszeit, sequenzielle Datenrate, IOPS, Schreibfestigkeit, Datenhaltung ohne Strom, Kosten, Bauform, Schnittstelle und der vorgesehene Einsatz. HDD, SSD, Magnetband und optische Medien erfüllen deshalb unterschiedliche Aufgaben. Arbeitsspeicher und Cache werden ergänzend eingeordnet, sind aber keine dauerhaften Massenspeicher.',
    sections: [
      { heading: 'Speicher nach Aufgabe und Technik einordnen', paragraphs: [
        'Nichtflüchtige Speicher behalten Daten ohne Energieversorgung. Dazu gehören magnetische Festplatten und Bänder, Flash-Speicher sowie optische Datenträger. Flüchtige Speicher wie SRAM und DRAM verlieren ihren Inhalt ohne Strom, erreichen dafür sehr kurze Zugriffszeiten und dienen als Cache beziehungsweise Arbeitsspeicher.',
        'Medium, Protokoll, Schnittstelle und Bauform sind getrennte Merkmale. NAND-Flash ist beispielsweise das Speichermedium, NVMe ein Zugriffsprotokoll, PCI Express der Transport und M.2 lediglich eine mögliche Bauform. Aus der Form eines Moduls allein lässt sich deshalb weder das Protokoll noch die Leistung sicher ableiten.',
      ], image: { src: '/images/hardware/speicher/speichermedien-vergleich.svg', alt: 'Vergleich von RAM, NVMe- und SATA-SSD, HDD, Magnetband und optischen Datenträgern nach Geschwindigkeit, Zugriff und Einsatzgebiet', caption: 'Kein Medium ist für jede Aufgabe optimal: Je weiter rechts, desto stärker stehen Kapazität, Kosten und langfristige Aufbewahrung statt kurzer Zugriffszeit im Vordergrund.' } },
      { heading: 'Wichtige Auswahlkriterien', table: {
        headers: ['Kriterium', 'Bedeutung', 'Typische Falle'],
        rows: [
          ['Latenz', 'Zeit bis zum Beginn beziehungsweise Abschluss eines Zugriffs', 'Eine hohe MB/s-Angabe bedeutet nicht automatisch kurze Reaktionszeit.'],
          ['Sequenzielle Datenrate', 'Durchsatz bei großen, zusammenhängenden Transfers', 'Hersteller-Maximalwerte gelten nicht für jede Dateigröße und Dauerlast.'],
          ['IOPS', 'Ein-/Ausgabeoperationen pro Sekunde', 'Nur zusammen mit Blockgröße, Queue Depth sowie Lese-/Schreibanteil vergleichbar.'],
          ['Kapazität und Kosten', 'Nutzbarer Speicherplatz und Kosten pro TB', 'Kompression oder Overprovisioning verändern die tatsächlich nutzbare Menge.'],
          ['Schreibfestigkeit', 'Erlaubte beziehungsweise erwartete Schreibmenge', 'Bei SSDs sind TBW oder DWPD produktbezogen, nicht allein durch NVMe bestimmt.'],
          ['Datenhaltung', 'Erhalt ohne Strom und unter definierten Lagerbedingungen', 'Kein Medium ersetzt regelmäßige Integritätsprüfung und Migration.'],
          ['Verfügbarkeit', 'Ausfallfolgen und Wiederherstellungszeit', 'RAID ist kein Backup; ein schnelles Medium schützt nicht vor Löschen oder Schadsoftware.'],
        ],
      } },
      { heading: 'Magnetische Festplatten: HDD mit SATA oder SAS', paragraphs: [
        'HDDs speichern Daten magnetisch auf rotierenden Plattern. Sie bieten hohe Kapazitäten zu vergleichsweise niedrigen Kosten, reagieren bei vielen zufälligen Zugriffen wegen Seek- und Rotationslatenz aber deutlich langsamer als SSDs. 3,5-Zoll-HDDs sind vor allem in Desktop-, NAS- und Speichersystemen verbreitet; 2,5-Zoll-HDDs wurden häufig in Notebooks und Servern eingesetzt, sind dort heute jedoch weitgehend durch SSDs verdrängt.',
        'SATA und SAS beschreiben Schnittstelle und Protokoll, nicht das Speichermedium. SAS-HDDs sind ebenfalls magnetische Festplatten. Enterprise-SAS bietet unter anderem Dual-Port-Anbindung, umfangreiche Verwaltungsfunktionen und für Server geeignete Fehlerbehandlung. SAS-Laufwerke mit 10.000 oder 15.000 U/min waren schneller als typische SATA-HDDs, wurden im Performance-Tier jedoch weitgehend durch SSDs ersetzt.',
        'IDE beziehungsweise Parallel ATA ist Legacy-Technik für ältere PCs. eSATA führte SATA nach außen und ist heute ebenfalls selten. Eine SATA-Linkrate von 6 Gbit/s ist nicht mit der realen Platter-Datenrate gleichzusetzen. Konkrete Leistung, CMR-/SMR-Verfahren, Workload-Freigabe und Kapazität müssen dem jeweiligen Datenblatt entnommen werden.',
      ] },
      { heading: 'Magnetband: Backup und Langzeitarchiv', paragraphs: [
        'Bandlaufwerke schreiben Daten auf lange Magnetbänder in Kassetten. Der Zugriff erfolgt überwiegend sequenziell: Große Datenströme lassen sich effizient sichern, einzelne weit auseinanderliegende Dateien benötigen jedoch Positionierzeit. Magnetband eignet sich deshalb für große Backups, Archive und offline gelagerte Kopien, nicht als allgemeiner Ersatz für ein Systemlaufwerk.',
        'Die frühere Angabe von 15 TB ist überholt. LTO-10 unterstützt je nach Kassette 30 oder 40 TB native Kapazität und bis zu 400 MB/s native Transferrate. Komprimierte Angaben von bis zu 75 beziehungsweise 100 TB hängen vom Dateninhalt ab und dürfen nicht als garantierte Kapazität verstanden werden. LTO-10 liest oder schreibt keine älteren LTO-Generationen; Kompatibilität muss vor einer Migration geprüft werden.',
        'Band besitzt nicht pauschal weniger Schreibzyklen als eine HDD. Entscheidend sind spezifizierte Medienlebensdauer, Laufwerkszustand, Lagerung, Anzahl der Durchläufe und regelmäßige Lesekontrollen. WORM-Medien, Hardwareverschlüsselung und eine offline entnommene Kassette können Schutzkonzepte ergänzen.',
      ] },
      { heading: 'NAND-Flash und der Aufbau einer SSD', paragraphs: [
        'Eine SSD kombiniert NAND-Flash, Controller, Firmware, Fehlerkorrektur und Mappingtabellen. Flash-Zellen werden seitenweise programmiert und blockweise gelöscht. Der Controller verteilt Schreibvorgänge durch Wear Leveling, bereinigt Blöcke per Garbage Collection und ersetzt fehlerhafte Zellen durch Reservebereiche. TRIM informiert die SSD darüber, welche logischen Blöcke nicht mehr benötigt werden.',
        'Je mehr Bits eine Zelle speichert, desto höher ist typischerweise die Datendichte, während Schreibfestigkeit und direkte Programmiersicherheit anspruchsvoller werden. Der Controller gleicht dies mit ECC, Reserven und Caches aus. SLC speichert ein Bit, MLC im engeren Sinn zwei, TLC drei und QLC vier Bits pro Zelle. Die tatsächliche Haltbarkeit bleibt produkt- und workloadabhängig.',
      ], table: {
        headers: ['NAND-Typ', 'Bits pro Zelle', 'Typische Stärke', 'Typische Abwägung'],
        rows: [
          ['SLC', '1', 'Hohe Schreibfestigkeit und geringe Programmlatenz', 'Geringe Dichte und hohe Kosten; überwiegend Spezialanwendungen.'],
          ['MLC', '2', 'Kompromiss aus Dichte und Haltbarkeit', 'Im Consumer-Markt heute seltener als TLC.'],
          ['TLC', '3', 'Breit eingesetzter Kompromiss für Client- und Enterprise-SSDs', 'Dauerleistung hängt stark von Controller und Cache ab.'],
          ['QLC', '4', 'Hohe Kapazität und niedrige Kosten pro Bit', 'Für schreibintensive Dauerlast nur mit passender Produktauslegung.'],
        ],
      } },
      { heading: 'SATA-SSD', paragraphs: [
        'Eine SATA-SSD nutzt häufig die 2,5-Zoll-Bauform und das AHCI-Protokoll. Es gibt auch M.2-Module mit SATA-Anbindung. Mechanische Teile entfallen, wodurch Zugriffszeit, Geräusch, Stoßfestigkeit und Leistungsaufnahme gegenüber HDDs meist günstiger ausfallen.',
        'SATA III überträgt nominell 6 Gbit/s. Wegen Leitungscodierung und Protokolloverhead liegen sequenzielle Nutzdatenraten guter SATA-SSDs typischerweise im Bereich von rund 500 bis 560 MB/s. Das ist kein Kapazitäts- oder Qualitätsmerkmal: NAND-Typ, Controller, DRAM-Cache, SLC-Schreibcache, Temperatur, Füllstand und Firmware beeinflussen das Verhalten erheblich.',
      ] },
      { heading: 'NVMe über PCI Express', paragraphs: [
        'NVMe ist ein für nichtflüchtige Speicher entwickeltes Protokoll mit parallelen Warteschlangen und geringerem Software-Overhead als ältere AHCI-Pfade. Lokal wird es meist über PCI Express transportiert; NVMe over Fabrics kann NVMe-Kommandos außerdem über Netzwerke wie RDMA oder TCP übertragen.',
        'Eine NVMe-SSD ist nicht automatisch ein M.2-Modul. NVMe-Laufwerke existieren als M.2, 2,5-Zoll-U.2/U.3, PCIe-Steckkarte und in Enterprise-Bauformen wie E1.S oder E3.S. Umgekehrt kann ein M.2-Sockel je nach Mainboard SATA, PCIe/NVMe oder beides unterstützen. Keying, Länge, PCIe-Lanes, Generation, Boot-Unterstützung und Kühlung müssen zusammenpassen.',
      ], table: {
        headers: ['Ebene', 'Beispiele', 'Was sie beschreibt'],
        rows: [
          ['Speichertechnik', 'NAND-Flash', 'Wie Bits physisch gespeichert werden.'],
          ['Protokoll', 'NVMe, AHCI/SATA, SAS', 'Wie Host und Laufwerk Befehle austauschen.'],
          ['Transport', 'PCIe, SATA-Link, SAS-Link, TCP/RDMA', 'Über welchen Pfad Befehle und Daten übertragen werden.'],
          ['Bauform', 'M.2, 2,5 Zoll U.2/U.3, AIC, E1.S, E3.S', 'Mechanische Abmessungen und Anschlussausführung.'],
        ],
      } },
      { heading: 'M.2, U.2/U.3 und PCIe-Steckkarten', paragraphs: [
        'M.2-Module sind kompakt und werden beispielsweise als 2280 mit 22 mm Breite und 80 mm Länge bezeichnet. Ein passiver PCIe-Adapter kann ein M.2-NVMe-Modul mechanisch in einen Steckplatz bringen, stellt aber nicht automatisch Bootfähigkeit, Lane-Aufteilung oder Kühlung sicher. Adapter für mehrere Module können PCIe-Bifurcation oder einen eigenen Switch benötigen.',
        'U.2 bezeichnet eine 2,5-Zoll-Ausführung mit SFF-8639-kompatibler Verbindung, die unter anderem PCIe, SAS oder SATA führen kann. Sie sieht einem SAS-Anschluss ähnlich, ist aber nicht einfach „ein SAS-Stecker“. U.3 vereinheitlicht die Backplane-Anbindung für unterschiedliche Protokolle in geeigneten Serverplattformen. PCIe-AICs und EDSFF-Formate bieten größere Kühlflächen beziehungsweise servicefreundliche Enterprise-Varianten.',
      ] },
      { heading: 'Schreibfestigkeit und Leistungsangaben bei SSDs', paragraphs: [
        'Die Schnittstelle bestimmt nicht die Haltbarkeit. Client- und Enterprise-SSDs unterscheiden sich durch NAND-Auswahl, Reserven, Firmware, Power-Loss-Protection, garantierte Schreiblast und Fehlerbehandlung. TBW gibt die während der Garantie spezifizierte Gesamt-Schreibmenge an. DWPD beschreibt, wie oft die nutzbare Kapazität pro Tag über einen definierten Zeitraum geschrieben werden darf.',
        'Kurze Benchmarkwerte können aus einem schnellen Pseudo-SLC-Cache stammen. Bei langen Schreibvorgängen, hohem Füllstand oder hoher Temperatur kann die Datenrate sinken. Für Datenbanken, Virtualisierung und andere Dauerlasten zählen zusätzlich Random-I/O, Latenzverteilung, Queue Depth, Stromausfallschutz und Steady-State-Verhalten.',
      ], formulas: [
        { label: 'DWPD aus TBW', formula: 'DWPD = TBW / (Kapazität in TB × Garantietage)', example: ['SSD: 3,84 TB, 7.008 TBW, Garantiezeit 5 Jahre', 'Garantietage: 5 × 365 = 1.825', 'DWPD = 7.008 / (3,84 × 1.825) = 1 Laufwerksfüllung pro Tag'] },
      ] },
      { heading: 'NOR-Flash und hybride Laufwerke richtig einordnen', paragraphs: [
        'NOR-Flash erlaubt schnellen wahlfreien Lesezugriff und kann Code direkt ausführen. Es wird häufig für Firmware, Bootcode und eingebettete Systeme eingesetzt. Klassische SSDs für PCs und Server basieren dagegen auf NAND; eine allgemeine Kategorie „NOR-SSD“ spielt dort praktisch keine Rolle.',
        'Eine SSHD kombiniert HDD und einen kleinen Flash-Cache. Häufig gelesene Daten können beschleunigt werden, die dauerhafte Hauptkapazität bleibt jedoch mechanisch. SSHDs waren besonders für Notebooks mit nur einem Laufwerksschacht interessant. Durch günstige SATA- und NVMe-SSDs sind sie heute eine Nischen- beziehungsweise Legacy-Lösung.',
      ] },
      { heading: 'Optische Datenträger', paragraphs: [
        'CD, DVD und Blu-ray speichern Informationen in einer optisch ausgelesenen Spur. Gepresste ROM-Medien, einmal beschreibbare R-Medien und wiederbeschreibbare RE/RW-Varianten unterscheiden sich technisch und in ihrer Eignung. Blu-ray wird mit „Blu-ray“ geschrieben, nicht „Blue-Ray“.',
        'Optische Medien können für Softwareverteilung, Offline-Kopien und kleinere Archive sinnvoll sein. Kapazität, Schreibgeschwindigkeit und Laufwerksverfügbarkeit liegen jedoch deutlich hinter modernen Massenspeichern. Die tatsächliche Lebensdauer hängt von Medientyp, Herstellung, Brennqualität, Lagerung und Lesegerät ab. Holografische Speicher wurden als Technik entwickelt, sind aber kein übliches aktuelles PC-Speichermedium.',
      ], table: {
        headers: ['Familie', 'Typische Kapazität pro Schicht/Medium', 'Einordnung'],
        rows: [
          ['CD', 'etwa 650 bis 700 MB', 'Audio, historische Softwareverteilung und kleine Datenmengen.'],
          ['DVD', '4,7 GB einlagig; 8,5 GB zweilagig', 'Video, Software und Offline-Daten.'],
          ['Blu-ray', '25 GB einlagig; 50 GB zweilagig; BDXL höher', 'HD-Video und größere optische Datensätze.'],
        ],
      } },
      { heading: 'Flüchtige Speicher: SRAM, DRAM und Grafikspeicher', paragraphs: [
        'SRAM bedeutet Static Random Access Memory, nicht „Synchronous RAM“. SRAM benötigt keinen Refresh und wird wegen seiner Geschwindigkeit vor allem in Caches eingesetzt. DRAM speichert Bits in Zellen, die regelmäßig aufgefrischt werden müssen, und bildet den Hauptspeicher.',
        'SDRAM arbeitet synchron zu einem Takt. DDR-SDRAM überträgt Daten an beiden Taktflanken; aktuelle Generationen sind elektrisch und mechanisch nicht beliebig austauschbar. GDDR ist für hohe Bandbreite bei Grafikkarten optimiert, HBM stapelt Speicherchips und bindet sie über ein sehr breites Interface an. Diese Speicher sind flüchtig und keine Alternative zu SSD- oder HDD-Datensicherung.',
      ] },
      { heading: 'ECC, Registered und Unbuffered RAM', paragraphs: [
        'ECC-Speicher ergänzt Prüfbits. Übliche SECDED-Verfahren können einen einzelnen Bitfehler korrigieren und einen doppelten Bitfehler erkennen; moderne Plattformen können weitere Schutzverfahren einsetzen. ECC funktioniert nur, wenn Prozessor, Speichercontroller, Mainboard, Firmware und Modul die passende Betriebsart unterstützen.',
        'Registered DIMMs puffern Steuer- und Adresssignale, um die elektrische Last bei vielen oder großen Modulen zu reduzieren. Das ermöglicht hohe Serverkapazitäten, verlängert aber nicht pauschal die Lebensdauer eines Moduls. Unbuffered DIMMs verbinden diese Signale direkter und sind in Desktop-Systemen üblich. RDIMM und UDIMM dürfen normalerweise nicht gemischt werden.',
      ], table: {
        headers: ['Merkmal', 'Aussage'],
        rows: [
          ['Kapazität', 'Wie viele GiB oder TiB nutzbar sind; GB und GiB unterscheiden.'],
          ['Datenrate', 'Bei DDR-Modulen meist als MT/s anzugeben, nicht ungenau nur als MHz.'],
          ['Timings', 'Wartezeiten in Taktzyklen, etwa CL; nur zusammen mit der Datenrate zeitlich bewertbar.'],
          ['Kanäle', 'Parallel nutzbare Speicherpfade erhöhen die mögliche Bandbreite.'],
          ['ECC/Modultyp', 'Muss von der gesamten Plattform unterstützt werden.'],
        ],
      } },
      { heading: 'Passendes Medium für typische Aufgaben', table: {
        headers: ['Aufgabe', 'Naheliegende Wahl', 'Begründung'],
        rows: [
          ['Betriebssystem und Anwendungen', 'NVMe- oder SATA-SSD', 'Kurze Zugriffszeit und gute Random-I/O-Leistung.'],
          ['Datenbank/Virtualisierung', 'Passend ausgelegte Enterprise-SSD', 'Vorhersagbare Latenz, Schreibfestigkeit und optional Power-Loss-Protection.'],
          ['Große aktive Datenbestände', 'HDD-Array, SSD-Tier oder Kombination', 'Kapazitätskosten gegen Leistungsbedarf abwägen.'],
          ['Langzeitarchiv und Offline-Backup', 'LTO-Band oder geeignetes optisches/entnehmbares Medium', 'Niedrige Kosten, Trennung vom Produktivsystem und definierte Aufbewahrung.'],
          ['Firmware und Bootcode in Geräten', 'NOR-Flash oder geeigneter Embedded-Flash', 'Direkter Lesezugriff und nichtflüchtige Speicherung.'],
          ['Arbeitsspeicher', 'DRAM passend zur Plattform', 'Hohe Bandbreite und kurze Zugriffszeit; Inhalt ist flüchtig.'],
        ],
      }, paragraphs: [
        'Ein professionelles Speicherkonzept kombiniert häufig mehrere Ebenen: RAM und Cache für aktive Daten, SSD für latenzkritische Anwendungen, HDD für große Kapazität und getrennte Backup- oder Archivmedien. Integritätsprüfungen, dokumentierte Wiederherstellungstests und rechtzeitige Migration gehören unabhängig vom Medium dazu.',
      ] },
    ],
    notes: [
      'Alle Inhalte des Ausgangsdokuments wurden übernommen: HDD, Bandlaufwerke, SAS, NAND- und NOR-Flash, SATA- und NVMe-SSD, M.2, U.2, PCIe-Karten, SSHD, optische Medien, Cache, RAM, SRAM, DRAM, SDRAM, DDR, GDDR, ECC sowie Registered und Unbuffered RAM.',
      'Veraltete feste Obergrenzen für HDD, SSD und Band wurden entfernt beziehungsweise anhand aktueller LTO-10-Daten ersetzt.',
      'SAS-Festplatten werden korrekt als HDDs mit SAS-Anbindung eingeordnet und nicht mehr als eigenständiges Speichermedium dargestellt.',
      'M.2, U.2/U.3 und AIC werden als Bauformen beziehungsweise Anschlussausführungen von NVMe als Protokoll und PCIe als Transport getrennt.',
      'Die Aussagen zu NOR-SSDs, SSHDs und PCIe-NVMe als Garantie für hohe Schreibfestigkeit wurden fachlich korrigiert.',
      'SRAM wurde von „Synchronous“ zu „Static Random Access Memory“ korrigiert. Registered RAM reduziert elektrische Last, verlängert aber nicht pauschal die Lebensdauer.',
      'Aktuelle Themen wie EDSFF, NVMe over Fabrics, TLC/QLC, TBW, DWPD, TRIM, Wear Leveling, Power-Loss-Protection und Steady-State-Leistung wurden ergänzt.',
    ],
    sources: [
      { label: 'NVM Express: aktuelle NVMe-Spezifikationen und unterstützte Transporte/Formfaktoren', url: 'https://nvmexpress.org/specifications/' },
      { label: 'NVM Express: M.2, U.2, AIC und EDSFF korrekt einordnen', url: 'https://nvmexpress.org/nvme-form-factors-blog-series-part-ii-nvme-building-blocks-controller-buffer-memory-media-and-form-factors/' },
      { label: 'LTO Program: LTO-10 Kapazität, Transferrate und Funktionen', url: 'https://www.lto.org/lto-10/' },
      { label: 'LTO Program: Generationen-Kompatibilität', url: 'https://www.lto.org/lto-generation-compatibility/' },
      { label: 'Micron: SSD-Grundlagen und Entwicklung von SLC bis QLC', url: 'https://www.micron.com/about/micron-glossary/solid-state-drives' },
      { label: 'Micron: NAND-Flash und QLC-Einordnung', url: 'https://www.micron.com/products/storage/nand-flash' },
      { label: 'Seagate: aktuelle HDD-Techniken und CMR-/SMR-Zuordnung', url: 'https://www.seagate.com/ca/en/products/cmr-smr-list/' },
    ],
  },
}
