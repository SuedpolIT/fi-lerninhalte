export type ContentSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  timeline?: { label: string; text: string }[]
  table?: { headers: string[]; rows: string[][] }
  image?: { src: string; alt: string; caption: string }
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
    notes: ['Alle Stationen der Vorlage wurden übernommen und fachlich genauer eingeordnet.', 'Adam Ries wurde als Vermittler des schriftlichen Rechnens beschrieben, nicht als alleiniger Einführer des Dezimalsystems.', 'Die Computergenerationen wurden mit Begründung, Zeitraum, Auswirkungen und Beispielen ergänzt.', 'Der Apple I wurde als früher Mikrocomputer eingeordnet; die Mikroprozessorära beginnt technisch bereits mit Prozessoren wie dem Intel 4004 von 1971.', 'Colossus und die Rolle Alan Turings wurden historisch präzisiert.', 'Die vermeintliche fünfte Generation wurde als uneinheitlicher Begriff erklärt.'],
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
    notes: ['Sämtliche Geräte und Komponenten der Vorlage wurden beibehalten und ausführlicher erklärt.', 'Cache wurde zu schnellem Zwischenspeicher korrigiert.', 'Speicherung wurde als übergreifende Funktion des EVA-Modells ergänzt.', 'NVMe wurde korrekt als Speicherprotokoll eingeordnet.', 'Die Rolle von Chipsatz und Plattformcontrollern wurde an moderne PC-Architekturen angepasst.', 'Netbooks bleiben als historischer Begriff erhalten und werden hinsichtlich ihrer heutigen Bedeutung eingeordnet.', 'Barebones werden allgemeingültig erklärt; die nicht mehr aktuelle Bindung an Intel NUC wurde entfernt.'],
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
      ] },
      { heading: 'RFID im Einzelhandel', paragraphs: [
        'RFID kann Barcodes ergänzen, weil mehrere eindeutig gekennzeichnete Artikel ohne direkten Sichtkontakt in kurzer Zeit erfasst werden können. Ein vollständiger Ersatz ist nicht immer wirtschaftlich: Barcodeetiketten sind sehr günstig und mit bloßem Auge beziehungsweise Kamera nachvollziehbar.',
        'Speicherkapazitäten sind nicht pauschal auf 128 Bit begrenzt. Viele EPC-Tags speichern eine kompakte eindeutige Kennung; andere RFID-Chips besitzen zusätzlichen Benutzer- und Sicherheitsbereich. Produktdaten liegen häufig im Hintergrundsystem und nicht vollständig auf dem Tag.',
        'Elektronische Preisschilder können per Funk aktualisiert werden, sind aber nicht automatisch RFID-Tags. Häufig verwenden sie eigene Funkprotokolle und energiearme Displays.',
      ] },
      { heading: 'Elektronische Warensicherung (EAS)', paragraphs: ['Einfache Warensicherungsetiketten können ohne RFID-Chip auskommen. Ein resonanter Schwingkreis oder ein anderes Sicherungselement reagiert auf das Feld der Torschleuse. Das System erkennt damit das Vorhandensein des Etiketts, aber nicht zwingend eine eindeutige Produktkennung.'] },
      { heading: 'Datenschutz und Sicherheit', paragraphs: [
        'RFID-Kommunikation kann ohne sichtbare Interaktion stattfinden. Datenschutzrisiken entstehen insbesondere, wenn eine eindeutige Kennung mit einer Person, einem Kundenkonto, einem Aufenthaltsort oder weiteren Datensätzen verknüpft wird.',
        'Die in der Vorlage genannten politischen Aussagen und Unternehmensbeispiele stammen aus einer älteren Debatte und werden nicht als aktueller Rechtsstand übernommen. Heute gelten unter anderem die Datenschutz-Grundverordnung und die Grundsätze Zweckbindung, Datenminimierung, Transparenz sowie Datenschutz durch Technikgestaltung.',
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
          ['Lesebestätigung', 'Scanner beziehungsweise Software können eine erfolgreiche Decodierung bestätigen.', 'Reader und Software bestätigen erfolgreiche Kommunikation; die Vorlage war hier mit „nein“ zu pauschal.'],
          ['Datenänderung', 'Gedruckter Inhalt ist nicht änderbar; neues Symbol erforderlich.', 'Bei beschreibbaren Tags möglich, sofern Speicherrechte und Protokoll dies erlauben.'],
          ['Diebstahlschutz', 'Nicht automatisch. Ein Barcode kann Bestandteil eines Kassensystems sein, löst aber keine Funkschleuse aus.', 'Nicht automatisch. RFID oder einfachere EAS-Tags können in Warensicherungssysteme eingebunden werden.'],
          ['Kosten', 'Sehr niedrige Kennzeichnungskosten; Druck oft in Verpackung integriert.', 'Tag, Reader und Systemintegration sind typischerweise teurer, können aber Automatisierungsvorteile bieten.'],
        ],
      } },
      { heading: 'Wann Barcode sinnvoll ist', bullets: ['Sehr niedrige Stückkosten sind entscheidend.', 'Einzelne Artikel werden mit Sichtkontakt gelesen.', 'Die Kennzeichnung soll einfach gedruckt und visuell kontrolliert werden.', 'Eine zentrale Datenbank enthält die verknüpften Produktdaten.'] },
      { heading: 'Wann RFID sinnvoll ist', bullets: ['Viele Objekte sollen schnell oder ohne Sichtkontakt erfasst werden.', 'Jedes einzelne Objekt benötigt eine eigene Identität.', 'Daten sollen auf geeigneten Tags geändert oder geschützt gespeichert werden.', 'Der höhere Preis wird durch Prozessautomatisierung, Reichweite oder robuste Einbettung gerechtfertigt.'] },
      { heading: 'Keine pauschale Rangfolge', paragraphs: ['RFID ist nicht grundsätzlich „zuverlässiger“ als Barcode. Ein gut gedruckter Barcode kann in seiner vorgesehenen Umgebung extrem zuverlässig sein; RFID kann durch Metall, Flüssigkeiten und Funkbedingungen scheitern. In vielen realen Prozessen werden beide Technologien kombiniert, damit günstige Sichtprüfung und automatisierte Funkerfassung nebeneinander möglich sind.'] },
    ],
    notes: ['Alle Kriterien der tabellarischen Vorlage wurden übernommen.', 'Reichweiten und Datenmengen wurden von starren Einzelwerten auf technikabhängige Bereiche korrigiert.', 'Die Aussage „RFID besitzt keine Lesebestätigung“ wurde korrigiert.', 'Diebstahlschutz wurde bei beiden Technologien als zusätzliche Systemfunktion eingeordnet.', 'Mehrfacherfassung mit modernen Kamerasystemen wurde beim Barcode ergänzt.'],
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
      { heading: 'Resistive Touchscreens', paragraphs: ['Zwei transparente leitfähige Schichten liegen mit sehr kleinem Abstand übereinander. Druck bringt sie lokal in Kontakt. Der Controller misst die Spannungsverhältnisse in X- und Y-Richtung und bestimmt daraus den Berührungspunkt.'], bullets: ['Bedienung mit Finger, Handschuh oder einfachem Stift möglich', 'Funktioniert durch Druck und nicht durch die elektrische Leitfähigkeit des Fingers', 'Zusätzliche Folien können Lichtdurchlässigkeit, Kontrast und Kratzfestigkeit beeinträchtigen', 'Weiterhin sinnvoll in Industrie, Medizintechnik und robusten Spezialgeräten'] },
      { heading: 'Kapazitive Touchscreens', paragraphs: ['Projiziert-kapazitive Systeme bilden mit transparenten Elektroden ein Sensorfeld. Ein leitfähiger Finger verändert die lokale Kapazität; der Controller berechnet daraus die Position. Die vereinfachte Aussage, der Benutzer „erde“ den Bildschirm, beschreibt moderne Mehrpunkt-Systeme nur unvollständig.'], bullets: ['Heute bei Smartphones, Tablets und vielen Notebooks vorherrschend', 'Sehr leichte Berührung und Mehrfingergesten möglich', 'Normale Handschuhe oder passive Kunststoffstifte funktionieren nicht immer', 'Aktive oder speziell kapazitive Stifte können zusätzliche Präzision bieten'] },
      { heading: 'Induktive beziehungsweise elektromagnetische Stifteingabe', paragraphs: ['Eine Sensormatrix erzeugt oder erfasst ein elektromagnetisches Feld und kommuniziert mit einem passenden Stift. Systeme können Position, Abstand, Druck, Neigung und teilweise Stifttasten erfassen. Je nach Technik wird der Stift induktiv versorgt oder besitzt eine eigene Energiequelle. Diese Technik wird häufig mit einem kapazitiven Touchscreen kombiniert.'] },
      { heading: 'SAW – Surface Acoustic Wave', paragraphs: ['Sender, Empfänger und Reflektoren erzeugen Ultraschall-Oberflächenwellen über einer Glasscheibe. Eine Berührung absorbiert einen Teil der Welle; aus Zeitpunkt und Stärke der Veränderung wird die Position bestimmt.'], bullets: ['Hohe optische Klarheit, weil keine flächige leitfähige Folie benötigt wird', 'Für größere und robuste Bedienflächen geeignet', 'Verschmutzungen, Flüssigkeiten oder Gegenstände auf der Oberfläche können die Messung beeinflussen', 'Historische und spezielle Einsatzgebiete sind Terminals, Informationssysteme sowie Geräte mit erhöhten Anforderungen an robuste Glasoberflächen'] },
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
    notes: ['Alle Touchscreen-Techniken und Einsatzgebiete der Vorlage wurden beibehalten und ausführlicher erklärt.', 'Die kapazitive Funktion wurde für moderne projiziert-kapazitive Mehrpunkt-Systeme präzisiert.', 'Der pauschale Stand „2020“ wurde durch eine zeitunabhängige technische Einordnung ersetzt.', 'Nachteile von SAW bei Schmutz und Flüssigkeiten wurden ergänzt.', 'Der im Dateinamen angekündigte, im ausgelesenen PDF-Text aber fehlende Touchpad-Inhalt wurde vollständig ergänzt.'],
    sources: [
      { label: 'USB-IF: HID Usage Tables für Touch- und Zeigegeräte', url: 'https://www.usb.org/hid' },
      { label: 'Microsoft Learn: Pointer and touch input', url: 'https://learn.microsoft.com/en-us/windows/apps/design/input/handle-pointer-input' },
    ],
  },
}
