export type ContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  codeBlocks?: { label: string; code: string }[]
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
      { heading: 'DDR4, DDR5, DIMM und SO-DIMM erkennen', paragraphs: [
        'DDR4 und DDR5 bezeichnen die Speichergeneration. DIMM und SO-DIMM bezeichnen dagegen die Bauform. Ein DDR4-UDIMM und ein DDR5-UDIMM besitzen zwar jeweils 288 Kontakte, verwenden aber unterschiedliche Kerben, elektrische Belegungen und Spannungen. Sie sind nicht austauschbar. Bei den kompakten Modulen besitzt DDR4 SO-DIMM 260 Kontakte und DDR5 SO-DIMM 262 Kontakte.',
        'Die Kerben in der Grafik sind bewusst deutlich hervorgehoben. In der Praxis darf ein Modul niemals allein nach Augenmaß ausgewählt oder mit Kraft eingesetzt werden. Mainboardhandbuch, Speichergeneration, Bauform, Modulart, Kapazitätsgrenzen und Herstellerfreigaben müssen zusammenpassen.',
      ], image: { src: '/images/hardware/speicher/ram-ddr4-ddr5-formfaktoren.svg', alt: 'Schematischer Vergleich von DDR4 und DDR5 als DIMM und SO-DIMM mit unterschiedlichen Kerben und Pinzahlen', caption: 'Generation und Bauform: DDR4 und DDR5 verwenden unterschiedliche Kerben und Belegungen. DIMMs sind lang, SO-DIMMs kompakter.' } },
      { heading: 'ECC, UDIMM und Registered DIMM unterscheiden', paragraphs: [
        'ECC und Registered beschreiben nochmals andere Eigenschaften. ECC ergänzt Prüfinformationen zur Erkennung und Korrektur von Speicherfehlern. Registered bedeutet, dass ein Register beziehungsweise Register Clock Driver Befehls-, Adress- und Taktsignale puffert. Deshalb kann es sowohl ECC UDIMMs als auch ECC RDIMMs geben. Ein RDIMM ist nicht einfach nur ein „DIMM mit ECC“.',
        'DDR5 besitzt unabhängig vom Modulformat On-Die-ECC innerhalb jedes DRAM-Chips. Diese interne Korrektur verbessert die Fertigungs- und Zellzuverlässigkeit, stellt dem Speichercontroller aber nicht automatisch die zusätzlichen Prüfbits eines System-ECC-Moduls bereit. Ein gewöhnliches DDR5-UDIMM wird dadurch nicht zu einem ECC-UDIMM.',
        'RDIMMs tragen wegen ihrer Kapazität und Organisation häufig deutlich mehr Speicherbausteine und können auf einer Modulseite in zwei Reihen bestückt sein. Die sichtbare Anzahl oder Anordnung der Chips ist jedoch kein sicherer Beleg für ECC, Registered oder die Rank-Anzahl; entscheidend sind Modulkennzeichnung, SPD-Daten und Plattformdokumentation.',
      ], image: { src: '/images/hardware/speicher/ram-ecc-udimm-rdimm.svg', alt: 'Schematischer Vergleich von UDIMM ohne ECC, ECC UDIMM und Registered ECC DIMM mit Register Clock Driver', caption: 'Schutz und Pufferung: ECC ergänzt Prüfbits; Registered puffert Steuer- und Adresssignale. Beide Eigenschaften können gemeinsam vorkommen.' }, table: {
        headers: ['Bezeichnung', 'Beschreibt', 'Typische Merkmale', 'Nicht daraus ableiten'],
        rows: [
          ['DDR4', 'Speichergeneration', '1,2 V; DIMM 288 Pins; SO-DIMM 260 Pins', 'Bauform, ECC oder Registered sind nicht automatisch festgelegt.'],
          ['DDR5', 'Speichergeneration', '1,1 V; DIMM 288 Pins; SO-DIMM 262 Pins; PMIC und zwei Subchannels', 'On-Die-ECC bedeutet nicht automatisch System-ECC.'],
          ['DIMM', 'Lange Modulbauform', 'Typisch Desktop, Workstation und Server', 'Kann UDIMM, RDIMM, ECC oder Non-ECC sein.'],
          ['SO-DIMM', 'Kompakte Modulbauform', 'Typisch Notebook, Mini-PC und kompakte Systeme', 'Nicht jedes Notebook verwendet steckbare Module; verlöteter RAM und CAMM2 existieren ebenfalls.'],
          ['ECC', 'Fehlererkennung/-korrektur auf Systemebene', 'Zusätzliche Prüfbits; Plattformunterstützung erforderlich', 'Chipanzahl und Aufdruck allein sind keine sichere Kompatibilitätsprüfung.'],
          ['UDIMM', 'Ungepufferte Signalanbindung', 'Kurzer Signalpfad; häufig Client-Systeme', 'UDIMM kann Non-ECC oder ECC sein.'],
          ['RDIMM', 'Registrierte Befehls-/Adresssignale', 'RCD reduziert elektrische Last; typisch Server', 'Nicht mit UDIMM mischen; passende CPU und Plattform erforderlich.'],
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
      { label: 'Crucial: DDR4 und DDR5 - Pinzahlen, Kerben, Spannung und Subchannels', url: 'https://uk.crucial.com/articles/about-memory/everything-about-ddr5-ram' },
      { label: 'Kingston: DDR5-Modulformen von UDIMM und SO-DIMM bis RDIMM', url: 'https://www.kingston.com/en/blog/pc-performance/ddr5-overview' },
      { label: 'Kingston: ECC, Unbuffered und Registered Server Memory', url: 'https://www.kingston.com/en/support/technical/products/server-memory' },
      { label: 'Micron: DDR5 On-Die-ECC und System-RAS unterscheiden', url: 'https://www.micron.com/about/blog/company/partners/redefining-performance-with-ddr5-and-4th-gen-intel-xeon-scalable' },
      { label: 'Micron: Registered DIMMs und elektrische Entlastung des Speichercontrollers', url: 'https://www.micron.com/products/memory/dram-modules/rdimm' },
    ],
  },
  '7-hardware-speicher-7-3-partitionierung-bios-uefi-pdf': {
    reviewedOn: '27. Juli 2026',
    intro: 'Vor einer Betriebssysteminstallation müssen Firmware-Modus, Partitionsschema, Bootloader, Dateisysteme und Zielmedium zusammenpassen. Aktuelle PCs starten normalerweise per UEFI von einem GPT-Datenträger. BIOS mit MBR bleibt für ältere Systeme und Kompatibilitätsfälle wichtig, besitzt aber deutliche Grenzen. Partitionieren beschreibt dabei nur das Aufteilen eines Datenträgers; Formatieren legt anschließend ein Dateisystem in einer Partition oder einem logischen Volume an.',
    sections: [
      { heading: 'Vom Einschalten bis zum Betriebssystem', paragraphs: [
        'Firmware initialisiert Prozessor, Speicher und notwendige Geräte, wählt anhand ihrer Startreihenfolge einen Bootpfad und übergibt die Kontrolle an einen Bootloader. Dieser lädt Betriebssystemkern, Initial-RAM-Dateisysteme und Treiber beziehungsweise startet weitere Bootmanager. Erst das Betriebssystem stellt anschließend seine vollständige Laufzeitumgebung bereit.',
        'Für eine Installation werden ein zum Zielsystem passendes Startmedium, Zugriff auf Installationsdaten, ein vorbereiteter Datenträger und eine geplante Systemkonfiguration benötigt. Installationsdaten können lokal auf USB, DVD oder einem Image liegen oder über aktuelle Netzwerkverfahren wie PXE, HTTP Boot und ein Deployment-System bereitgestellt werden. FTP ist dafür heute nicht die einzige und häufig nicht die bevorzugte Möglichkeit.',
      ], image: { src: '/images/hardware/speicher/partitionierung-bootmodelle.svg', alt: 'Vergleich der Startketten BIOS mit MBR und UEFI mit GPT sowie redundanter Aufbau einer GUID Partition Table', caption: 'BIOS/MBR und UEFI/GPT sind unterschiedliche Startmodelle. UEFI lädt eine EFI-Anwendung aus der EFI System Partition; GPT hält Header und Partitionseinträge zusätzlich als Sicherung am Datenträgerende.' } },
      { heading: 'BIOS: historischer PC-Firmwarestandard', paragraphs: [
        'BIOS steht für Basic Input/Output System. Es initialisiert klassische PC-Hardware, führt den Power-on Self-Test aus, wählt ein Startgerät und lädt beim Festplattenstart den ersten Sektor an die Adresse 0000:7C00. Der dortige MBR-Bootcode muss mit sehr wenig Platz auskommen und lädt deshalb meist weitere Bootloaderstufen.',
        'Der Prozessor startet auf x86 zunächst in einem zum Real Mode kompatiblen Zustand. Daraus folgt jedoch nicht, dass das Betriebssystem nur 16-Bit-Code oder höchstens 1 MiB RAM verwenden kann. Der Bootloader beziehungsweise Kernel schaltet später in Protected Mode oder Long Mode und verwendet den verfügbaren Adressraum. Die Real-Mode-Grenze betrifft die frühe Startphase und die klassischen BIOS-Dienste.',
        'Die Bytes 55 AA am Ende eines MBR kennzeichnen einen gültig aufgebauten Bootsektor. Sie allein beweisen weder, dass ein funktionsfähiges Betriebssystem vorhanden ist, noch machen sie ein Medium automatisch startfähig. Ob und wie BIOS-Firmware Signatur, Bootcode und aktive Partition auswertet, gehört zum jeweiligen Bootpfad.',
      ] },
      { heading: 'UEFI: moderner Firmwarestandard', paragraphs: [
        'UEFI steht für Unified Extensible Firmware Interface. Der aktuelle Standard ist UEFI 2.11. UEFI definiert Boot Manager, Gerätepfade, Variablen, ausführbare EFI-Anwendungen, Laufzeitdienste und Protokolle. Grafische Oberflächen und Netzwerkfunktionen sind möglich, aber nicht jede Firmware muss jede Komfortfunktion anbieten.',
        'Beim normalen Datenträgerstart liest UEFI eine EFI-Anwendung aus der EFI System Partition (ESP). Die ESP verwendet ein von UEFI unterstütztes FAT-Dateisystem; auf heutigen Windows-x64-Systemen ist FAT32 üblich und vorgeschrieben. UEFI „versteht“ deshalb nicht pauschal jedes FAT- oder beliebige Dateisystem. Boot-Einträge liegen als Firmwarevariablen vor und verweisen auf eine konkrete Datei, beispielsweise den Windows Boot Manager oder GRUB/shim.',
        'CSM steht für Compatibility Support Module und emuliert Teile des historischen BIOS-Starts. Es ist auf vielen aktuellen Plattformen nicht mehr vorhanden oder standardmäßig deaktiviert. Für Neuinstallationen wird UEFI ohne CSM empfohlen. Ein System kann dennoch mehrere UEFI-Bootloader, Installationsmedien und Rettungssysteme besitzen; UEFI schließt einen Rescue-Start keineswegs aus.',
      ], table: {
        headers: ['Merkmal', 'Legacy-BIOS', 'UEFI'],
        rows: [
          ['Bootquelle', 'Bootcode im ersten Sektor, anschließend weitere Stufen', 'EFI-Anwendung aus einer ESP oder über einen definierten Netzwerkpfad'],
          ['Datenträgerschema beim Windows-Systemstart', 'Üblicherweise MBR', 'GPT erforderlich'],
          ['Bootverwaltung', 'Bootreihenfolge und Bootcode auf Datenträgern', 'Firmwarevariablen mit Geräte- und Dateipfaden'],
          ['Sicherer Start', 'Kein standardisiertes Secure Boot', 'Secure Boot kann EFI-Images vor der Ausführung prüfen'],
          ['Aktuelle Bedeutung', 'Legacy- und Spezialfälle', 'Standard für moderne PCs und Server'],
        ],
      } },
      { heading: 'Secure Boot richtig einordnen', paragraphs: [
        'Secure Boot ist ein UEFI-Mechanismus zur Signaturprüfung von EFI-Treibern und Bootanwendungen. Die Firmware vertraut Schlüsseln und Zertifikaten in ihren Signaturdatenbanken und verweigert Images, deren Signatur nicht vertrauenswürdig ist oder die gesperrt wurden. Secure Boot verschlüsselt den Datenträger nicht und ersetzt weder TPM, BitLocker/LUKS noch die Sicherheitsfunktionen des Betriebssystems.',
        'Freie Betriebssysteme werden nicht grundsätzlich ausgeschlossen. Viele Linux-Distributionen verwenden einen signierten shim-Bootloader und eine weitere Vertrauenskette. Eigene Schlüssel oder ein deaktivierter Secure-Boot-Modus sind je nach Plattform ebenfalls möglich. Entscheidend sind Firmwarekonfiguration, Signaturen und Richtlinien, nicht die Lizenzform des Betriebssystems.',
      ], bullets: [
        'Secure Boot setzt UEFI-Betrieb ohne aktives Legacy-CSM voraus.',
        'Ein gültig signierter Bootloader kann trotzdem verwundbar sein; Sperrlisten und Updates bleiben notwendig.',
        'Firmwarepasswort, TPM, Laufwerksverschlüsselung und Secure Boot schützen unterschiedliche Angriffsflächen.',
        'Vor Firmware- oder Schlüsseländerungen Wiederherstellungsschlüssel einer Laufwerksverschlüsselung sichern.',
      ] },
      { heading: 'Installationsplanung', timeline: [
        { label: '1. Hardware und Daten sichern', text: 'Kompatibilität prüfen, wichtige Daten extern sichern und die exakte Zielplatte identifizieren.' },
        { label: '2. Startmodus festlegen', text: 'Für aktuelle Systeme UEFI wählen, CSM nach Möglichkeit deaktivieren und Secure-Boot-Anforderungen klären.' },
        { label: '3. Installationsquelle vorbereiten', text: 'USB-, optisches oder Netzwerkmedium passend zum Firmwaremodus erstellen und Integrität prüfen.' },
        { label: '4. Partitionsschema planen', text: 'GPT, ESP, Betriebssystem-, Daten-, Swap- und Recovery-Bereiche anhand des Einsatzzwecks festlegen.' },
        { label: '5. Partitionieren und formatieren', text: 'Partitionstabelle und Partitionen anlegen, anschließend passende Dateisysteme oder Volume-Manager einrichten.' },
        { label: '6. Betriebssystem installieren', text: 'Bootloader, Benutzer, Hostname, Netzwerk, Mountpunkte, Zeitzone und weitere Systemeinstellungen konfigurieren.' },
        { label: '7. Start und Wiederherstellung testen', text: 'UEFI-Boot-Eintrag, Secure Boot, Updates, Rettungsmedium und Wiederherstellungsweg kontrollieren.' },
      ] },
      { heading: 'Was ist eine Partition?', paragraphs: [
        'Eine Partition ist ein zusammenhängender, durch Start-LBA und Länge beschriebener Bereich eines Blockgeräts. Die Partitionstabelle beschreibt diese Bereiche und ihre Typen. Erst ein Dateisystem wie NTFS, ext4, XFS oder FAT32 macht eine normale Dateiablage möglich. Alternativ kann eine Partition als Swap, RAID-Mitglied, verschlüsselter Container, Physical Volume oder ZFS-vdev dienen.',
        'Partitionen können Betriebssystem, Benutzerdaten, Recovery-Umgebung und andere Aufgaben trennen. Linux kann Dateisysteme mit unterschiedlichen Mountoptionen einbinden, etwa read-only, noexec, nosuid oder nodev. Solche Optionen reduzieren bestimmte Risiken, sind aber kein vollständiges Sicherheitskonzept. Eine separate /tmp-Partition ist möglich, heute werden dafür auch tmpfs, Namespaces und systemd-Mechanismen verwendet.',
        'Eine pauschale Leistungssteigerung durch mehrere Partitionen ist bei demselben physischen Medium nicht zu erwarten. Vorteile entstehen eher durch Organisation, Wiederherstellung, getrennte Kapazitätsgrenzen, verschiedene Dateisysteme oder die Verteilung auf wirklich unabhängige Datenträger.',
      ] },
      { heading: 'CHS und LBA', paragraphs: [
        'CHS adressiert historische Laufwerke über Cylinder, Head und Sector. Die Geometrie passte schon bei späteren HDDs nicht mehr direkt zur realen Anordnung und wurde durch Übersetzungen erweitert. Moderne Betriebssysteme und Controller verwenden Logical Block Addressing (LBA): Blöcke werden vom Anfang des Geräts fortlaufend nummeriert.',
        'Partitionstabellen speichern Start und Länge deshalb heute als LBA-Werte. Bei MBR existieren zusätzlich historische CHS-Felder, die moderne Werkzeuge meist nur noch als Kompatibilitätswerte setzen. Bei GPT spielen CHS-Werte keine Rolle.',
      ] },
      { heading: 'Aufbau des Master Boot Record', paragraphs: [
        'Der MBR belegt den ersten logischen Sektor, typischerweise 512 Byte an LBA 0. Das klassische Layout enthält bis zu 440 Byte Bootcode, eine 4 Byte lange Datenträgersignatur, zwei reservierte Byte, vier Partitionseinträge zu je 16 Byte und die Abschlusskennung 55 AA. Manche Bootloader verwenden Teilbereiche abweichend; die Tabelle und Signatur müssen jedoch an ihren festgelegten Positionen liegen.',
        'Jeder Partitionseintrag enthält unter anderem Boot-Indikator, historischen Start- und End-CHS-Wert, einen 1-Byte-Typcode, Start-LBA und Anzahl der Sektoren. Der Boot-Indikator 80h kennzeichnet die aktive Partition; 00h bedeutet nicht aktiv. Der Typcode beschreibt die erwartete Verwendung, ist aber kein zuverlässiger Ersatz für die Prüfung des tatsächlichen Inhalts.',
      ], image: { src: '/images/hardware/speicher/mbr-datentraegeraufbau.svg', alt: 'Aufteilung eines klassischen MBR-Datenträgers mit Bootcode, Datenträgersignatur, Partitionstabelle, Bootsektorkennung und Partitionen', caption: 'MBR im direkten Vergleich zu GPT: Sämtliche Verwaltungsdaten liegen nur in LBA 0. Es gibt weder einen Sicherungsheader noch Prüfsummen für die Partitionstabelle.' }, table: {
        headers: ['Offset', 'Größe', 'Inhalt'],
        rows: [
          ['0x000', 'bis 440 Byte', 'Bootcode der ersten Stufe beziehungsweise frei verwendbarer Bereich'],
          ['0x1B8', '4 Byte', 'Windows/NT-Datenträgersignatur'],
          ['0x1BC', '2 Byte', 'reserviert'],
          ['0x1BE', '64 Byte', 'vier Partitionseinträge mit jeweils 16 Byte'],
          ['0x1FE', '2 Byte', 'Bootsektorkennung 55 AA'],
        ],
      } },
      { heading: 'Primäre, erweiterte und logische MBR-Partitionen', paragraphs: [
        'Die MBR-Tabelle besitzt nur vier Einträge. Diese können vier primäre Partitionen beschreiben oder einen Eintrag für eine erweiterte Partition verwenden. Die erweiterte Partition ist ein Container; innerhalb davon bilden Extended Boot Records eine verkettete Liste logischer Partitionen.',
        'Ein EBR enthält normalerweise keinen für den Start benötigten Haupt-Bootcode. Sein erster relevanter Eintrag beschreibt die zugehörige logische Partition, ein weiterer verweist relativ zum Anfang der erweiterten Partition auf den nächsten EBR. Praktische Betriebssystemgrenzen verhindern eine tatsächlich unbegrenzte Anzahl logischer Partitionen.',
      ], table: {
        headers: ['MBR-Typ', 'Bedeutung'],
        rows: [
          ['Primär', 'Direkt in einem der vier MBR-Einträge beschrieben.'],
          ['Erweitert', 'Container für logische Partitionen; historische Typcodes sind unter anderem 05h und 0Fh.'],
          ['Logisch', 'Innerhalb der erweiterten Partition über eine EBR-Kette beschrieben.'],
        ],
      } },
      { heading: 'Die MBR-Kapazitätsgrenze', paragraphs: [
        'Start-LBA und Sektoranzahl sind im MBR jeweils 32 Bit breit. Bei 512 Byte großen logischen Sektoren können dadurch maximal 2³² Sektoren adressiert werden. Das ergibt 2 TiB. 4Kn-Geräte verschieben die mathematische Grenze auf 16 TiB, lösen aber nicht die übrigen MBR-Einschränkungen und können Kompatibilitätsprobleme verursachen. Für aktuelle große Datenträger ist GPT die richtige Wahl.',
      ], formulas: [
        { label: 'MBR-Grenze bei 512-Byte-Sektoren', formula: '2³² Sektoren × 512 Byte = 2.199.023.255.552 Byte', example: ['2.199.023.255.552 Byte ÷ 1.099.511.627.776 Byte/TiB', '= 2 TiB adressierbarer Bereich'] },
      ] },
      { heading: 'GUID Partition Table (GPT)', paragraphs: [
        'GPT steht für GUID Partition Table und ist Bestandteil des UEFI-Standards. Sie verwendet 64-Bit-LBA-Felder, global eindeutige Kennungen für Datenträger, Partitionstyp und einzelne Partition, CRC32-Prüfsummen sowie eine Sicherung der Verwaltungsdaten am Ende des Datenträgers.',
        'LBA 0 enthält weiterhin einen Protective MBR. Sein Typcode EEh signalisiert älteren MBR-Werkzeugen, dass der Datenträger belegt ist. Der primäre GPT-Header liegt üblicherweise an LBA 1, danach folgt das primäre Partition Entry Array. Am Datenträgerende liegen Sicherungseinträge und Backup-Header. Das erlaubt Erkennung und begrenzte Reparatur beschädigter Verwaltungsdaten, ersetzt aber kein Backup der Nutzdaten.',
        'Der Standard erlaubt sehr große Datenträger; die konkrete Grenze hängt von logischer Blockgröße, Betriebssystem, Treibern und Implementierung ab. Windows legt bei GPT standardmäßig Platz für 128 Partitionseinträge an und unterstützt damit bis zu 128 Partitionen pro Datenträger. Die oft genannte theoretische 8-ZiB-Grenze gilt für 64-Bit-LBA bei 512-Byte-Blöcken, ist aber keine allgemeine Produktfreigabe.',
      ], table: {
        headers: ['Eigenschaft', 'MBR', 'GPT'],
        rows: [
          ['Adressierung', '32-Bit Start-LBA und Sektoranzahl', '64-Bit-LBA-Felder'],
          ['Partitionen', 'Vier primäre Einträge; mehr über erweiterte Partition', 'Unter Windows standardmäßig bis zu 128 Einträge'],
          ['Typkennung', '1-Byte-Typcode', '128-Bit-Typ-GUID'],
          ['Identität', 'Optionale 32-Bit-Datenträgersignatur', 'Disk GUID und eindeutige Partition GUIDs'],
          ['Integritätsprüfung', 'Keine Prüfsumme der Tabelle', 'CRC32 für Header und Partition Entry Array'],
          ['Redundanz', 'Keine standardmäßige Sicherung', 'Primärer und Backup-Header mit Eintragsarrays'],
        ],
      } },
      { heading: 'Wichtige GPT-Partitionstypen', paragraphs: [
        'Eine Typ-GUID beschreibt die vorgesehene Verwendung einer Partition. Die einzelne Partition besitzt zusätzlich eine eigene Unique Partition GUID. Beides darf nicht verwechselt werden. Ein Dateisystem lässt sich nicht allein aus der Typ-GUID sicher bestimmen.',
      ], table: {
        headers: ['Partitionstyp', 'Einsatz'],
        rows: [
          ['EFI System Partition (ESP)', 'Enthält EFI-Bootloader, Treiber und Bootmanagerdaten; FAT-Dateisystem.'],
          ['Microsoft Reserved (MSR)', 'Reservierter Verwaltungsbereich auf Windows-GPT-Datenträgern.'],
          ['Microsoft Basic Data', 'Typischer Bereich für NTFS, ReFS oder andere Windows-Datenvolumes.'],
          ['Windows Recovery', 'Windows Recovery Environment und Hersteller-/Wiederherstellungsfunktionen.'],
          ['Linux filesystem data', 'Allgemeine Linux-Dateisystempartition.'],
          ['Linux swap', 'Auslagerungsbereich und optionaler Ruhezustand, passend dimensioniert.'],
          ['Linux LVM', 'Physical Volume für den Logical Volume Manager.'],
          ['BIOS boot partition', 'Kleiner Bereich für GRUB-Code bei BIOS-Start von GPT, kein Dateisystem.'],
        ],
      } },
      { heading: 'ESP, MSR, Betriebssystem und Recovery bei Windows', paragraphs: [
        'Eine typische UEFI-Windows-Installation auf GPT enthält eine FAT32-formatierte EFI System Partition, eine Microsoft Reserved Partition, die Windows-Partition und eine getrennte Windows-Recovery-Partition. Größen und Reihenfolge richten sich nach der aktuellen Microsoft-Dokumentation und dem Deployment-Szenario; starre, aus älteren Versionen übernommene Werte sollten nicht ungeprüft verwendet werden.',
        'Der UEFI-Modus und das Partitionsschema des Systemdatenträgers müssen zusammenpassen. Wird Windows Setup im UEFI-Modus gestartet, erwartet es für den Systemstart GPT. Wird das Medium versehentlich im Legacy-Modus gestartet, kann eine falsche Installation oder eine Fehlermeldung entstehen. Zusätzliche reine Datenträger können unabhängig vom Systemstart MBR oder GPT verwenden, wobei GPT meist vorzuziehen ist.',
      ] },
      { heading: 'Partition, Dateisystem, Volume und Pool unterscheiden', table: {
        headers: ['Ebene', 'Beispiele', 'Aufgabe'],
        rows: [
          ['Blockgerät', 'NVMe-SSD, SATA-HDD, virtuelles Laufwerk', 'Stellt adressierbare Blöcke bereit.'],
          ['Partitionstabelle', 'GPT, MBR', 'Teilt das Blockgerät in Bereiche und kennzeichnet deren Verwendung.'],
          ['Partition', '/dev/nvme0n1p2, Windows-Datenträgerpartition', 'Begrenzter Bereich des Blockgeräts.'],
          ['Volume-Management', 'Linux LVM, Windows Storage Spaces, md RAID', 'Abstrahiert, kombiniert, spiegelt oder verteilt Speicherbereiche.'],
          ['Dateisystem', 'NTFS, ReFS, ext4, XFS, FAT32', 'Verwaltet Dateien, Verzeichnisse, Metadaten und freien Platz.'],
          ['Storage-Pool-Dateisystem', 'ZFS, btrfs in bestimmten Konfigurationen', 'Verbindet Volume-/Pool- und Dateisystemfunktionen enger.'],
        ],
      }, paragraphs: [
        'Der historische „dynamische Datenträger“ von Windows ist für neue allgemeine Bereitstellungen nicht mit modernen Storage-Spaces-Konzepten gleichzusetzen. ZFS ist ebenfalls nicht einfach nur ein virtuelles Laufwerk, sondern kombiniert Storage-Pools, Volumes, Dateisysteme, Prüfsummen und weitere Funktionen.',
      ] },
      { heading: 'Alignment: Partitionsgrenzen richtig ausrichten', paragraphs: [
        'Advanced-Format-HDDs arbeiten typischerweise mit 4-KiB-Physischen Sektoren, auch wenn 512e nach außen 512-Byte-Blöcke emuliert. SSDs verwalten NAND intern in Pages und Erase Blocks, deren Größe das Laufwerk dem Host nicht vollständig offenlegt. Die Aussage, SSDs hätten einfach „4-kB- oder 8-kB-Sektoren“, vermischt interne Flash-Strukturen mit logischen Blockgrößen.',
        'Beginnt eine Partition ungünstig, kann ein Dateisystemblock mehrere physische Sektoren berühren. Das verursacht zusätzliche Lese-, Änderungs- und Schreibvorgänge. Historische MBR-Tools starteten die erste Partition häufig bei LBA 63; 63 × 512 Byte ist nicht durch 4096 Byte teilbar. Moderne Werkzeuge richten standardmäßig an 1-MiB-Grenzen aus. Das ist durch übliche Sektor- und RAID-Stripe-Einheiten teilbar und bietet ausreichend Spielraum für viele Speichertechniken.',
      ], formulas: [
        { label: 'Historische Fehlausrichtung', formula: 'Startoffset = 63 × 512 Byte = 32.256 Byte', example: ['32.256 Byte ÷ 4.096 Byte = 7,875', 'Der Start liegt nicht auf einer 4-KiB-Grenze.'] },
        { label: 'Moderner 1-MiB-Start', formula: 'Startoffset = 2.048 × 512 Byte = 1.048.576 Byte', example: ['1.048.576 Byte ÷ 4.096 Byte = 256', 'Der Start liegt exakt auf einer 4-KiB-Grenze.'] },
      ] },
      { heading: 'Werkzeuge unter Windows, Linux und FreeBSD', table: {
        headers: ['System', 'Werkzeug', 'Einsatz'],
        rows: [
          ['Windows', 'Datenträgerverwaltung', 'Grafisches Erstellen, Löschen, Formatieren und Verwalten üblicher Volumes.'],
          ['Windows', 'diskpart / PowerShell Storage', 'Skriptbare Datenträger-, Partitions- und Volume-Verwaltung.'],
          ['Windows', 'MBR2GPT', 'Unterstützte Konvertierung eines Windows-Systemdatenträgers von MBR zu GPT nach Prüfung.'],
          ['Linux', 'fdisk / cfdisk / sfdisk', 'Aktuelle util-linux-Versionen verwalten MBR und GPT.'],
          ['Linux', 'parted', 'MBR/GPT, Größenangaben und Alignmentinformationen; gut für Skripte und große Datenträger.'],
          ['Linux', 'gdisk / sgdisk', 'GPT-orientierte interaktive beziehungsweise skriptbare Verwaltung.'],
          ['Linux', 'lsblk / blkid / findmnt', 'Blockgeräte, Signaturen, Dateisysteme und Mounts anzeigen.'],
          ['FreeBSD', 'gpart', 'GEOM-basiertes Verwalten von GPT und weiteren Schemata.'],
        ],
      }, paragraphs: [
        'Aktuelle Linux-fdisk-Versionen sind nicht mehr auf MBR beschränkt. Das alte BSD disklabel ist für bestimmte Legacy-Layouts relevant, während moderne FreeBSD-Systeme üblicherweise gpart verwenden. Vor schreibenden Befehlen sind Gerätename, Modell, Größe, Seriennummer und vorhandene Signaturen mehrfach zu prüfen.',
      ] },
      { heading: 'Sicheres Partitionierungslabor mit einer Imagedatei', paragraphs: [
        'Partitionierungsbefehle können in Sekunden vollständige Datenträgerstrukturen überschreiben. Für Übungen wird deshalb eine Imagedatei statt einer realen SSD oder HDD verwendet. Die folgenden Linux-Befehle benötigen passende Rechte und dürfen nur auf das neu erzeugte Loop-Gerät angewendet werden. Der von losetup ausgegebene Gerätename wird ausdrücklich kontrolliert.',
      ], timeline: [
        { label: '1. Leeres Abbild anlegen', text: 'truncate -s 2G ~/partition-lab.img erzeugt eine dünn bereitgestellte 2-GiB-Datei ohne unnötiges Schreiben von Nullen.' },
        { label: '2. Loop-Gerät verbinden', text: 'sudo losetup --find --show --partscan ~/partition-lab.img gibt beispielsweise /dev/loop0 zurück.' },
        { label: '3. Identität kontrollieren', text: 'lsblk -o NAME,SIZE,TYPE,MODEL überprüft Größe und Typ. Niemals einen geratenen /dev/sdX-Namen verwenden.' },
        { label: '4. GPT und Partitionen anlegen', text: 'Mit fdisk, gdisk oder parted auf dem bestätigten Loop-Gerät arbeiten; Änderungen vor dem Schreiben nochmals anzeigen.' },
        { label: '5. Ergebnis auslesen', text: 'fdisk -l, parted print oder sgdisk -p zeigen Schema, Start-LBA, Größe und Typ.' },
        { label: '6. Loop-Gerät trennen', text: 'sudo losetup -d /dev/loopX trennt ausschließlich das zuvor ausgegebene Gerät; danach kann die Imagedatei entfernt werden.' },
      ], formulas: [
        { label: 'Beispiel: GPT mit parted im Labor', formula: 'sudo parted -a optimal /dev/loopX --script mklabel gpt', example: ['sudo parted -a optimal /dev/loopX --script mkpart primary 1MiB 1025MiB', 'sudo parted /dev/loopX unit MiB print', 'X immer durch die tatsächlich ausgegebene Loop-Nummer ersetzen.'] },
      ] },
      { heading: 'MBR und GPT untersuchen', paragraphs: [
        'Lesende Werkzeuge machen die Strukturen sichtbar. Unter Linux zeigen fdisk -l, sfdisk -d, parted print und sgdisk -p eine Partitionstabelle. sgdisk -i 1 zeigt Details zur ersten GPT-Partition. Hexdump oder od können einzelne Bytes darstellen, sollten im Unterricht aber durch eine erklärende Strukturübersicht ergänzt werden.',
        'Ein bloßes Auslesen des Bytes an Offset 450 zeigt beim MBR den Typcode des ersten Partitionseintrags. Bei einem Protective MBR ist dort typischerweise EEh zu finden. Daraus folgt jedoch nicht, dass der GPT-Header oder seine CRC korrekt ist. GPT-fähige Werkzeuge prüfen dafür Header, Eintragsarray und Sicherungskopie.',
      ] },
      { heading: 'Dateisysteme nach der Partitionierung', paragraphs: [
        'Partitionieren und Formatieren sind getrennte Schritte. mkfs-Werkzeuge erzeugen ein Dateisystem, mkswap initialisiert einen Linux-Swap-Bereich. Der generische Aufruf mkfs -t ext4 existiert, üblicher sind direkte Programme wie mkfs.ext4, mkfs.xfs oder mkfs.vfat. Der falsche Gerätename zerstört vorhandene Daten, weshalb auch hier ausschließlich bestätigte Zielpartitionen verwendet werden.',
        'Ein Dateisystem organisiert Daten in Blöcken beziehungsweise Clustern und hält Metadaten über Dateien, Verzeichnisse, Eigentümer, Zeiten und freie Bereiche. Superblöcke enthalten zentrale Strukturinformationen. Journaling protokolliert beabsichtigte Metadatenänderungen beziehungsweise - je nach Modus - zusätzlich Daten, damit das Dateisystem nach einem Abbruch konsistent wiederhergestellt werden kann. Journaling ist kein Backup.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Block / Cluster', 'Kleinste vom Dateisystem gemeinsam verwaltete Zuordnungseinheit.'],
          ['Metadaten', 'Informationen über Struktur und Eigenschaften, nicht der eigentliche Dateiinhalt.'],
          ['Superblock', 'Zentrale Parameter und Statusinformationen eines Unix-artigen Dateisystems; häufig mit Sicherungskopien.'],
          ['Journal', 'Protokoll geplanter Änderungen zur Konsistenzwiederherstellung nach einem Abbruch.'],
          ['Mountpunkt', 'Verzeichnis, an dem ein Dateisystem in den Namensraum eingebunden wird.'],
        ],
      } },
      { heading: 'Fehler vermeiden und Wiederherstellung planen', bullets: [
        'Vor jeder Änderung Backup und Wiederherstellbarkeit prüfen; Partitionieren ersetzt kein Backup.',
        'Gerät über Modell, Seriennummer, Kapazität und Verbindung identifizieren - nicht nur über /dev/sdX.',
        'Firmwaremodus und Systemdatenträgerschema vor der Installation kontrollieren.',
        'Bei UEFI die ESP nicht als normale Datenpartition verwenden oder mit Betriebssystemdateien überladen.',
        'Partitionstyp und tatsächliches Dateisystem getrennt prüfen.',
        'Alignment moderne Werkzeuge automatisch wählen lassen und anschließend Startoffset kontrollieren.',
        'Vor einem Schreibbefehl die geplante Tabelle anzeigen; bei Automatisierung Tests mit Images durchführen.',
        'Nach Änderungen Bootfähigkeit, Recovery-Umgebung, Verschlüsselungsschlüssel und Datensicherung testen.',
      ] },
    ],
    notes: [
      'Alle Themen des Ausgangsdokuments wurden übernommen: Installation, BIOS, UEFI, Secure Boot, MBR, CHS/LBA, primäre/erweiterte/logische Partitionen, EBR, GPT, PMBR, GUIDs, Volumes, Alignment, Werkzeuge, Loopback-Labor, Dateisystemblöcke, Superblock und Journaling.',
      'Die Real-Mode-Aussage wurde korrigiert: BIOS startet x86 zunächst im 16-Bit-kompatiblen Modus, begrenzt das spätere Betriebssystem aber nicht auf 1 MiB RAM.',
      'Die Aussage, nach einem UEFI-Start seien keine weiteren UEFI- oder Rettungssysteme möglich, wurde entfernt. Mehrere UEFI-Bootloader und Rescue-Medien sind regulär möglich.',
      'Secure Boot wird nicht mehr als pauschales Hindernis für freie Betriebssysteme dargestellt; signierte Linux-Bootketten und eigene Schlüssel wurden eingeordnet.',
      'UEFI-FAT-Unterstützung wurde präzisiert: Die ESP nutzt ein UEFI-kompatibles FAT-Dateisystem; UEFI unterstützt nicht automatisch beliebige Dateisysteme.',
      'MBR-Signatur, aktive Partition, 2-TiB-Grenze und 4Kn-Ausnahme wurden differenziert erklärt.',
      'GPT-Redundanz, CRC32, Disk-/Typ-/Partition-GUID, ESP, MSR, Recovery und BIOS-Boot-Partition wurden ergänzt beziehungsweise korrigiert.',
      'Die pauschale SSD-Sektorgrößenangabe wurde durch die Trennung von logischen Blöcken, NAND-Pages und Erase Blocks ersetzt.',
      'Linux-fdisk wird aktuell als GPT- und MBR-fähig eingeordnet; Windows Storage Spaces und die Rolle von ZFS wurden ergänzt.',
      'Die Übung verwendet eine sichere Imagedatei mit Loop-Gerät und truncate statt schreibintensivem dd auf einem möglicherweise verwechselten Datenträger.',
    ],
    sources: [
      { label: 'UEFI Forum: UEFI Specification 2.11', url: 'https://uefi.org/specs/UEFI/2.11/' },
      { label: 'UEFI Forum: Boot Manager und Secure-Boot-Variablen', url: 'https://uefi.org/specs/UEFI/2.11/03_Boot_Manager.html' },
      { label: 'Microsoft: Windows im UEFI- oder Legacy-BIOS-Modus starten', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode?view=windows-11' },
      { label: 'Microsoft: MBR- und GPT-Partitionsschema konvertieren und einordnen', url: 'https://learn.microsoft.com/en-us/windows-server/storage/disk-management/change-a-gpt-disk-into-an-mbr-disk' },
      { label: 'Microsoft: UEFI/GPT-Partitionierung für Windows', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions?view=windows-11' },
      { label: 'Microsoft: Windows Setup mit MBR oder GPT', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-setup-installing-using-the-mbr-or-gpt-partition-style?view=windows-11' },
      { label: 'util-linux: fdisk-Handbuch', url: 'https://man7.org/linux/man-pages/man8/fdisk.8.html' },
      { label: 'GNU Parted: Benutzerhandbuch', url: 'https://www.gnu.org/software/parted/manual/parted.html' },
      { label: 'FreeBSD: gpart-Handbuch', url: 'https://man.freebsd.org/cgi/man.cgi?query=gpart&sektion=8' },
    ],
  },
  '7-hardware-speicher-7-4-arbeitsspeicher-kennwerte-berechnungen': {
    reviewedOn: '27. Juli 2026',
    intro: 'Kennwerte von Arbeitsspeicher beschreiben nicht nur seine Kapazität. Für Auswahl, Vergleich und Fehlersuche müssen DDR-Generation, Datenrate, theoretische Bandbreite, Speicherkanäle, Timings, Spannung, Bauform und Modulorganisation gemeinsam betrachtet werden. Besonders wichtig ist die Trennung von Taktfrequenz in MHz und Übertragungsrate in MT/s: DDR4-3200 steht für 3.200 Millionen Transfers pro Sekunde, nicht für einen physikalischen Takt von 3.200 MHz.',
    sections: [
      { heading: 'Die wichtigsten Kennwerte im Überblick', table: {
        headers: ['Kennwert', 'Beispiel', 'Bedeutung'],
        rows: [
          ['Kapazität', '16 GB', 'Datenmenge eines Moduls; die nutzbare Gesamtkapazität ergibt sich aus allen kompatibel bestückten Modulen.'],
          ['DDR-Generation', 'DDR4 / DDR5', 'Elektrische und mechanische Generation. Verschiedene Generationen sind nicht untereinander steckkompatibel.'],
          ['Datenrate', 'DDR5-6000', '6.000 MT/s je Datenleitung. MT/s bezeichnet Transfers pro Sekunde und ist keine reine Taktfrequenz.'],
          ['PC-Kennung', 'PC5-48000', 'Gerundete theoretische Bandbreite eines 64-Bit-Datenpfads in MB/s: 6.000 MT/s × 8 Byte = 48.000 MB/s.'],
          ['Timings', '30-36-36-76', 'Wartezeiten in Taktzyklen, typischerweise CL-tRCD-tRP-tRAS. Erst mit der Datenrate werden daraus Zeiten in Nanosekunden.'],
          ['Spannung', 'z. B. 1,1 V', 'Versorgungs- oder Profilwert; zulässige Werte hängen von Standard, Modul und Plattform ab.'],
          ['Bauform', 'DIMM / SO-DIMM', 'Mechanische Modulform für Desktop-/Server- beziehungsweise kompakte Notebook-Systeme.'],
          ['Organisation', '1Rx8 / 2Rx8', 'Anzahl der Ranks und Datenbreite der DRAM-Bausteine; wichtig für Kompatibilität und Bestückungsregeln.'],
          ['Fehlerkorrektur / Pufferung', 'ECC UDIMM / RDIMM', 'ECC ergänzt Prüfbits. Registered Module entlasten zusätzlich den Speichercontroller elektrisch.'],
        ],
      } },
      { heading: 'Datenrate und physikalischer Takt', paragraphs: [
        'DDR bedeutet Double Data Rate. Pro Taktschwingungszyklus werden Daten an der steigenden und an der fallenden Flanke übertragen. Deshalb ist die nominelle Datenrate doppelt so groß wie die zugrunde liegende I/O-Taktfrequenz. DDR4-3200 arbeitet somit mit 3.200 MT/s bei etwa 1.600 MHz I/O-Takt; DDR5-6000 mit 6.000 MT/s bei etwa 3.000 MHz I/O-Takt.',
        'Produktseiten verwenden umgangssprachlich häufig MHz für den Wert hinter DDR4 oder DDR5. Fachlich korrekt ist dort MT/s. MHz beschreibt Zyklen pro Sekunde, MT/s die Anzahl der Datentransfers. Diese Unterscheidung verhindert Fehler bei Latenz- und Bandbreitenberechnungen.',
      ], formulas: [
        { label: 'I/O-Takt aus der DDR-Datenrate', formula: 'I/O-Takt in MHz = Datenrate in MT/s ÷ 2', example: ['DDR4-3200: 3.200 ÷ 2 = 1.600 MHz', 'DDR5-6000: 6.000 ÷ 2 = 3.000 MHz', 'DDR5-8000: 8.000 ÷ 2 = 4.000 MHz'] },
      ] },
      { heading: 'Theoretische Speicherbandbreite', paragraphs: [
        'Ein gewöhnlicher DDR4- oder DDR5-DIMM stellt ohne ECC insgesamt 64 Datenleitungen bereit. 64 Bit entsprechen 8 Byte. Die theoretische Bandbreite eines 64-Bit-Datenpfads ergibt sich deshalb aus Datenrate × 8 Byte. Das Ergebnis ist eine Obergrenze; Protokollaufwand, Zugriffsmuster, Speichercontroller und CPU begrenzen die praktisch erreichbare Nutzdatenrate.',
        'DDR5 teilt einen DIMM intern in zwei unabhängige 32-Bit-Subchannels auf; bei ECC sind es zweimal 40 Bit einschließlich Prüfbits. Beide Subchannels ergeben für Nutzdaten zusammen weiterhin 64 Bit. Sie dürfen nicht mit den Speicherkanälen des Prozessors verwechselt werden. Mehrere aktive CPU-Speicherkanäle vervielfachen die theoretische Gesamtbandbreite nur, wenn Plattform und Bestückung diese parallel nutzen.',
      ], formulas: [
        { label: 'Bandbreite eines Datenpfads', formula: 'Bandbreite in GB/s = Datenrate in MT/s × Busbreite in Bit ÷ 8 ÷ 1.000', example: ['DDR4-3200: 3.200 × 64 ÷ 8 ÷ 1.000 = 25,6 GB/s', 'DDR5-6000: 6.000 × 64 ÷ 8 ÷ 1.000 = 48 GB/s', 'DDR5-8000: 8.000 × 64 ÷ 8 ÷ 1.000 = 64 GB/s'] },
        { label: 'Gesamtbandbreite mehrerer CPU-Speicherkanäle', formula: 'Gesamtbandbreite = Bandbreite je Kanal × Anzahl aktiver Kanäle', example: ['Dual-Channel mit DDR4-3200: 25,6 × 2 = 51,2 GB/s', 'Dual-Channel mit DDR5-6000: 48 × 2 = 96 GB/s', 'Die Modulanzahl allein beweist noch keinen Mehrkanalbetrieb; die Bestückungsregeln der Plattform sind maßgeblich.'] },
      ], table: {
        headers: ['DDR-Bezeichnung', 'PC-Bezeichnung', 'Bandbreite je 64-Bit-Datenpfad'],
        rows: [
          ['DDR4-2933', 'PC4-23400', 'ca. 23,5 GB/s'],
          ['DDR4-3200', 'PC4-25600', '25,6 GB/s'],
          ['DDR5-4800', 'PC5-38400', '38,4 GB/s'],
          ['DDR5-5200', 'PC5-41600', '41,6 GB/s'],
          ['DDR5-6000', 'PC5-48000', '48,0 GB/s'],
          ['DDR5-8000', 'PC5-64000', '64,0 GB/s'],
        ],
      } },
      { heading: 'Timings und CAS-Latenz verstehen', paragraphs: [
        'Die Timingfolge 30-36-36-76 gibt Wartezeiten in Taktzyklen an. CL beziehungsweise CAS Latency ist die Zahl der Taktzyklen zwischen einem passenden Lesebefehl und der Bereitstellung der angeforderten Daten. tRCD beschreibt die Verzögerung zwischen dem Aktivieren einer Zeile und dem Spaltenzugriff, tRP das Vorladen für einen Zeilenwechsel und tRAS die Mindestzeit, die eine Zeile aktiv bleiben muss.',
        'Ein kleinerer CL-Wert ist nur bei gleicher Datenrate unmittelbar schneller. Steigt die Datenrate, wird jeder Taktzyklus kürzer. Deshalb können DDR4-3200 CL16 und DDR5-6000 CL30 trotz verschiedener Zahlen dieselbe rechnerische CAS-Latenz von 10 ns besitzen. Die tatsächliche Speicherzugriffszeit eines Systems umfasst weitere Timings, Controller-, Warteschlangen- und Architekturanteile und ist größer als dieser CL-Einzelwert.',
      ], formulas: [
        { label: 'CAS-Latenz aus Datenrate und CL', formula: 'CAS-Latenz in ns = 2.000 × CL ÷ Datenrate in MT/s', example: ['DDR4-3200 CL16: 2.000 × 16 ÷ 3.200 = 10 ns', 'DDR5-6000 CL30: 2.000 × 30 ÷ 6.000 = 10 ns', 'DDR5-6000 CL36: 2.000 × 36 ÷ 6.000 = 12 ns', 'DDR5-8000 CL38: 2.000 × 38 ÷ 8.000 = 9,5 ns'] },
        { label: 'Gleichwertige Rechnung mit I/O-Takt', formula: 'CAS-Latenz in ns = 1.000 × CL ÷ I/O-Takt in MHz', example: ['DDR4-3200 besitzt 1.600 MHz I/O-Takt.', '1.000 × 16 ÷ 1.600 = 10 ns'] },
      ] },
      { heading: 'Beispielmodule vollständig auswerten', table: {
        headers: ['Modulkennwert', 'Bandbreite', 'rechnerische CAS-Latenz'],
        rows: [
          ['DDR5-4800, CL40, PC5-38400', '4.800 × 8 = 38.400 MB/s', '2.000 × 40 ÷ 4.800 = 16,7 ns'],
          ['DDR5-5200, CL40, PC5-41600', '5.200 × 8 = 41.600 MB/s', '2.000 × 40 ÷ 5.200 = 15,4 ns'],
          ['DDR4-2933, CL21, PC4-23400', '2.933 × 8 ≈ 23.464 MB/s', '2.000 × 21 ÷ 2.933 ≈ 14,3 ns'],
          ['DDR4-2133, CL15, PC4-17000', '2.133 × 8 ≈ 17.064 MB/s', '2.000 × 15 ÷ 2.133 ≈ 14,1 ns'],
        ],
      }, paragraphs: [
        'Die Beispiele aus den beiden Unterrichtsunterlagen wurden zu einer einheitlichen Rechenweise zusammengeführt. Frühere konkrete Verkaufspreise wurden nicht übernommen, weil sie keine technische Moduleigenschaft sind und schnell veralten. Für eine Kaufentscheidung kommen Kapazität, Kompatibilität, Bestückung, Stabilität, Garantie und der aktuelle Preis hinzu.',
      ] },
      { heading: 'Kennwerte richtig vergleichen', bullets: [
        'Zuerst Kompatibilität prüfen: DDR-Generation, Bauform, Modulart, Kapazitätsgrenzen, unterstützte Datenraten und Bestückungsregeln von CPU und Mainboard.',
        'Datenrate in MT/s und theoretische Bandbreite bewerten; die PC-Kennung ist im Wesentlichen die Bandbreite eines 64-Bit-Datenpfads in MB/s.',
        'CL nicht allein vergleichen, sondern mit der Datenrate in Nanosekunden umrechnen.',
        'Mehrkanalbetrieb nur anrechnen, wenn die Module in den vorgesehenen Slots stecken und der Speichercontroller die Kanäle parallel betreibt.',
        'XMP- und EXPO-Profile sind Übertaktungsprofile außerhalb der normalen JEDEC-Grundkonfiguration und müssen von Plattform und Firmware unterstützt werden.',
        'ECC, Registered und Rank-Organisation sind Funktions- und Kompatibilitätsmerkmale; sie sagen nicht allein aus, welches Modul schneller ist.',
      ] },
    ],
    notes: [
      'Die Inhalte aus Beispiele_ramberechnung.docx und RAM-Berechnungen_Beispiele.odt wurden vollständig zu einer Seite zusammengeführt.',
      'Die als MHz bezeichneten DDR-Werte wurden fachlich korrekt als Datenraten in MT/s eingeordnet; der physikalische I/O-Takt wird separat erklärt.',
      'Die Bandbreitenformel wurde um Busbreite, Bit-Byte-Umrechnung und mehrere CPU-Speicherkanäle ergänzt. DDR5-Subchannels werden von CPU-Speicherkanälen unterschieden.',
      'Die Latenzformel wurde vereinheitlicht und alle Rechenbeispiele aus beiden Quellen wurden übernommen beziehungsweise rundungsbedingt präzisiert.',
      'Zeitabhängige Beispielpreise wurden entfernt; technische Modulkennwerte und Rechenwege bleiben erhalten.',
    ],
    sources: [
      { label: 'Crucial: Speicherkennwerte, Datenrate, Bandbreite und Latenz', url: 'https://www.crucial.com/support/articles-faq-memory/common-memory-specifications' },
      { label: 'Crucial: Timings und Umrechnung der CAS-Latenz', url: 'https://www.crucial.com/content/crucial/en-us/home/support/articles-faq-memory/what-are-memory-timings.html' },
      { label: 'Crucial: DDR-Bezeichnungen und theoretische Transferraten', url: 'https://www.crucial.com/content/crucial/en-us/home/support/memory-speeds-compatability.html' },
      { label: 'Kingston: Speicherkanäle und Bestückungsregeln', url: 'https://www.kingston.com/en/memory/memory-population-rules' },
      { label: 'Micron: DDR5-Architektur mit zwei unabhängigen Subchannels', url: 'https://www.micron.com/content/dam/micron/global/public/products/white-paper/ddr5-new-features-white-paper.pdf' },
    ],
  },
  '8-hardware-raid-8-1-schulung-raid-pdf': {
    reviewedOn: '27. Juli 2026',
    intro: 'RAID fasst mehrere physische Datenträger zu einem oder mehreren logischen Laufwerken zusammen. Je nach RAID-Level stehen höhere Leistung, bessere Verfügbarkeit oder ein günstigeres Verhältnis aus Nutzkapazität und Redundanz im Vordergrund. RAID schützt den laufenden Betrieb vor bestimmten Datenträgerausfällen, ersetzt aber niemals ein unabhängiges Backup: Löschen, Schadsoftware, Dateisystemfehler, Fehlkonfiguration, Controllerdefekte und Standortschäden können weiterhin alle Kopien im Verbund betreffen.',
    sections: [
      { heading: 'Was RAID leistet - und was nicht', paragraphs: [
        'RAID bedeutet Redundant Array of Independent Disks. Mehrere HDDs oder SSDs werden durch Striping, Spiegelung, Parität oder eine Kombination dieser Verfahren organisiert. Das Betriebssystem sieht abhängig von der Umsetzung meist ein logisches Blockgerät. Redundanz erhöht die Verfügbarkeit während eines Datenträgerausfalls; sie garantiert weder Datenintegrität noch Wiederherstellbarkeit.',
        'Ein Backup besitzt einen eigenen Lebenszyklus, mehrere Versionen und idealerweise eine vom Produktivsystem getrennte Kopie. Ein RAID repliziert dagegen Änderungen sofort: Wird eine Datei gelöscht oder verschlüsselt, betrifft das den Verbund. Auch ein Hot Spare ist kein Backup, sondern lediglich ein bereitstehender Ersatzdatenträger für den automatischen Rebuild.',
      ], bullets: [
        'RAID 0 besitzt keine Redundanz und erhöht das Ausfallrisiko des gesamten Verbunds.',
        'RAID 1, 5, 6 und 10 können definierte Datenträgerausfälle überstehen, solange der Verbund nicht über seine Toleranz hinaus ausfällt.',
        'Regelmäßige, getestete Backups bleiben unabhängig vom gewählten RAID-Level erforderlich.',
        'Monitoring, Konsistenzprüfungen, Ersatzteilstrategie und dokumentierte Wiederherstellung gehören zum RAID-Betrieb.',
      ] },
      { heading: 'Software-, Hardware- und Firmware-RAID', table: {
        headers: ['Umsetzung', 'Arbeitsweise', 'Stärken', 'Grenzen und Einordnung'],
        rows: [
          ['Software-RAID', 'Betriebssystem beziehungsweise Storage-Stack verwaltet Metadaten, Datenverteilung und Wiederherstellung.', 'Flexibel, transparent, keine spezielle Controllerbindung; moderne CPUs bewältigen RAID-Berechnungen meist ohne problematische Last.', 'Boot- und Recovery-Konzept müssen zur Plattform passen. Funktionen und Verwaltung hängen vom Betriebssystem ab.'],
          ['Hardware-RAID', 'Dedizierter Controller stellt Virtual Drives bereit und verwaltet Laufwerke, Cache, Patrol Read, Rebuild und Hot Spares.', 'Betriebssystemunabhängige Abstraktion, geschützter Write-Back-Cache und zentrale Laufwerksverwaltung möglich.', 'Zusätzliche Kosten und Abhängigkeit von Controller, Firmware, Metadatenformat und Ersatzhardware.'],
          ['Firmware-/Host-RAID', 'Firmware stellt ein RAID-Metadatenformat bereit; ein Betriebssystemtreiber erledigt wesentliche Arbeit.', 'Kann den Systemstart und einfache Plattformkonfiguration vereinfachen.', 'Wird oft als Fake-RAID bezeichnet; portabler und leistungsfähiger ist es nicht automatisch. Treiber- und Plattformbindung beachten.'],
          ['Storage-Appliance / verteiltes Storage', 'NAS, SAN oder Cluster verteilen Daten und Redundanz über Laufwerke, Knoten oder Standorte.', 'Zusätzliche Integritäts-, Snapshot-, Replikations- und Skalierungsfunktionen möglich.', 'Nicht jedes verteilte Verfahren ist klassisches RAID. Fehlerdomänen und Quorum müssen separat geplant werden.'],
        ],
      }, paragraphs: [
        'Historische Aussagen, Software-RAID belaste die CPU grundsätzlich stark und Hardware-RAID sei immer schneller, gelten nicht pauschal. Entscheidend sind Workload, Datenträger, Queue-Tiefe, Controller, Cache-Schutz, Treiber und Implementierung. Moderne Software-Stacks können Hardware-RAID bei Transparenz, Flexibilität und Leistung übertreffen; dedizierte Controller bleiben in anderen Umgebungen sinnvoll.',
      ] },
      { heading: 'Grundbegriffe eines RAID-Verbunds', table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Physical Drive', 'Physischer Datenträger, beispielsweise HDD, SATA-SSD oder NVMe-SSD.'],
          ['Drive Group / Array', 'Gruppe physischer Datenträger, aus der ein oder mehrere logische Laufwerke entstehen können. Die genaue Bezeichnung ist herstellerspezifisch.'],
          ['Virtual Drive / Logical Drive', 'Vom Controller oder Storage-Stack bereitgestelltes logisches Blockgerät. Darauf können Partitionen, Dateisysteme oder weitere Storage-Schichten liegen.'],
          ['Strip / Chunk', 'Zusammenhängende Datenmenge, die auf einen einzelnen Datenträger eines Stripes geschrieben wird. Hersteller verwenden „Stripe Size“ teilweise abweichend für diese Größe.'],
          ['Full Stripe', 'Zusammengehörige Chunks über alle Datenpositionen einer Stripe-Zeile. Bei Paritäts-RAID kommen zusätzlich Paritätsblöcke hinzu.'],
          ['Stripe Width', 'Anzahl der am Stripe beteiligten Datenträger beziehungsweise Datenpositionen; die genaue Zählweise muss zur Dokumentation des Systems passen.'],
          ['Mirror', 'Identische Nutzdatenkopie auf einem weiteren Datenträger oder innerhalb eines Spiegelpaares.'],
          ['Parity', 'Berechnete Redundanzinformation, mit der fehlende Daten innerhalb der vorgesehenen Ausfalltoleranz rekonstruiert werden.'],
          ['Degraded', 'Verbund ist noch verfügbar, besitzt aber nicht mehr seine vollständige Redundanz.'],
          ['Rebuild', 'Rekonstruktion fehlender Daten auf einen Ersatzdatenträger. Währenddessen sind Leistung und Ausfallsicherheit reduziert.'],
          ['Hot Spare', 'Bereitstehender Ersatzdatenträger, den Controller oder Software bei einem Ausfall automatisch in den Verbund einbinden können.'],
        ],
      } },
      { heading: 'Striping, Spiegelung und verteilte Parität', paragraphs: [
        'Striping verteilt aufeinanderfolgende Datenblöcke über mehrere Datenträger und ermöglicht parallele Zugriffe. Spiegelung schreibt dieselben Daten auf mehrere Mitglieder. Paritäts-RAID speichert neben den Daten berechnete Redundanzblöcke. RAID 5 verteilt eine Paritätsinformation, RAID 6 zwei voneinander unabhängige Paritätsinformationen über die Mitglieder, damit kein einzelner Paritätsdatenträger zum dauerhaften Engpass wird.',
        'Die Grafik zeigt das Prinzip, nicht jedes mögliche Layout. Controller und Software können Paritätsrotation, Datenreihenfolge, Chunk-Größe und RAID-10-Anordnung unterschiedlich umsetzen. Metadaten und Layout müssen deshalb bei einer Wiederherstellung bekannt sein.',
      ], image: { src: '/images/hardware/raid/raid-levels-vergleich.svg', alt: 'Schematischer Vergleich der Datenverteilung bei RAID 0, RAID 1, RAID 5, RAID 6 und RAID 10', caption: 'RAID 0 verteilt nur Daten, RAID 1 spiegelt, RAID 5 und 6 verteilen Parität, RAID 10 verteilt Daten über Spiegelpaare.' } },
      { heading: 'Parität mit XOR nachvollziehen', paragraphs: [
        'Bei einer einfachen XOR-Parität wird jedes Bit der Datenblöcke miteinander verknüpft. XOR liefert 1, wenn an einer Stelle eine ungerade Zahl von Einsen vorliegt. Kennt man alle übrigen Datenblöcke und die Parität, lässt sich genau ein fehlender Block rekonstruieren. RAID 6 verwendet zusätzlich eine zweite, mathematisch unabhängige Redundanzinformation; eine bloße zweite identische XOR-Parität würde keinen zweiten Ausfall absichern.',
      ], formulas: [
        { label: 'Parität aus drei Datenblöcken', formula: 'P = A XOR B XOR C', example: ['A = 01010010', 'B = 11101011', 'C = 11001101', 'P = 01110100'] },
        { label: 'Fehlenden Datenblock B rekonstruieren', formula: 'B = A XOR C XOR P', example: ['01010010 XOR 11001101 XOR 01110100', '= 11101011', 'Damit ist der ursprüngliche Block B wiederhergestellt.'] },
      ] },
      { heading: 'Die gebräuchlichen RAID-Level', table: {
        headers: ['Level', 'Mindestzahl', 'Nutzkapazität bei gleich großen Medien', 'Ausfalltoleranz', 'Typische Eigenschaften'],
        rows: [
          ['JBOD / Linear', '1 beziehungsweise 2 für Verkettung', 'Summe der Kapazitäten', 'Keine', 'Kein RAID-Level. Einzelne oder verkettete Datenträger ohne Redundanz; unterschiedliche Größen möglich.'],
          ['RAID 0', '2', 'N × S', 'Keine', 'Striping; hohe sequentielle Leistung und volle Kapazität, aber Ausfall eines Mitglieds zerstört den gesamten Verbund.'],
          ['RAID 1', '2', 'S bei Zweiwegspiegelung', 'Ein Mitglied der Spiegelgruppe; bei Mehrfachspiegelung entsprechend mehr', 'Sehr einfache Redundanz, gute Leseleistung möglich, jeder Datenblock wird vollständig gespiegelt.'],
          ['RAID 5', '3', '(N - 1) × S', '1 Datenträger', 'Verteilte einfache Parität; gute Leseleistung, Schreibaufwand durch Daten- und Paritätsaktualisierung.'],
          ['RAID 6', '4', '(N - 2) × S', '2 Datenträger', 'Zwei unabhängige verteilte Paritäten; höhere Sicherheit bei langen Rebuilds, zusätzlicher Schreibaufwand.'],
          ['RAID 10', '4', 'N ÷ 2 × S bei Zweiwegspiegeln', 'Mindestens 1; mehrere nur bei unterschiedlichen Spiegelpaaren', 'Striping über Spiegelpaare; gute Lese- und Schreibleistung, schnelle Rekonstruktion, aber 50 Prozent Kapazität bei Zweiwegspiegelung.'],
        ],
      }, paragraphs: [
        'N ist die Zahl der Mitglieder und S die Kapazität des kleinsten verwendeten Datenträgers. Bei unterschiedlich großen Medien bleibt ohne herstellerspezifische Erweiterungen Kapazität oberhalb von S häufig ungenutzt. Angezeigte Nutzkapazität wird zusätzlich durch Controller-Metadaten, Dateisystem und die Unterscheidung von GB und GiB beeinflusst.',
      ] },
      { heading: 'Historische und verschachtelte RAID-Level', paragraphs: [
        'RAID 2 verteilte Daten bitweise und verwendete Hamming-Code, RAID 3 arbeitete byteweise mit einem dedizierten Paritätsdatenträger und RAID 4 blockweise ebenfalls mit dedizierter Parität. Diese Level sind im allgemeinen Serverbetrieb ungebräuchlich. Moderne Laufwerke besitzen eigene Fehlerkorrektur, während RAID 5 und 6 den dauerhaften Engpass einer einzelnen Paritätsplatte durch rotierende Parität vermeiden.',
        'Verschachtelte Level kombinieren mehrere Gruppen. RAID 10 ist ein Stripe über Spiegelpaare; RAID 01 spiegelt zwei Stripe-Sets und besitzt ungünstigere Fehlerdomänen. RAID 50 verteilt Daten über mehrere RAID-5-Gruppen, RAID 60 über mehrere RAID-6-Gruppen. Die Ausfalltoleranz hängt dann davon ab, in welchen Untergruppen die Defekte auftreten. Bezeichnungen wie RAID 00, 05, 5E, 5EE, RAID 7 oder RAID n können hersteller- oder produktspezifisch sein und müssen anhand der konkreten Dokumentation bewertet werden.',
      ], table: {
        headers: ['Level', 'Aufbau', 'Wichtige Konsequenz'],
        rows: [
          ['RAID 01', 'Spiegelung kompletter RAID-0-Sets', 'Nach einem Ausfall ist ein ganzes Stripe-Set betroffen; meist weniger robust als RAID 10.'],
          ['RAID 10', 'Striping über RAID-1-Spiegelpaare', 'Mehrere Ausfälle sind möglich, solange nicht beide Mitglieder desselben Spiegelpaares ausfallen.'],
          ['RAID 50', 'Striping über mindestens zwei RAID-5-Gruppen', 'Je Gruppe darf ein Mitglied ausfallen; gute Kapazität und Parallelität, aber Paritäts-Rebuild bleibt kritisch.'],
          ['RAID 60', 'Striping über mindestens zwei RAID-6-Gruppen', 'Je Gruppe dürfen zwei Mitglieder ausfallen; höhere Redundanz bei mehr Kapazitäts- und Schreibaufwand.'],
        ],
      } },
      { heading: 'RAID-Level passend auswählen', paragraphs: [
        'Die Auswahl ist ein Kompromiss aus nutzbarer Kapazität, Anschaffungskosten, gewünschter Verfügbarkeit, Wiederherstellungszeit und Leistung. Pauschale Ranglisten sind irreführend: Kleine zufällige Schreibzugriffe, große sequenzielle Transfers, Virtualisierung, Datenbanken und Archivdaten stellen unterschiedliche Anforderungen. Auch die Anzahl der Laufwerke, SSD- oder HDD-Technik, Queue-Tiefe und Controller-Cache verändern das Ergebnis.',
      ], table: {
        headers: ['Priorität', 'Naheliegende Level', 'Einordnung'],
        rows: [
          ['Maximale Leistung ohne Redundanz', 'RAID 0', 'Nur für reproduzierbare oder anderweitig geschützte Daten; ein Ausfall betrifft den gesamten Verbund.'],
          ['Einfache Redundanz und schnelle Wiederherstellung', 'RAID 1', 'Geeignet für kleine Verbünde; Kapazitätswirkungsgrad bei Zweiwegspiegelung 50 Prozent.'],
          ['Kapazität mit einfacher Redundanz', 'RAID 5', 'Für passende Workloads und begrenzte Verbundgrößen; während eines Rebuilds besteht keine Reserve für einen weiteren Ausfall.'],
          ['Zwei Ausfälle tolerieren', 'RAID 6', 'Für größere HDD-Verbünde oft sinnvoller als RAID 5; Schreibaufwand und Rebuild-Fenster berücksichtigen.'],
          ['Hohe gemischte Leistung und Redundanz', 'RAID 10', 'Gute Wahl für latenzkritische, schreibintensive Workloads, benötigt jedoch mehr Rohkapazität.'],
          ['Große skalierte Gruppen', 'RAID 50 / RAID 60', 'Fehlerdomänen und Gruppengröße bewusst planen; Ausfälle pro Untergruppe betrachten.'],
        ],
      }, bullets: [
        'Herstellerfreigaben für Laufwerkstyp, Firmware, Schnittstelle, Sektorformat und maximale Mitgliederzahl prüfen.',
        'Rebuild-Dauer, URE-/Medienfehler-Risiko und reduzierte Leistung im degradierten Zustand einplanen.',
        'Keine pauschale Mischung aus HDD und SSD oder unterschiedlich schnellen Laufwerken vornehmen.',
        'Backup-, Restore-, Monitoring- und Ersatzteilkonzept vor der Inbetriebnahme festlegen.',
      ] },
      { heading: 'Cache, Schreibstrategien und Stromausfallschutz', paragraphs: [
        'Write Through bestätigt einen Schreibvorgang erst, nachdem die Daten auf den Zielmedien beziehungsweise in einer abgesicherten Schicht angekommen sind. Write Back bestätigt früher und kann deutlich schneller sein, benötigt aber nichtflüchtig geschützten Cache, beispielsweise CacheVault/Flash-Backup und eine funktionsfähige Energiequelle. Die historische Einstellung „Write Back trotz fehlender BBU“ riskiert bei Stromausfall bestätigte, aber noch nicht dauerhaft geschriebene Daten und darf nicht als normale Empfehlung übernommen werden.',
        'Read Ahead kann bei vorhersagbaren sequenziellen Zugriffen helfen, bei zufälligen Zugriffen oder SSDs aber nutzlos beziehungsweise nachteilig sein. Adaptive Verfahren beobachten das Zugriffsmuster. Direct I/O und Cached I/O bezeichnen herstellerspezifische Wege zwischen Host, Controller-Cache und Medien; ihre Bedeutung ist im jeweiligen Handbuch zu prüfen.',
      ], table: {
        headers: ['Funktion', 'Nutzen', 'Betriebsanforderung'],
        rows: [
          ['Write Through', 'Hohe Sicherheit ohne flüchtige Bestätigung', 'Kann langsamer sein; tatsächliche Persistenz des Laufwerks und dessen Cache beachten.'],
          ['Write Back', 'Bündelt und beschleunigt Schreibzugriffe', 'Nur mit wirksamem Cache-Schutz, Alarmierung und regelmäßig geprüftem Zustand.'],
          ['Read Ahead', 'Lädt erwartete Folgeblöcke vor', 'Nur für passende sequenzielle Zugriffsmuster aktivieren und messen.'],
          ['Patrol Read / Scrub', 'Liest Medien regelmäßig und erkennt latente Fehler vor einem Rebuild', 'Zeitplan, Priorität und Ergebnisüberwachung einrichten.'],
          ['Background Initialization / Consistency Check', 'Initialisiert beziehungsweise prüft Spiegel- und Paritätskonsistenz', 'Leistungswirkung und Wartungsfenster berücksichtigen.'],
          ['SSD-Cache / CacheCade', 'Häufig gelesene oder geschriebene Daten auf schnellerem Medium puffern', 'Lizenz, Schreibfestigkeit, Ausfallschutz und Cache-Kohärenz des Produkts prüfen.'],
        ],
      } },
      { heading: 'Betrieb, Ausfall und Rebuild', timeline: [
        { label: '1. Zustand überwachen', text: 'Controller, Virtual Drives, physische Medien, Cache-Schutz, Temperatur, Fehlerzähler und Ereignisprotokolle zentral überwachen.' },
        { label: '2. Fehler eindeutig zuordnen', text: 'Gehäuse, Slot, Seriennummer, WWN und LED-Kennung prüfen. Niemals allein nach wechselnden Gerätenamen austauschen.' },
        { label: '3. Backup prüfen', text: 'Vor Rebuild oder Umbau kontrollieren, ob aktuelle, lesbare und getestete Sicherungen vorhanden sind.' },
        { label: '4. Ersatzmedium einsetzen', text: 'Kompatibles Medium mit ausreichender Kapazität verwenden; Hot Spare oder Replace-/Copyback-Verfahren gemäß Hersteller anwenden.' },
        { label: '5. Rebuild beobachten', text: 'Fortschritt, neue Medienfehler, Temperatur und Anwendungsleistung überwachen. Der Verbund ist währenddessen besonders gefährdet.' },
        { label: '6. Konsistenz und Anwendung testen', text: 'Nach Abschluss optimalen Zustand, Patrol Read/Scrub, Dateisystem, Anwendungen und Backup erneut prüfen.' },
      ], paragraphs: [
        'Ein Rebuild liest große Teile aller verbliebenen Mitglieder und belastet Medien sowie Anwendungen. Bei großen HDDs kann dies viele Stunden oder Tage dauern. RAID 6 oder kleinere Fehlerdomänen können das Risiko eines zweiten Fehlers reduzieren, ersetzen aber auch hier kein Backup. Ein absichtlich simulierter Ausfall darf ausschließlich in einem isolierten Labor mit entbehrlichen Daten erfolgen.',
      ] },
      { heading: 'Linux-Verwaltung kompakt', paragraphs: [
        'Unter Linux stehen für Software-RAID vor allem der Kernel-MD-Treiber mit mdadm sowie Device Mapper RAID zur Verfügung. Hardware-Controller werden mit dem jeweiligen Herstellerwerkzeug, einer Weboberfläche, Redfish/IPMI-Integration oder der UEFI-Konfiguration verwaltet. Für aktuelle Broadcom/LSI-Controller ist StorCLI beziehungsweise StorCLI2 üblich; MegaCLI ist ein Legacy-Werkzeug. Adaptec/Microchip stellt ARCCONF bereit.',
        'Im Unterricht reicht die sichere Statuskontrolle. Kommandos zum Löschen, Erstellen, Offline-Schalten oder erzwungenen Zusammenbauen eines Arrays sind produktverändernd und gehören in ein vorbereitetes Labor sowie in die zum konkreten Controller passende Dokumentation. Die alten vollständigen MegaCLI-/ARCCONF-Konfigurationen und historischen dd-Messreihen werden deshalb nicht als allgemeine Anleitung übernommen.',
      ], table: {
        headers: ['Aufgabe', 'Typische Möglichkeit', 'Beispiel zur lesenden Kontrolle'],
        rows: [
          ['Linux Software-RAID', 'mdadm, /proc/mdstat und sysfs', 'cat /proc/mdstat; mdadm --detail /dev/md0'],
          ['Broadcom/LSI Hardware-RAID', 'StorCLI / StorCLI2; ältere Systeme MegaCLI', 'storcli /c0 show; storcli /c0 /vall show'],
          ['Adaptec/Microchip Hardware-RAID', 'ARCCONF', 'arcconf getconfig 1'],
          ['Einzellaufwerke', 'smartctl beziehungsweise nvme-cli, sofern der Controller die Daten durchreicht', 'smartctl -a /dev/sdX; nvme smart-log /dev/nvme0'],
          ['Leistungsmessung', 'fio mit dokumentiertem Blockprofil, Queue-Tiefe, Laufzeit und direktem I/O', 'Messung nur auf einem ausdrücklich dafür vorgesehenen Testziel; niemals ungeprüft auf Produktivgeräten.'],
        ],
      }, bullets: [
        'Statusausgaben und Ereignisse zuerst sichern, bevor Änderungen vorgenommen werden.',
        'Werkzeugversion muss zu Controllerfamilie und Firmware passen.',
        'Cache- und RAID-Policies nicht aus alten Beispielen übernehmen, sondern anhand von Workload und Schutzmechanismen festlegen.',
        'dd ist kein vollständiger Storage-Benchmark; Seiten-Cache, Datenquelle, Blockgröße, Synchronisation und Zielmedium können Ergebnisse massiv verfälschen.',
      ] },
      { heading: 'Windows und Controller-Verwaltung kompakt', paragraphs: [
        'Unter Windows und Windows Server stellt Storage Spaces mehrere physische Datenträger als Speicherpool zusammen. Daraus entstehen virtuelle Datenträger mit einfacher, gespiegelter oder paritätsbasierter Resilienz. Storage Spaces Direct erweitert dieses Prinzip auf mehrere Server eines Clusters. Für Verwaltung und Überwachung stehen je nach Umgebung die Einstellungen beziehungsweise Systemsteuerung, Windows Admin Center, Server-Manager, Failovercluster-Manager und die PowerShell-Storage-Cmdlets zur Verfügung.',
        'Ein Hardware-RAID-Controller arbeitet unterhalb des Betriebssystems. Windows sieht häufig nur das vom Controller bereitgestellte logische Laufwerk. Datenträgerverwaltung, Get-Disk oder SMART-Werte allein zeigen dann nicht zuverlässig den Zustand aller physischen Mitglieder, des Controller-Caches oder eines laufenden Rebuilds. Dafür sind das freigegebene Herstellerwerkzeug, die Managementoberfläche des Servers oder Controllers und dessen Ereignisprotokoll maßgeblich.',
      ], table: {
        headers: ['Aufgabe', 'Typische Möglichkeit', 'Beispiel zur lesenden Kontrolle'],
        rows: [
          ['Windows Storage Spaces', 'Windows Admin Center, Server-Manager oder PowerShell-Modul Storage', 'Get-StoragePool; Get-VirtualDisk; Get-PhysicalDisk'],
          ['Storage Spaces Direct', 'Windows Admin Center, Failovercluster-Manager und PowerShell', 'Get-Cluster; Get-StorageHealthAction; Get-VirtualDisk'],
          ['Windows-Datenträgeransicht', 'Datenträgerverwaltung, Get-Disk und Get-Volume', 'Get-Disk; Get-Volume'],
          ['Broadcom/LSI Hardware-RAID', 'StorCLI / StorCLI2 für die unterstützte Controllerfamilie', 'storcli /c0 show; storcli /c0 /vall show'],
          ['Adaptec/Microchip Hardware-RAID', 'ARCCONF für die unterstützte Controllerfamilie', 'arcconf getconfig 1'],
          ['Server- und Controller-Management', 'Herstelleroberfläche, BMC/Redfish, Ereignisprotokoll oder UEFI-Konfiguration', 'Zustand von Array, physischen Laufwerken, Cache-Schutz, Hot Spare und Rebuild kontrollieren.'],
        ],
      }, bullets: [
        'Storage Spaces, dynamische Datenträger und ein Hardware-RAID sind unterschiedliche Techniken und dürfen nicht gleichgesetzt werden.',
        'Vor Änderungen die Zuordnung aus physischem Laufwerk, Slot, Seriennummer, Speicherpool beziehungsweise Array und virtuellem Datenträger dokumentieren.',
        'PowerShell-Cmdlets und Herstellerwerkzeuge als Administrator nur auf dem vorgesehenen System ausführen; zunächst ausschließlich Statusinformationen lesen.',
        'Treiber, Firmware, Verwaltungswerkzeug und Controllerfamilie müssen zueinander passen. Warnungen im Windows-Ereignisprotokoll ergänzen, aber ersetzen nicht die Controllerdiagnose.',
      ] },
    ],
    notes: [
      'Alle fachlichen Kernthemen wurden übernommen: Software-, Hardware- und Firmware-RAID, Controllerfunktionen, Grundbegriffe, Striping, Spiegelung, XOR-Parität, RAID-Level 0 bis 6, JBOD, verschachtelte Level, Auswahlkriterien, Cache-Policies, Hot Spare, Ausfall und Rebuild.',
      'Die Definition von Strip/Chunk, Full Stripe und Stripe Width wurde korrigiert; Hersteller verwenden „Stripe Size“ nicht einheitlich.',
      'Die fehlerhafte XOR-Rekonstruktion wurde berichtigt und enthält nun alle für die Wiederherstellung erforderlichen Datenblöcke.',
      'Software-RAID wird nicht mehr pauschal als CPU-belastet und Hardware-RAID nicht mehr pauschal als schneller dargestellt.',
      'RAID-10-Ausfalltoleranz wird korrekt über Spiegelpaare erklärt; mehrere Ausfälle sind nur in unterschiedlichen Paaren tolerierbar.',
      'Ungeschütztes Write Back trotz fehlender BBU wurde als Datenrisiko eingeordnet. Moderne CacheVault-/Flash-Backup-Verfahren wurden ergänzt.',
      'Historische Controllerwerte, alte dd-Benchmarkzahlen und umfangreiche destruktive MegaCLI-/ARCCONF-Befehlsfolgen wurden entfernt. Die Verwaltungsoptionen bleiben in einer kompakten, überwiegend lesenden Übersicht erhalten.',
      'StorCLI/StorCLI2 ersetzt MegaCLI für aktuelle Broadcom/LSI-Controller; mdadm, dm-raid, ARCCONF, smartctl, nvme-cli und fio wurden zeitgemäß eingeordnet.',
    ],
    sources: [
      { label: 'Linux Kernel: RAID arrays und MD-Zustände', url: 'https://docs.kernel.org/admin-guide/md.html' },
      { label: 'Linux Kernel: Device Mapper RAID, Level, Chunk-Größe und Rebuild', url: 'https://docs.kernel.org/admin-guide/device-mapper/dm-raid.html' },
      { label: 'Linux Kernel: RAID-4/5/6-Cache und Write-Hole', url: 'https://docs.kernel.org/driver-api/md/raid5-cache.html' },
      { label: 'Red Hat: Software-RAID mit mdadm verwalten', url: 'https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/managing_storage_devices/managing-raid_managing-storage-devices' },
      { label: 'Microsoft Learn: Storage Spaces unter Windows Server', url: 'https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/overview' },
      { label: 'Microsoft Learn: Storage Spaces Direct - Aufbau und Verwaltungswerkzeuge', url: 'https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/storage-spaces-direct-overview' },
      { label: 'Broadcom: StorCLI MR 8.2 und unterstützte RAID-Level', url: 'https://docs.broadcom.com/doc/StorCLI_Avenger_8.2-008.0002.0000.0016.pdf' },
      { label: 'Broadcom: CacheVault und Cache-Policies', url: 'https://docs.broadcom.com/doc/12353174' },
      { label: 'Microchip: ARCCONF Command Line Utility User Guide', url: 'https://ww1.microchip.com/downloads/aemDocuments/documents/adaptec/documents/4.2.0_ARCCONF_Command_Line_Utility_User_Guide_for_Adaptec_SmartRAID_4300_Series_NVMe_RAID_Accelerator_Controller.pdf' },
    ],
  },
  '8-hardware-raid-8-2-moderne-speicherarchitekturen': {
    reviewedOn: '27. Juli 2026',
    intro: 'Klassisches RAID bleibt eine wichtige Grundlage, schützt aber zunächst einen lokalen Verbund von Datenträgern. Virtualisierte Rechenzentren, Cloud-Plattformen und hochverfügbare Anwendungen verteilen Speicherfunktionen zusätzlich über Software, Server und Standorte. Dieses Kapitel ordnet die dabei verwendeten Begriffe und Architekturen ein.',
    sections: [
      { heading: 'RAID bleibt die Grundlage - aber nicht die ganze Lösung', paragraphs: [
        'RAID fasst mehrere Datenträger zu einem logischen Verbund zusammen und kann je nach Level Leistung, Kapazitätsnutzung oder Ausfallsicherheit verbessern. Damit ist RAID weder überholt noch automatisch eine vollständige Hochverfügbarkeitslösung. Ein lokaler RAID-Verbund schützt beispielsweise nicht gegen den Ausfall des gesamten Servers, eine fehlerhafte Anwendung, versehentliches Löschen, Schadsoftware oder den Verlust eines Standorts.',
        'Moderne Speicherplattformen übernehmen bekannte Grundideen wie Striping, Spiegelung und Parität, wenden sie aber auf größere Fehlerdomänen an. Daten oder Redundanzinformationen können nicht nur auf verschiedenen Laufwerken, sondern auf unterschiedlichen Servern, Racks oder Standorten liegen. Die konkrete Schutzwirkung hängt von der Platzierungsregel und der tatsächlich getrennten Fehlerdomäne ab.',
      ], bullets: [
        'RAID schützt innerhalb der dafür vorgesehenen Fehlerdomäne vor bestimmten Hardwareausfällen.',
        'Hochverfügbarkeit hält einen Dienst trotz definierter Ausfälle erreichbar.',
        'Replikation erzeugt zusätzliche Datenkopien, kann aber auch logische Fehler weiterreichen.',
        'Ein Backup bewahrt getrennte, wiederherstellbare Datenstände auf und muss regelmäßig getestet werden.',
      ] },
      { heading: 'Die Ebenen einer modernen Speicherumgebung', paragraphs: [
        'Bei der Fehlersuche muss klar sein, auf welcher Ebene eine Funktion bereitgestellt wird. Eine virtuelle Maschine sieht meist nur ein virtuelles Blockgerät. Ob darunter einzelne SSDs, ein RAID-Controller, ein verteilter Cluster oder ein Cloud-Dienst arbeitet, ist im Gastbetriebssystem häufig nicht direkt erkennbar.',
      ], image: { src: '/images/hardware/raid/moderne-speicherarchitektur.svg', alt: 'Schichtenmodell einer modernen Speicherarchitektur von physischen Medien bis zur Anwendung', caption: 'Die Schichten können je nach Plattform anders kombiniert sein. Redundanz, Snapshots und Backups müssen immer der tatsächlich verantwortlichen Ebene zugeordnet werden.' }, table: {
        headers: ['Ebene', 'Typische Aufgabe', 'Beispiele'],
        rows: [
          ['Physische Medien', 'Daten dauerhaft speichern und Medienfehler melden', 'HDD, SATA-/SAS-SSD, NVMe-SSD'],
          ['Lokale Speicherlogik', 'Mehrere Medien bündeln oder lokal absichern', 'Hardware-RAID, Linux MD, Storage Spaces, ZFS-Mirror oder RAID-Z'],
          ['Verteilte Speicherschicht', 'Daten über mehrere Knoten platzieren, replizieren und wiederherstellen', 'Ceph, Storage Spaces Direct'],
          ['Zugriffsart', 'Speicher für Clients als Blöcke, Dateien oder Objekte bereitstellen', 'Blockgerät, SMB/NFS, S3-kompatible Objekt-API'],
          ['Dateisystem und Volume', 'Dateien, Verzeichnisse, Metadaten und freien Speicher organisieren', 'NTFS, ReFS, ext4, XFS, CephFS'],
          ['Virtualisierung und Anwendung', 'Virtuelle Datenträger beziehungsweise Anwendungsdaten nutzen', 'VHDX/QCOW2, Datenbankdateien, Container-Volumes'],
          ['Datensicherung', 'Getrennte Wiederherstellungspunkte aufbewahren', 'Backup-Repository, Offline-/Immutable-Kopie, Standortkopie'],
        ],
      } },
      { heading: 'Software-defined Storage und Scale-out', paragraphs: [
        'Software-defined Storage trennt Speicherfunktionen stärker von einem einzelnen proprietären Controller. Software bildet Pools, platziert Daten, überwacht Komponenten und stellt logische Speicherressourcen bereit. Die Hardware bleibt wichtig, die Steuerung und Redundanzlogik liegt jedoch überwiegend in der Speichersoftware.',
        'Scale-up erweitert ein vorhandenes System um mehr oder größere Laufwerke. Scale-out ergänzt weitere Speicherknoten und verteilt Kapazität sowie Last über diese Knoten. Scale-out kann den Ausfall ganzer Server berücksichtigen, benötigt dafür aber ein geeignetes Netzwerk, eine konsistente Clustersteuerung und bewusst definierte Fehlerdomänen.',
      ], table: {
        headers: ['Merkmal', 'Scale-up', 'Scale-out'],
        rows: [
          ['Erweiterung', 'Mehr Ressourcen in einem vorhandenen System', 'Zusätzliche Server beziehungsweise Storage-Nodes'],
          ['Grenze', 'Gehäuse, Controller, Steckplätze und maximale Laufwerkszahl', 'Clustergröße, Netzwerk, Metadaten- und Verwaltungsarchitektur'],
          ['Ausfallbetrachtung', 'Häufig Laufwerk, Controller oder einzelnes System', 'Zusätzlich Knoten, Rack, Netzwerkpfad und gegebenenfalls Standort'],
          ['Datenbewegung', 'Oft Rebuild innerhalb des Systems', 'Rebuild oder Rebalancing zwischen Knoten'],
        ],
      } },
      { heading: 'Block-, Datei- und Objektspeicher unterscheiden', paragraphs: [
        'Die drei Zugriffsarten lösen unterschiedliche Aufgaben. Keine davon ist grundsätzlich moderner oder besser. Entscheidend sind Anwendung, Protokoll, Konsistenzanforderung, benötigte Metadaten und das Betriebsmodell.',
      ], table: {
        headers: ['Speicherart', 'Was der Client erhält', 'Typische Verwendung', 'Wichtige Folge'],
        rows: [
          ['Block Storage', 'Adressierbare Blöcke wie bei einem lokalen Datenträger', 'VM-Laufwerke, Datenbanken, Cluster-Volumes', 'Der Client oder Hypervisor verwaltet Partition und Dateisystem. Gemeinsamer Zugriff benötigt dafür geeignete Clustermechanismen.'],
          ['File Storage', 'Dateien und Verzeichnisse in einem gemeinsamen Namensraum', 'Benutzerverzeichnisse, Abteilungsfreigaben, gemeinsam genutzte Projektdaten', 'Server oder Cluster verwaltet das Dateisystem; Clients greifen beispielsweise über SMB oder NFS zu.'],
          ['Object Storage', 'Objekte mit Kennung, Nutzdaten und Metadaten über eine API', 'Backups, Medien, Archive, Data Lakes und cloudnative Anwendungen', 'Kein normales Blockgerät und üblicherweise keine klassischen Dateioperationen; Anwendungen nutzen die Objekt-API.'],
        ],
      } },
      { heading: 'Cluster-Dateisystem ist nicht gleich verteiltes Dateisystem', paragraphs: [
        'Ein Cluster-Dateisystem wie GFS2 ermöglicht mehreren Clusterknoten den koordinierten Zugriff auf dasselbe gemeinsam erreichbare Blockgerät. Verteilte Sperren, Cluster-Mitgliedschaft und Fencing verhindern, dass getrennte Knoten gleichzeitig widersprüchliche Änderungen durchführen. Die gemeinsame Blockspeicherschicht muss dabei bereits vorhanden und passend abgesichert sein.',
        'Ein verteiltes Dateisystem verteilt Daten und Metadaten selbst über mehrere Server und stellt daraus einen gemeinsamen Namensraum bereit. CephFS verwendet beispielsweise einen Ceph Storage Cluster für die Datenablage. Der Oberbegriff verteiltes Storage ist noch weiter gefasst: Ceph kann denselben Cluster als Objekt-, Block- oder Dateispeicher bereitstellen.',
      ], table: {
        headers: ['Begriff', 'Gemeinsame Grundlage', 'Zentrale Besonderheit'],
        rows: [
          ['Cluster-Dateisystem', 'Von allen Knoten erreichbarer Blockspeicher', 'Koordinierter gleichzeitiger Dateisystemzugriff, Locking und Fencing'],
          ['Verteiltes Dateisystem', 'Speicher- und Metadatendienste auf mehreren Knoten', 'Verteilter Namensraum und interne Datenplatzierung'],
          ['Verteiltes Block Storage', 'Cluster stellt virtuelle Blockgeräte bereit', 'Geeignet für VM-Disks oder Dateisysteme auf dem Client'],
          ['Verteiltes Object Storage', 'Cluster stellt Objekte über eine API bereit', 'Skalierbare Objektablage ohne klassisches Blockgerät'],
        ],
      } },
      { heading: 'Replikation, Erasure Coding und Self-Healing', paragraphs: [
        'Bei Replikation werden vollständige Kopien eines Datenobjekts oder Blocks auf getrennten Speicherzielen abgelegt. Das vereinfacht Lesezugriffe und Wiederherstellung, benötigt aber entsprechend zusätzliche Kapazität. Erasure Coding zerlegt Daten in Daten- und Redundanzfragmente. Aus einer ausreichenden Zahl verbliebener Fragmente lassen sich fehlende Teile rekonstruieren. Das ähnelt dem Grundgedanken eines Paritäts-RAIDs, arbeitet in verteilten Systemen jedoch über definierte Clusterkomponenten und Fehlerdomänen.',
        'Self-Healing bedeutet, dass ein System erkannte fehlende oder beschädigte Kopien automatisch wieder in den gewünschten Sollzustand bringt. Dafür müssen genügend fehlerfreie Quellen, freie Kapazität und Netzwerkbandbreite vorhanden sein. Der Vorgang bleibt überwachungsbedürftig und ist kein Ersatz für eine unabhängige Sicherung.',
      ], table: {
        headers: ['Verfahren', 'Vorteil', 'Abwägung'],
        rows: [
          ['Replikation', 'Einfache Wiederherstellung und mehrere vollständige Kopien', 'Hoher Kapazitätsbedarf entsprechend der Kopienzahl'],
          ['Erasure Coding', 'Bessere Kapazitätseffizienz bei definierter Ausfalltoleranz', 'Zusätzlicher Rechen-, Netzwerk- und Rekonstruktionsaufwand'],
          ['Rebalancing', 'Verteilt Daten nach Erweiterung oder geänderter Auslastung neu', 'Erzeugt vorübergehend zusätzliche I/O- und Netzwerklast'],
          ['Scrubbing', 'Prüft gespeicherte Daten und Redundanzinformationen regelmäßig', 'Benötigt Zeit und Ressourcen; gefundene Fehler müssen gemeldet und bewertet werden'],
        ],
      } },
      { heading: 'Clusterbegriffe, die im Betrieb entscheidend sind', table: {
        headers: ['Begriff', 'Bedeutung für den Speicherbetrieb'],
        rows: [
          ['Node', 'Ein Server oder eine Instanz, die am Cluster teilnimmt.'],
          ['Quorum', 'Entscheidungsmehrheit beziehungsweise festgelegte Abstimmungsregel, mit der ein Cluster handlungsfähige und getrennte Teilgruppen unterscheidet.'],
          ['Split Brain', 'Getrennte Clusterteile halten sich gleichzeitig für zuständig. Ohne Schutz drohen widersprüchliche Schreibvorgänge und Datenverlust.'],
          ['Fencing', 'Ein fehlerhafter oder isolierter Knoten wird zuverlässig vom Zugriff auf gemeinsame Ressourcen ausgeschlossen.'],
          ['Failure Domain', 'Komponente, deren Ausfall gemeinsam betrachtet wird, beispielsweise Laufwerk, Server, Gehäuse, Rack oder Standort.'],
          ['Rebuild', 'Fehlende Redundanz wird nach einem Ausfall wiederhergestellt.'],
          ['Rebalancing', 'Daten werden neu verteilt, damit Kapazität und Last wieder zur Platzierungsregel passen.'],
        ],
      }, bullets: [
        'Drei Datenkopien auf demselben Server schützen nicht vor dem Ausfall dieses Servers.',
        'Zwei Replikate in demselben Rack schützen möglicherweise nicht vor Strom- oder Netzwerkausfall des Racks.',
        'Ein Cluster benötigt für Management-, Client- und Replikationsverkehr ausreichend Bandbreite und möglichst redundante Netzwerkpfade.',
        'Zeitquelle, Namensauflösung, Zertifikate und Monitoring gehören ebenfalls zum zuverlässigen Clusterbetrieb.',
      ] },
      { heading: 'Praxisbeispiele richtig einordnen', table: {
        headers: ['Technik', 'Einordnung', 'Typische Bereitstellung'],
        rows: [
          ['Ceph', 'Verteilte Speicherplattform mit Objekt-, Block- und Dateizugriff; Daten werden durch OSDs gespeichert und repliziert oder per Erasure Coding geschützt.', 'Virtualisierungscluster, Private Cloud, Object Storage und CephFS'],
          ['Storage Spaces Direct', 'Software-defined Storage von Microsoft, das lokale Laufwerke mehrerer Windows-Server zu einem Clusterpool verbindet.', 'Hyper-V-/Windows-Server-Cluster und Azure Local'],
          ['GFS2', 'Cluster-Dateisystem für gleichzeitigen Zugriff mehrerer Linux-Clusterknoten auf gemeinsam erreichbaren Blockspeicher.', 'Hochverfügbarkeitscluster mit Shared Storage und Fencing'],
          ['Cloud Block Storage', 'Vom Anbieter bereitgestelltes virtuelles Blockgerät; physischer Aufbau und Redundanz liegen außerhalb der VM.', 'System- und Datenlaufwerke von virtuellen Maschinen'],
          ['Cloud File Storage', 'Verwalteter Dateidienst, den mehrere Systeme über ein Dateifreigabeprotokoll verwenden können.', 'Gemeinsame Anwendungs- und Benutzerdaten'],
          ['Cloud Object Storage', 'API-basierter Objektdienst mit anbieterspezifischen Klassen, Redundanz- und Lebenszyklusoptionen.', 'Backups, statische Inhalte, Protokolldaten und große unstrukturierte Datenmengen'],
        ],
      } },
      { heading: 'Was eine VM oder Anwendung tatsächlich sieht', paragraphs: [
        'Ein vServer erhält vom Anbieter normalerweise eine abstrahierte Ressource. Das Betriebssystem kann den Zustand seines virtuellen Datenträgers und Dateisystems überwachen, aber nicht automatisch die darunterliegenden Laufwerke, Storage-Nodes oder Replikate. Verantwortlichkeiten müssen deshalb aus Leistungsbeschreibung, Service Level Agreement, Plattformdokumentation und eigenem Sicherungskonzept abgeleitet werden.',
        'Auch Anwendungen beeinflussen die Wiederherstellbarkeit. Ein Storage-Snapshot hält einen Zeitpunkt auf Speicherebene fest, ist aber ohne Koordination nicht zwingend anwendungskonsistent. Datenbanken und andere zustandsbehaftete Dienste benötigen passende Flush-, Freeze-, Quiesce- oder Backup-Verfahren. Für Entwickler bedeutet dies außerdem, Fehlerbehandlung, Wiederholungen und die Semantik des verwendeten Speicherdienstes zu berücksichtigen.',
      ], bullets: [
        'I/O-Leistung nicht nur anhand von MB/s beurteilen: IOPS, Latenz, Blockgröße, Queue-Tiefe und Zugriffsmuster gehören dazu.',
        'Verfügbarkeit des Speicherdienstes und Verfügbarkeit der Anwendung getrennt betrachten.',
        'Snapshots, Replikation, Versionierung und Backup erfüllen unterschiedliche Aufgaben.',
        'Restore-Zeit, Restore-Punkt und regelmäßige Wiederherstellungstests verbindlich festlegen.',
      ] },
      { heading: 'Eine Architektur systematisch auswählen', table: {
        headers: ['Frage', 'Warum sie wichtig ist'],
        rows: [
          ['Welche Daten und Anwendungen werden gespeichert?', 'Datenbank, VM, Dateifreigabe, Archiv und Object Storage erzeugen unterschiedliche Zugriffsprofile.'],
          ['Welche Ausfälle müssen toleriert werden?', 'Laufwerk, Controller, Server, Rack, Netzwerk und Standort sind unterschiedliche Fehlerdomänen.'],
          ['Wie viel Datenverlust und Ausfallzeit sind zulässig?', 'RPO und RTO bestimmen Replikations-, Backup- und Wiederherstellungsverfahren.'],
          ['Wie wächst das System?', 'Kapazität, Leistung, Knotenanzahl und Netzwerk müssen gemeinsam skalieren.'],
          ['Wer trägt welche Verantwortung?', 'Bei Cloud- und Managed-Diensten bleiben Betriebssystem, Anwendung, Berechtigungen und Backup häufig zumindest teilweise beim Kunden.'],
          ['Wie wird der Zustand überwacht?', 'Kapazität, Latenz, Redundanz, Rebuild, Medienfehler und Clusterzustand benötigen Alarmierung.'],
          ['Wie wird die Wiederherstellung geprüft?', 'Nur ein erfolgreich getesteter Restore belegt, dass Sicherung und Dokumentation funktionieren.'],
        ],
      } },
      { heading: 'Zusammenfassung', paragraphs: [
        'RAID bleibt ein Baustein moderner Speichertechnik. Software-defined und verteilte Systeme erweitern die Schutz- und Skalierungsmechanismen auf mehrere Komponenten und Knoten. Entscheidend ist nicht der Produktname, sondern das Verständnis der Ebenen, Fehlerdomänen, Zugriffsarten und Verantwortlichkeiten.',
        'Für die Praxis gilt: Zuerst klären, wo Daten liegen und welche Schicht Redundanz bereitstellt. Danach Verfügbarkeit, Datenintegrität, Backup und Wiederherstellung getrennt planen und gemeinsam testen.',
      ] },
    ],
    notes: [
      'Der Inhalt wurde als eigenständige Fortsetzung der RAID-Grundlagen erstellt und behandelt keine konkrete Dokumentenvorlage.',
      'RAID wird als weiterhin relevante lokale Basistechnik eingeordnet, aber klar von Hochverfügbarkeit, Replikation und Backup getrennt.',
      'Cluster-Dateisystem, verteiltes Dateisystem und verteiltes Block- beziehungsweise Object Storage werden fachlich getrennt.',
      'Die Darstellung berücksichtigt sowohl Administration und Betrieb als auch die Sicht von Entwicklung, Datenverarbeitung und vernetzten Systemen.',
      'Produktbeispiele dienen ausschließlich der Einordnung allgemein erklärter Architekturprinzipien.',
    ],
    sources: [
      { label: 'Ceph-Dokumentation: Architektur des Ceph Storage Clusters', url: 'https://docs.ceph.com/en/latest/architecture/' },
      { label: 'Ceph-Dokumentation: Erasure Coding', url: 'https://docs.ceph.com/en/latest/rados/operations/erasure-code/' },
      { label: 'Microsoft Learn: Storage Spaces Direct - Architektur und Einsatz', url: 'https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/storage-spaces-direct-overview' },
      { label: 'Microsoft Learn: Fehlertoleranz und Speichereffizienz in Storage Spaces Direct', url: 'https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/fault-tolerance' },
      { label: 'Red Hat: GFS2-Dateisysteme konfigurieren', url: 'https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_gfs2_file_systems/' },
      { label: 'OpenZFS-Dokumentation: Checksums, Redundanz und RAID-Z', url: 'https://openzfs.github.io/openzfs-docs/Basic%20Concepts/RAIDZ.html' },
    ],
  },
  '9-bios-uefi-9-1-schulung-bios-uefi-pdf': {
    reviewedOn: '27. Juli 2026',
    intro: 'BIOS und UEFI sind Plattformfirmware: Sie bringen einen ausgeschalteten Computer in einen definierten Zustand, initialisieren die Hardware und übergeben die Kontrolle an den Bootloader eines Betriebssystems. Bei aktuellen PCs und Servern ist UEFI der Standard. Der Ausdruck „BIOS“ wird im Alltag dennoch häufig als Sammelbegriff für das Firmware-Setup verwendet.',
    sections: [
      { heading: 'Firmware, BIOS und UEFI unterscheiden', paragraphs: [
        'Firmware ist Software, die eng mit einer Hardwareplattform oder einem Gerät verbunden ist. Die Plattformfirmware eines Mainboards liegt in nichtflüchtigem Flash-Speicher. Einstellungen wie Bootreihenfolge, aktivierte Controller oder Sicherheitsoptionen werden getrennt davon in nichtflüchtigen Variablen beziehungsweise batteriegepufferten Bereichen gespeichert.',
        'Das klassische PC-BIOS - Basic Input/Output System - entstand für frühe IBM-kompatible PCs. Es initialisiert die Plattform und stellt einfache Dienste für den Start bereit. UEFI bedeutet Unified Extensible Firmware Interface und definiert eine modernere, erweiterbare Schnittstelle zwischen Plattformfirmware und Betriebssystemstart. Ein grafisches Setup oder Mausbedienung sind mögliche Herstellerfunktionen, aber nicht der entscheidende Unterschied zwischen BIOS und UEFI.',
        'Die Knopfzelle speichert nicht die Firmware. Sie versorgt typischerweise die Echtzeituhr und bestimmte flüchtige Konfigurationsbereiche, wenn das System vom Strom getrennt ist. Die Firmware selbst bleibt auch ohne Batterie im Flash-Speicher erhalten; Einstellungen und Uhrzeit können jedoch zurückgesetzt werden.',
      ], table: {
        headers: ['Begriff', 'Aufgabe', 'Typischer Speicherort'],
        rows: [
          ['Plattformfirmware', 'Initialisiert und beschreibt die Hardware, stellt Pre-Boot-Funktionen bereit und startet den Bootmanager.', 'Flash-Baustein auf dem Mainboard'],
          ['Firmware-Setup', 'Benutzeroberfläche zur Konfiguration der Plattformfirmware.', 'Programmteil der Firmware; Einstellungen separat gespeichert'],
          ['Gerätefirmware', 'Steuert ein einzelnes Gerät, beispielsweise SSD, Netzwerkadapter oder Grafikkarte.', 'Flash-Speicher des jeweiligen Geräts'],
          ['Bootloader', 'Lädt Betriebssystemkernel und weitere Startkomponenten.', 'Systemdatenträger, EFI-Systempartition oder Netzwerk'],
        ],
      } },
      { heading: 'Vom Einschalten bis zum Betriebssystem', image: { src: '/images/hardware/bios-uefi/startkette.svg', alt: 'Startkette eines UEFI-Computers vom Einschalten über Hardwareinitialisierung und Bootmanager bis zum Betriebssystem', caption: 'Die Plattformfirmware bereitet das System vor. Nach der Übergabe übernimmt der Bootloader und anschließend das Betriebssystem.' }, paragraphs: [
        'Nach dem Einschalten stabilisiert das Netzteil seine Ausgänge. Die Plattform startet die CPU, initialisiert Arbeitsspeicher, Chipsatz beziehungsweise Plattformcontroller und notwendige Geräte. Dabei laufen Selbsttests und Hardwareerkennung ab. POST steht für Power-On Self-Test; sein Umfang und seine sichtbare Ausgabe sind herstellerabhängig.',
        'Die Firmware stellt dem Betriebssystem Hardwareinformationen und Tabellen bereit, unter anderem ACPI-Daten. Der UEFI-Bootmanager liest Bootoptionen aus nichtflüchtigen Variablen wie BootOrder und lädt eine EFI-Anwendung. Diese ist häufig der Bootloader eines Betriebssystems auf der EFI-Systempartition. Nach ExitBootServices endet der größte Teil der UEFI-Bootdienste; das Betriebssystem übernimmt die Geräte- und Ressourcenverwaltung.',
      ], timeline: [
        { label: '1. Einschalten und Reset', text: 'Stromversorgung stabilisieren, CPU an einem definierten Startpunkt beginnen lassen.' },
        { label: '2. Plattform initialisieren', text: 'CPU, Arbeitsspeicher, Controller und für den Start notwendige Geräte erkennen und konfigurieren.' },
        { label: '3. POST und Diagnose', text: 'Grundlegende Funktionsprüfungen durchführen und Fehler über Anzeige, Status-LED oder Signaltöne melden.' },
        { label: '4. Bootziel wählen', text: 'BootOrder, BootNext oder eine Benutzerauswahl auswerten; bei Bedarf lokale, wechselbare oder netzwerkbasierte Quelle nutzen.' },
        { label: '5. Bootloader ausführen', text: 'UEFI lädt eine EFI-Anwendung; bei Secure Boot wird deren Vertrauenswürdigkeit nach der konfigurierten Richtlinie geprüft.' },
        { label: '6. Betriebssystem übernehmen lassen', text: 'Bootloader lädt Kernel und Startdaten; das Betriebssystem initialisiert seine Treiber und Dienste.' },
      ] },
      { heading: 'Legacy-BIOS und UEFI im Vergleich', paragraphs: [
        'Legacy bezeichnet ältere Technik, die vor allem aus Kompatibilitätsgründen weiter unterstützt wird. Ein Compatibility Support Module, kurz CSM, kann auf manchen UEFI-Systemen Teile eines klassischen BIOS-Starts nachbilden. Auf aktuellen Plattformen fehlt es häufig; für Neuinstallationen wird normalerweise der native UEFI-Modus verwendet.',
        'UEFI ist nicht grundsätzlich auf 64-Bit-Prozessoren beschränkt. Architektur des Firmware-Images und Architektur des Bootloaders müssen jedoch zueinander passen. In der heutigen PC-Praxis dominieren 64-Bit-x86- und ARM64-Systeme.',
      ], table: {
        headers: ['Merkmal', 'Legacy-BIOS', 'UEFI'],
        rows: [
          ['Startlogik', 'Liest Bootcode aus dem Startbereich eines Datenträgers und führt weitere Bootstufen aus.', 'Integrierter Bootmanager lädt EFI-Anwendungen über definierte Geräte- und Dateipfade.'],
          ['Bootkonfiguration', 'Bootreihenfolge und Datenträgercode', 'Boot####-, BootOrder- und weitere Firmwarevariablen'],
          ['Typisches Partitionsschema beim Systemstart', 'MBR', 'GPT mit EFI-Systempartition; UEFI kann je nach Plattform weitere Startwege unterstützen.'],
          ['Treiber vor dem Betriebssystem', 'Legacy Option ROMs', 'UEFI-Treiber und UEFI Option ROMs möglich'],
          ['Secure Boot', 'Nicht standardisiert', 'Standardisierte Prüfung von UEFI-Treibern und Bootanwendungen möglich'],
          ['Heutige Rolle', 'Alt- und Spezialfälle', 'Standard moderner PCs und Server'],
        ],
      } },
      { heading: 'MBR, GPT und der SATA-Modus sind getrennte Entscheidungen', paragraphs: [
        'MBR und GPT beschreiben die Partitionierung eines Datenträgers. IDE-Kompatibilitätsmodus, AHCI und RAID beschreiben dagegen, wie ein SATA-Controller dem Betriebssystem präsentiert wird. AHCI erzwingt weder GPT noch UEFI; ebenso setzt MBR keinen IDE-Modus voraus. Die in älteren Unterlagen häufig hergestellte Kopplung ist fachlich falsch.',
        'Für einen modernen Windows-Systemstart werden normalerweise UEFI und GPT verwendet. GPT bietet redundante Verwaltungsdaten, Prüfsummen und wesentlich mehr Partitionseinträge. MBR ist auf vier primäre Einträge begrenzt; über eine erweiterte Partition sind logische Partitionen möglich. Bei 512-Byte-Sektoren liegt die adressierbare Grenze typischerweise bei 2 TiB.',
        'Die EFI-Systempartition, kurz ESP, enthält EFI-Anwendungen und Startdateien. Eine Microsoft Reserved Partition, kurz MSR, ist eine reservierte Verwaltungsfläche auf Windows-GPT-Datenträgern; sie enthält nicht den Windows-Bootloader. Einzelheiten zu Aufbau, PMBR, GPT-Headern und Partitionstypen werden in Kapitel 7.3 behandelt.',
      ] },
      { heading: 'Secure Boot und Vertrauenskette', paragraphs: [
        'Secure Boot prüft vor der Ausführung die Signaturen beziehungsweise Hashwerte von UEFI-Treibern und Bootanwendungen anhand der hinterlegten Vertrauens- und Sperrdatenbanken. Es kann dadurch viele manipulierte oder nicht autorisierte Pre-Boot-Komponenten blockieren. Es garantiert jedoch nicht, dass ein System frei von Schadsoftware ist, und ersetzt weder Sicherheitsupdates noch Laufwerksverschlüsselung oder Schutzmechanismen des Betriebssystems.',
        'Die wichtigsten Datenbanken sind PK für den Plattformbesitz, KEK für autorisierte Änderungen, db für erlaubte Signaturen beziehungsweise Hashwerte und dbx für gesperrte Komponenten. Auch ein korrekt signierter Bootloader kann später als verwundbar erkannt und über dbx gesperrt werden. Deshalb gehören Firmware- und Secure-Boot-Zertifikatsupdates zur Systempflege.',
        'Linux und andere Betriebssysteme sind nicht grundsätzlich ausgeschlossen. Entscheidend ist, ob ihre Bootkette nach der eingerichteten Richtlinie vertrauenswürdig ist. Viele Distributionen verwenden einen signierten Shim-Bootloader; Plattformen können je nach Implementierung auch eigene Schlüssel verwalten.',
      ], bullets: [
        'Secure Boot prüft Vertrauen, verschlüsselt aber keine Daten.',
        'TPM und Measured Boot können Messwerte der Startkette erfassen; das ist eine andere Funktion als das Blockieren nicht vertrauenswürdiger Images.',
        'Vor Änderungen an Secure Boot oder TPM Wiederherstellungsschlüssel einer Laufwerksverschlüsselung sichern.',
      ] },
      { heading: 'Häufige Firmwareoptionen richtig einordnen', table: {
        headers: ['Option', 'Bedeutung', 'Wichtiger Hinweis'],
        rows: [
          ['CPU-Virtualisierung', 'Intel VT-x beziehungsweise AMD-V unterstützen Hypervisoren beim sicheren Ausführen virtueller CPUs.', 'Für Geräte-Durchreichung können zusätzlich IOMMU-Funktionen wie Intel VT-d oder AMD-Vi notwendig sein.'],
          ['SMT / Hyper-Threading', 'Ein physischer Prozessorkern stellt mehrere logische Prozessoren bereit und kann Ausführungseinheiten besser auslasten.', 'Es entstehen keine zusätzlichen vollständigen Kerne; Nutzen und Sicherheitsbewertung hängen vom Einsatz ab.'],
          ['Turbo / Boost', 'Der Prozessor erhöht den Takt innerhalb seiner Temperatur-, Strom- und Leistungsgrenzen automatisch.', 'Kein fester Garantietakt für alle Kerne; Verhalten hängt von Plattform, Kühlung und Last ab.'],
          ['XMP / EXPO', 'Gespeicherte Speicherprofile setzen Datenrate, Timings und Spannung für kompatible Module und Plattformen.', 'Das Aktivieren ist Speicherübertaktung. Stabilität testen und Herstellerfreigaben beachten.'],
          ['SATA: AHCI / RAID', 'Legt die Betriebsart des SATA-Controllers fest.', 'Eine Änderung nach der Betriebssysteminstallation kann ohne passenden Treiber zu einem nicht startenden System führen.'],
          ['Secure Boot / TPM', 'Schützt beziehungsweise misst Teile der Startkette und stellt kryptografische Funktionen bereit.', 'Vor Zurücksetzen oder Abschalten Verschlüsselungs- und Wiederherstellungsfolgen prüfen.'],
          ['Fast Boot', 'Überspringt oder verkürzt bestimmte Initialisierungs- und Prüfabläufe.', 'Kann den Zugang zum Setup oder das Erkennen wechselbarer Geräte erschweren.'],
        ],
      } },
      { heading: 'Protected Mode ist keine UEFI-Funktion', paragraphs: [
        'Protected Mode ist ein Betriebsmodus der x86-Prozessorarchitektur. Er ermöglicht unter anderem Speicherschutz, Privilegstufen und virtuelle Adressierung. Seit dem Intel 80286 existiert eine frühe Form; der 80386 erweiterte ihn wesentlich um 32-Bit-Funktionen und Paging.',
        'Die CPU beginnt auf klassischen x86-PCs in einem definierten, real-mode-kompatiblen Startzustand. Firmware und Bootsoftware wechseln im Verlauf in geeignete Ausführungsmodi. Protected Mode verhindert daher nicht pauschal den Zugriff eines Betriebssystems auf „das BIOS“, sondern trennt Adressräume und Privilegien. Moderne 64-Bit-Betriebssysteme verwenden den Long Mode.',
      ] },
      { heading: 'Redundante Firmware und sichere Updates', paragraphs: [
        'Bezeichnungen wie DualBIOS beschreiben herstellerspezifische Redundanz- oder Wiederherstellungsverfahren. Ein Mainboard kann beispielsweise zwei Flash-Bausteine, einen geschützten Wiederherstellungsbereich oder eine Flashback-Funktion besitzen. Die Umschaltung kann automatisch, per Schalter oder über eine definierte Recovery-Prozedur erfolgen.',
        'Redundanz schützt nicht vor jedem Fehler. Ein falsches Image, eine ungeeignete Boardrevision oder unterbrochene Stromversorgung kann das System unbrauchbar machen. Vor dem Update sind Modell, Revision, aktuelle Version, Änderungsbeschreibung, BitLocker-/LUKS-Wiederherstellung und die Herstelleranleitung zu prüfen.',
      ], timeline: [
        { label: '1. Bedarf klären', text: 'Update wegen Sicherheitslücke, Fehlerkorrektur, Stabilität oder benötigter Hardwareunterstützung durchführen - nicht wahllos.' },
        { label: '2. Exakte Plattform identifizieren', text: 'Hersteller, Modell, Boardrevision und aktuelle Firmwareversion kontrollieren.' },
        { label: '3. Wiederherstellung vorbereiten', text: 'Recovery-Verfahren, Verschlüsselungsschlüssel, stabile Stromversorgung und wichtige Einstellungen sichern.' },
        { label: '4. Vorgesehenes Werkzeug verwenden', text: 'Nur freigegebenes Image und Herstellerverfahren einsetzen; Update nicht unterbrechen.' },
        { label: '5. Ergebnis prüfen', text: 'Defaults und notwendige Einstellungen kontrollieren, Bootfähigkeit, Geräte, Sicherheit und Stabilität testen.' },
      ] },
      { heading: 'PXE und Netzwerkstart', paragraphs: [
        'PXE steht für Preboot eXecution Environment. Ein Client erhält üblicherweise über DHCP beziehungsweise ergänzende Mechanismen Netzwerkkonfiguration und Informationen über einen Bootdienst. Anschließend lädt er Startkomponenten über ein unterstütztes Protokoll. Bei UEFI werden EFI-Netzwerk-Bootloader verwendet; klassisches PXE und moderne HTTP-Boot-Verfahren sind zu unterscheiden.',
        'Netzwerkstart eignet sich für automatisierte Betriebssysteminstallation, Thin Clients, zustandslose Systeme, Rettungsumgebungen und zentral verwaltete Rollouts. DHCP, Bootdienst, Firmwarearchitektur und Bootdatei müssen zusammenpassen. In produktiven Netzen sind Segmentierung, Zugriffsschutz, signierte Bootkomponenten und die Absicherung der Bereitstellungsserver wichtig.',
      ] },
      { heading: 'ACPI: Zusammenarbeit von Firmware und Betriebssystem', image: { src: '/images/hardware/bios-uefi/acpi-zustaende.svg', alt: 'Übersicht wichtiger ACPI-Systemzustände von G0 S0 über Schlafzustände bis Soft Off und Mechanical Off', caption: 'ACPI unterscheidet globale Systemzustände, Schlafzustände, Gerätezustände und Prozessorzustände. Diese Ebenen dürfen nicht miteinander verwechselt werden.' }, paragraphs: [
        'ACPI bedeutet Advanced Configuration and Power Interface. Die Firmware stellt Tabellen und definierte Methoden bereit, mit denen das Betriebssystem Plattformtopologie, Geräte, Energieversorgung, Akkus, thermische Zonen und Ereignisse wie Netzschalter oder das Schließen eines Notebookdeckels verwalten kann. Das Betriebssystem trifft dabei einen großen Teil der Energieverwaltungsentscheidungen.',
        'Nicht jede Plattform unterstützt jeden klassischen Schlafzustand. Moderne Geräte verwenden häufig S0 Low Power Idle, auch Modern Standby genannt, statt S3. Sichtbare Bezeichnungen im Betriebssystem sind deshalb nicht immer eine direkte Eins-zu-eins-Abbildung der ACPI-Zustände.',
      ], table: {
        headers: ['Ebene', 'Beispiele', 'Bedeutung'],
        rows: [
          ['Globale Zustände', 'G0 Working, G1 Sleeping, G2 Soft Off, G3 Mechanical Off', 'Beschreiben den Gesamtzustand des Systems.'],
          ['System-Schlafzustände', 'S1 bis S4; S5 ist Soft Off', 'Unterscheiden Energieverbrauch, erhaltenen Kontext und Aufwachzeit.'],
          ['Gerätezustände', 'D0 bis D3', 'Beschreiben den Energiezustand einzelner Geräte.'],
          ['Prozessor-Leerlaufzustände', 'C0, C1 und tiefere C-Zustände', 'C0 arbeitet; tiefere Zustände sparen mehr Energie und benötigen länger zum Verlassen.'],
          ['Leistungszustände', 'P0 bis Pn', 'Beschreiben Leistungs-/Frequenzpunkte; moderne Steuerung kann zusätzlich CPPC verwenden.'],
        ],
      } },
      { heading: 'Fehlerdiagnose und verantwortungsvolle Konfiguration', bullets: [
        'Vor Änderungen aktuelle Werte fotografieren oder exportieren und immer nur eine Einstellung gleichzeitig ändern.',
        'Bei POST-Fehlern Herstellerhandbuch, Diagnose-LEDs, Codeanzeige und Signaltöne auswerten; Codes sind nicht herstellerübergreifend einheitlich.',
        'Nach einem Firmware-Reset Bootmodus, Bootreihenfolge, SATA-/RAID-Modus, Secure Boot, TPM, Lüftersteuerung und Speicherprofil kontrollieren.',
        'Clear CMOS nur nach Handbuch und im spannungsfreien Zustand durchführen. Es löscht Einstellungen, repariert aber keine beschädigte Firmware.',
        'Instabilität nach XMP/EXPO oder manueller Übertaktung zuerst mit Standardwerten gegenprüfen.',
        'Firmwarepasswort dokumentiert verwalten. Ein vergessenes Passwort lässt sich bei Business- und Serversystemen nicht immer durch Entfernen der Batterie löschen.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'UEFI ist heute die übliche Plattformfirmware-Schnittstelle. Sie initialisiert das System, beschreibt Hardware über Tabellen, verwaltet Bootoptionen und kann eine signaturgeprüfte Startkette unterstützen. BIOS, UEFI, Bootloader, Betriebssystem und Gerätefirmware bleiben dabei unterschiedliche Ebenen.',
        'Für die Praxis ist besonders wichtig, unabhängige Einstellungen nicht miteinander zu vermischen: UEFI/Legacy betrifft den Startmodus, GPT/MBR die Partitionstabelle, AHCI/RAID den Storage-Controller und Secure Boot die Vertrauensprüfung. Änderungen an einer dieser Ebenen können ein installiertes System unbootbar machen und müssen vorbereitet, dokumentiert und getestet werden.',
      ] },
    ],
    notes: [
      'Alle Themen des Ausgangsdokuments wurden übernommen: BIOS/UEFI-Grundlagen, POST, Bootmanager, Protected Mode, Secure Boot, Turbo/Boost, Virtualisierung, SMT, SATA-Modi, redundante Firmware, XMP, PXE, MBR/GPT und ACPI.',
      'Die Knopfzelle wurde korrekt von Flash-Speicher und nichtflüchtigen Firmwarevariablen abgegrenzt.',
      'Die unzutreffenden Kopplungen IDE = MBR und AHCI = GPT wurden entfernt; Controller-Modus und Partitionstabelle sind unabhängig.',
      'UEFI wurde nicht mehr pauschal als ausschließlich 64-Bit beschrieben. Firmware- und Bootloaderarchitektur müssen zueinander passen.',
      'Secure Boot wurde als Vertrauensprüfung statt als vollständiger Malware-Ausschluss eingeordnet und um PK, KEK, db und dbx ergänzt.',
      'Protected Mode, Turbo/Boost, Virtualisierung und SMT wurden als Prozessorfunktionen eingeordnet, die lediglich über die Firmware konfigurierbar sein können.',
      'Die veraltete Gleichsetzung von S3 mit allgemeinem Standby wurde um S0 Low Power Idle und die getrennten ACPI-Ebenen ergänzt.',
      'MBR/GPT wird hier für die Firmwareeinordnung zusammengefasst; die ausführliche Behandlung bleibt in Kapitel 7.3.',
    ],
    sources: [
      { label: 'UEFI Forum: UEFI Specification 2.11', url: 'https://uefi.org/specs/UEFI/2.11/' },
      { label: 'UEFI Forum: UEFI Boot Manager und Bootvariablen', url: 'https://uefi.org/specs/UEFI/2.11/03_Boot_Manager.html' },
      { label: 'UEFI Forum: ACPI Specification 6.6', url: 'https://uefi.org/specs/ACPI/6.6/' },
      { label: 'UEFI Forum: ACPI Schlaf- und Aufwachzustände', url: 'https://uefi.org/specs/ACPI/6.6/16_Waking_and_Sleeping.html' },
      { label: 'Microsoft Learn: Secure Boot und Trusted Boot', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/trusted-boot' },
      { label: 'Microsoft Learn: Windows im UEFI- oder Legacy-BIOS-Modus starten', url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode?view=windows-11' },
      { label: 'Intel: Extreme Memory Profile (XMP)', url: 'https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html' },
      { label: 'Intel: Boot Agent und PXE 2.1', url: 'https://edc.intel.com/content/www/us/en/design/products/ethernet/adapters-and-devices-user-guide/30.6/intel-boot-agent/' },
    ],
  },
  '10-backup-systeme-10-1-datensicherungskonzept-neu-pdf': {
    reviewedOn: '27. Juli 2026',
    intro: 'Ein Datensicherungskonzept beschreibt verbindlich, welche Daten und Systeme gesichert werden, wie häufig und wie lange Sicherungen aufbewahrt werden, wer verantwortlich ist und wie eine Wiederherstellung abläuft. Ein technisch erfolgreich gemeldeter Backupjob genügt nicht: Erst ein geprüfter Restore zeigt, ob Daten im geforderten Zeitraum tatsächlich wieder nutzbar sind.',
    sections: [
      { heading: 'Warum ein Sicherungskonzept notwendig ist', paragraphs: [
        'Datenverlust entsteht nicht nur durch defekte Laufwerke. Häufige Ursachen sind Fehlbedienung, fehlerhafte Software, beschädigte Dateisysteme, kompromittierte Zugangsdaten, Schadsoftware, Diebstahl, Brand, Wasser, Ausfall eines Standorts oder eine fehlerhafte Änderung. Ein Konzept betrachtet deshalb Technik, Organisation, Personal, Sicherheit und Notfallabläufe gemeinsam.',
        'Eine Datensicherung erzeugt einen zeitlich getrennten Datenbestand, aus dem sich ein früherer Zustand wiederherstellen lässt. RAID, synchrone Replikation und Hochverfügbarkeit erhöhen die Verfügbarkeit, übernehmen Fehler oder Löschvorgänge aber möglicherweise sofort und sind daher allein kein Backup. Auch ein Snapshot ist nur dann ein belastbarer Sicherungsbaustein, wenn Aufbewahrung, Unabhängigkeit, Schutz und Wiederherstellung passend geplant sind.',
      ], bullets: [
        'Backup: kontrollierte Sicherung von Daten, Konfigurationen und gegebenenfalls vollständigen Systemzuständen.',
        'Restore: Rücksicherung einzelner Objekte, Anwendungen, Systeme oder kompletter Umgebungen.',
        'Disaster Recovery: Wiederanlauf nach einem größeren Ausfall anhand priorisierter Verfahren.',
        'Archivierung: langfristige, regelgebundene Aufbewahrung; verfolgt andere Ziele als ein operatives Backup.',
      ] },
      { heading: 'Die sieben Schritte des Datensicherungskonzepts', image: { src: '/images/hardware/backup/sicherungskonzept-zyklus.svg', alt: 'Vertikale Liste der sieben Schritte eines Datensicherungskonzepts von der Anforderungsanalyse bis zur abschließenden Dokumentation', caption: 'Die sieben Schritte führen von der Anforderungsanalyse bis zum dokumentierten Abschluss des Datensicherungskonzepts. Bei späteren Änderungen kann das bestehende Konzept erneut überprüft werden.' }, timeline: [
        { label: '1. Anforderungen analysieren', text: 'Geschäftsprozesse, Systeme, Daten, Abhängigkeiten, Bedrohungen, rechtliche Vorgaben sowie RPO und RTO ermitteln.' },
        { label: '2. Sicherungsstrategie planen', text: 'Sicherungsintervalle, Aufbewahrung, Versionen, Standorte, Verantwortlichkeiten und Prioritäten festlegen.' },
        { label: '3. Sicherungsmethoden auswählen', text: 'Voll-, inkrementelle, differenzielle, imagebasierte, anwendungskonsistente oder andere geeignete Verfahren kombinieren.' },
        { label: '4. Lösung implementieren', text: 'Software, Speicherziele, Netz, Konten, Verschlüsselung, Automatisierung und Alarmierung sicher einrichten.' },
        { label: '5. Überwachen und validieren', text: 'Jobs, Kapazität, Aufbewahrung, Integrität und Unveränderbarkeit kontrollieren; Fehler verbindlich bearbeiten.' },
        { label: '6. Wiederherstellung planen und testen', text: 'Restore-Reihenfolge, Ersatzsysteme, Schlüssel, Zugangsdaten, Zuständigkeiten und Kommunikationswege praktisch erproben.' },
        { label: '7. Dokumentieren und verbessern', text: 'Konfigurationen, Abläufe und Testergebnisse aktuell halten und nach Änderungen oder Vorfällen anpassen.' },
      ] },
      { heading: 'Anforderungsanalyse mit den W-Fragen', table: {
        headers: ['Frage', 'Zu klärende Punkte', 'Beispiel'],
        rows: [
          ['Was wird gesichert?', 'Dateien, Datenbanken, virtuelle Maschinen, Verzeichnisdienste, Konfigurationen, Zertifikate, Quellcode und Cloud-Daten', 'Neben Nutzdaten auch Wiederaufbauinformationen und Schlüssel berücksichtigen.'],
          ['Warum wird gesichert?', 'Betriebsfortführung, Schutz vor Fehlbedienung oder Angriff, Nachweis- und Aufbewahrungspflichten', 'Ziele bestimmen Aufbewahrung und Schutzbedarf.'],
          ['Wie viel?', 'Aktuelles Datenvolumen, Änderungsrate, Kompression, Deduplizierung und erwartetes Wachstum', 'Kapazitätsreserve und Ablauf alter Sicherungen planen.'],
          ['Wann und wie oft?', 'Geschäftszeiten, Änderungsrate, RPO, Sicherungsfenster und Netzlast', 'Kritische Daten häufiger als selten veränderte Archive sichern.'],
          ['Wohin?', 'Lokales Repository, Band, getrenntes Rechenzentrum, Cloud oder Kombination', 'Mindestens eine unabhängige Fehlerdomäne einplanen.'],
          ['Wie lange?', 'Versionierung, Aufbewahrungsfristen, Löschkonzept und Speicherbedarf', 'Kurzfristige viele Versionen und langfristige ausgewählte Stände kombinieren.'],
          ['Wer?', 'Datenverantwortliche, IT-Betrieb, Informationssicherheit, Datenschutz, Dienstleister und Vertretungen', 'Erstellung, Kontrolle und Restore-Freigabe klar trennen.'],
          ['Wie wird geprüft?', 'Jobstatus, Integritätsprüfung, Stichproben, Teilrestore und vollständiger Wiederanlauftest', 'Ein regelmäßiger Test muss Daten und benötigte Zeit bewerten.'],
        ],
      } },
      { heading: 'RPO, RTO und Aufbewahrung', paragraphs: [
        'Das Recovery Point Objective, RPO, beschreibt den maximal akzeptierten Datenverlust gemessen als Zeitspanne. Bei einem RPO von vier Stunden muss die Sicherungs- oder Replikationsstrategie gewährleisten, dass im vorgesehenen Schadensfall höchstens die Änderungen der letzten vier Stunden fehlen.',
        'Das Recovery Time Objective, RTO, beschreibt die maximal akzeptierte Zeit bis zur Wiederherstellung eines Dienstes. Dazu gehören nicht nur das Kopieren der Daten, sondern auch Bereitstellung von Hardware oder Cloudressourcen, Installation, Schlüsselzugriff, Abhängigkeiten, Validierung und Freigabe. RPO und RTO sind geschäftliche Anforderungen und dürfen nicht allein vom verfügbaren Backupwerkzeug bestimmt werden.',
        'Aufbewahrungsdauer und Anzahl der Wiederherstellungspunkte müssen getrennt betrachtet werden. Viele kurzfristige Versionen helfen bei häufigen Änderungen; monatliche oder jährliche Stände können Nachweis- oder Langzeitbedarf abdecken. Personenbezogene Daten dürfen nicht ohne Zweck und Rechtsgrundlage unbegrenzt in Sicherungen verbleiben. Lösch-, Sperr- und Wiederherstellungsverfahren sind deshalb gemeinsam zu planen.',
      ], table: {
        headers: ['Anforderung', 'Leitfrage', 'Auswirkung auf das Konzept'],
        rows: [
          ['RPO', 'Wie alt darf der jüngste wiederherstellbare Stand höchstens sein?', 'Sicherungs- und gegebenenfalls Replikationsintervall'],
          ['RTO', 'Wie lange darf der Dienst ausfallen?', 'Restore-Technik, Priorität, Personal, Ersatzressourcen und Bandbreite'],
          ['Retention', 'Wie lange werden welche Wiederherstellungspunkte benötigt?', 'Kapazität, Medienrotation, Unveränderbarkeit und Löschregeln'],
          ['Wiederanlaufreihenfolge', 'Welche Abhängigkeiten müssen zuerst verfügbar sein?', 'Runbook für Identität, Netzwerk, Storage, Datenbank und Anwendung'],
        ],
      } },
      { heading: '3-2-1-1-0 als Planungsregel', image: { src: '/images/hardware/backup/32110-regel.svg', alt: 'Darstellung der Backupregel 3-2-1-1-0 mit drei Datenkopien, zwei Speicherarten, einer externen, einer offline oder unveränderbaren Kopie und null ungeprüften Fehlern', caption: '3-2-1-1-0 ist eine nützliche Merkhilfe, ersetzt aber keine Risikoanalyse. Jede Kopie muss zum vorgesehenen Schadensfall unabhängig und wiederherstellbar sein.' }, paragraphs: [
        'Die 3-2-1-Regel empfiehlt drei aktuelle Datenkopien auf zwei geeigneten Speicherarten, davon mindestens eine an einem getrennten Ort. Moderne Erweiterungen ergänzen eine offline, air-gapped oder unveränderbare Kopie und das Ziel null ungeprüfter Fehler nach automatischer Kontrolle und Restore-Test.',
        'Die Zählweise ist eine Planungsregel und kein Produktstandard. Zwei Ordner auf demselben NAS sind keine unabhängigen Kopien. Auch ein Cloudziel ist nicht automatisch getrennt, wenn dieselben kompromittierten Administratorkonten alle Sicherungen löschen können. Unabhängige Identitäten, Mehrpersonenfreigaben, unveränderbare Aufbewahrung und getrennte Fehlerdomänen verbessern den Schutz.',
      ] },
      { heading: 'Daten und Systeme kategorisieren', paragraphs: [
        'Nicht alle Informationen benötigen dieselbe Sicherung. Eine Klassifizierung verhindert sowohl Unterversorgung kritischer Systeme als auch unnötige Kosten für unkritische oder reproduzierbare Daten. Kategorien müssen mit den jeweiligen Daten- und Prozessverantwortlichen abgestimmt werden.',
      ], table: {
        headers: ['Kriterium', 'Mögliche Kategorien', 'Folge für die Sicherung'],
        rows: [
          ['Geschäftlicher Wert', 'geschäftskritisch, wichtig, unterstützend, reproduzierbar', 'Priorität, RPO, RTO und Testtiefe'],
          ['Schutzbedarf', 'normal, hoch, sehr hoch bezüglich Vertraulichkeit, Integrität und Verfügbarkeit', 'Verschlüsselung, Zugriff, Standort und Protokollierung'],
          ['Rechtliche Bindung', 'Aufbewahrungspflicht, Löschpflicht, Nachweisbedarf, Vertragsvorgabe', 'Retention, Unveränderbarkeit und dokumentierte Löschung'],
          ['Datenart', 'Datenbank, Benutzerdatei, Konfiguration, VM, Quellcode, Protokoll, Medienbestand', 'Anwendungskonsistenz und passendes Restore-Verfahren'],
          ['Änderungsrate', 'kontinuierlich, täglich, selten, unverändert', 'Sicherungsintervall und Versionenzahl'],
          ['Datenmenge und Wachstum', 'klein bis sehr groß, stabil bis stark wachsend', 'Kapazität, Bandbreite, Sicherungsfenster und Kosten'],
          ['Reproduzierbarkeit', 'nicht ersetzbar, aus Quelle erneut erzeugbar, Installationsmedium verfügbar', 'Priorität und notwendiger Sicherungsumfang'],
        ],
      } },
      { heading: 'Speicherziele und Medien auswählen', table: {
        headers: ['Ziel oder Medium', 'Stärken', 'Grenzen und Schutzmaßnahmen'],
        rows: [
          ['Externes Laufwerk', 'Einfach, transportabel und für kleine Umgebungen günstig', 'Nach der Sicherung trennen, verschlüsseln, sicher lagern und Medienzustand überwachen.'],
          ['Backup-Repository / Server', 'Automatisierung, zentrale Verwaltung und schnelle Restores', 'Vom Produktivnetz und von Standardadministratoren logisch trennen; RAID allein ist kein Backup.'],
          ['NAS', 'Dateibasierter Zugriff, zentrale Kapazität und einfache Integration', 'Snapshots, getrennte Konten, unveränderbare Bereiche oder replizierte Kopie vorsehen.'],
          ['Band', 'Hohe Kapazität, transportierbar und nach Entnahme physisch offline', 'Laufwerke, Medienrotation, passende Lagerung, Katalog und regelmäßige Lesetests erforderlich.'],
          ['Cloud-Backup', 'Externer Standort, skalierbare Kapazität und verwaltete Funktionen möglich', 'Identitäten, Kosten, Datenstandort, Exit-Strategie, Bandbreite, Verschlüsselung und Anbieterabhängigkeit bewerten.'],
          ['Optische Medien', 'Je nach Medium offline und für ausgewählte kleine Bestände geeignet', 'Begrenzte Kapazität, Alterung, Laufwerksverfügbarkeit und Schreibaufwand; heute eher Spezialfall.'],
          ['USB-Stick', 'Kompakt und unkompliziert', 'Für alleinige regelmäßige Unternehmenssicherung meist ungeeignet: Verlust, Verschleiß und fehlende Zustandskontrolle.'],
        ],
      } },
      { heading: 'DAS, NAS und SAN unterscheiden', image: { src: '/images/hardware/backup/das-nas-san.svg', alt: 'Vergleich der Speicheranbindung bei DAS, NAS und SAN mit Servern, Clients, Datei- und Blockzugriff', caption: 'DAS beschreibt direkt angeschlossenen Speicher, NAS stellt Dateien über ein Netzwerk bereit, SAN stellt Servern Blockgeräte über ein Speichernetz zur Verfügung.' }, table: {
        headers: ['Architektur', 'Bereitstellung', 'Typischer Zugriff', 'Einordnung für Backups'],
        rows: [
          ['DAS - Direct Attached Storage', 'Speicher ist direkt mit einem Host verbunden, intern oder extern.', 'Blockgerät für diesen Host, beispielsweise SATA, SAS, NVMe oder USB', 'Einfaches lokales Ziel; physische und logische Trennung sowie Medienrotation beachten.'],
          ['NAS - Network Attached Storage', 'Ein Speichersystem stellt Dateifreigaben im IP-Netz bereit.', 'Dateiebene, beispielsweise SMB oder NFS', 'Zentrales Repository möglich; nicht automatisch gegen kompromittierte Konten oder Standortausfall geschützt.'],
          ['SAN - Storage Area Network', 'Ein Speichernetz stellt Servern entfernte Blockgeräte beziehungsweise LUNs bereit.', 'Blockebene, häufig Fibre Channel oder iSCSI; weitere Varianten sind möglich', 'Hohe Leistung und zentrale Storagefunktionen; produktives SAN und Backupkopie müssen dennoch getrennte Risiken abdecken.'],
        ],
      }, paragraphs: [
        'DAS ist nicht grundsätzlich „nicht teilbar“: Ein Host kann direkt angeschlossenen Speicher über Dateidienste an andere Systeme freigeben. Die Speicheranbindung selbst bleibt jedoch direkt. NAS und SAN beschreiben ebenfalls keine Sicherungsmethode, sondern die Art der Speicherbereitstellung.',
      ] },
      { heading: 'Sicherungsmethode und Anwendungskonsistenz', paragraphs: [
        'Dateikopie, Imagebackup, Snapshot, Vollsicherung sowie inkrementelle und differenzielle Verfahren haben unterschiedliche Eigenschaften. Kapitel 10.2 behandelt diese Methoden ausführlich. Für das Konzept ist zunächst entscheidend, welches Wiederherstellungsziel jede Methode erfüllt und welche Abhängigkeiten bestehen.',
        'Bei laufenden Datenbanken, Verzeichnisdiensten und virtuellen Maschinen reicht ein beliebiger Kopierzeitpunkt nicht immer aus. Crash-konsistente Sicherungen entsprechen ungefähr einem unerwarteten Stromausfall. Anwendungskonsistente Sicherungen koordinieren Schreibpuffer, Transaktionen und gegebenenfalls Protokolle. Das eingesetzte Verfahren muss von Anwendung und Hersteller unterstützt und im Restore getestet werden.',
      ], bullets: [
        'Metadaten, Berechtigungen, Eigentümer, Zeitstempel, Links und erweiterte Attribute bei Bedarf mit sichern.',
        'Konfigurationsdateien, Lizenzinformationen, Zertifikate und Schlüssel samt sicherem Wiederherstellungsweg berücksichtigen.',
        'Abhängigkeiten wie DNS, Identitätsdienst, Datenbank, Secrets und Netzkonfiguration in die Wiederanlaufplanung aufnehmen.',
        'Deduplizierung und Kompression sparen Speicher, dürfen aber nicht die einzige Integritätskontrolle ersetzen.',
      ] },
      { heading: 'Sicherheit der Sicherungsumgebung', paragraphs: [
        'Backup-Systeme besitzen weitreichende Zugriffe und enthalten häufig den vollständigen Datenbestand eines Unternehmens. Sie sind daher ein besonders wertvolles Angriffsziel. Verwaltung, Datenübertragung, gespeicherte Sicherungen und Schlüsselverwaltung müssen als eigene Sicherheitszone geplant werden.',
      ], bullets: [
        'Separate Administrationskonten und Mehrfaktor-Authentisierung verwenden; tägliche Benutzerkonten nicht für Backupadministration einsetzen.',
        'Minimal notwendige Rechte vergeben und Löschung oder Verkürzung der Aufbewahrung besonders schützen.',
        'Sicherungen bei Übertragung und Speicherung angemessen verschlüsseln; Schlüssel getrennt sichern und Wiederherstellung testen.',
        'Offline- oder unveränderbare Kopie vorsehen, die kompromittierte Produktiv- oder Backupkonten nicht sofort verändern können.',
        'Backupverkehr, Verwaltungszugriff und Repository nach Möglichkeit segmentieren und überwachen.',
        'Manipulationen, fehlgeschlagene Jobs, Kapazitätsengpässe und Änderungen an Richtlinien alarmieren.',
      ] },
      { heading: 'Überwachung, Validierung und Restore-Tests', table: {
        headers: ['Prüfebene', 'Was wird geprüft?', 'Warum reicht die vorherige Ebene nicht?'],
        rows: [
          ['Jobstatus', 'Start, Ende, Laufzeit, Datenmenge und gemeldete Fehler', 'Ein grüner Job kann unvollständige Auswahl oder fachlich falsche Daten enthalten.'],
          ['Integrität', 'Prüfsummen, Katalog, Lesbarkeit und Konsistenz des Sicherungssatzes', 'Lesbare Blöcke garantieren noch keine startfähige Anwendung.'],
          ['Objekt-Restore', 'Einzelne Datei, Nachricht, Tabelle oder Konfiguration zurückholen', 'Beweist nicht den vollständigen Wiederanlauf aller Abhängigkeiten.'],
          ['System-Restore', 'System oder VM in isolierter Umgebung wiederherstellen und starten', 'Startfähigkeit allein belegt noch keine fachlich korrekte Anwendung.'],
          ['Notfallübung', 'Priorisierte Dienste, Personal, Kommunikation, RPO und RTO unter realistischen Bedingungen prüfen', 'Erst die Übung bewertet Technik, Ablauf und Verantwortung gemeinsam.'],
        ],
      }, bullets: [
        'Testergebnis, Dauer, verwendeten Wiederherstellungspunkt, Abweichungen und Folgemaßnahmen dokumentieren.',
        'Tests isoliert durchführen, damit alte Systeme oder Daten keine Produktion, Identitäten oder Netzwerke beeinflussen.',
        'Nach Änderungen an Anwendung, Infrastruktur, Backupsoftware oder Schlüsseln erneut testen.',
      ] },
      { heading: 'Notfallwiederherstellung als Schritt-für-Schritt-Plan', timeline: [
        { label: '1. Ereignis bewerten und eindämmen', text: 'Ursache, betroffene Systeme und möglichen Angriff klären; Wiederherstellung nicht in eine weiterhin kompromittierte Umgebung starten.' },
        { label: '2. Entscheidung und Rollen aktivieren', text: 'Notfallleitung, Technik, Fachverantwortliche, Informationssicherheit, Datenschutz und Dienstleister nach Plan einbinden.' },
        { label: '3. Saubere Zielumgebung bereitstellen', text: 'Vertrauenswürdige Identitäten, Netz, Hardware oder Cloudressourcen sowie notwendige Schlüssel vorbereiten.' },
        { label: '4. Wiederherstellungspunkt auswählen', text: 'Zeitpunkt anhand des Schadensverlaufs wählen und Sicherung auf Integrität sowie Schadsoftware prüfen.' },
        { label: '5. Abhängigkeiten in Reihenfolge herstellen', text: 'Beispielsweise Netzwerk, DNS, Identität, Storage, Datenbank und danach Anwendungen wiederherstellen.' },
        { label: '6. Technisch und fachlich validieren', text: 'Start, Datenkonsistenz, Berechtigungen, Schnittstellen und Geschäftsprozesse durch zuständige Personen prüfen.' },
        { label: '7. Freigeben, beobachten und nachbereiten', text: 'Produktionsfreigabe dokumentieren, verstärkt überwachen und Erkenntnisse in Konzept und Schutzmaßnahmen übernehmen.' },
      ] },
      { heading: 'Was in der Dokumentation stehen muss', bullets: [
        'Geltungsbereich, Daten- und Systeminventar einschließlich Verantwortlicher und Abhängigkeiten',
        'Schutzbedarf, Bedrohungen, RPO, RTO, Aufbewahrung und Wiederanlaufreihenfolge',
        'Sicherungsplan mit Verfahren, Zeitplan, Speicherzielen, Versionen und Kapazitätsplanung',
        'Architektur, Konten, Rollen, Schlüsselverwaltung, Verschlüsselung und Netzwerkpfade',
        'Überwachung, Alarmwege, Vertretung, Eskalation und regelmäßige Kontrollaufgaben',
        'Restore-Anleitungen für Einzelobjekte, Systeme und den vollständigen Notfall',
        'Testkalender, Protokolle, Ergebnisse, Abweichungen und verantwortliche Folgemaßnahmen',
        'Änderungshistorie sowie regelmäßiger und anlassbezogener Überprüfungstermin',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Ein belastbares Datensicherungskonzept beginnt bei Geschäftsanforderungen und endet nicht beim erfolgreichen Backupjob. Es verbindet Datenklassifizierung, RPO, RTO, Sicherungsmethoden, Speicherziele, Schutzmaßnahmen, Verantwortlichkeiten, Dokumentation und getestete Wiederherstellung.',
        'Die zentrale Kontrollfrage lautet: Können die benötigten Daten und Dienste nach dem vorgesehenen Schadensfall vollständig, vertrauenswürdig und innerhalb der vereinbarten Zeit wiederhergestellt werden? Wenn dies nicht praktisch nachgewiesen wurde, ist die Sicherung noch nicht ausreichend validiert.',
      ] },
    ],
    notes: [
      'Alle Inhalte des Ausgangsdokuments wurden übernommen: sieben Konzeptschritte, W-Fragen, Sicherungsmedien, DAS/NAS/SAN und Datenkategorien.',
      'RPO, RTO, Aufbewahrung, Wiederanlaufreihenfolge und Anwendungskonsistenz wurden als aktuelle Planungsgrundlagen ergänzt.',
      'RAID, Replikation, Snapshot, Backup und Archivierung werden fachlich getrennt.',
      'Die Speicherziele wurden um heutige Sicherheitsanforderungen wie getrennte Identitäten, Verschlüsselung, Offline- beziehungsweise unveränderbare Kopien und Ransomware-Schutz erweitert.',
      'Die alte DAS/NAS/SAN-Darstellung wurde inhaltlich korrigiert: DAS kann über den Host freigegeben werden; SAN stellt Blockspeicher und NAS Dateidienste bereit.',
      'Erfolgsmeldung, Integritätsprüfung, Objekt-Restore, System-Restore und Notfallübung werden als unterschiedliche Prüfebenen dargestellt.',
      'Datenschutz, Löschkonzept, Schlüsselwiederherstellung und Dokumentationspflichten wurden in das Gesamtkonzept integriert.',
    ],
    sources: [
      { label: 'BSI IT-Grundschutz: CON.3 Datensicherungskonzept', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2023/03_CON_Konzepte_und_Vorgehensweisen/CON_3_Datensicherungskonzept_Edition_2023.pdf?__blob=publicationFile&v=3' },
      { label: 'BSI Standard 200-4: Vorschläge zu Business-Continuity-Strategien', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Hilfsmittel/Standard200_4_BCM/Standard_200-4_Vorschlaege_zu_BC_Strategien.pdf?__blob=publicationFile&v=5' },
      { label: 'CISA: StopRansomware Guide - offline, verschlüsselte und getestete Backups', url: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
      { label: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final' },
      { label: 'Microsoft Learn: Schutz und Wiederherstellbarkeit unveränderbarer Backup-Vaults', url: 'https://learn.microsoft.com/en-us/azure/backup/azure-backup-data-protection-best-practices' },
    ],
  },
  '10-backup-systeme-10-2-schulung-datensicherung-pdf': {
    reviewedOn: '27. Juli 2026',
    intro: 'Datensicherung überführt ausgewählte Daten und Systemzustände in getrennte Wiederherstellungspunkte. Vollständige, inkrementelle und differenzielle Sicherungen unterscheiden sich darin, welche Änderungen sie aufnehmen und welche Sicherungssätze für einen Restore benötigt werden. Entscheidend ist nicht nur eine kurze Sicherungszeit, sondern eine zuverlässig beherrschte Wiederherstellungskette.',
    sections: [
      { heading: 'Ursachen für Datenverlust', paragraphs: [
        'Die prozentuale Verteilung von Datenverlustursachen aus alten Schulungsunterlagen ist heute nicht mehr belastbar. Geräte, Cloudnutzung, Bedrohungen und Erhebungsmethoden haben sich grundlegend verändert. Für ein Sicherungskonzept ist ohnehin wichtiger, alle relevanten Schadensklassen zu berücksichtigen, statt eine einzelne historische Statistik zu übernehmen.',
      ], table: {
        headers: ['Ursache', 'Beispiele', 'Was ein Backup leisten kann'],
        rows: [
          ['Bedienungs- und Administrationsfehler', 'versehentliches Löschen, Überschreiben, falsches Skript oder fehlerhafte Berechtigung', 'Früheren Datenstand bereitstellen, wenn ausreichend Versionen vorhanden sind.'],
          ['Hardware- und Medienfehler', 'defektes Laufwerk, Controllerfehler, beschädigtes Dateisystem oder Head-Crash', 'Daten auf unabhängiger Hardware wiederherstellen.'],
          ['Software- und Anwendungsfehler', 'fehlerhaftes Update, beschädigte Datenbank oder Synchronisationsfehler', 'Konsistenten Zustand vor der fehlerhaften Änderung zurückholen.'],
          ['Schadsoftware und Sabotage', 'Ransomware, kompromittierte Konten, absichtliche Löschung', 'Nur ausreichend getrennte, geschützte und saubere Sicherungen helfen.'],
          ['Physische Ereignisse', 'Brand, Wasser, Diebstahl, Überspannung oder Standortausfall', 'Kopie in einer anderen Fehlerdomäne beziehungsweise an einem anderen Ort nutzen.'],
          ['Verlust von Cloud- oder SaaS-Daten', 'Fehlkonfiguration, Benutzerlöschung, Kontoübernahme oder abgelaufene Aufbewahrung', 'Export oder unabhängige Sicherung nach Verantwortungsmodell wiederherstellen.'],
        ],
      } },
      { heading: 'Backup, Archiv, Image, Snapshot und Replikation', table: {
        headers: ['Begriff', 'Zweck', 'Wichtige Abgrenzung'],
        rows: [
          ['Backup', 'Zeitlich getrennte Sicherung für eine spätere Wiederherstellung', 'Benötigt Aufbewahrung, Schutz, Kontrolle und getesteten Restore.'],
          ['Archivierung', 'Langfristige, regelgebundene Aufbewahrung von Informationen', 'Dient Nachweis und Wiederauffindbarkeit; ist nicht automatisch ein kurzfristiges Betriebsbackup.'],
          ['Image-Sicherung', 'Sichert ein vollständiges System, Volume oder virtuelle Maschine einschließlich Struktur und Startinformationen.', 'Moderne Images sind nicht zwingend sektorweise 1:1-Klone und können leere Blöcke auslassen.'],
          ['Snapshot', 'Hält einen Datenstand innerhalb eines Storage-, Dateisystem- oder Virtualisierungssystems fest.', 'Kann von derselben Plattform und demselben Administratorzugang abhängen; nicht automatisch eine unabhängige Kopie.'],
          ['Replikation', 'Überträgt Daten laufend oder zeitversetzt auf ein anderes System.', 'Kann Löschung, Verschlüsselung und logische Fehler ebenfalls replizieren.'],
          ['Synchronisation', 'Gleicht aktuelle Dateien oder Datenstände zwischen Zielen ab.', 'Ohne Versionierung entsteht häufig kein älterer Wiederherstellungspunkt.'],
        ],
      } },
      { heading: 'Was heute gesichert werden muss', paragraphs: [
        'Eigene Dokumente, Bilder und Datenbanken bleiben wichtig. Für eine zuverlässige Wiederherstellung reichen Nutzdateien allein jedoch häufig nicht aus. Moderne Systeme bestehen aus Konfigurationen, Identitäten, Secrets, Zertifikaten, Anwendungen, Abhängigkeiten und externen Diensten.',
        'Installationspakete lassen sich nicht immer erneut aus dem Internet beziehen. Versionen können verschwinden, Repositories ändern sich und Lizenzen oder Herstellerportale sind im Notfall möglicherweise nicht erreichbar. Deshalb muss bewusst entschieden werden, welche Installationsmedien, Pakete, Container-Images, Quelltexte und Lizenzinformationen für den Wiederaufbau benötigt werden.',
      ], bullets: [
        'Benutzer- und Unternehmensdaten einschließlich Datenbanken und Dateifreigaben',
        'Betriebssystem- und Anwendungskonfiguration, Gruppenrichtlinien und Verzeichnisdienste',
        'Virtuelle Maschinen, Containerdefinitionen und Infrastructure-as-Code-Dateien',
        'Zertifikate, Schlüssel und Secrets mit getrenntem, geschütztem Wiederherstellungsweg',
        'Netzwerk-, Firewall-, Switch-, Router- und Storage-Konfigurationen',
        'Quellcode, Builddefinitionen, Abhängigkeiten und benötigte Installationspakete',
        'Dokumentation, Notfallpläne, Kontakt- und Lizenzinformationen',
      ] },
      { heading: 'Vollsicherung', paragraphs: [
        'Eine Vollsicherung übernimmt bei jedem Lauf alle für den Sicherungssatz ausgewählten Daten. Sie bildet einen eigenständigen Ausgangspunkt für die Wiederherstellung. Das bedeutet nicht zwingend, dass das Ziel jedes Mal alle Blöcke erneut physisch speichert: Deduplizierung und andere Repositoryfunktionen können identische Daten intern gemeinsam ablegen.',
      ], table: {
        headers: ['Vorteile', 'Nachteile und Grenzen'],
        rows: [
          ['Einfache Wiederherstellung aus einem Sicherungssatz', 'Hohe zu übertragende Datenmenge und längeres Sicherungsfenster'],
          ['Kurze und übersichtliche Restore-Kette', 'Mehr Speicherbedarf ohne Deduplizierung oder Kompression'],
          ['Guter neuer Ausgangspunkt nach langer Änderungskette', 'Belastet Quelle, Netzwerk und Repository stärker'],
        ],
      } },
      { heading: 'Inkrementelle Sicherung', paragraphs: [
        'Eine inkrementelle Sicherung übernimmt Änderungen seit der jeweils letzten erfolgreichen Sicherung - unabhängig davon, ob diese vollständig oder inkrementell war. Klassisch benötigt ein Restore die letzte Vollsicherung und alle danach erforderlichen Inkremente in der richtigen Reihenfolge.',
        'Moderne Backupprodukte können eine synthetische Vollsicherung im Repository erzeugen oder einen gewünschten Stand direkt präsentieren. Intern bleiben trotzdem Abhängigkeiten zwischen Datenblöcken, Metadaten und Wiederherstellungspunkten bestehen. Ein beschädigtes Glied kann mehrere spätere Punkte betreffen.',
      ], table: {
        headers: ['Vorteile', 'Nachteile und Grenzen'],
        rows: [
          ['Kleine tägliche Datenmenge und meist kurzes Sicherungsfenster', 'Klassisch längere und komplexere Restore-Kette'],
          ['Geringerer Speicherbedarf für Änderungen', 'Abhängigkeit von Vollsicherung und benötigten Inkrementen'],
          ['Häufige Wiederherstellungspunkte wirtschaftlich möglich', 'Kette, Katalog und Repository müssen regelmäßig geprüft werden'],
        ],
      } },
      { heading: 'Differenzielle Sicherung', paragraphs: [
        'Eine differenzielle Sicherung übernimmt bei jedem Lauf alle Änderungen seit der letzten Vollsicherung. Der erste Lauf ist meist klein; danach wächst die Datenmenge bis zur nächsten Vollsicherung. Für den klassischen Restore werden die letzte Vollsicherung und nur die gewünschte beziehungsweise jüngste passende differenzielle Sicherung benötigt.',
      ], table: {
        headers: ['Vorteile', 'Nachteile und Grenzen'],
        rows: [
          ['Kürzere Restore-Kette als bei klassischer inkrementeller Sicherung', 'Differenzsicherung wächst bis zur nächsten Vollsicherung'],
          ['Nur Vollsicherung und eine Differenzsicherung erforderlich', 'Wiederholt bereits seit der Vollsicherung erfasste Änderungen'],
          ['Einfacher Kompromiss zwischen Voll- und Inkrementalsicherung', 'Täglicher Transfer und Speicherbedarf steigen im Sicherungszyklus'],
        ],
      } },
      { heading: 'Sicherungsverfahren und Restore-Ketten', image: { src: '/images/hardware/backup/backup-verfahren.svg', alt: 'Vergleich der Restore-Ketten von Vollsicherung, inkrementeller und differenzieller Sicherung', caption: 'Klassische Restore-Ketten: Vollsicherung allein, Vollsicherung plus alle benötigten Inkremente oder Vollsicherung plus eine passende Differenzsicherung.' }, table: {
        headers: ['Verfahren', 'Gesichert wird', 'Klassisch für den Restore benötigt'],
        rows: [
          ['Voll', 'Alle ausgewählten Daten', 'Gewünschte Vollsicherung'],
          ['Inkrementell', 'Änderungen seit der letzten Sicherung', 'Letzte Vollsicherung plus alle erforderlichen Inkremente bis zum Zielzeitpunkt'],
          ['Differenziell', 'Änderungen seit der letzten Vollsicherung', 'Letzte Vollsicherung plus die gewünschte beziehungsweise jüngste Differenzsicherung'],
        ],
      } },
      { heading: 'Beispielhafter Sicherungsplan', paragraphs: [
        'Ein Zeitplan muss aus RPO, Datenmenge, Änderungsrate, Sicherungsfenster und gewünschter Restore-Zeit entstehen. Die folgende Woche ist daher ein Beispiel und keine allgemeine Vorgabe.',
      ], table: {
        headers: ['Zeitpunkt', 'Beispielaktion', 'Zweck'],
        rows: [
          ['Sonntag', 'Vollsicherung', 'Neuer eigenständiger Ausgangspunkt'],
          ['Montag bis Samstag', 'Tägliche inkrementelle Sicherung', 'Änderungen mit geringerer täglicher Datenmenge sichern'],
          ['Monatsende', 'Zusätzlicher länger aufbewahrter Stand', 'Monatlichen Wiederherstellungspunkt nach Aufbewahrungsplan bilden'],
          ['Regelmäßig', 'Synthetische Vollsicherung oder neuer aktiver Vollsatz je nach Produkt', 'Kettenlänge begrenzen und Repository pflegen'],
          ['Nach Plan', 'Objekt-, System- und Notfall-Restore testen', 'Wiederherstellbarkeit und benötigte Zeit nachweisen'],
        ],
      }, bullets: [
        'Sohn: häufige kurzfristige Sicherungen, beispielsweise täglich.',
        'Vater: länger aufbewahrte Wochensicherungen.',
        'Großvater: ausgewählte Monats- oder Jahressicherungen.',
        'Das Generationenprinzip beschreibt Aufbewahrungsstufen. Mediennamen, Zeitpunkte und Anzahl müssen zum Unternehmen passen.',
      ] },
      { heading: 'Wie Backupsoftware Änderungen erkennt', paragraphs: [
        'Das Windows-Archivattribut existiert weiterhin. Eine Anwendung kann FILE_ATTRIBUTE_ARCHIVE verwenden, um Dateien für Sicherung oder andere Verarbeitung zu markieren. Es ist jedoch kein verlässliches allgemeines Modell für moderne plattformübergreifende Backups.',
        'Aktuelle Produkte verwenden je nach Quelle unter anderem Zeitstempel, Dateigröße, Dateisystemjournale, Änderungsblockverfolgung, Snapshots, Datenbankprotokolle, Objektversionen, APIs, Hashwerte oder eigene Kataloge. Nur das Änderungsdatum kann problematisch sein, etwa bei zurückgesetzter Uhrzeit, kopierten Metadaten oder nicht erkannten Anwendungsabhängigkeiten.',
      ], table: {
        headers: ['Mechanismus', 'Geeignet für', 'Zu beachten'],
        rows: [
          ['Archivbit', 'Bestimmte Windows-Dateisicherungen und ältere Verfahren', 'Andere Programme können es verändern; nicht plattformübergreifend.'],
          ['Zeitstempel und Größe', 'Einfache Dateivergleiche', 'Erkennt nicht jede inhaltliche Änderung zuverlässig.'],
          ['Dateisystemjournal', 'Effiziente Ermittlung geänderter Dateien', 'Journalverlust, Überlauf und unterstützte Dateisysteme berücksichtigen.'],
          ['Changed Block Tracking', 'VM- und Block-Backups', 'Metadatenkonsistenz und produktspezifische Resetverfahren beachten.'],
          ['Hash / Prüfsumme', 'Inhaltliche Identifikation und Integritätskontrolle', 'Benötigt Rechenleistung und beweist allein keine Anwendungskonsistenz.'],
          ['Anwendungs-API / Transaktionslog', 'Datenbanken und SaaS-Dienste', 'Restore-Reihenfolge und unterstützte Konsistenzverfahren einhalten.'],
        ],
      } },
      { heading: 'Konsistenz laufender Systeme', paragraphs: [
        'Eine gewöhnliche Dateikopie kann geöffnete oder sich gleichzeitig ändernde Daten in einem uneinheitlichen Zustand erfassen. Crash-konsistent bedeutet, dass der Datenstand ungefähr einem unerwarteten Systemausfall entspricht. Anwendungskonsistent bedeutet, dass die Anwendung Schreibpuffer und Transaktionen für den Sicherungszeitpunkt koordiniert.',
        'Unter Windows koordiniert der Volume Shadow Copy Service, VSS, Backupanwendung, Writer und Snapshot-Provider. Unterstützte Anwendungen können Transaktionen abschließen, Protokolle wechseln und Schreibvorgänge kurz einfrieren. Andere Plattformen und Anwendungen besitzen eigene Snapshot-, Dump- oder Log-Backup-Verfahren. Ein Snapshot liefert dabei den konsistenten Zeitpunkt; die dauerhafte Kopie auf ein geschütztes Ziel bleibt eine getrennte Aufgabe.',
      ], bullets: [
        'Dateiserver: geöffnete Dateien, Berechtigungen und Dateisystemmetadaten berücksichtigen.',
        'Datenbank: herstellerunterstütztes Backup, Transaktionslogs und Restore-Reihenfolge verwenden.',
        'Virtuelle Maschine: Hypervisor- und Gastintegration prüfen; ein VM-Snapshot allein ist kein Langzeitbackup.',
        'Verzeichnisdienst: Systemzustand, Replikation und autoritative beziehungsweise nicht autoritative Wiederherstellung beachten.',
      ] },
      { heading: 'Validierung ist mehr als „Bit für Bit“', paragraphs: [
        'Nicht jedes Backupprogramm vergleicht nach der Sicherung automatisch jedes Bit mit der Quelle. Je nach Produkt werden Prüfsummen beim Lesen, Übertragen oder Speichern erzeugt, Datenblöcke stichprobenartig oder vollständig gelesen, Kataloge geprüft oder Hintergrund-Scrubs ausgeführt. Diese Funktionen müssen konfiguriert und überwacht werden.',
        'Ein identischer Datenblock kann dennoch fachlich unbrauchbar sein, wenn bereits die Quelle inkonsistent war, Daten fehlten, der falsche Umfang gewählt wurde oder Schlüssel und Abhängigkeiten nicht verfügbar sind. Deshalb ergänzen sich technische Integritätsprüfung und praktischer Restore-Test.',
      ], table: {
        headers: ['Prüfung', 'Aussage'],
        rows: [
          ['Job erfolgreich', 'Der geplante Ablauf endete ohne gemeldeten Fehler.'],
          ['Prüfsumme / Lesetest', 'Gespeicherte Daten sind technisch lesbar und seit der Erfassung nicht unbemerkt verändert.'],
          ['Katalogprüfung', 'Wiederherstellungspunkte und zugehörige Objekte sind auffindbar.'],
          ['Objekt-Restore', 'Eine Datei, Nachricht oder ein Anwendungsobjekt kann zurückgeholt werden.'],
          ['System- oder Anwendungs-Restore', 'Abhängigkeiten, Startfähigkeit und fachliche Konsistenz funktionieren gemeinsam.'],
        ],
      } },
      { heading: 'Wiederherstellung vorbereiten und durchführen', timeline: [
        { label: '1. Schaden und Ziel bestimmen', text: 'Benötigte Daten, Zielzeitpunkt, Ursache und weiterhin bestehende Gefährdung klären.' },
        { label: '2. Passenden Wiederherstellungspunkt wählen', text: 'RPO, Datenintegrität, Malwareverdacht und Abhängigkeiten berücksichtigen.' },
        { label: '3. Zielumgebung vorbereiten', text: 'Ausreichend Kapazität, passende Softwareversionen, Konten, Schlüssel und isoliertes Netz bereitstellen.' },
        { label: '4. Restore-Kette verarbeiten', text: 'Voll-, inkrementelle beziehungsweise differenzielle Sätze in der vom Produkt vorgesehenen Form einlesen.' },
        { label: '5. Technisch und fachlich prüfen', text: 'Dateien, Berechtigungen, Datenbanken, Anwendungen und Schnittstellen kontrollieren.' },
        { label: '6. Freigeben und dokumentieren', text: 'Produktionsübergabe, Datenstand, Abweichungen, Dauer und Folgemaßnahmen festhalten.' },
      ], paragraphs: [
        'Das Ablageformat beeinflusst die Wiederherstellung. Lose Dateien lassen sich einfach prüfen, proprietäre Container ermöglichen oft Deduplizierung, Verschlüsselung und Katalogfunktionen, benötigen aber kompatible Software. Offene Archivformate wie ZIP sind verbreitet, bilden jedoch nicht automatisch alle Dateisystemmetadaten oder anwendungskonsistenten Zustände ab.',
      ] },
      { heading: 'Aktuelle Sicherungsmedien', table: {
        headers: ['Medium oder Ziel', 'Heutige Rolle', 'Wichtige Punkte'],
        rows: [
          ['Backup-Repository auf HDD/SSD', 'Schnelle zentrale Sicherung und Wiederherstellung', 'RAID, Kapazität, Segmentierung, unveränderbare Bereiche und getrennte Konten einplanen.'],
          ['Bandbibliothek / LTO', 'Hohe Kapazität, Medienrotation und physisch offline lagerbare Kopien', 'Kompatible Laufwerke, Katalog, Lagerung, Transport und regelmäßige Lesetests sichern.'],
          ['Cloud-Objektspeicher / Backupdienst', 'Externer Standort, Skalierung und mögliche Immutability-Funktionen', 'Identitäten, Datenstandort, Egresskosten, Verschlüsselung, Bandbreite und Exit-Strategie prüfen.'],
          ['Externe HDD/SSD', 'Kleine Umgebungen, Transport und Offlinekopie', 'Nur während der Sicherung verbinden, verschlüsseln, rotieren und sicher lagern.'],
          ['NAS', 'Dateibasiertes lokales oder zweites Sicherungsziel', 'Snapshots und Replikation allein reichen nicht; Zugriff und Löschung gesondert schützen.'],
          ['Optische Medien', 'Kleine unveränderliche Datensätze und Spezialfälle', 'Kapazität, Alterung, Laufwerksverfügbarkeit und tatsächliche Medienqualität beachten.'],
          ['USB-Stick', 'Transport kleiner Datenmengen oder Notfallunterlagen', 'Nicht als alleinige Unternehmenssicherung: Verlust, Verschleiß und geringe Zustandskontrolle.'],
          ['Diskette, ZIP, JAZ, MOD', 'Historische Wechselmedien', 'Für neue Konzepte ungeeignet; bei Altdaten rechtzeitig migrieren und Lesegeräte vorhalten.'],
        ],
      } },
      { heading: 'Medienbetrieb und Aufbewahrung', bullets: [
        'Sicherungen nicht dauerhaft mit denselben beschreibbaren Rechten wie das Produktivsystem erreichbar lassen.',
        'Transport und Lagerung gegen Verlust, Diebstahl, Feuchtigkeit, Temperatur, Magnetfelder und mechanische Schäden absichern.',
        'Medien beschriften oder inventarisieren, aber keine vertraulichen Inhalte offen auf dem Etikett nennen.',
        'Lebensdauer nicht nur nach Herstellerwert annehmen: Zustandskontrolle, Migration und rechtzeitigen Austausch planen.',
        'Verschlüsselungsschlüssel und Zugangsdaten getrennt, redundant und getestet wiederherstellbar halten.',
        'Aufbewahrungsfristen technisch erzwingen und nach Ablauf kontrolliert löschen beziehungsweise Medien sicher ausmustern.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Vollsicherungen vereinfachen die Restore-Kette, inkrementelle Sicherungen reduzieren die tägliche Datenmenge und differenzielle Sicherungen bilden einen Mittelweg. Moderne Produkte können intern synthetische Vollsicherungen, Deduplizierung und Blocktracking verwenden; die logischen Abhängigkeiten der Wiederherstellung müssen trotzdem verstanden und getestet werden.',
        'Ein Backup ist erst belastbar, wenn Umfang, Konsistenz, Integrität, Schutz und Wiederherstellung zusammen funktionieren. Historische Medien und das Archivbit bleiben für die Einordnung relevant, bestimmen aber kein modernes plattformübergreifendes Sicherungskonzept mehr.',
      ] },
    ],
    notes: [
      'Alle Themen des Ausgangsdokuments wurden übernommen: Datenverlustursachen, Backup/Archiv/Image, Sicherungsumfang, Voll-, inkrementelle und differenzielle Sicherung, Zeitplanung, Archivbit, Validierung, Restore und Medienauswahl.',
      'Die Datenverlust- und Medienstatistiken von 2005 wurden nicht als heutige Zahlen übernommen, sondern als nicht mehr belastbar eingeordnet.',
      'Programme und Installationsquellen werden nicht mehr pauschal als jederzeit verfügbare CD-ROM im Safe behandelt; Pakete, Images, Lizenzen und Buildabhängigkeiten wurden ergänzt.',
      'Image, Snapshot, Replikation, Synchronisation, Archivierung und Backup werden fachlich getrennt.',
      'Das Archivbit wird als weiterhin vorhandenes Windows-Dateiattribut erklärt, aber nicht als allgemeiner Mechanismus moderner Backupsoftware dargestellt.',
      'Die pauschale Bit-für-Bit-Prüfung wurde durch konkrete Ebenen aus Jobstatus, Prüfsummen, Lesetest, Katalog und praktischem Restore ersetzt.',
      'Die Medienliste wurde um Repository, LTO, Cloud-Objektspeicher, Immutability und heutige Sicherheitsanforderungen erweitert; Diskette, ZIP, JAZ und MOD sind historisch eingeordnet.',
      'Anwendungskonsistente Sicherungen und Windows VSS wurden ergänzt.',
    ],
    sources: [
      { label: 'BSI: Umsetzungshinweise zum Baustein CON.3 Datensicherungskonzept', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Umsetzungshinweise/Umsetzungshinweise_2022/Umsetzungshinweis_zum_Baustein_CON_3_Datensicherungskonzept.pdf?__blob=publicationFile&v=2' },
      { label: 'Microsoft Learn: Volume Shadow Copy Service', url: 'https://learn.microsoft.com/en-us/windows-server/storage/file-server/volume-shadow-copy-service' },
      { label: 'Microsoft Learn: Windows-Dateiattribut FILE_ATTRIBUTE_ARCHIVE', url: 'https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setfileattributesa' },
      { label: 'CISA: StopRansomware Guide - offline, verschlüsselte und getestete Backups', url: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
    ],
  },
  '11-stromversorgung-11-1-schulung-netzteil-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Ein PC-Netzteil wandelt die Netzwechselspannung in geregelte Gleichspannungen für Mainboard, Prozessor, Grafikkarte, Laufwerke und weitere Komponenten. Für die Auswahl zählen nicht nur die aufgedruckte Gesamtleistung, sondern auch Anschlussausstattung, Belastbarkeit der 12-Volt-Ausgänge, Wirkungsgrad, Schutzschaltungen, Bauform, Geräuschentwicklung und die Fähigkeit, kurze Lastspitzen stabil zu versorgen.',
    sections: [
      { heading: 'Aufgabe und Sicherheitsgrenze', paragraphs: [
        'Am Eingang liegen in Deutschland üblicherweise 230 Volt Wechselspannung mit 50 Hertz an. Im Netzteil werden daraus die vom Computer benötigten Gleichspannungen. Die Primärseite führt auch nach dem Trennen vom Stromnetz potenziell gefährliche Spannungen, weil Kondensatoren Energie speichern können. Ein PC-Netzteil wird deshalb nicht geöffnet. Fehlersuche im Unterricht und im Betrieb beschränkt sich auf Sichtprüfung von außen, Anschlüsse, Messwerte mit geeigneten Prüfmitteln und den Tausch des vollständigen Geräts.',
        'Das Netzteil stabilisiert seine Ausgänge trotz wechselnder Last. Gleichzeitig überwacht es unter anderem Spannung, Strom und Temperatur. Bei kritischen Fehlern muss eine Schutzschaltung abschalten, statt Komponenten oder Leitungen weiter zu belasten.',
      ] },
      { heading: 'Von 230 Volt zu den Ausgangsspannungen', image: { src: '/images/hardware/stromversorgung/netzteil-signalfluss.svg', alt: 'Funktionsblöcke eines PC-Schaltnetzteils vom 230-Volt-Eingang bis zu den Gleichspannungsausgängen', caption: 'Vereinfachter Signalweg: Netzfilter, Gleichrichtung, Leistungsfaktorkorrektur, getaktete Wandlung und geregelte Ausgangsstufen arbeiten zusammen. Die genaue Schaltung unterscheidet sich je nach Netzteil.' }, paragraphs: [
        'Nach Sicherung, Einschaltstrombegrenzung und EMV-Filter wird die Netzspannung gleichgerichtet. Eine aktive Leistungsfaktorkorrektur, kurz PFC, formt die Stromaufnahme günstiger. Leistungshalbleiter schalten anschließend mit hoher Frequenz. Dadurch kann ein vergleichsweise kleiner Transformator die galvanische Trennung und Spannungswandlung übernehmen. Auf der Sekundärseite entstehen geglättete und geregelte Gleichspannungen.',
        'Die Rückkopplung misst die Ausgangsgrößen und regelt die Schaltstufe nach. Der Wirkungsgrad ist kleiner als 100 Prozent; die Differenz zwischen aufgenommener und abgegebener Leistung wird überwiegend zu Wärme und muss abgeführt werden.',
      ] },
      { heading: 'Spannungsschienen im heutigen ATX-PC', table: {
        headers: ['Spannung', 'Heutige Aufgabe', 'Einordnung'],
        rows: [
          ['+12 V', 'CPU-Spannungswandler, Grafikkarte, Motoren und Lüfter; häufig Ausgangspunkt weiterer DC/DC-Wandlung', 'Bei modernen leistungsstarken PCs die wichtigste Leistungsschiene.'],
          ['+5 V', 'USB-Versorgung, Laufwerke, Mainboardlogik und ältere Peripherie', 'Über den Hauptstecker sowie SATA- und Peripheral-Anschlüsse verfügbar.'],
          ['+3,3 V', 'Mainboardlogik und bestimmte Geräteanschlüsse', 'Arbeitsspeicher wird nicht einfach direkt mit 3,3 V betrieben; benötigte niedrigere Spannungen erzeugt die Plattform.'],
          ['+5 VSB', 'Standby-Versorgung bei angeschlossenem und eingeschaltetem Netzteil', 'Ermöglicht unter anderem Einschalten per Taster und bestimmte Weckfunktionen.'],
          ['-12 V', 'Kompatibilität für wenige Schaltungen und Schnittstellen', 'Nur geringe Leistung; für heutige Hauptverbraucher ohne Bedeutung.'],
          ['-5 V', 'Historisch unter anderem für ISA-Systeme', 'Seit älteren ATX-Revisionen entfallen und bei heutigen Netzteilen nicht vorhanden.'],
        ],
      }, paragraphs: [
        'Das Plus- oder Minuszeichen einer Spannung beschreibt ihre Richtung relativ zu einem festgelegten Bezugspotenzial, im PC meist Masse beziehungsweise COM mit 0 Volt. +12 V liegt 12 Volt oberhalb dieses Bezugspunkts, -12 V liegt 12 Volt darunter. Zwischen +12 V und -12 V bestünde deshalb eine Spannungsdifferenz von 24 Volt. Eine negative Spannung ist weder „negativer Strom“ noch eine zweite Art elektrischer Energie.',
        'Spannung ist immer eine Differenz zwischen zwei Punkten. Welche Stromrichtung entsteht, hängt davon ab, wie eine Schaltung angeschlossen ist. Die -12-Volt-Schiene wird in heutigen PCs nur noch mit geringer Leistung für einzelne Kompatibilitätsfunktionen bereitgestellt; sie versorgt keine modernen Hauptverbraucher.',
        'CPU, RAM, Chipsatz und GPU arbeiten intern mit deutlich niedrigeren, dynamisch geregelten Spannungen. Spannungswandler auf Mainboard und Grafikkarte erzeugen diese aus den angelieferten Schienen. Die Bezeichnung „Rail“ kann eine elektrische Ausgangsschiene oder eine getrennte Strombegrenzung meinen. Mehrere 12-Volt-Rails bedeuten daher nicht zwangsläufig mehrere vollständig getrennte Wandler.',
      ] },
      { heading: 'Reale ATX-Stromstecker erkennen', gallery: [
        { src: '/images/hardware/stromversorgung/atx-stromstecker.webp', alt: 'Reales Foto eines ATX-Hauptstromsteckers', caption: '24-Pin-ATX-Hauptstecker, häufig als teilbarer 20+4-Stecker ausgeführt.' },
        { src: '/images/hardware/stromversorgung/eps12v-8pin.webp', alt: 'Reales Foto eines achtpoligen EPS12V-Steckers für die CPU-Stromversorgung', caption: 'CPU-Strom: achtpoliger EPS12V-Stecker; bei PC-Netzteilen häufig als 4+4 ausgeführt.' },
        { src: '/images/hardware/stromversorgung/pcie-6-plus-2.webp', alt: 'Reales Foto eines PCIe-Stromsteckers mit sechs plus zwei Kontakten', caption: 'Grafikkarten-Strom: PCIe 6+2, wahlweise als 6- oder 8-Pin verwendbar.' },
        { src: '/images/hardware/stromversorgung/16pin-12v-2x6-form.webp', alt: 'Reales Foto der Steckgesichtsform eines 16-poligen Hochleistungsanschlusses für Grafikkarten', caption: '16-Pin-Hochleistungsstecker mit zwölf Leistungs- und vier Sense-Kontakten. Das Foto zeigt die auch bei 12V-2x6 verwendete Steckgesichtsform.' },
        { src: '/images/hardware/stromversorgung/sata-power.webp', alt: 'Reales Foto eines 15-poligen SATA-Stromsteckers', caption: 'SATA-Stromstecker mit breiter, L-förmig codierter Kontaktleiste.' },
        { src: '/images/hardware/stromversorgung/peripheral-4pin.webp', alt: 'Reales Foto eines vierpoligen Peripheral-Stromsteckers', caption: 'Vierpoliger Peripheral-Stecker für ältere Laufwerke und Zubehör, häufig „Molex“ genannt.' },
      ], table: {
        headers: ['Stecker', 'Typische Aufgabe', 'Wichtige Unterscheidung'],
        rows: [
          ['24-poliger ATX-Hauptstecker', 'Hauptversorgung und Steuersignale des Mainboards', 'Oft als 20+4 ausgeführt; mechanisch gegen verdrehtes Einsetzen codiert.'],
          ['ATX12V / EPS12V 4- oder 8-polig', 'Versorgt die Spannungswandler der CPU', 'Häufig 4+4-polig. Nicht mit dem ähnlich großen PCIe-8-Pin-Stecker verwechseln.'],
          ['PCIe 6- oder 8-polig', 'Zusatzversorgung älterer beziehungsweise weiterhin verbreiteter Grafikkarten', 'Oft als 6+2-polig. Steckerbelegung und Codierung unterscheiden sich vom CPU-Stecker.'],
          ['12V-2x6', 'Aktueller kompakter Hochleistungsanschluss für geeignete PCIe-Grafikkarten', 'Leistungskontakte plus Sense-Kontakte; nur passende Kabel verwenden und vollständig einstecken.'],
          ['SATA-Strom, 15-polig', 'SATA-SSDs, Festplatten, optische Laufwerke und Zubehör', 'Führt +3,3 V, +5 V und +12 V; nicht mit dem schmaleren SATA-Datenstecker verwechseln.'],
          ['4-poliger Peripheral-Stecker', 'Ältere Laufwerke, Lüftersteuerungen und Zubehör', 'Umgangssprachlich häufig „Molex“ genannt; führt +5 V und +12 V.'],
        ],
      }, paragraphs: [
        'Stecker dürfen nicht nach Farbe oder ungefährer Form zugeordnet werden. Vor allem CPU- und PCIe-8-Pin sehen ähnlich aus, sind aber anders codiert und belegt. Bei modularen Netzteilen ist nur die Komponentenseite standardisiert: Die Buchsenbelegung am Netzteil kann herstellerspezifisch und sogar zwischen Modellserien verschieden sein. Kabel eines anderen Netzteils dürfen daher nur verwendet werden, wenn der Hersteller die Kompatibilität ausdrücklich bestätigt.',
        '12VHPWR und 12V-2x6 besitzen dieselbe grundlegende 16-Pin-Steckgesichtsform. Die Revision lässt sich auf einem gewöhnlichen Frontfoto daher nicht zuverlässig bestimmen; entscheidend sind Spezifikation und Kennzeichnung von Netzteil, Kabel und Grafikkarte.',
      ] },
      { heading: 'ATX 3.1 und kurze Leistungsspitzen', paragraphs: [
        'Der aktuelle Intel-Leitfaden für Desktop-Netzteile richtet sich nach ATX 3.1. Er berücksichtigt unter anderem kurzzeitige Leistungsspitzen von PCIe-Erweiterungskarten und beschreibt den 12V-2x6-Zusatzanschluss. Ein passender Stecker allein beweist jedoch weder die Qualität des Netzteils noch die Eignung für jede Grafikkarte.',
        '12V-2x6 ersetzt in der aktuellen Spezifikation die frühere 12VHPWR-Ausführung. Die Kontaktgeometrie wurde so überarbeitet, dass die Sense-Kontakte erst bei weiter eingesteckten Leistungskontakten sicher schließen sollen. In der Praxis bleiben vollständig eingesteckte Stecker, geeignete Biegeradien und unveränderte Originalkabel entscheidend.',
      ] },
      { heading: 'Nennleistung und Typenschild lesen', paragraphs: [
        'Die Nennleistung in Watt bezeichnet die vom Hersteller zugesicherte Ausgangsleistung unter den festgelegten Betriebsbedingungen. Sie ist nicht der dauerhafte Stromverbrauch des PCs. Ein 850-Watt-Netzteil nimmt bei einem Rechner mit 200 Watt Ausgangslast nur die für diese Last zuzüglich Verluste erforderliche Eingangsleistung auf.',
        'Das Typenschild nennt für jede Ausgangsspannung den maximalen Strom. Mit P = U × I lässt sich die theoretische Leistung einer Schiene berechnen. Kombinierte Grenzwerte sind zusätzlich zu beachten: Die Einzelwerte verschiedener Schienen dürfen nicht einfach addiert werden, wenn der Hersteller eine kleinere gemeinsame Maximalleistung angibt.',
      ], formulas: [
        { label: 'Leistung einer Spannungsschiene', formula: 'P = U × I', example: ['12 V × 50 A = 600 W', 'Das Ergebnis gilt nur, wenn das Typenschild für +12 V tatsächlich 50 A beziehungsweise 600 W freigibt.'] },
      ] },
      { heading: 'Netzteil sinnvoll dimensionieren', timeline: [
        { label: '1. Komponenten erfassen', text: 'CPU, Grafikkarte, Laufwerke, Erweiterungskarten, Pumpen, Lüfter und USB-Verbraucher berücksichtigen.' },
        { label: '2. Herstelleranforderungen prüfen', text: 'Empfehlungen und erforderliche Anschlüsse von Grafikkarten-, CPU- und Systemhersteller abgleichen.' },
        { label: '3. Lastspitzen einplanen', text: 'Nicht nur Durchschnitts- oder TDP-Werte addieren; kurzzeitige Leistungsaufnahme und Belastbarkeit der 12-Volt-Schiene beachten.' },
        { label: '4. Reserve begründen', text: 'Alterung, leisen Betrieb, Aufrüstung und günstigen Effizienzbereich berücksichtigen, aber nicht pauschal überdimensionieren.' },
        { label: '5. Qualität prüfen', text: 'Schutzschaltungen, Garantie, unabhängige Messungen, Anschlüsse, Bauform und Geräuschverhalten bewerten.' },
      ], paragraphs: [
        'Netzteilrechner von Herstellern können als Plausibilitätsprüfung dienen, ersetzen aber nicht den Blick in technische Daten. Ein zu knappes Netzteil kann bei Lastspitzen abschalten oder instabil werden. Ein extrem überdimensioniertes Modell kostet mehr und arbeitet bei sehr kleiner Last nicht zwangsläufig im günstigsten Bereich.',
      ] },
      { heading: 'Wirkungsgrad und Verlustleistung', paragraphs: [
        'Der Wirkungsgrad η ist das Verhältnis von abgegebener Gleichstromleistung zur aufgenommenen Wirkleistung. Er hängt vom Netzteil, der Netzspannung und dem Lastpunkt ab. Eine Effizienzangabe gilt deshalb nie pauschal für jeden Betriebszustand.',
      ], formulas: [
        { label: 'Wirkungsgrad', formula: 'η = Pab / Pzu × 100 %', example: ['Der PC erhält 450 W, das Netzteil nimmt 500 W auf.', 'η = 450 W / 500 W × 100 % = 90 %', 'Verlustleistung: 500 W - 450 W = 50 W'] },
        { label: 'Benötigte Eingangsleistung', formula: 'Pzu = Pab / η', example: ['300 W Ausgangsleistung bei 90 % Wirkungsgrad', 'Pzu = 300 W / 0,90 ≈ 333 W'] },
      ] },
      { heading: '80 PLUS richtig einordnen', paragraphs: [
        '80 PLUS prüft Netzteile an festgelegten Lastpunkten und Netzspannungen. Zertifizierungsstufen wie Bronze, Silver, Gold, Platinum und Titanium kennzeichnen erreichte Effizienzgrenzen des jeweiligen Programms. Die Werte unterscheiden sich unter anderem zwischen 115-Volt- und 230-Volt-Programmen. Die alte Kurzregel „ab 20 Prozent immer mindestens 80 Prozent“ reicht deshalb nicht für alle Klassen und Prüfprogramme aus.',
        'Das Zertifikat bewertet primär Effizienz und bestimmte elektrische Messwerte des geprüften Modells. Es ist kein vollständiges Gütesiegel für Bauteilqualität, Lautstärke, Spannungsregelung, Schutzschaltungen oder Lebensdauer. Dafür sind technische Daten und unabhängige Prüfungen zusätzlich nötig.',
      ] },
      { heading: 'Bauformen und Kabelmanagement', table: {
        headers: ['Ausführung', 'Merkmal', 'Typischer Einsatz'],
        rows: [
          ['ATX / PS/2', 'Verbreitete Desktop-Bauform', 'Tower- und viele Workstation-Gehäuse.'],
          ['SFX / SFX-L', 'Kompakter; SFX-L ist länger und erlaubt häufig einen größeren Lüfter', 'Kleine Formfaktor-PCs, sofern Gehäuse und Halterung passen.'],
          ['TFX / Flex ATX', 'Schmale Spezialbauformen', 'Kompakte OEM-, Industrie- oder Small-Form-Factor-Systeme.'],
          ['Unmodular', 'Alle Kabel fest mit dem Netzteil verbunden', 'Einfach und ohne zusätzliche Steckverbindung am Netzteil; überschüssige Kabel bleiben im Gehäuse.'],
          ['Teilmodular', 'Wichtige Kabel fest, weitere abnehmbar', 'Kompromiss aus Kabelmanagement und fest angeschlossenen Grundkabeln.'],
          ['Vollmodular', 'Alle Ausgangskabel abnehmbar', 'Flexibles Kabelmanagement; ausschließlich freigegebene Kabelsätze verwenden.'],
          ['Redundant / Hot-Swap', 'Mehrere Netzteilmodule versorgen ein gemeinsames System', 'Server und Systeme mit hoher Verfügbarkeitsanforderung; Redundanz benötigt passende Backplane und Überwachung.'],
        ],
      }, paragraphs: [
        'RGB-Beleuchtung ist ein optisches Zusatzmerkmal und keine eigene elektrische Netzteilklasse. Bauform, Leistung, Effizienz, Schutz und Anschlussausstattung bleiben unabhängig davon zu beurteilen.',
      ] },
      { heading: 'Schutzschaltungen und Qualitätsmerkmale', table: {
        headers: ['Kürzel', 'Bedeutung', 'Schutzwirkung'],
        rows: [
          ['OCP', 'Over Current Protection', 'Begrenzt zu hohen Strom auf einem überwachten Ausgang.'],
          ['OVP / UVP', 'Over / Under Voltage Protection', 'Schaltet bei zu hoher beziehungsweise zu niedriger Ausgangsspannung ab.'],
          ['OPP', 'Over Power Protection', 'Reagiert auf zu hohe Gesamtbelastung.'],
          ['SCP', 'Short Circuit Protection', 'Schaltet bei Kurzschluss ab.'],
          ['OTP', 'Over Temperature Protection', 'Schützt bei unzulässiger Temperatur.'],
        ],
      }, bullets: [
        'Ausreichende Anzahl passender Originalkabel und Stecker ohne Adapterketten',
        'Stabile Spannungsregelung und geringe Restwelligkeit unter wechselnder Last',
        'Lüfterregelung, Lagerqualität und Geräuschverhalten passend zum Arbeitsplatz',
        'Zulässiger Temperaturbereich, Garantie und nachvollziehbare technische Dokumentation',
        'Unabhängige Tests des exakt gleichen Modells und nicht nur derselben Produktfamilie',
      ] },
      { heading: 'Montage und Fehlersuche', bullets: [
        'Vor Arbeiten ausschalten, Netzstecker ziehen und gegen unbeabsichtigtes Einschalten sichern.',
        '24-Pin-, CPU-, GPU- und Laufwerksstecker vollständig einrasten lassen; keine Gewalt anwenden.',
        'CPU- und PCIe-Kabel trotz ähnlicher Form nicht vertauschen.',
        '12V-2x6 nicht direkt am Stecker scharf knicken und sichtbaren Spalt nach dem Einstecken vermeiden.',
        'Modulare Kabel niemals ungeprüft zwischen Netzteilen austauschen.',
        'Lüftungsöffnungen freihalten und Netzteil passend zur Gehäusebelüftung montieren.',
        'Bei spontanen Abschaltungen zunächst Ereignis, Lastzustand, Temperaturen, Kabel und Komponentenkonfiguration dokumentieren. Ein einfacher „Paperclip-Test“ beweist weder stabile Spannungen unter Last noch eine vollständige Funktion.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Ein PC-Netzteil ist ein geregeltes Schaltnetzteil mit galvanischer Trennung, mehreren Gleichspannungsausgängen, Steuersignalen und Schutzfunktionen. Moderne PCs beziehen den Großteil ihrer Leistung aus +12 V und erzeugen niedrigere Kernspannungen nahe am Verbraucher.',
        'Eine fachgerechte Auswahl verbindet realistischen Leistungsbedarf, Lastspitzen, richtige Anschlüsse, Bauform, Effizienz, Schutz, Lautstärke und Qualität. Die Wattzahl allein reicht ebenso wenig wie ein 80-PLUS-Logo oder ein bestimmtes Kabelmanagement.',
      ] },
    ],
    notes: [
      'Alle Themen des Ausgangsdokuments wurden übernommen: Aufgabe und Aufbau, Ausgangsspannungen, Haupt-, CPU-, PCIe-, SATA- und Peripheral-Stecker, Nennleistung, Wirkungsgrad sowie modulare, unmodulare und redundante Netzteile.',
      'Die entfallene -5-Volt-Schiene und die nur noch schwach belastete -12-Volt-Schiene wurden historisch beziehungsweise aktuell korrekt eingeordnet.',
      'Die unzutreffende AUX-Einordnung als allgemeine Entlastung des 24-poligen ATX-Steckers wurde entfernt; die CPU-Versorgung wird als ATX12V beziehungsweise EPS12V beschrieben.',
      'Die pauschale Leistungsspanne von 300 bis 600 Watt wurde durch eine komponenten- und lastabhängige Dimensionierung ersetzt.',
      'ATX 3.1, kurzzeitige PCIe-Leistungsspitzen und 12V-2x6 wurden ergänzt.',
      'Die 80-PLUS-Aussage wurde auf lastpunkt- und programmspezifische Grenzwerte präzisiert und von einer allgemeinen Qualitätsbewertung abgegrenzt.',
      'Modulare Netzteilkabel werden ausdrücklich als nicht automatisch untereinander kompatibel gekennzeichnet.',
      'Sicherheitsgrenze, Schutzschaltungen und praxisgerechte Fehlersuche wurden ergänzt.',
    ],
    sources: [
      { label: 'Intel: ATX Version 3 Multi Rail Desktop Platform Power Supply Design Guide', url: 'https://www.intel.com/content/www/us/en/content-details/336521/atx-version-3-multi-rail-desktop-platform-power-supply-design-guide.html' },
      { label: '80 PLUS: Programm und zertifizierte Netzteile', url: 'https://www.clearesult.com/80plus/' },
      { label: 'Wikimedia Commons: Reales Foto verschiedener ATX-Stromstecker (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:ATX_Power_connectors.jpg' },
      { label: 'Wikimedia Commons: EPS12V-8-Pin-Stecker (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:ATX12V_EPS12V_(8-pin).jpg' },
      { label: 'Wikimedia Commons: PCIe-6+2-Stromstecker (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:PCIe_6%2B2_connector.jpg' },
      { label: 'Wikimedia Commons: 16-Pin-Hochleistungsstecker, Steckgesicht (CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:Nvidia_12VHPWR_adapter,_closeup_of_pins.jpg' },
      { label: 'Wikimedia Commons: SATA-Stromstecker (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:SATA_Power_Plug.jpg' },
      { label: 'Wikimedia Commons: 4-Pin-Peripheral-Stecker (CC BY-SA 3.0)', url: 'https://commons.wikimedia.org/wiki/File:Molex.jpg' },
      { label: 'be quiet!: Netzteilrechner als Beispiel für eine Plausibilitätsprüfung', url: 'https://www.bequiet.com/de/psucalculator' },
    ],
  },
  '12-usv-12-1-unterbrechungsfreie-stromversorgung-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Eine unterbrechungsfreie Stromversorgung, kurz USV beziehungsweise englisch UPS, hält ausgewählte Verbraucher bei Störungen des Versorgungsnetzes für eine begrenzte Zeit in Betrieb. Sie soll kurze Ausfälle überbrücken, einen kontrollierten Systemabschluss ermöglichen oder die Zeit bis zum Start einer Ersatzstromversorgung abdecken. Eine USV ersetzt weder ein Datensicherungskonzept noch automatisch einen Generator für lange Ausfälle.',
    sections: [
      { heading: 'Welche Aufgaben eine USV übernimmt', table: {
        headers: ['Netzereignis', 'Mögliche Wirkung', 'Beitrag einer geeigneten USV'],
        rows: [
          ['Stromausfall', 'Verbraucher schalten sofort ab', 'Energie aus dem Speicher bereitstellen und geordnetes Herunterfahren ermöglichen.'],
          ['Unter- oder Überspannung', 'Instabilität, Abschaltung oder Belastung von Geräten', 'Je nach Klasse Spannung korrigieren oder den Ausgang vollständig neu erzeugen.'],
          ['Frequenzabweichung', 'Probleme bei empfindlichen Verbrauchern', 'VFI-Systeme entkoppeln die Ausgangsfrequenz innerhalb ihrer Spezifikation vom Eingang.'],
          ['Spannungsspitze und Störung', 'Belastung oder Beschädigung von Elektronik', 'Filter und Schutzfunktionen können bestimmte Störungen begrenzen; die konkrete Schutzklasse ist zu prüfen.'],
          ['Längerer Netzausfall', 'Akkukapazität wird aufgebraucht', 'Automatisiertes Herunterfahren oder Übergang auf Generator beziehungsweise zweite Versorgung.'],
        ],
      }, paragraphs: [
        'Die Formulierung „Schutz vor Netzstörungen“ muss immer anhand der technischen Daten konkretisiert werden. Nicht jede USV korrigiert Frequenz, Spannung und Wellenform in gleichem Umfang. Auch Blitz- und Überspannungsschutz, Netzersatz, Redundanz und USV sind unterschiedliche Schutzebenen.',
        'USV-Anlagen reichen von kleinen Geräten für Arbeitsplatz, NAS oder Netzwerkkomponenten bis zu modularen dreiphasigen Anlagen für Rechenzentren und Industrie. Eine feste Spanne wie 300 VA bis 100 kVA beschreibt den heutigen Markt daher nicht vollständig.',
      ] },
      { heading: 'VFD, VI und VFI im Vergleich', image: { src: '/images/hardware/usv/usv-topologien.svg', alt: 'Vergleich der Energiepfade von VFD-, VI- und VFI-USV im Normal- und Batteriebetrieb', caption: 'Die Klassifizierung beschreibt die Abhängigkeit des Ausgangs von Eingangsspannung und Eingangsfrequenz. Die Schaltungen sind bewusst vereinfacht; konkrete Geräte können zusätzliche Bypass- und ECO-Betriebsarten besitzen.' }, paragraphs: [
        'IEC 62040-3 klassifiziert das Verhalten einer USV im Normalbetrieb unter anderem mit VFD, VI oder VFI. Die verbreiteten Begriffe Offline, Line-Interactive und Online-Doppelwandler beschreiben typische technische Umsetzungen, sind aber nicht in jedem Produktnamen präzise verwendet. Für eine Beschaffung zählt deshalb die angegebene IEC-Klassifizierung zusammen mit den Mess- und Grenzwerten des Geräts.',
      ] },
      { heading: 'VFD - Voltage and Frequency Dependent', paragraphs: [
        'Bei einer VFD-USV wird die Last im Normalbetrieb im Wesentlichen aus dem Netz versorgt. Ein Ladegerät hält den Akku geladen. Verlässt die Eingangsspannung den zulässigen Bereich oder fällt das Netz aus, schaltet die USV auf den Wechselrichter und den Energiespeicher um.',
        'Die Ausgangsspannung und -frequenz folgen im Normalbetrieb dem Eingang. VFD-Systeme schützen daher primär gegen Versorgungsunterbrechung und besitzen meist eine messbare Umschaltzeit. Deren tatsächlicher Wert ist produktspezifisch; die alte Angabe „4 bis 10 ms“ darf nicht als allgemeine Klassengrenze verstanden werden.',
      ], table: {
        headers: ['Stärken', 'Grenzen', 'Typische Verwendung'],
        rows: [
          ['Geringer Eigenverbrauch, einfacher Aufbau, oft günstig', 'Keine kontinuierliche Spannungs- oder Frequenzentkopplung; Umschaltung bei Netzausfall', 'Einzelarbeitsplatz und einfache, unkritische Verbraucher nach Kompatibilitätsprüfung.'],
        ],
      } },
      { heading: 'VI - Voltage Independent / Line-Interactive', paragraphs: [
        'Eine VI-USV korrigiert die Ausgangsspannung innerhalb des vorgesehenen Eingangsbereichs, ohne sofort auf den Akku umzuschalten. Häufig geschieht das mit einem automatischen Spannungsregler, AVR, beispielsweise über Transformatorabgriffe oder leistungselektronische Regelung. Die Ausgangsfrequenz folgt im Normalbetrieb weiterhin der Netzfrequenz.',
        'Bei stärkerer Störung oder Ausfall übernimmt der Wechselrichter. Auch hier ist die Umschaltzeit modellabhängig. „2 bis 4 ms“ ist ein mögliches Produktmerkmal, aber keine allgemeingültige Definition der VI-Klasse.',
      ], table: {
        headers: ['Stärken', 'Grenzen', 'Typische Verwendung'],
        rows: [
          ['Spannungskorrektur ohne häufige Akkuentladung, meist effizient', 'Frequenz bleibt abhängig vom Netz; Umschaltung und Regelbereich beachten', 'Server, NAS, Netzwerk- und Arbeitsplatztechnik in üblichen Büroumgebungen.'],
        ],
      } },
      { heading: 'VFI - Voltage and Frequency Independent / Doppelwandler', paragraphs: [
        'Im Doppelwandlerbetrieb erzeugt ein Gleichrichter einen DC-Zwischenkreis, aus dem der Wechselrichter die Ausgangsspannung fortlaufend neu bildet. Der Akku ist an diesen Zwischenkreis gekoppelt. Bei Ausfall des Eingangs liefert er Energie an den Wechselrichter, ohne dass der Hauptenergiepfad erst mechanisch auf einen zuvor inaktiven Wechselrichter umgeschaltet werden muss.',
        'Der Akku wird im Normalbetrieb geladen beziehungsweise auf Ladezustand gehalten, speist die Last aber nicht ständig durch fortlaufende Entladung. Die Formulierung „ständig geladener Akku übernimmt“ beschreibt den Zustand besser als die Vorstellung eines permanent entladenen Akkus.',
      ], table: {
        headers: ['Stärken', 'Grenzen', 'Typische Verwendung'],
        rows: [
          ['Ausgang innerhalb der Spezifikation von Eingangs-Spannungs- und Frequenzschwankungen entkoppelt; keine Umschaltzeit des Doppelwandler-Hauptpfads', 'Höhere Kosten, mehr Wandlungsverluste und Wärme; Bypass- und ECO-Verhalten gesondert prüfen', 'Kritische Server-, Kommunikations-, Labor- und Industrieanwendungen.'],
        ],
      } },
      { heading: 'Bypass und Betriebsarten verstehen', paragraphs: [
        'Ein statischer Bypass kann die Last bei Überlast, Fehler oder Wartung direkt aus einer alternativen Eingangsquelle versorgen. Dadurch bleibt die Last möglicherweise eingeschaltet, ist aber nicht mehr in gleichem Umfang durch den Doppelwandler entkoppelt. Ein manueller Wartungsbypass ermöglicht Servicearbeiten, muss jedoch geplant und gegen Fehlbedienung gesichert werden.',
        'ECO- oder Hocheffizienzmodi führen die Last häufig über einen Bypasspfad und aktivieren die Wandlung erst bei einer Störung. Das erhöht den Wirkungsgrad, verändert aber Schutzwirkung und Umschaltverhalten. Der Name „Online-USV“ allein beschreibt deshalb nicht jeden aktuellen Betriebszustand.',
      ] },
      { heading: 'USV dimensionieren', timeline: [
        { label: '1. Schutzumfang festlegen', text: 'Nur die Verbraucher erfassen, die wirklich weiterlaufen oder geordnet herunterfahren müssen.' },
        { label: '2. Last messen', text: 'Watt, VA, Leistungsfaktor, Spitzen- und Anlaufleistung unter realistischen Betriebszuständen bestimmen.' },
        { label: '3. Topologie wählen', text: 'Netzqualität, Empfindlichkeit, zulässige Umschaltzeit, Effizienz und Verfügbarkeit abgleichen.' },
        { label: '4. Laufzeit bestimmen', text: 'Zeit bis Shutdown, Generatorstart oder gewünschtem Weiterbetrieb plus Alterungsreserve festlegen.' },
        { label: '5. Anschlüsse und Betrieb prüfen', text: 'Steckertyp, Stromkreis, Phasen, Bypass, Erweiterungsakkus, Geräusch, Kühlung und Aufstellort berücksichtigen.' },
        { label: '6. Management planen', text: 'USB, Netzwerk, SNMP, potentialfreie Kontakte, Shutdown-Reihenfolge und Alarmierung festlegen.' },
      ], bullets: [
        'Die aufgedruckte VA-Zahl allein reicht nicht; auch die Wattgrenze ist verbindlich.',
        'Laserdrucker, Heizgeräte, Motoren und andere hohe oder impulsartige Lasten gehören nur nach ausdrücklicher Herstellerfreigabe an die USV.',
        'Redundante Netzteile erhöhen nur dann die Verfügbarkeit, wenn ihre Versorgungswege passend getrennt und dimensioniert sind.',
        'Für längere Laufzeiten können externe Batteriemodule oder ein Generator sinnvoller sein als eine sehr große Einzel-USV.',
      ] },
      { heading: 'Batterietechnik und Alterung', table: {
        headers: ['Technik', 'Eigenschaften', 'Zu beachten'],
        rows: [
          ['VRLA-Bleiakku', 'Bewährte, vergleichsweise günstige Technik; in vielen kleinen und großen USV verbreitet', 'Hohes Gewicht, begrenzte Zyklenzahl und starke Abhängigkeit von Temperatur und Ladezustand.'],
          ['Lithium-Ionen-System', 'Häufig geringeres Gewicht, höhere Zyklenfestigkeit und längere vorgesehene Nutzungsdauer', 'Höhere Anschaffungskosten; Batteriemanagement, Freigaben, Transport und Brandschutzkonzept beachten.'],
          ['Externer Batterieschrank / EBM', 'Erweitert die Laufzeit eines dafür vorgesehenen USV-Systems', 'Spannung, Chemie, Firmware, Kabel, Absicherung und maximale Modulzahl müssen kompatibel sein.'],
        ],
      }, paragraphs: [
        'Auch als „wartungsfrei“ bezeichnete VRLA-Batterien benötigen Zustandskontrolle und geplanten Austausch. Hohe Umgebungstemperatur, häufige oder tiefe Entladung, lange Lagerung und ungeeignete Ladung verkürzen die Lebensdauer. Unterschiedliche Batterietypen oder alte und neue Blöcke dürfen in einem String nicht beliebig gemischt werden.',
      ] },
      { heading: 'Überwachung und geordnetes Herunterfahren', paragraphs: [
        'USB oder serielle Verbindung eignen sich für ein einzelnes System. Netzwerkmanagement über SNMP oder herstellerspezifische Schnittstellen kann mehrere Hosts, Switches, Storage-Systeme und virtuelle Maschinen koordinieren. Wichtig ist nicht nur die Meldung „Netz ausgefallen“, sondern eine zeitlich geplante Reaktion auf Restlaufzeit, Akkuzustand und wiederkehrende Netzereignisse.',
      ], timeline: [
        { label: 'Netzstörung erkannt', text: 'USV protokolliert Ereignis und informiert Monitoring beziehungsweise Administratoren.' },
        { label: 'Kurze Störung abwarten', text: 'Eine sinnvolle Verzögerung verhindert unnötige Shutdowns bei sehr kurzen Ausfällen.' },
        { label: 'Abhängigkeiten beenden', text: 'Anwendungen, Datenbanken und virtuelle Maschinen in definierter Reihenfolge stoppen oder migrieren.' },
        { label: 'Hosts herunterfahren', text: 'Betriebssysteme sauber beenden, bevor die Batterie erschöpft ist.' },
        { label: 'USV-Ausgang abschalten', text: 'Je nach Konzept Restenergie erhalten und ein kontrolliertes Wiederanlaufen nach stabiler Netzrückkehr ermöglichen.' },
      ] },
      { heading: 'Prüfung und Wartung', bullets: [
        'USV, Batteriemodule, Bypass, Verteilung und geschützte Verbraucher eindeutig dokumentieren und beschriften.',
        'Selbsttests und Alarme überwachen; ein bestandener kurzer Selbsttest ersetzt nicht jede reale Laufzeitprüfung.',
        'Akkualter, Temperatur, Ladezustand, Austauschdatum und erwartete Restlaufzeit dokumentieren.',
        'Geordneten Shutdown regelmäßig kontrolliert testen, einschließlich Anwendungen, VMs, Netzwerk und Wiederanlauf.',
        'Lüfter, Luftwege und Umgebung sauber und innerhalb der Herstellervorgaben halten.',
        'Firmware und Managementsoftware pflegen; Standardkennwörter, unnötige Dienste und ungeschützte Managementzugänge vermeiden.',
        'Bei fest angeschlossenen, dreiphasigen oder leistungsstarken Anlagen Elektrofachkräfte und vorgeschriebene Wartungsprozesse einbeziehen.',
      ] },
      { heading: 'Sicherheit und Grenzen', paragraphs: [
        'Eine ausgeschaltete oder vom Netz getrennte USV kann durch ihren Energiespeicher weiterhin gefährliche Spannungen und hohe Kurzschlussströme bereitstellen. Gehäuse und Batteriebereiche werden nur entsprechend Herstellerangaben und Qualifikation geöffnet. Defekte, aufgeblähte, heiße oder auslaufende Akkus werden nicht weiter betrieben.',
        'Die Schutzwirkung endet an nicht versorgten Abhängigkeiten: Ein Server mit USV bleibt nicht nutzbar, wenn Switch, Router, Storage, Klimatisierung oder Authentifizierungsdienst ausfallen. Ein belastbares Konzept betrachtet deshalb die gesamte Dienstkette und nicht nur ein einzelnes Gerät.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'VFD überbrückt primär Ausfälle, VI ergänzt eine Spannungsregelung, und VFI erzeugt den Ausgang im Doppelwandlerbetrieb unabhängig von den deklarierten Eingangs-Spannungs- und Frequenzschwankungen. Umschaltzeit, Wirkungsgrad, Bypass und konkrete Grenzwerte müssen trotzdem am Produkt geprüft werden.',
        'Eine passende USV wird nach Watt und VA, Topologie, realer Last, Laufzeitkurve, Anschlüssen, Batteriekonzept, Management und Wartbarkeit ausgewählt. Ihr praktischer Nutzen zeigt sich erst, wenn Shutdown und Wiederanlauf regelmäßig getestet werden.',
      ] },
    ],
    notes: [
      'Alle Inhalte der Ausgangsunterlage wurden übernommen: Zweck der USV, überbrückte Netzereignisse, VFD-, VI- und VFI-Systeme sowie USB- und Ethernet-Management.',
      'Die feste Leistungsgrößenspanne wurde entfernt, weil heutige USV-Systeme von kleinen Einzelgeräten bis zu modularen Anlagen im Megawattbereich reichen.',
      'Die pauschalen Umschaltzeiten wurden als produktspezifische Werte statt als Klassendefinition eingeordnet.',
      'AVR wurde als Spannungsregelung innerhalb eines deklarierten Bereichs präzisiert; die Frequenz bleibt bei VI vom Eingang abhängig.',
      'Der VFI-Energiepfad und die Rolle des Akkus wurden korrigiert: Die Last wird im Normalbetrieb nicht durch fortlaufende Akkuentladung versorgt.',
      'Bypass, Batterietechnik, Management, Shutdown und Wartung wurden ergänzt; die prüfungsrelevanten Berechnungen stehen gebündelt in Kapitel 12.2.',
    ],
    sources: [
      { label: 'IEC 62040-3:2021 - Leistungs- und Prüfanforderungen für USV', url: 'https://webstore.iec.ch/en/publication/60140' },
      { label: 'IEC 62040-1:2017 - Sicherheitsanforderungen für USV', url: 'https://webstore.iec.ch/en/publication/31983' },
      { label: 'Eaton: UPS and Power Management Fundamentals Handbook', url: 'https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-ups-fundamentals-handbook-en-us-2025.pdf' },
      { label: 'Eaton: Battery Handbook - Alterung, Temperatur und Wartung', url: 'https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/services-resources/Eaton-Battery-Handbook-BAT11LTA.pdf' },
      { label: 'Schneider Electric: USV-Management und geordnetes Herunterfahren', url: 'https://www.se.com/us/en/work/support/product-support/ups-management-software-guide/' },
      { label: 'Schneider Electric: Umschaltzeiten als produktspezifische Eigenschaft', url: 'https://www.se.com/uk/en/faqs/FAQ000268416/' },
    ],
  },
  '12-usv-12-2-usv-berechnungen': {
    reviewedOn: '28. Juli 2026',
    intro: 'Bei Prüfungsaufgaben zur USV geht es vor allem um die Umrechnung zwischen Wirk- und Scheinleistung, eine vorgegebene Leistungsreserve sowie die überschlägige Autonomiezeit. Entscheidend ist, die Einheiten sauber zuzuordnen und genau mit den Annahmen der jeweiligen Aufgabe zu rechnen.',
    sections: [
      { heading: 'Größen und Einheiten', table: {
        headers: ['Größe', 'Einheit', 'Bedeutung'],
        rows: [
          ['Wirkleistung P', 'Watt (W)', 'Leistung, die vom Verbraucher tatsächlich umgesetzt wird.'],
          ['Scheinleistung S', 'Voltampere (VA)', 'Elektrische Bemessungsgröße aus Spannung und Strom; bei einer USV ist zusätzlich immer die Wattgrenze zu beachten.'],
          ['Spannung U', 'Volt (V)', 'Elektrische Spannung des Verbrauchers oder eines Akkus.'],
          ['Stromstärke I', 'Ampere (A)', 'Stromaufnahme eines Verbrauchers beziehungsweise Entladestrom eines Akkus.'],
          ['Kapazität Q', 'Amperestunden (Ah)', 'Ladungsmenge eines Akkus. 1000 mAh entsprechen 1 Ah.'],
          ['Energie E', 'Wattstunden (Wh)', 'Gespeicherte oder verbrauchte Energie; sie verbindet Akkudaten und Leistung mit der Zeit.'],
          ['Leistungsfaktor PF', 'ohne Einheit', 'Verhältnis von Wirkleistung zu Scheinleistung: PF = P / S.'],
        ],
      } },
      { heading: 'Grundformeln für Leistung und Leistungsfaktor', formulas: [
        { label: 'Scheinleistung', formula: 'S = U × I', example: ['230 V × 3 A = 690 VA'] },
        { label: 'Leistungsfaktor', formula: 'PF = P / S', example: ['600 W / 750 VA = 0,8'] },
        { label: 'Wirkleistung', formula: 'P = S × PF', example: ['750 VA × 0,8 = 600 W'] },
        { label: 'Scheinleistung aus Wirkleistung', formula: 'S = P / PF', example: ['600 W / 0,8 = 750 VA'] },
      ] },
      { heading: 'Prüfungsfaktor: 1 W entspricht 1,65 VA', paragraphs: [
        'In IHK-orientierten Aufgaben wird häufig ein fester Umrechnungsfaktor vorgegeben, zum Beispiel 1 W = 1,65 VA. Dieser Faktor ist keine allgemeingültige Eigenschaft jeder USV. Er ist eine Rechenvorgabe der Aufgabe und wird verwendet, wenn er im Aufgabentext oder in der Formelsammlung genannt ist.',
        'Stehen in einer Aufgabe sowohl ein Leistungsfaktor als auch ein fester Umrechnungsfaktor, muss aus der Aufgabenstellung eindeutig hervorgehen, welcher Wert verwendet werden soll. Bei realen Geräten werden Watt- und VA-Grenze anhand des Datenblatts getrennt geprüft.',
      ], formulas: [
        { label: 'Umrechnung mit dem vorgegebenen IHK-Faktor', formula: 'S = P × 1,65', example: ['1000 W × 1,65 = 1650 VA'] },
        { label: 'Rückrechnung', formula: 'P = S / 1,65', example: ['1650 VA / 1,65 = 1000 W'] },
      ] },
      { heading: 'Leistungsreserve berücksichtigen', paragraphs: [
        'Eine Reserve wird erst nach dem Addieren aller Verbraucher aufgeschlagen. Bei 30 Prozent Reserve wird die Gesamtleistung mit 1,30 multipliziert. Anschließend erfolgt die in der Aufgabe verlangte Umrechnung zwischen Watt und VA.',
      ], formulas: [
        { label: 'Leistung mit Reserve', formula: 'Preserve = Pgesamt × (1 + r / 100)', example: ['2000 W × 1,30 = 2600 W'] },
      ], bullets: [
        'Alle gleichen Geräte zuerst mit ihrer Stückzahl multiplizieren.',
        'Watt und VA nicht ungeprüft addieren oder gleichsetzen.',
        'Die gewählte USV muss die geforderte Topologie sowie die notwendige Watt- und VA-Leistung erfüllen.',
        'Bei Auswahlaufgaben wird stets auf die nächstgrößere passende Anlage aufgerundet.',
      ] },
      { heading: 'Beispiel 1: USV für einen Serverraum auswählen', paragraphs: [
        'Eine VFI-USV soll einen Fileserver mit 650 W, einen Webserver mit 650 W, einen Verwaltungsserver mit 600 W, einen Router mit Firewall mit 120 W, drei Monitore mit jeweils 45 W und fünf LAN-Switches mit jeweils 35 W versorgen. Gefordert sind 30 Prozent Reserve und der Prüfungsfaktor 1 W = 1,65 VA.',
      ], formulas: [
        { label: '1. Wirkleistungen addieren', formula: 'Pgesamt = 650 W + 650 W + 600 W + 120 W + 3 × 45 W + 5 × 35 W', example: ['Pgesamt = 2330 W'] },
        { label: '2. Reserve aufschlagen', formula: 'Preserve = 2330 W × 1,30', example: ['Preserve = 3029 W'] },
        { label: '3. In Scheinleistung umrechnen und auswählen', formula: 'S = 3029 W × 1,65', example: ['S = 4997,85 VA', 'Ergebnis: Die 5000-VA-VFI-USV erfüllt die genannten Anforderungen.', 'In der Praxis muss ihre Wattgrenze zusätzlich mindestens 3029 W betragen.'] },
      ] },
      { heading: 'Akkukapazität und Laufzeit aus Stromstärke', paragraphs: [
        'Wenn Kapazität und Entladestrom in derselben Einheit vorliegen, ergibt sich die ideale Laufzeit unmittelbar aus Q = I × t. Vor der Rechnung werden Milliamperestunden und Milliampere entweder beide beibehalten oder beide in Ah und A umgerechnet.',
      ], formulas: [
        { label: 'Ladungsmenge', formula: 'Q = I × t', example: ['2,2 Ah = 0,9 A × t'] },
        { label: 'Ideale Laufzeit', formula: 't = Q / I', example: ['2,2 Ah / 0,9 A ≈ 2,44 h'] },
      ] },
      { heading: 'Beispiel 2: Laufzeit eines einzelnen Akkus', paragraphs: [
        'Ein Akku ist mit 12 V und 2200 mAh angegeben. Die konstante Stromentnahme beträgt 900 mA. Gesucht ist die ideale Laufzeit.',
        'Die Spannung von 12 V wird für diese Aufgabe nicht benötigt, weil Kapazität und Strom bereits direkt zueinander passen. Bei realen Akkus beeinflussen unter anderem Entladestrom, Temperatur, Alter und Abschaltspannung die erreichbare Zeit.',
      ], formulas: [
        { label: 'Kapazität durch Strom teilen', formula: 't = 2200 mAh / 900 mA', example: ['t ≈ 2,44 h', '0,44 h × 60 ≈ 26 min', 'Ideales Ergebnis: ungefähr 2 h 26 min.'] },
      ] },
      { heading: 'Autonomiezeit aus Batterieenergie berechnen', paragraphs: [
        'Bei mehreren Akkus ist die Energie in Wattstunden die übersichtlichste Rechengröße. In einer Reihenschaltung addieren sich die Spannungen, während die Kapazität in Ah gleich bleibt. In einer Parallelschaltung bleibt die Spannung gleich und die Kapazitäten addieren sich. Die Gesamtenergie ist bei gleicher Anzahl identischer Akkus in beiden Fällen gleich.',
      ], formulas: [
        { label: 'Energie eines Akkus', formula: 'E = U × Q', example: ['12 V × 3,6 Ah = 43,2 Wh'] },
        { label: 'Energie mehrerer gleicher Akkus', formula: 'Egesamt = n × U × Q', example: ['24 × 12 V × 3,6 Ah = 1036,8 Wh'] },
        { label: 'Nutzbare Energie bis zur Restladung', formula: 'Enutzbar = Egesamt × nutzbarer Anteil', example: ['Bei 35 % Restladung sind 65 % nutzbar.', '1036,8 Wh × 0,65 = 673,92 Wh'] },
        { label: 'Idealisierte Autonomiezeit', formula: 't = Enutzbar / P', example: ['673,92 Wh / 720 W ≈ 0,936 h'] },
      ] },
      { heading: 'Beispiel 3: Autonomiezeit zweier Disk-Arrays', paragraphs: [
        'Zwei Disk-Arrays mit jeweils 360 VA werden von einer USV mit 24 Akkus versorgt. Jeder Akku besitzt 12 V und 3,6 Ah. Bei 35 Prozent Restladung soll heruntergefahren werden. Da die Aufgabe keinen abweichenden Leistungsfaktor und keinen Wirkungsgrad nennt, wird für die idealisierte Prüfungsrechnung 720 VA = 720 W angenommen.',
      ], formulas: [
        { label: '1. Gesamtleistung', formula: 'P = 2 × 360 W', example: ['P = 720 W'] },
        { label: '2. Gesamte Batterieenergie', formula: 'Egesamt = 24 × 12 V × 3,6 Ah', example: ['Egesamt = 1036,8 Wh'] },
        { label: '3. Nutzbare Energie', formula: 'Enutzbar = 1036,8 Wh × 0,65', example: ['Enutzbar = 673,92 Wh'] },
        { label: '4. Autonomiezeit', formula: 't = 673,92 Wh / 720 W', example: ['t ≈ 0,936 h', '0,936 h × 60 ≈ 56 min', 'Ergebnis der idealisierten Aufgabe: ungefähr 56 Minuten.', 'Ein Wirkungsgrad wird nur berücksichtigt, wenn die Aufgabe ihn nennt.'] },
      ] },
      { heading: 'Berechnete und reale Autonomiezeit unterscheiden', paragraphs: [
        'Die Prüfungsrechnung arbeitet mit den ausdrücklich angegebenen Werten. Die reale Laufzeit einer USV kann niedriger ausfallen, weil Wechselrichterverluste, Eigenverbrauch, Entladerate, Temperatur, Alterung und die Abschaltspannung des Batteriesystems wirken. Für eine reale Auslegung ist deshalb die Laufzeitkurve des konkreten Herstellermodells maßgeblich.',
      ], formulas: [
        { label: 'Abschätzung mit angegebenem Wirkungsgrad', formula: 't ≈ Enutzbar × η / P', example: ['Nur verwenden, wenn η gegeben ist oder ausdrücklich angenommen werden soll.'] },
      ] },
      { heading: 'Typische Fehler in Prüfungsaufgaben', bullets: [
        'mAh und Ah beziehungsweise mA und A innerhalb einer Formel vermischen.',
        '30 Prozent Reserve als × 0,30 statt als × 1,30 berechnen.',
        'Den Faktor 1 W = 1,65 VA umdrehen.',
        'Watt und VA ohne Aufgabenannahme gleichsetzen.',
        'Bei 35 Prozent Restladung mit 35 statt mit 65 Prozent nutzbarer Energie rechnen.',
        'Stunden nicht in Minuten umrechnen: Stundenwert × 60 ergibt Minuten.',
        'Bei einer Auswahl nur auf VA achten und die geforderte USV-Klasse oder Wattgrenze übersehen.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Für die USV-Auswahl werden zunächst alle Wirkleistungen addiert, danach die Reserve aufgeschlagen und anschließend mit dem in der Aufgabe genannten Leistungsfaktor oder Umrechnungsfaktor in VA umgerechnet. Der häufig verwendete Prüfungswert 1 W = 1,65 VA wird nur dann eingesetzt, wenn er vorgegeben ist.',
        'Für die Autonomiezeit werden Ladungsmenge oder Batterieenergie und die geforderte Restladung berücksichtigt. Prüfungsaufgaben liefern idealisierte Ergebnisse; reale Anlagen werden zusätzlich mit Herstellerkurven sowie Watt- und VA-Grenzen geprüft.',
      ] },
    ],
    notes: [
      'Die drei Aufgaben der Unterlage wurden vollständig übernommen und als nachvollziehbare Rechenwege mit Lösungen ausgearbeitet.',
      'Veraltete Betriebssystemversionen wurden aus dem Serverbeispiel entfernt, weil sie für den Rechenweg keine Bedeutung besitzen.',
      'Die widersprüchlichen pauschalen Umrechnungen der Ausgangsunterlage wurden durch die physikalischen Formeln und den vom Nutzer genannten IHK-Prüfungsfaktor 1 W = 1,65 VA ersetzt.',
      'Die Laufzeitberechnung wurde um Energie in Wh, Restladung, Reihen- und Parallelschaltung sowie die Abgrenzung zur realen Herstellerlaufzeit ergänzt.',
    ],
    sources: [
      { label: 'IEC 62040-3:2021 - Leistungs- und Prüfanforderungen für USV', url: 'https://webstore.iec.ch/en/publication/60140' },
      { label: 'Eaton: UPS and Power Management Fundamentals Handbook', url: 'https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-ups-fundamentals-handbook-en-us-2025.pdf' },
      { label: 'Eaton: Battery Handbook - Batteriegrundlagen und Laufzeitfaktoren', url: 'https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/services-resources/Eaton-Battery-Handbook-BAT11LTA.pdf' },
    ],
  },
  '13-software-06-pseudocode': {
    reviewedOn: '28. Juli 2026',
    intro: 'Pseudocode beschreibt einen Algorithmus unabhängig von einer konkreten Programmiersprache. Er verbindet verständliche Sprache mit klaren Kontrollstrukturen und macht dadurch sichtbar, in welcher Reihenfolge Daten eingelesen, verarbeitet, geprüft und ausgegeben werden.',
    sections: [
      { heading: 'Was Pseudocode ist', paragraphs: [
        'Ein Algorithmus ist eine endliche und eindeutig beschriebene Folge von Schritten, die aus gegebenen Eingaben ein gewünschtes Ergebnis erzeugt. Pseudocode stellt diese Schritte strukturiert dar, ohne die exakte Syntax von Python, Java, C# oder einer anderen Programmiersprache vorauszusetzen.',
        'Pseudocode ist nicht direkt ausführbar und besitzt keine weltweit verbindliche Schreibweise. Innerhalb eines Dokuments sollte die gewählte Notation jedoch konsequent verwendet werden. Ein Leser muss Bedingungen, Schleifen, Ein- und Ausgaben sowie Anfang und Ende eines Blocks eindeutig erkennen können.',
      ], bullets: [
        'Abstrakter als ein ausführbares Programm, aber strukturierter als eine rein umgangssprachliche Beschreibung.',
        'Geeignet, um Algorithmen zu planen, zu prüfen, im Team zu besprechen und später in eine Programmiersprache zu übertragen.',
        'Hilft dabei, die Programmlogik von Syntaxdetails, Bibliotheken und Entwicklungsumgebungen zu trennen.',
        'Kann Implementierungsprobleme verdecken, wenn Datentypen, Fehlerfälle, Schnittstellen oder Randbedingungen zu ungenau beschrieben werden.',
      ] },
      { heading: 'Grundlegende Bausteine', table: {
        headers: ['Baustein', 'Beispiel', 'Bedeutung'],
        rows: [
          ['Start und Ende', 'START ... ENDE', 'Begrenzt den gesamten Algorithmus oder einen benannten Teilalgorithmus.'],
          ['Zuweisung', 'summe ← 0', 'Speichert einen Wert in einer Variablen. Der Pfeil vermeidet die Verwechslung mit einem Vergleich.'],
          ['Eingabe', 'EINGABE zahl', 'Übernimmt einen Wert von einem Menschen, einer Datei, einem Sensor oder einem anderen System.'],
          ['Ausgabe', 'AUSGABE summe', 'Gibt ein Ergebnis aus oder übergibt es an ein anderes System.'],
          ['Bedingung', 'WENN ... DANN ... SONST', 'Führt abhängig von einer Aussage unterschiedliche Anweisungen aus.'],
          ['Kopfgesteuerte Schleife', 'SOLANGE bedingung', 'Prüft vor jedem Durchlauf; der Schleifenrumpf kann daher auch keinmal ausgeführt werden.'],
          ['Zählschleife', 'FÜR i ← 1 BIS 10', 'Wiederholt Anweisungen für einen festgelegten Wertebereich.'],
          ['Teilalgorithmus', 'ALGORITHMUS name(...)', 'Kapselt eine wiederverwendbare Aufgabe mit Eingaben und gegebenenfalls einem Rückgabewert.'],
        ],
      } },
      { heading: 'Lesbare Notation verwenden', bullets: [
        'Anweisungen in der tatsächlichen Ausführungsreihenfolge notieren.',
        'Zusammengehörige Blöcke einrücken und mit einem eindeutigen Ende kennzeichnen.',
        'Sprechende Variablennamen wie summe, anzahl oder maximum verwenden.',
        'Ein- und Ausgaben sowie Vorbedingungen ausdrücklich benennen.',
        'Vergleiche und Zuweisungen optisch unterscheiden, beispielsweise = für den Vergleich und ← für die Zuweisung.',
        'Nur so detailliert werden, wie es zum Verständnis und zur eindeutigen Umsetzung nötig ist.',
      ] },
      { heading: 'Beispiel 1: Summe der Zahlen von 1 bis 10', paragraphs: [
        'Die Variable summe beginnt mit 0. Die Zählvariable i beginnt mit 1. Solange i höchstens 10 ist, wird i zur bisherigen Summe addiert und danach um 1 erhöht. Nach dem letzten Durchlauf wird das Ergebnis ausgegeben.',
      ], codeBlocks: [
        { label: 'Pseudocode', code: 'START\n  summe ← 0\n  i ← 1\n\n  SOLANGE i ≤ 10 DANN\n    summe ← summe + i\n    i ← i + 1\n  ENDE SOLANGE\n\n  AUSGABE summe\nENDE' },
      ], table: {
        headers: ['Zeitpunkt', 'i', 'summe'],
        rows: [
          ['Initialisierung', '1', '0'],
          ['nach Durchlauf 1', '2', '1'],
          ['nach Durchlauf 2', '3', '3'],
          ['nach Durchlauf 3', '4', '6'],
          ['...', '...', '...'],
          ['nach Durchlauf 10', '11', '55'],
        ],
      } },
      { heading: 'Warum die Schleife endet', paragraphs: [
        'Die Schleifenbedingung lautet i ≤ 10. Innerhalb jedes Durchlaufs wird i um 1 erhöht. Nach dem zehnten Durchlauf besitzt i den Wert 11; die Bedingung ist falsch und der Ablauf wird hinter der Schleife fortgesetzt. Ohne die Anweisung i ← i + 1 würde eine Endlosschleife entstehen.',
      ] },
      { heading: 'Beispiel 2: Größtes Element eines Arrays finden', paragraphs: [
        'Das erste Arrayelement dient als bisheriges Maximum. Danach werden alle weiteren Elemente nacheinander verglichen. Ist ein Wert größer, ersetzt er das bisherige Maximum. Die ursprüngliche Darstellung setzt mindestens ein Element voraus; deshalb wird der leere Eingabefall hier ausdrücklich behandelt.',
      ], codeBlocks: [
        { label: 'Algorithmus FindeMaximum', code: 'ALGORITHMUS FindeMaximum(A, n)\n  EINGABE Array A mit n Elementen\n\n  WENN n = 0 DANN\n    FEHLER "Array ist leer"\n  ENDE WENN\n\n  maximum ← A[0]\n\n  FÜR i ← 1 BIS n - 1\n    WENN A[i] > maximum DANN\n      maximum ← A[i]\n    ENDE WENN\n  ENDE FÜR\n\n  RÜCKGABE maximum\nENDE ALGORITHMUS' },
      ] },
      { heading: 'Ablauf der Maximumsuche', timeline: [
        { label: 'Eingabe prüfen', text: 'Ein leeres Array besitzt kein größtes Element und wird als Fehlerfall behandelt.' },
        { label: 'Startwert festlegen', text: 'maximum erhält den Wert A[0]. Dadurch funktioniert der Algorithmus auch mit ausschließlich negativen Zahlen.' },
        { label: 'Restliche Werte vergleichen', text: 'Die Schleife beginnt bei Index 1, weil A[0] bereits als Startwert verwendet wurde.' },
        { label: 'Maximum aktualisieren', text: 'Nur ein größerer Wert ersetzt das bisher gespeicherte Maximum.' },
        { label: 'Ergebnis zurückgeben', text: 'Nach dem letzten Vergleich enthält maximum das größte Element.' },
      ] },
      { heading: 'Vom Pseudocode zum Programm', table: {
        headers: ['Pseudocode', 'Bei der Implementierung zu klären'],
        rows: [
          ['EINGABE zahl', 'Eingabequelle, erlaubtes Format und Reaktion auf ungültige Werte.'],
          ['AUSGABE ergebnis', 'Konsole, grafische Oberfläche, Datei, Netzwerkantwort oder Rückgabewert.'],
          ['Array A', 'Datentyp der Elemente, Indexbeginn, Speicherstruktur und möglicher leerer Wert.'],
          ['FEHLER', 'Exception, Fehlercode, Meldung oder kontrollierter Programmabbruch.'],
          ['Zahlenoperation', 'Wertebereich, Datentyp, Rundung und möglicher Überlauf.'],
        ],
      }, paragraphs: [
        'Die genaue Syntax entsteht erst bei der Übertragung in eine Programmiersprache. Der Pseudocode bleibt dabei die fachliche Beschreibung des Ablaufs. Er ist besonders nützlich, wenn mehrere Lösungswege verglichen oder Anforderungen mit Personen besprochen werden, die nicht dieselbe Programmiersprache verwenden.',
      ] },
      { heading: 'Pseudocode überprüfen', bullets: [
        'Sind Eingaben, Ausgaben und das gewünschte Ergebnis benannt?',
        'Sind alle Variablen vor ihrer ersten Verwendung initialisiert?',
        'Sind Bedingungen eindeutig wahr oder falsch auswertbar?',
        'Verändert jede Schleife die Werte, von denen ihre Abbruchbedingung abhängt?',
        'Sind leere Eingaben, Grenzwerte und ungültige Werte berücksichtigt?',
        'Lässt sich der Ablauf mit einem kleinen Beispiel Schritt für Schritt nachvollziehen?',
        'Ist die Beschreibung unabhängig von unnötigen Syntaxdetails einer Programmiersprache?',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Pseudocode macht Algorithmen verständlich, bevor ausführbarer Quellcode entsteht. Eine gute Darstellung benennt Ein- und Ausgaben, nutzt klare Zuweisungen, Bedingungen und Schleifen und zeigt Blockgrenzen durch Einrückung und Endmarkierungen.',
        'Die Summenbildung zeigt Initialisierung, Wiederholung und Ausgabe. Die Maximumsuche ergänzt Arrayzugriff, Vergleich, Aktualisierung und Rückgabe. Beide Beispiele lassen sich anschließend in unterschiedliche Programmiersprachen übertragen.',
      ] },
    ],
    notes: [
      'Die Definition, Einsatzmöglichkeiten und das vollständige Summenbeispiel aus 10.3 wurden übernommen.',
      'Die kompakte Einordnung und die Maximumsuche aus 15.5 wurden vollständig eingearbeitet.',
      'Die Notation wurde vereinheitlicht und zur besseren Lesbarkeit um Einrückungen, Blockenden und den Zuweisungspfeil ergänzt.',
      'Für die Maximumsuche wurde der zuvor nicht behandelte Fall eines leeren Arrays ergänzt.',
      'Veraltete oder sprachabhängige Darstellungsdetails wurden durch eine sprachunabhängige, weiterhin prüfungstaugliche Beschreibung ersetzt.',
    ],
    sources: [
      { label: 'NIST Dictionary of Algorithms and Data Structures: Algorithmus', url: 'https://www.nist.gov/dads/HTML/algorithm.html' },
    ],
  },
  '13-software-15-1-software-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Software umfasst Programme und die zugehörigen Bestandteile, die ein Computersystem steuern oder eine fachliche Aufgabe lösen. Sie bildet die veränderbare logische Ebene eines IT-Systems und arbeitet über Betriebssystem, Treiber und Firmware mit der Hardware zusammen.',
    sections: [
      { heading: 'Was Software ist', paragraphs: [
        'Der Ausdruck Software wird häufig als Gegenbegriff zu Hardware verwendet. Hardware bezeichnet die physischen Bestandteile eines Systems; Software beschreibt unter anderem ausführbare Programme, Bibliotheken, Konfigurationen und je nach Betrachtung auch die zugehörige Dokumentation und betriebsnotwendige Daten.',
        'ISO/IEC/IEEE 24765 stellt ein gemeinsames Vokabular für System- und Softwareentwicklung bereit. In der Praxis hängt die genaue Abgrenzung vom Kontext ab: Eine Firmware ist Software, wird wegen ihrer engen Bindung an ein Gerät aber oft gesondert betrachtet.',
      ], table: {
        headers: ['Bestandteil', 'Einordnung', 'Beispiel'],
        rows: [
          ['Programm', 'Ausführbare Anweisungen zur Verarbeitung von Eingaben und Zuständen', 'Textverarbeitung, Webserver oder Backup-Programm'],
          ['Bibliothek oder Laufzeitumgebung', 'Stellt wiederverwendbare Funktionen für andere Programme bereit', 'Systembibliothek, .NET- oder Java-Laufzeitumgebung'],
          ['Konfiguration', 'Legt das Verhalten einer Software fest', 'Konfigurationsdatei, Richtlinie oder Umgebungsvariable'],
          ['Dokumentation', 'Beschreibt Installation, Bedienung, Schnittstellen und Betrieb', 'Administratorhandbuch oder API-Dokumentation'],
          ['Daten', 'Werden von Software verarbeitet, sind aber nicht automatisch selbst Software', 'Dokument, Datenbankinhalt, Bild oder Messwert'],
        ],
      } },
      { heading: 'Softwarearten im Überblick', table: {
        headers: ['Kategorie', 'Aufgabe', 'Beispiele'],
        rows: [
          ['Anwendungssoftware', 'Unterstützt Menschen oder Organisationen bei einer konkreten fachlichen Aufgabe', 'Office, Browser, Warenwirtschaft, Kommunikation, Grafik und Medien'],
          ['Betriebssystem', 'Verwaltet Hardware-Ressourcen und stellt grundlegende Dienste für Programme bereit', 'Windows, Linux-Distributionen, macOS, Android und iOS/iPadOS'],
          ['System- und Hilfsprogramm', 'Verwaltet, schützt, diagnostiziert oder wartet ein System', 'Backup, Monitoring, Datenträgerverwaltung, Endpoint-Schutz und Archivierung'],
          ['Entwicklungssoftware', 'Unterstützt Entwurf, Implementierung, Test und Bereitstellung', 'Editor, IDE, Compiler, Debugger, Versionsverwaltung und Build-Werkzeug'],
          ['Schadsoftware', 'Führt unerwünschte oder schädliche Funktionen aus', 'Virus, Wurm, Trojaner, Ransomware, Spyware oder Bot'],
        ],
      }, paragraphs: [
        'Die Grenzen sind nicht immer scharf. Ein Datenbankmanagementsystem kann beispielsweise Infrastruktur für Anwendungen, Serverdienst und Entwicklungsplattform zugleich sein. Entscheidend ist die Funktion im betrachteten System.',
      ] },
      { heading: 'Anwendungssoftware: Büro, Web und Kommunikation', table: {
        headers: ['Einsatzgebiet', 'Heutige und weiterhin relevante Beispiele', 'Historische Einordnung'],
        rows: [
          ['Büroanwendungen', 'Microsoft 365 beziehungsweise Office sowie LibreOffice; Apache OpenOffice existiert ebenfalls', 'Microsoft Works und StarOffice wurden eingestellt.'],
          ['Webbrowser', 'Microsoft Edge, Mozilla Firefox, Google Chrome, Apple Safari und Opera', 'Internet Explorer ist als eigenständige Desktop-Anwendung außer Betrieb; IE-Modus in Edge dient nur der Kompatibilität mit Altanwendungen.'],
          ['E-Mail und Groupware', 'Microsoft Outlook, Mozilla Thunderbird, Apple Mail sowie webbasierte Dienste', 'Windows Live Mail und Opera Mail wurden eingestellt; Pegasus Mail, The Bat! und SeaMonkey sind eher spezialisierte beziehungsweise weniger verbreitete Angebote.'],
          ['Kommunikation', 'Chat, Videokonferenz, Kollaboration und soziale Plattformen', 'Die Funktion verteilt sich heute häufig auf Web-, Desktop- und Mobilanwendungen.'],
          ['Warenwirtschaft und Fachverfahren', 'ERP-, CRM-, Ticket-, Lern- und Branchenlösungen', 'Diese Anwendungen können lokal, als Client-Server-System oder als SaaS betrieben werden.'],
        ],
      } },
      { heading: 'Anwendungssoftware: Grafik, 3D, Audio und Video', table: {
        headers: ['Bereich', 'Beispiele und Einordnung'],
        rows: [
          ['Bildbearbeitung und Grafik', 'Microsoft Paint, Adobe Photoshop, CorelDRAW, GIMP und PaintShop Pro decken vom einfachen Zeichnen bis zur professionellen Pixel- und Vektorbearbeitung unterschiedliche Aufgaben ab.'],
          ['3D-Modellierung und CAD', 'Autodesk Maya und 3ds Max, Cinema 4D, Blender sowie CAD-Systeme für Konstruktion und Bauplanung. trueSpace ist ein historisches, eingestelltes Produkt.'],
          ['Medienwiedergabe', 'Betriebssystemeigene Medienplayer, VLC, Kodi als Nachfolger von XBMC und Winamp sind Beispiele für lokale Wiedergabe; Streaming findet oft im Browser oder in Apps statt.'],
          ['Audio- und Videobearbeitung', 'WaveLab, Reason, Adobe Premiere Pro, Pinnacle Studio sowie MAGIX Video Pro X und Movie Studio. Windows Movie Maker ist ein historisches, eingestelltes Beispiel.'],
        ],
      } },
      { heading: 'Datenbanksysteme', paragraphs: [
        'Ein Datenbankmanagementsystem, kurz DBMS, speichert und verwaltet strukturierte Daten und stellt Abfrage-, Änderungs-, Rechte-, Sicherungs- und Transaktionsfunktionen bereit. Eine Datenbank ist der verwaltete Datenbestand; das DBMS ist die Software, die damit arbeitet.',
      ], table: {
        headers: ['Gruppe', 'Beispiele'],
        rows: [
          ['Relationale Server-DBMS', 'MySQL, Oracle Database, Microsoft SQL Server und PostgreSQL'],
          ['Desktop- und Low-Code-nahe Systeme', 'Microsoft Access und Claris FileMaker'],
          ['Historische Produkte', 'Lotus-Datenbankprodukte und Microsoft Visual FoxPro besitzen heute hauptsächlich Bedeutung in bestehenden Altsystemen.'],
        ],
      } },
      { heading: 'Entwicklungssoftware und Webentwicklung', paragraphs: [
        'Eine integrierte Entwicklungsumgebung, IDE, verbindet typischerweise Editor, Projektverwaltung, Build-Funktionen, Debugger und Erweiterungen. Daneben werden einzelne Werkzeuge wie Versionsverwaltung, Compiler, Paketmanager, Testframeworks und Containerwerkzeuge kombiniert.',
      ], table: {
        headers: ['Werkzeugart', 'Beispiele und heutige Bedeutung'],
        rows: [
          ['Editor und IDE', 'Visual Studio, Visual Studio Code, JetBrains-IDEs und weitere sprach- oder plattformspezifische Umgebungen'],
          ['Webentwicklung', 'Quelltexteditor, Browser-Entwicklerwerkzeuge, Versionsverwaltung, Paketmanager, Build-Systeme und lokale Testumgebungen'],
          ['Visuelle Webwerkzeuge', 'Adobe Dreamweaver ist weiterhin ein Beispiel; Microsoft FrontPage und Serif WebPlus sind eingestellt. „Adobe Creator“ ist keine eindeutige heutige Produktbezeichnung.'],
        ],
      } },
      { heading: 'System- und Hilfsprogramme', bullets: [
        'Datensicherung und Wiederherstellung',
        'Monitoring, Protokollanalyse und Diagnose',
        'Archivierung, Komprimierung und Dateiverwaltung',
        'Datenträger-, Partitions- und Speicherverwaltung',
        'Paketverwaltung, Aktualisierung und Softwareinventarisierung',
        'Endpoint-Schutz, Malware-Erkennung und Host-Firewall',
      ], paragraphs: [
        'Bekannte Anbieter von Endpoint-Schutz sind unter anderem Microsoft, ESET, Sophos, G DATA, Avast, AVG, Norton, McAfee und Kaspersky. Eine Produktliste sagt jedoch nichts über Eignung, Datenschutz, Verwaltungsfunktionen oder aktuellen Schutz aus; diese Eigenschaften müssen anhand der jeweiligen Anforderungen geprüft werden.',
        'Eine Personal Firewall kontrolliert Netzwerkverkehr auf einem einzelnen Endgerät. Moderne Betriebssysteme bringen eine Host-Firewall mit. Produkte wie ZoneAlarm oder Comodo sowie das eingestellte Outpost sind Beispiele aus der Entwicklung dieses Marktsegments. Eine Firewall ersetzt weder Updates noch Malware-Schutz, Rechtekonzept oder Netzsegmentierung.',
      ] },
      { heading: 'Schadsoftware kompakt', table: {
        headers: ['Art', 'Kennzeichen'],
        rows: [
          ['Virus', 'Hängt sich an Dateien oder andere Wirte und verbreitet sich bei deren Ausführung.'],
          ['Wurm', 'Verbreitet sich selbstständig, häufig über Netzwerke oder ausgenutzte Schwachstellen.'],
          ['Trojaner', 'Tarnt sich als nützliche oder harmlose Software und führt unerwünschte Funktionen aus.'],
          ['Ransomware', 'Verschlüsselt oder sperrt Daten und Systeme und verbindet dies typischerweise mit einer Erpressung.'],
          ['Spyware', 'Sammelt Informationen über Systeme oder Benutzer ohne ausreichende Zustimmung.'],
          ['Bot oder Backdoor', 'Ermöglicht Fernsteuerung beziehungsweise einen verdeckten Zugang zu einem kompromittierten System.'],
        ],
      }, paragraphs: [
        'Schadsoftware ist Software, aber keine reguläre Schicht eines Systems. Sie kann unterschiedliche Schichten und Anwendungen angreifen. Das eigene Kapitel zur Schadsoftware behandelt Infektionswege, Schutzmaßnahmen und Vorfallsbehandlung ausführlicher.',
      ] },
      { heading: 'Betriebssystemfamilien', table: {
        headers: ['Einsatzbereich', 'Beispiele', 'Einordnung'],
        rows: [
          ['Desktop und Notebook', 'Windows 11, macOS und Linux-Distributionen', 'Windows 10 erreichte am 14. Oktober 2025 das reguläre Supportende; Sondereditionen und kostenpflichtige Programme können abweichende Fristen besitzen.'],
          ['Server', 'Windows Server, Linux-Distributionen, BSD- und kommerzielle UNIX-Systeme', 'Auswahl und Version richten sich nach Support, Anwendungen, Hardware, Betriebsmodell und Sicherheitsanforderungen.'],
          ['Smartphone und Tablet', 'Android, iOS und iPadOS', 'Windows Mobile und Symbian sind historische Plattformen ohne heutige allgemeine Marktrolle.'],
          ['Historische Windows-Clients', 'Windows NT, 2000, XP, Vista, 7, 8 und frühere Windows-10-Versionen', 'Diese Bezeichnungen sind für Altgeräte und Migrationen relevant, aber kein geeigneter Standard für neue Systeme.'],
          ['Historische und spezielle UNIX-Namen', 'HP-UX, Solaris, SCO UNIX und FreeBSD', 'FreeBSD ist ein BSD-System und kein klassisches kommerzielles UNIX; andere Plattformen werden vor allem in spezialisierten Bestandsumgebungen eingesetzt.'],
        ],
      } },
      { heading: 'Software im Schichtenmodell', image: {
        src: '/images/hardware/software/software-schichten.svg',
        alt: 'Schichtenmodell aus Benutzer, Anwendungssoftware, Systemdiensten, Betriebssystem, Treibern, Firmware und Hardware',
        caption: 'Das Modell zeigt typische Abhängigkeiten. In konkreten Systemen können Schichten zusammenfallen, umgangen oder über Netzwerkgrenzen verteilt sein.',
      }, paragraphs: [
        'Anwendungssoftware nutzt Dienste des Betriebssystems und weiterer Laufzeit- oder Systemkomponenten. Das Betriebssystem verwaltet Prozesse, Speicher, Dateien, Benutzerrechte und Gerätezugriffe. Treiber übersetzen Betriebssystemanforderungen für konkrete Hardware; Firmware läuft besonders hardwarenah direkt auf Geräten oder eingebetteten Controllern.',
      ] },
      { heading: 'Nutzungsrechte und Lizenzmodelle', table: {
        headers: ['Begriff', 'Was er aussagt', 'Was zusätzlich geprüft werden muss'],
        rows: [
          ['Proprietäre Software', 'Nutzung wird durch den Rechteinhaber und einen Lizenzvertrag geregelt; der Quellcode ist gewöhnlich nicht offen.', 'Lizenzumfang, Geräte oder Benutzer, Laufzeit, Übertragbarkeit und erlaubte Nutzung'],
          ['Freeware', 'Software wird ohne Kaufpreis angeboten.', 'Kostenlos bedeutet nicht automatisch Open Source oder freie Änderung und Weitergabe.'],
          ['Shareware oder Testversion', 'Zeitlich oder funktional eingeschränkte Erprobung vor dem Erwerb.', 'Testdauer, Funktionsgrenzen und Bedingungen nach Ablauf'],
          ['Open Source', 'Quellcode und Nutzungsrechte werden unter einer Lizenz bereitgestellt, die die Open-Source-Kriterien erfüllt.', 'Konkrete Lizenzpflichten, Hinweise, Weitergabe, Änderungen und mögliche Copyleft-Wirkung'],
          ['Public Domain beziehungsweise Gemeinfreiheit', 'Soweit rechtlich wirksam, bestehen keine ausschließlichen urheberrechtlichen Nutzungsbeschränkungen.', 'Rechtsordnung, Marken, Patente, Haftung und Herkunft'],
          ['Abonnement oder SaaS', 'Nutzungsrecht und Dienst werden regelmäßig bezahlt beziehungsweise online bereitgestellt.', 'Datenstandort, Export, Verfügbarkeit, Vertragsende, Konten und Abhängigkeit vom Anbieter'],
        ],
      }, paragraphs: [
        '„Kommerziell“ und „Open Source“ sind keine Gegensätze: Open-Source-Software darf verkauft und kommerziell eingesetzt werden, sofern die jeweilige Lizenz eingehalten wird. Maßgeblich ist stets der konkrete Lizenztext. SPDX-Kennungen helfen, Softwarelizenzen eindeutig zu benennen.',
      ] },
      { heading: 'Technische und betriebliche Merkmale', table: {
        headers: ['Prüffrage', 'Heutige Einordnung'],
        rows: [
          ['Ist eine Installation erforderlich?', 'Möglich sind klassische Installation, portable Anwendung, App-Store, Webanwendung, Container oder zentral bereitgestellte virtuelle Anwendung.'],
          ['An welches Betriebssystem ist die Software gebunden?', 'Native Programme können plattformspezifisch sein; Web- und Laufzeitumgebungen können Portabilität erhöhen, beseitigen Abhängigkeiten aber nicht vollständig.'],
          ['Einzelplatz oder Netzwerk?', 'Zusätzlich sind Client-Server, Mehrbenutzerbetrieb, Cloud/SaaS, Offlinefähigkeit und Synchronisation zu betrachten.'],
          ['Ein- oder Mehrkernprozessor?', 'Moderne Betriebssysteme verteilen Prozesse und Threads. Eine Anwendung profitiert nur dann stark von mehreren Kernen, wenn ihre Arbeit parallelisiert werden kann.'],
          ['32 oder 64 Bit?', 'Anwendung, Betriebssystem, Prozessorarchitektur, Treiber und Erweiterungen müssen kompatibel sein. 64-Bit-Systeme sind heute üblich; 32-Bit-Software bleibt teilweise in Altsystemen relevant.'],
          ['Wie wird die Software betrieben?', 'Supportzeitraum, Updates, Identitäten, Berechtigungen, Protokollierung, Backup, Datenschutz und Abhängigkeiten gehören zur Bewertung.'],
        ],
      } },
      { heading: 'Software kontrolliert installieren', timeline: [
        { label: '1. Bedarf und Freigabe prüfen', text: 'Zweck, Lizenz, Systemanforderungen, Abhängigkeiten und betriebliche Freigabe klären.' },
        { label: '2. Vertrauenswürdige Quelle wählen', text: 'Herstellerseite, freigegebenes Repository, Paketmanager oder verwalteten App-Store verwenden.' },
        { label: '3. Paket prüfen', text: 'Herausgeber, digitale Signatur, Version und falls vorgesehen Prüfsumme kontrollieren.' },
        { label: '4. Installation planen', text: 'Testsystem, Sicherung oder Snapshot, Wartungsfenster, Benutzer- oder Systeminstallation und benötigte Rechte festlegen.' },
        { label: '5. Optionen bewusst wählen', text: 'Zielpfad, Komponenten, Dienste, Autostart, Dateizuordnungen und zusätzliche Angebote prüfen.' },
        { label: '6. Funktion und Sicherheit testen', text: 'Start, Kernfunktionen, Updates, Protokolle, Netzwerkzugriffe und Zusammenspiel mit Schutzsystemen kontrollieren.' },
        { label: '7. Dokumentieren', text: 'Version, Lizenz, Installationsquelle, Verantwortlichkeit, Konfiguration und Wiederherstellungsweg erfassen.' },
      ] },
      { heading: 'Software sauber deinstallieren', paragraphs: [
        'Software wird über den vorgesehenen Paketmanager, App-Store, die Betriebssystemverwaltung oder den Hersteller-Deinstaller entfernt. Das bloße Löschen des Programmordners kann Dienste, Treiber, Registry-Einträge, Paketinformationen, gemeinsam genutzte Bibliotheken und Benutzerdaten zurücklassen.',
      ], bullets: [
        'Vorher klären, ob Konfigurationen, Schlüssel oder Nutzdaten gesichert beziehungsweise exportiert werden müssen.',
        'Abhängige Dienste und Benutzer informieren oder kontrolliert stoppen.',
        'Vorgesehenen Deinstallationsweg verwenden und erforderlichen Neustart durchführen.',
        'Verbliebene Daten nur nach Prüfung von Zweck, Aufbewahrung und Zuständigkeit entfernen.',
        'Inventar, Lizenzen, Dokumentation und Monitoring anschließend aktualisieren.',
      ] },
      { heading: 'Praxisbeispiel in einer Test-VM', paragraphs: [
        'Eine Installation wie Notepad++ kann in einer virtuellen Testmaschine nachvollzogen werden: Snapshot erstellen, Installationsquelle und Signatur prüfen, Optionen dokumentieren, Anwendung starten und aktualisieren, anschließend über die Betriebssystemverwaltung deinstallieren und den Zustand kontrollieren. Die VM verhindert nicht automatisch Schadwirkungen, erleichtert aber eine reproduzierbare und rücksetzbare Übungsumgebung.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Software reicht von Anwendungen über Betriebssysteme, Treiber, Firmware und Hilfsprogramme bis zu Entwicklungswerkzeugen. Daten gehören zum Betrieb, sind aber nicht automatisch selbst Programme. Kategorien überschneiden sich und werden deshalb nach ihrer Funktion im konkreten System beurteilt.',
        'Bei Auswahl und Betrieb zählen Lizenz, Support, Updates, Sicherheit, Datenhaltung und Abhängigkeiten. Installation und Entfernung erfolgen kontrolliert.',
      ] },
    ],
    notes: [
      'Alle Kategorien, Funktionsmerkmale, Produktgruppen, das Schichtenmodell sowie Installation und Deinstallation wurden übernommen.',
      'Eingestellte Produkte wurden nicht entfernt, sondern als historische Beispiele gekennzeichnet und um heutige Alternativen ergänzt.',
      'Die veraltete Betriebssystemübersicht wurde um aktuelle Familien, Supportstatus und die Trennung von Linux, BSD und kommerziellem UNIX ergänzt.',
      'Freeware, Shareware, Open Source, proprietäre Software, SaaS und Lizenzpflichten wurden voneinander abgegrenzt.',
      'Das Schichtenmodell wurde fachlich erweitert; Schadsoftware wird nicht mehr fälschlich als reguläre Systemschicht dargestellt.',
      'Installation und Deinstallation berücksichtigen nun Paketmanager, Signaturen, Testsysteme, Dokumentation, Updates und zurückbleibende Daten.',
    ],
    sources: [
      { label: 'ISO/IEC/IEEE 24765:2017 - Systems and software engineering vocabulary', url: 'https://www.iso.org/standard/71952.html' },
      { label: 'Open Source Initiative: The Open Source Definition', url: 'https://opensource.org/osd' },
      { label: 'SPDX: Standardisierte Kennungen für Softwarelizenzen', url: 'https://spdx.org/licenses/' },
      { label: 'Microsoft: Windows 10 erreichte am 14. Oktober 2025 das Supportende', url: 'https://learn.microsoft.com/en-gb/lifecycle/announcements/windows-10-end-of-support' },
      { label: 'Microsoft: Supportende der Internet-Explorer-11-Desktopanwendung', url: 'https://learn.microsoft.com/en-us/lifecycle/announcements/internet-explorer-11-end-of-support-windows-10' },
      { label: 'Microsoft: Anwendungen und Programme ordnungsgemäß deinstallieren', url: 'https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98' },
    ],
  },
  '13-software-15-2-schulung-betriebssysteme-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Ein Betriebssystem vermittelt zwischen Anwendungen, Benutzern und Hardware. Es verwaltet Prozessorzeit, Arbeitsspeicher, Geräte, Dateien, Identitäten und Zugriffsrechte und stellt dafür einheitliche Dienste und Schnittstellen bereit.',
    sections: [
      { heading: 'Betriebssystem als Vermittler und Ressourcenmanager', paragraphs: [
        'Hardware stellt Rechenleistung, Speicher und Ein-/Ausgabefunktionen bereit. Anwendungen sollen diese Komponenten nicht jeweils auf eigene Weise direkt steuern müssen. Das Betriebssystem abstrahiert die konkrete Hardware und bietet beispielsweise Prozesse, Dateien, Netzwerkverbindungen und grafische Ausgaben als nutzbare Konzepte an.',
        'Gleichzeitig verteilt und schützt das Betriebssystem gemeinsam genutzte Ressourcen. Es entscheidet unter anderem, welcher Thread Prozessorzeit erhält, welche Speicherbereiche ein Prozess verwenden darf und welcher Benutzer auf eine Datei zugreifen kann. Damit ist es sowohl erweiterte Maschine als auch Ressourcenmanager.',
      ], table: {
        headers: ['Aufgabenbereich', 'Typische Leistungen'],
        rows: [
          ['Prozesse und Threads', 'Programme starten und beenden, Ausführung planen, Zustände verwalten und Kommunikation ermöglichen'],
          ['Speicher', 'Virtuelle Adressräume, Seitentabellen, Schutz, Zuteilung, Freigabe und Auslagerung verwalten'],
          ['Geräte und Ein-/Ausgabe', 'Treiber ansprechen, Interrupts behandeln, Zugriffe puffern und Geräte gemeinsam nutzbar machen'],
          ['Dateien und Datenträger', 'Dateisysteme, Verzeichnisse, Metadaten, Berechtigungen, Cache und Mounts verwalten'],
          ['Identitäten und Schutz', 'Benutzer, Gruppen, Rechte, Isolation, Authentisierung und Sicherheitsrichtlinien umsetzen'],
          ['Netzwerk und Dienste', 'Protokollstacks, Sockets, Namensauflösung und Systemdienste bereitstellen'],
          ['Fehler und Betrieb', 'Ereignisse protokollieren, Fehler behandeln, Zeit verwalten und Systemzustände überwachen'],
        ],
      } },
      { heading: 'Kernel, Systemdienste und Benutzeroberfläche', paragraphs: [
        'Der Kernel ist der privilegierte Kern des Betriebssystems. Er verwaltet grundlegende Ressourcen und kontrolliert den Zugang zur Hardware. Darüber laufen Systemdienste, Bibliotheken, Kommandozeilen und grafische Oberflächen. Die genaue Grenze hängt vom betrachteten Produkt ab.',
        'Eine Shell oder grafische Oberfläche ist daher nicht pauschal „kein Bestandteil des Betriebssystems“. Sie läuft zwar üblicherweise nicht im Kernelmodus, kann aber zur ausgelieferten Betriebssystemumgebung gehören und deren Bedienoberfläche bilden. Kernel und vollständige Betriebssystemdistribution sind unterschiedliche Betrachtungsebenen.',
      ] },
      { heading: 'Benutzermodus und Kernelmodus', paragraphs: [
        'Anwendungen laufen normalerweise im Benutzermodus mit eingeschränkten Rechten und voneinander getrennten virtuellen Adressräumen. Für privilegierte Aufgaben rufen sie über definierte Systemaufrufe Dienste des Kernels auf. Ein fehlerhaftes Benutzerprogramm soll dadurch nicht beliebig auf fremden Speicher oder Hardware zugreifen können.',
        'Kernelcode besitzt weitreichende Rechte. Ein Fehler in einem Kernelmodul oder Treiber kann deshalb das gesamte System beeinträchtigen. Der Wechsel zwischen Benutzer- und Kernelmodus erfolgt kontrolliert, etwa durch einen Systemaufruf, einen Interrupt oder eine Ausnahme.',
      ], table: {
        headers: ['x86-Privilegstufe', 'Heutige typische Nutzung'],
        rows: [
          ['Ring 0', 'Kernel und besonders privilegierte Kernelkomponenten'],
          ['Ring 1 und Ring 2', 'Von verbreiteten Desktop- und Serverbetriebssystemen meist nicht für die normale Trennung genutzt'],
          ['Ring 3', 'Anwendungen und viele Systemdienste im Benutzermodus'],
          ['Virtualisierung', 'Verwendet zusätzliche Prozessorfunktionen und Betriebsarten; die vereinfachte Bezeichnung „Ring -1“ ist kein regulärer x86-Schutzring.'],
        ],
      } },
      { heading: 'Prozesse, Threads, Scheduler und Dispatcher', paragraphs: [
        'Ein Prozess umfasst einen laufenden Programmkontext mit eigenem virtuellen Adressraum und zugeordneten Ressourcen. Ein Thread ist ein ausführbarer Ablauf innerhalb eines Prozesses. Mehrere Threads desselben Prozesses teilen typischerweise Code und Daten, besitzen aber unter anderem eigene Registerzustände und Stacks.',
        'Der Scheduler wählt anhand einer Strategie den nächsten ausführbaren Thread aus. Der Dispatcher setzt die Auswahl technisch um, indem er den Ausführungskontext wechselt. Bei präemptivem Multitasking kann das Betriebssystem einen laufenden Thread unterbrechen; kooperatives Multitasking ist auf freiwillige Abgabe angewiesen. Nebenläufigkeit bedeutet überlappende Fortschritte, Parallelität die tatsächlich gleichzeitige Ausführung auf mehreren Recheneinheiten.',
      ] },
      { heading: 'Kommunikation zwischen Prozessen', paragraphs: [
        'Getrennte Prozesse benötigen kontrollierte Mechanismen zur Interprozesskommunikation, kurz IPC. Welcher Mechanismus passt, hängt unter anderem von Datenmenge, Richtung, Lebensdauer, Sicherheitsgrenze und der Frage ab, ob die Kommunikation lokal oder über ein Netzwerk erfolgt.',
      ], table: {
        headers: ['IPC-Mechanismus', 'Typischer Einsatz'],
        rows: [
          ['Pipe', 'Gerichteter Datenstrom zwischen Prozessen, häufig in Kommandozeilenketten'],
          ['Socket', 'Lokale oder netzwerkfähige Kommunikation mit klaren Endpunkten'],
          ['Shared Memory', 'Hoher Datendurchsatz über gemeinsam abgebildeten Speicher; Synchronisation ist zusätzlich nötig'],
          ['Message Queue', 'Strukturierte Nachrichten mit Entkopplung von Sender und Empfänger'],
          ['Signal oder Ereignis', 'Kompakte Benachrichtigung über einen Zustandswechsel'],
        ],
      } },
      { heading: 'Virtueller Speicher', paragraphs: [
        'Virtueller Speicher gibt jedem Prozess einen eigenen logischen Adressraum. Seitentabellen ordnen virtuelle Seiten physischen Speicherrahmen oder anderen Zuständen zu. Das ermöglicht Isolation, Schutzrechte, gemeinsam genutzte Bibliotheken, speicherabgebildete Dateien und bedarfsgesteuertes Laden.',
        'Ist Arbeitsspeicher knapp, kann das Betriebssystem wenig benötigte Seiten verwerfen oder in einen Swap-Bereich auslagern. Bei erneutem Zugriff werden sie wieder eingelesen. Dabei werden nicht pauschal vollständige Prozesse verschoben. Intensive Auslagerung verursacht hohe Latenz und ersetzt keine angemessene RAM-Ausstattung.',
      ] },
      { heading: 'Kernelarchitekturen im Vergleich', image: {
        src: '/images/hardware/software/kernelarchitekturen.svg',
        alt: 'Vergleich von Mikrokernel, modular-monolithischem Kernel und Hybridkernel mit Benutzer- und Kernelmodus',
        caption: 'Die Begriffe beschreiben Architekturprinzipien. Reale Betriebssysteme kombinieren diese Bausteine und lassen sich nicht immer eindeutig einer einzigen Klasse zuordnen.',
      }, table: {
        headers: ['Architektur', 'Grundidee', 'Stärken', 'Grenzen'],
        rows: [
          ['Mikrokernel', 'Nur grundlegende Mechanismen verbleiben im Kernel; viele Dienste laufen als getrennte Prozesse.', 'Kleine privilegierte Basis, Isolation, Austauschbarkeit und klare Zuständigkeiten', 'Zusätzliche Nachrichtenwechsel und Kontextwechsel können Entwurf und Leistung beeinflussen.'],
          ['Monolithischer Kernel', 'Viele Betriebssystemdienste wie Dateisysteme, Netzwerk und Treiber laufen im gemeinsamen Kerneladressraum.', 'Direkte Zusammenarbeit und häufig geringe Kommunikationskosten', 'Fehler in privilegierten Komponenten können das Gesamtsystem treffen.'],
          ['Modular-monolithischer Kernel', 'Monolithischer Kern mit dynamisch ladbaren beziehungsweise entladbaren Modulen.', 'Flexibel erweiterbar, ohne alle Komponenten dauerhaft einzubinden', 'Geladene Module bleiben privilegierter Kernelcode und sind keine vollständige Fehlerisolation.'],
          ['Hybridkernel', 'Praktische Mischung aus monolithischen und mikrokernelartigen Ideen.', 'Produktbezogene Balance aus Leistung, Kompatibilität und Struktur', 'Begriff und Grenze sind nicht einheitlich definiert.'],
        ],
      } },
      { heading: 'Der Mikrokernel genauer betrachtet', paragraphs: [
        'Ein Mikrokernel beschränkt den privilegierten Kern auf grundlegende Mechanismen wie Scheduling, Interprozesskommunikation, Interruptbehandlung und Teile der Adressraumverwaltung. Dateisysteme, Gerätetreiber oder Netzwerkdienste können als getrennte Prozesse im Benutzermodus ausgeführt werden.',
        'Stürzt ein ausgelagerter Dienst ab, kann er unter geeigneten Bedingungen neu gestartet werden, ohne zwangsläufig den gesamten Kernel zu beenden. Diese Trennung verbessert die Analyse und kann die Vertrauensbasis verkleinern. Sie garantiert jedoch keine Fehlerfreiheit: Abhängigkeiten, IPC, Synchronisation und Wiederherstellung müssen sorgfältig entworfen werden.',
      ] },
      { heading: 'Monolithische und modulare Kernel', paragraphs: [
        'Bei einem monolithischen Kernel arbeiten zentrale Dienste im selben privilegierten Adressraum. Linux ist ein modular-monolithischer Kernel: Funktionen und Treiber können als Kernelmodule organisiert und häufig zur Laufzeit geladen werden. Dadurch muss nicht jede unterstützte Komponente fest in das Kernelabbild eingebaut sein.',
        'Module verbessern Erweiterbarkeit und Wartbarkeit, stellen aber keine Schutzgrenze wie ein separater Benutzerprozess dar. Fehlerhafter Modulcode kann weiterhin Kernelzustand beschädigen oder einen Systemabsturz auslösen. Linux kann ausgewählte Dateisysteme über FUSE im Benutzermodus betreiben; dies ergänzt die Kernelarchitektur, macht den Kernel aber nicht zum Mikrokernel.',
      ] },
      { heading: 'Hybridkernel richtig einordnen', paragraphs: [
        'Windows-NT-basierte Systeme und Apples XNU-Kernel werden häufig als Hybridkernel bezeichnet. Sie verbinden unterschiedliche Architekturideen und behalten aus Leistungs-, Kompatibilitäts- oder Produktgründen zahlreiche Dienste im Kernelmodus. Die Einordnung ist eine vereinfachte Beschreibung und kein normiertes Gütesiegel.',
      ] },
      { heading: 'Linux: VFS, Dateisysteme und Speicherpfad', image: {
        src: '/images/hardware/software/linux-vfs-speicherpfad.svg',
        alt: 'Linux-Dateizugriff vom Prozess über Systemaufrufe und VFS zu lokalen, virtuellen und Netzwerkdateisystemen',
        caption: 'Das Virtual File System stellt gemeinsame Objekte und Operationen bereit. Die jeweilige Dateisystemimplementierung setzt diese für lokale Geräte, virtuelle Daten oder entfernte Server um.',
      }, paragraphs: [
        'Das Virtual File System, kurz VFS, bildet im Linux-Kernel eine gemeinsame Schnittstelle für unterschiedliche Dateisysteme. Ein konkreter Dateisystemtreiber muss die passenden Operationen implementieren. VFS bedeutet daher nicht, dass jedes beliebige Format ohne Unterstützung automatisch gelesen werden kann.',
      ], table: {
        headers: ['Gruppe', 'Beispiele und Zweck'],
        rows: [
          ['Lokale Dateisysteme', 'ext4, XFS und Btrfs speichern Dateien und Metadaten auf lokalen oder blockbasiert bereitgestellten Datenträgern.'],
          ['Historische ext-Varianten', 'ext2 besitzt kein Journal; ext3 ergänzte Journaling und wurde weitgehend von ext4 abgelöst.'],
          ['Pseudo-Dateisysteme', 'procfs, sysfs und tmpfs stellen Prozess-, Geräte-, Kernel- oder flüchtige Speicherinformationen über das Dateisystemmodell bereit.'],
          ['Netzwerkdateisysteme', 'NFS und SMB-Clients binden entfernte Freigaben ein; der Datentransport läuft über den Netzwerkstack.'],
          ['Swap', 'Swap-Partitionen oder Swap-Dateien stellen Auslagerungsraum für Speicherseiten bereit und sind kein normales Verzeichnisdateisystem.'],
        ],
      } },
      { heading: 'Windows: I/O-Manager, Dateisysteme und Speicherpfad', image: {
        src: '/images/hardware/software/windows-io-speicherpfad.svg',
        alt: 'Windows-Dateizugriff von einer Anwendung über Win32-API, I/O-Manager und Treiber zu lokalem Speicher oder einem SMB-Dateiserver',
        caption: 'Der Windows-I/O-Manager stellt den Kernelkomponenten ein gemeinsames I/O-Modell bereit. Anforderungen laufen als geschichtete Vorgänge durch die jeweils beteiligten Datei-, Filter-, Volume-, Speicher- oder Netzwerktreiber.',
      }, paragraphs: [
        'Eine Windows-Anwendung verwendet normalerweise eine dokumentierte Programmierschnittstelle wie die Win32-API. Beim Öffnen einer Datei entsteht ein Handle auf ein vom Kernel verwaltetes Dateiobjekt. Nach dem Übergang in den Kernelmodus koordiniert der I/O-Manager die Anforderung und leitet sie an die zuständigen Treiber weiter.',
        'Windows verwendet dafür gestapelte Treiber. Ein I/O Request Packet, kurz IRP, enthält die Anforderung und passende Stackpositionen für die beteiligten Treiber. Die Grafik zeigt das Grundprinzip; Cache-Manager, Speicherverwaltung, Sicherheitsprüfung und weitere Komponenten können ebenfalls beteiligt sein.',
      ], table: {
        headers: ['Windows-Komponente', 'Aufgabe im vereinfachten Dateipfad'],
        rows: [
          ['Win32-API und Systembibliotheken', 'Stellen Anwendungen Funktionen für Dateien und Geräte bereit und führen zur passenden Systemdienstschnittstelle.'],
          ['I/O-Manager', 'Erzeugt beziehungsweise verwaltet Dateiobjekte und I/O-Anforderungen und leitet sie durch den passenden Treiberstapel.'],
          ['Dateisystemtreiber', 'Setzt Datei- und Verzeichnisoperationen für ein Format wie NTFS, ReFS, FAT oder exFAT um.'],
          ['Dateisystem-Minifilter', 'Kann Dateioperationen beobachten, prüfen oder verändern, beispielsweise für Malware-Schutz oder Verschlüsselung.'],
          ['Volume- und Speichertreiber', 'Führen lokale Anforderungen über logische Volumes, Geräteklassen, Controller und Busse zum Datenträger.'],
          ['SMB-Redirector und Netzwerkstack', 'Leiten den Zugriff auf eine entfernte Windows-Freigabe über das Netzwerk zu einem SMB-Dateiserver.'],
        ],
      } },
      { heading: 'Linux: Ein gemeinsamer Verzeichnisbaum', paragraphs: [
        'Linux ordnet erreichbare Dateisysteme in einen einzigen Verzeichnisbaum mit dem Wurzelverzeichnis / ein. Weitere lokale Datenträger, Netzwerkfreigaben oder virtuelle Dateisysteme werden an Mountpoints eingehängt. Laufwerksbuchstaben wie unter Windows sind dafür nicht erforderlich.',
        'Ein absoluter Pfad beginnt bei /, beispielsweise /home/azubi/notizen.txt. Ein relativer Pfad wird vom aktuellen Arbeitsverzeichnis aus ausgewertet. Dateinamen benötigen unter Linux keine Erweiterung; Erweiterungen bleiben dennoch nützliche Konventionen für Menschen und Anwendungen. Groß- und Kleinschreibung wird von verbreiteten Linux-Dateisystemen unterschieden.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Das Betriebssystem abstrahiert Hardware, verwaltet Ressourcen und schützt Prozesse gegeneinander. Systemaufrufe verbinden Anwendungen im Benutzermodus mit privilegierten Kernelaufgaben. Scheduler, Speicherverwaltung, Treiber, IPC und Dateisysteme bilden zentrale Bausteine.',
        'Mikrokernel, monolithische, modulare und hybride Kernel setzen unterschiedliche Schwerpunkte. Linux verbindet einen modular-monolithischen Kernel mit VFS und einem durch Mounts aufgebauten Verzeichnisbaum. Windows koordiniert Datei- und Gerätezugriffe über den I/O-Manager und geschichtete Treiberstapel; lokale Dateisysteme und SMB-Zugriffe folgen dabei unterschiedlichen Pfaden.',
      ] },
    ],
    notes: [
      'Die Definition des Betriebssystems als erweiterte Maschine und Ressourcenmanager sowie alle behandelten Kernelarchitekturen wurden übernommen und ausformuliert.',
      'Die pauschale Aussage, Benutzeroberflächen seien kein Bestandteil eines Betriebssystems, wurde durch die Trennung von Kernel und vollständiger Betriebssystemumgebung ersetzt.',
      'Die vier x86-Ringe wurden modern eingeordnet: Verbreitete Systeme nutzen hauptsächlich Ring 0 und Ring 3; Virtualisierung wurde nicht als regulärer „Ring -1“ dargestellt.',
      'Scheduler und Dispatcher wurden fachlich getrennt; Interprozesskommunikation wurde über Pipes hinaus um Sockets, Shared Memory, Nachrichten und Ereignisse ergänzt.',
      'Virtueller Speicher und Swap wurden seitenorientiert erklärt. Die missverständliche Darstellung als einfache RAM-Erweiterung beziehungsweise Verschieben vollständiger Prozesse wurde korrigiert.',
      'Linux-Module wurden nicht als Schutz vor Kernelabstürzen dargestellt. VFS, lokale Dateisysteme, Pseudo-Dateisysteme, NFS, Swap und der Mountbaum wurden voneinander abgegrenzt.',
      'Als Gegenstück zum Linux-VFS-Pfad wurde der Windows-Dateizugriff über Win32-API, I/O-Manager, IRPs, gestapelte Treiber, lokale Dateisysteme und SMB ergänzt.',
    ],
    sources: [
      { label: 'Microsoft Learn: User Mode und Kernel Mode', url: 'https://learn.microsoft.com/en-nz/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode' },
      { label: 'Microsoft Learn: Was ist ein Treiber?', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-' },
      { label: 'Linux Kernel Documentation: Virtual File System', url: 'https://www.kernel.org/doc/html/latest/filesystems/vfs.html' },
      { label: 'Microsoft Learn: Überblick über das Windows-I/O-Modell', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/overview-of-the-windows-i-o-model' },
      { label: 'Microsoft Learn: I/O Stack Locations und geschichtete Treiber', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/i-o-stack-locations' },
      { label: 'Microsoft Learn: Dateisystem-Minifilter', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/about-file-system-filter-drivers' },
    ],
  },
  '13-software-15-3-schulung-virtualisierung-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Virtualisierung trennt die logische Nutzung einer Ressource von ihrer physischen Ausführung. Je nach Ebene werden Datenträgerbereiche, Netze, vollständige Computersysteme oder einzelne Anwendungsumgebungen logisch voneinander getrennt und kontrolliert bereitgestellt.',
    sections: [
      { heading: 'Virtualisierung ist ein Sammelbegriff', paragraphs: [
        'Der Begriff bezeichnet verschiedene Techniken mit einer gemeinsamen Grundidee: Eine physische Ressource wird abstrahiert, aufgeteilt, zusammengefasst oder in einer standardisierten Form bereitgestellt. Die technischen Eigenschaften unterscheiden sich jedoch stark. Eine Partition ist keine virtuelle Maschine, ein VLAN kein Hypervisor und ein Container kein vollständiges Gastbetriebssystem.',
      ], image: {
        src: '/images/hardware/software/virtualisierung-ressourcen.svg',
        alt: 'Vergleich logischer Ressourcentrennung durch Partitionierung, VLAN sowie virtuelle Maschinen und Container',
        caption: 'Speicher-, Netzwerk- und Rechenvirtualisierung arbeiten auf unterschiedlichen Ebenen. Aus einer ähnlichen Grundidee folgt nicht dieselbe Isolation oder Verwaltungstechnik.',
      } },
      { heading: 'Partitionierung als logische Speicheraufteilung', paragraphs: [
        'Eine Partition beschreibt einen zusammenhängend adressierbaren Bereich eines Datenträgers. Betriebssysteme können darin ein Dateisystem, Auslagerungsraum, Startdaten oder Wiederherstellungsdaten ablegen. Partitionierung strukturiert Speicher, erzeugt aber keine Fehler- oder Sicherheitsisolation wie eine eigenständige virtuelle Maschine.',
        'Die Begriffe primär, erweitert und logisch gehören zum MBR-Partitionsschema. MBR stellt vier Einträge in seiner primären Partitionstabelle bereit. Einer davon kann auf eine erweiterte Partition verweisen, in der weitere logische Laufwerke beschrieben werden. GPT verwendet dieses Konstrukt nicht und ist auf heutigen UEFI-Systemen der übliche Ansatz.',
      ], table: {
        headers: ['Aspekt', 'Heutige Einordnung'],
        rows: [
          ['Windows', 'Volumes können Laufwerksbuchstaben oder NTFS-Verzeichnissen als Bereitstellungspunkte zugeordnet werden. Nicht jede Partition benötigt einen Buchstaben.'],
          ['Linux', 'Gerätenamen hängen von Gerätetyp und Treiber ab, etwa /dev/sda1 oder /dev/nvme0n1p1. Partitionen werden an Verzeichnissen eingehängt.'],
          ['Bootfähigkeit', 'Nicht die Bezeichnung „primär“ allein entscheidet. Firmwaremodus, Partitionsschema, EFI-Systempartition beziehungsweise Bootcode und Bootkonfiguration müssen zusammenpassen.'],
          ['Gründe', 'Betriebssystemstart, Wiederherstellung, getrennte Dateisysteme, Verschlüsselungsgrenzen, Dual Boot und vereinfachte Verwaltung.'],
        ],
      } },
      { heading: 'Dateisysteme, Cluster und Partitionsgrößen', paragraphs: [
        'Ein Dateisystem ordnet Dateien, Verzeichnisse, Metadaten und freie Bereiche innerhalb eines Volumes. Die Zuordnungseinheit wird häufig Cluster oder Allocation Unit genannt. Eine Datei belegt mindestens eine solche Einheit; bei vielen kleinen Dateien kann dadurch ungenutzter Platz innerhalb der jeweils letzten Einheit entstehen.',
        'FAT16 und FAT32 besitzen historische Größen- und Funktionsgrenzen. Die konkrete Maximalgröße hängt von Sektor- und Clustergröße sowie Implementierung ab. Windows-Werkzeuge formatieren FAT32-Volumes standardmäßig nur bis 32 GB, obwohl das Format größere Volumes beschreiben kann. NTFS, ReFS, ext4, XFS und Btrfs sind Beispiele modernerer Dateisysteme für andere Einsatzbereiche. Partitionierung bleibt daher sinnvoll, aber nicht mehr primär als Umgehung alter FAT- oder Controllergrenzen.',
      ] },
      { heading: 'VLAN: logische Netze auf gemeinsamer Infrastruktur', paragraphs: [
        'Ein VLAN bildet eine eigene Layer-2-Broadcast-Domäne. Endgeräte in unterschiedlichen VLANs können dieselben physischen Switches und Leitungen verwenden, sind auf der Sicherungsschicht aber logisch getrennt. Kommunikation zwischen VLANs benötigt eine Routingfunktion, beispielsweise einen Router oder Layer-3-Switch.',
        'IEEE 802.1Q ergänzt bei getaggten Ethernet-Frames ein vier Byte großes Tag. Darin kennzeichnet die zwölf Bit große VLAN-ID das VLAN. Drei PCP-Bits können eine Verkehrsklasse beziehungsweise Priorität markieren; das ist nicht das IP-ToS-Feld. Ein Drop-Eligible-Bit kann die Verwerfungspräferenz signalisieren. Priorisierung kennzeichnet Verkehr, garantiert allein aber weder Bandbreite noch feste Verzögerung.',
      ], table: {
        headers: ['802.1Q-Feld', 'Breite', 'Bedeutung'],
        rows: [
          ['TPID', '16 Bit', 'Kennzeichnet das nachfolgende VLAN-Tag, häufig mit dem Wert 0x8100.'],
          ['PCP', '3 Bit', 'Ordnet Frames einer von acht Prioritätsklassen zu.'],
          ['DEI', '1 Bit', 'Kann eine erhöhte Verwerfungswahrscheinlichkeit bei Überlastung markieren.'],
          ['VLAN-ID', '12 Bit', 'Kennzeichnet die logische Broadcast-Domäne; nicht alle Werte sind für normale VLANs nutzbar.'],
        ],
      } },
      { heading: 'Beispiel: mehrere VLANs auf mehreren Switches', paragraphs: [
        'Endgeräte desselben VLANs können an unterschiedlichen Switches angeschlossen sein, wenn die Verbindung zwischen den Switches die benötigten VLANs transportiert. Access-Ports ordnen Endgeräte typischerweise einem VLAN zu; getaggte Verbindungen können mehrere VLANs führen.',
        'IP-Subnetze werden in der Praxis meist eindeutig VLANs zugeordnet. Switches leiten Frames innerhalb eines VLANs weiter. Soll ein Paket ein anderes IP-Subnetz beziehungsweise VLAN erreichen, übernimmt ein Router oder eine Layer-3-Funktion das Inter-VLAN-Routing. VLANs und Subnetze sind dennoch unterschiedliche Konzepte der Schichten 2 und 3.',
      ] },
      { heading: 'Virtuelle Maschinen', paragraphs: [
        'Eine virtuelle Maschine stellt einem Gastbetriebssystem virtuelle Prozessoren, Arbeitsspeicher, Firmware, Datenträger, Netzwerkkarten und weitere Geräte bereit. Der Hypervisor ordnet diese virtuellen Ressourcen physischen Ressourcen zu und kontrolliert privilegierte Zugriffe.',
        'Geräte können vollständig emuliert, paravirtualisiert oder direkt durchgereicht werden. Moderne paravirtualisierte Treiber und GPU-Virtualisierung beziehungsweise Passthrough ermöglichen deutlich mehr Leistung als frühere rein emulierte Geräte. Die Aussage, 3D- oder Videobearbeitung sei in VMs grundsätzlich zu langsam, ist deshalb nicht mehr allgemeingültig.',
      ] },
      { heading: 'Container und virtuelle Maschinen im Vergleich', image: {
        src: '/images/hardware/software/vm-container-vergleich.svg',
        alt: 'Schichtenvergleich einer virtuellen Maschine mit eigenem Gastkernel und eines Containers mit gemeinsamem Hostkernel',
        caption: 'Virtuelle Maschinen besitzen eigene Gastkernel. Container isolieren Prozesse und teilen sich grundsätzlich den Kernel der jeweiligen Containerplattform.',
      }, table: {
        headers: ['Merkmal', 'Virtuelle Maschine', 'Container'],
        rows: [
          ['Betriebssystemkern', 'Eigener Gastkernel je VM', 'Gemeinsamer Kernel der Containerplattform'],
          ['Start und Ressourcenbedarf', 'Meist höher, da ein vollständiges Gastbetriebssystem startet', 'Meist geringer und schneller, weil isolierte Prozesse gestartet werden'],
          ['Isolation', 'Hypervisorgrenze zwischen Gast und Host', 'Prozess-, Namespace-, Rechte- und Ressourcengrenzen innerhalb eines Kernels'],
          ['Betriebssystemwahl', 'Gastkernel kann sich vom Host unterscheiden, sofern Plattform und Hypervisor ihn unterstützen', 'Container benötigt einen zum gemeinsamen Kernel passenden Benutzerraum'],
          ['Typischer Einsatz', 'Altsysteme, unterschiedliche Betriebssysteme, starke Mandantentrennung, vollständige Server', 'Anwendungsbereitstellung, Microservices, CI/CD, skalierbare kurzlebige Workloads'],
        ],
      }, paragraphs: [
        'Container-Images sind schichtweise aufgebaute, unveränderliche Vorlagen; ein laufender Container erhält zusätzlich einen beschreibbaren Zustand. Konfigurationen, Volumes und Secrets werden getrennt verwaltet. Container sind keine automatisch sichere Sandbox: Kernel, Laufzeit, Rechte, Images, Netzwerke und eingebundene Hostpfade müssen geschützt werden.',
      ] },
      { heading: 'Hypervisor und Virtual Machine Monitor', paragraphs: [
        'Hypervisor und Virtual Machine Monitor, kurz VMM, werden häufig synonym verwendet. Der Hypervisor erstellt und verwaltet VMs, plant virtuelle CPUs ein, ordnet Speicher zu, virtualisiert Interrupts und Geräte und hält die Zustände der Gäste voneinander getrennt.',
        'Isolation verringert die gegenseitige Beeinflussung, garantiert aber keine Ausfallsicherheit. Ein Hostausfall, gemeinsamer Storagefehler, Konfigurationsfehler oder eine Schwachstelle im Hypervisor kann mehrere VMs betreffen. Hochverfügbarkeit erfordert zusätzliche Hosts, redundante Infrastruktur, Überwachung, Neustartmechanismen und getestete Wiederherstellung.',
      ] },
      { heading: 'Typ-1- und Typ-2-Hypervisor', image: {
        src: '/images/hardware/software/hypervisor-typen.svg',
        alt: 'Schichtenmodelle eines Typ-1-Hypervisors direkt auf Hardware und eines Typ-2-Hypervisors auf einem Hostbetriebssystem',
        caption: 'Typ 1 läuft direkt auf der Plattform; Typ 2 nutzt ein Hostbetriebssystem. Produktarchitekturen können intern komplexer sein als dieses Grundmodell.',
      }, table: {
        headers: ['Klasse', 'Typische Produkte und Einordnung'],
        rows: [
          ['Typ 1', 'Microsoft Hyper-V, VMware ESXi, Xen/Citrix Hypervisor und IBM PowerVM. KVM macht den Linux-Kernel zur Virtualisierungsbasis; Plattformen wie Proxmox VE kombinieren KVM mit Verwaltung und weiteren Diensten.'],
          ['Typ 2', 'Oracle VirtualBox, VMware Workstation, Parallels Desktop und ähnliche Arbeitsplatzlösungen laufen auf einem vorhandenen Hostbetriebssystem.'],
          ['Emulation und Beschleunigung', 'QEMU kann Hardware emulieren und wird unter Linux häufig mit KVM zur hardwarebeschleunigten Ausführung kombiniert. Es ist deshalb nicht pauschal nur einer Produktklasse zuzuordnen.'],
        ],
      } },
      { heading: 'Hardwareunterstützung', paragraphs: [
        'Intel VT-x beziehungsweise VMX und AMD-V beziehungsweise SVM stellen Prozessorbetriebsarten für die kontrollierte Ausführung von Gästen bereit. Der Hypervisor kann dadurch sensible Ereignisse gezielt behandeln, ohne Gastcode grundsätzlich vor jeder Ausführung umzuschreiben.',
        'Second Level Address Translation übersetzt Gastadressen effizient über eine zweite Tabellenebene. Intel nennt seine Umsetzung Extended Page Tables, AMD verwendet Nested Page Tables. Moderne Hypervisoren setzen diese Funktionen für zahlreiche Szenarien voraus. 64 Bit und mehrere Kerne sind nützlich, bilden aber nicht selbst die Virtualisierungsfunktion.',
      ], table: {
        headers: ['Funktion', 'Intel', 'AMD', 'Zweck'],
        rows: [
          ['CPU-Virtualisierung', 'VT-x / VMX', 'AMD-V / SVM', 'Kontrollierte Ausführung privilegierter Gastoperationen'],
          ['Zweite Adressübersetzung', 'EPT', 'NPT', 'Effiziente Übersetzung von Gastadressen in Hostspeicher'],
          ['I/O-Virtualisierung', 'VT-d', 'AMD-Vi / IOMMU', 'DMA-Remapping, Geräteisolation und Grundlage für Passthrough'],
        ],
      } },
      { heading: 'Virtuelle Geräte und Passthrough', paragraphs: [
        'Virtuelle Standardgeräte bieten hohe Kompatibilität, verursachen aber je nach Implementierung Zusatzaufwand. Paravirtualisierte Geräte teilen dem Gast mit, dass er virtualisiert läuft, und verwenden dafür optimierte Schnittstellen. Beispiele sind Virtio-Geräte in KVM/QEMU-Umgebungen.',
        'Beim PCIe-Passthrough wird ein physisches Gerät einer VM direkt zugeordnet. Eine IOMMU begrenzt dabei Speicherzugriffe des Geräts. Für teilbare Geräte existieren hersteller- und gerätespezifische Verfahren. Passthrough kann Leistung und Funktionsumfang verbessern, schränkt aber häufig Migration, Snapshots oder die gemeinsame Nutzung ein.',
      ] },
      { heading: 'Warum virtualisieren?', table: {
        headers: ['Ziel', 'Nutzen und notwendige Einschränkung'],
        rows: [
          ['Konsolidierung', 'Mehrere Systeme teilen Hardware; Überbelegung muss überwacht werden, damit CPU, RAM, Storage und Netzwerk nicht zum Engpass werden.'],
          ['Isolation', 'Unverträgliche oder unterschiedlich vertrauenswürdige Anwendungen werden getrennt; die Trennung ersetzt kein Patch- und Rechtekonzept.'],
          ['Entwicklung und Test', 'Reproduzierbare Umgebungen, Snapshots und mehrere Betriebssysteme erleichtern Tests. Snapshots sind kein vollständiges Backup.'],
          ['Altsysteme', 'Ältere Anwendungen können in einer kontrollierten Gastumgebung weiterlaufen; fehlender Herstellersupport und Sicherheitsrisiken bleiben bestehen.'],
          ['Bereitstellung', 'Vorlagen und Automatisierung beschleunigen neue Systeme und ermöglichen einheitliche Konfigurationen.'],
          ['Energie und Fläche', 'Konsolidierung kann Hardware, Strom und Platz sparen; zusätzliche Redundanz und Storage beeinflussen die Gesamtbilanz.'],
        ],
      } },
      { heading: 'Virtualisierung in Server- und Desktopumgebungen', paragraphs: [
        'Auf Servern gehören virtuelle Maschinen heute zum Standard. Sie bilden Cluster, private Clouds und viele Hostingangebote. Am Arbeitsplatz unterstützen sie Schulung, Softwaretests, isolierte Laborumgebungen, Betriebssystementwicklung und den kontrollierten Weiterbetrieb einzelner Altanwendungen.',
        'Eine VM schützt den Host nicht automatisch vor jeder Schadsoftware. Gemeinsame Zwischenablage, Ordnerfreigaben, Netzwerke, USB-Durchreichung, Managementschnittstellen und Hypervisorschwachstellen verbinden Gast und Umgebung. Für riskante Tests sind minimale Freigaben, getrennte Netze, aktuelle Software und ein definierter Rücksetzweg erforderlich.',
      ] },
      { heading: 'Betrieb im größeren Maßstab', timeline: [
        { label: 'Ressourcen planen', text: 'CPU, RAM, Storage-IOPS, Kapazität, Netzwerk und Reserven passend zur Last dimensionieren.' },
        { label: 'Vorlagen und Konfigurationen pflegen', text: 'Images, Baselines und automatisierte Bereitstellung versionieren und regelmäßig aktualisieren.' },
        { label: 'Überwachen', text: 'Auslastung, Latenz, Fehler, Kapazität, Zeitabweichung und Zustand der Gäste und Hosts beobachten.' },
        { label: 'Patchen', text: 'Hypervisor, Firmware, Management, Gastbetriebssysteme, Container-Images und Anwendungen kontrolliert aktualisieren.' },
        { label: 'Verfügbarkeit organisieren', text: 'Cluster, Live-Migration, redundante Netze und Storage sowie automatische Neustarts nach Anforderungen einsetzen.' },
        { label: 'Sichern und testen', text: 'Applikationskonsistente Backups, getrennte Kopien und regelmäßige Wiederherstellungstests vorsehen.' },
      ], paragraphs: [
        'Live-Migration kann eine laufende VM zwischen geeigneten Hosts verschieben und erleichtert Wartung und Lastverteilung. Sie ersetzt weder Hochverfügbarkeitsplanung noch Backup. Bei vielen VMs oder Containern werden Inventar, Identitäten, Netzsegmentierung, Protokollierung, Kostenkontrolle und Lebenszyklusmanagement zu zentralen Aufgaben.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Partitionen, VLANs, virtuelle Maschinen und Container abstrahieren Ressourcen auf unterschiedlichen Ebenen. MBR-Begriffe und 802.1Q-Tagging bleiben wichtig, müssen aber korrekt von moderner GPT-Partitionierung, IP-Routing und Prozessorvirtualisierung abgegrenzt werden.',
        'VMs besitzen eigene Gastkernel und werden durch einen Hypervisor verwaltet. Container teilen einen Kernel und starten meist schneller. Hardwareunterstützung, optimierte Treiber und IOMMUs ermöglichen heute leistungsfähige und flexible Systeme; Verfügbarkeit, Sicherheit, Backup und Betrieb entstehen trotzdem erst durch die gesamte Architektur.',
      ] },
    ],
    notes: [
      'Partitionierung, FAT- und Clusterbezug, VLAN, virtuelle Maschinen, Container, Hypervisor-Typen, Hardwareunterstützung und Anwendungsszenarien wurden vollständig übernommen.',
      'Die feste Zuordnung von sda1 bis sda4 zu primären, sda5 zur erweiterten und weiteren Nummern zu logischen Partitionen wurde entfernt; sie ist weder allgemein noch für GPT und NVMe zutreffend.',
      'VLAN wurde als Layer-2-Broadcast-Domäne eingeordnet. Routing zwischen VLANs und die PCP-Priorität im 802.1Q-Tag wurden von Switching und dem IP-ToS-Feld getrennt.',
      'Virtualisierung wird nicht mehr als Garantie für Ausfallsicherheit dargestellt. Host, Storage und Management bleiben gemeinsame Fehlerdomänen.',
      'Die pauschal geringe Grafik- und Medienleistung virtueller Maschinen wurde durch Emulation, paravirtualisierte Treiber, GPU-Virtualisierung und Passthrough differenziert.',
      'Historische Produktlisten wurden erhalten, wo sie das Prinzip erklären, aber um heutige Plattformen, Container-Images, KVM/QEMU, EPT/NPT und IOMMU ergänzt beziehungsweise als veraltet eingeordnet.',
      'Die frühere Prognose, virtuelle Computer seien selten, wurde ersetzt: VMs und Container sind heute reguläre Bausteine in Rechenzentren, Cloud-, Entwicklungs- und Schulungsumgebungen.',
    ],
    sources: [
      { label: 'Linux Kernel Documentation: KVM', url: 'https://www.kernel.org/doc/html/latest/virt/kvm/index.html' },
      { label: 'Docker Docs: Container und virtuelle Maschinen', url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/' },
      { label: 'Microsoft Learn: Hyper-V Funktionen und Begriffe', url: 'https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/features-terminology' },
      { label: 'Intel: Software Developer Manuals mit VMX und Intel VT', url: 'https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html' },
      { label: 'AMD: I/O Virtualization Technology Specification', url: 'https://www.amd.com/content/dam/amd/en/documents/processor-tech-docs/specifications/48882_IOMMU.pdf' },
    ],
  },
  '13-software-15-4-schadsoftware-pdf': {
    reviewedOn: '28. Juli 2026',
    intro: 'Schadsoftware oder Malware ist Software, die Systeme, Anwendungen oder Daten gezielt beeinträchtigt, ausspäht, manipuliert oder unbefugt nutzbar macht. Die Bezeichnungen beschreiben unterschiedliche Verbreitungswege, Tarnungen und Schadfunktionen; eine konkrete Malware kann mehrere Kategorien gleichzeitig erfüllen.',
    sections: [
      { heading: 'Malware als Sammelbegriff', paragraphs: [
        'Malware umfasst unter anderem Viren, Würmer, Trojaner, Ransomware, Spyware, Rootkits, Backdoors, Bots und unerwünschte Kryptominer. Phishing, Pharming, Hoaxes und andere Täuschungen sind dagegen Methoden oder Inhalte, die Malware verbreiten beziehungsweise Menschen zu schädlichen Handlungen bewegen können.',
        '„Antivirus“ ist ein historisch gewachsener Produktbegriff. Moderne Endpoint-Schutzlösungen kombinieren Signaturen, Verhaltensanalyse, Cloud-Reputation, Exploit-Schutz und häufig Endpoint Detection and Response, kurz EDR. Keine einzelne Technik erkennt jeden Angriff.',
      ] },
      { heading: 'Virus, Wurm und Trojaner unterscheiden', table: {
        headers: ['Kategorie', 'Kennzeichen', 'Typische Verbreitung'],
        rows: [
          ['Virus', 'Hängt sich an einen Wirt wie eine Datei, ein Dokument oder einen Bootbereich und wird bei dessen Ausführung aktiv.', 'Weitergabe infizierter Dateien, Wechselmedien, Downloads oder Dokumente'],
          ['Wurm', 'Kann sich selbstständig oder weitgehend automatisiert auf weitere Systeme kopieren.', 'Ausgenutzte Netzwerkdienste, E-Mail, Nachrichtenplattformen, Freigaben oder Zugangsdaten'],
          ['Trojaner', 'Tarnt sich als nützliche oder erwartete Software beziehungsweise wird zusammen mit ihr ausgeliefert.', 'Manipulierte Downloads, gefälschte Updates, Anhänge, Raubkopien oder Social Engineering'],
        ],
      }, paragraphs: [
        'Dateiviren verändern oder ergänzen ausführbare Dateien. Bootviren und Bootkits manipulieren startrelevante Bereiche. Makro- und Skriptviren bestehen nicht zwingend aus direkt ausführbarem Maschinencode: Sie nutzen die Makro- oder Skriptumgebung einer Anwendung.',
        'Historische E-Mail-Würmer wie ILOVEYOU benötigten eine Benutzeraktion am Anhang und verbreiteten sich anschließend über Adressbücher. Peer-to-Peer-, IRC- und Instant-Messaging-Würmer zeigen frühere Verbreitungswege. Heute stehen zusätzlich kompromittierte Konten, Cloudfreigaben, Lieferketten und ungepatchte internetfähige Dienste im Mittelpunkt.',
      ] },
      { heading: 'Rootkit und Bootkit', paragraphs: [
        'Ein Rootkit dient vor allem dazu, privilegierten Zugriff und andere Schadkomponenten zu verbergen oder dauerhaft verfügbar zu halten. Es kann Funktionen des Betriebssystems, Treiber, Kernelstrukturen oder Firmware beeinflussen. Rootkits treten deshalb häufig als Bestandteil eines größeren Angriffs auf.',
        'Ein Bootkit startet vor oder während des Betriebssystemstarts. Historische Varianten manipulierten den Master Boot Record; moderne Varianten können Bootloader, UEFI-Komponenten oder Firmware angreifen. Secure Boot und eine vertrauenswürdige Startkette erschweren solche Manipulationen, ersetzen aber keine Firmwareupdates und Überwachung.',
      ] },
      { heading: 'Ransomware und Datenerpressung', paragraphs: [
        'Ransomware verschlüsselt oder sperrt Daten und Systeme, um Lösegeld zu erpressen. Moderne Angriffe beginnen häufig lange vor der sichtbaren Verschlüsselung: Angreifer beschaffen Zugang, erweitern Rechte, erkunden das Netzwerk, stehlen Daten und beeinträchtigen Backups.',
        'Bei Double Extortion werden Daten zusätzlich entwendet und mit Veröffentlichung gedroht. Weitere Varianten setzen allein auf Datendiebstahl, Sabotage oder die Kontaktaufnahme mit Kunden und Partnern. Eine Bildschirmsperre wie bei historischen „BKA-“ oder „GEMA-Trojanern“ ist deshalb nur eine mögliche Erscheinungsform. Eine Zahlung garantiert weder Entschlüsselung noch Löschung gestohlener Daten.',
      ] },
      { heading: 'Spyware, Adware und Keylogger', table: {
        headers: ['Begriff', 'Einordnung'],
        rows: [
          ['Spyware', 'Sammelt ohne ausreichende Kenntnis oder Zustimmung Informationen über Benutzer, Geräte, Kommunikation oder Verhalten.'],
          ['Adware', 'Blendet Werbung ein oder verändert Browser- und Suchverhalten; nicht jede werbefinanzierte Software ist automatisch Schadsoftware.'],
          ['Keylogger', 'Zeichnet Tastatureingaben oder Eingabeereignisse auf, beispielsweise zum Diebstahl von Zugangsdaten.'],
          ['Stalkerware', 'Überwacht Personen verdeckt über Standort, Kommunikation oder Gerätezugriff und kann erheblichen persönlichen Schaden verursachen.'],
        ],
      }, paragraphs: [
        'Überwachungssoftware für Eltern, Unternehmen oder Administration ist nicht pauschal „legale Spyware“. Rechtmäßigkeit und Zulässigkeit hängen von Zweck, Transparenz, Einwilligung, Arbeitsrecht, Datenschutz, Mitbestimmung und Verhältnismäßigkeit ab. Verdeckte Überwachung kann rechtswidrig sein.',
      ] },
      { heading: 'Bots, Botnets und Backdoors', paragraphs: [
        'Ein Bot führt automatisiert Befehle aus. Wird ein kompromittiertes Gerät durch Angreifer kontrolliert, kann es Teil eines Botnets werden. Die Steuerung erfolgt über Command-and-Control-Infrastruktur, die zentral, verteilt oder über legitime Dienste verborgen sein kann.',
      ], table: {
        headers: ['Funktion', 'Mögliche Folgen'],
        rows: [
          ['DDoS', 'Viele Geräte erzeugen gleichzeitig Verkehr gegen ein Ziel und beeinträchtigen dessen Verfügbarkeit.'],
          ['Spam und Phishing', 'Kompromittierte Systeme oder Konten versenden massenhaft Nachrichten.'],
          ['Datendiebstahl', 'Module sammeln Dateien, Zugangsdaten, Browserdaten oder andere Informationen.'],
          ['Proxy und Weiterverkauf', 'Angreifer nutzen fremde IP-Adressen, vermieten Botnetzleistung oder verkaufen den Systemzugang.'],
          ['Backdoor', 'Ein verdeckter Zugangsmechanismus umgeht den vorgesehenen Anmelde- oder Administrationsweg.'],
        ],
      } },
      { heading: 'Phishing und Pharming', paragraphs: [
        'Phishing versucht Menschen über gefälschte oder missbräuchlich verwendete E-Mails, Nachrichten, Webseiten, QR-Codes oder Anrufe zur Preisgabe von Daten, Freigabe einer Anmeldung oder Ausführung schädlicher Inhalte zu bewegen. Spear-Phishing richtet sich gezielt gegen ausgewählte Personen oder Organisationen.',
        'Pharming leitet Benutzer trotz eingegebener oder erwarteter Adresse auf eine manipulierte Zielseite um, beispielsweise durch veränderte DNS-Antworten, Routerkonfigurationen oder lokale Namensauflösung. Transportverschlüsselung, Zertifikatsprüfung, sichere DNS- und Routerkonfiguration sowie phishingresistente Mehrfaktorverfahren erschweren solche Angriffe.',
      ] },
      { heading: 'Kryptominer und Ressourcenmissbrauch', paragraphs: [
        'Ein unerwünschter Kryptominer verwendet CPU-, GPU-, Arbeitsspeicher- oder Cloudressourcen ohne Berechtigung zum Berechnen kryptografischer Aufgaben. Hinweise können dauerhaft hohe Auslastung, ungewöhnlicher Energieverbrauch, Lüfteraktivität, Kostenanstieg oder unbekannte Prozesse und Container sein.',
        'Auch legitime Mining-Software wird zur Schadsoftware, wenn sie heimlich installiert, über kompromittierte Konten betrieben oder gegen vereinbarte Nutzungsregeln eingesetzt wird. In Cloudumgebungen können gestohlene Zugangsdaten innerhalb kurzer Zeit hohe Kosten verursachen.',
      ] },
      { heading: 'Fileless Malware und Living off the Land', paragraphs: [
        '„Fileless“ bedeutet nicht, dass ein Angriff niemals Dateien verwendet oder nach einem Neustart keine Spuren hinterlässt. Gemeint ist meist, dass wesentliche Teile im Arbeitsspeicher laufen oder vorhandene Systemwerkzeuge, Skriptumgebungen, Registrybereiche, Verwaltungsfunktionen und legitime Cloud-Dienste missbraucht werden.',
        'Signaturbasierte Dateiprüfung allein reicht dafür nicht. Verhaltensanalyse, Skript- und Speicherprüfung, AMSI, EDR, zentrale Protokolle sowie die Überwachung ungewöhnlicher Prozessketten und Netzwerkverbindungen können solche Angriffe sichtbar machen. Persistenz und Command-and-Control hinterlassen häufig weiterhin auswertbare Artefakte.',
      ] },
      { heading: 'Hoax, Scareware und Rogueware', table: {
        headers: ['Begriff', 'Wirkungsweise', 'Richtige Reaktion'],
        rows: [
          ['Hoax', 'Falschmeldung, die häufig zum Weiterleiten, Warnen oder zu schädlichen Handlungen auffordert.', 'Nicht weiterleiten; Quelle, Datum und Behauptung über vertrauenswürdige Stellen prüfen.'],
          ['Scareware', 'Erzeugt mit alarmierenden Meldungen Angst und drängt zu Download, Anruf oder Zahlung.', 'Fenster nicht bedienen; Anwendung oder Browser kontrolliert schließen und System prüfen.'],
          ['Rogueware', 'Gibt sich als Schutz- oder Reparaturprogramm aus und verlangt Geld oder installiert weitere Schadsoftware.', 'Keine Zahlung oder Installation; nur freigegebene Werkzeuge und vertrauenswürdige Bezugsquellen verwenden.'],
        ],
      }, paragraphs: [
        'Ein Hoax ist normalerweise kein ausführbares Schadprogramm, kann aber reale Schäden verursachen, wenn Menschen Anweisungen befolgen, Dateien löschen, Zugangsdaten preisgeben oder Warnmeldungen massenhaft verbreiten.',
      ] },
      { heading: 'Angriffskette und Schutzpunkte', image: {
        src: '/images/hardware/software/malware-angriffskette.svg',
        alt: 'Vereinfachte Malware-Angriffskette von Zugang und Ausführung bis zu Ausbreitung, Steuerung und Auswirkung mit Schutzmaßnahmen',
        caption: 'Angriffe verlaufen nicht immer linear. Schutzmaßnahmen an mehreren Stellen können den Zugang verhindern, Ausführung erkennen, Ausbreitung begrenzen und die Wiederherstellung ermöglichen.',
      } },
      { heading: 'Technische und organisatorische Schutzmaßnahmen', bullets: [
        'Betriebssysteme, Anwendungen, Browser, Firmware und öffentlich erreichbare Dienste zeitnah aktualisieren.',
        'Phishingresistente Mehrfaktor-Authentisierung einsetzen und administrative Konten von normalen Benutzerkonten trennen.',
        'Nur notwendige Rechte vergeben; Makros, Skripte, Anwendungssteuerung und lokale Administratorrechte nach Bedarf begrenzen.',
        'E-Mail-, Web-, DNS- und Dateifilter mit Endpoint-Schutz und EDR kombinieren.',
        'Netze segmentieren, unnötige Dienste abschalten und Verwaltungszugänge besonders schützen.',
        'Zentrale, manipulationsgeschützte Protokolle und Warnungen für Konten, Endpunkte, Netzwerk und Cloud einrichten.',
        'Backups getrennt, unveränderlich oder offline aufbewahren und die Wiederherstellung regelmäßig testen.',
        'Beschäftigte darin schulen, verdächtige Vorgänge früh und ohne Angst vor Schuldzuweisung zu melden.',
      ] },
      { heading: 'Verdacht auf Malware: richtig reagieren', timeline: [
        { label: '1. Melden und koordinieren', text: 'Vorgesehenen Meldeweg und Incident-Response-Plan nutzen; nicht unkoordiniert experimentieren.' },
        { label: '2. Ausbreitung eindämmen', text: 'Betroffene Systeme kontrolliert vom Netzwerk isolieren und kritische Dienste priorisieren.' },
        { label: '3. Beweise erhalten', text: 'Protokolle, Speicherinhalte, Systemabbilder und flüchtige Informationen nach Zuständigkeit sichern. Ausschalten kann Beweise vernichten.' },
        { label: '4. Umfang bestimmen', text: 'Betroffene Geräte, Konten, Daten, Zugangsweg, Persistenz und mögliche Seitwärtsbewegung untersuchen.' },
        { label: '5. Ursache beseitigen', text: 'Schwachstellen schließen, kompromittierte Konten sperren, Persistenz entfernen und erforderliche Schlüssel oder Kennwörter erneuern.' },
        { label: '6. Sicher wiederherstellen', text: 'Systeme bevorzugt aus vertrauenswürdigen Abbildern neu aufbauen und geprüfte Daten auf einem sauberen Netz zurückspielen.' },
        { label: '7. Nachbereiten', text: 'Überwachung fortsetzen, Meldepflichten prüfen, Erkenntnisse dokumentieren und Schutzmaßnahmen verbessern.' },
      ], paragraphs: [
        'Bei Ransomware sollten betroffene Systeme zuerst isoliert werden. Ein sofortiges Ausschalten ist nur dann die beste Notmaßnahme, wenn eine Trennung vom Netzwerk nicht möglich ist und weiterer Schaden droht; andernfalls können wichtige flüchtige Spuren verloren gehen. Wiederherstellung beginnt erst, wenn Zugangsweg und Persistenz ausreichend verstanden und beseitigt sind.',
      ] },
      { heading: 'Zusammenfassung', paragraphs: [
        'Malwarekategorien überschneiden sich: Ein Trojaner kann eine Backdoor installieren, ein Rootkit kann sie verbergen und das kompromittierte System kann anschließend als Bot, Kryptominer oder Ausgangspunkt für Ransomware dienen. Phishing, Pharming und Täuschungsmeldungen unterstützen Angriffe, sind aber nicht automatisch selbst Malware.',
        'Wirksamer Schutz entsteht aus mehreren Ebenen: sichere Konfiguration, Updates, Identitätsschutz, minimale Rechte, Filter, EDR, Segmentierung, Protokollierung, getrennte Backups und eine geübte Vorfallsreaktion. Entscheidend ist nicht nur das Verhindern, sondern auch das frühe Erkennen, Begrenzen und sichere Wiederherstellen.',
      ] },
    ],
    notes: [
      'Alle behandelten Kategorien - Viren, Würmer, Trojaner, Rootkits, Ransomware, Spyware, Adware, Bots, Botnets, Backdoors, Phishing, Pharming, Kryptominer, fileless Malware, Hoax, Scareware und Rogueware - wurden übernommen.',
      'Makro- und Skriptviren werden nicht mehr fälschlich grundsätzlich als direkt ausführbarer Maschinencode beschrieben.',
      'Rootkits wurden von Bootkits abgegrenzt und MBR-Manipulation um moderne UEFI-, Firmware- und Secure-Boot-Bezüge ergänzt.',
      'Ransomware wurde um Datendiebstahl, Mehrfacherpressung, beeinträchtigte Backups und eine fachgerechte Reaktion erweitert.',
      'Überwachungssoftware wird nicht pauschal als „legale Spyware“ bezeichnet; Transparenz, Datenschutz, Arbeitsrecht und Verhältnismäßigkeit wurden berücksichtigt.',
      'Fileless Malware wird nicht als spurlos oder ausschließlich im RAM dargestellt; Living-off-the-Land-Techniken und verhaltensbasierte Erkennung wurden ergänzt.',
      'Historische Verbreitungswege und Beispiele bleiben erhalten, werden aber um heutige Konten-, Cloud-, Lieferketten- und Schwachstellenangriffe ergänzt.',
    ],
    sources: [
      { label: 'NIST SP 800-83 Rev. 1: Malware Incident Prevention and Handling', url: 'https://www.nist.gov/publications/guide-malware-incident-prevention-and-handling-desktops-and-laptops' },
      { label: 'CISA: StopRansomware Guide', url: 'https://www.cisa.gov/stopransomware/ransomware-guide' },
      { label: 'NIST: Ransomware Risk Management nach CSF 2.0', url: 'https://www.nist.gov/news-events/news/2026/06/now-available-practical-guidelines-preventing-and-mitigating-ransomware' },
      { label: 'Microsoft Learn: Windows-Startprozess und Schutz vor Bootkits', url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/secure-the-windows-10-boot-process' },
      { label: 'Microsoft Security: Erkennung fileless Malware', url: 'https://www.microsoft.com/en-us/security/blog/2018/09/27/out-of-sight-but-not-invisible-defeating-fileless-malware-with-behavior-monitoring-amsi-and-next-gen-av/' },
    ],
  },
}
