import type { ReviewedLessonContent } from '@/data/hardwareContent'

export const networkContent: Record<string, ReviewedLessonContent> = {
  '1-4-netzwerkgrundlagen': {
    reviewedOn: '29. Juli 2026',
    intro: 'Diese Lernseite führt zentrale Netzwerkbegriffe zu einer gemeinsamen Übersicht zusammen. Sie verbindet Netztypen, Protokollaufgaben, Bandbreite, analoge und digitale Signalübertragung sowie die Kommunikation über Schichten. Die Themen bauen auf den vorherigen Seiten zu Netzausdehnung, Topologien und OSI auf und zeigen, wie aus Anwendungsdaten über mehrere Protokolle tatsächlich übertragbare Signale werden.',
    sections: [
      { heading: 'Vom Rechnerverbund zum Netzwerkdienst', paragraphs: [
        'Ein Rechnernetz besteht nicht nur aus miteinander verbundenen Geräten. Erst Adressen, Protokolle und bereitgestellte Dienste ermöglichen eine geordnete Kommunikation. Endsysteme erzeugen oder nutzen Daten, Switches verbinden Teilnehmer innerhalb eines lokalen Netzes und Router leiten IP-Pakete zwischen Netzen weiter.',
        'Die historische Entwicklung vom ARPANET über standardisiertes Ethernet und TCP/IP bis zu heutigen Cloud-, Mobilfunk- und Rechenzentrumsnetzen wird in 1.1 behandelt. Die physische und logische Anordnung als Bus, Ring, Stern, Baum oder Mesh ist Gegenstand von 1.2. Für die weitere Betrachtung ist wichtig: Topologie beschreibt die Anordnung, ein Protokoll dagegen die Regeln der Kommunikation.',
      ], table: {
        headers: ['Begriff', 'Bedeutung', 'Beispiel'],
        rows: [
          ['Endsystem', 'Erzeugt, verarbeitet oder nutzt Daten.', 'Client, Server, Smartphone, Drucker'],
          ['Übertragungsmedium', 'Transportiert ein physisches Signal zwischen Schnittstellen.', 'Kupfer, Glasfaser, Funk'],
          ['Netzwerkkomponente', 'Verbindet Teilnehmer oder Netze und beeinflusst den Datenweg.', 'Switch, Access Point, Router, Firewall'],
          ['Protokoll', 'Definiert Format, Bedeutung, Reihenfolge und Verarbeitung ausgetauschter Informationen.', 'Ethernet, IPv4, IPv6, TCP, UDP, DNS, HTTP'],
          ['Netzwerkdienst', 'Stellt eine nutzbare Funktion über das Netz bereit.', 'Namensauflösung, Webdienst, Dateiablage, E-Mail'],
        ],
      } },
      { heading: 'Netztypen nach Aufgabe und Reichweite', paragraphs: [
        'Bezeichnungen wie LAN, MAN und WAN beschreiben typische Größenordnungen, aber keine starren Kilometergrenzen oder garantierten Geschwindigkeiten. Entscheidend sind Zweck, administrative Verantwortung und eingesetzte Technik. SAN und VPN beschreiben dagegen vor allem eine spezielle Aufgabe beziehungsweise eine logische Verbindung und sind deshalb nicht einfach weitere Größenklassen.',
      ], table: {
        headers: ['Netztyp', 'Einordnung', 'Typischer Einsatz'],
        rows: [
          ['LAN / WLAN', 'Lokales Netz in einem begrenzten Bereich; WLAN ist die funkbasierte LAN-Variante.', 'Wohnung, Büro, Gebäude, Schulungsraum'],
          ['MAN', 'Verbindet Standorte in einer Stadt oder einem Ballungsraum.', 'Metro-Ethernet oder kommunales Glasfasernetz'],
          ['WAN', 'Verbindet entfernte Standorte über Provider- oder eigene Übertragungswege.', 'Unternehmensstandorte, Provider-Netze, Internetanbindung'],
          ['SAN', 'Dediziertes Speichernetz, das blockorientierten Zugriff zwischen Servern und Speichersystemen bereitstellt.', 'Fibre Channel oder iSCSI im Rechenzentrum'],
          ['VPN', 'Logisch geschützte Verbindung über ein anderes Netz; keine eigene physische Reichweitenklasse.', 'Remote Access oder Standortkopplung über das Internet'],
          ['Intranet', 'Nicht öffentliches Netz beziehungsweise interne Dienste einer Organisation.', 'Internes Portal, interne Datei- und Verzeichnisdienste'],
          ['Extranet', 'Kontrolliert bereitgestellter Teil interner Dienste für externe Partner.', 'Lieferanten- oder Kundenportal mit Anmeldung'],
        ],
      } },
      { heading: 'Welche Aufgaben Protokolle übernehmen', paragraphs: [
        'Ein einzelnes Protokoll löst normalerweise nicht alle Kommunikationsaufgaben. Mehrere Protokolle arbeiten als Protokollstapel zusammen. Je nach Ebene regeln sie den Zugriff auf ein Medium, die Adressierung, die Wegwahl, die Ende-zu-Ende-Übertragung oder eine konkrete Anwendungsfunktion.',
      ], bullets: [
        'Physische Darstellung von Bits als elektrische, optische oder elektromagnetische Signale',
        'Bildung von Frames und Zugriff auf ein gemeinsam oder exklusiv genutztes Medium',
        'Logische Adressierung und Weiterleitung zwischen unterschiedlichen Netzen',
        'Ende-zu-Ende-Transport, Ports, Reihenfolge, Flusskontrolle und gegebenenfalls Wiederholung',
        'Datenformate, Sitzungssteuerung und anwendungsspezifische Anfragen und Antworten',
        'Erkennung oder Behandlung von Fehlern passend zur jeweiligen Protokollebene',
      ] },
      { heading: 'Bandbreite, Datenrate, Durchsatz und Nutzdatenrate', image: { src: '/images/network/grundlagen/bandbreite-durchsatz-latenz.svg', alt: 'Vergleich von theoretischer Datenrate, praktischem Durchsatz, Nutzdatenrate und Latenz', caption: 'Die nominelle Linkrate ist eine Obergrenze. Protokollanteile, gemeinsam genutzte Kapazität und technische Bedingungen reduzieren die tatsächlich für Nutzdaten verfügbare Rate.' }, paragraphs: [
        'Im Unterricht wird Bandbreite häufig vereinfachend für die maximale Datenrate einer Verbindung verwendet. Physikalisch bezeichnet Bandbreite jedoch einen Frequenzbereich in Hertz. Die Datenrate wird in Bit pro Sekunde angegeben. In Datenblättern und Prüfungsaufgaben muss deshalb erkennbar sein, welche Bedeutung gemeint ist.',
        'Der Durchsatz ist die tatsächlich pro Zeit übertragene Datenmenge. Die Nutzdatenrate - häufig Goodput genannt - zählt nur die für die Anwendung nutzbaren Daten. Header, Trailer, Bestätigungen, Wiederholungen und Wartezeiten gehören nicht dazu. Latenz beschreibt eine Verzögerung und ist keine Datenrate.',
      ], table: {
        headers: ['Größe', 'Bedeutung', 'Einheit'],
        rows: [
          ['Nominelle Datenrate', 'Vom Standard oder Link ausgehandelte Bruttorate.', 'bit/s, kbit/s, Mbit/s, Gbit/s'],
          ['Durchsatz', 'Unter den aktuellen Bedingungen tatsächlich transportierte Datenmenge pro Zeit.', 'bit/s'],
          ['Nutzdatenrate', 'Für die Anwendung verbleibende Rate ohne Protokollanteile und Wiederholungen.', 'bit/s'],
          ['Latenz', 'Zeit zwischen Ereignissen, beispielsweise Senden und Empfangen beziehungsweise Anfrage und Antwort.', 's, ms, µs'],
          ['Jitter', 'Schwankung der Verzögerung aufeinanderfolgender Übertragungen.', 's, ms, µs'],
        ],
      } },
      { heading: 'Übertragungszeit berechnen', paragraphs: [
        'Für eine idealisierte Berechnung wird die Datenmenge in Bit durch die Datenrate in Bit pro Sekunde geteilt. Byte und Bit müssen vorher korrekt umgerechnet werden. Bei dezimalen Netzwerkdatenraten gilt beispielsweise 1 Gbit/s = 1.000.000.000 bit/s. Das Ergebnis ist eine theoretische Mindestzeit und berücksichtigt noch keinen Protokoll-Overhead, keine Latenz und keine Wiederholungen.',
      ], table: {
        headers: ['Schritt', 'Rechnung am Beispiel 800 MB über 100 Mbit/s'],
        rows: [
          ['1. Datenmenge in Bit', '800 MB × 8 = 6.400 Mbit'],
          ['2. Durch Datenrate teilen', '6.400 Mbit ÷ 100 Mbit/s = 64 s'],
          ['3. Praxis einordnen', 'Die reale Übertragung dauert länger, weil die Nutzdatenrate kleiner als die nominelle Datenrate ist.'],
        ],
      }, bullets: ['Formel: Übertragungszeit = Datenmenge in Bit ÷ Datenrate in Bit/s', 'Umgestellt: Datenmenge = Datenrate × Zeit', 'Umgestellt: erforderliche Datenrate = Datenmenge ÷ verfügbare Zeit'] },
      { heading: 'Was die praktisch nutzbare Datenrate begrenzt', paragraphs: [
        'Die langsamste relevante Teilstrecke kann den Ende-zu-Ende-Durchsatz begrenzen. Daneben wirken Protokoll-Overhead, Auslastung, Fehler, Wiederholungen, Duplexbetrieb, Funkstörungen, Endgeräte und die Gegenstelle. Eine einzelne Linkanzeige von 1 Gbit/s garantiert deshalb keinen Dateitransfer mit 1 Gbit/s Nutzdatenrate.',
      ], bullets: [
        'Eigenschaften und Länge des Übertragungsmediums sowie Qualität von Steckern und Transceivern',
        'Aushandlung von Geschwindigkeit und Duplexmodus',
        'Geteilte Kapazität, Überlastung und Warteschlangen in Netzwerkkomponenten',
        'Frame-, Paket- und Transport-Header sowie anwendungsspezifischer Overhead',
        'Paketverluste, Bitfehler und daraus folgende Wiederholungen',
        'Latenz und Protokollverhalten, insbesondere bei großen Entfernungen oder kleinen Übertragungsfenstern',
        'Leistung von Datenträgern, CPU, Betriebssystem, Anwendung und Zielsystem',
      ] },
      { heading: 'Analoge und digitale Information', paragraphs: [
        'Analog und digital beschreiben zunächst die dargestellten Werte: Eine analoge Größe kann innerhalb eines Bereichs kontinuierliche Werte annehmen; digitale Information verwendet unterscheidbare diskrete Zustände. Das physische Signal selbst verläuft in realen Leitungen und Funkstrecken stets kontinuierlich. Digitale Daten werden daher durch definierte Signalzustände, Übergänge oder Symbole repräsentiert.',
        'Bei einer Modulation werden Eigenschaften eines Trägers verändert. Grundformen sind Amplituden-, Frequenz- und Phasenmodulation. Moderne Verfahren kombinieren häufig Amplitude und Phase und codieren mehrere Bits pro Symbol. Deshalb darf ein Symbol nicht grundsätzlich mit genau einem Bit gleichgesetzt werden.',
      ], table: {
        headers: ['Begriff', 'Kurzbeschreibung', 'Beispielhafte Einordnung'],
        rows: [
          ['Amplitudenmodulation', 'Information verändert die Amplitude eines Trägers.', 'Grundprinzip; Bestandteil kombinierter Verfahren'],
          ['Frequenzmodulation', 'Information verändert die Frequenz.', 'Analoger Rundfunk beziehungsweise FSK bei digitaler Datenübertragung'],
          ['Phasenmodulation', 'Information verändert die Phasenlage.', 'PSK-Verfahren'],
          ['QAM', 'Kombiniert verschiedene Amplituden- und Phasenlagen zu Symbolen.', 'Kabel-, DSL-, WLAN- und Mobilfunksysteme'],
          ['Leitungscodierung', 'Ordnet Bits oder Bitgruppen Signalzuständen und Übergängen ohne klassischen Träger zu.', 'Ethernet-Varianten auf Kupfer oder Glasfaser'],
        ],
      } },
      { heading: 'Schichtenmodelle und Protokollstapel', paragraphs: [
        'Das OSI-Modell mit sieben Schichten ist ein herstellerneutraler Referenzrahmen. Es erleichtert Spezifikation, Austauschbarkeit und Fehlersuche, ist aber keine zwingende Implementierungsvorschrift. Die Internetarchitektur wird praxisnäher als Link-, Internet-, Transport- und Anwendungsebene beschrieben. Darstellungs- und Sitzungsfunktionen liegen dort meist in Anwendungen oder Bibliotheken.',
        'Kommunikation findet logisch zwischen gleichgeordneten Protokollinstanzen statt. Tatsächlich übergibt jede sendende Schicht ihre Daten nach unten; die Empfangsseite verarbeitet sie in umgekehrter Reihenfolge. Eine ausgetauschte Schicht ersetzt nicht automatisch jede andere, sondern muss die vereinbarten Dienste und Schnittstellen weiterhin erfüllen.',
      ], table: {
        headers: ['OSI', 'Internetarchitektur', 'Beispiele'],
        rows: [
          ['7 Anwendung, 6 Darstellung, 5 Sitzung', 'Anwendung', 'HTTP, DNS, SSH, Datenformate, TLS- und Sitzungsfunktionen'],
          ['4 Transport', 'Transport', 'TCP, UDP, QUIC über UDP'],
          ['3 Vermittlung', 'Internet', 'IPv4, IPv6, ICMP'],
          ['2 Sicherung, 1 Bitübertragung', 'Link', 'Ethernet, WLAN und ihre physischen Varianten'],
        ],
      } },
      { heading: 'Kapselung und Entkapselung', image: { src: '/images/network/grundlagen/kapselung-tcp-ip.svg', alt: 'Anwendungsdaten werden in Transportsegment, IP-Paket und Ethernet-Frame gekapselt und als Signal übertragen', caption: 'Jede Ebene ergänzt die für ihre Aufgabe notwendigen Steuerinformationen. Am Ziel werden diese Informationen in umgekehrter Reihenfolge ausgewertet.' }, paragraphs: [
        'Beim Senden werden Anwendungsdaten schrittweise gekapselt. Ein Transportprotokoll ergänzt beispielsweise Ports, IP ergänzt logische Quell- und Zieladressen und Ethernet ergänzt Linkadressen sowie eine Prüfinformation. Die physische Ebene überträgt daraus codierte Symbole beziehungsweise Signale.',
        'Die Bezeichnungen hängen vom konkreten Protokoll ab: TCP verwendet Segmente, UDP Datagramme, IP Pakete beziehungsweise IP-Datagramme und Ethernet Frames. Es ist daher ungenau, jede Übertragungseinheit pauschal Paket zu nennen. Auf jedem Router-Link wird ein neuer Link-Layer-Frame gebildet, während das IP-Paket grundsätzlich Ende-zu-Ende weitergeleitet wird; einzelne IP-Felder können sich dabei ändern.',
      ], table: {
        headers: ['Ebene', 'Typische Protokolldateneinheit', 'Wichtige Steuerinformation'],
        rows: [
          ['Anwendung', 'Daten / Nachricht', 'Anwendungsspezifisches Format und Bedeutung'],
          ['Transport', 'TCP-Segment oder UDP-Datagramm', 'Ports; bei TCP zusätzlich unter anderem Sequenzierung und Bestätigung'],
          ['Internet / Vermittlung', 'IP-Paket oder IP-Datagramm', 'IP-Adressen und Informationen zur Weiterleitung'],
          ['Link / Sicherung', 'Frame', 'Linkadressen, Typ- oder Längeninformation, Fehlererkennung'],
          ['Physisch', 'Symbole, Bits und Signale', 'Codierung auf dem jeweiligen Medium'],
        ],
      } },
      { heading: 'MAC-Adressen korrekt einordnen', paragraphs: [
        'Viele Ethernet-Schnittstellen verwenden 48-Bit-MAC-Adressen. Die alte pauschale Aufteilung in 22 Bit Herstellerkennung und 24 Bit Seriennummer ist falsch. Bei einer universell vergebenen EUI-48 bildet ein 24-Bit-OUI zusammen mit einem vom Hersteller verwalteten Erweiterungsteil die Adresse; zwei niederwertige Bits des ersten Oktetts kennzeichnen Individual- oder Gruppenadresse sowie universelle oder lokale Vergabe.',
        'Eine MAC-Adresse ist nicht in jedem Fall weltweit eindeutig. Lokal administrierte und zufällig erzeugte Adressen sind ausdrücklich möglich und werden beispielsweise zum Schutz der Privatsphäre in WLAN-Clients eingesetzt. Für die Kommunikation zwischen IP-Netzen reicht eine MAC-Adresse außerdem nicht aus; Router arbeiten für die Wegwahl mit logischen IP-Adressen.',
      ] },
    ],
    notes: [
      'Überschneidungen mit 1.1 bis 1.3 wurden durch klare Querverweise statt widersprüchlicher Wiederholungen aufgelöst.',
      'Starre LAN-, MAN- und WAN-Entfernungen sowie pauschale Geschwindigkeitsklassen wurden entfernt.',
      'Bandbreite, Datenrate, Durchsatz, Nutzdatenrate, Latenz und Jitter wurden voneinander getrennt.',
      'Die Übertragungszeit wurde mit einer prüfungsgeeigneten Formel und einem vollständigen Beispiel ergänzt.',
      'Analoge und digitale Information wurden von der physikalischen Signalform getrennt; moderne Mehrbitsymbole und QAM wurden ergänzt.',
      'OSI und Internetarchitektur wurden getrennt und Kapselung mit korrekten Protokolldateneinheiten dargestellt.',
      'Die fehlerhafte historische MAC-Aufteilung wurde durch die heutige EUI-48-Einordnung ersetzt.',
    ],
    sources: [
      { label: 'ISO: ISO/IEC 7498-1 - OSI Basic Reference Model', url: 'https://www.iso.org/standard/20269.html' },
      { label: 'RFC Editor: RFC 1122 - Internet Hosts, Communication Layers', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
      { label: 'RFC Editor: RFC 8200 - IPv6 Specification', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'IEEE: IEEE 802.3 Ethernet', url: 'https://standards.ieee.org/ieee/802.3/7071/' },
      { label: 'IEEE: Higher Ethernet Speeds and Range', url: 'https://standards.ieee.org/beyond-standards/higher-ethernet-speed-smoother-data-transfer-and-increased-range/' },
      { label: 'IEEE Registration Authority: MAC, OUI and EUI guidance', url: 'https://standards.ieee.org/products-programs/regauth/' },
    ],
  },
  '2-1-uebersicht-physical-layer': {
    reviewedOn: '29. Juli 2026',
    intro: 'Die Bitübertragungsschicht - Physical Layer oder OSI-Schicht 1 - schafft die technischen Voraussetzungen, damit zwei direkt verbundene Schnittstellen Signale austauschen können. Sie legt fest, wie Bits beziehungsweise Symbole auf Kupfer, Glasfaser oder Funk dargestellt, zeitlich übertragen und am Empfänger erkannt werden. Den Inhalt der Daten interpretiert sie nicht.',
    sections: [
      { heading: 'Aufgabe der Bitübertragungsschicht', image: { src: '/images/network/physical-layer/physical-layer-aufgaben.svg', alt: 'Die Bitübertragungsschicht verbindet digitale Bitfolgen mit elektrischen, optischen oder elektromagnetischen Signalen auf einem Medium', caption: 'Schicht 1 übersetzt zwischen der logischen Bit- beziehungsweise Symbolfolge und den physikalischen Eigenschaften des Übertragungswegs.' }, paragraphs: [
        'Eine sendende PHY wandelt die von der Sicherungsschicht bereitgestellte Information in ein für das Medium geeignetes Signal um. Die empfangende PHY erkennt daraus Symbole oder Bits und übergibt sie nach oben. Welche Signaländerung ein bestimmtes Bitmuster repräsentiert, hängt von Leitungscode, Modulation und konkretem Standard ab.',
        'Schicht 1 transportiert eine definierte Folge, bewertet aber weder deren fachliche Bedeutung noch Zieladressen oder Anwendungsinhalte. Sie garantiert außerdem nicht allein eine fehlerfreie Ende-zu-Ende-Übertragung. Fehlererkennung, Wiederholung und Reihenfolge werden abhängig vom Protokoll auf höheren Ebenen ergänzt.',
      ], bullets: [
        'Aktivieren, Betreiben und Deaktivieren eines physischen Links nach den Regeln der jeweiligen Technik',
        'Darstellen und Erkennen von Bits oder Symbolen auf einem Übertragungsmedium',
        'Taktrückgewinnung, Synchronisation und Festlegung der Symbol- beziehungsweise Bitrate',
        'Festlegen von Steckern, Pinbelegung, optischen Parametern, Frequenzen und Signalpegeln',
        'Melden grundlegender Linkzustände und je nach Standard Aushandeln physischer Betriebsparameter',
      ] },
      { heading: 'Mechanische, elektrische, funktionale und prozedurale Merkmale', paragraphs: [
        'Die klassische Einteilung in mechanische, elektrische, funktionale und prozedurale Merkmale bleibt als Denkmodell hilfreich. Bei Glasfaser und Funk reicht der Begriff elektrisch jedoch nicht aus; allgemeiner geht es um die physikalischen Signalparameter der jeweiligen Technik.',
      ], table: {
        headers: ['Merkmal', 'Was wird festgelegt?', 'Beispiele'],
        rows: [
          ['Mechanisch', 'Bauform und physische Kopplung von Schnittstelle und Medium.', 'Stecker, Buchse, Verriegelung, Faser- und Kabelausführung'],
          ['Elektrisch / optisch / Funk', 'Messbare Eigenschaften, mit denen Signale erzeugt und erkannt werden.', 'Spannung, Strom, optische Leistung, Wellenlänge, Frequenzband, Polarisation'],
          ['Funktional', 'Bedeutung einzelner Kontakte, Leitungen, Lanes oder Funkressourcen.', 'Sende- und Empfangspaare, Takt-, Steuer- oder Versorgungsfunktion'],
          ['Prozedural', 'Reihenfolge und zeitlicher Ablauf physischer Vorgänge.', 'Link Training, Autonegotiation, Synchronisation, Aktivierung und Abschaltung'],
        ],
      } },
      { heading: 'Medien und Signalarten', table: {
        headers: ['Medium', 'Signal', 'Typische Eigenschaften'],
        rows: [
          ['Kupferleitung', 'Elektrische Spannungs- und Stromänderungen, häufig differentiell übertragen.', 'Preiswert und einfach zu installieren; Dämpfung, Übersprechen und elektromagnetische Störungen beachten.'],
          ['Glasfaser', 'Optische Leistung in definierten Wellenlängenbereichen.', 'Hohe Datenraten und Reichweiten; unempfindlich gegen elektromagnetische Störungen, aber empfindlich gegenüber Verschmutzung und unzulässiger Biegung.'],
          ['Funk', 'Elektromagnetische Wellen in zugewiesenen Frequenzbereichen.', 'Mobil und ohne Kabel; gemeinsames Medium, Interferenzen, Dämpfung und regulatorische Vorgaben beachten.'],
        ],
      }, paragraphs: [
        'Ein Übertragungsstandard definiert nicht nur das Material. Auch zulässige Länge, Frequenzbereich, Steckverbinder, Sendeleistung, Empfangsempfindlichkeit und Codierung müssen zusammenpassen. Eine mechanisch passende Verbindung ist daher nicht automatisch elektrisch, optisch oder protokollseitig kompatibel.',
      ] },
      { heading: 'Leitungscodierung, Modulation und Demodulation', paragraphs: [
        'Leitungscodierung ordnet Bits oder Bitgruppen direkt Signalzuständen und Übergängen auf einem Übertragungsweg zu. Modulation verändert Eigenschaften eines Trägers. Am Empfänger wird der Vorgang rückgängig gemacht; bei Modulation spricht man von Demodulation.',
        'Ein Modem ist ein Gerät oder Funktionsblock für Modulation und Demodulation, aber nicht für jede physische Netzwerkverbindung erforderlich. Ethernet-PHYs und optische Transceiver übernehmen ebenfalls komplexe Signalverarbeitung, werden jedoch nicht pauschal als klassische Modems bezeichnet.',
      ], table: {
        headers: ['Verfahren', 'Veränderte beziehungsweise ausgewertete Größe', 'Wichtige Einordnung'],
        rows: [
          ['Amplitudenmodulation / ASK', 'Amplitude', 'Mehrere unterscheidbare Amplituden können Symbole darstellen. Zwei Pegel sind nur der einfachste Fall.'],
          ['Frequenzmodulation / FSK', 'Frequenz', 'Unterschiedliche Frequenzzustände repräsentieren Symbole.'],
          ['Phasenmodulation / PSK', 'Phasenlage', 'Die Anzahl möglicher Phasen bestimmt die Bits pro Symbol; ein Phasenversatz überträgt nicht grundsätzlich zwei Bit.'],
          ['QAM', 'Amplitude und Phase', 'Kombiniert mehrere Zustände und ermöglicht abhängig von der Konstellation mehrere Bits pro Symbol.'],
          ['PAM', 'Mehrere Amplitudenstufen ohne klassischen sinusförmigen Träger', 'Wird beispielsweise in modernen Ethernet-PHYs eingesetzt; PAM4 codiert zwei Bit pro Symbol.'],
        ],
      } },
      { heading: 'Bitrate, Symbolrate und Synchronisation', paragraphs: [
        'Ein Symbol ist ein unterscheidbarer Signalzustand oder Signalabschnitt. Ein Symbol kann ein Bit, mehrere Bits oder durch zusätzliche Codierung auch nur einen Teil der Nutzinformation repräsentieren. Deshalb sind Symbolrate und Bitrate nicht automatisch identisch.',
        'Sender und Empfänger benötigen eine zeitliche Vereinbarung. Der Takt kann über eine separate Leitung bereitgestellt, aus den Signalübergängen zurückgewonnen oder durch definierte Präambeln und Trainingsfolgen stabilisiert werden. Lange Folgen ohne geeignete Übergänge erschweren die Taktrückgewinnung; Leitungscodes und Scrambler wirken dem entgegen.',
      ], table: {
        headers: ['Größe', 'Bedeutung', 'Einheit'],
        rows: [
          ['Bitrate', 'Anzahl übertragener Bits pro Zeit.', 'bit/s'],
          ['Symbolrate', 'Anzahl übertragener Symbole pro Zeit.', 'Baud = Symbole/s'],
          ['Bits pro Symbol', 'Informationsmenge, die ein Symbol unter idealisierter Betrachtung repräsentiert.', 'bit/Symbol'],
          ['Takt / Synchronisation', 'Zeitliche Zuordnung, wann ein Symbol ausgewertet wird.', 'Hz beziehungsweise abgeleitete Zeitpunkte'],
        ],
      } },
      { heading: 'Serielle, parallele und mehrspurige Übertragung', paragraphs: [
        'Seriell bedeutet, dass Bits zeitlich nacheinander über eine Leitung beziehungsweise Lane übertragen werden. Parallel bedeutet, dass mehrere Bits gleichzeitig über mehrere Leitungen laufen. Moderne schnelle Systeme verwenden häufig mehrere serielle Lanes parallel. Damit ist die Schnittstelle insgesamt mehrspurig, während jede einzelne Lane seriell arbeitet.',
        'Parallele Übertragung ist auf kurzen, genau abgestimmten Wegen weiterhin sinnvoll, etwa zwischen Speichercontroller und RAM. Über größere Entfernungen sind serielle differenzielle Lanes meist besser beherrschbar, weil Laufzeitunterschiede und Übersprechen zwischen vielen parallelen Leitungen schwieriger werden.',
      ] },
      { heading: 'Multiplexing: ein Übertragungsweg, mehrere Kanäle', image: { src: '/images/network/physical-layer/multiplexing-fdm-tdm-wdm.svg', alt: 'Vergleich von Frequenz-, Zeit- und Wellenlängenmultiplexing', caption: 'Multiplexing teilt eine gemeinsame Übertragungsressource nach Frequenz, Zeit oder optischer Wellenlänge in unterscheidbare Kanäle.' }, paragraphs: [
        'Multiplexing fasst mehrere Übertragungen so zusammen, dass sie einen gemeinsamen physikalischen Weg nutzen können. Ein Multiplexer kombiniert die Kanäle; ein Demultiplexer trennt sie am Ziel wieder. Die Kanäle sind dabei nicht zwingend einzelnen Benutzern fest zugeordnet - sie können ebenso Dienste, Datenströme oder technische Verbindungen repräsentieren.',
      ], table: {
        headers: ['Verfahren', 'Aufteilung', 'Typische Anwendung'],
        rows: [
          ['FDM - Frequency Division Multiplexing', 'Das verfügbare Frequenzspektrum wird in getrennte Frequenzbereiche aufgeteilt.', 'Rundfunk, Kabelnetze und Funkkommunikation'],
          ['TDM - Time Division Multiplexing', 'Kanäle erhalten wiederkehrende Zeitabschnitte oder Zeitschlitze.', 'Digitale Telefonie und synchrone Übertragungssysteme'],
          ['WDM - Wavelength Division Multiplexing', 'Mehrere optische Träger mit unterschiedlichen Wellenlängen laufen gleichzeitig über eine Faser.', 'Glasfaserstrecken in Campus-, Provider- und Rechenzentrumsnetzen'],
        ],
      } },
      { heading: 'CWDM und DWDM', paragraphs: [
        'WDM ist das optische Gegenstück zur Frequenzaufteilung. CWDM verwendet vergleichsweise große Abstände zwischen den vorgesehenen Wellenlängen und eignet sich für kostengünstigere Mehrkanalverbindungen. DWDM arbeitet mit dichter liegenden Frequenzkanälen und ermöglicht deutlich mehr beziehungsweise flexibler aufgeteilte Kanäle.',
        'Die ITU-T definiert dafür Spektralraster. G.694.2 beschreibt das CWDM-Wellenlängenraster; G.694.1 das feste und flexible DWDM-Frequenzraster. Welche Reichweite und Datenrate möglich sind, hängt zusätzlich von Faser, Transceivern, Verstärkung, Dispersion, Leistungsbudget und Kanalplanung ab.',
      ] },
      { heading: 'Störeinflüsse und Grenzen der Übertragung', paragraphs: [
        'Auf jedem realen Übertragungsweg wird ein Signal verändert. Dämpfung reduziert die Signalleistung, Rauschen und Übersprechen überlagern das Nutzsignal, Reflexionen entstehen durch Fehlanpassungen und Dispersion verbreitert optische Impulse. Funk kommt zusätzlich mit Mehrwegeausbreitung, Abschattung und konkurrierenden Sendern zurecht.',
        'Die Physical Layer stellt hierfür geeignete Codierung, Entzerrung, Fehlerkorrektur nahe der PHY, Trainingsfolgen und Messwerte bereit. Trotzdem sind Grenzwerte einzuhalten. Wenn Link, Geschwindigkeit oder Fehlerrate auffällig sind, beginnt die Fehlersuche bei Medium, Steckern, Transceivern, Reichweite, Signalqualität und ausgehandeltem Betriebsmodus.',
      ], bullets: ['Dämpfung und unzureichendes Leistungsbudget', 'Rauschen, elektromagnetische Störungen und Übersprechen', 'Reflexionen durch beschädigte oder nicht passende Komponenten', 'Dispersion und Biegeverluste bei Glasfaser', 'Interferenzen, Abschattung und Mehrwegeausbreitung bei Funk', 'Unterschiedliche Standards, Wellenlängen, Pinbelegungen oder Datenraten'] },
      { heading: 'Typische Komponenten der Schicht 1', table: {
        headers: ['Komponente', 'Aufgabe'],
        rows: [
          ['PHY / Transceiver', 'Erzeugt und empfängt die standardkonformen Signale für ein bestimmtes Medium.'],
          ['Repeater', 'Regeneriert oder wiederholt ein physisches Signal für einen weiteren Abschnitt.'],
          ['Hub', 'Historischer Mehrport-Repeater, der Signale an andere Ports weitergibt; heute weitgehend durch Switches ersetzt.'],
          ['Medienkonverter', 'Übersetzt zwischen zwei physischen Medien, beispielsweise Kupfer und Glasfaser.'],
          ['Modem', 'Moduliert und demoduliert Signale für ein konkretes Zugangs- oder Übertragungsverfahren.'],
          ['Multiplexer / Demultiplexer', 'Fasst mehrere physische Kanäle zusammen beziehungsweise trennt sie wieder.'],
        ],
      } },
    ],
    notes: [
      'Die Aufgaben der Physical Layer wurden in mechanische, physikalische, funktionale und prozedurale Merkmale gegliedert.',
      'Die pauschale Aussage, ein Modem sei für jede Modulation erforderlich, wurde technisch eingeordnet.',
      'Amplituden-, Frequenz- und Phasenmodulation wurden um QAM, PAM, Symbolrate und Bits pro Symbol ergänzt.',
      'Die falsche Aussage, ein Phasenversatz übertrage grundsätzlich zwei Bit, wurde entfernt.',
      'FDM, TDM und WDM werden gemeinsam mit der heutigen Einordnung von CWDM und DWDM behandelt.',
      'Kupfer, Glasfaser und Funk sowie heutige PHY-Komponenten und typische Störeinflüsse wurden ergänzt.',
    ],
    sources: [
      { label: 'ISO: ISO/IEC 7498-1 - OSI Basic Reference Model', url: 'https://www.iso.org/standard/20269.html' },
      { label: 'IEEE: IEEE 802.3 Ethernet', url: 'https://standards.ieee.org/ieee/802.3/7071/' },
      { label: 'ITU-T G.694.1 - DWDM frequency grid', url: 'https://www.itu.int/rec/T-REC-G.694.1/' },
      { label: 'ITU-T G.694.2 - CWDM wavelength grid', url: 'https://www.itu.int/rec/T-REC-G.694.2/en' },
      { label: 'ITU-T G.695 - Optical interfaces for CWDM applications', url: 'https://www.itu.int/epublications/publication/itu-t-g-695-2025-05-optical-interfaces-for-coarse-wavelength-division-multiplexing-applications' },
    ],
  },
  '1-1-grundlagen-ausdehnung': {
    reviewedOn: '29. Juli 2026',
    intro: 'Ein Computernetz verbindet Endgeräte und spezialisierte Netzwerkkomponenten, damit sie über vereinbarte Protokolle Daten austauschen und gemeinsame Dienste nutzen können. Netze reichen von wenigen persönlichen Geräten bis zum weltweiten Verbund des Internets. Für ihren Betrieb sind nicht nur Technik und Leistung wichtig, sondern ebenso Sicherheit, Verfügbarkeit, Datenschutz und verantwortlicher Umgang mit vernetzten Systemen.',
    sections: [
      { heading: 'Was ist ein Computernetz?', paragraphs: [
        'Ein Computer- oder Rechnernetz ist ein Verbund kommunikationsfähiger Systeme. Dazu gehören klassische Computer und Server ebenso wie Smartphones, Drucker, Kameras, Sensoren, Maschinensteuerungen und andere IoT-Geräte. Die Systeme tauschen Informationen über Übertragungsmedien nach festgelegten Regeln aus.',
        'Eine Cloud ist dabei kein einzelner Ort und auch kein eigenes Übertragungsmedium. Cloud Computing stellt gemeinsam genutzte Rechen-, Speicher-, Netzwerk- und Anwendungsressourcen bedarfsgerecht über ein Netz bereit.',
      ], bullets: ['Daten und Nachrichten austauschen', 'Gemeinsame Ressourcen wie Drucker, Speicher oder Internetzugänge nutzen', 'Geräte, Maschinen und Anlagen überwachen oder steuern', 'Informationen erfassen, verteilen und zentral oder verteilt verarbeiten', 'Dienste wie Webanwendungen, Dateiablagen, Kommunikation und Cloud-Ressourcen bereitstellen'] },
      { heading: 'Historische Entwicklung', timeline: [
        { label: '1960er-Jahre', text: 'ARPA fördert Forschung zu interaktiver Datenverarbeitung und paketvermittelten Netzen. 1968 erhält BBN den Auftrag zum Bau der Interface Message Processors, den frühen Paketvermittlern des ARPANET.' },
        { label: '1969', text: 'Das ARPANET nimmt mit vier Knoten an UCLA, SRI, UC Santa Barbara und der University of Utah den Betrieb auf. Es dient der Vernetzung räumlich getrennter Forschungssysteme und wird zu einer wichtigen Grundlage des Internets.' },
        { label: '1974', text: 'IBM veröffentlicht die Systems Network Architecture (SNA) für die Kommunikation von Terminals und Rechnern in hierarchisch organisierten Großrechnerumgebungen.' },
        { label: 'ab 1975', text: 'Digital Equipment Corporation führt DECnet ein. Das herstellerspezifische Protokollsystem entwickelt sich von direkt verbundenen Rechnern zu großen, routingfähigen Netzen. DECnet ist kein Vorläufer von Ethernet; spätere DECnet-Versionen konnten Ethernet als Übertragungstechnik verwenden.' },
        { label: '1983', text: 'Das ARPANET stellt auf TCP/IP um. Im selben Jahr erscheint IEEE 802.3 als Ethernet-Standard. TCP/IP ermöglicht die Kopplung unterschiedlicher Netze, Ethernet prägt kabelgebundene lokale Netze.' },
        { label: '1989/1990', text: 'Das ARPANET endet. Seine Aufgaben sind längst in größere Forschungs- und Internetstrukturen übergegangen; daher gab es nicht plötzlich nur noch ein einziges Netz.' },
        { label: '1990er-Jahre', text: 'Das World Wide Web und kommerzielle Internetzugänge beschleunigen die Verbreitung. IEEE 802.11 wird 1997 als erster WLAN-Standard veröffentlicht. Mobilfunknetze entwickeln sich später von GSM und paketorientierten Erweiterungen über UMTS und LTE bis zu 5G.' },
      ], paragraphs: ['Die häufig erzählte Behauptung, das ARPANET sei als dezentrales Atomkriegsnetz für die US-Luftwaffe gebaut worden, trifft nicht zu. Robustheit und die Kopplung verschiedener Übertragungstechniken waren wichtige Forschungsthemen; der ursprüngliche Zweck war jedoch die gemeinsame Nutzung räumlich verteilter Rechnerressourcen durch Forschungseinrichtungen.'] },
      { heading: 'Vernetzung heute und morgen', paragraphs: [
        'Vernetzung ist heute Bestandteil von Arbeitsplätzen, Rechenzentren, Produktionsanlagen, Fahrzeugen, Gebäuden und kritischen Infrastrukturen. Kabelgebundene Netze, WLAN, Mobilfunk, Satellitenkommunikation und spezialisierte Funkverfahren ergänzen einander.',
        'Moderne Fahrzeug- und Industrieanwendungen können Sensordaten zwischen Komponenten austauschen und frühzeitig auf Gefahren reagieren. Solche Funktionen benötigen klar definierte Zuständigkeiten, sichere Protokolle, kontrollierte Updates und einen sicheren Zustand bei Fehlern. Technische Machbarkeit ersetzt nicht die Prüfung von Datenschutz, Haftung, Sicherheit und gesellschaftlichen Folgen.',
      ], bullets: ['Cloud- und Rechenzentrumsdienste', 'Internet of Things und Gebäudeautomation', 'Industrie- und Produktionsnetze', 'Vernetzte Fahrzeuge und Verkehrssysteme', '5G, Edge Computing und nicht-terrestrische Netze'] },
      { heading: 'Grundbestandteile eines Netzes', image: { src: '/images/network/grundlagen/netzwerk-bestandteile.svg', alt: 'Endgeräte kommunizieren über Zugangsnetz, Switch, Router und verschiedene Übertragungsmedien mit lokalen und entfernten Diensten', caption: 'Ein Netz entsteht aus kommunikationsfähigen Endgeräten, Übertragungsmedien, aktiven Netzwerkkomponenten, Protokollen und bereitgestellten Diensten.' }, table: {
        headers: ['Bestandteil', 'Bedeutung', 'Beispiele'],
        rows: [
          ['Endgeräte und Dienste', 'Erzeugen, verarbeiten oder nutzen Daten.', 'PC, Server, Smartphone, Drucker, Sensor, Webdienst'],
          ['Übertragungsmedium', 'Transportiert physische Signale.', 'Twisted-Pair-Kabel, Glasfaser, Koaxialkabel, Funk'],
          ['Netzwerkkomponenten', 'Verbinden Teilnehmer, Segmente oder Netze und steuern Datenwege.', 'Switch, Access Point, Router, Firewall'],
          ['Protokolle', 'Definieren Format, Reihenfolge und Bedeutung der ausgetauschten Informationen.', 'Ethernet, WLAN, IP, TCP, UDP, DNS, HTTP'],
          ['Adressierung und Namen', 'Machen Kommunikationspartner und Dienste auffindbar.', 'MAC-Adresse, IP-Adresse, Portnummer, DNS-Name'],
        ],
      }, paragraphs: ['Bluetooth und WLAN übertragen über elektromagnetische Wellen. Umgangssprachlich wird dafür „Luft“ als Medium gesagt; technisch breiten sich die Signale jedoch in einem physikalischen Raum aus. USB ist primär ein Peripheriebus und nicht automatisch ein Computernetz, kann aber beispielsweise für USB-Tethering oder spezielle Punkt-zu-Punkt-Verbindungen genutzt werden.'] },
      { heading: 'Räumliche Ausdehnung von Netzen', paragraphs: ['Die Kürzel beschreiben typische Größenordnungen und Einsatzbereiche, aber keine weltweit verbindlichen Kilometergrenzen. Technik, Eigentum und Betriebsverantwortung sind häufig aussagekräftiger als eine feste Entfernung. Ein WLAN ist eine Funkvariante eines LAN und keine zusätzliche Größenklasse.'], table: {
        headers: ['Begriff', 'Ausgeschrieben', 'Typischer Bereich', 'Beispiele'],
        rows: [
          ['PAN', 'Personal Area Network', 'Unmittelbare Umgebung einer Person', 'Bluetooth-Verbindungen zwischen Smartphone, Headset und Wearable'],
          ['LAN / WLAN', 'Local Area Network / Wireless LAN', 'Wohnung, Büro, Gebäude oder begrenztes Gelände', 'Heimnetz, Büronetz, Schulungsraum'],
          ['CAN', 'Campus Area Network', 'Mehrere nahe Gebäude oder ein Betriebsgelände', 'Hochschule, Klinik- oder Unternehmenscampus'],
          ['MAN', 'Metropolitan Area Network', 'Stadt oder Ballungsraum', 'Kommunales Glasfasernetz, Metro-Ethernet'],
          ['WAN', 'Wide Area Network', 'Regionen, Länder oder Kontinente', 'Unternehmensstandorte über Provider-Netze oder VPN'],
          ['GAN', 'Global Area Network', 'Weltweiter Verbund', 'Das Internet als globaler Verbund vieler autonom betriebener Netze'],
        ],
      } },
      { heading: 'Serielle und parallele Übertragung', paragraphs: ['Seriell und parallel beschreiben, wie viele Datenleitungen gleichzeitig Bits übertragen. Aus der Leitungszahl allein lässt sich die Geschwindigkeit nicht ableiten. Moderne serielle Schnittstellen erreichen durch hohe Symbolraten, differenzielle Signalübertragung, mehrere serielle Lanes und effiziente Codierung sehr hohe Datenraten.'], table: {
        headers: ['Merkmal', 'Seriell', 'Parallel'],
        rows: [
          ['Übertragung', 'Bits laufen zeitlich nacheinander über eine Leitung oder Lane.', 'Mehrere Bits laufen gleichzeitig über mehrere Leitungen.'],
          ['Stärken', 'Weniger Leitungen; bei hohen Taktraten besser beherrschbare Laufzeitunterschiede.', 'Mehrere Bits pro Takt; auf kurzen, abgestimmten Wegen sinnvoll.'],
          ['Herausforderungen', 'Codierung, Taktrückgewinnung und Protokoll-Overhead.', 'Übersprechen und unterschiedliche Signallaufzeiten zwischen den Leitungen.'],
          ['Beispiele', 'Ethernet, USB, SATA, PCI Express', 'Speicherbus zwischen CPU und RAM; historische PATA- und Parallelports'],
        ],
      } },
      { heading: 'Synchrone und asynchrone Übertragung', table: {
        headers: ['Art', 'Funktionsprinzip', 'Einordnung und Beispiele'],
        rows: [
          ['Synchron', 'Sender und Empfänger leiten den Übertragungszeitpunkt aus einem gemeinsamen oder zurückgewonnenen Takt ab.', 'Ethernet-Empfänger synchronisieren sich auf den Signalstrom. Die Präambel unterstützt die Synchronisation, ist aber keine eigene Taktleitung.'],
          ['Asynchron', 'Zwischen einzelnen Zeichen besteht kein dauerhaft gemeinsamer Takt; jedes Zeichen wird mit Start- und Stoppelementen eingerahmt.', 'Klassische UART- beziehungsweise RS-232-Übertragung. Der zusätzliche Rahmen erzeugt Overhead.'],
        ],
      }, paragraphs: ['„Asynchron“ bedeutet nicht, dass keinerlei zeitliche Vereinbarung existiert: Beide Seiten müssen beispielsweise dieselbe Bitrate und dasselbe Zeichenformat verwenden. Pakete oder Frames sind ebenfalls nicht automatisch gleichbedeutend mit asynchroner Zeichenübertragung.'] },
      { heading: 'Simplex, Halbduplex und Vollduplex', image: { src: '/images/network/grundlagen/uebertragungsrichtungen.svg', alt: 'Vergleich von Simplex, Halbduplex und Vollduplex anhand von Richtungspfeilen', caption: 'Die Duplexart beschreibt die möglichen Kommunikationsrichtungen und ob beide Richtungen gleichzeitig genutzt werden können.' }, table: {
        headers: ['Betriebsart', 'Kommunikation', 'Beispiele'],
        rows: [
          ['Simplex', 'Nur in einer festgelegten Richtung.', 'Klassischer Rundfunk als anschauliches Beispiel'],
          ['Halbduplex', 'In beide Richtungen, aber nicht gleichzeitig.', 'Sprechfunk; WLAN-Medium wird von Stationen zeitlich geteilt'],
          ['Vollduplex', 'In beide Richtungen gleichzeitig.', 'Geswitchtes Ethernet; viele Punkt-zu-Punkt-Glasfaserverbindungen mit getrennten Sende- und Empfangswegen'],
        ],
      }, paragraphs: ['Die Duplexart hängt von Technik und Betriebsweise ab, nicht pauschal vom Kabelmaterial. Koaxial- und Glasfaserverbindungen können je nach System simplex, halbduplex oder vollduplex arbeiten.'] },
      { heading: 'Typische Geräte und Funktionen', paragraphs: ['OSI-Schichten helfen bei der Einordnung, sind aber kein unveränderliches Etikett für ein vollständiges Gerät. Ein Heimrouter kann beispielsweise Routing, Switching, WLAN, NAT, DHCP und Firewallfunktionen in einem Gehäuse vereinen. Entscheidend ist deshalb die betrachtete Funktion.'], table: {
        headers: ['Gerät oder Rolle', 'Kernaufgabe', 'Typische Einordnung'],
        rows: [
          ['Node / Knoten', 'Beliebiges adressierbares oder weiterleitendes System im Netz.', 'Je nach Funktion auf einer oder mehreren Schichten'],
          ['Repeater', 'Regeneriert beziehungsweise wiederholt physische Signale.', 'Bitübertragungsschicht'],
          ['Hub', 'Mehrport-Repeater; verteilt eingehende Signale an alle anderen Ports.', 'Bitübertragungsschicht; heute weitgehend durch Switches ersetzt'],
          ['Modem', 'Moduliert und demoduliert Signale für ein bestimmtes Zugangsmedium.', 'Vor allem physische Übertragung; etwa DSL-, Kabel- oder Mobilfunkmodem'],
          ['Bridge / Layer-2-Switch', 'Leitet Frames anhand von MAC-Adressen zwischen Netzsegmenten oder Ports weiter.', 'Sicherungsschicht'],
          ['Router', 'Leitet IP-Pakete zwischen unterschiedlichen IP-Netzen weiter und wählt Routen.', 'Vermittlungsschicht'],
          ['Layer-3-Switch', 'Kombiniert schnelles LAN-Switching mit Routingfunktionen, häufig für VLANs.', 'Sicherungs- und Vermittlungsschicht'],
          ['Access Point', 'Bindet WLAN-Stationen an ein lokales Netz an und übernimmt Funkzugangsfunktionen.', 'Vor allem Bitübertragungs- und Sicherungsschicht'],
          ['Gateway', 'Übersetzt oder vermittelt zwischen unterschiedlichen Protokollen, Anwendungen oder Systemwelten.', 'Kontextabhängig; „Default Gateway“ bezeichnet hingegen meist den zuständigen IP-Router'],
          ['Firewall', 'Prüft und erlaubt oder blockiert Datenverkehr anhand einer Sicherheitsrichtlinie.', 'Je nach Bauart von Netzwerk- und Transportschicht bis zur Anwendungsschicht'],
        ],
      } },
      { heading: 'Netze im Rechenzentrum', paragraphs: [
        'Rechenzentren verbinden Server, Speicher, Sicherheitskomponenten und externe Netze über redundante, leistungsfähige Strukturen. Statt ungeordneter Direktverkabelung werden Racks, Patchfelder, strukturierte Glasfaser- und Kupferverkabelung sowie zentral überwachte Switches eingesetzt.',
        'Typische moderne Architekturen trennen logische Netze durch VLANs oder Overlays, nutzen mehrere gleichwertige Pfade und automatisieren Konfiguration und Überwachung. Die genauen Verfahren werden in späteren Lernseiten zu Switching, Routing, VLAN und Netzwerkdiensten vertieft.',
      ] },
      { heading: 'Hersteller und Produktbereiche', paragraphs: ['Der Netzwerkmarkt umfasst Hersteller für Enterprise- und Provider-Netze, kleine und mittlere Umgebungen, Heimnetze sowie spezialisierte Sicherheitslösungen. Die Auswahl verändert sich durch Produktwechsel, Übernahmen und neue Anbieter; Markennamen sind daher Beispiele und keine technische Klassifikation oder Kaufempfehlung.'], table: {
        headers: ['Bereich', 'Beispiele aus dem Unterrichtsmaterial'],
        rows: [
          ['Enterprise, Campus und Provider', 'Cisco, HPE, Juniper Networks, Nokia, Dell'],
          ['KMU und Heimnetz', 'TP-Link, NETGEAR, D-Link, ASUS, devolo, Linksys, DrayTek, Ubiquiti, ALLNET'],
          ['Netzwerksicherheit', 'Barracuda, Sophos, Rohde & Schwarz Cybersecurity, F5, Radware, Fortinet, Securepoint, WatchGuard, SonicWall'],
        ],
      } },
    ],
    notes: [
      'Die ARPANET-Geschichte wurde korrigiert: Forschungsnetz statt vermeintliches Luftwaffen- oder Atomkriegsnetz.',
      'SNA, DECnet, TCP/IP, Ethernet, WLAN und Mobilfunk wurden zeitlich und technisch präziser eingeordnet.',
      'Starre Kilometergrenzen für PAN, LAN, MAN, WAN und GAN wurden durch typische Einsatzbereiche ersetzt und CAN ergänzt.',
      'Die pauschale Aussage, serielle Übertragung dauere achtmal so lange, wurde entfernt.',
      'Synchrone und asynchrone Übertragung sowie Simplex, Halb- und Vollduplex wurden technisch korrigiert.',
      'Netzwerkgeräte werden nach ihrer Funktion statt mit pauschalen, teilweise falschen OSI-Schichtangaben erklärt.',
      'Rechenzentrumsnetze und verbreitete Herstellerplattformen werden in ihrem heutigen Einsatz eingeordnet.',
    ],
    sources: [
      { label: 'DARPA: ARPANET - Entwicklung und vier erste Knoten', url: 'https://www.darpa.mil/news/features/arpanet' },
      { label: 'RFC Editor: RFC 1122 - Internet-Kommunikationsschichten', url: 'https://www.rfc-editor.org/rfc/rfc1122' },
      { label: 'IEEE: IEEE 802.11-1997', url: 'https://standards.ieee.org/ieee/802.11/1163/' },
      { label: 'Cisco: Grundlagen von Switches, Routern und Access Points', url: 'https://www.cisco.com/site/us/en/learn/topics/small-business/networking-basics.html' },
      { label: 'NIST: Definition von Cloud Computing', url: 'https://www.nist.gov/publications/nist-definition-cloud-computing' },
      { label: '3GPP: Überblick über das 5G-System', url: 'https://www.3gpp.org/technologies/5g-system-overview' },
      { label: 'Computer History Museum: DEC-Netzwerkentwicklung', url: 'https://archive.computerhistory.org/resources/text/DEC/dec.digital_%28DEC%29_timeline_1957-1997.102630354/networks.htm' },
    ],
  },
  '1-3-grundlagen-osi': {
    reviewedOn: '29. Juli 2026',
    intro: 'Das OSI-Referenzmodell ordnet Netzwerkkommunikation in sieben Schichten. Jede Schicht fasst bestimmte Aufgaben zusammen, nutzt Dienste der darunterliegenden Ebene und stellt der darüberliegenden Ebene Dienste bereit. Das Modell hilft beim Lernen, Planen und Eingrenzen von Fehlern; reale Protokollstapel setzen seine Grenzen jedoch nicht immer exakt um.',
    sections: [
      { heading: 'Warum ein Schichtenmodell?', paragraphs: [
        'Kommunikation funktioniert nur, wenn sich Systeme auf Schnittstellen, Formate und Abläufe verständigen. Ein Schichtenmodell zerlegt diese Gesamtaufgabe in überschaubare Bereiche. Dadurch lassen sich einzelne Techniken weiterentwickeln oder austauschen, solange ihre Schnittstellen und bereitgestellten Dienste kompatibel bleiben.',
        'OSI steht für Open Systems Interconnection. Das Basic Reference Model ist in ISO/IEC 7498-1 beschrieben. Es dient als gemeinsamer Bezugsrahmen zur Einordnung von Standards und ausdrücklich nicht als detaillierte Implementierungsvorschrift. Offen bedeutet in diesem Zusammenhang, dass Systeme anhand vereinbarter Standards Informationen austauschen können - nicht, dass Software zwingend quelloffen sein muss.',
      ] },
      { heading: 'Die sieben OSI-Schichten im Überblick', image: { src: '/images/network/grundlagen/osi-sieben-schichten.svg', alt: 'Sieben OSI-Schichten mit ihren Aufgaben und Beispielen', caption: 'Von der physischen Signalübertragung bis zu den Diensten für Anwendungen: Jede Schicht betrachtet einen abgegrenzten Aufgabenbereich.' }, table: {
        headers: ['Schicht', 'Kernaufgaben', 'Typische Begriffe und Beispiele'],
        rows: [
          ['7 Anwendung', 'Stellt Netzfunktionen für Anwendungsprozesse bereit und bildet die Schnittstelle zwischen Anwendung und Kommunikation.', 'HTTP, DNS, SMTP, IMAP, SSH, SNMP'],
          ['6 Darstellung', 'Vereinbart Syntax und Darstellung von Daten; übernimmt je nach System Codierung, Serialisierung, Kompression und Verschlüsselung.', 'UTF-8, JSON, ASN.1, Bildformate; TLS erfüllt mehrere Funktionen und lässt sich nicht sauber nur einer Schicht zuordnen'],
          ['5 Sitzung', 'Steuert Dialoge und Sitzungen, beispielsweise Aufbau, Synchronisation, Wiederaufnahme und geordnetes Beenden.', 'Sitzungsverwaltung in RPC- oder Anwendungsprotokollen; in TCP/IP meist Bestandteil der Anwendung'],
          ['4 Transport', 'Bietet Ende-zu-Ende-Transport zwischen Prozessen, nutzt Ports und kann segmentieren, ordnen, bestätigen sowie Fluss- und Überlastkontrolle bereitstellen.', 'TCP, UDP, SCTP, QUIC über UDP'],
          ['3 Vermittlung', 'Adressiert Endpunkte logisch und leitet Pakete über mehrere Netze weiter. Router entscheiden anhand von Routinginformationen über den nächsten Weg.', 'IPv4, IPv6, ICMP; Router und Layer-3-Switches'],
          ['2 Sicherung', 'Überträgt Frames über einen Link, verwendet Linkadressen, regelt den Medienzugriff und erkennt Übertragungsfehler. Eine erkannte Beschädigung bedeutet nicht automatisch, dass die Schicht selbst erneut überträgt.', 'Ethernet-MAC, IEEE 802.11 MAC, VLAN-Tags, PPP, Bridges und Switches'],
          ['1 Bitübertragung', 'Überträgt Bits als elektrische, optische oder elektromagnetische Signale und beschreibt physische beziehungsweise funktechnische Schnittstellen.', 'Kabel, Glasfaser, Funkkanal, Stecker, Transceiver, Leitungscodierung; Repeater und klassische Hubs'],
        ],
      } },
      { heading: 'Transportorientierte und anwendungsorientierte Sicht', paragraphs: [
        'Die Schichten 1 bis 4 werden häufig als transportorientiert zusammengefasst: Sie bringen Informationen über Links und Netze bis zum richtigen Prozess im Zielsystem. Die Schichten 5 bis 7 gelten als anwendungsorientiert und beschreiben Sitzungs-, Darstellungs- und Anwendungsfunktionen.',
        'Diese Zweiteilung ist didaktisch nützlich, aber keine harte technische Grenze. Verschlüsselung, Tunnel, Proxys oder moderne Protokolle wie QUIC kombinieren Funktionen, die im OSI-Lernmodell verschiedenen Ebenen zugeordnet werden können.',
      ] },
      { heading: 'Kapselung und Entkapselung', paragraphs: [
        'Beim Senden reicht eine Anwendung Daten nach unten weiter. Die beteiligten Protokolle ergänzen Steuerinformationen: Ein Transportprotokoll bildet beispielsweise ein TCP-Segment oder UDP-Datagramm, IP kapselt dieses in ein IP-Paket, und die Sicherungsschicht überträgt das Paket innerhalb eines Frames. Die Bitübertragungsschicht setzt den Frame als Signale auf dem Medium um.',
        'Am Ziel läuft der Vorgang in umgekehrter Richtung. Header werden ausgewertet und die Nutzdaten an die nächsthöhere Instanz übergeben. Die Bezeichnungen Daten, Segment beziehungsweise Datagramm, Paket, Frame und Bits helfen dabei, die jeweils betrachtete Protokolldateneinheit auseinanderzuhalten.',
      ], table: {
        headers: ['Ebene', 'Gebräuchliche Dateneinheit', 'Wichtige Identifikation'],
        rows: [
          ['Schicht 7 bis 5', 'Daten oder Nachricht', 'anwendungsabhängig, z. B. URL, Name oder Sitzungskennung'],
          ['Schicht 4', 'TCP-Segment / UDP-Datagramm', 'Quell- und Zielport'],
          ['Schicht 3', 'IP-Paket beziehungsweise IP-Datagramm', 'Quell- und Ziel-IP-Adresse'],
          ['Schicht 2', 'Frame', 'Linkadressen, bei Ethernet MAC-Adressen'],
          ['Schicht 1', 'Bits und Signale', 'physische oder funktechnische Übertragung'],
        ],
      } },
      { heading: 'Endsysteme und Vermittlungskomponenten', image: { src: '/images/network/grundlagen/osi-kommunikationsweg.svg', alt: 'Kommunikationsweg über Endsystem, Switch und Router', caption: 'Endsysteme verarbeiten die Kommunikation bis zur Anwendung. Ein klassischer Switch leitet Frames weiter, ein Router IP-Pakete zwischen Netzen.' }, paragraphs: [
        'Ein Endsystem verarbeitet für eine normale Anwendung alle benötigten Ebenen. Ein klassischer Layer-2-Switch wertet vor allem Informationen der Sicherungsschicht aus und überträgt Signale über Schicht 1. Ein Router entfernt den eingehenden Link-Layer-Rahmen, verarbeitet das IP-Paket auf Schicht 3 und kapselt es für den nächsten Link in einen neuen Frame.',
        'Gerätebezeichnungen geben nur die Hauptfunktion an. Multilayer-Switches, Firewalls, Load Balancer, VPN-Gateways und Proxys können Informationen aus mehreren Schichten auswerten. Ein teureres Gerät ist deshalb nicht einfach ein Switch, der pauschal „Schicht 3 bis 7 beherrscht“, sondern übernimmt konkret definierte Zusatzfunktionen.',
      ] },
      { heading: 'Welche Informationen bleiben Ende-zu-Ende?', paragraphs: [
        'Transport- und Anwendungsinformationen sind grundsätzlich für die Endpunkte bestimmt. Router leiten IP-Pakete hop-by-hop weiter und verändern dabei notwendige Felder, beispielsweise den IPv4-TTL- beziehungsweise IPv6-Hop-Limit-Wert. Ethernet-MAC-Adressen und Frame-Prüfsummen gelten nur auf dem jeweiligen Link und werden beim Wechsel auf einen neuen Link ersetzt.',
        'Middleboxes können diese einfache Sicht erweitern: NAT verändert Adress- und oft Portinformationen, Firewalls prüfen Header oder Sitzungszustände, Proxys beenden Anwendungsverbindungen und bauen neue auf. Das OSI-Modell bleibt trotzdem hilfreich, solange klar benannt wird, welche Funktion tatsächlich betrachtet wird.',
      ] },
      { heading: 'OSI und TCP/IP sind nicht identisch', image: { src: '/images/network/grundlagen/osi-tcpip-vergleich.svg', alt: 'Zuordnung der sieben OSI-Schichten zu den vier TCP-IP-Ebenen', caption: 'Die Internetprotokollfamilie fasst mehrere OSI-Aufgaben zusammen. Eine Zuordnung ist daher eine Annäherung und keine mathematisch exakte Abbildung.' }, paragraphs: [
        'Die praktisch eingesetzte Internetarchitektur verwendet üblicherweise die Ebenen Netzzugang beziehungsweise Link, Internet, Transport und Anwendung. RFC 1122 beschreibt Link-, Internet- und Transportschicht; die Anwendungsebene wird zusammen mit RFC 1123 behandelt. Darstellungs- und Sitzungsfunktionen sind in dieser Architektur meist in Anwendungen oder Bibliotheken integriert.',
        'Ethernet umfasst beispielsweise Funktionen aus OSI-Schicht 1 und 2. IEEE 802 unterteilt die Sicherungsschicht zusätzlich in MAC und LLC. ARP liegt funktional an der Grenze zwischen Link- und Internetebene und sollte nicht als unumstrittenes Musterbeispiel genau einer OSI-Schicht auswendig gelernt werden.',
      ] },
      { heading: 'Protokolle lassen sich nicht immer exakt einsortieren', table: {
        headers: ['Beispiel', 'Sinnvolle Einordnung', 'Warum die Grenze unscharf ist'],
        rows: [
          ['Ethernet', 'OSI 1 und 2', 'IEEE 802.3 beschreibt physische Varianten und MAC-Funktionen. CSMA/CD betrifft geteiltes Halbduplex-Ethernet; modernes geswitchtes Ethernet arbeitet üblicherweise vollduplex.'],
          ['WLAN', 'OSI 1 und 2', 'IEEE 802.11 enthält Funkverfahren der PHY und den WLAN-Medienzugriff der MAC.'],
          ['ARP', 'Grenze Link / Internet', 'ARP löst IPv4-Adressen in Linkadressen auf und wird direkt in Link-Layer-Frames transportiert.'],
          ['TLS', 'oberhalb Transport, mit Darstellungs- und Sitzungsfunktionen', 'TLS nutzt typischerweise einen Transportdienst, stellt Sicherheit aber Anwendungen bereit und passt nicht eindeutig nur in OSI-Schicht 5 oder 6.'],
          ['QUIC', 'Transportfunktionen über UDP mit integrierter Sicherheit', 'QUIC nutzt UDP, enthält jedoch eigene zuverlässige Streams, Überlastkontrolle und TLS-basierte Sicherheit.'],
          ['VPN und Tunnel', 'abhängig vom Verfahren', 'Ein Tunnel kapselt ein Protokoll in ein anderes; deshalb kann ein inneres Paket als Nutzlast einer niedrigeren oder gleichen Protokollebene erscheinen.'],
        ],
      } },
      { heading: 'Das OSI-Modell bei der Fehlersuche', paragraphs: [
        'In der Praxis ist das Modell besonders als strukturierte Prüfreihenfolge nützlich. Die Fehlersuche muss nicht starr unten beginnen, doch jede Beobachtung sollte einer überprüfbaren Funktion zugeordnet werden.',
      ], table: {
        headers: ['Prüfebene', 'Beispielfragen'],
        rows: [
          ['1 Physisch', 'Ist das Medium verbunden? Besteht Link? Sind Funkpegel, Transceiver, Pinbelegung und Geschwindigkeit plausibel?'],
          ['2 Sicherung', 'Ist das richtige VLAN aktiv? Lernt der Switch MAC-Adressen? Gibt es Framefehler oder Probleme beim WLAN-Medienzugriff?'],
          ['3 Vermittlung', 'Sind IP-Adresse, Präfix, Gateway und Routing korrekt? Erreicht ein IP-Paket das Zielnetz?'],
          ['4 Transport', 'Ist der benötigte TCP- oder UDP-Port erreichbar? Kommt ein TCP-Verbindungsaufbau zustande?'],
          ['5 bis 7 Anwendung', 'Funktionieren Namensauflösung, Anmeldung, Zertifikatsprüfung, Protokollsyntax und der eigentliche Dienst?'],
        ],
      } },
      { heading: 'Merksätze richtig verwenden', paragraphs: [
        'Der englische Merksatz „Please Do Not Throw Salami Pizza Away“ führt von Schicht 1 bis 7: Physical, Data Link, Network, Transport, Session, Presentation, Application. Von oben nach unten wird häufig „All People Seem To Need Data Processing“ verwendet.',
        'Merksätze helfen bei der Reihenfolge, ersetzen aber nicht das Verständnis der Aufgaben. Für Prüfungen ist wichtiger, anhand einer konkreten Funktion zu begründen, warum sie einer Ebene zugeordnet oder als schichtübergreifend eingeordnet wird.',
      ] },
    ],
    notes: [
      'Das OSI-Modell wurde als Referenz- und Lernmodell statt als zwingende Implementierungsvorschrift eingeordnet.',
      'Die Aufgaben aller sieben Schichten wurden präzisiert und um heutige Beispiele ergänzt.',
      'Die Aussage eines generell fehlerfreien Transfers auf Schicht 2 wurde durch Fehlererkennung und protokollabhängige Wiederholung ersetzt.',
      'CSMA/CD wurde auf gemeinsam genutztes Halbduplex-Ethernet begrenzt; geswitchtes Vollduplex-Ethernet wurde ergänzt.',
      'Switch, Router, Multilayer-Switch, Firewall, Proxy und Gateway wurden anhand ihrer konkreten Funktionen statt pauschaler Schichtangaben unterschieden.',
      'Die TCP/IP-Architektur wurde vom OSI-Modell getrennt; ARP, TLS, QUIC und Tunnel wurden als Beispiele für unscharfe Schichtgrenzen aufgenommen.',
      'Kapselung, Protokolldateneinheiten und die Veränderung von Frames auf jedem Link wurden ausführlicher dargestellt.',
      'Die historische Protokollliste wurde nicht ersatzlos gestrichen, sondern durch prüfungs- und praxisrelevante aktuelle Beispiele sowie eine Einordnung historischer Verfahren ersetzt.',
    ],
    sources: [
      { label: 'ISO: ISO/IEC 7498-1 - OSI Basic Reference Model', url: 'https://www.iso.org/standard/20269.html' },
      { label: 'RFC Editor: RFC 1122 - Internet Hosts, Communication Layers', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
      { label: 'RFC Editor: RFC 1123 - Application and Support', url: 'https://www.rfc-editor.org/rfc/rfc1123.html' },
      { label: 'IEEE: IEEE 802.3 Ethernet', url: 'https://standards.ieee.org/ieee/802.3/7071/' },
      { label: 'IEEE: IEEE 802.11 WLAN', url: 'https://standards.ieee.org/ieee/802.11/1163/' },
      { label: 'RFC Editor: RFC 8200 - IPv6 Specification', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'RFC Editor: RFC 9293 - Transmission Control Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      { label: 'RFC Editor: RFC 768 - User Datagram Protocol', url: 'https://www.rfc-editor.org/rfc/rfc768.html' },
      { label: 'RFC Editor: RFC 9000 - QUIC', url: 'https://www.rfc-editor.org/rfc/rfc9000.html' },
    ],
  },
  '1-2-grundlagen-topologien': {
    reviewedOn: '29. Juli 2026',
    intro: 'Eine Netzwerktopologie beschreibt, wie Knoten und Verbindungen eines Netzes angeordnet sind und welche Wege Daten nehmen können. Sie beeinflusst Verkabelungsaufwand, Erweiterbarkeit, Leistung, Fehlertoleranz und Betrieb. Physische und logische Topologie müssen dabei nicht identisch sein.',
    sections: [
      { heading: 'Topologie als Modell aus Knoten und Kanten', paragraphs: [
        'In einer schematischen Darstellung stehen Knoten für Endgeräte oder Netzwerkkomponenten und Kanten für direkte Kommunikationsverbindungen. Das Modell abstrahiert von Kabellängen, Steckern und konkreten Produkten und macht Abhängigkeiten sowie alternative Wege sichtbar.',
        'Eine Topologie allein garantiert noch keine Ausfallsicherheit. Entscheidend sind zusätzlich redundante Komponenten, unabhängige Leitungswege, geeignete Protokolle, ausreichende Kapazität und ein getestetes Wiederanlaufkonzept.',
      ] },
      { heading: 'Physische und logische Topologie', table: {
        headers: ['Sichtweise', 'Beschreibt', 'Beispiele'],
        rows: [
          ['Physische Topologie', 'Tatsächliche Geräte, Anschlüsse, Kabel- und Funkverbindungen.', 'Endgeräte sind sternförmig mit einem Switch oder Access Point verbunden.'],
          ['Logische Topologie', 'Kommunikationsbeziehungen und Datenfluss unabhängig von der sichtbaren Verkabelung.', 'VLANs bilden mehrere logische Netze auf derselben physischen Infrastruktur; ein Overlay erzeugt virtuelle Verbindungen über ein anderes Netz.'],
        ],
      }, paragraphs: ['Historisches Token Ring konnte mit einer zentralen Verkabelungseinheit physisch sternförmig aufgebaut sein, während die Stationen logisch einen Ring bildeten. Bei WLAN ist die Infrastruktur häufig physisch sternähnlich um einen Access Point organisiert; das Funkmedium bleibt jedoch gemeinsam genutzt. Die Bezeichnung „logischer Bus“ ist dafür nur ein vereinfachtes Lernmodell.'] },
      { heading: 'Peer-to-Peer und Punkt-zu-Punkt', paragraphs: [
        'Peer-to-Peer beschreibt primär ein Rollen- und Organisationsmodell: Teilnehmer können Dienste sowohl anfordern als auch selbst anbieten. Es ist keine einzelne physische Topologie. Ein Peer-to-Peer-System kann über Stern-, Mesh- oder Internetstrukturen betrieben werden.',
        'Eine direkte Verbindung zwischen genau zwei Geräten heißt Punkt-zu-Punkt-Verbindung. Moderne Ethernet-Schnittstellen erkennen die Aderzuordnung üblicherweise automatisch; ein spezielles Crossover-Kabel ist deshalb meist nicht mehr erforderlich. VPNs können zwei Endpunkte verbinden, aber auch Hub-and-Spoke-, Remote-Access- oder vollständig vermaschte Strukturen bilden. Sie sind daher nicht grundsätzlich Peer-to-Peer-Netze.',
      ], table: {
        headers: ['Stärken', 'Grenzen'],
        rows: [['Direkter Ressourcenaustausch, verteilte Last und bei kleinen Gruppen geringe Einstiegshürde.', 'Berechtigungen, Datensicherung, Updates und Verfügbarkeit müssen ohne zentrale Rolle konsequent organisiert werden.']],
      } },
      { heading: 'Bus, Ring und Stern', image: { src: '/images/network/grundlagen/topologien-bus-ring-stern.svg', alt: 'Schematische Darstellung von Bus-, Ring- und Sterntopologie', caption: 'Bus, Ring und Stern unterscheiden sich vor allem durch gemeinsames Medium, geschlossenen Pfad oder zentrale Komponente.' }, table: {
        headers: ['Topologie', 'Aufbau und heutige Einordnung', 'Stärken', 'Grenzen'],
        rows: [
          ['Bus', 'Alle Stationen teilen einen durchgehenden Übertragungsweg. Klassisches Koaxial-Ethernet mit 10BASE2 oder 10BASE5 arbeitete so; modernes geswitchtes Ethernet normalerweise nicht.', 'Wenig Kabel und einfacher Grundaufbau.', 'Unterbrechung oder fehlerhafte Terminierung kann das Segment stören; gemeinsames Medium begrenzt Kapazität und erzeugt Kollisionsmöglichkeiten.'],
          ['Ring', 'Jeder Knoten beziehungsweise Netzkoppler ist mit zwei Nachbarn verbunden. Historische Beispiele sind Token Ring und FDDI; Ringe werden weiterhin in Industrie-, Campus-, Provider- und optischen Transportnetzen eingesetzt.', 'Geordnete Wege; mit Doppelring oder Schutzschaltung sind alternative Pfade möglich.', 'Ein einfacher Ring ist von Leitung oder Knoten abhängig; Redundanz benötigt Umschaltlogik und sorgfältige Planung.'],
          ['Stern', 'Jede Station besitzt eine eigene Verbindung zu einer zentralen Komponente. Das ist der typische physische Aufbau moderner Ethernet-LANs und WLAN-Infrastrukturen.', 'Einzelne Teilnehmerleitungen sind unabhängig; Erweiterung, Fehlersuche und hohe Vollduplex-Datenraten sind gut beherrschbar.', 'Die zentrale Komponente und ihre Uplinks sind kritische Abhängigkeiten; Redundanz erhöht Kosten und Planungsaufwand.'],
        ],
      } },
      { heading: 'Mesh, Baum und Zellen', image: { src: '/images/network/grundlagen/topologien-mesh-baum-zelle.svg', alt: 'Schematische Darstellung von Mesh-, Baum- und Zellentopologie', caption: 'Vermaschung schafft alternative Pfade, Baumstrukturen bilden Hierarchien und Funkzellen beschreiben räumliche Versorgungsbereiche.' }, table: {
        headers: ['Topologie', 'Aufbau und Einsatz', 'Stärken', 'Grenzen'],
        rows: [
          ['Teil- oder Vollmesh', 'Bei Vollmesh ist jeder Knoten direkt mit jedem anderen verbunden; bei Teilmesh existieren nur ausgewählte Mehrfachwege. Vermaschung ist in WANs, Funknetzen, Provider-Netzen und zwischen Rechenzentrums-Switches verbreitet.', 'Alternative Pfade und hohe Fehlertoleranz.', 'Mehr Verbindungen, komplexeres Routing, höhere Kosten und größerer Betriebsaufwand. Vollmesh wächst mit n(n-1)/2 Verbindungen.'],
          ['Baum / Hierarchie', 'Mehrere Sterne werden in Ebenen verbunden, beispielsweise Etagen-, Gebäude- und Campusverteilung. Auch Hub-and-Spoke-Strukturen besitzen hierarchische Eigenschaften.', 'Gut strukturierbar, skalierbar und schrittweise erweiterbar.', 'Ausfall eines übergeordneten Knotens oder Uplinks trennt ohne Redundanz einen ganzen Unterbaum; die Wurzel kann zum Engpass werden.'],
          ['Zelle', 'Eine Basisstation oder ein Access Point versorgt einen räumlichen Funkbereich. Benachbarte Zellen können sich für Übergaben und lückenlose Versorgung überlappen. Beispiele sind DECT, WLAN, LTE und 5G.', 'Teilnehmer sind mobil; mehrere Zellen erweitern Abdeckung und Kapazität.', 'Reichweite und Qualität hängen unter anderem von Frequenz, Sendeleistung, Antennen, Hindernissen, Interferenzen und Teilnehmerlast ab.'],
        ],
      } },
      { heading: 'Topologien in heutigen Rechenzentren', paragraphs: [
        'Die pauschale Aussage, vermaschte Netze würden im Rechenzentrum nicht eingesetzt, ist überholt. Vollmesh zwischen allen Servern wäre unpraktisch, doch moderne Leaf-Spine-Fabrics bilden zwischen jeder Leaf- und jeder Spine-Ebene viele gleichwertige Pfade. Aus Sicht der Switches ist dies eine gezielte Teilvermaschung.',
        'Redundante Links, Equal-Cost Multipath und geeignete Routing- oder Fabric-Protokolle verteilen Datenverkehr und erlauben den Weiterbetrieb bei einzelnen Ausfällen. Die physische Topologie, die logische Mandantentrennung und die darüberliegenden Overlay-Netze werden getrennt geplant.',
      ] },
      { heading: 'Dämpfung und Signalqualität', paragraphs: [
        'Dämpfung ist die Abnahme der Signalleistung auf einem Übertragungsweg. Sie wird als Verhältnis typischerweise in Dezibel (dB) angegeben, nicht in Hertz. Hertz beschreibt eine Frequenz. Reale Datensignale bestehen außerdem nicht zwingend aus einer einzelnen Sinusschwingung, sondern können viele Frequenzanteile enthalten.',
        'Mit zunehmender Strecke steigen Verluste durch Leiterwiderstand, dielektrische Effekte, Steckverbindungen, Faserabsorption, Biegungen oder Freiraumdämpfung. Empfänger benötigen einen ausreichenden Signalabstand. Standards begrenzen deshalb Segmentlängen und definieren Leistungsbudgets; Repeater, Switches oder optische Verstärker können je nach Technik neue Abschnitte ermöglichen.',
      ], table: {
        headers: ['Größe', 'Einheit', 'Aussage'],
        rows: [
          ['Frequenz', 'Hertz (Hz)', 'Schwingungen beziehungsweise Perioden pro Sekunde.'],
          ['Dämpfung', 'Dezibel (dB)', 'Verhältnis zwischen Eingangs- und Ausgangsleistung eines Übertragungswegs.'],
          ['Signal-Rausch-Abstand', 'Dezibel (dB)', 'Abstand zwischen Nutzsignal und Störanteilen.'],
        ],
      } },
      { heading: 'Bandbreite, Datenrate und Durchsatz', paragraphs: [
        'Der Begriff Bandbreite wird in zwei Bedeutungen verwendet. Physikalisch ist er der genutzte Frequenzbereich in Hertz. Im Netzwerkalltag meint „Bandbreite“ oft die nominelle Kapazität eines Links in bit/s. Für eindeutige technische Aussagen sollten die Begriffe und Einheiten ausdrücklich genannt werden.',
        'Bitrate oder Leitungsdatenrate bezeichnet Bits pro Sekunde. Durchsatz ist die tatsächlich transportierte Datenmenge unter festgelegten Bedingungen. Goodput zählt nur die für die Anwendung nutzbaren Daten und lässt Protokollköpfe sowie Wiederholungen außen vor. Die tatsächliche Dateikopierrate ist daher normalerweise kleiner als die nominelle Linkrate.',
      ], table: {
        headers: ['Schreibweise', 'Bedeutung', 'Beispiel'],
        rows: [
          ['Mbit/s oder Mbps', 'Megabit pro Sekunde', '100 Mbit/s = 100.000.000 bit/s'],
          ['MB/s oder MBps', 'Megabyte pro Sekunde', '1 MB/s = 1.000.000 Byte/s = 8 Mbit/s'],
          ['MiB/s', 'Mebibyte pro Sekunde', '1 MiB/s = 1.048.576 Byte/s'],
        ],
      } },
      { heading: 'Symbolrate und Baud', paragraphs: [
        'Die Symbolrate gibt an, wie viele unterscheidbare Signalzustände pro Sekunde übertragen werden. Ihre Einheit ist Baud (Bd). Ein Symbol ist kein Byte. Je nach Modulation kann ein Symbol ein Bit, mehrere Bits oder zusammen mit Codierung nur einen Teil der Nutzinformation repräsentieren.',
        'Für eine vereinfachte Modulation ohne zusätzliche Codierungsanteile gilt: Bitrate = Symbolrate x Bits pro Symbol. Überträgt eine Modulation beispielsweise vier mögliche Zustände, können diese log2(4) = 2 Bits je Symbol darstellen. 10 MBaud ergeben dann theoretisch 20 Mbit/s Rohbitrate.',
      ] },
      { heading: 'Latenz und Round Trip Time', paragraphs: [
        'Latenz ist eine Verzögerungszeit. Sie entsteht durch Signalausbreitung, Serialisierung, Weiterleitung in Geräten und Warteschlangen. Große Entfernung erhöht die Ausbreitungsverzögerung, aber auch überlastete oder langsam verarbeitende Komponenten können einen erheblichen Anteil verursachen.',
        'Die Round Trip Time (RTT) umfasst den Hinweg zum Ziel und den Rückweg zur Quelle. Sie ist nicht die einfache One-Way-Latenz. Das Werkzeug ping misst die Zeit zwischen ICMP Echo Request und Echo Reply einschließlich der Verarbeitung an Endsystemen. Priorisierung, Filterung oder asymmetrische Wege können das Ergebnis beeinflussen.',
      ], table: {
        headers: ['Anteil', 'Bedeutung'],
        rows: [
          ['Ausbreitungsverzögerung', 'Entfernung geteilt durch Ausbreitungsgeschwindigkeit im Medium; Funk in Luft nähert sich Lichtgeschwindigkeit, Kabel und Glasfaser sind langsamer.'],
          ['Serialisierungsverzögerung', 'Zeit, um alle Bits eines Frames auf einen Link zu geben: Framegröße geteilt durch Linkrate.'],
          ['Verarbeitungsverzögerung', 'Prüfen, Klassifizieren und Weiterleiten in End- und Netzgeräten.'],
          ['Warteschlangenverzögerung', 'Wartezeit bei konkurrierendem Verkehr; stark lastabhängig und damit variabel.'],
        ],
      } },
      { heading: 'Warum Zugriffsverfahren nötig sind', paragraphs: [
        'Zugriffsverfahren regeln, wer ein gemeinsam genutztes Medium zu welchem Zeitpunkt verwenden darf. Nicht jedes heutige Netzwerk ist ein Shared Medium: Eine Vollduplex-Ethernet-Verbindung zwischen Endgerät und Switch besitzt einen exklusiven Punkt-zu-Punkt-Link und benötigt keine Kollisionsbehandlung.',
        'Bei Funk, historischen Hubs oder Koaxialsegmenten konkurrieren dagegen mehrere Stationen um dieselbe Ressource. Verfahren können Senderechte geplant beziehungsweise deterministisch vergeben oder durch Konkurrenz und Wartezeiten koordinieren.',
      ], image: { src: '/images/network/grundlagen/zugriffsverfahren.svg', alt: 'Vergleich von Token Passing, CSMA/CD und CSMA/CA', caption: 'Token Passing vergibt ein Senderecht; historisches CSMA/CD erkennt Kollisionen, während WLAN mit CSMA/CA die Wahrscheinlichkeit von Kollisionen reduziert.' } },
      { heading: 'Deterministischer Zugriff und Token Passing', paragraphs: [
        'Bei deterministischen oder geplanten Verfahren lässt sich der Zugang zeitlich vorhersagbarer gestalten. Das bedeutet nicht automatisch, dass jede Station immer exakt denselben Nutzdatenanteil erhält; Prioritäten und unterschiedliche Sendebedarfe sind möglich.',
        'Beim Token Passing wandert ein spezielles Senderecht logisch von Station zu Station. Nur der Token-Inhaber darf für eine begrenzte Zeit senden und gibt das Token anschließend weiter. Die maximale Wartezeit hängt unter anderem von Teilnehmerzahl, Token-Umlauf und erlaubter Sendezeit ab. Token Ring und FDDI sind bekannte historische Beispiele; geplante Verfahren bleiben in zeitkritischen Industrie- und Funkanwendungen relevant.',
      ] },
      { heading: 'CSMA/CD bei gemeinsamem Ethernet', paragraphs: [
        'CSMA/CD steht für Carrier Sense Multiple Access with Collision Detection. Stationen prüfen ein gemeinsam genutztes Ethernet-Medium, senden bei erkanntem Leerlauf und überwachen währenddessen das Signal. Treffen Übertragungen zusammen, wird die Kollision erkannt, die Übertragung abgebrochen und nach einer zufälligen, mit weiteren Versuchen wachsenden Wartezeit wiederholt.',
        'Das Verfahren gehört zu Halbduplex-Ethernet auf gemeinsamem Medium, beispielsweise 10BASE2, 10BASE5 oder Netzen mit Hubs. In modernem geswitchtem Vollduplex-Ethernet bildet jeder Switch-Port einen eigenen Punkt-zu-Punkt-Link; dort treten keine Ethernet-Kollisionen auf und CSMA/CD wird nicht verwendet.',
      ] },
      { heading: 'CSMA/CA im WLAN', paragraphs: [
        'CSMA/CA steht für Carrier Sense Multiple Access with Collision Avoidance. Eine WLAN-Station prüft das Funkmedium. Ist es für den erforderlichen Zwischenraum frei, zählt sie zusätzlich einen zufälligen Backoff herunter und sendet erst bei null. Wird das Medium belegt, pausiert der Zähler. Erfolgreiche Unicast-Frames werden normalerweise bestätigt; fehlt die Bestätigung, folgt ein erneuter Versuch mit vergrößertem Konkurrenzfenster.',
        'WLAN kann Kollisionen während des eigenen Sendens nicht zuverlässig erkennen. Das optionale RTS/CTS-Verfahren kann das Medium vor einer längeren Übertragung reservieren und hilft insbesondere bei verdeckten Stationen. Eine allgemeine Warnmeldung vor jedem Datenframe gibt es nicht. DIFS ist ein Distributed Interframe Space; die konkrete Dauer hängt von der verwendeten PHY ab.',
      ] },
      { heading: 'Kollisions- und Konkurrenzbereiche', paragraphs: [
        'Bei historischem Shared Ethernet umfasst eine Kollisionsdomäne alle Stationen, deren gleichzeitige Übertragungen miteinander kollidieren können. Bridges und Switches trennen solche Bereiche. Bei Vollduplex-Switchports gibt es praktisch keine Kollisionen; jeder Port ist ein eigener, kollisionsfreier Link.',
        'Ein WLAN-Kanal ist ein Konkurrenzbereich: Stationen innerhalb gegenseitiger Wahrnehmung teilen Airtime. Verdeckte Stationen, benachbarte Zellen auf demselben Kanal und fremde Sender können die nutzbare Kapazität beeinflussen. Kabelgebundenes LAN und WLAN besitzen getrennte Medienzugriffe, auch wenn ein Access Point Frames zwischen beiden weiterleitet.',
        'Eine pauschale Aussage von etwa 70 Prozent Verlust durch nichtdeterministischen Zugriff ist nicht belastbar. Effizienz hängt von Auslastung, Framegrößen, Teilnehmerzahl, Signalqualität, Protokolloverhead und Wiederholungen ab.',
      ] },
    ],
    notes: [
      'Peer-to-Peer wurde als Rollenmodell von Punkt-zu-Punkt und physischer Topologie getrennt; VPNs wurden nicht pauschal als Peer-to-Peer eingeordnet.',
      'Bus-Ethernet und CSMA/CD wurden als historische Shared-Medium-Techniken eingeordnet; modernes Ethernet arbeitet überwiegend sternförmig und vollduplex über Switches.',
      'Vermaschung wurde um reale heutige Einsätze in WAN, Funk, Provider-Netzen und Leaf-Spine-Rechenzentren ergänzt.',
      'Dämpfung wurde von Frequenz getrennt und mit der korrekten Einheit Dezibel erklärt.',
      'Mbit/s, MB/s, Durchsatz, Goodput, Symbolrate und Baud wurden fachlich korrigiert.',
      'RTT wurde als Hin- und Rückweg beschrieben und in ihre Verzögerungsanteile zerlegt.',
      'CSMA/CA wurde mit Carrier Sense, Interframe Space, Zufalls-Backoff, Bestätigung und optionalem RTS/CTS aktualisiert.',
      'Die unbelegte pauschale Aussage von 70 Prozent Netzverlust wurde entfernt.',
    ],
    sources: [
      { label: 'IEEE: IEEE 802.3 Ethernet und CSMA/CD', url: 'https://standards.ieee.org/ieee/802.3/7071/' },
      { label: 'IEEE: IEEE 802.11 WLAN', url: 'https://standards.ieee.org/ieee/802.11/1163/' },
      { label: 'Cisco: 802.11 DCF, Interframe Spaces und Random Backoff', url: 'https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/WANQoS.html' },
      { label: 'Cisco: Netzwerkdesign und Topologien', url: 'https://www.cisco.com/site/us/en/learn/topics/networking/what-is-network-design.html' },
      { label: 'Cisco: Aktuelle Mesh-, Hub-and-Spoke- und benutzerdefinierte SD-WAN-Topologien', url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/topology-support/support-for-topology-group-tagging-.html' },
      { label: 'RFC Editor: RFC 1242 - Latenz und Durchsatz', url: 'https://www.rfc-editor.org/rfc/rfc1242' },
      { label: 'RFC Editor: RFC 9065 - Goodput und RTT', url: 'https://www.rfc-editor.org/rfc/rfc9065' },
      { label: 'ITU: Einheit Baud und Symbolrate', url: 'https://www.itu.int/dms_pubrec/itu-r/rec/v/R-REC-V.607-2-199006-S!!PDF-E.pdf' },
      { label: 'NIST: Symbolrate ist nicht automatisch Bitrate', url: 'https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=934510' },
    ],
  },
  '2-2-netzwerkarchitekturen': {
    reviewedOn: '30. Juli 2026',
    intro: 'Ethernet ist die dominierende Technik für kabelgebundene lokale Netze. Hinter dem gemeinsamen Namen stehen jedoch sehr unterschiedliche Generationen: frühe Koaxial-Busnetze mit gemeinsamem Medium, heutige geswitchte Kupfernetze bis 10 Gbit/s am Arbeitsplatz sowie optische Verbindungen mit weit höheren Datenraten in Campus, Rechenzentrum und Provider-Netz. Diese Seite ordnet die historischen Grundlagen ein und verbindet sie mit Twisted Pair, Power over Ethernet, Lichtwellenleitern und strukturierter Gebäudeverkabelung.',
    sections: [
      { heading: 'Netzwerkkarte, Übertragungsmedium und Physical Layer', paragraphs: [
        'Ein Endsystem benötigt eine Netzwerkschnittstelle, häufig Network Interface Controller beziehungsweise NIC genannt. Der PHY-Teil der Schnittstelle setzt digitale Daten in elektrische, optische oder elektromagnetische Signale um. Zusätzlich werden ein geeignetes Medium, passende Steckverbinder und eine Gegenstelle benötigt. Bei kabelgebundenem Ethernet ist die Gegenstelle heute normalerweise ein Switch-Port; bei WLAN ist es häufig ein Access Point.',
        'Ethernet umfasst Funktionen der OSI-Schichten 1 und 2. Die konkrete Ethernet-Variante legt unter anderem Datenrate, Codierung, Medium und maximale Linklänge fest. MAC-Adressen, Frames und Switching gehören dagegen zur Sicherungsschicht und werden in den folgenden Kapiteln vertieft.',
      ] },
      { heading: 'Ethernet von der Busleitung zum Switch', image: { src: '/images/network/physical-layer/ethernet-entwicklung.svg', alt: 'Vergleich zwischen historischem Bus-Ethernet und modernem geswitchtem Ethernet', caption: '10BASE5 und 10BASE2 teilten ein Koaxialkabel. Im heutigen LAN besitzt jedes Endgerät normalerweise eine eigene Punkt-zu-Punkt-Verbindung zu einem Switch.' }, paragraphs: [
        'Das experimentelle Ethernet entstand ab 1973 bei Xerox PARC. Der später veröffentlichte DIX-Ethernet-Standard wurde gemeinsam von Digital Equipment Corporation, Intel und Xerox entwickelt; DECnet war dagegen eine eigene Protokollfamilie und nicht der Vorläufer von Ethernet. IEEE 802.3 standardisiert die Ethernet-Familie.',
        'Frühes Ethernet verwendete ein physisches Busnetz und Halbduplexbetrieb. Alle Stationen teilten sich eine Kollisionsdomäne und regelten den Zugriff mit CSMA/CD. Modernes Ethernet wird überwiegend über Switches aufgebaut. Jeder Port bildet einen eigenen Punkt-zu-Punkt-Link und arbeitet normalerweise vollduplex; Kollisionen und CSMA/CD spielen dort keine praktische Rolle mehr.',
        'Die Koaxialkabel der Busnetze bestanden aus Innenleiter, Dielektrikum, äußerem Schirmleiter und Schutzhülle. Bei 10BASE5 wurde ein externer Transceiver am dicken RG-8-Kabel angebracht und über ein AUI-Kabel mit der Station verbunden. 10BASE2 führte das dünnere RG-58-Kabel über BNC-T-Stücke direkt an die Netzwerkkarten. Beide Busenden benötigten einen Abschlusswiderstand von 50 Ohm.',
      ], table: {
        headers: ['Technik', 'Physischer Aufbau', 'Medium und Betrieb', 'Heutige Einordnung'],
        rows: [
          ['10BASE5 - Thick Ethernet', 'Bus, bis 500 m pro Segment, bis 100 Stationen', 'Dickes 50-Ohm-Koaxialkabel, Transceiver-Abgriff, 10 Mbit/s, Halbduplex', 'Historisch; wichtig zum Verständnis gemeinsamer Medien'],
          ['10BASE2 - Thin Ethernet', 'Bus, bis 185 m pro Segment, bis 30 Stationen', 'RG-58, BNC-T-Stücke, Abschlusswiderstände an beiden Enden, 10 Mbit/s', 'Historisch; Fehler an Kabel oder Abschluss konnten das ganze Segment stören'],
          ['10/100/1000BASE-T', 'Physischer Stern über Switch', 'Symmetrische Twisted-Pair-Verkabelung', 'Typischer LAN-Zugang; 1 Gbit/s ist weiterhin sehr verbreitet'],
          ['2.5/5/10GBASE-T', 'Physischer Stern über Switch', 'Twisted Pair mit steigenden Anforderungen an Kabel und Installation', 'Multigigabit für leistungsfähige Clients, Server und WLAN-Uplinks'],
          ['Optisches Ethernet', 'Punkt-zu-Punkt, Stern, Baum oder vermaschte Backbones', 'Singlemode- oder Multimodefaser mit optischen Transceivern', 'Campus, Rechenzentrum, Provider und große Reichweiten'],
        ],
      } },
      { heading: 'Token Ring und FDDI als historische Alternativen', paragraphs: [
        'Token Ring nach IEEE 802.5 organisierte das Senderecht durch ein umlaufendes Token. Typische Datenraten waren 4 und 16 Mbit/s; spätere 100-Mbit/s-Varianten konnten die Verdrängung durch preisgünstiges geswitchtes Ethernet nicht verhindern. Die physische Verkabelung war häufig sternförmig zu einer MAU, während der logische Datenweg einen Ring bildete.',
        'FDDI nutzte typischerweise einen gegenläufigen Doppelring aus Glasfaser mit 100 Mbit/s und konnte dadurch eine gewisse Ausfallsicherheit bieten. Beide Techniken sind heute Legacy-Technik: Sie sind für Geschichte und Fehlersuche in Altanlagen relevant, werden aber nicht für neue Standard-LANs geplant.',
      ] },
      { heading: 'Wie Ethernet-Bezeichnungen gelesen werden', paragraphs: [
        'Klassische Bezeichnungen folgen grob dem Schema Datenrate - Übertragungsart - Variantenkennung. Bei 10BASE5 bedeutet 10 eine Datenrate von 10 Mbit/s, BASE steht für Basisband und 5 verweist historisch auf ungefähr 500 m Segmentlänge. Bei 10BASE2 steht die 2 trotz 185 m nur näherungsweise für 200 m.',
        'Bei modernen Namen bilden Buchstaben die Reichweiten- oder Mediumsvariante ab. T steht typischerweise für Twisted Pair, SR für Short Reach und LR für Long Reach. Die Zahl vor BASE ist nicht immer direkt in Mbit/s geschrieben: 1000BASE-T steht für 1 Gbit/s, 10GBASE-T für 10 Gbit/s und 400GBASE-SR8 für 400 Gbit/s.',
        'Nicht jede ähnlich klingende Bezeichnung gehört zu IEEE 802.3. 1000BASE-T ist der verbreitete IEEE-Standard über vier Adernpaare. 1000BASE-TX bezeichnete dagegen eine separate TIA-Variante, die sich am Markt nicht durchsetzte. Für Planung und Fehlersuche müssen daher die genaue Schreibweise und die zugehörige Norm geprüft werden.',
      ], table: {
        headers: ['Beispiel', 'Datenrate', 'Medium / Charakteristik', 'Typische maximale Linklänge'],
        rows: [
          ['10BASE-F', '10 Mbit/s', 'Familie historischer Glasfaser-PHYs', 'variantenabhängig, bis 2 km bei 10BASE-FL'],
          ['100BASE-TX', '100 Mbit/s', 'Twisted Pair, zwei Adernpaare', '100 m'],
          ['100BASE-T4', '100 Mbit/s', 'Historische Variante über vier Paare Cat 3', '100 m'],
          ['100BASE-FX', '100 Mbit/s', 'Historische Glasfaservariante, typischerweise Multimode', 'bis 2 km bei Vollduplex'],
          ['1000BASE-T', '1 Gbit/s', 'Twisted Pair, vier Adernpaare gleichzeitig', '100 m'],
          ['2.5GBASE-T / 5GBASE-T', '2,5 / 5 Gbit/s', 'Twisted Pair; für vorhandene Cat-5e-/Cat-6-Infrastruktur entwickelt', 'typischerweise bis 100 m bei geeigneter Strecke'],
          ['10GBASE-T', '10 Gbit/s', 'Twisted Pair; Cat 6A für 100 m', '100 m mit Cat 6A'],
          ['1000BASE-SX', '1 Gbit/s', 'Multimodefaser, kurze Wellenlänge', 'abhängig vom Fasertyp bis etwa 550 m'],
          ['1000BASE-LX', '1 Gbit/s', 'Singlemode oder geeignete Multimode-Strecke, lange Wellenlänge', 'typisch 5 km auf Singlemode'],
          ['1000BASE-CX', '1 Gbit/s', 'Historisches abgeschirmtes Twinax-Kupferkabel', '25 m'],
          ['1000BASE-ZX', '1 Gbit/s', 'Herstellerspezifische Long-Haul-Optik, kein IEEE-802.3-PHY', 'herstellerabhängig, häufig etwa 70 km'],
          ['10GBASE-SR', '10 Gbit/s', 'Multimodefaser, Short Reach', 'abhängig vom Fasertyp, z. B. 300 m auf OM3 oder 400 m auf OM4'],
          ['10GBASE-LR', '10 Gbit/s', 'Singlemodefaser, Long Reach', '10 km'],
          ['10GBASE-CX4', '10 Gbit/s', 'Frühe Twinax-Kupfervariante', '15 m'],
        ],
      } },
      { heading: 'Basisband und Breitband richtig einordnen', paragraphs: [
        'Bei klassischem Basisband-Ethernet nutzt ein Ethernet-Signal den für den Link vorgesehenen Übertragungskanal. Das bedeutet nicht, dass ein Kabel grundsätzlich nur genau einen Dienst oder eine Frequenz enthalten kann: Moderne PHYs verwenden komplexe Codierungs- und Modulationsverfahren, und optische Systeme können mehrere Wellenlängen über dieselbe Faser führen.',
        '10BROAD36 war eine historische IEEE-802.3-Breitbandvariante mit 10 Mbit/s über 75-Ohm-Koaxialkabel und bis zu 3.600 m Systemausdehnung. Sie setzte sich im LAN nicht durch. Kabelfernsehen und andere Breitbandsysteme zeigen das Grundprinzip getrennter Frequenzbereiche, sind aber nicht mit modernem BASE-Ethernet gleichzusetzen.',
      ] },
      { heading: 'Twisted Pair und differenzielle Übertragung', image: { src: '/images/network/physical-layer/twisted-pair-t568.svg', alt: 'Gegenüberstellung der Aderbelegungen T568A und T568B', caption: 'T568A und T568B unterscheiden sich durch die Positionen des grünen und orangenen Paares. Beide Enden einer festen Verkabelungsstrecke werden nach demselben Schema aufgelegt.' }, paragraphs: [
        'Ein symmetrisches Kupferkabel enthält vier verdrillte Adernpaare. Der Sender überträgt komplementäre Signalanteile auf einem Paar; der Empfänger wertet hauptsächlich die Differenz aus. Eine Störung, die ähnlich in beide Adern einkoppelt, wird dadurch weitgehend unterdrückt. Entscheidend sind die Paarbildung, kontrollierte Impedanz und möglichst geringe Aufdrehung an der Anschlussstelle - nicht ein fester Pegel von plus oder minus 2,5 Volt.',
        '10BASE-T und 100BASE-TX verwenden ein Paar zum Senden und ein Paar zum Empfangen. 1000BASE-T und schnellere BASE-T-Verfahren nutzen alle vier Paare gleichzeitig und in beiden Richtungen. T568A und T568B legen die Aderfarben an den acht Kontakten fest. Beide sind zulässig; innerhalb einer festen Verkabelungsstrecke müssen beide Enden nach demselben Schema aufgelegt werden.',
      ] },
      { heading: 'Patchkabel, Crossover und Kaskadierung', paragraphs: [
        'Ein gewöhnliches Patchkabel ist an beiden Enden gleich belegt. Ein klassisches Crossover-Kabel kreuzt die Sende- und Empfangspaare und wurde beispielsweise für eine direkte Verbindung gleichartiger 10BASE-T- oder 100BASE-TX-Geräte verwendet. Auto MDI-X erkennt die erforderliche Zuordnung automatisch und ist bei modernen Schnittstellen weit verbreitet. Trotzdem sollte bei unbekannten oder älteren Geräten die technische Dokumentation geprüft werden.',
        'Früher wurden Hubs und Switches häufig über speziell gekreuzte Uplink-Ports kaskadiert. Moderne Switches besitzen normalerweise keine funktional getrennten Uplink-Buchsen mehr; geeignete Ports werden über Standard-Patchkabel, Auto MDI-X, SFP/SFP+-Module oder Direct-Attach-Kabel verbunden. Mehrere hintereinander geschaltete Switches funktionieren, erhöhen aber Latenz und Ausfallabhängigkeiten und benötigen ein sauberes Schleifen- und Bandbreitendesign.',
      ] },
      { heading: 'Kabelkategorien: Frequenz ist nicht Datenrate', paragraphs: [
        'Die Kategorie beschreibt Übertragungseigenschaften einer Verkabelung, beispielsweise den geprüften Frequenzbereich, Dämpfung, Rückflussdämpfung und Übersprechen. MHz ist deshalb nicht mit Mbit/s oder Gbit/s gleichzusetzen. Welche Datenrate möglich ist, hängt zusätzlich vom Ethernet-PHY, der Linklänge, Steckverbindern, Installation und Zertifizierung der gesamten Strecke ab.',
      ], table: {
        headers: ['Kategorie / Klasse', 'Spezifizierter Frequenzbereich', 'Typische Ethernet-Einordnung', 'Praxis'],
        rows: [
          ['Cat 3', 'bis 16 MHz', '10BASE-T; historisch auch 100BASE-T4', 'Legacy, nicht für neue Datenverkabelung'],
          ['Cat 5e / Klasse D', 'bis 100 MHz', '1000BASE-T bis 100 m; 2.5GBASE-T und je nach Strecke 5GBASE-T', 'Großer installierter Bestand'],
          ['Cat 6 / Klasse E', 'bis 250 MHz', '1000BASE-T bis 100 m; 2.5/5GBASE-T; 10GBASE-T nur verkürzt und installationsabhängig', 'Mehr Reserve als Cat 5e'],
          ['Cat 6A / Klasse EA', 'bis 500 MHz', '10GBASE-T bis 100 m', 'Empfehlenswerte Basis für neue leistungsfähige horizontale LAN-Verkabelung'],
          ['Cat 7 / 7A, Klassen F / FA', 'bis 600 / 1.000 MHz', '10GBASE-T; ISO/IEC- und EN-Klassen, nicht als TIA-Kategorie mit RJ45 definiert', 'In Europa verbreitet; Steckgesicht und Komponentenklasse beachten'],
          ['Cat 8, Klasse I / II', 'bis 2.000 MHz', '25GBASE-T / 40GBASE-T bis 30 m', 'Spezialfall für kurze Rechenzentrumsstrecken; nicht der übliche Bürostandard'],
        ],
      } },
      { heading: 'Power over Ethernet', paragraphs: [
        'Power over Ethernet speist ein Powered Device (PD) über dieselbe symmetrische Kupferverkabelung, die auch Daten transportiert. Die Energie liefert ein Power Sourcing Equipment (PSE), beispielsweise ein PoE-Switch oder ein Midspan-Injektor. Vor der Leistungsfreigabe erkennt und klassifiziert das PSE ein normkonformes PD; die Versorgung wird nicht einfach ungeprüft auf beliebige Endgeräte gelegt.',
        'Die Leistung am Endgerät ist wegen Kabelverlusten kleiner als die Leistung am PSE. Hohe PoE-Leistungen erhöhen die Erwärmung von Kabelbündeln, sodass Kabeltyp, Bündelgröße, Umgebungstemperatur und Installation berücksichtigt werden müssen.',
      ], table: {
        headers: ['PoE-Typ', 'IEEE-Grundlage', 'Genutzte Paare', 'Maximal am PSE', 'Mindestens am PD'],
        rows: [
          ['Typ 1', '802.3af', '2 Paare', '15,4 W', '13,0 W'],
          ['Typ 2', '802.3at', '2 Paare', '30 W', '25,5 W'],
          ['Typ 3', '802.3bt', '2 oder 4 Paare', 'bis 60 W', 'bis 51 W'],
          ['Typ 4', '802.3bt', '4 Paare', 'bis 90 W', 'bis 71,3 W'],
        ],
      }, bullets: ['Typische PDs: VoIP-Telefon, Access Point, Kamera, Sensor, Türsteuerung und Thin Client', 'Passive, herstellerspezifische PoE-Lösungen sind nicht automatisch IEEE-kompatibel und müssen getrennt betrachtet werden'] },
      { heading: 'Lichtwellenleiter: Aufbau und Übertragung', image: { src: '/images/network/physical-layer/glasfaser-singlemode-multimode.svg', alt: 'Aufbau einer Glasfaser und Vergleich der Lichtwege bei Singlemode und Multimode', caption: 'Der Kern führt das Licht durch den Übergang zum Mantel mit niedrigerem Brechungsindex. Singlemode unterdrückt mehrere Ausbreitungsmoden; Multimode erlaubt mehrere Lichtwege.' }, paragraphs: [
        'Eine Glasfaser besteht aus lichtführendem Kern, optischem Mantel mit niedrigerem Brechungsindex, Schutzbeschichtung und dem eigentlichen Kabelaufbau. Der Transceiver wandelt elektrische Signale in Licht und am anderen Ende wieder zurück. Die erreichbare Strecke hängt von Faser, Wellenlänge, Transceiver, Steck- und Spleißverlusten sowie der zulässigen Dämpfungsreserve ab.',
        'Singlemodefaser besitzt einen sehr kleinen Kern und wird für große Reichweiten sowie hohe Skalierbarkeit verwendet. Multimodefaser besitzt einen größeren Kern und ermöglicht mehrere Ausbreitungsmoden, deren Laufzeitunterschiede die Reichweite bei hohen Datenraten begrenzen. Sie wird häufig für kürzere Gebäude- und Rechenzentrumsstrecken eingesetzt.',
      ], table: {
        headers: ['Faserfamilie', 'Typische Bezeichnung', 'Typische Verwendung', 'Mantelfarbe als Orientierung'],
        rows: [
          ['Singlemode', 'OS1 / OS2, typ. 9/125 µm', 'Campus, Weitverkehr, Provider, lange Rechenzentrumsverbindungen', 'häufig gelb'],
          ['Multimode', 'OM1, 62,5/125 µm', 'Altbestand', 'häufig orange'],
          ['Multimode', 'OM2, 50/125 µm', 'Altbestand und langsamere kurze Links', 'häufig orange'],
          ['Multimode', 'OM3 / OM4, 50/125 µm', 'Kurze Hochgeschwindigkeitslinks mit 850-nm-VCSEL', 'häufig aqua; OM4 teils violett'],
          ['Multimode', 'OM5, 50/125 µm', 'Breitband-Multimode für mehrere kurze Wellenlängen', 'häufig lindgrün'],
        ],
      }, bullets: ['Mantelfarben sind Konventionen und kein sicherer technischer Nachweis; Aufdruck und Dokumentation sind maßgeblich.', 'Singlemode- und Multimodekomponenten sollten nicht beliebig gemischt werden. Unterschiedliche Kerndurchmesser und Einkopplung verursachen hohe Verluste.', 'Steckerendflächen müssen vor dem Verbinden geprüft und bei Bedarf fachgerecht gereinigt werden.'] },
      { heading: 'Strukturierte Verkabelung im Campus und Gebäude', image: { src: '/images/network/physical-layer/strukturierte-verkabelung.svg', alt: 'Hierarchie aus Primär-, Sekundär- und Tertiärverkabelung', caption: 'Die passive Infrastruktur wird hierarchisch geplant. Verteiler und Links lassen sich dadurch dokumentieren, prüfen, erweitern und unabhängig von einzelnen Anwendungen nutzen.' }, paragraphs: [
        'Eine strukturierte beziehungsweise anwendungsneutrale Kommunikationskabelanlage stellt eine langfristig nutzbare passive Infrastruktur bereit. In Deutschland und Europa ist dafür insbesondere die Normenreihe DIN EN 50173 relevant. Die aktiven Netzwerkgeräte können ausgetauscht werden, ohne die gesamte Gebäudeverkabelung neu zu errichten, sofern die vorhandene Übertragungsstrecke die neue Anwendung unterstützt.',
      ], table: {
        headers: ['Bereich', 'Verbindung', 'Typische Medien und Aufgabe'],
        rows: [
          ['Primärverkabelung', 'Campusverteiler zu Gebäudeverteilern', 'Meist redundante Glasfasertrassen zwischen Gebäuden; große Entfernungen und Potentialunterschiede'],
          ['Sekundärverkabelung', 'Gebäudeverteiler zu Etagenverteilern', 'Gebäude-Backbone, häufig Glasfaser, abhängig von Strecke und Anforderungen auch Kupfer'],
          ['Tertiärverkabelung', 'Etagenverteiler zu Anschlussdosen beziehungsweise Arbeitsbereichen', 'Sternförmige horizontale Verkabelung, häufig symmetrisches Kupfer, bei Bedarf Glasfaser'],
        ],
      }, bullets: [
        'Verteiler, Patchfelder, Kabel, Anschlussdosen und Strecken eindeutig beschriften und dokumentieren',
        'Trassen, Brandschutz, Biegeradien, Zugkräfte, Potentialausgleich und Abstand zu Energieverkabelung berücksichtigen',
        'Kupferstrecken mit geeignetem Zertifizierer und Glasfaserstrecken nach Sichtprüfung und Reinigung mit passenden Messverfahren abnehmen',
        'Redundanz muss echte gemeinsame Fehlerquellen vermeiden; zwei Kabel im selben ungeschützten Trassenweg sind keine vollständige Wegeredundanz',
      ] },
      { heading: 'Was heute für die Planung zählt', paragraphs: [
        'Für neue Büroverkabelungen ist Cat 6A eine belastbare Kupferbasis für 10GBASE-T bis 100 m. Vorhandene Cat-5e- und Cat-6-Strecken können für 1, 2,5 oder 5 Gbit/s weiterhin sinnvoll sein, sollten aber passend zur Zielanwendung geprüft werden. Glasfaser bildet das skalierbare Rückgrat für Gebäude, Campus und Rechenzentrum.',
        'Ethernet reicht inzwischen weit über klassische 10-Gbit/s-Varianten hinaus. In Enterprise- und Campusnetzen wachsen BASE-T-Zugänge in Richtung 2,5, 5 und 10 Gbit/s, während optische Uplinks 25, 100 oder 200 Gbit/s erreichen können. Cloud- und KI-Rechenzentren verwenden 100 bis 800 Gbit/s und entwickeln sich weiter in Richtung 1,6 Tbit/s. Für Auszubildende ist deshalb wichtiger, Namen, Medium, Reichweite und Einsatzgebiet systematisch lesen zu können, als jede Variante auswendig zu lernen.',
      ] },
    ],
    notes: [
      'Die falsche Aussage, DECnet sei der Vorläufer von Ethernet, wurde durch die Entwicklung bei Xerox PARC und den DIX-Standard korrigiert.',
      'Bus, Halbduplex und CSMA/CD wurden als historische Ethernet-Technik eingeordnet; geswitchtes Vollduplex-Ethernet bildet den heutigen Normalfall.',
      'Die historischen Inhalte zu 10BASE5, 10BASE2, Token Ring, FDDI, Koaxialkabel und Uplink-Ports wurden beibehalten, aber eindeutig als Legacy eingeordnet.',
      'Die Ethernet-Tabelle wurde um 2.5/5/10GBASE-T und aktuelle optische Varianten ergänzt.',
      'Die Kabelkategorien wurden fachlich korrigiert: Frequenzbereich und Datenrate sind getrennte Größen; Cat 6A und Cat 8 wurden zeitgemäß eingeordnet.',
      'Die pauschalen Spannungswerte für Twisted Pair wurden durch das Prinzip differenzieller Übertragung ersetzt; 1000BASE-T nutzt alle vier Paare bidirektional.',
      'PoE wurde von 802.3af auf die Typen 1 bis 4 einschließlich 802.3at und 802.3bt erweitert.',
      'Singlemode, Multimode, OM-/OS-Klassen, Transceiver und unverlässliche Farberkennung wurden aktualisiert.',
      'Die strukturierte Verkabelung wurde mit DIN EN 50173, Dokumentation, Prüfung und echter Wegeredundanz ergänzt.',
    ],
    sources: [
      { label: 'IEEE 802.3: Veröffentlichungen und Ethernet-Klauseln', url: 'https://www.ieee802.org/3/publication/index.html' },
      { label: 'IEEE 802.3: Archiv der Ethernet-Erweiterungen', url: 'https://www.ieee802.org/3/archive.html' },
      { label: 'Ethernet Alliance: Ethernet Roadmap 2025', url: 'https://ethernetalliance.org/2025-ethernet-alliance-roadmap/' },
      { label: 'Ethernet Alliance: PoE nach IEEE 802.3af, 802.3at und 802.3bt', url: 'https://ethernetalliance.org/wp-content/uploads/2022/10/PD-Design-for-Conformance-and-Interoperability_07AUG22.pdf' },
      { label: 'Fluke Networks: Kabelkategorien, Frequenzbereich und Datenrate', url: 'https://www.flukenetworks.com/blog/cabling-chronicles/bandwidth-and-data-rates' },
      { label: 'Fluke Networks: Unterschiede zwischen T568A und T568B', url: 'https://www.flukenetworks.com/knowledge-base/application-or-standards-articles-copper/differences-between-wiring-codes-t568a-vs' },
      { label: 'Fiber Optic Association: Glasfaser in Gebäudenetzen', url: 'https://www.thefoa.org/tech/ref/premises/fiber.html' },
      { label: 'DKE: DIN EN 50173 und anwendungsneutrale Kommunikationskabelanlagen', url: 'https://www.dke.de/de/normen-standards/dokument?id=3022115&type=dke%7Cdokument' },
      { label: 'DKE: Prüfung von Glasfaserverkabelungen nach ISO/IEC 14763-3', url: 'https://www.dke.de/resource/blob/2355430/a9f695d4d2f5cd511dbe9086e9393342/normauslegung-pruefung-von-glasfaserverkabelungen---download-data.pdf' },
    ],
  },
  '2-3-netzwerkmedien': {
    reviewedOn: '30. Juli 2026',
    intro: 'Netzwerkmedien transportieren Informationen als elektrische, optische oder elektromagnetische Signale. Diese Lernseite vergleicht Kupfer, Lichtwellenleiter und Funk nicht nur nach Geschwindigkeit, sondern nach Reichweite, Störfestigkeit, Installationsaufwand, Erweiterbarkeit und Einsatzgebiet. Sie vertieft damit die Medienübersicht aus 2.2 und erklärt die physikalischen Zusammenhänge, die für Auswahl, Installation und Fehlersuche wichtig sind.',
    sections: [
      { heading: 'Das passende Medium auswählen', paragraphs: [
        'Ein Übertragungsmedium wird nicht allein nach der höchsten beworbenen Datenrate ausgewählt. Eine fachgerechte Planung betrachtet die gesamte Strecke einschließlich Steckverbindungen, Patchfeldern, Transceivern, Funkumgebung und Reserven. Das langsamste oder qualitativ schwächste Glied kann die Verbindung begrenzen.',
      ], table: {
        headers: ['Kriterium', 'Leitfrage'],
        rows: [
          ['Entfernung und Datenrate', 'Welche Strecke muss mit welcher standardisierten Übertragungsrate sicher erreicht werden?'],
          ['Umgebung', 'Wirken elektromagnetische Störungen, Feuchtigkeit, Temperatur, Zug oder enge Biegeradien auf die Strecke?'],
          ['Sicherheit und Verfügbarkeit', 'Sind galvanische Trennung, Redundanz, Abhörschutz oder besonders geringe Fehlerraten erforderlich?'],
          ['Installation und Betrieb', 'Welche Stecker, Werkzeuge, Messgeräte, Ersatzteile und Fachkenntnisse stehen zur Verfügung?'],
          ['Erweiterbarkeit', 'Soll die passive Strecke auch kommende Anwendungen und höhere Datenraten tragen?'],
          ['Kosten', 'Wie verteilen sich Material-, Montage-, Mess-, Energie- und spätere Änderungskosten über die Nutzungsdauer?'],
        ],
      } },
      { heading: 'Backbone-Konzepte in Gebäuden', image: { src: '/images/network/media/backbone-konzepte.svg', alt: 'Vergleich eines verteilten und eines zusammengefassten Gebäude-Backbones', caption: 'Beim verteilten Backbone sind Verteiler hierarchisch verbunden. Beim zusammengefassten Backbone führen die Etagenverbindungen zu einem zentralen Standort; das vereinfacht die aktive Technik, verlangt aber passende Trassen und Leitungslängen.' }, paragraphs: [
        'Die Primär- und Sekundärverkabelung bildet das Rückgrat einer strukturierten Verkabelung. Bei einem verteilten Backbone stehen aktive Komponenten in mehreren Verteilern. Ein zusammengefasster, auch collapsed genannter Backbone bündelt zentrale aktive Technik an einem Standort und führt längere passive Strecken dorthin.',
        'Keine Variante ist grundsätzlich richtig oder falsch. Gebäudestruktur, zulässige Leitungslängen, Brandabschnitte, Wegeredundanz, Stromversorgung, Kühlung und Wartbarkeit bestimmen die geeignete Lösung. Lichtwellenleiter sind im Backbone häufig vorteilhaft, weil sie große Entfernungen überbrücken und Potentialunterschiede zwischen Gebäuden nicht elektrisch übertragen.',
      ] },
      { heading: 'Elektrische Grundlagen: Widerstand und Impedanz', paragraphs: [
        'Der Gleichstromwiderstand beschreibt, wie stark ein Leiter einen Gleichstrom hemmt. Er hängt unter anderem von Material, Länge, Querschnitt und Temperatur ab. Bei hochfrequenten Datensignalen reicht dieser Wert nicht aus: Kabel und Abschluss bilden ein Wechselstromsystem mit frequenzabhängigen kapazitiven und induktiven Anteilen. Dessen Verhältnis von Spannung zu Strom wird als Impedanz bezeichnet.',
        'Ändert sich die Impedanz an einem Stecker, einer Quetschung, einem zu stark aufgedrehten Adernpaar oder einem ungeeigneten Kabelabschnitt, wird ein Teil des Signals reflektiert. Solche Rückflussverluste können die Signalqualität verschlechtern. Deshalb müssen Kabel, Stecker und Anschlussmodule als normgerechte Übertragungsstrecke zusammenpassen.',
      ], table: {
        headers: ['Größe', 'Bedeutung', 'Praxisbezug'],
        rows: [
          ['Widerstand R', 'Hemmung des elektrischen Stroms; bei Gleichstrom als Verhältnis U/I.', 'Leiterverluste, Spannungsabfall und Erwärmung, beispielsweise bei PoE'],
          ['Impedanz Z', 'Frequenzabhängiger Wechselstromwiderstand einer Übertragungsstrecke.', 'Anpassung von Kabel, Buchse und Abschluss; Vermeidung von Reflexionen'],
          ['Dämpfung', 'Abnahme der Signalleistung entlang der Strecke.', 'Begrenzt Reichweite und Reserve am Empfänger'],
          ['Übersprechen', 'Unerwünschte Kopplung eines Signals auf benachbarte Adernpaare.', 'Wird durch Verdrillung, Abstand, Schirmung und saubere Montage reduziert'],
        ],
      } },
      { heading: 'Koaxial- und symmetrische Kupferkabel', image: { src: '/images/network/media/kupfermedien-praxis.webp', alt: 'Beispiele für die Kabelschirmungen U/UTP, F/UTP, S/FTP und U/FTP', caption: 'Die Beispiele zeigen die Schirmung von außen nach innen: U/UTP arbeitet ohne metallischen Schirm, F/UTP besitzt einen gemeinsamen Folienschirm, S/FTP kombiniert ein äußeres Schirmgeflecht mit Folien um jedes Adernpaar und U/FTP verwendet nur die einzelnen Paarfolien.' }, paragraphs: [
        'Koaxialkabel besitzt einen Innenleiter, ein Dielektrikum und einen konzentrischen Außenleiter beziehungsweise Schirm. Es prägte frühe Ethernet-Varianten und wird heute weiterhin beispielsweise für Breitband-Kabelnetze, Antennen- und HF-Verbindungen eingesetzt, ist aber nicht das übliche Medium moderner Ethernet-Arbeitsplatzverkabelung.',
        'Symmetrische Kupferverkabelung verwendet vier verdrillte Adernpaare. Die beiden Leiter eines Paares führen gegensinnige Signalanteile. Ein Empfänger wertet die Differenz aus; gleichartig eingekoppelte Störungen können dadurch weitgehend unterdrückt werden. Unterschiedliche Schlaglängen der Paare reduzieren das Übersprechen.',
      ], table: {
        headers: ['Kurzzeichen', 'Gesamtschirm', 'Paarschirm', 'Typische Einordnung'],
        rows: [
          ['U/UTP', 'keiner', 'keiner', 'Leicht und flexibel; Qualität hängt besonders von Verdrillung und Montage ab'],
          ['F/UTP', 'Folie', 'keiner', 'Gemeinsamer Folienschirm um alle Paare'],
          ['S/FTP', 'Geflecht', 'Folie je Paar', 'Hohe Schirmwirkung, größerer Durchmesser und anspruchsvollere Installation'],
          ['U/FTP', 'keiner', 'Folie je Paar', 'Paarschirmung gegen Übersprechen ohne zusätzlichen Gesamtschirm'],
        ],
      }, bullets: ['Der erste Buchstabe bezeichnet den Gesamtschirm, der zweite Teil die Schirmung der verdrillten Paare.', 'Ein Schirm wirkt nur im korrekt geplanten Gesamtsystem aus Kabel, Anschlusskomponenten, Potentialausgleich und fachgerechter Montage.', 'Zu enge Biegeradien, Zug, Knicke und zu weit aufgedrehte Paare verschlechtern die Übertragungseigenschaften.'] },
      { heading: 'Anschlüsse und Abschluss von Kupferstrecken', paragraphs: [
        'Der im LAN umgangssprachlich RJ45 genannte Steckverbinder ist technisch ein modularer 8P8C-Stecker beziehungsweise eine passende Buchse mit acht Positionen und acht Kontakten. Installationskabel werden üblicherweise auf Patchfelder und Anschlussdosen aufgelegt; flexible Patchkabel verbinden anschließend die Geräte. Die Belegungen T568A und T568B sind in 2.2 dargestellt.',
        'Ein einfacher Durchgangstest erkennt nur Vertauschungen, Unterbrechungen oder Kurzschlüsse. Für den Nachweis einer installierten Übertragungsklasse misst ein geeigneter Zertifizierer zusätzlich Parameter wie Einfügedämpfung, Nah- und Fernnebensprechen sowie Rückflussdämpfung. Ein optisch ordentliches Kabel ist daher nicht automatisch eine leistungsfähige normgerechte Strecke.',
      ], bullets: ['Patchkabel und Installationskabel nicht mit ungeeigneten Steckern oder Anschlussverfahren kombinieren.', 'Adernpaare bis nahe an die Kontaktstelle verdrillt lassen und die Zugentlastung nutzen.', 'Kategorie einzelner Bauteile und Leistung der gesamten Übertragungsstrecke nicht gleichsetzen.', 'Kupfer kann heute 10 Gigabit Ethernet tragen, beispielsweise mit Cat 6A bei einer normgerecht aufgebauten Strecke bis 100 m.'] },
      { heading: 'Lichtwellenleiter: Aufbau und Lichtführung', image: { src: '/images/network/media/glasfaser-lichtfuehrung.svg', alt: 'Aufbau einer Glasfaser sowie Brechung, Totalreflexion und Lichtwege bei Singlemode und Multimode', caption: 'Kern und Mantel besitzen unterschiedliche Brechungsindizes. Innerhalb des zulässigen Einkopplungsbereichs wird Licht im Kern geführt; mehrere Lichtwege verursachen bei Multimode unterschiedliche Laufzeiten.' }, paragraphs: [
        'Eine Glasfaser besteht aus dem lichtführenden Kern, einem Mantel mit geringerem Brechungsindex und schützenden Beschichtungen. Trifft Licht auf eine Grenzfläche, ändert es abhängig von Brechungsindex und Einfallswinkel seine Richtung. Oberhalb des Grenzwinkels wird es vollständig in den optisch dichteren Bereich zurückreflektiert. Dieses Prinzip der Totalreflexion ermöglicht die Lichtführung im Kern.',
        'Die numerische Apertur beschreibt den Bereich von Einkopplungswinkeln, in dem eine Faser Licht aufnehmen und führen kann. Sie ist eine Eigenschaft von Kern, Mantel und Brechungsindexprofil; sie darf nicht mit der Öffnung eines Steckers verwechselt werden.',
      ], table: {
        headers: ['Fasertyp', 'Kern', 'Lichtausbreitung', 'Typischer Einsatz'],
        rows: [
          ['Singlemode OS1/OS2', 'typisch etwa 9 µm bei 125 µm Mantel', 'Im vorgesehenen Wellenlängenbereich nur eine räumliche Mode', 'Große Reichweiten, Campus, Provider, skalierbare Backbones'],
          ['Multimode OM1', '62,5 µm bei 125 µm Mantel', 'Viele Moden; heute vor allem Altbestand', 'Ältere kurze Gebäudestrecken'],
          ['Multimode OM2 bis OM5', '50 µm bei 125 µm Mantel', 'Viele Moden; optimierte Gradientenprofile reduzieren Laufzeitunterschiede', 'Kurze bis mittlere Gebäude- und Rechenzentrumsverbindungen'],
        ],
      } },
      { heading: 'Stufenindex, Gradientenindex und Dispersion', paragraphs: [
        'Bei einer Stufenindexfaser ändert sich der Brechungsindex am Übergang vom Kern zum Mantel sprunghaft. Bei einer Gradientenindexfaser nimmt er im Kern stufenlos nach außen ab. Lichtwege weiter außen sind geometrisch länger, breiten sich dort aber schneller aus. Dadurch liegen die Laufzeiten verschiedener Moden näher beieinander und die modale Dispersion sinkt.',
        'Dispersion verbreitert einen ursprünglich kurzen Lichtimpuls. Treffen benachbarte Impulse dadurch nicht mehr eindeutig getrennt beim Empfänger ein, steigt die Fehlerrate. Multimode wird vor allem durch modale und chromatische Dispersion begrenzt; bei Singlemode spielen unter anderem chromatische und bei sehr langen oder anspruchsvollen Strecken Polarisationsmodendispersion eine Rolle.',
      ] },
      { heading: 'Mantelfarben von LWL-Kabeln', paragraphs: [
        'Bei Innen- und Patchkabeln erleichtern gebräuchliche Mantelfarben die erste Zuordnung der Faserklasse. Die Farbe ist jedoch nur ein Hinweis: Hersteller, Einsatzumgebung und regionale Vorgaben können abweichen. Für die eindeutige Bestimmung sind deshalb immer der Kabelaufdruck, die Dokumentation und gegebenenfalls eine Messung maßgeblich.',
      ], table: {
        headers: ['Faserklasse', 'Gebräuchliche Mantelfarbe', 'Einordnung'],
        rows: [
          ['OS1 / OS2', 'Gelb', 'Singlemodefaser'],
          ['OM1', 'Orange', 'Multimode, 62,5/125 µm'],
          ['OM2', 'Orange', 'Multimode, 50/125 µm'],
          ['OM3', 'Aqua', 'Laseroptimierte Multimodefaser'],
          ['OM4', 'Aqua, bei manchen Herstellern Violett', 'Laseroptimierte Multimodefaser mit höherem Bandbreiten-Längen-Produkt'],
          ['OM5', 'Lindgrün', 'Breitband-Multimodefaser'],
        ],
      }, bullets: ['Außenkabel sind häufig schwarz und lassen sich nicht anhand der Mantelfarbe einer Faserklasse zuordnen.', 'Steckergehäuse besitzen eigene Farbcodes, beispielsweise Blau für Singlemode-PC/UPC und Grün für Singlemode-APC. Diese Steckerfarben sind nicht mit der Kabelmantelfarbe gleichzusetzen.'] },
      { heading: 'Dämpfung, Streuung und Biegeradius', image: { src: '/images/network/media/glasfaser-daempfung.svg', alt: 'Ursachen optischer Dämpfung durch Absorption, Rayleigh-Streuung, Steckverbindungen und zu engen Biegeradius', caption: 'Dämpfung entsteht entlang der Faser sowie an Verbindungen. Zu enge Bögen führen zusätzlich Licht aus dem Kern. Für eine funktionierende Strecke müssen alle Verluste in das Leistungsbudget passen.' }, paragraphs: [
        'Optische Dämpfung ist der Verlust an Lichtleistung und wird für Fasern meist in Dezibel pro Kilometer angegeben. Wesentliche Ursachen sind Absorption im Material, Rayleigh-Streuung an mikroskopischen Unregelmäßigkeiten, Steck- und Spleißverluste sowie Makro- und Mikrobiegungen. Die Verluste hängen von Faser und Wellenlänge ab.',
        'Ein optisches Leistungsbudget addiert Faser-, Steck- und Spleißverluste sowie eine Reserve und vergleicht die Summe mit der zulässigen Differenz zwischen Sendeleistung und Empfängerempfindlichkeit. Ein OTDR kann Ereignisse und deren Entfernung sichtbar machen; eine Dämpfungsmessung mit Lichtquelle und Leistungsmesser bewertet die Ende-zu-Ende-Einfügedämpfung.',
      ], bullets: ['Herstellerangaben für minimalen Biegeradius und Zugkraft einhalten.', 'Steckerendflächen zuerst prüfen und fachgerecht reinigen; Staub ist im Verhältnis zum Faserkern groß.', 'Singlemode, 50-µm- und 62,5-µm-Multimode nicht beliebig mischen: Kern- und Aperturunterschiede verursachen zusätzliche, teils richtungsabhängige Verluste.', 'Messverfahren, Referenzierung, Wellenlänge und Grenzwerte müssen zur Strecke passen.'] },
      { heading: 'Stecker und dauerhafte Verbindungen', paragraphs: [
        'ST und SC sind weiterhin in Altanlagen anzutreffen. Der kleinere LC-Stecker ist in aktuellen Ethernet-Installationen weit verbreitet. MPO/MTP-Verbindungen bündeln mehrere Fasern und werden unter anderem für hochdichte Rechenzentrumsverkabelung eingesetzt. Farbe und Bauform geben Hinweise, ersetzen aber nie Beschriftung, Datenblatt und Dokumentation.',
        'Dauerhafte Verbindungen werden häufig durch Fusionsspleißen hergestellt. Dabei werden vorbereitete Faserenden präzise ausgerichtet und verschmolzen. Mechanische Spleiße verbinden Fasern ohne Verschmelzung, weisen aber andere Eigenschaften und Einsatzgebiete auf. Jede Verbindung muss geschützt, dokumentiert und in der Dämpfungsbilanz berücksichtigt werden.',
      ], table: {
        headers: ['Verbindung', 'Merkmal', 'Typischer Einsatz'],
        rows: [
          ['ST', 'Bajonettverschluss, 2,5-mm-Ferrule', 'Legacy-Installationen und Messtechnik'],
          ['SC', 'Push-Pull, 2,5-mm-Ferrule', 'Gebäude-, Provider- und ältere Datennetze'],
          ['LC', 'Kompakt, 1,25-mm-Ferrule', 'Aktuelle Transceiver, Patchfelder und Rechenzentren'],
          ['MPO/MTP', 'Mehrfaserstecker mit definierter Polarität', 'Parallele Optik und hochdichte Verbindungen'],
          ['Fusionsspleiß', 'Dauerhaft verschmolzene, geschützte Verbindung', 'Muffen, Pigtails, Campus- und Weitverkehrsstrecken'],
        ],
      } },
      { heading: 'Kupfer, Glasfaser und Funk im Vergleich', table: {
        headers: ['Medium', 'Stärken', 'Grenzen', 'Typische Verwendung'],
        rows: [
          ['Symmetrisches Kupfer', 'Preiswerte Anschlusstechnik, PoE, einfache Geräteanbindung', 'Entfernung und EMV-Einflüsse; galvanische Verbindung', 'Horizontale Büroverkabelung, Endgeräte, Access Points'],
          ['Koaxialkabel', 'Gute HF-Schirmung und etablierte Breitbandtechnik', 'Für moderne Ethernet-LANs unflexibel und unüblich', 'Kabelzugang, Antenne, Video und spezielle HF-Anwendungen'],
          ['Multimodefaser', 'Hohe Datenraten auf kurzen Strecken, galvanische Trennung', 'Reichweite bei hohen Raten begrenzt; sorgfältige Reinigung', 'Gebäude- und Rechenzentrumslinks'],
          ['Singlemodefaser', 'Sehr große Reichweite und hohe Skalierbarkeit', 'Optik, Montage und Messung erfordern passende Komponenten und Kenntnisse', 'Backbone, Campus, Provider, Rechenzentrum'],
          ['WLAN/Funk', 'Mobilität und flexible Erschließung ohne Datenkabel zum Client', 'Geteiltes und störanfälliges Medium; Reichweite und Durchsatz schwanken', 'Mobile Clients, schwer verkabelbare Bereiche, IoT'],
        ],
      } },
      { heading: 'WLAN als geteiltes Übertragungsmedium', image: { src: '/images/network/media/wlan-roaming.svg', alt: 'Zwei über Ethernet angebundene Access Points mit überlappenden Funkzellen und einem roamenden Client', caption: 'Access Points stellen Funkzellen bereit und sind meist über das kabelgebundene Netz angebunden. Der Client entscheidet grundsätzlich über den Wechsel; Planung und WLAN-Funktionen können ihn unterstützen.' }, paragraphs: [
        'WLAN nach IEEE 802.11 überträgt Daten über Funk. Alle Teilnehmer einer Funkzelle teilen sich Sendezeit, während Dämpfung, Reflexion, Abschattung, fremde Netze und andere Funkquellen die Übertragung beeinflussen. Eine angezeigte PHY-Datenrate ist deshalb nicht mit dem tatsächlich nutzbaren Durchsatz gleichzusetzen.',
        'Ein Access Point verbindet WLAN-Clients mit dem Distribution System, meist einem Ethernet-LAN. Ein Client kann beim Bewegen zwischen überlappenden Funkzellen roamen. Der Wechsel wird grundsätzlich vom Client ausgelöst; Funktionen wie 802.11k, 802.11v und 802.11r können Nachbarschaftsinformationen, Steuerung und schnellen Übergang unterstützen, wenn Infrastruktur und Client sie passend verwenden.',
      ], table: {
        headers: ['Generation', 'IEEE-Familie', 'Frequenzbereiche', 'Einordnung'],
        rows: [
          ['Wi-Fi 4', '802.11n', '2,4 und 5 GHz', 'MIMO und Kanalbündelung; noch häufig im Altbestand'],
          ['Wi-Fi 5', '802.11ac', '5 GHz', 'Breitere Kanäle und höhere Datenraten'],
          ['Wi-Fi 6', '802.11ax', '2,4 und 5 GHz', 'Effizientere gemeinsame Nutzung, unter anderem mit OFDMA'],
          ['Wi-Fi 6E', '802.11ax', 'zusätzlich 6 GHz', 'Erweitert Wi-Fi 6 auf verfügbares 6-GHz-Spektrum'],
          ['Wi-Fi 7', '802.11be', '2,4, 5 und 6 GHz', 'Unter anderem Multi-Link Operation und bis zu 320 MHz breite Kanäle im 6-GHz-Band, soweit regional zulässig'],
        ],
      } },
      { heading: 'WLAN-Komponenten und Frame-Arten', paragraphs: [
        'WLAN-Schnittstellen sind heute meist im Endgerät integriert oder als M.2-, PCIe- beziehungsweise USB-Adapter verfügbar. PCMCIA- und CardBus-Karten gehören zum Legacy-Bestand älterer Notebooks. Ein Adapter allein garantiert keine bestimmte Leistung: Antennen, Anzahl räumlicher Datenströme, unterstützte Frequenzbänder, Treiber, Access Point und Funkumgebung wirken zusammen.',
        'IEEE 802.11 unterscheidet Management-, Control- und Data-Frames. Management-Frames unterstützen beispielsweise Erkennung, Authentifizierung und Zuordnung zu einem Netz. Control-Frames koordinieren die Übertragung, etwa mit Bestätigungen. Data-Frames transportieren Nutzdaten. Die Bezeichnung „IEEE 802.3 Wireless“ ist falsch: 802.3 beschreibt Ethernet, WLAN gehört zur 802.11-Familie.',
      ], bullets: ['Automatische Ratenanpassung reagiert auf Funkbedingungen; niedrigere Modulations- und Codierungsstufen sind robuster, benötigen aber mehr Sendezeit.', 'Mehr Access Points bedeuten ohne Kanal-, Leistungs- und Kapazitätsplanung nicht automatisch ein besseres WLAN.', 'Sicherheit, Frequenzplanung, Sendeleistung, Clientdichte, Roaming und kabelgebundene Uplinks gehören gemeinsam zur WLAN-Planung.', 'Funkwellen enden nicht an organisatorischen Grenzen; Authentifizierung und zeitgemäße Verschlüsselung sind deshalb unverzichtbar.'] },
    ],
    notes: [
      'Die physikalischen Grundlagen zu Widerstand, Impedanz, Brechung, Totalreflexion, numerischer Apertur, Dämpfung und Dispersion wurden erhalten und fachlich präzisiert.',
      'Die überholte Aussage, Kupfer könne kein 10-Gigabit-Ethernet übertragen, wurde korrigiert und Cat 6A als aktuelle 100-m-Basis eingeordnet.',
      'Die alten pauschalen Aussagen zu Cat 6 und Cat 7 wurden durch eine systematische Betrachtung der gesamten normgerechten Übertragungsstrecke ersetzt.',
      'Die regionale Zuordnung von 50-µm-Multimode zu Europa und 62,5-µm-Multimode zu Amerika wurde entfernt; OM1 wurde als Altbestand und OM2 bis OM5 wurden aktuell eingeordnet.',
      'ST und SC wurden beibehalten, um Altanlagen zu verstehen; LC, MPO/MTP und Fusionsspleißen wurden ergänzt.',
      'Die WLAN-Übersicht wurde von 802.11a/b/g bis Wi-Fi 4, 5, 6, 6E und 7 aktualisiert.',
      'PCMCIA-Adapter wurden als Legacy eingeordnet und durch heutige integrierte, M.2-, PCIe- und USB-Lösungen ergänzt.',
      'Die falsche Bezeichnung IEEE 802.3 für WLAN wurde korrigiert: Ethernet gehört zu 802.3, WLAN zu 802.11.',
      'Roaming, Frame-Arten, automatische Ratenanpassung und Funkwellenausbreitung wurden in einen heutigen Praxiszusammenhang gesetzt.',
    ],
    sources: [
      { label: 'DKE: DIN EN 50173 und anwendungsneutrale Kommunikationskabelanlagen', url: 'https://www.dke.de/de/normen-standards/dokument?id=3022115&type=dke%7Cdokument' },
      { label: 'Fluke Networks: Kabelkategorien, Frequenzbereich und Datenrate', url: 'https://www.flukenetworks.com/blog/cabling-chronicles/bandwidth-and-data-rates' },
      { label: 'Wikimedia Commons: U/UTP-Netzwerkkabel, gemeinfrei', url: 'https://commons.wikimedia.org/wiki/File:Network_utp_unshielded_twisted_pair_cable.jpg' },
      { label: 'Wikimedia Commons: geöffnetes F/UTP-Kabel, gemeinfrei', url: 'https://commons.wikimedia.org/wiki/File:FTP_cable.jpg' },
      { label: 'Wikimedia Commons: Aufbau eines S/FTP-Kabels, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:S-FTP_twisted_pair_cable_shielding.svg' },
      { label: 'Wikimedia Commons: Aufbau eines U/FTP-Kabels, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:U-FTP_twisted_pair_cable_shielding.svg' },
      { label: 'Fiber Optic Association: Grundlagen optischer Fasern, Dämpfung und Biegeeinfluss', url: 'https://www.thefoa.org/tech/ref/basic/fiber.html' },
      { label: 'Fiber Optic Association: Farbcodes für LWL-Kabel und Steckverbinder', url: 'https://thefoa.org/tech/ColCodes.htm' },
      { label: 'Fiber Optic Association: Planung und optisches Leistungsbudget', url: 'https://www.thefoa.org/tech/ref/basic/design.html' },
      { label: 'Fiber Optic Association: Spleißen, Stecker, Reinigung und Fehlanpassung', url: 'https://thefoa.org/tech/ref/OSP/term.html' },
      { label: 'Fiber Optic Association: Glasfaseranforderungen nach TIA-568', url: 'https://www.thefoa.org/tech/tia568b3.htm' },
      { label: 'IEEE 802.11 Working Group: Wireless LAN Standards', url: 'https://www.ieee802.org/11/' },
      { label: 'Wi-Fi Alliance: Wi-Fi CERTIFIED 7', url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7' },
    ],
  },
  '2-4-kabelfehler': {
    reviewedOn: '30. Juli 2026',
    intro: 'Kabelfehler reichen von einer sichtbar falschen Pinbelegung bis zu frequenzabhängigen Übertragungsproblemen, die ein einfacher Durchgangsprüfer nicht erkennt. Signalgrundlagen und ein systematischer Prüfablauf helfen bei der Untersuchung symmetrischer Kupferverkabelung und von Lichtwellenleitern. Entscheidend ist nicht nur, einen Fehler zu finden, sondern mit dem passenden Messverfahren nachzuweisen, wo er liegt und ob die instand gesetzte Strecke die geforderte Anwendung beziehungsweise Verkabelungsklasse zuverlässig unterstützt.',
    sections: [
      { heading: 'Vom idealen Signal zum Übertragungsfehler', paragraphs: [
        'Sinusförmige Signale verlaufen stetig und lassen sich durch Amplitude, Frequenz und Phase beschreiben. Digitale Information verwendet diskrete Zustände, wird auf einem realen Kabel aber durch kontinuierliche elektrische oder optische Signale dargestellt. Ein rechteckiger Pegel besteht aus mehreren Frequenzanteilen. Werden diese entlang der Strecke unterschiedlich stark gedämpft oder zeitlich verschoben, verformt sich das Signal am Empfänger.',
        'Ein Empfänger muss die übertragenen Zustände trotz Dämpfung, Rauschen, Übersprechen und Verzerrung eindeutig unterscheiden können. Je höher die Symbolrate und je kleiner die verbleibende Reserve, desto stärker wirken sich mangelhafte Stecker, zu weit entdrillte Paare, ungeeignete Komponenten, große Länge oder mechanisch beschädigte Kabel aus.',
      ], table: {
        headers: ['Einfluss', 'Wirkung auf das Signal', 'Mögliche Folge'],
        rows: [
          ['Dämpfung', 'Signalpegel nimmt mit Frequenz und Strecke ab.', 'Zu geringe Reserve am Empfänger'],
          ['Verzerrung / Dispersion', 'Signalanteile erreichen den Empfänger unterschiedlich stark oder zeitlich versetzt.', 'Impulse verbreitern oder verändern ihre Form'],
          ['Rauschen und EMV', 'Unerwünschte Energie überlagert das Nutzsignal.', 'Bitfehler, Wiederholungen oder Linkabbruch'],
          ['Reflexion', 'Ein Teil des Signals wird an einer Impedanzänderung zurückgeworfen.', 'Schlechter Return Loss und gestörte Signalerkennung'],
          ['Nebensprechen', 'Signalenergie koppelt zwischen Adernpaaren über.', 'Verringerter Signal-Stör-Abstand'],
        ],
      } },
      { heading: 'Dezibel richtig einordnen', paragraphs: [
        'Dezibel beschreibt ein logarithmisches Verhältnis. Für Leistungen gilt dB = 10 × log10(P2 / P1). Für Spannungsverhältnisse darf dB = 20 × log10(U2 / U1) verwendet werden, wenn die verglichenen Impedanzen gleich sind. Ein negatives Ergebnis bedeutet bei P2 beziehungsweise U2 am Streckenende einen Verlust, ein positives Ergebnis einen Gewinn.',
        'Bei der Kabelprüfung werden Verluste häufig als positive Dämpfungswerte angegeben. Eine Einfügedämpfung von 3 dB bedeutet näherungsweise, dass nur noch die Hälfte der Leistung verfügbar ist; 10 dB entsprechen einem Zehntel. Dezibelwerte werden entlang einer Strecke addiert, wodurch sich Faser-, Stecker- und Spleißverluste übersichtlich zu einem Leistungsbudget zusammenfassen lassen.',
      ], table: {
        headers: ['Verhältnis', 'Leistungsverhältnis', 'Einordnung'],
        rows: [
          ['0 dB', '1 : 1', 'Keine Änderung'],
          ['-3 dB', 'etwa 1 : 2', 'Etwa die halbe Leistung'],
          ['-10 dB', '1 : 10', 'Ein Zehntel der Leistung'],
          ['+3 dB', 'etwa 2 : 1', 'Etwa die doppelte Leistung'],
        ],
      } },
      { heading: 'Typische Fehlerbilder der Kupferverkabelung', image: { src: '/images/network/cable-faults/wiremap-fehler.svg', alt: 'Vergleich von korrekter Belegung, Unterbrechung, Kurzschluss, vertauschten Adern und Split Pair', caption: 'Ein Wiremap-Test prüft die elektrische Zuordnung der Leiter. Besonders tückisch ist das Split Pair: Der Durchgang kann von Pin zu Pin korrekt aussehen, obwohl Leiter aus unterschiedlichen verdrillten Paaren kombiniert wurden.' }, paragraphs: [
        'Eine Unterbrechung entsteht beispielsweise durch einen nicht kontaktierten Leiter, Kabelbruch oder beschädigten Steckkontakt. Bei einem Kurzschluss besteht eine unerwünschte leitende Verbindung zwischen Adern oder zum Schirm. Vertauschte Adern oder Paare kommen am falschen Pin an. Werden an den beiden Enden unterschiedliche T568-Schemata verwendet, entsteht ein gekreuztes Kabel; das ist nicht automatisch ein Installationsfehler, wenn es bewusst für einen passenden Zweck gefertigt wurde, in einer strukturierten Permanent-Link-Verkabelung aber normalerweise nicht vorgesehen.',
        'Bei einem Split Pair sind die Pins von Ende zu Ende scheinbar richtig verbunden, die Leiter stammen jedoch aus verschiedenen verdrillten Paaren. Dadurch geht die für Störunterdrückung und kontrolliertes Übersprechen wichtige Paargeometrie verloren. Ein bloßer Durchgangstest kann diesen Fehler übersehen; ein geeigneter Wiremap- oder Qualifikationstester erkennt ihn über die Paarzuordnung beziehungsweise das auffällige Übersprechen.',
      ], table: {
        headers: ['Fehler', 'Typische Ursache', 'Erkennbar durch'],
        rows: [
          ['Unterbrechung', 'Kontaktierungsfehler, gebrochener Leiter, beschädigte Buchse', 'Wiremap; TDR zur Entfernungsschätzung'],
          ['Kurzschluss', 'Aderreste, gequetschtes Kabel, fehlerhafte Kontaktierung', 'Wiremap; TDR zur Entfernungsschätzung'],
          ['Ader-/Paarvertauschung', 'Falsche Auflegung oder uneinheitliches Schema', 'Wiremap mit Remote-Einheit'],
          ['Split Pair', 'Farbfolge betrachtet, aber Paarzugehörigkeit missachtet', 'Geeigneter Wiremap-, Qualifikations- oder Zertifizierungstester'],
          ['Schirmunterbrechung', 'Ungeeignete Komponenten oder fehlerhafte Montage', 'Tester mit Schirmprüfung und Sichtprüfung'],
        ],
      } },
      { heading: 'Mechanische und installationsbedingte Ursachen', paragraphs: [
        'Nicht jeder Fehler sitzt im Stecker. Zu hohe Zugkraft, Knicke, zu enge Biegeradien, gequetschte Leitungen, beschädigte Mantelbereiche, ungeeignete Kabelbinder oder eine unzulässige Nähe zu Störquellen verändern die elektrischen beziehungsweise optischen Eigenschaften. Auch eine korrekt belegte Strecke kann deshalb die geforderte Übertragungsleistung verfehlen.',
      ], bullets: [
        'Adernpaare nur so weit wie für die Anschlusskomponente erforderlich entdrillen.',
        'Kabel, Buchsen, Patchfelder und Patchkabel passend zur geforderten Kategorie beziehungsweise Klasse auswählen.',
        'Herstellervorgaben für Biegeradius, Zugkraft, Schirmanschluss und Erdungs- beziehungsweise Potentialausgleichskonzept einhalten.',
        'Kupferstrecken von starken elektromagnetischen Störquellen und Energieleitungen entsprechend den Planungsvorgaben trennen.',
        'Bei PoE zusätzlich Kontaktqualität, Leiterwiderstand und Widerstandsunsymmetrie beachten, da schlechte Kontakte Wärme und Spannungsabfall verursachen können.',
      ] },
      { heading: 'Einfügedämpfung und Rückflussdämpfung', paragraphs: [
        'Die Einfügedämpfung, englisch Insertion Loss, beschreibt den Signalverlust durch Kabel, Steckverbindungen und weitere Komponenten. Sie steigt grundsätzlich mit Länge und Frequenz. Ein zu hoher Wert kann auf eine zu lange Strecke, ungeeignete Komponenten, schlechte Kontakte oder Beschädigungen hinweisen.',
        'Return Loss beschreibt, wie gut die charakteristische Impedanz entlang der Strecke eingehalten wird. Übergänge, Knicke, schlechte Anschlüsse oder nicht passende Komponenten reflektieren Signalenergie zurück zur Quelle. Weil ein hoher Return-Loss-Wert eine kleine Reflexion kennzeichnet, ist hier ein größerer Messwert besser. Beim Fehlersuchen muss deshalb immer beachtet werden, ob ein Grenzwert als maximal zulässiger Verlust oder als mindestens erforderliche Entkopplung angegeben ist.',
      ], table: {
        headers: ['Messgröße', 'Günstiger Messwert', 'Typische Fehlerursache'],
        rows: [
          ['Einfügedämpfung', 'Möglichst klein; unter dem Grenzwert', 'Länge, schlechte Kontakte, ungeeignetes oder beschädigtes Kabel'],
          ['Return Loss', 'Möglichst groß; über dem Grenzwert', 'Impedanzsprung, Knick, fehlerhafte Terminierung, Komponentenmix'],
          ['DC-Schleifenwiderstand', 'Unter dem Grenzwert', 'Zu lange oder zu dünne Leiter, schlechte Kontakte'],
          ['Widerstandsunsymmetrie', 'Möglichst klein', 'Ungleichmäßige Kontakte oder Leiter; relevant für PoE'],
        ],
      } },
      { heading: 'NEXT, FEXT und Power Sum', image: { src: '/images/network/cable-faults/uebersprechen.svg', alt: 'Messorte für NEXT und FEXT sowie Erklärung der Power-Sum-Betrachtung', caption: 'NEXT wird am sendenden Ende, FEXT am gegenüberliegenden Ende betrachtet. Power-Sum-Werte berücksichtigen die gemeinsame Störwirkung mehrerer sendender Paare.' }, paragraphs: [
        'Near-End Crosstalk, kurz NEXT, ist das Nebensprechen, das am gleichen Ende wie das eingespeiste Störsignal gemessen wird. Far-End Crosstalk, kurz FEXT, wird am gegenüberliegenden Ende gemessen. Da das Störsignal bis dorthin selbst gedämpft wird, wird für die Bewertung häufig ACR-F verwendet; die ältere Bezeichnung ELFEXT ist in Bestandsunterlagen weiterhin anzutreffen.',
        'PSNEXT fasst rechnerisch die Störwirkung aller anderen Paare auf ein betrachtetes Paar zusammen. Entsprechend betrachtet PSACR-F die aufsummierte Fernnebensprechwirkung. Hohe Entkopplungswerte sind günstig. Typische Ursachen schlechter Werte sind zu weit entdrillte Paare, mangelhafte Anschlusskomponenten, Split Pairs, beschädigte Kabel oder eine Installation außerhalb der Vorgaben.',
      ], table: {
        headers: ['Parameter', 'Bedeutung', 'Bewertung'],
        rows: [
          ['NEXT', 'Nebensprechen am sendenden Ende', 'Größerer dB-Wert ist günstiger'],
          ['PSNEXT', 'Kombinierte Nahnebensprechwirkung der übrigen Paare', 'Größerer dB-Wert ist günstiger'],
          ['FEXT', 'Nebensprechen am fernen Ende', 'Rohwert hängt zusätzlich von der Streckendämpfung ab'],
          ['ACR-F / ELFEXT', 'FEXT unter Berücksichtigung der Einfügedämpfung', 'Größerer dB-Wert ist günstiger'],
          ['PSACR-F / PSELFEXT', 'Power-Sum-Betrachtung am fernen Ende', 'Größerer dB-Wert ist günstiger'],
        ],
      } },
      { heading: 'Weitere Parameter einer Kupfer-Zertifizierung', paragraphs: [
        'Ein vollständiger Zertifizierungstest bewertet mehr als Wiremap und Nebensprechen. Das Messgerät prüft den festgelegten Permanent Link oder Channel über den relevanten Frequenzbereich und vergleicht die Ergebnisse mit dem gewählten Grenzwert. Der korrekte Linkadapter, die richtige Kabelnorm und eine aktuelle Kalibrierung sind Teil eines belastbaren Ergebnisses.',
      ], table: {
        headers: ['Parameter', 'Fragestellung'],
        rows: [
          ['Länge', 'Hält die Strecke die zulässige Konfiguration ein?'],
          ['Propagation Delay', 'Wie lange benötigt das Signal durch die Strecke?'],
          ['Delay Skew', 'Wie groß ist der Laufzeitunterschied zwischen den Paaren?'],
          ['ACR-N / PSACR-N', 'Welche Reserve bleibt zwischen Nutzsignal und Nahnebensprechen?'],
          ['Alien Crosstalk', 'Wie stark koppeln benachbarte Kabel in die betrachtete Strecke ein?'],
          ['TCL / ELTCTL', 'Wie gut bleibt die für Gleichtaktunterdrückung wichtige Symmetrie erhalten?'],
        ],
      } },
      { heading: 'Verifizieren, qualifizieren oder zertifizieren', paragraphs: [
        'Die Wahl des Messgeräts richtet sich nach der Frage. Ein Verifier beantwortet, ob die Leiter grundsätzlich richtig verbunden sind. Ein Qualifier beurteilt, ob eine bestehende Strecke eine ausgewählte Ethernet-Anwendung unterstützt. Nur ein Zertifizierer misst die vorgeschriebenen Parameter gegen einen Verkabelungsstandard und liefert das dokumentierte Pass/Fail-Ergebnis für Kategorie beziehungsweise Klasse.',
      ], table: {
        headers: ['Prüfebene', 'Beantwortete Frage', 'Typische Funktionen'],
        rows: [
          ['Verifizierung', 'Ist die Strecke richtig verbunden?', 'Wiremap, Tonverfolgung, Länge und teilweise TDR'],
          ['Qualifizierung', 'Unterstützt die Strecke die gewünschte Anwendung?', 'Verifizierung plus anwendungsbezogene Leistungsbewertung'],
          ['Zertifizierung', 'Erfüllt die Strecke den gewählten Verkabelungsstandard?', 'Frequenzabhängige Messungen, Grenzwertvergleich, Pass/Fail und Protokoll'],
        ],
      }, bullets: ['Ein erfolgreicher Ping ersetzt keine Kabelzertifizierung.', 'Ein korrektes Wiremap-Ergebnis beweist weder Bandbreite noch Normkonformität.', 'Messprofil und Linktyp müssen vor dem Test zur realen Installation passen.'] },
      { heading: 'Fehlerentfernung mit TDR und Diagnosekurven', paragraphs: [
        'Ein Time Domain Reflectometer sendet einen Impuls in eine Kupferstrecke und wertet zeitlich zurückkehrende Reflexionen aus. Aus Laufzeit und eingestelltem Verkürzungsfaktor beziehungsweise NVP kann das Gerät die Entfernung zu Kabelende, Unterbrechung, Kurzschluss oder deutlicher Impedanzänderung abschätzen. Das Ergebnis ist eine Entfernung entlang des Kabels und nicht automatisch ein Gebäudestandort.',
        'Moderne Zertifizierer können zusätzlich Messparameter über der Strecke darstellen. Zeigt beispielsweise die NEXT-Diagnose eine Auffälligkeit direkt am Ende, ist eine Anschlussstelle wahrscheinlicher als ein Fehler in der Kabelmitte. Die Kurve ersetzt aber nicht die Sichtprüfung und muss mit Dokumentation und realem Leitungsweg abgeglichen werden.',
      ], bullets: ['Passenden Kabeltyp und NVP-Wert einstellen.', 'Messung möglichst mit einer bekannten, dokumentierten Strecke vergleichen.', 'Adapter, Messkabel und Remote-Einheit in die Prüfung einbeziehen.', 'Nach jeder Reparatur den ursprünglich fehlgeschlagenen vollständigen Test wiederholen.'] },
      { heading: 'Lichtwellenleiter sicher und systematisch prüfen', image: { src: '/images/network/cable-faults/pruefstrategie.svg', alt: 'Fünfstufige Prüfstrategie von Auftragsklärung und Sichtprüfung bis Fehlerbehebung und Dokumentation', caption: 'Die Prüfstrategie beginnt mit der einfachsten belastbaren Kontrolle und steigert den Messaufwand erst dann, wenn Auftrag oder Fehlerbild es erfordern.' }, paragraphs: [
        'Bei LWL-Strecken stehen verschmutzte oder beschädigte Steckerendflächen, falsche Polarität, ungeeignete Fasertypen, zu enge Biegungen, schlechte Spleiße und Faserbrüche im Vordergrund. Vor dem Verbinden oder Messen gilt der Ablauf: prüfen, bei Bedarf reinigen und erneut prüfen. Eine verschmutzte Messreferenz verfälscht nicht nur das Ergebnis, sondern kann weitere Anschlüsse kontaminieren.',
        'Ein VFL koppelt sichtbares Laserlicht ein und hilft bei Polarität, Durchgängigkeit und der Suche nach kurzen, stark verlustbehafteten Stellen. Niemals direkt in eine Faser oder einen Transceiver sehen. Vor einer Mikroskopprüfung muss sichergestellt sein, dass keine optische Leistung anliegt; ein Videoskop reduziert das Risiko des direkten Blicks in die Faser.',
      ], table: {
        headers: ['Werkzeug', 'Aussage', 'Wichtige Grenze'],
        rows: [
          ['Inspektionsmikroskop / Videoskop', 'Sauberkeit und Schäden an der Endfläche', 'Nur an nachweislich inaktiver Verbindung prüfen'],
          ['VFL', 'Durchgang, Polarität und sichtbare starke Fehler', 'Keine quantitative Dämpfungsmessung; Laser-Sicherheitsregeln beachten'],
          ['OLTS / Lichtquelle und Leistungsmesser', 'Ende-zu-Ende-Einfügedämpfung', 'Korrekte Referenzmethode, Wellenlänge und Referenzkabel erforderlich'],
          ['OTDR', 'Länge, Ereignisse, Reflexionen und Entfernung zu Fehlern', 'Totzonen, Pulsbreite und Interpretation beachten; ersetzt nicht immer OLTS'],
        ],
      } },
      { heading: 'OLTS und OTDR erfüllen unterschiedliche Aufgaben', paragraphs: [
        'Die Einfügedämpfung einer installierten LWL-Strecke wird mit einer Lichtquelle und einem Leistungsmesser beziehungsweise OLTS gegen ein berechnetes Verlustbudget geprüft. Vor der Messung wird eine definierte Referenz hergestellt. Fasertyp, Wellenlänge, Referenzkabel und Referenzmethode müssen zur Strecke und zum Prüfauftrag passen.',
        'Ein OTDR sendet Lichtimpulse und stellt Rückstreuung sowie Reflexionsereignisse über der Entfernung dar. Damit lassen sich Faserlänge, Stecker, Spleiße, starke Biegungen und Brüche lokalisieren. Vorschalt- und gegebenenfalls Nachlauffaser machen die ersten und letzten Steckverbindungen messbar. Ein OTDR-Ergebnis ist nicht automatisch gleichbedeutend mit einer normgerechten Ende-zu-Ende-Dämpfungsmessung.',
      ], bullets: ['Stecker und Messkabel vor jeder Referenzierung und Verbindung inspizieren und reinigen.', 'Referenz nach einer Unterbrechung des festgelegten Aufbaus erneut herstellen.', 'OTDR-Pulsbreite so wählen, dass Reichweite und Auflösung zum Kabel passen.', 'Messwerte, Wellenlängen, Fasernummern, Richtung, Referenzmethode und verwendete Geräte dokumentieren.'] },
      { heading: 'Praktischer Ablauf der Fehlersuche', paragraphs: [
        'Fehlersuche beginnt mit einer klaren Fehlerbeschreibung: Betrifft die Störung einen einzelnen Dienst, einen Port, eine Strecke oder mehrere Teilnehmer? Danach werden Dokumentation, Patchung, Portstatus und sichtbare Schäden geprüft. Erst anschließend wird die passive Strecke vom aktiven Netzwerk getrennt und mit dem passenden Verfahren gemessen.',
      ], table: {
        headers: ['Schritt', 'Kupfer', 'Lichtwellenleiter'],
        rows: [
          ['1. Sichtprüfung', 'Stecker, Buchsen, Patchung, Knicke, Schirmung', 'Stecker, Patchung, Biegeradius, Fasertyp und Polarität'],
          ['2. Basisprüfung', 'Wiremap, Länge, Schirmdurchgang', 'Endflächenprüfung, Reinigung, VFL beziehungsweise Durchgang'],
          ['3. Leistungsprüfung', 'Qualifikation oder Zertifizierung', 'OLTS-Einfügedämpfung gegen Verlustbudget'],
          ['4. Lokalisierung', 'TDR und parameterbezogene Diagnose', 'OTDR mit geeigneter Vor-/Nachlauffaser'],
          ['5. Abschluss', 'Reparieren, vollständig neu messen, protokollieren', 'Reparieren, reinigen, neu messen, Trace und Ergebnis sichern'],
        ],
      } },
    ],
    notes: [
      'Signalgrundlagen werden unmittelbar mit realen Kabelfehlern und heutigen Ethernet-Strecken verknüpft.',
      'Die dB-Formeln wurden um die notwendige Bedingung gleicher Impedanzen bei der Spannungsformel und um verständliche Leistungsverhältnisse ergänzt.',
      'Die historischen Bezeichnungen ELFEXT und PSELFEXT wurden beibehalten und den heutigen Bezeichnungen ACR-F und PSACR-F zugeordnet.',
      'Wiremap-Fehler wurden um Unterbrechung, Kurzschluss, Ader-/Paarvertauschung, Split Pair und Schirmunterbrechung systematisch ausgebaut.',
      'Die reine Darstellung einzelner alter Testgeräte wurde durch die heute relevante Unterscheidung zwischen Verifizierung, Qualifizierung und Zertifizierung ersetzt.',
      'Die LWL-Prüfung wurde um Endflächeninspektion und Reinigung, VFL-Sicherheit, OLTS-Referenzierung sowie OTDR mit Vor- und Nachlauffaser erweitert.',
      'PoE-relevante Widerstandsunsymmetrie, Alien Crosstalk sowie moderne Symmetrieparameter wurden als heutige Ergänzungen aufgenommen.',
    ],
    sources: [
      { label: 'Fluke Networks: Verifizierung, Qualifizierung und Zertifizierung im Vergleich', url: 'https://www.flukenetworks.com/knowledge-base/cableiq/verification-qualification-and-certification' },
      { label: 'Fluke Networks: Typische Ergebnisse und Fehler eines Twisted-Pair-Tests', url: 'https://www.flukenetworks.com/knowledge-base/microscanner2/twisted-pair-test-results-microscanner2' },
      { label: 'Fluke Networks: Split Pair erkennen und einordnen', url: 'https://www.flukenetworks.com/support/knowledge-base/linkiq/split-pair-identification' },
      { label: 'Fluke Networks: Messparameter für Twisted Pair und 10-Gigabit-Verkabelung', url: 'https://www.flukenetworks.com/expertise/learn-about/twisted-pair-cabling-and-10-gigabit-cabling' },
      { label: 'Fluke Networks: Übersicht zur Prüfung von Netzwerkkabeln', url: 'https://regression.flukenetworks.com/expertise/learn-about/cable-testing' },
      { label: 'Fiber Optic Association: Grundlagen der LWL-Prüfung', url: 'https://www.thefoa.org/tech/ref/basic/test.html' },
      { label: 'Fiber Optic Association: Steckerendflächen inspizieren und reinigen', url: 'https://www.thefoa.org/tech/ref/testing/test/scope.html' },
      { label: 'Fiber Optic Association: Einfügedämpfung mit Lichtquelle und Leistungsmesser', url: 'https://www.thefoa.org/tech/ref/quickstart/test.html' },
      { label: 'Fiber Optic Association: OTDR-Grundlagen und Grenzen', url: 'https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html' },
      { label: 'DKE: DIN EN 50173 und anwendungsneutrale Kommunikationskabelanlagen', url: 'https://www.dke.de/de/normen-standards/dokument?id=3022115&type=dke%7Cdokument' },
    ],
  },
  '2-5-csma-cd-ca': {
    reviewedOn: '30. Juli 2026',
    intro: 'CSMA/CD und CSMA/CA regeln den Zugriff mehrerer Stationen auf ein gemeinsam genutztes Medium, lösen das Problem aber auf unterschiedliche Weise. CSMA/CD gehört vor allem zum historischen Halbduplex-Ethernet auf Busleitungen und Hubs. CSMA/CA ist dagegen weiterhin ein grundlegender Bestandteil des WLAN-Zugriffs. Die Gegenüberstellung macht Gemeinsamkeiten, Unterschiede und den heutigen Einsatz der beiden Verfahren deutlich.',
    sections: [
      { heading: 'Warum ein Zugriffsverfahren notwendig ist', paragraphs: [
        'Nutzen mehrere Stationen denselben Übertragungskanal, können sie nicht beliebig gleichzeitig senden. Ein Medium-Access-Verfahren bestimmt, wann eine Station einen Übertragungsversuch beginnen darf und wie sie nach einem fehlgeschlagenen Versuch fortfährt. Carrier Sense bedeutet, dass eine Station zunächst prüft, ob das Medium belegt erscheint. Multiple Access beschreibt, dass mehrere Stationen grundsätzlich auf denselben Kanal zugreifen dürfen.',
        'Kollisionserkennung und Kollisionsvermeidung sind nicht dasselbe. Ethernet konnte auf einem elektrischen Halbduplex-Medium während des Sendens erkennen, dass sich Signale überlagerten. Eine WLAN-Station kann ihr eigenes starkes Sendesignal nicht gleichzeitig zuverlässig von einem fremden Signal am Empfänger unterscheiden. Sie versucht Kollisionen deshalb vorab zu vermeiden und schließt aus einer fehlenden Bestätigung auf einen gescheiterten Austausch.',
      ], table: {
        headers: ['Verfahren', 'Ausgeschrieben', 'Grundidee', 'Heutige Bedeutung'],
        rows: [
          ['CSMA/CD', 'Carrier Sense Multiple Access with Collision Detection', 'Träger prüfen, senden, Kollision erkennen, abbrechen und später erneut versuchen', 'Historische Halbduplex-Ethernet-Segmente; einzelne Spezialanwendungen'],
          ['CSMA/CA', 'Carrier Sense Multiple Access with Collision Avoidance', 'Träger prüfen, zufälligen Backoff verwenden und Erfolg bestätigen lassen', 'WLAN nach IEEE 802.11'],
        ],
      } },
      { heading: 'Simplex, Halbduplex und Vollduplex', paragraphs: [
        'Simplex erlaubt die Übertragung nur in eine Richtung. Halbduplex erlaubt beide Richtungen, aber nicht gleichzeitig. Vollduplex nutzt getrennte Sende- und Empfangspfade gleichzeitig. RX bezeichnet den Empfangspfad, TX den Sendepfad.',
      ], table: {
        headers: ['Betriebsart', 'Richtungen', 'Gleichzeitig?', 'Beispiel'],
        rows: [
          ['Simplex', 'Eine Richtung', 'Nein', 'Einseitige Messwertübertragung ohne Rückkanal'],
          ['Halbduplex', 'Beide Richtungen', 'Nein', 'Historisches Ethernet über Hub; Funkkanalzugriff'],
          ['Vollduplex', 'Beide Richtungen', 'Ja', 'Moderne Ethernet-Punkt-zu-Punkt-Verbindung am Switch'],
        ],
      } },
      { heading: 'CSMA/CD Schritt für Schritt', image: { src: '/images/network/medium-access/csma-cd-historisch.svg', alt: 'Historischer Ablauf einer Ethernet-Kollision mit zwei Stationen, Jam-Signal und zufälligem Backoff', caption: 'CSMA/CD setzt ein gemeinsam genutztes Halbduplex-Medium voraus. Auf modernen geswitchten Vollduplex-Verbindungen gibt es diesen konkurrierenden Zugriff nicht.' }, paragraphs: [
        'Eine sendebereite Station prüft zunächst den Träger. Erscheint das Medium frei, beginnt sie zu senden und überwacht den Kanal weiter. Erkennt sie eine Kollision, beendet sie die normale Frame-Übertragung und sendet eine 32 Bit lange Jam-Sequenz, damit alle Stationen der Kollisionsdomäne den Konflikt sicher erkennen. Anschließend wartet sie nach dem Binary Exponential Backoff eine zufällige Anzahl von Slotzeiten und versucht es erneut.',
        'Das Zufallsfenster wächst nach wiederholten Kollisionen. Vereinfacht wird nach der k-ten Kollision eine Zahl aus einem Bereich gewählt, der sich zunächst mit jeder Kollision verdoppelt und später begrenzt wird. Nach 16 erfolglosen Übertragungsversuchen wird der Frame verworfen und der Fehler an höhere Schichten gemeldet. Dadurch senden wartende Stationen nicht automatisch wieder im selben Moment.',
      ], table: {
        headers: ['Schritt', 'Aktion'],
        rows: [
          ['1', 'Medium abhören; bei Belegung weiter warten'],
          ['2', 'Bei freiem Medium mit der Übertragung beginnen'],
          ['3', 'Während des Sendens weiter auf eine Kollision prüfen'],
          ['4a', 'Ohne Kollision: Frame abschließen'],
          ['4b', 'Bei Kollision: Übertragung abbrechen und Jam-Sequenz senden'],
          ['5', 'Zufälligen Backoff abwarten und neuen Versuch starten'],
          ['6', 'Nach zu vielen Versuchen Fehler melden'],
        ],
      } },
      { heading: 'Slotzeit, Mindestframe und Signallaufzeit', paragraphs: [
        'Eine Station muss eine Kollision noch erkennen können, während sie ihren Frame sendet. Deshalb hängen maximale Kollisionsdomäne, Signallaufzeit, Slotzeit und minimale Ethernet-Framegröße zusammen. Beim klassischen 10- und 100-Mbit/s-Ethernet beträgt die Slotzeit 512 Bitzeiten. Der Ethernet-Frame muss vom Ziel-MAC-Adressfeld bis zur FCS mindestens 64 Byte lang sein; zu kurze Nutzdaten werden mit Padding ergänzt.',
        'Erreicht eine entfernte Kollision den Sender erst nach dem Ende eines zu kurzen Frames, würde sie nicht mehr dem richtigen Übertragungsversuch zugeordnet. Genau deshalb waren Kabellängen, Repeateranzahl und Netzaufbau im Halbduplex-Ethernet streng begrenzt. Für Gigabit-Halbduplex wurden zusätzliche Mechanismen definiert, praktisch setzte sich Gigabit Ethernet jedoch als geswitchter Vollduplex-Betrieb durch.',
      ], bullets: ['Die Mindestframegröße ist ein technischer Bestandteil der Kollisionssicherheit und kein beliebiger Formatwert.', 'Die Slotzeit wird in Bitzeiten angegeben; ihre Zeitdauer hängt von der Datenrate ab.', 'Late Collisions weisen auf einen fehlerhaften oder unzulässigen Halbduplex-Aufbau hin.'] },
      { heading: 'Kollisionsdomänen und historische Repeater-Regeln', paragraphs: [
        'Eine Kollisionsdomäne umfasst alle Stationen, deren Übertragungen sich auf demselben Halbduplex-Medium gegenseitig überlagern können. Repeater und Hubs arbeiten auf der Bitübertragungsschicht und erweitern diese gemeinsame Domäne. Bridges und Switches trennen Kollisionsdomänen, weil jeder Port einen eigenen Link bildet.',
        'Die aus älteren 10BASE5- und 10BASE2-Netzen bekannte 5-4-3-Regel begrenzte kaskadierte Segmente und Repeater. Solche Regeln erklären historische Installationen, sind aber keine Planungsgrundlage für heutige geswitchte Ethernet-Netze. Auch pauschale Auslastungswerte wie 30 oder 70 Prozent sind keine allgemeingültigen modernen Leistungsgrenzen.',
      ], table: {
        headers: ['Komponente', 'Kollisionsdomäne', 'Einordnung'],
        rows: [
          ['Repeater / Hub', 'Alle angeschlossenen Stationen teilen eine Domäne.', 'Halbduplex und historischer Bestand'],
          ['Bridge / Switch', 'Jeder Port trennt die Domäne.', 'Grundlage moderner Ethernet-LANs'],
          ['Router', 'Trennt zusätzlich Broadcast-Domänen auf Layer 3.', 'Weiterleitung zwischen IP-Netzen'],
        ],
      } },
      { heading: 'Warum modernes Ethernet kein CSMA/CD benötigt', paragraphs: [
        'In einem heutigen LAN verbindet ein Switchport normalerweise genau eine Gegenstelle über eine Punkt-zu-Punkt-Strecke. Beide Seiten handeln Vollduplex aus und verwenden getrennte Sende- und Empfangspfade. Es gibt kein gemeinsames elektrisches Medium, auf dem zwei Stationen um dieselbe Sendezeit konkurrieren. Kollisionen und CSMA/CD sind daher deaktiviert.',
        'Kollisionszähler an modernen Switchports sind deshalb kein normaler Lastindikator. Sie können auf Alttechnik, einen Duplexkonflikt, eine fehlerhafte Aushandlung oder ein Diagnoseproblem hinweisen. Ein Duplex Mismatch führt typischerweise zu schlechter Leistung, Fehlern und scheinbar einseitigen Störungen und sollte nicht durch manuelles Festsetzen nur einer Seite behoben werden.',
      ], table: {
        headers: ['Historisches Shared Ethernet', 'Modernes Switched Ethernet'],
        rows: [
          ['Bus oder Hub', 'Switch mit Punkt-zu-Punkt-Links'],
          ['Halbduplex', 'Vollduplex'],
          ['Gemeinsame Kollisionsdomäne', 'Eigener Link je Port'],
          ['CSMA/CD und Wiederholungen nach Kollision', 'Keine Kollisionen im normalen Linkbetrieb'],
        ],
      } },
      { heading: 'CSMA/CA im WLAN', image: { src: '/images/network/medium-access/csma-ca-zugriff.svg', alt: 'Zeitachse für WLAN-Zugriff mit belegtem Medium, Wartezeit, zufälligem Backoff, Datenframe, kurzer Antwortzeit und Bestätigung', caption: 'Der Backoff-Zähler läuft nur in freien Zeitschlitzen. Wird der Kanal erneut belegt, friert er ein und wird nach der nächsten Wartezeit fortgesetzt.' }, paragraphs: [
        'Eine sendebereite WLAN-Station prüft zunächst, ob der Funkkanal frei erscheint. Nach einer festgelegten kurzen Wartezeit zählt sie einen zufällig gewählten Backoff in freien Zeitschlitzen herunter. Beginnt eine andere Station vorher zu senden, stoppt der Zähler und wird nach dem Ende der fremden Übertragung fortgesetzt.',
        'Erreicht der Zähler null, darf die Station senden. Ein direkt adressierter Datenframe wird nach dem kürzeren SIFS durch ein ACK bestätigt. Bleibt die Bestätigung aus, kann der Sender nicht sicher zwischen Kollision, Störung und schlechter Funkverbindung unterscheiden; er plant eine Wiederholung mit vergrößertem Contention Window. Broadcast- und Multicast-Frames erhalten auf dieser Ebene normalerweise kein einzelnes ACK.',
      ], bullets: ['Die Funkhardware prüft, ob auf dem Kanal bereits Aktivität erkennbar ist.', 'Der zufällige Backoff verhindert, dass alle wartenden Stationen nach einem freien Kanal gleichzeitig senden.', 'WLAN-Clients können sich gegenseitig überhören, obwohl beide den Access Point erreichen. Weiterführende Verfahren dafür werden auf der WLAN-Seite behandelt.', 'Eine kleinere MAC-Adresse verleiht keine niedrigere oder höhere CSMA/CA-Priorität.'] },
      { heading: 'CSMA/CD und CSMA/CA direkt verglichen', table: {
        headers: ['Merkmal', 'CSMA/CD', 'CSMA/CA'],
        rows: [
          ['Typisches Medium', 'Gemeinsames kabelgebundenes Halbduplex-Medium', 'Geteilter Funkkanal'],
          ['Grundproblem', 'Kollisionen während des Sendens', 'Kollisionen können beim Senden nicht zuverlässig erkannt werden'],
          ['Vor dem Senden', 'Träger prüfen', 'Träger prüfen, Interframe-Zeit und Backoff beachten'],
          ['Nach Konflikt / Fehlschlag', 'Jam-Sequenz und Binary Exponential Backoff', 'Fehlendes ACK, wachsendes Contention Window und erneuter Versuch'],
          ['Bestätigung', 'Keine MAC-ACK-Pflicht für normalen Ethernet-Unicast', 'ACK für direkt adressierte Frames'],
          ['Heutiger Einsatz', 'Historischer Kontext und Spezialfälle', 'Aktuelle WLANs'],
        ],
      }, bullets: ['Carrier Sense garantiert in keinem der Verfahren, dass eine andere weit entfernte Station nicht ebenfalls gerade zu senden beginnt.', 'Beide Verfahren verteilen Zugriffschancen; sie ersetzen keine Kapazitätsplanung.', 'Im WLAN teilen auch getrennte SSIDs auf demselben Kanal die verfügbare Sendezeit.'] },
    ],
    notes: [
      'CSMA/CD und CSMA/CA werden auf einer gemeinsamen Lernseite unmittelbar miteinander verglichen.',
      'CSMA/CD wurde vom angeblichen allgemeinen Ethernet-Standardzugriff zum historischen Halbduplex-Verfahren korrigiert. Moderne Switch-Links arbeiten im Regelfall vollduplex und kollisionsfrei.',
      'Die historischen Repeater- und Auslastungsangaben wurden als Alttechnik eingeordnet statt als heutige Planungsregel dargestellt.',
      'Jam-Sequenz, 16 Übertragungsversuche, Binary Exponential Backoff, Slotzeit und Mindestframe wurden fachlich zusammenhängend erklärt.',
      'Die falsche Aussage, bei CSMA/CA entscheide die niedrigere Adresse über die Priorität, wurde entfernt. Zufalls-Backoff und EDCA-Zugriffsparameter sind maßgeblich.',
      'CSMA/CA wurde auf den für Netzwerkgrundlagen notwendigen Ablauf aus Kanalprüfung, zufälligem Backoff, Bestätigung und Wiederholung konzentriert. Weiterführende WLAN-Verfahren folgen in 2.6.',
      'Die folgenden Inhalte wurden neu nummeriert: WLAN ist nun 2.6 und Strukturierte Verkabelung 2.7.',
    ],
    sources: [
      { label: 'IEEE 802.3 Working Group: Ethernet-Standards und Arbeitsgebiete', url: 'https://www.ieee802.org/3/' },
      { label: 'IEEE 802.3: Halbduplex-CSMA/CD und Full-Duplex im Vergleich', url: 'https://www.ieee802.org/3/cg/public/adhoc/802.3cg%20half%20duplex%20and%20plca%20issues-V3.pdf' },
      { label: 'IEEE 802.3: 10-Gigabit-Ethernet unterstützt keinen Halbduplex-CSMA/CD-Betrieb', url: 'https://www.ieee802.org/3/tutorial/nov99/tutorial_1_1199.pdf' },
      { label: 'IEEE 802.11 Working Group: WLAN-Standards', url: 'https://www.ieee802.org/11/' },
      { label: 'IEEE 802.11: DCF mit CSMA/CA, zufälligem Backoff und ACK', url: 'https://www.ieee802.org/11/Documents/DocumentArchives/1995_docs/1195174_scan.pdf' },
    ],
  },
  '2-6-wlan': {
    reviewedOn: '30. Juli 2026',
    intro: 'WLAN verbindet Endgeräte über Funk mit einem lokalen Netzwerk. Das macht die Verkabelung bis zum einzelnen Client entbehrlich, nicht aber eine sorgfältige Planung: Alle Stationen auf einem Kanal teilen sich Sendezeit, Funkwellen werden durch die Umgebung beeinflusst und das Übertragungsmedium endet nicht an der Gebäudewand. Behandelt werden WLAN-Generationen bis Wi-Fi 7, moderne Absicherung sowie ein systematischer Planungs- und Prüfablauf.',
    sections: [
      { heading: 'WLAN als Teil des lokalen Netzes', paragraphs: [
        'Eine WLAN-Station, kurz STA, ist ein Client mit einer Funkschnittstelle. Im Infrastrukturmodus verbindet sie sich mit einem Access Point, kurz AP. Der AP stellt die Funkzelle bereit und bindet sie über das Distribution System meist an ein kabelgebundenes Ethernet-LAN an. Ein AP mit seinen verbundenen Stationen bildet ein Basic Service Set. Mehrere passend konfigurierte APs können gemeinsam ein Extended Service Set mit derselben SSID bereitstellen.',
        'Die SSID ist der lesbare Name eines WLANs, aber kein Sicherheitsmerkmal. Der Basic Service Set Identifier, BSSID, kennzeichnet eine konkrete Funkzelle beziehungsweise ein Funkinterface und entspricht gewöhnlich einer MAC-Adresse. Ein Endgerät entscheidet grundsätzlich selbst, wann es von einer BSSID zu einer anderen wechselt. Einheitliche SSID, Authentisierung und Netzzuordnung schaffen dafür die Voraussetzung; 802.11k, 802.11v und 802.11r können Roaming unterstützen, wenn Infrastruktur und Clients sie beherrschen.',
      ], table: {
        headers: ['Begriff', 'Bedeutung', 'Praxisbezug'],
        rows: [
          ['STA', 'WLAN-Station beziehungsweise Client', 'Notebook, Smartphone, Scanner oder IoT-Gerät'],
          ['AP', 'Access Point', 'Stellt Funkzugang bereit und bindet ihn ans LAN an'],
          ['SSID', 'Logischer WLAN-Name', 'Kann über mehrere Access Points identisch sein'],
          ['BSSID', 'Kennung einer konkreten Funkzelle', 'Hilfreich bei Analyse und Roaming-Fehlersuche'],
          ['BSS / ESS', 'Eine Funkzelle / mehrere zusammengehörige Funkzellen', 'Vom einzelnen AP bis zur standortweiten WLAN-Infrastruktur'],
        ],
      } },
      { heading: 'Funkwellen in realen Räumen', paragraphs: [
        'Die empfangene Leistung sinkt mit der Entfernung. Wände, Decken, Metallflächen, wasserhaltige Materialien und Menschen dämpfen oder verändern die Ausbreitung zusätzlich. Reflexion, Beugung und Streuung erzeugen mehrere Ausbreitungswege. Treffen diese Signalanteile zeitversetzt ein, spricht man von Mehrwegeausbreitung. Moderne OFDM- und MIMO-Verfahren können Mehrwegeanteile gezielt nutzen, ungünstige Überlagerungen oder eine sehr schwache Verbindung bleiben dennoch problematisch.',
        'Störungen müssen zum verwendeten Frequenzbereich passen. Bluetooth, Mikrowellenöfen und weitere Funkanwendungen können das 2,4-GHz-Band beeinflussen. Benachbarte WLANs konkurrieren um Sendezeit oder überlappen ungünstig. Europäisches DECT arbeitet dagegen typischerweise bei 1880 bis 1900 MHz und ist daher keine direkte Gleichkanal-Störquelle für 2,4- oder 5-GHz-WLAN. Breitbandige elektromagnetische Störungen sind möglich, sollten aber gemessen statt pauschal vermutet werden.',
      ] },
      { heading: '1. Direkter Signalweg', image: { src: '/images/network/wlan/signalweg-direkt.svg', alt: 'Direkter Funkweg ohne Hindernis zwischen Access Point und Endgerät', caption: 'Ohne Hindernis erreicht ein Signalanteil das Endgerät auf dem kürzesten Weg. Auch dabei nimmt die Empfangsleistung mit der Entfernung ab.' }, paragraphs: [
        'Die Linie ist ein vereinfachtes Modell für einen Signalanteil. Ein Access Point sendet in der Realität keine einzelne schmale Linie, sondern elektromagnetische Wellen entsprechend seiner Antennencharakteristik in einen räumlichen Bereich.',
      ] },
      { heading: '2. Längere Mehrwegeausbreitung', image: { src: '/images/network/wlan/signalweg-mehrweg.svg', alt: 'Direkter sowie mehrere reflektierte Funkwege zwischen Access Point und Endgerät', caption: 'Das Endgerät empfängt mehrere Kopien desselben Signals über unterschiedlich lange Wege. Die markierten Wege erreichen das Ziel zeitversetzt; ein weiterer Strahl läuft in eine andere Richtung und erreicht es nicht.' }, paragraphs: [
        'Reflexionen an Decke, Boden und Metallfläche erzeugen unterschiedlich lange Signalwege. Die am Ziel eintreffenden Anteile können sich abhängig von Laufzeit und Phasenlage verstärken oder abschwächen. OFDM begrenzt die Folgen zeitversetzter Anteile; MIMO kann räumliche Unterschiede zusätzlich für die Übertragung nutzen.',
      ] },
      { heading: '3. Durch eine Wand gedämpftes Signal', image: { src: '/images/network/wlan/signalweg-wand.svg', alt: 'Sinusförmiges WLAN-Signal mit großer Amplitude vor und kleiner Amplitude hinter einer Wand', caption: 'Die kleinere Wellenamplitude hinter der Wand symbolisiert die geringere Empfangsleistung. Das Material absorbiert und reflektiert einen Teil der Energie.' }, paragraphs: [
        'Wie stark eine Wand dämpft, hängt unter anderem von Material, Dicke, Feuchtigkeit, Frequenz und Einfallswinkel ab. Eine pauschale Reichweitenangabe ersetzt deshalb keine Messung im Gebäude.',
      ] },
      { heading: '4. Durch einen Mikrowellenofen gestörtes Signal', image: { src: '/images/network/wlan/signalweg-mikrowelle.svg', alt: 'WLAN-Nutzsignal und Störsignal eines Mikrowellenofens überlagern sich am Endgerät', caption: 'Der Mikrowellenofen schwächt das WLAN-Signal nicht wie eine Wand. Seine Störenergie überlagert im 2,4-GHz-Band das Nutzsignal und verschlechtert dadurch den Signal-Rausch-Abstand.' }, paragraphs: [
        'Die getrennten Linien zeigen zwei unabhängige Quellen: Das WLAN-Nutzsignal stammt vom Access Point, die breitbandige Störenergie vom laufenden Mikrowellenofen. Am Empfänger können dadurch Frames beschädigt, Übertragungen wiederholt und Datenrate sowie Latenz verschlechtert werden. 5- und 6-GHz-WLAN sind von genau dieser 2,45-GHz-Störung nicht unmittelbar betroffen.',
      ], table: {
        headers: ['Einfluss', 'Wirkung', 'Mögliche Maßnahme'],
        rows: [
          ['Entfernung und Dämpfung', 'RSSI und nutzbare Modulation sinken', 'AP-Standort und Zellgröße passend planen'],
          ['Reflexion / Mehrwegeausbreitung', 'Signalanteile treffen zeitversetzt ein', 'Reale Umgebung vermessen; MIMO-fähige Technik nutzen'],
          ['Gleichkanalbelegung', 'WLANs teilen sich verfügbare Sendezeit', 'Kanalwiederverwendung und Zellgrößen planen'],
          ['Überlappende Kanäle', 'Übertragungen stören sich ohne saubere Koordination', 'Geeigneten Kanalplan und Kanalbreiten wählen'],
          ['Nicht-WLAN-Störer', 'Rauschen, Wiederholungen oder Ausfälle', 'Spektrumanalyse und räumliche Eingrenzung'],
        ],
      } },
      { heading: '2,4 GHz, 5 GHz und 6 GHz', image: { src: '/images/network/wlan/frequenzbaender.svg', alt: 'Vergleich der WLAN-Frequenzbänder 2,4, 5 und 6 Gigahertz hinsichtlich Reichweite, Kanälen und Einsatz', caption: 'Mit höherer Frequenz stehen meist mehr breite Kanäle zur Verfügung, zugleich steigt bei vergleichbaren Bedingungen die Dämpfung. Zulässige Teilbänder, Leistung und Innen- oder Außennutzung sind regulatorisch festgelegt.' }, paragraphs: [
        'Das 2,4-GHz-Band bietet gute Verbreitung und breite Geräteunterstützung, aber wenig Platz für überlappungsarme 20-MHz-Kanäle. In vielen Planungen werden deshalb die Kanäle 1, 6 und 11 verwendet. In Europa sind weitere Kanäle verfügbar; ein sinnvoller Plan berücksichtigt jedoch die tatsächlich eingesetzten Kanalbreiten, Nachbarnetze und Client-Unterstützung.',
        'Das 5-GHz-Band bietet deutlich mehr Kanäle und eignet sich deshalb häufig besser für leistungsfähige und dichte Installationen. Je nach Teilband gelten unterschiedliche Vorgaben, darunter Innenraumbeschränkungen, Leistungsgrenzen sowie DFS und TPC zum Schutz anderer Funkdienste. DFS kann einen Kanalwechsel auslösen, wenn ein bevorrechtigtes Radarsignal erkannt wird.',
        'Wi-Fi 6E erweitert Wi-Fi 6 in das 6-GHz-Band. Wi-Fi 7 kann ebenfalls 6 GHz verwenden und dort regional bis zu 320 MHz breite Kanäle nutzen. In Deutschland steht nicht das gesamte theoretische 6-GHz-Spektrum anderer Weltregionen zur Verfügung. Geräteklasse, Innen- oder Außeneinsatz und aktuelle Allgemeinzuteilung müssen deshalb zur Installation passen.',
      ], table: {
        headers: ['Band', 'Typische Stärke', 'Typische Grenze', 'Planungshinweis'],
        rows: [
          ['2,4 GHz', 'Reichweite und Kompatibilität', 'Wenig Kanäle, häufig stark belegt', '20 MHz bevorzugen und Kanalbelegung prüfen'],
          ['5 GHz', 'Mehr Kanäle und höhere Kapazität', 'Höhere Dämpfung; DFS je nach Kanal', 'Primäres Band für viele Unternehmensclients'],
          ['6 GHz', 'Viel sauberes Spektrum und breite Kanäle', 'Nur geeignete Wi-Fi-6E/7-Geräte; regulatorische Grenzen', 'Für neue, leistungsfähige Clients und Kapazität'],
        ],
      } },
      { heading: 'WLAN-Generationen richtig lesen', paragraphs: [
        'IEEE 802.11 bezeichnet die technische Standardfamilie. Die Wi-Fi Alliance verwendet leichter lesbare Generationsnamen. Eine beworbene Brutto- oder PHY-Datenrate ist die Geschwindigkeit der Funkmodulation unter bestimmten Bedingungen und nicht der nutzbare Datendurchsatz einer Anwendung. Protokolloverhead, Bestätigungen, Konkurrenz um Sendezeit, Signalqualität, Kanalbreite, Anzahl der Spatial Streams und Gegenstelle beeinflussen den realen Wert.',
      ], table: {
        headers: ['Wi-Fi-Name', 'IEEE-Erweiterung', 'Bänder', 'Wichtige Einordnung'],
        rows: [
          ['Wi-Fi 4', '802.11n', '2,4 und 5 GHz', 'MIMO und Kanalbündelung; noch häufig im Bestand'],
          ['Wi-Fi 5', '802.11ac', '5 GHz', 'Breitere Kanäle und höhere QAM; nur 5 GHz'],
          ['Wi-Fi 6', '802.11ax', '2,4 und 5 GHz', 'Effizienter bei vielen Clients, unter anderem durch OFDMA'],
          ['Wi-Fi 6E', '802.11ax', '6 GHz zusätzlich', 'Gleiche Generation mit Zugang zum 6-GHz-Band'],
          ['Wi-Fi 7', '802.11be', '2,4, 5 und 6 GHz', 'Multi-Link Operation, höhere Modulation und regional 320-MHz-Kanäle'],
        ],
      }, bullets: ['Mbit/s und Gbit/s sind Bitraten; MB/s und GB/s bezeichnen Byte pro Sekunde.', 'Ein einzelner Client nutzt nur die Fähigkeiten, die beide Seiten gemeinsam unterstützen.', 'Breitere Kanäle erhöhen die mögliche Datenrate, verbrauchen aber mehr Spektrum und sind nicht automatisch die beste Wahl.'] },
      { heading: 'MIMO, Spatial Streams und OFDMA', paragraphs: [
        'MIMO verwendet mehrere Antennen und Signalpfade. Mehrere räumlich unterscheidbare Datenströme, sogenannte Spatial Streams, können die Datenrate einer Verbindung erhöhen. Die Schreibweise 4×4 beschreibt zunächst Sende- und Empfangsketten eines Geräts; sie garantiert nicht, dass ein Client vier Spatial Streams nutzt. Viele mobile Clients unterstützen nur ein oder zwei Streams.',
        'MU-MIMO kann unterschiedliche Spatial Streams mehreren Clients zuordnen. OFDMA teilt einen Funkkanal zeitweise in kleinere Ressourceneinheiten und bedient damit mehrere Stationen effizienter. Diese Verfahren verbessern vor allem die Nutzung der knappen Sendezeit in dichten WLANs. Sie heben CSMA/CA nicht auf: Der Funkkanal muss weiterhin koordiniert und geteilt werden.',
      ], table: {
        headers: ['Technik', 'Grundidee', 'Nicht verwechseln mit'],
        rows: [
          ['MIMO', 'Mehrere Antennenpfade für räumliche Übertragung', 'Einfacher Addition beworbener Antennenzahlen'],
          ['Spatial Stream', 'Unabhängiger Datenstrom über denselben Kanal', 'Separatem WLAN-Kanal'],
          ['MU-MIMO', 'Räumliche Ressourcen für mehrere Clients', 'Garantiertem Mehrfachdurchsatz bei jedem Client'],
          ['OFDMA', 'Kanal in kleinere Ressourceneinheiten aufteilen', 'Dauerhaft festen Unterkanälen pro Gerät'],
          ['MLO', 'Wi-Fi 7 kann mehrere Links koordinieren', 'Bloßer Kanalbündelung innerhalb eines Bandes'],
        ],
      } },
      { heading: 'Sicherheit: von WEP bis WPA3', paragraphs: [
        'WEP und WPA mit TKIP sind kryptografisch überholt und dürfen nicht als sichere Betriebsarten eingesetzt werden. WPA2 mit AES-CCMP bleibt für kompatible Bestandsgeräte relevant. Für neue Installationen ist WPA3 vorzuziehen. Im Personal-Modus ersetzt WPA3-SAE den vorab gemeinsam genutzten Schlüssel-Austausch durch ein robusteres Verfahren. Ein langes, einzigartiges Kennwort bleibt dennoch wichtig.',
        'In Organisationen trennt WPA2- oder WPA3-Enterprise die Identitäten der Benutzer und Geräte. 802.1X übergibt die Authentisierung typischerweise an einen RADIUS-Dienst. Zertifikatsbasierte Verfahren vermeiden gemeinsam genutzte Passwörter, verlangen aber eine saubere PKI-, Client- und Zertifikatsverwaltung. Protected Management Frames schützen ausgewählte Management-Frames vor Fälschung und gehören bei WPA3 zum Sicherheitskonzept.',
      ], table: {
        headers: ['Verfahren', 'Bewertung', 'Umgang'],
        rows: [
          ['Offen / WEP', 'Keine beziehungsweise gebrochene WLAN-Absicherung', 'Nicht für vertrauliche Netze einsetzen'],
          ['WPA-TKIP', 'Veraltet und unsicher', 'Ablösen'],
          ['WPA2-AES/CCMP', 'Geeignete Bestandskompatibilität', 'Nur mit starkem Kennwort oder Enterprise-Authentisierung'],
          ['WPA3-Personal', 'Aktueller Personal-Modus mit SAE', 'Für neue kompatible Geräte bevorzugen'],
          ['WPA2/3-Enterprise', 'Individuelle Anmeldung über 802.1X', 'Für verwaltete Organisationsnetze'],
        ],
      }, bullets: ['MAC-Adressfilter sind keine wirksame Zugriffssicherung, weil MAC-Adressen sichtbar und nachbildbar sind.', 'WPS vereinfacht die Anmeldung, erweitert aber die Angriffsfläche und sollte nur bewusst eingesetzt werden.', 'Gast- und IoT-Geräte gehören in getrennte Netze mit passenden Zugriffsregeln.', 'Firmware, Access Points, Controller und Clients benötigen ein geregeltes Patchmanagement.'] },
      { heading: 'WLAN planen: Abdeckung und Kapazität', image: { src: '/images/network/wlan/planung.svg', alt: 'Vereinfachter Grundriss mit drei kabelgebundenen Access Points, geplanten Funkzellen und Messpunkten', caption: 'Vereinfachtes Planungsbeispiel: Die farbigen Kreise zeigen geplante Versorgungsbereiche und keine harten Funkgrenzen. Rote Punkte sind Orte, an denen die Anforderungen anschließend gemessen werden.' }, paragraphs: [
        'Eine Funkzelle muss nicht nur sichtbar sein, sondern am vorgesehenen Ort die benötigte Signalqualität und Kapazität liefern. Planung beginnt deshalb mit Grundriss, Materialien, Nutzerzahl, Gerätetypen, Anwendungen und vorhandenen Störquellen. Für Sprache, Scanner oder Echtzeitanwendungen gelten andere Anforderungen als für gelegentlichen Webzugriff.',
        'Access Points werden möglichst über Ethernet und PoE angebunden. Ein Repeater muss Funkzeit für Empfang und erneute Übertragung verwenden. Ein gut geplantes Mesh kann Bereiche ohne Kabel erschließen, ersetzt bei hoher oder vorhersehbarer Last aber nicht automatisch einen kabelgebundenen Backhaul. Sendeleistung, Kanalbreite und Zellgröße müssen auch zu den meist schwächer sendenden Clients passen.',
        'Die Zeichnung ist kein fertiger Messnachweis. Die transparenten Kreise markieren nur die geplante Hauptversorgung der drei Access Points; Funk endet nicht schlagartig am Kreisrand. Der Messpunkt im Flur liegt beispielhaft im Überlappungsbereich der benachbarten Zellen von AP 1 und AP 2. Der rote Punkt ist ein Messort, kein Endgerät ohne Empfang. Ob Signalstärke, SNR und Kapazität tatsächlich genügen, muss ein Validation Survey bestätigen.',
      ], bullets: ['Abdeckung: Ist das Signal an allen benötigten Orten ausreichend?', 'Kapazität: Reichen Sendezeit, Kanäle und Access Points für die gleichzeitig aktiven Clients?', 'Kanalplan: Werden Gleichkanal- und Überlappungsstörungen begrenzt?', 'Backhaul: Sind Switchports, PoE-Budget, VLANs und Uplink ausreichend?', 'Sicherheit: Sind Rollen, Segmentierung, Authentisierung und Gastzugang definiert?', 'Betrieb: Sind Monitoring, Updates, Dokumentation und Ersatzkonzept vorgesehen?'] },
      { heading: 'Site Survey und Heatmap', paragraphs: [
        'Eine prädiktive Planung modelliert den Grundriss und die Materialien vor der Installation. Eine Vor-Ort-Messung prüft reale Störquellen und vorhandene Funknetze. Nach der Installation bestätigt ein Validation Survey, ob die Anforderungen erreicht werden. Eine Heatmap ist dabei nur so gut wie Messmethode, Maßstab, AP-Modell, Antennenlage und Grenzwerte.',
        'Farben sind nicht allgemein genormt. Eine grüne Fläche kann je nach Werkzeug Signalstärke, Signal-Rausch-Abstand oder eine bestandene Anforderung darstellen. Deshalb gehören Legende, Messhöhe, Client beziehungsweise Messadapter und Kennzahl zur Dokumentation. Neben RSSI sind SNR, Rauschpegel, Kanalnutzung, Wiederholungsrate und ein anwendungsnaher Durchsatztest wichtig.',
      ], table: {
        headers: ['Kennzahl', 'Aussage', 'Grenze der Aussage'],
        rows: [
          ['RSSI', 'Empfangene Signalstärke', 'Sagt allein wenig über Störung und Kapazität'],
          ['SNR', 'Abstand zwischen Nutzsignal und Rauschen', 'Kann sich zeitlich stark ändern'],
          ['Kanalnutzung', 'Anteil belegter Funkzeit', 'Erklärt nicht automatisch die Ursache'],
          ['Retry-Rate', 'Anteil wiederholter Übertragungen', 'Muss mit Signal, Störung und Last korreliert werden'],
          ['Durchsatz / Latenz', 'Anwendungsnahe Leistung', 'Abhängig von Testziel, Uplink und Client'],
        ],
      } },
      { heading: 'WLAN-Störungen systematisch eingrenzen', image: { src: '/images/network/wlan/fehlersuche.svg', alt: 'Fünfstufige WLAN-Fehlersuche von Client und Funk über Anmeldung und IP-Dienste bis zum Uplink', caption: 'Nicht jede WLAN-Störung ist ein Funkproblem. Die Prüfung folgt dem Verbindungsweg vom betroffenen Client bis zum Zielnetz.' }, paragraphs: [
        'Zuerst wird der Umfang geklärt: Ist nur ein Client, eine Funkzelle, eine SSID, ein Band oder der gesamte Standort betroffen? Danach werden Clientzustand, BSSID, RSSI, SNR, Kanal und Wiederholungen geprüft. Erst dann folgen Anmeldung, VLAN-Zuordnung, DHCP, Gateway, DNS und der kabelgebundene Uplink. So wird vermieden, einen IP- oder Authentisierungsfehler mit zusätzlicher Funkleistung zu behandeln.',
        'Ein Client kann den AP hören, obwohl der Rückweg zu schwach ist. Zu hohe AP-Sendeleistung erzeugt deshalb keine zuverlässige Reichweite. Auch ein versteckter Teilnehmer ist möglich: Zwei Clients erreichen denselben AP, hören einander aber nicht. Die 802.11-Verfahren können dies mit Reservierungen und Bestätigungen abmildern; für Grundlagen genügt die Erkenntnis, dass sichtbarer Kanal und störungsfreier Zugriff nicht dasselbe sind.',
      ], table: {
        headers: ['Prüfebene', 'Beispiele'],
        rows: [
          ['1. Client', 'Flugmodus, Treiber, gespeichertes Profil, unterstütztes Band'],
          ['2. Funk', 'BSSID, Kanal, RSSI, SNR, Störer, Retries und Auslastung'],
          ['3. Anmeldung', 'SSID, WPA-Modus, Kennwort, Zertifikat, RADIUS und PMF'],
          ['4. Netzdienste', 'VLAN, DHCP-Adresse, Gateway, DNS und Zugriffsregeln'],
          ['5. Infrastruktur', 'AP-Uplink, Switchport, PoE, Controller und Zielservice'],
        ],
      } },
    ],
    notes: [
      'Die alten Datenratentabellen wurden durch Wi-Fi 4 bis Wi-Fi 7 und die klare Trennung von PHY-Datenrate und nutzbarem Durchsatz ersetzt.',
      'Die pauschalen Angaben zu Frequenzen und Sendeleistungen wurden auf aktuelle deutsche Allgemeinzuteilungen ausgerichtet; bei 5 und 6 GHz wird wegen teilband- und geräteabhängiger Regeln bewusst auf die konkrete Zuteilung verwiesen.',
      'DECT wurde als europäischer Funkdienst bei 1880 bis 1900 MHz eingeordnet und nicht länger als direkte 2,4-/5-GHz-Gleichkanalstörung geführt.',
      'Die historischen Sicherheitsverfahren WEP und WPA-TKIP wurden als unsicher markiert; WPA3, 802.1X, RADIUS, PMF und Segmentierung wurden ergänzt.',
      'Antennenketten, Spatial Streams, MU-MIMO, OFDMA und MLO werden fachlich voneinander abgegrenzt.',
      'Heatmaps wurden um SNR, Kanalnutzung, Wiederholungen und Validation Survey ergänzt. Farben werden nicht als universelle Bewertung ausgegeben.',
      'Die Fehlersuche wurde vom unsystematischen Ändern einzelner Routeroptionen zu einem prüfbaren Ablauf vom Client bis zum kabelgebundenen Zielnetz umgebaut.',
      'Hidden Node, OFDMA und moderne Zugriffsunterstützung sind hier bewusst nur so weit enthalten, wie sie das praktische Verständnis von WLAN-Planung und Diagnose verbessern.',
    ],
    sources: [
      { label: 'IEEE SA: IEEE 802.11-2024 als aktiver WLAN-Basisstandard', url: 'https://standards.ieee.org/ieee/802.11/10548/' },
      { label: 'IEEE SA: Entwicklung der WLAN-Technik bis Wi-Fi 7', url: 'https://standards.ieee.org/beyond-standards/the-evolution-of-wi-fi-technology-and-standards/' },
      { label: 'Bundesnetzagentur: Allgemeinzuteilung WLAN im Bereich 2,4 GHz', url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/_DL/MobilfunkDectWlanCBFunk/2013_10_WLAN_2%2C4GHz_pdf.pdf?__blob=publicationFile&v=2' },
      { label: 'Bundesnetzagentur: Allgemeinzuteilungen und Nutzungsbedingungen für WLAN', url: 'https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/start.html' },
      { label: 'BSI: WPA3 bevorzugen, ersatzweise WPA2 und langes Kennwort verwenden', url: 'https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/cyber-sicherheitsempfehlungen.html' },
      { label: 'BSI: Gäste- und IoT-Geräte in einem getrennten WLAN betreiben', url: 'https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Router-WLAN-VPN/Schritt-fuer-Schritt-zum-Gaeste-WLAN/Schritt-fuer-Schritt-zum-Gaeste-WLAN.html' },
    ],
  },
  '2-7-strukturierte-verkabelung': {
    reviewedOn: '30. Juli 2026',
    intro: 'Eine strukturierte Verkabelung ist die dauerhaft geplante, anwendungsneutrale Infrastruktur eines Gebäudes oder Standorts. Sie verbindet Bereiche, Verteiler und Anschlusspunkte nach einem einheitlichen Schema, statt für jeden Dienst eine eigene Leitung improvisiert zu verlegen. Die aktive Netztechnik kann dadurch ausgetauscht werden, ohne die gesamte passive Verkabelung neu aufzubauen. Kupfer, Lichtwellenleiter, Prüfung und Dokumentation bilden dabei einen gemeinsamen Planungs- und Betriebsprozess.',
    sections: [
      { heading: 'Anwendungsneutral statt gerätebezogen', paragraphs: [
        'Anwendungsneutral bedeutet, dass die fest installierte Verkabelung nicht nur für ein bestimmtes Telefon, einen einzelnen Switch oder eine konkrete Ethernet-Generation vorgesehen wird. Definierte Übertragungsstrecken, Schnittstellen und Leistungsmerkmale sollen unterschiedliche Dienste unterstützen. Die DIN-EN-50173-Reihe und die internationale ISO/IEC-11801-Reihe bilden dafür wichtige normative Grundlagen. Welche Teile anzuwenden sind, hängt unter anderem von Bürogebäude, Rechenzentrum, Industrie, Wohnung oder verteilten Gebäudediensten ab.',
        'Zur passiven Infrastruktur gehören Kabel, Verteiler, Patchfelder, Anschlussdosen, Steckverbinder, Spleiße, Rangier- und Geräteanschlussschnüre sowie Trassen und Schränke. Switches, Router, Access Points und Medienkonverter sind dagegen aktive Komponenten. Ein Patchfeld verstärkt oder verteilt kein Signal; es stellt einen geordneten Übergabe- und Rangierpunkt bereit.',
      ], table: {
        headers: ['Ziel', 'Nutzen im Betrieb'],
        rows: [
          ['Einheitliche Struktur', 'Räume, Etagen und Gebäude folgen einem nachvollziehbaren Schema.'],
          ['Herstellerunabhängige Schnittstellen', 'Komponenten und aktive Technik lassen sich geplant austauschen.'],
          ['Reserve und Erweiterbarkeit', 'Umzüge, zusätzliche Anschlüsse und neue Dienste benötigen weniger Bauaufwand.'],
          ['Prüfbare Leistung', 'Installierte Links werden gegen definierte Grenzwerte gemessen.'],
          ['Dokumentation', 'Port, Dose, Kabelweg, Verteiler und Messprotokoll bleiben zuordenbar.'],
        ],
      } },
      { heading: 'Die drei Verkabelungsbereiche', image: { src: '/images/network/structured-cabling/hierarchie.svg', alt: 'Hierarchie der Primär-, Sekundär- und Tertiärverkabelung vom Standortverteiler bis zur Datendose', caption: 'Die hierarchische Sternstruktur führt vom Standort- beziehungsweise Campusverteiler über Gebäude- und Etagenverteiler bis zum Anschluss im Arbeitsbereich.' }, paragraphs: [
        'Die Primärverkabelung verbindet Gebäude eines Standorts beziehungsweise den Standortverteiler mit Gebäudeverteilern. Die Sekundärverkabelung bildet den Gebäudebackbone zwischen Gebäude- und Etagenverteilern. Die Tertiär- oder Horizontalverkabelung führt vom Etagenverteiler zu den Telekommunikationsanschlüssen im Arbeitsbereich. In modernen Anlagen wird für Backbones häufig Lichtwellenleiter eingesetzt; die horizontale Strecke kann je nach Anwendung mit symmetrischem Kupfer oder LWL ausgeführt werden.',
        'Die Struktur ist grundsätzlich sternförmig. Zusätzliche Redundanzpfade können für Verfügbarkeit geplant werden, müssen aber logisch und physisch dokumentiert sein. Ein Konsolidierungspunkt kann innerhalb der Horizontalverkabelung als zusätzlicher Übergabepunkt dienen, beispielsweise für flexibel aufgeteilte Büroflächen. Er ist kein aktiver Switch.',
      ], table: {
        headers: ['Bereich', 'Verbindung', 'Typische Aufgabe', 'Häufiges Medium'],
        rows: [
          ['Primär / Standort', 'Standortverteiler ↔ Gebäudeverteiler', 'Gebäude untereinander verbinden', 'LWL, passend zu Entfernung und Anwendung'],
          ['Sekundär / Gebäude', 'Gebäudeverteiler ↔ Etagenverteiler', 'Etagen an den Gebäudebackbone anbinden', 'LWL; Kupfer nur passend zur Anwendung'],
          ['Tertiär / Etage', 'Etagenverteiler ↔ Anschlussdose', 'Arbeitsbereiche und Gebäudedienste erschließen', 'Symmetrisches Kupfer oder LWL'],
        ],
      } },
      { heading: 'Permanent Link und Channel', image: { src: '/images/network/structured-cabling/permanent-link-channel.svg', alt: 'Vergleich von 90 Meter Permanent Link und 100 Meter Channel einschließlich Patchkabeln', caption: 'Beim verbreiteten vierpaarigen Kupfermodell umfasst der Permanent Link die fest installierte Strecke. Der Channel ergänzt die Patch- und Geräteanschlussschnüre.' }, paragraphs: [
        'Für eine typische horizontale Kupferverkabelung beträgt der Permanent Link höchstens 90 m. Er reicht vom Patchfeld beziehungsweise festen Anschluss im Etagenverteiler bis zur Telekommunikationsanschlussdose und umfasst die feste Installationsstrecke samt zulässigen Verbindungsstellen. Der Channel umfasst zusätzlich die Patch- und Geräteanschlussschnüre und ist im üblichen Modell höchstens 100 m lang.',
        'Die Längengrenze allein beweist keine Übertragungsfähigkeit. Kabelkategorie, Steckverbinder, Anzahl und Qualität der Übergänge, Umgebung, Montage und Patchkabel wirken gemeinsam. Dünnere oder längere Patchkabel können eine Längenreduzierung erfordern. Für PoE kommen Erwärmung im Bündel, Leiterwiderstand, Kontaktqualität und Widerstandsunsymmetrie hinzu.',
      ], bullets: ['Permanent Link und Channel benötigen unterschiedliche Messadapter und Grenzwertprofile.', 'Ein bestandener Durchgangstest ersetzt keine Zertifizierung der Übertragungsparameter.', 'Sonderformen wie MPTL, Direct Attach oder End-to-End-Link müssen bewusst geplant und nach der dazu passenden Vorgabe geprüft werden.'] },
      { heading: 'Vom Verteilerschrank bis zur Anschlussdose', image: { src: '/images/network/structured-cabling/komponentenweg.svg', alt: 'Signalweg von Switch über Patchkabel, Patchfeld und Installationskabel bis zur Anschlussdose und zum Endgerät', caption: 'Aktive Komponenten sind dunkel dargestellt, passive Teile hell. Patchfeld und Anschlussdose bilden keine Netzfunktionen, sondern mechanisch definierte Übergänge.' }, table: {
        headers: ['Komponente', 'Aufgabe', 'Worauf zu achten ist'],
        rows: [
          ['Verteilerschrank', 'Schützt und ordnet Patchfelder, aktive Geräte und Kabel', 'Platzreserve, Luftführung, Strom, Erdung/Potentialausgleich und Zugänglichkeit'],
          ['Patchfeld', 'Terminiert Installationskabel und ermöglicht Rangieren', 'Kategorie, Schirmkonzept, Beschriftung und Zugentlastung'],
          ['Patchkabel', 'Flexible Verbindung zwischen Ports beziehungsweise zum Endgerät', 'Passende Kategorie, Länge, Leiterquerschnitt und Biegeradius'],
          ['Installationskabel', 'Dauerhaft verlegte Hauptstrecke', 'Massivleiter, Trasse, Brandschutz, EMV und mechanische Vorgaben'],
          ['Anschlussdose / TO', 'Definierte Schnittstelle im Nutzungsbereich', 'Belegung, Kennzeichnung, Schutz und Zugänglichkeit'],
          ['Switch / Router', 'Aktive Weiterleitung von Frames beziehungsweise Paketen', 'Gehört nicht zur passiven Übertragungsstrecke'],
        ],
      } },
      { heading: 'Kategorien und Übertragungsstreckenklassen', paragraphs: [
        'Eine Kategorie bewertet einzelne Komponenten wie Kabel oder Steckverbinder. Eine Klasse beschreibt die Leistungsfähigkeit der vollständig installierten Übertragungsstrecke. Eine Strecke erreicht nicht automatisch die höchste auf einem Einzelteil aufgedruckte Kategorie: Das schwächste Bauteil, die Montage und die gemessenen Linkparameter begrenzen das Ergebnis.',
        'Die Tabelle dient der fachlichen Zuordnung, nicht als automatische Produktempfehlung. Für eine konkrete Anwendung müssen außerdem das von der Ethernet-Norm geforderte Medium, die Linkkonfiguration, Umgebung und Herstellerangaben passen.',
      ], table: {
        headers: ['Komponentenkategorie', 'Typische Klasse', 'Nennfrequenz', 'Einordnung'],
        rows: [
          ['Kategorie 5 / 5e', 'D', 'bis 100 MHz', 'Bestand und viele Gigabit-Ethernet-Strecken'],
          ['Kategorie 6', 'E', 'bis 250 MHz', 'Höhere Reserve; Anwendungslänge beachten'],
          ['Kategorie 6A', 'EA', 'bis 500 MHz', 'Verbreitete Grundlage für 10GBASE-T bis 100 m'],
          ['Kategorie 7', 'F', 'bis 600 MHz', 'Geschirmte Komponenten; Klasse F nicht allein durch RJ45 garantiert'],
          ['Kategorie 7A', 'FA', 'bis 1.000 MHz', 'Erweiterter Frequenzbereich mit passenden Stecksystemen'],
          ['Kategorie 8.1 / 8.2', 'I / II', 'bis 2.000 MHz', 'Kurze Hochgeschwindigkeits-Channels, vor allem im Rechenzentrum'],
        ],
      } },
      { heading: 'Schirmungsbezeichnungen richtig lesen', paragraphs: [
        'Die Schreibweise nach ISO/IEC trennt Gesamtschirm und Schirmung der einzelnen Paare: Der Teil vor dem Schrägstrich beschreibt den Gesamtschirm, der Teil danach die Adernpaare. U steht für ungeschirmt, F für Folienschirm und S für Geflechtschirm. TP bedeutet Twisted Pair. Dadurch bleiben die unterschiedlichen Kabelbauformen eindeutig unterscheidbar.',
      ], table: {
        headers: ['Bezeichnung', 'Gesamtschirm', 'Paarschirm'],
        rows: [
          ['U/UTP', 'Keiner', 'Keiner'],
          ['F/UTP', 'Folie', 'Keiner'],
          ['S/UTP', 'Geflecht', 'Keiner'],
          ['SF/UTP', 'Geflecht und Folie', 'Keiner'],
          ['U/FTP', 'Keiner', 'Folie je Paar'],
          ['F/FTP', 'Folie', 'Folie je Paar'],
          ['S/FTP', 'Geflecht', 'Folie je Paar'],
          ['SF/FTP', 'Geflecht und Folie', 'Folie je Paar'],
        ],
      }, bullets: ['PiMF bedeutet Paar in Metallfolie.', 'ViMF bezeichnet eine gemeinsame Folie um einen Vierer beziehungsweise zwei Paare und darf nicht mit PiMF gleichgesetzt werden.', 'Ein Schirm wirkt nur als Teil eines fachgerecht geplanten Anschluss-, Erdungs- und Potentialausgleichskonzepts.', 'Schirmung macht ein Kabel nicht automatisch schneller; Kategorie, Geometrie und Linkqualität bleiben entscheidend.'] },
      { heading: 'Kupferinstallation: Montage entscheidet mit', paragraphs: [
        'Installationskabel verwendet gewöhnlich massive Leiter und wird auf Schneidklemm- beziehungsweise passende Anschlussmodule aufgelegt. Patchkabel verwendet flexible Litzenleiter und ist für Bewegung gedacht. Stecker, Buchse und Kabel müssen für Leiteraufbau, Durchmesser und Kategorie freigegeben sein. Feldkonfektionierte Stecker sind deshalb nicht beliebig mit jedem Installationskabel kombinierbar.',
      ], bullets: ['Adernpaare bis unmittelbar an die Anschlussstelle verdrillt lassen.', 'Biegeradius, Zugkraft und Quetschung nach Herstellerangabe einhalten.', 'T568A oder T568B an beiden Enden konsistent dokumentieren; beide bilden dieselben vier Paare ab.', 'Daten- und Energieleitungen mit den geforderten Abständen beziehungsweise Trennstegen führen.', 'Kabelbündel und Trassen nicht überfüllen; PoE-Erwärmung und spätere Erweiterung berücksichtigen.', 'Brandschutzabschottungen nach der Installation fachgerecht wiederherstellen.', 'Beide Enden dauerhaft und eindeutig beschriften.'] },
      { heading: 'Lichtwellenleiter im Backbone und bis zum Anschluss', image: { src: '/images/network/structured-cabling/lwl-strecke.svg', alt: 'Optische Strecke mit Switch, Transceiver, Patchfeld, Spleiß, Glasfaserkabel und Empfangstransceiver', caption: 'Der Transceiver wandelt elektrische Daten in moduliertes Licht und am anderen Ende wieder zurück. Eine pauschale Analog-Digital-Wandlung gehört nicht zu jeder LWL-Verbindung.' }, paragraphs: [
        'Lichtwellenleiter ist der Oberbegriff für lichtführende Medien; Glasfaser bezeichnet Fasern mit einem Kern und Mantel aus Glas. Im Ethernet-Transceiver treibt die Elektronik eine LED oder Laserdiode entsprechend dem digitalen Datenstrom. Eine Fotodiode wandelt die empfangene optische Leistung wieder in ein elektrisches Signal. Es findet nicht grundsätzlich erst eine Analog-Digital- und später eine Digital-Analog-Wandlung statt.',
        'LWL ist unempfindlich gegen elektromagnetische Einkopplung und erzeugt keine galvanische Verbindung zwischen den Endpunkten. Trotzdem ist die Strecke nicht verlustfrei: Faserdämpfung, Stecker, Spleiße, Makro- und Mikrobiegungen sowie Verschmutzung reduzieren die optische Leistung. Die Reichweite ergibt sich aus Anwendung, Fasertyp, Wellenlänge, Transceivern und optischem Leistungsbudget.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Kern', 'Bereich mit höherem Brechungsindex, in dem das Licht geführt wird'],
          ['Cladding / Mantelglas', 'Optischer Mantel mit geringerem Brechungsindex'],
          ['Coating', 'Primärer mechanischer Schutz der Glasfaser'],
          ['Buffer', 'Zusätzlicher Schutz, fest oder als Röhrchen ausgeführt'],
          ['Spleiß', 'Dauerhafte Verbindung, typischerweise als Fusionsspleiß'],
          ['Einfügedämpfung', 'Zusätzlicher optischer Verlust durch Strecke oder eingefügtes Bauteil'],
          ['Dispersion', 'Zeitliche Verbreiterung eines Impulses und damit Begrenzung der Übertragung'],
        ],
      } },
      { heading: 'Multimode und Singlemode einordnen', paragraphs: [
        'Multimodefasern für Gebäudenetze besitzen typischerweise 50 µm Kerndurchmesser; ältere OM1-Fasern verwenden häufig 62,5 µm. Mehrere Moden führen zu modaler Dispersion. Moderne OM3-, OM4- und OM5-Fasern sind laseroptimierte 50/125-µm-Fasern. Singlemodefasern besitzen einen Kern von ungefähr 9 µm und führen im vorgesehenen Betrieb nur einen Grundmodus. Dadurch entfallen modale Laufzeitunterschiede, chromatische und weitere Dispersionseffekte bleiben jedoch relevant.',
        'Singlemode wird längst nicht ausschließlich im Weitverkehr eingesetzt. Es ist auch in Campus-, Gebäude-, Rechenzentrums- und Teilnehmeranschlussnetzen verbreitet. Die Auswahl erfolgt anhand von Anwendung, Reichweite, Steck- und Spleißkonzept, vorhandener Infrastruktur, Transceiverkosten und langfristiger Planung.',
      ], table: {
        headers: ['Fasertyp', 'Typischer Kern', 'Typische Verwendung'],
        rows: [
          ['OM1', '62,5/125 µm', 'Älterer Multimode-Bestand'],
          ['OM2', '50/125 µm', 'Multimode-Bestand und kürzere Anwendungen'],
          ['OM3 / OM4', '50/125 µm', 'Laseroptimierte Gebäudebackbones und Rechenzentren'],
          ['OM5', '50/125 µm', 'Breitband-Multimode, unter anderem für mehrere Wellenlängen'],
          ['OS1 / OS2', 'etwa 9/125 µm', 'Singlemode in Innen-, Campus- und Außenstrecken'],
        ],
      } },
      { heading: 'Prüfung und Abnahme', paragraphs: [
        'Eine neue Verkabelung wird nicht nur auf Linklicht oder Ping geprüft. Kupferstrecken werden mit dem passenden Permanent-Link- oder Channel-Profil gegen die geforderte Klasse zertifiziert. Typische Messgrößen sind Wiremap, Länge, Einfügedämpfung, Return Loss, NEXT, Power-Sum-Werte, Laufzeit und Delay Skew. Die Grundlagen der einzelnen Fehlerbilder wurden bereits in 2.4 behandelt.',
        'Bei LWL beginnt die Qualitätssicherung mit der Inspektion und Reinigung der Steckerendflächen. Ein OLTS beziehungsweise Lichtquelle und Leistungsmesser prüft die Ende-zu-Ende-Einfügedämpfung gegen das geplante Verlustbudget. Ein OTDR lokalisiert Ereignisse wie Stecker, Spleiße, Biegungen und Brüche. OTDR und OLTS beantworten unterschiedliche Fragen und ersetzen einander nicht automatisch.',
      ], table: {
        headers: ['Prüfung', 'Ergebnis'],
        rows: [
          ['Sicht- und Installationsprüfung', 'Trassen, Biegeradien, Beschriftung, Abschottung und Schrankaufbau stimmen.'],
          ['Kupfer-Wiremap', 'Adern, Paare und Schirm sind richtig zugeordnet.'],
          ['Kupfer-Zertifizierung', 'Der Link besteht das gewählte Normprofil mit dokumentierten Messwerten.'],
          ['LWL-Endflächenprüfung', 'Stecker sind sauber und frei von unzulässigen Schäden.'],
          ['LWL-OLTS', 'Die Einfügedämpfung liegt innerhalb des geplanten Budgets.'],
          ['LWL-OTDR', 'Ereignisse und Fehlerorte sind entlang der Faser nachvollziehbar.'],
        ],
      } },
      { heading: 'Kennzeichnung und Dokumentation', paragraphs: [
        'Eine technisch einwandfreie Leitung ist im Betrieb wenig wert, wenn sie nicht auffindbar ist. Eine Dokumentation ordnet jeden Anschluss dem Raum, der Dose, dem Verteiler, Patchfeld und Port zu. Sie enthält außerdem Kabel- und Fasertyp, Linkklasse, Weg, Länge, Reserve, Messprotokoll, Datum und Änderungen. Beschriftungen müssen dauerhaft, lesbar und an beiden Enden konsistent sein.',
      ], bullets: ['Grundriss und Trassenplan mit Verteilern und Anschlusspunkten', 'Rackansicht mit Höheneinheiten, Patchfeldern und aktiven Geräten', 'Port- und Kabelkennzeichnung nach einheitlichem Schema', 'Kupfer- und LWL-Messprotokolle mit verwendetem Grenzwert', 'Spleiß-, Faser- und Polaritätsplan für LWL', 'Dokumentierte Reservefasern, Reserveports und Kabellängen', 'Änderungsstand, Verantwortliche und Abnahmedatum'] },
      { heading: 'Planungs- und Installationsablauf', table: {
        headers: ['Schritt', 'Ergebnis'],
        rows: [
          ['1. Anforderungen erfassen', 'Standorte, Nutzer, Dienste, Bandbreite, PoE, Verfügbarkeit und Reserve sind geklärt.'],
          ['2. Struktur entwerfen', 'Verteiler, Bereiche, Medien, Trassen und Redundanzen sind festgelegt.'],
          ['3. Komponenten auswählen', 'Linkklasse, Kabel, Stecksysteme, Schränke und Brandschutz passen zusammen.'],
          ['4. Installation ausführen', 'Zugkraft, Biegeradius, Trennung, Schirmung, Abschottung und Kennzeichnung werden eingehalten.'],
          ['5. Messen und nachbessern', 'Jeder Link wird gegen das vereinbarte Profil geprüft und Fehler werden behoben.'],
          ['6. Abnehmen und dokumentieren', 'Messwerte, Pläne, Kennzeichnungen und reale Ausführung stimmen überein.'],
          ['7. Betrieb pflegen', 'Moves, Adds und Changes werden nachvollziehbar fortgeschrieben.'],
        ],
      } },
    ],
    notes: [
      'Komponenten, Kupferbauformen, LWL-Grundlagen und Prüfbereiche werden als zusammenhängender Planungs- und Betriebsablauf dargestellt.',
      'Die strukturierte Verkabelung wurde an der aktuellen DIN-EN-50173- und ISO/IEC-11801-Systematik ausgerichtet und um heutige Einsatzbereiche sowie alternative Linkformen ergänzt.',
      'Die Kategorie-/Klassenübersicht wurde bis Kategorie 8.1/8.2 beziehungsweise Klasse I/II aktualisiert.',
      'Die falsche pauschale Aussage einer verlustfreien LWL-Übertragung wurde durch Dämpfung, Spleiß-, Stecker-, Biege- und Verschmutzungsverluste ersetzt.',
      'Die behauptete generelle Analog-Digital- und Digital-Analog-Wandlung wurde durch die tatsächliche elektrische/optische Wandlung im Transceiver ersetzt.',
      'Singlemode wurde nicht länger auf Weitverkehr beschränkt; heutige Campus-, Gebäude-, Rechenzentrums- und Zugangsnetze wurden berücksichtigt.',
      'Verdrahtungsfehler und detaillierte Messparameter werden nicht erneut vollständig dupliziert, sondern in den Installations- und Abnahmeablauf eingeordnet; ihre ausführliche Behandlung bleibt in 2.4 erhalten.',
      'PoE-Erwärmung, Brandschutz, MPTL/Direct Attach, Dokumentation und systematische Abnahme wurden als heutige Praxis ergänzt.',
    ],
    sources: [
      { label: 'DKE: DIN EN 50173-1 – Allgemeine Anforderungen an anwendungsneutrale Kommunikationskabelanlagen', url: 'https://www.dke.de/de/normen-standards/dokument?id=7110403&type=dke%7Cdokument' },
      { label: 'ISO: ISO/IEC 11801-1 – General requirements', url: 'https://www.iso.org/standard/66182.html' },
      { label: 'ISO: Aktuelle Normen und Änderungen der ISO/IEC-11801-Reihe', url: 'https://www.iso.org/ics/35.200.html' },
      { label: 'DKE: Normauslegung zur Prüfung von Glasfaserverkabelungen', url: 'https://www.dke.de/resource/blob/2355430/a9f695d4d2f5cd511dbe9086e9393342/normauslegung-pruefung-von-glasfaserverkabelungen---download-data.pdf' },
      { label: 'Fluke Networks: 90 m Permanent Link und 100 m Channel', url: 'https://www.flukenetworks.com/blog/cabling-chronicles/going-distance' },
      { label: 'Fluke Networks: Einfluss von Patchkabeln auf die Channel-Länge', url: 'https://www.flukenetworks.com/blog/cabling-chronicles/say-goodbye-weakest-links' },
      { label: 'Fiber Optic Association: Grundlagen der LWL-Prüfung', url: 'https://www.thefoa.org/tech/ref/basic/test.html' },
    ],
  },
  '3-1-uebersicht-data-link-layer': {
    reviewedOn: '30. Juli 2026',
    intro: 'Die Sicherungsschicht bildet aus dem Bitstrom einer konkreten Verbindung übertragbare Frames. Sie kennzeichnet Sender und Empfänger auf dem lokalen Link, regelt den Zugriff auf das Medium und erkennt viele Übertragungsfehler. Bridges, Switches, Netzwerkkarten und Access Points arbeiten mit Funktionen dieser Schicht. Die Sicherungsschicht stellt jedoch keine allgemeine Ende-zu-Ende-Zustellung zwischen entfernten Netzen bereit; dafür greifen die darüberliegenden Schichten ein.',
    sections: [
      { heading: 'Schicht 2 zwischen Bits und Paketen', image: { src: '/images/network/data-link/schichtposition.svg', alt: 'Sicherungsschicht zwischen Vermittlungsschicht und Bitübertragungsschicht mit Paket, Frame und Bits als Dateneinheiten', caption: 'Beim Senden wird ein Paket in einen Frame gekapselt und als Bitfolge übertragen. Beim Empfang wird der Frame geprüft und das enthaltene Paket an die Vermittlungsschicht weitergegeben.' }, paragraphs: [
        'Die Protokolldateneinheit der Sicherungsschicht heißt Frame. Beim Senden übernimmt die Schicht ein Paket der Vermittlungsschicht als Nutzlast und ergänzt schichtspezifische Steuerinformationen. Dazu können Ziel- und Quelladresse, Protokollkennzeichnung, Längen- oder Typinformation, Priorität und eine Prüfsumme gehören. Die konkrete Struktur hängt vom verwendeten Layer-2-Protokoll ab.',
        'Die Bitübertragungsschicht transportiert die codierten Signale. Schicht 2 erkennt daraus Framegrenzen und wertet den vollständigen Frame aus. Ein Router entfernt für jeden durchlaufenen Link den empfangenen Layer-2-Rahmen und erzeugt für den nächsten Link einen neuen. Das IP-Paket kann dabei grundsätzlich erhalten bleiben, während sich die lokalen Linkadressen ändern.',
      ], table: {
        headers: ['OSI-Schicht', 'Dateneinheit', 'Beispiele'],
        rows: [
          ['3 – Vermittlung', 'Paket', 'IPv4, IPv6 und Routing'],
          ['2 – Sicherung', 'Frame', 'Ethernet, WLAN-MAC, PPP'],
          ['1 – Bitübertragung', 'Bits / Symbole', 'Elektrische, optische oder Funksignale'],
        ],
      } },
      { heading: 'Kernaufgaben der Sicherungsschicht', paragraphs: [
        'Nicht jedes Layer-2-Protokoll stellt jede mögliche Funktion bereit. Ethernet erkennt beispielsweise beschädigte Frames über die FCS und verwirft sie normalerweise, korrigiert die enthaltenen Bits aber nicht selbst. Eine erneute Übertragung kann je nach Technik auf Schicht 2 erfolgen, im klassischen Ethernet übernimmt die Wiederherstellung jedoch eine höhere Schicht oder die Anwendung.',
      ], table: {
        headers: ['Aufgabe', 'Bedeutung'],
        rows: [
          ['Framing', 'Bitstrom in erkennbare Datenrahmen gliedern'],
          ['Lokale Adressierung', 'Sender und Empfänger auf einem Link beziehungsweise in einem Layer-2-Netz kennzeichnen'],
          ['Medienzugriff', 'Gemeinsam genutztes Medium koordinieren, zum Beispiel im WLAN'],
          ['Multiplexing', 'Kennzeichnen, welches Protokoll beziehungsweise welcher Dienst die Nutzlast erhält'],
          ['Fehlererkennung', 'Beschädigte Frames beispielsweise mit CRC/FCS erkennen'],
          ['Weiterleitung', 'Frames anhand von MAC-Adressen und VLAN-Zuordnung durch Bridges/Switches leiten'],
          ['Fluss- und Prioritätssteuerung', 'Optional und technikabhängig Verkehr beeinflussen; keine allgemeine Garantie'],
        ],
      } },
      { heading: 'MAC und LLC als Teilschichten', image: { src: '/images/network/data-link/mac-llc.svg', alt: 'Aufteilung der Sicherungsschicht in LLC und MAC mit ihren typischen Aufgaben', caption: 'Im IEEE-802-Modell liegt LLC oberhalb der medienbezogenen MAC-Teilschicht. In heutigen Ethernet-II-Frames identifiziert häufig das EtherType-Feld direkt das darüberliegende Protokoll.' }, paragraphs: [
        'Das IEEE-802-Referenzmodell gliedert Schicht 2 in Logical Link Control, LLC, und Media Access Control, MAC. Die MAC-Teilschicht ist eng mit dem konkreten LAN-Verfahren verbunden. Sie umfasst unter anderem MAC-Adressierung, Frameformat und Medienzugriff. Ethernet ist in IEEE 802.3, WLAN-MAC in IEEE 802.11 beschrieben.',
        'LLC nach IEEE 802.2 stellt eine gemeinsame Schnittstelle oberhalb unterschiedlicher IEEE-802-MAC-Verfahren bereit und kann höhere Protokolle kennzeichnen. In heutigen Ethernet-Netzen ist Ethernet II mit EtherType weit verbreitet; LLC/SNAP begegnet weiterhin in bestimmten Protokollen und Kapselungen. LLC ist daher ein wichtiges Architekturkonzept, aber nicht als zusätzlicher sichtbarer Header in jedem Ethernet-Frame vorhanden.',
      ], table: {
        headers: ['Teilschicht', 'Typische Zuständigkeit', 'Beispiele'],
        rows: [
          ['LLC', 'Gemeinsame Schnittstelle und Protokollmultiplexing', 'IEEE 802.2 LLC, LLC/SNAP'],
          ['MAC', 'Frameformat, lokale Adresse und Medienzugriff', 'IEEE 802.3 Ethernet, IEEE 802.11 WLAN-MAC'],
        ],
      } },
      { heading: 'MAC-Adressen und lokale Zustellung', image: { src: '/images/network/data-link/lokale-zustellung.svg', alt: 'Switch leitet Unicast-Frame innerhalb eines VLANs weiter, Router bildet die Grenze zum nächsten Layer-2-Netz', caption: 'Der Switch lernt Quell-MAC-Adressen pro VLAN und leitet Frames lokal weiter. Für ein anderes IP-Netz sendet der Client den Frame an die MAC-Adresse seines Default Gateways.' }, paragraphs: [
        'MAC-Adressen kennzeichnen Sender und Empfänger auf dem lokalen Ethernet-Link. Ein Switch nutzt sie für die Zustellung innerhalb eines VLANs; ein Router bildet die Grenze zum nächsten Layer-2-Netz und erzeugt dort einen neuen Frame. Aufbau und Adressarten behandelt 3.2, das Lernen und Weiterleiten eines Switches 3.5 ausführlich.',
      ] },
      { heading: 'Fehler erkennen ist nicht automatisch Fehler korrigieren', paragraphs: [
        'Schicht 2 kann Übertragungsfehler erkennen, korrigiert sie aber nicht grundsätzlich. Ethernet verwirft Frames mit fehlerhafter FCS; eine notwendige Wiederholung übernimmt eine dafür vorgesehene höhere Schicht oder Anwendung. Berechnung und Auswertung von FCS und CRC werden in 3.2 erklärt.',
      ] },
      { heading: 'Medienzugriff hängt von der Technik ab', paragraphs: [
        'Auf einem gemeinsam genutzten Medium muss geregelt werden, wann eine Station senden darf. Historisches Halbduplex-Ethernet verwendete CSMA/CD. Moderne geswitchte Ethernet-Links arbeiten gewöhnlich vollduplex und benötigen keinen konkurrierenden Medienzugriff. WLAN verwendet weiterhin CSMA/CA, weil mehrere Stationen denselben Funkkanal teilen. Die Verfahren wurden in 2.5 ausführlich verglichen.',
      ], table: {
        headers: ['Technik', 'Medienzugriff', 'Heutige Einordnung'],
        rows: [
          ['Geswitchtes Ethernet', 'Punkt-zu-Punkt und vollduplex', 'Keine normalen Kollisionen und kein aktives CSMA/CD'],
          ['WLAN', 'CSMA/CA mit Backoff und Bestätigungen', 'Geteilte Funkzeit innerhalb eines Kanals'],
          ['Token Ring / Token Bus', 'Senderecht durch Token', 'Historische LAN-Verfahren'],
          ['FDDI', 'Token-Verfahren auf einem Glasfaserring', 'Historische Backbone-Technik'],
        ],
      } },
      { heading: 'Bridges, Switches und VLANs', paragraphs: [
        'Ein Ethernet-Switch ist eine mehrportige Bridge. Er verbindet Layer-2-Segmente und trennt mit VLANs Broadcast-Domänen; Routing zwischen VLANs benötigt eine Layer-3-Funktion. MAC-Lernen und Frameweiterleitung folgen in 3.5, redundante schleifenfreie Topologien in 3.6.',
      ] },
      { heading: 'Layer-2-Verfahren einordnen', table: {
        headers: ['Verfahren / Standard', 'Aufgabe', 'Einordnung'],
        rows: [
          ['IEEE 802.3', 'Ethernet-MAC und zugehörige PHYs', 'Zentrale kabelgebundene LAN-Technik'],
          ['IEEE 802.11', 'WLAN-MAC und PHY', 'Zentrale drahtlose LAN-Technik'],
          ['IEEE 802.1Q', 'Bridges, VLANs und zugehörige Funktionen', 'Grundlage moderner geswitchter VLAN-Netze'],
          ['PPP, RFC 1661', 'Mehrprotokoll-Kapselung auf Punkt-zu-Punkt-Links', 'Linkaufbau über LCP, Protokollkonfiguration über NCPs'],
          ['HDLC-Familie', 'Rahmenbildung auf seriellen Links', 'Mehrere Varianten; konkrete Implementierung beachten'],
          ['Token Ring / Token Bus / FDDI', 'Tokenbasierter Medienzugriff', 'Historische Bedeutung'],
          ['ATM', 'Zellvermittlung mit festen 53-Byte-Zellen', 'Eigenständige historische WAN-/Backbone-Technik, nicht einfach IEEE-802-MAC'],
        ],
      } },
      { heading: 'Flusskontrolle richtig einordnen', paragraphs: [
        'Flusskontrolle ist keine garantierte Grundfunktion jedes Layer-2-Protokolls. Linklokale Ethernet-Verfahren dürfen insbesondere nicht mit der Ende-zu-Ende-Flusskontrolle von TCP verwechselt werden. PAUSE, Puffer und ihre betrieblichen Grenzen werden zusammenhängend in 3.5 behandelt.',
      ] },
      { heading: 'Fehlersuche auf Schicht 2', table: {
        headers: ['Prüfschritt', 'Typische Fragen'],
        rows: [
          ['1. Linkstatus', 'Ist der physische Link aktiv und passen Geschwindigkeit und Duplex?'],
          ['2. Fehlerzähler', 'Steigen FCS-, Alignment-, Drop- oder Retry-Zähler?'],
          ['3. VLAN-Zuordnung', 'Sind Access-VLAN, Trunk und erlaubte VLANs korrekt?'],
          ['4. MAC-Tabelle', 'Wird die Quell-MAC am erwarteten Port und im richtigen VLAN gelernt?'],
          ['5. Schleifen und STP', 'Ist der vorgesehene Pfad aktiv und gibt es Topologieänderungen?'],
          ['6. Frameanalyse', 'Passen Quell-/Ziel-MAC, EtherType, VLAN-Tag und Nutzlast?'],
        ],
      }, bullets: ['Ein aktives Linklicht beweist keine fehlerfreie Frameübertragung.', 'Eine IP-Adresse gehört zu Schicht 3 und erklärt nicht allein die Layer-2-Erreichbarkeit.', 'Paketmitschnitt, Switch-Zähler und MAC-Tabelle müssen gemeinsam und am richtigen Messpunkt bewertet werden.'] },
    ],
    notes: [
      'Die pauschale Aufteilung in MAC und LLC wird mit Ethernet II, EtherType und LLC/SNAP in heutige Praxis eingeordnet.',
      'Ethernet, WLAN, IEEE 802.1Q und PPP werden von historischen Verfahren wie Token Bus, Token Ring und FDDI abgegrenzt.',
      'ATM wird nicht als gewöhnliches IEEE-802-MAC-Protokoll dargestellt, sondern als eigenständige historische Zellvermittlung.',
      'BCP wird nicht als allgemeines Layer-2-Transportprotokoll aufgeführt; es bezeichnet ein PPP-Kontrollprotokoll für Bridging.',
      'Detailthemen zu Frames, Switching, Flusskontrolle und Spanning Tree werden auf den folgenden Spezialseiten vertieft.',
    ],
    sources: [
      { label: 'IEEE 802.3 Working Group: Ethernet-Standards', url: 'https://www.ieee802.org/3/' },
      { label: 'IEEE 802.11 Working Group: WLAN-MAC und PHY', url: 'https://www.ieee802.org/11/abt80211.html' },
      { label: 'IEEE 802.1: IEEE 802.1Q – Bridges und Bridged Networks', url: 'https://www.ieee802.org/1/pages/802.1Q-2014.html' },
      { label: 'IEEE 802: LAN/MAN-Architektur und LLC-/MAC-Schnittstellen', url: 'https://www.ieee802.org/secmail/pdfocSP2xXA6d.pdf' },
      { label: 'RFC Editor: RFC 1661 – Point-to-Point Protocol', url: 'https://www.rfc-editor.org/info/rfc1661/' },
    ],
  },
  '3-2-ethernet-frame': {
    reviewedOn: '30. Juli 2026',
    intro: 'Der Ethernet-Frame ist die Übertragungseinheit der Sicherungsschicht in einem Ethernet-LAN. Er trägt lokale Quell- und Zieladressen, kennzeichnet die enthaltene Nutzlast und schützt die Übertragung mit einer Frame Check Sequence. Präambel, Start Frame Delimiter und Übertragungspause gehören zum Ablauf auf dem Medium, werden aber nicht in allen Größenangaben als Teil des MAC-Frames mitgezählt. Eine saubere Begriffs- und Größenabgrenzung verhindert typische Fehler bei MTU, MSS, VLANs und Paketmitschnitten.',
    sections: [
      { heading: 'Der klassische Ethernet-MAC-Frame', image: { src: '/images/network/ethernet-frame/frameaufbau.svg', alt: 'Ethernet-MAC-Frame mit Ziel-MAC, Quell-MAC, Length oder EtherType, Nutzdaten und FCS sowie vorangestellter Präambel und SFD', caption: 'Der MAC-Frame reicht von der Zieladresse bis zur FCS. Präambel und SFD synchronisieren den Empfang; der Interpacket Gap ist eine vorgeschriebene Pause und kein Framefeld.' }, paragraphs: [
        'Ein ungetaggter Ethernet-MAC-Frame besteht aus 6 Byte Zieladresse, 6 Byte Quelladresse, 2 Byte Length/Type, 46 bis 1500 Byte Datenfeld einschließlich möglichem Padding und 4 Byte FCS. Daraus ergeben sich gewöhnlich 64 bis 1518 Byte von der Zieladresse bis einschließlich FCS. Die Präambel mit 7 Byte und der Start Frame Delimiter mit 1 Byte werden auf dem Medium vorangestellt.',
        'Zwischen zwei Übertragungen liegt bei klassischer Betrachtung ein Interpacket Gap von 96 Bitzeiten, entsprechend 12 Bytezeiten. Diese Pause wird nicht als Datenfeld übertragen und gehört weder zum MAC-Frame noch zur FCS-Berechnung. Moderne PHYs können Details intern anders codieren; für die Ethernet-Grundlagen bleibt die Bytezeitendarstellung das verständliche Bezugsmodell.',
      ], table: {
        headers: ['Bestandteil', 'Größe', 'Aufgabe'],
        rows: [
          ['Präambel', '7 Byte', 'Empfänger auf das Taktschema vorbereiten'],
          ['SFD', '1 Byte', 'Beginn des folgenden MAC-Frames kennzeichnen'],
          ['Ziel-MAC', '6 Byte', 'Lokalen Empfänger beziehungsweise Gruppe angeben'],
          ['Quell-MAC', '6 Byte', 'Lokalen Absender angeben'],
          ['Length / EtherType', '2 Byte', 'Länge oder Art der Nutzlast kennzeichnen'],
          ['Daten + Padding', '46–1500 Byte', 'Paket beziehungsweise andere Nutzlast und gegebenenfalls Füllbytes'],
          ['FCS', '4 Byte', 'CRC-basierte Erkennung beschädigter Frames'],
          ['Interpacket Gap', '12 Bytezeiten', 'Mindestpause zwischen Übertragungen; kein Framefeld'],
        ],
      } },
      { heading: 'Ziel- und Quell-MAC-Adresse', paragraphs: [
        'Die Zieladresse steht zuerst, damit eine Netzwerkkarte beziehungsweise ein Switch früh entscheiden kann, ob der Frame relevant ist. Die Quelladresse folgt und muss bei gewöhnlichen Ethernet-Frames eine Individualadresse sein. Switches lernen aus ihr, an welchem Port eine MAC-Adresse innerhalb eines VLANs erreichbar ist.',
        'Das niederwertigste Bit des ersten übertragenen Adressoktets kennzeichnet Individual- oder Gruppenadresse. Das nächsthöhere Bit unterscheidet universell und lokal verwaltete Adressen. Broadcast verwendet FF:FF:FF:FF:FF:FF. Moderne Betriebssysteme können beispielsweise aus Datenschutzgründen lokal verwaltete, wechselnde WLAN-MAC-Adressen einsetzen.',
      ], table: {
        headers: ['Adressform', 'Beispiel', 'Bedeutung'],
        rows: [
          ['Unicast', '00:1A:2B:3C:4D:5E', 'Eine individuelle Schnittstelle'],
          ['Multicast', '01:00:5E:…', 'Eine Gruppe interessierter Empfänger'],
          ['Broadcast', 'FF:FF:FF:FF:FF:FF', 'Alle Teilnehmer derselben Broadcast-Domäne'],
          ['Lokal verwaltet', 'U/L-Bit gesetzt', 'Adresse wird lokal statt global durch eine Herstellerzuteilung verwaltet'],
        ],
      } },
      { heading: 'Length oder EtherType?', paragraphs: [
        'Das 2-Byte-Feld nach der Quelladresse wird abhängig vom Wert interpretiert. Werte bis einschließlich 1500 geben die Länge der folgenden MAC-Client-Daten an. Werte ab 1536, hexadezimal 0x0600, sind EtherTypes. Der Bereich 1501 bis 1535 ist für diese Unterscheidung nicht als regulärer Längen- oder EtherType-Wert vorgesehen.',
        'Ethernet II verwendet einen EtherType und ist für IP-Verkehr heute die übliche Kapselung. IPv4 verwendet 0x0800, ARP 0x0806 und IPv6 0x86DD. Bei einer Längenangabe folgt typischerweise IEEE 802.2 LLC und gegebenenfalls SNAP, um das höhere Protokoll zu identifizieren.',
      ], table: {
        headers: ['Wert', 'Interpretation', 'Beispiel'],
        rows: [
          ['0–1500', 'Länge der MAC-Client-Daten', 'IEEE-802.3-Längenfeld mit LLC/SNAP'],
          ['1501–1535', 'Reservierter Zwischenbereich', 'Nicht als gewöhnliche Length/Type-Kennung verwenden'],
          ['ab 1536 / 0x0600', 'EtherType', '0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6'],
        ],
      } },
      { heading: '802.1Q-VLAN-Tag', image: { src: '/images/network/ethernet-frame/vlan-tag.svg', alt: 'Aufbau des vier Byte langen IEEE-802.1Q-Tags aus TPID, PCP, DEI und VLAN-ID', caption: 'Das 802.1Q-Tag wird zwischen Quell-MAC und dem ursprünglichen Length/EtherType-Feld eingefügt. Es besteht aus dem TPID und der 16-Bit-Tag Control Information.' }, paragraphs: [
        'Ein einfach getaggter IEEE-802.1Q-Frame erhält vier zusätzliche Byte. Der Tag Protocol Identifier, TPID, ist bei einem gewöhnlichen C-Tag 0x8100. Danach folgt die Tag Control Information mit drei Bit Priority Code Point, einem Bit Drop Eligible Indicator und zwölf Bit VLAN Identifier.',
        'Die zwölf Bit erlauben 4096 Zahlenwerte. VLAN-ID 0 kennzeichnet nur Prioritätsinformation und VLAN-ID 4095 ist reserviert; für gewöhnliche VLAN-Zuordnungen bleiben 1 bis 4094. PCP stellt eine Layer-2-Prioritätsmarkierung bereit, garantiert aber ohne passende Warteschlangen- und Pfadkonfiguration keine Dienstgüte.',
      ], table: {
        headers: ['Teilfeld', 'Breite', 'Bedeutung'],
        rows: [
          ['TPID', '16 Bit', 'Kennzeichnet den folgenden 802.1Q-Tag, häufig 0x8100'],
          ['PCP', '3 Bit', 'Prioritätswert 0 bis 7'],
          ['DEI', '1 Bit', 'Hinweis auf bevorzugte Verwerfbarkeit bei Überlast'],
          ['VID', '12 Bit', 'VLAN-Kennung; gewöhnlich 1 bis 4094'],
        ],
      } },
      { heading: 'Nutzdaten, Padding und MTU', paragraphs: [
        'Die gewöhnliche Ethernet-MTU beträgt 1500 Byte. Sie bezeichnet die maximal ohne zusätzliche Ethernet-Sonderform in das Datenfeld passende Layer-3-PDU, beispielsweise ein IP-Paket. Ethernet-Header und FCS gehören nicht zur IP-MTU. Ist die Nutzlast zu kurz, ergänzt der Sender Padding, damit die Mindestframegröße erreicht wird.',
        'Bei IPv4 enthält das Total-Length-Feld nur das IP-Paket und nicht das Ethernet-Padding. Der Empfänger erkennt deshalb, wo das IP-Paket endet. Jumbo Frames erlauben größere Datenfelder, sind aber nicht durch eine einzige universelle Ethernet-Größe vereinheitlicht. Alle Geräte und Links des Pfads müssen die gewählte Größe unterstützen; andernfalls entstehen Drops oder Fragmentierungsprobleme.',
      ], table: {
        headers: ['Größe', 'Typischer Wert', 'Was wird gezählt?'],
        rows: [
          ['Ethernet-MTU', '1500 Byte', 'Maximales Layer-3-Paket im gewöhnlichen Datenfeld'],
          ['Minimales Datenfeld', '46 Byte', 'Nutzdaten und nötiges Padding beim ungetaggten Grundformat'],
          ['Untagged MAC-Frame', '64–1518 Byte', 'Ziel-MAC bis FCS'],
          ['Einfach getaggter Frame', '4 Byte zusätzlich', '802.1Q-Tag zwischen Quell-MAC und Length/EtherType'],
          ['Jumbo Frame', 'Hersteller-/Netzdesign abhängig', 'Nur mit durchgängiger Unterstützung verwenden'],
        ],
      } },
      { heading: 'FCS und CRC', paragraphs: [
        'Die vier Byte lange Frame Check Sequence enthält das Ergebnis einer CRC-32-Berechnung. Sie schützt den Bereich von der Zieladresse über Header, Nutzdaten und Padding. Präambel und SFD gehören nicht zur Berechnung. Erkennt der Empfänger eine Abweichung, wird der Frame normalerweise verworfen und ein Fehlerzähler kann steigen.',
        'Die FCS ist keine kryptografische Signatur: Ein Angreifer kann Daten und Prüfsumme gezielt neu berechnen. Außerdem wird die FCS von Netzwerkkarten häufig bereits geprüft und entfernt, bevor ein Paketmitschnitt das Betriebssystem erreicht. Dass Wireshark keine FCS anzeigt, beweist deshalb nicht, dass auf dem Medium keine übertragen wurde.',
      ], bullets: ['CRC erkennt viele typische Übertragungsfehler, korrigiert die Nutzdaten aber nicht.', 'Switches berechnen beim Weiterleiten einen neuen gültigen Frame für den Ausgangsport.', 'Steigende FCS-Fehler können auf Medium, Stecker, Transceiver, Duplex-/PHY-Probleme oder Störungen hinweisen.', 'Capture-Hardware und Treiber bestimmen, ob FCS und beschädigte Frames sichtbar sind.'] },
      { heading: 'Kapselung von TCP über IPv4', image: { src: '/images/network/ethernet-frame/kapselung.svg', alt: 'Verschachtelung von TCP-Nutzdaten in TCP-Segment, IPv4-Paket und Ethernet-Frame bei einer MTU von 1500 Byte', caption: 'Bei 1500 Byte Ethernet-MTU, einem 20-Byte-IPv4-Header und einem 20-Byte-TCP-Header bleiben ohne Optionen 1460 Byte TCP-Nutzdaten.' }, paragraphs: [
        'Ein typisches Beispiel ohne Optionen verwendet 1500 Byte IP-Paketgröße. Davon belegt der minimale IPv4-Header 20 Byte. Im verbleibenden TCP-Segment belegt der minimale TCP-Header weitere 20 Byte. Damit ergibt sich eine TCP Maximum Segment Size von 1460 Byte. TCP- oder IP-Optionen verringern den Platz für Anwendungsdaten.',
        'Bei IPv6 beträgt der Basisheader 40 Byte. Ohne Erweiterungsheader und mit minimalem TCP-Header ergibt sich bei derselben 1500-Byte-MTU eine TCP-MSS von 1440 Byte. Die MSS bezeichnet TCP-Nutzdaten, nicht die Größe des TCP-Segments oder Ethernet-Frames.',
      ], table: {
        headers: ['Rechnung', 'Ergebnis'],
        rows: [
          ['1500 − 20 Byte IPv4 − 20 Byte TCP', '1460 Byte TCP-MSS'],
          ['1500 − 40 Byte IPv6 − 20 Byte TCP', '1440 Byte TCP-MSS'],
          ['MSS + TCP-Header', 'TCP-Segment'],
          ['TCP-Segment + IP-Header', 'IP-Paket'],
          ['IP-Paket + Ethernet-Header + FCS', 'Ethernet-MAC-Frame'],
        ],
      } },
      { heading: 'Was belegt tatsächlich das Medium?', image: { src: '/images/network/ethernet-frame/medium-overhead.svg', alt: 'Zeitliche Folge aus Präambel, SFD, MAC-Frame und Interpacket Gap für einen Ethernet-Frame', caption: 'Für die Belegung des Mediums müssen zusätzlich zum MAC-Frame acht Byte Synchronisation und zwölf Bytezeiten Pause berücksichtigt werden.' }, paragraphs: [
        'Bei einem ungetaggten Frame mit 1500 Byte Datenfeld umfasst der MAC-Frame 1518 Byte. Mit Präambel und SFD werden 1526 Byte übertragen; zusammen mit dem Interpacket Gap belegt die Übertragung 1538 Bytezeiten. Das Verhältnis von 1500 Byte Nutzdaten zu 1538 Bytezeiten beträgt ungefähr 97,5 Prozent. Weitere Protokollheader reduzieren den Anteil echter Anwendungsdaten zusätzlich.',
        'Kleine Frames verursachen relativ mehr Overhead. Ein minimaler 64-Byte-MAC-Frame belegt zusammen mit Präambel, SFD und Gap 84 Bytezeiten. Durchsatzangaben müssen daher klären, ob sie Leitungsgeschwindigkeit, MAC-Frame-Rate, IP-Durchsatz oder Anwendungsdaten meinen.',
      ], table: {
        headers: ['Beispiel', 'MAC-Frame', 'Mit Präambel/SFD und Gap', 'Anteil des Datenfelds'],
        rows: [
          ['Maximales ungetaggtes Grundformat', '1518 Byte', '1538 Bytezeiten', '1500 / 1538 ≈ 97,5 %'],
          ['Minimales ungetaggtes Grundformat', '64 Byte', '84 Bytezeiten', '46 / 84 ≈ 54,8 %'],
        ],
      } },
      { heading: 'Frames im Paketmitschnitt lesen', table: {
        headers: ['Prüfschritt', 'Frage'],
        rows: [
          ['1. Capture-Punkt', 'Vor oder nach VLAN-Offload, Switch, Router oder Tunnel?'],
          ['2. MAC-Adressen', 'Passen lokaler Absender und nächster Layer-2-Empfänger?'],
          ['3. VLAN', 'Ist ein Tag sichtbar und stimmen VID, PCP und DEI?'],
          ['4. EtherType', 'Welches Protokoll folgt: IPv4, ARP, IPv6 oder etwas anderes?'],
          ['5. Länge / MTU', 'Sind Frame und Paket für den Link plausibel oder fragmentiert?'],
          ['6. FCS', 'Wird sie mitgeschnitten, bereits entfernt oder als fehlerhaft gemeldet?'],
          ['7. Padding', 'Gehören zusätzliche Bytes zum höheren Protokoll oder nur zum Mindestframe?'],
        ],
      }, bullets: ['VLAN- und Prüfsummen-Offloading kann einen lokalen Mitschnitt anders aussehen lassen als den Frame auf dem Kabel.', 'Preamble, SFD und Interpacket Gap erscheinen in gewöhnlichen Software-Captures nicht.', 'Ein Router ersetzt den Ethernet-Header; die MAC-Adressen bleiben daher nicht Ende zu Ende gleich.'] },
    ],
    notes: [
      'Präambel, SFD, MAC-Frame und Interpacket Gap werden getrennt gezählt und eindeutig benannt.',
      'Die gewöhnlichen Größen 64 bis 1518 Byte, 1500 Byte MTU und vier zusätzliche Byte für einen einfachen 802.1Q-Tag werden fachlich zugeordnet.',
      'Das Length/Type-Feld wird mit der Grenze bis 1500, dem reservierten Zwischenbereich und EtherTypes ab 1536 erklärt.',
      'Das VLAN-Tag wird in TPID, PCP, DEI und VID zerlegt; Priorität wird nicht mit garantierter Dienstgüte gleichgesetzt.',
      'TCP-MSS wird für IPv4 und IPv6 aus der Ethernet-MTU hergeleitet und von Segment-, Paket- und Framegröße getrennt.',
      'FCS-Offloading und VLAN-Offloading erklären, warum ein Software-Paketmitschnitt vom tatsächlichen Frame auf dem Medium abweichen kann.',
      'Jumbo Frames werden als nicht einheitlich dimensionierte Betriebsentscheidung und nicht als allgemeine Standard-MTU eingeordnet.',
    ],
    sources: [
      { label: 'IEEE 802.3: MAC-Frameformat mit Präambel, SFD, Datenfeld und FCS', url: 'https://www.ieee802.org/3/frame_study/0409/daines_3_0409.pdf' },
      { label: 'IEEE 802.3: Zeitliche Framefolge mit Interpacket Gap', url: 'https://www.ieee802.org/3/time_adhoc/public/sep09/luo_01_0909.pdf' },
      { label: 'IEEE SA: IEEE 802.1Q-2022 – Bridges und VLANs', url: 'https://standards.ieee.org/ieee/802.1Q/10323/' },
      { label: 'IANA: IEEE-802-Werte und EtherTypes', url: 'https://www.iana.org/assignments/ieee-802-numbers/ieee-802-numbers.xhtml' },
      { label: 'RFC Editor: RFC 894 – IPv4 in Ethernet-Frames', url: 'https://www.rfc-editor.org/info/rfc894' },
    ],
  },
  '3-3-ethernetgrundlagen': {
    reviewedOn: '30. Juli 2026',
    intro: 'Ethernet ist die prägende Technik für kabelgebundene lokale Netze. Diese Lernseite konzentriert sich auf den praktischen Betrieb: Halb- und Vollduplex, Auto-Negotiation, wichtige Zeitgrößen und typische Fehlerbilder. Die verschiedenen Ethernet-Varianten, Medien und Reichweiten werden anschließend in 3.4 zusammenhängend behandelt.',
    sections: [
      { heading: 'Ethernet innerhalb des OSI-Modells', paragraphs: [
        'IEEE 802.3 beschreibt Ethernet-Funktionen der Sicherungsschicht und zahlreiche zugehörige Varianten der Bitübertragungsschicht. Auf Schicht 2 werden MAC-Adressen und Frames verarbeitet. Auf Schicht 1 legen die jeweilige PHY-Variante, das Medium, die Reichweite, Steckverbinder und die Signalcodierung fest, wie die Bits tatsächlich übertragen werden.',
        'Ein Switch arbeitet bei der gewöhnlichen Weiterleitung auf Schicht 2. Jeder seiner Ports bildet eine eigene Kollisionsdomäne. Repeater und klassische Hubs arbeiten dagegen nur auf Schicht 1 und geben empfangene Signale an andere Ports weiter. Sie trennen deshalb keine Kollisionsdomänen und sind in heutigen produktiven Ethernet-Netzen praktisch bedeutungslos.',
      ], table: {
        headers: ['Komponente', 'Zentrale Ebene', 'Wirkung im Ethernet-Netz'],
        rows: [
          ['Netzwerkkarte / Ethernet-Schnittstelle', 'Schicht 1 und 2', 'Sendet und empfängt Signale, bildet und prüft MAC-Frames.'],
          ['Repeater / Hub', 'Schicht 1', 'Regeneriert beziehungsweise verteilt Signale; alle Ports teilen eine Kollisionsdomäne.'],
          ['Bridge / Switch', 'Schicht 2', 'Lernt MAC-Adressen und leitet Frames gezielt zwischen Ports weiter.'],
          ['Router', 'Schicht 3', 'Verbindet IP-Netze und erzeugt für jeden Ethernet-Link einen neuen Frame.'],
        ],
      } },
      { heading: 'Halbduplex, Vollduplex und Kollisionsdomänen', image: { src: '/images/network/ethernet-basics/duplex.svg', alt: 'Vergleich einer gemeinsamen Halbduplex-Kollisionsdomäne am Hub mit getrennten Vollduplex-Verbindungen an einem Switch', caption: 'Am Hub teilen alle Teilnehmer das Medium. Ein Switch stellt pro Port eine eigene Punkt-zu-Punkt-Verbindung bereit, auf der gewöhnlich gleichzeitig gesendet und empfangen wird.' }, paragraphs: [
        'Halbduplex bedeutet, dass eine Station auf einem gemeinsamen Segment entweder sendet oder empfängt. Senden mehrere Stationen gleichzeitig, kann eine Kollision entstehen. Klassisches CSMA/CD erkennt diesen Fall und startet nach einer zufälligen Wartezeit einen neuen Versuch. Das Verfahren und sein Backoff werden auf der Lernseite 2.5 ausführlich behandelt.',
        'Bei einer korrekt ausgehandelten Vollduplex-Punkt-zu-Punkt-Verbindung können beide Seiten gleichzeitig senden. Es gibt auf diesem Link keine Kollisionen und CSMA/CD wird nicht eingesetzt. Moderne Switch-Netze arbeiten deshalb normalerweise im Vollduplexbetrieb. Eine Duplex-Fehlanpassung - eine Seite Voll-, die andere Halbduplex - kann dennoch starke Leistungseinbrüche, Fehler und Wiederholungen verursachen.',
      ], table: {
        headers: ['Merkmal', 'Halbduplex am gemeinsamen Segment', 'Vollduplex am Switch'],
        rows: [
          ['Senden und Empfangen', 'Nicht gleichzeitig', 'Gleichzeitig möglich'],
          ['Kollisionen', 'Möglich', 'Auf dem Punkt-zu-Punkt-Link nicht vorgesehen'],
          ['CSMA/CD', 'Erforderlich', 'Nicht verwendet'],
          ['Kollisionsdomäne', 'Alle Hub-Ports gemeinsam', 'Ein eigener Link pro Switch-Port'],
          ['Heutige Bedeutung', 'Historie und Fehlersuche', 'Regelfall im LAN'],
        ],
      } },
      { heading: 'Auto-Negotiation und Duplex-Fehlanpassung', paragraphs: [
        'Ethernet-Schnittstellen handeln bei unterstützten Twisted-Pair-Varianten ihre gemeinsamen Fähigkeiten aus. Dazu gehören insbesondere Geschwindigkeit und Duplexmodus; weitere Funktionen können ebenfalls signalisiert werden. Gewöhnlich sollte Auto-Negotiation auf beiden Seiten aktiv sein. Eine feste Konfiguration ist nur sinnvoll, wenn sie technisch erforderlich und auf beiden Seiten abgestimmt ist.',
        'Zeigt ein Link zwar Verbindung, liefert aber ungewöhnlich wenig Durchsatz, gehören ausgehandelte Geschwindigkeit, Duplexmodus, Fehlerzähler, Verkabelung und Transceiver zu den ersten Prüfpunkten. Ein auf 100 Mbit/s zurückgefallener Gigabit-Link kann beispielsweise auf ein beschädigtes oder nicht vollständig aufgelegtes Aderpaar hinweisen.',
      ], bullets: [
        'Beide Linkpartner auf Auto-Negotiation betreiben oder eine erforderliche feste Konfiguration auf beiden Seiten identisch setzen.',
        'Linkstatus, ausgehandelte Geschwindigkeit und Duplexmodus an beiden Enden vergleichen.',
        'CRC-/FCS-Fehler, Alignment-Fehler, Drops und Link-Flaps nicht isoliert, sondern zusammen mit Medium und Transceivern bewerten.',
        'Bei Glasfaser zusätzlich Transceivertyp, Wellenlänge, Faserart, Polarität und optische Pegel prüfen.',
      ] },
      { heading: 'Bitzeit, Interpacket Gap und Slot Time', paragraphs: [
        'Die Bitzeit ist die Dauer eines einzelnen Bits bei einer gegebenen Datenrate. Bei 10 Mbit/s dauert ein Bit 100 ns, bei 100 Mbit/s 10 ns und bei 1 Gbit/s 1 ns. Sie ist nicht mit der Slot Time gleichzusetzen. Die Slot Time des klassischen CSMA/CD umfasst 512 Bitzeiten bei 10 und 100 Mbit/s; bei Gigabit-Halbduplex wurden 4096 Bitzeiten vorgesehen. Im heutigen Vollduplexbetrieb ist sie für den normalen Medienzugriff nicht mehr relevant.',
        'Der Interpacket Gap beträgt im klassischen MAC-Zeitmodell 96 Bitzeiten. Seine absolute Dauer sinkt mit steigender Datenrate. Die maximale Framezahl pro Sekunde hängt deshalb von Framegröße, Präambel/SFD und dieser Pause ab. Die Lernseite 3.2 zeigt die daraus entstehende Medienbelegung im Detail.',
      ], table: {
        headers: ['Datenrate', 'Bitzeit', '96 Bitzeiten Interpacket Gap'],
        rows: [
          ['10 Mbit/s', '100 ns', '9,6 µs'],
          ['100 Mbit/s', '10 ns', '0,96 µs'],
          ['1 Gbit/s', '1 ns', '0,096 µs'],
          ['10 Gbit/s', '0,1 ns', '0,0096 µs'],
        ],
      } },
      { heading: 'Ethernet-Fehler richtig einordnen', paragraphs: [
        'Ethernet-Schnittstellen und Switches führen Zähler für unterschiedliche Empfangs- und Übertragungsprobleme. Die genaue Benennung variiert nach Hersteller und Gerät. Ein einzelner Zähler beweist noch keine bestimmte Ursache; entscheidend sind Entwicklung, betroffene Ports, Richtung und Zusammenhang mit Linkereignissen oder Last.',
        'Ein beschädigter Frame mit falscher FCS weist auf einen Fehler zwischen sendender MAC und prüfendem Empfänger hin. Sehr kurze Frames werden häufig als Runts oder Fragments bezeichnet, übergroße als Giants beziehungsweise Jabber, wobei Definitionen geräteabhängig sein können. Moderne Vollduplex-Links sollten keine echten Kollisionen melden. Kollisionszähler sind deshalb ein Hinweis auf Halbduplexbetrieb, Fehlkonfiguration oder eine gerätespezifische Zählerbedeutung.',
      ], table: {
        headers: ['Anzeige', 'Bedeutung', 'Typische Prüfrichtung'],
        rows: [
          ['CRC-/FCS-Fehler', 'Empfangener Frame besteht die Prüfsumme nicht.', 'Kabel, Stecker, Transceiver, Störung, PHY und Gegenstelle'],
          ['Runt / Fragment', 'Frame ist kürzer als die reguläre Mindestgröße; FCS kann fehlerhaft sein.', 'Kollisionen in Altanlagen, Schnittstelle, Treiber oder Capture-Punkt'],
          ['Giant / Oversize', 'Frame überschreitet die am Gerät erwartete Größe.', 'MTU/Jumbo-Frame-Konfiguration und fehlerhaft sendende Geräte'],
          ['Jabber', 'Ungewöhnlich lange beziehungsweise nicht korrekt endende Übertragung.', 'Defekte Schnittstelle, PHY oder ältere gemeinsam genutzte Segmente'],
          ['Alignment Error', 'Frame endet nicht auf einer gültigen Oktettgrenze und ist meist auch FCS-fehlerhaft.', 'Physische Übertragungsstörung oder historische Kollisionsumgebung'],
          ['Late Collision', 'Kollision wird nach dem zulässigen Kollisionsfenster erkannt.', 'Zu lange Halbduplex-Domäne oder Duplex-Fehlanpassung'],
          ['Drops / Discards', 'Frame wird trotz möglicherweise korrekter Übertragung verworfen.', 'Überlastung, Puffer, Filter, VLAN- oder Gerätekonfiguration'],
        ],
      } },
      { heading: 'Systematische Ethernet-Fehlersuche', paragraphs: [
        'Die Fehlersuche beginnt unten im Schichtenmodell und vergleicht immer beide Linkenden. Erst wenn der physische Link stabil und passend ausgehandelt ist, werden VLAN-Zuordnung, MAC-Lernen, IP-Konfiguration und höhere Protokolle geprüft. Diese Reihenfolge verhindert, dass ein Kabel- oder Duplexproblem fälschlich als Anwendungsfehler behandelt wird.',
      ], table: {
        headers: ['Schritt', 'Kontrolle'],
        rows: [
          ['1. Physischer Link', 'Link-LED beziehungsweise Status, Kabel, Steckverbinder, Transceiver und Port prüfen.'],
          ['2. Aushandlung', 'Geschwindigkeit und Duplexmodus an beiden Enden vergleichen.'],
          ['3. Zähler', 'Fehler, Drops und Linkwechsel vor und nach einem Test erfassen.'],
          ['4. Schicht 2', 'VLAN, Portmodus, MAC-Tabelle und Schleifenschutz prüfen.'],
          ['5. Schicht 3', 'IP-Adresse, Präfix, Gateway und Erreichbarkeit im lokalen Netz prüfen.'],
          ['6. Ende zu Ende', 'Paketmitschnitt und Durchsatztest mit eindeutigem Messpunkt auswerten.'],
        ],
      } },
    ],
    notes: [
      'Historisches Halbduplex-Ethernet wird klar vom heutigen geswitchten Vollduplexbetrieb getrennt.',
      'Bitzeit, Interpacket Gap und Slot Time werden fachlich voneinander getrennt.',
      'Die unzutreffende Aussage, jede Netztechnik definiere eine Slot Time als Dauer eines Bits, wird korrigiert.',
      'Fehlerbegriffe werden mit dem Hinweis auf herstellerabhängige Zählerdefinitionen und einer systematischen Diagnose verbunden.',
      'Frameaufbau, CSMA/CD und Ethernet-Varianten werden auf den dafür vorgesehenen Lernseiten 3.2, 2.5 und 3.4 vertieft.',
    ],
    sources: [
      { label: 'IEEE 802.3 Working Group: Ethernet-Standards und laufende Projekte', url: 'https://www.ieee802.org/3/' },
      { label: 'IEEE 802.3 Archive: verabschiedete Ethernet-Erweiterungen', url: 'https://www.ieee802.org/3/archive.html' },
      { label: 'IEEE Std 802.3-2022: Ethernet', url: 'https://standards.ieee.org/ieee/802.3/7071/' },
      { label: 'IEEE 802.3: Überblick über Gigabit-Ethernet-PHYs', url: 'https://www.ieee802.org/3/z/public/presentations/jan1997/hjdrftd1.pdf' },
      { label: 'IANA: IEEE-802-Werte und EtherTypes', url: 'https://www.iana.org/assignments/ieee-802-numbers/ieee-802-numbers.xhtml' },
    ],
  },
  '3-4-ethernet-technologien': {
    reviewedOn: '30. Juli 2026',
    intro: 'Ethernet bezeichnet keine einzelne Kabel- oder Geschwindigkeitsstufe, sondern eine große Familie kompatibler MAC- und PHY-Techniken. Für Auswahl, Installation und Fehlersuche müssen Datenrate, Medium, Reichweite, Faser- beziehungsweise Kabelkategorie und Transceiver zusammenpassen. Historische Koaxialvarianten erklären die Herkunft vieler Ethernet-Regeln; im heutigen Betrieb dominieren geswitchte Vollduplex-Verbindungen über Twisted Pair, Direct-Attach-Kupfer und Lichtwellenleiter.',
    sections: [
      { heading: 'MAC bleibt, PHY wechselt', image: { src: '/images/network/ethernet-technologies/ethernet-familie.svg', alt: 'Ein gemeinsamer Ethernet-MAC führt zu verschiedenen PHY-Familien über Twisted Pair, Direct Attach, Multimode- und Singlemodefaser', caption: 'Der Ethernet-MAC stellt das gemeinsame Frameformat bereit. Die konkrete PHY-Variante bestimmt unter anderem Medium, Signalisierung, Stecksystem und Reichweite.' }, paragraphs: [
        'Ethernet trennt die gemeinsame MAC-Funktion von der konkreten physischen Übertragung. Oberhalb der PHY-Varianten können deshalb grundsätzlich dieselben Ethernet-Frames transportiert werden. Eine Migration auf eine höhere Datenrate erfordert nicht automatisch ein neues Netzwerkprotokoll, wohl aber passende Ports, Transceiver und Übertragungsstrecken.',
        'Eine vollständige Bezeichnung wie 1000BASE-T oder 10GBASE-SR benennt eine konkrete physische Variante. Die Lernseite 3.3 erklärt das Namensschema. Für die Praxis reicht die Datenrate allein nicht: Zwei 10-Gbit/s-Schnittstellen verbinden sich nur, wenn ihre PHYs, Medien und gegebenenfalls Wellenlängen zueinander passen.',
      ], table: {
        headers: ['Ebene / Teil', 'Bleibt gemeinsam', 'Variiert je Technik'],
        rows: [
          ['MAC', 'Adressierung, grundlegendes Frameformat und FCS', 'Zusatzfunktionen und Betriebsparameter können variieren.'],
          ['PHY', 'Übermittelt die MAC-Daten über den Link.', 'Codierung, Symbolrate, Anzahl der Lanes und Duplexeigenschaften'],
          ['Medium', 'Bildet den physischen Übertragungsweg.', 'Twisted Pair, Twinax, Backplane, Multimode- oder Singlemodefaser'],
          ['Schnittstelle', 'Verbindet zwei kompatible Linkpartner.', 'Fest eingebauter Port oder steckbarer Transceiver wie SFP/SFP+/QSFP'],
        ],
      } },
      { heading: 'Historische 10-Mbit/s-Varianten', paragraphs: [
        '10BASE5 und 10BASE2 verwendeten ein gemeinsam genutztes 50-Ohm-Koaxialkabel in Bustopologie. Beide Kabelenden mussten korrekt terminiert sein. Ein Leitungsbruch, ein fehlender Abschluss oder eine fehlerhafte Abzweigung konnte das gesamte Segment beeinträchtigen. Die alten Grenzen erklären, warum Ethernet ursprünglich eng mit Kollisionsdomänen und CSMA/CD verbunden war.',
        '10BASE-T verlegte die Teilnehmerleitungen sternförmig zu einem Hub oder später zu einem Switch. Die maximale Linklänge beträgt im üblichen strukturierten Kanal 100 m. Die logische Wirkung hing vom Zentralgerät ab: Ein Hub ließ die gemeinsame Kollisionsdomäne bestehen, ein Switch trennte sie in einzelne Links.',
      ], table: {
        headers: ['Variante', 'Medium und Topologie', 'Wichtige historische Grenze', 'Heutige Einordnung'],
        rows: [
          ['10BASE5', 'Dickes 50-Ohm-Koaxialkabel, Bus', '500 m je Segment, maximal 100 Stationen', 'Außer Betrieb; wichtig für Geschichte und Altanlagen'],
          ['10BASE2', 'Dünnes 50-Ohm-Koaxialkabel mit BNC-T-Stücken, Bus', '185 m je Segment, maximal 30 Stationen', 'Außer Betrieb; Terminierung bleibt ein Lehrbeispiel'],
          ['10BASE-T', 'Twisted Pair, physischer Stern', '100 m Kanal zwischen Linkpartnern', 'Als 10-Mbit/s-Link nur noch für Spezial- und Altgeräte'],
          ['10BASE-FL', 'Lichtwellenleiter', 'Typisch bis 2 km', 'Historische optische 10-Mbit/s-Variante'],
        ],
      }, bullets: ['Die historische 5-4-3-Regel bezog sich auf bestimmte repeatergekoppelte Halbduplex-Netze und ist keine Planungsregel für moderne Switch-Netze.', 'AUI bezeichnete die Verbindung zwischen MAC und externem Transceiver, nicht die heute übliche Anschlussform eines Endgeräts.', '10BASE5 und 10BASE2 werden nicht mehr für Neuinstallationen geplant.'] },
      { heading: 'Twisted-Pair-Ethernet heute', image: { src: '/images/network/ethernet-technologies/twisted-pair-entwicklung.svg', alt: 'Entwicklung von 10BASE-T bis 10GBASE-T mit genutzten Aderpaaren und typischen Verkabelungskategorien', caption: 'Ab Gigabit-Ethernet werden alle vier Aderpaare gleichzeitig genutzt. Ein Link ist nur so gut wie seine komplette Strecke aus Komponenten, Anschlüssen und Installation.' }, paragraphs: [
        '100BASE-TX nutzt zwei Aderpaare: eines für jede Richtung. 1000BASE-T, 2.5GBASE-T, 5GBASE-T und 10GBASE-T übertragen dagegen gleichzeitig in beiden Richtungen über alle vier Paare. Echo- und Übersprechkompensation trennen die überlagerten Signale. Die vereinfachte Aussage „250 Mbit/s je Paar“ beschreibt bei 1000BASE-T zwar die rechnerische Gesamtrate, aber nicht vier unabhängige Einwegkanäle.',
        'Die 100-m-Grenze bezieht sich bei strukturierter Verkabelung gewöhnlich auf einen 90-m-Permanent-Link plus Anschluss- und Rangierkabel. Höhere Datenraten stellen strengere Anforderungen an Kategorie, Installation, Bündelung und Übersprechen. 2.5GBASE-T und 5GBASE-T wurden unter anderem geschaffen, um vorhandene Verkabelung besser auszunutzen; die tatsächliche Eignung muss dennoch geprüft werden.',
      ], table: {
        headers: ['Variante', 'Aderpaare', 'Typische Verkabelung für 100 m', 'Praxis'],
        rows: [
          ['10BASE-T', '2', 'Cat 3 oder besser', 'Alt- und Spezialgeräte'],
          ['100BASE-TX', '2', 'Cat 5 oder besser', 'Fast Ethernet; zunehmend Altbestand'],
          ['1000BASE-T', '4', 'Cat 5e oder besser', 'Sehr verbreitet an Endgeräten'],
          ['2.5GBASE-T', '4', 'Cat 5e je nach installierter Strecke', 'Multi-Gigabit, häufig Access Points und moderne Endgeräte'],
          ['5GBASE-T', '4', 'Cat 6 empfohlen; Strecke prüfen', 'Multi-Gigabit bei höherem Leistungsbedarf'],
          ['10GBASE-T', '4', 'Cat 6A für 100 m', 'Server, Uplinks und leistungsfähige Arbeitsplätze'],
        ],
      } },
      { heading: 'Fast Ethernet und Gigabit-Ethernet', paragraphs: [
        '100BASE-TX wurde zur prägenden Fast-Ethernet-Variante auf Kupfer. 100BASE-FX stellte eine optische Alternative bereit. Mehrere andere damalige Varianten wie 100BASE-T4 setzten sich langfristig nicht durch. Bei einer Bestandsaufnahme ist deshalb die exakte Bezeichnung wichtiger als nur der Begriff Fast Ethernet.',
        'Gigabit-Ethernet brachte 1000BASE-T für Twisted Pair sowie 1000BASE-SX und 1000BASE-LX für Lichtwellenleiter. Die in älteren Darstellungen anzutreffende Bezeichnung „1000BASE-FX“ ist keine reguläre Gigabit-Ethernet-PHY. FX gehört zur 100-Mbit/s-Familie; für Gigabit über Glasfaser werden unter anderem SX und LX unterschieden.',
      ], table: {
        headers: ['Variante', 'Medium', 'Typische maximale Reichweite', 'Hinweis'],
        rows: [
          ['100BASE-TX', 'Twisted Pair', '100 m', 'Zwei Aderpaare, Fast Ethernet'],
          ['100BASE-FX', 'Multimodefaser', 'bis 2 km bei Vollduplex', '100 Mbit/s, nicht Gigabit'],
          ['1000BASE-T', 'Twisted Pair', '100 m', 'Vier Aderpaare, Auto-Negotiation'],
          ['1000BASE-SX', 'Multimodefaser', 'bis etwa 550 m, faserabhängig', 'Kurzwelliges optisches Gigabit-Ethernet'],
          ['1000BASE-LX', 'Singlemodefaser; unter Bedingungen auch Multimode', 'typisch bis 5 km auf Singlemode', 'Für Multimode können besondere Einkoppelbedingungen gelten.'],
          ['1000BASE-CX', 'Geschirmtes Twinax-Kupfer', '25 m', 'Historische kurze Geräteverbindung, nicht 1000BASE-T'],
        ],
      } },
      { heading: '10 Gigabit und Multi-Gigabit', paragraphs: [
        '10-Gigabit-Ethernet wurde von Beginn an für Vollduplex-Punkt-zu-Punkt-Verbindungen entwickelt. 10GBASE-T bietet 10 Gbit/s über vier Twisted-Pair-Aderpaare. 10GBASE-SR ist für kurze Multimodestrecken, 10GBASE-LR für längere Singlemodestrecken vorgesehen. Direct-Attach-Kabel mit passenden steckbaren Modulen werden für kurze Verbindungen im Rack genutzt.',
        '2.5GBASE-T und 5GBASE-T schließen die Lücke zwischen 1 und 10 Gbit/s auf Twisted Pair. Sie sind besonders bei Access Points sinnvoll, deren Funkkapazität einen einzelnen Gigabit-Link überschreiten kann. Port, Gegenstelle und Verkabelung müssen dieselbe Geschwindigkeit unterstützen; ein „10G“-SFP+-Steckplatz unterstützt nicht automatisch jede BASE-T- oder optische Variante.',
      ], table: {
        headers: ['Variante', 'Medium', 'Typische Reichweite', 'Einsatz'],
        rows: [
          ['2.5GBASE-T / 5GBASE-T', 'Twisted Pair', 'bis 100 m bei geeigneter Strecke', 'Access Points, Endgeräte, Aufrüstung vorhandener Verkabelung'],
          ['10GBASE-T', 'Twisted Pair', '100 m mit Cat 6A', 'Server, Uplinks, leistungsfähige Clients'],
          ['10GBASE-SR', 'OM3 / OM4 Multimode', '300 m / 400 m', 'Gebäude und Rechenzentrum'],
          ['10GBASE-LR', 'Singlemode', '10 km', 'Campus-, Gebäude- und Providerstrecken'],
          ['10GBASE-CR / DAC', 'Twinax-Kupfer', 'kurze, kabelabhängige Verbindung', 'Verbindungen innerhalb oder zwischen benachbarten Racks'],
        ],
      } },
      { heading: 'Schnelle Ethernet-Varianten im Rechenzentrum', paragraphs: [
        'Ab 25 Gbit/s wächst die Zahl der Varianten stark. Datenraten können über eine oder mehrere elektrische beziehungsweise optische Lanes transportiert werden. Kennungen wie SR, DR, FR und LR stehen für unterschiedliche Reichweiten- und Medienziele; Zusätze wie „4“ oder „8“ können die Anzahl paralleler Lanes beziehungsweise Faserpaare kennzeichnen. Die vollständige Modul- und Portdokumentation bleibt maßgeblich.',
        'IEEE 802.3 umfasst inzwischen standardisierte 400- und 800-Gbit/s-Varianten. Weitere Projekte bearbeiten unter anderem 1,6 Tbit/s. Diese Geschwindigkeiten ändern das Ethernet-Frameformat nicht zu einem völlig neuen Protokoll, erhöhen aber die Anforderungen an FEC, Signalintegrität, Optik, Leistungsaufnahme und Kühlung.',
      ], table: {
        headers: ['Klasse', 'Beispiele', 'Typische Umgebung'],
        rows: [
          ['25 Gbit/s', '25GBASE-SR, -LR, -CR', 'Serveranbindung und Leaf-Switches'],
          ['40 / 100 Gbit/s', '40GBASE-SR4, 100GBASE-SR4, 100GBASE-LR4', 'Uplinks, Spine-Leaf und Campus-Core'],
          ['200 / 400 Gbit/s', 'verschiedene SR-, DR-, FR- und LR-PHYs', 'Rechenzentrum und Provider'],
          ['800 Gbit/s', 'unter anderem SR8, DR8 und CR8', 'Hochleistungsfähige Rechenzentrumsverbindungen'],
          ['1,6 Tbit/s', 'IEEE-P802.3dj-Projekt', 'In Entwicklung; nicht als fertige allgemeine PHY behandeln'],
        ],
      } },
      { heading: 'Die passende Ethernet-Technik auswählen', image: { src: '/images/network/ethernet-technologies/auswahl.svg', alt: 'Entscheidungsübersicht zur Wahl zwischen Twisted Pair, Direct Attach, Multimode- und Singlemodefaser', caption: 'Die Auswahl beginnt mit Datenrate und Strecke. Danach werden Medium, vorhandene Infrastruktur, Stecksystem, Transceiver, Leistungsaufnahme und durchgängige Kompatibilität geprüft.' }, paragraphs: [
        'Es gibt nicht die eine beste Ethernet-Variante. Kupfer-BASE-T lässt sich bequem an strukturierter Gebäudeverkabelung nutzen und kann Endgeräte per PoE versorgen. Direct Attach ist auf kurzen Rackstrecken kompakt und energieeffizient. Multimodefaser ist für viele kurze bis mittlere Rechenzentrums- und Gebäudestrecken geeignet. Singlemodefaser bietet große Reichweiten und eine langfristig flexible Infrastruktur, erfordert aber passende Optiken und ein sauberes Budget.',
      ], table: {
        headers: ['Prüffrage', 'Worauf achten?'],
        rows: [
          ['Welche Datenrate wird benötigt?', 'Aktueller Bedarf, Reserven, Portgeschwindigkeit und mögliche Bündelung'],
          ['Wie lang ist der Kanal?', 'Gesamter Signalweg einschließlich Rangier- und Anschlusskabeln'],
          ['Welches Medium liegt vor?', 'Kategorie beziehungsweise OM-/OS-Faserklasse, Steckverbinder, Polarität und Zustand'],
          ['Passen beide Linkenden?', 'PHY, Wellenlänge, Lane-Anzahl, FEC, Modulcodierung und Herstellerfreigabe'],
          ['Welche Betriebsbedingungen gelten?', 'PoE, Leistungsaufnahme, Wärme, EMV, Rackplatz und Wartbarkeit'],
          ['Wie wird geprüft?', 'Kupfer- oder Fasermessung, DOM-Werte, Fehlerzähler und dokumentierter Linktest'],
        ],
      } },
      { heading: 'Typische Verwechslungen vermeiden', bullets: [
        '1000BASE-FX ist keine reguläre Gigabit-PHY: 100BASE-FX, 1000BASE-SX und 1000BASE-LX auseinanderhalten.',
        'RJ45 ist die verbreitete Umgangsbezeichnung; der modulare Steckverbinder einer strukturierten Ethernet-Verkabelung wird technisch häufig als 8P8C bezeichnet.',
        'Ein SFP-, SFP+- oder QSFP-Steckplatz beschreibt zunächst die Modulform. Unterstützte Datenraten und PHYs ergeben sich aus Port- und Modulhandbuch.',
        'Gleiche Datenrate bedeutet nicht automatisch Kompatibilität: 10GBASE-T, 10GBASE-SR und 10GBASE-LR verwenden unterschiedliche Medien und PHYs.',
        'Reichweiten sind Maximalwerte unter definierten Bedingungen, keine Garantie für beliebige Kabel, Faserklassen, Spleiße oder Steckverbindungen.',
        'Die Kabelkategorie allein genügt nicht: Installation, Komponenten, Länge und Messwerte bestimmen die Eignung des gesamten Kanals.',
      ] },
    ],
    notes: [
      'Die historische Darstellung wird von 10 Mbit/s bis zu heutigen 800-Gbit/s-Varianten erweitert.',
      'Die fehlerhafte Bezeichnung 1000BASE-FX wird fachlich in 100BASE-FX sowie 1000BASE-SX/LX aufgelöst.',
      'Koaxialvarianten und repeaterbasierte Regeln bleiben als Alttechnik erhalten, werden aber nicht als aktuelle Planungsregeln dargestellt.',
      'Twisted-Pair-Ethernet wird um 2.5GBASE-T, 5GBASE-T und 10GBASE-T sowie die Nutzung aller vier Aderpaare ergänzt.',
      'Optische, Direct-Attach- und Rechenzentrumsvarianten werden nach Medium und Reichweitenklasse unterschieden.',
      'Die Auswahl wird nicht allein von der Datenrate, sondern von vollständiger Kanal- und Portkompatibilität abhängig gemacht.',
    ],
    sources: [
      { label: 'IEEE 802.3 Working Group: Ethernet-Standards', url: 'https://www.ieee802.org/3/' },
      { label: 'IEEE 802.3 Archive: verabschiedete Ethernet-Erweiterungen', url: 'https://www.ieee802.org/3/archive.html' },
      { label: 'IEEE P802.3bz: 2.5GBASE-T und 5GBASE-T', url: 'https://www.ieee802.org/3/bz/index.html' },
      { label: 'IEEE P802.3an: 10GBASE-T', url: 'https://www.ieee802.org/3/an/' },
      { label: 'IEEE P802.3df: 400- und 800-Gbit/s-Ethernet', url: 'https://www.ieee802.org/3/df/' },
      { label: 'IEEE P802.3dj: 200, 400, 800 Gbit/s und 1,6 Tbit/s', url: 'https://www.ieee802.org/3/dj/' },
    ],
  },
  '3-5-switching': {
    reviewedOn: '30. Juli 2026',
    intro: 'Ein Ethernet-Switch verbindet Geräte innerhalb eines lokalen Netzes und entscheidet für jeden Frame, an welchen Port er weitergeleitet werden muss. Grundlage dafür sind die Quell- und Ziel-MAC-Adresse, die VLAN-Zuordnung sowie eine dynamisch gelernte Filtering Database. Für den sicheren und leistungsfähigen Betrieb müssen außerdem Broadcasts, unbekannte Ziele, Puffer, Weiterleitungsverfahren, Schleifen und Fehlerzähler verstanden werden.',
    sections: [
      { heading: 'Hub, Switch und Router unterscheiden', paragraphs: [
        'Für das Switching ist die Funktion entscheidend: Ein Hub verteilt Signale ohne Frameauswertung, ein Switch leitet Frames innerhalb eines Layer-2-Netzes und ein Router verbindet unterschiedliche IP-Netze. Ein Multilayer-Switch kann sowohl Bridging als auch Routing übernehmen.',
      ], table: {
        headers: ['Gerät / Funktion', 'Ebene', 'Entscheidungsgrundlage', 'Auswirkung'],
        rows: [
          ['Hub / Repeater', 'Schicht 1', 'Keine Frameauswertung', 'Signal an andere Ports; eine Kollisionsdomäne'],
          ['Bridge / Switch', 'Schicht 2', 'Ziel-MAC und VLAN/FID', 'Gezielte Frameweiterleitung zwischen Ports'],
          ['Router / Layer-3-Funktion', 'Schicht 3', 'Ziel-IP und Routingtabelle', 'Weiterleitung zwischen IP-Netzen und neue Link-Layer-Kapselung'],
        ],
      } },
      { heading: 'Wie ein Switch MAC-Adressen lernt', image: { src: '/images/network/switching/mac-learning.svg', alt: 'Ein Switch lernt die Quell-MAC-Adresse A an Port 1 und leitet einen Frame zur bereits bekannten Ziel-MAC-Adresse B an Port 3 weiter', caption: 'Gelernt wird aus der Quelladresse am Eingangsport. Für die Weiterleitung wird anschließend die Zieladresse nachgeschlagen.' }, paragraphs: [
        'Beim Empfang eines gültigen Frames betrachtet der Switch die Quell-MAC-Adresse. Er speichert beziehungsweise aktualisiert, über welchen Eingangsport diese Adresse innerhalb des betreffenden VLANs erreichbar ist. Diese dynamische Zuordnung wird nach einer herstellerabhängigen Zeit ohne neue Frames entfernt. Das verhindert, dass veraltete Einträge dauerhaft bestehen bleiben.',
        'Anschließend sucht der Switch die Ziel-MAC-Adresse in seiner Filtering Database, häufig MAC-Adress- oder CAM-Tabelle genannt. Ist das Ziel an einem anderen weiterleitenden Port bekannt, wird der Frame dort ausgegeben. Zeigt der Eintrag auf denselben Port, an dem der Frame ankam, wird er gefiltert und nicht zurückgesendet.',
      ], table: {
        headers: ['Schritt', 'Ausgewertete Information', 'Aktion'],
        rows: [
          ['1. Empfang', 'Eingangsport und VLAN', 'Frame dem richtigen Bridging-Kontext zuordnen.'],
          ['2. Lernen', 'Quell-MAC', 'Dynamischen Eintrag für Quell-MAC, VLAN/FID und Eingangsport anlegen oder aktualisieren.'],
          ['3. Nachschlagen', 'Ziel-MAC', 'Passenden statischen oder dynamischen Eintrag suchen.'],
          ['4. Weiterleiten', 'Portstatus und Filterregeln', 'Frame gezielt senden, fluten, lokal verarbeiten oder verwerfen.'],
        ],
      } },
      { heading: 'Bekanntes Ziel, unbekanntes Ziel und Gruppenverkehr', image: { src: '/images/network/switching/forwarding-cases.svg', alt: 'Drei Weiterleitungsfälle eines Switches: bekannter Unicast, unbekannter Unicast und Broadcast', caption: 'Bekannter Unicast wird gezielt weitergeleitet. Unbekannter Unicast und Broadcast werden innerhalb des betreffenden VLANs an geeignete Ports geflutet.' }, paragraphs: [
        'Ein bekannter Unicast-Frame kann gezielt an den gelernten Ausgangsport gesendet werden. Ist eine Unicast-Zieladresse nicht in der Tabelle vorhanden, wird der Frame innerhalb des VLANs über alle dafür geeigneten Ports außer dem Eingangsport verteilt. Dieses Unknown-Unicast-Flooding ermöglicht die erste Kommunikation, bevor der Switch das Ziel gelernt hat.',
        'Broadcasts werden ebenfalls innerhalb des VLANs geflutet. Multicast-Verkehr kann ohne zusätzliche Information ähnlich verteilt werden; Funktionen wie IGMP- oder MLD-Snooping können die Ausgabe auf interessierte Ports begrenzen. Ein Switch begrenzt eine Broadcast-Domäne daher nicht automatisch. VLANs teilen das Layer-2-Netz in getrennte Broadcast-Domänen; Verkehr zwischen ihnen benötigt eine Layer-3-Funktion.',
      ], table: {
        headers: ['Zieltyp', 'Standardverhalten innerhalb des VLANs', 'Beispiel'],
        rows: [
          ['Bekannter Unicast', 'Gezielt an den bekannten Ausgangsport', 'Frame an einen bereits gelernten Server'],
          ['Unbekannter Unicast', 'Flooding an geeignete Ports außer dem Eingang', 'Erster Frame zu einer noch nicht gelernten MAC-Adresse'],
          ['Broadcast', 'Flooding innerhalb der Broadcast-Domäne', 'ARP-Anfrage oder DHCP Discover'],
          ['Multicast', 'Ohne Optimierung häufig Flooding; mit Snooping gezielter', 'IPv4- oder IPv6-Multicastgruppe'],
        ],
      } },
      { heading: 'Die MAC-Tabelle ist VLAN-bezogen', paragraphs: [
        'Bei einem VLAN-fähigen Switch gehört ein gelernter Eintrag nicht nur zu einer MAC-Adresse und einem Port, sondern zu einem VLAN beziehungsweise Filtering Identifier. Dieselbe MAC-Adresse kann dadurch in unterschiedlichen VLANs unabhängig gelernt werden. Ein Eintrag aus VLAN 10 darf nicht als Weiterleitungsinformation für VLAN 20 verwendet werden.',
        'Access-Ports ordnen ungetaggte Endgeräte gewöhnlich einem VLAN zu. Trunk-Links transportieren mehrere VLANs und verwenden dafür typischerweise IEEE 802.1Q-Tags. Der Switch lernt auch über einen Trunk MAC-Adressen, jedoch als erreichbar über diesen Trunk-Port und weiterhin getrennt nach VLAN.',
      ], table: {
        headers: ['MAC-Adresse', 'VLAN', 'Port', 'Typ'],
        rows: [
          ['02:11:22:33:44:55', '10', '1', 'dynamisch'],
          ['02:AA:BB:CC:DD:EE', '10', '24', 'dynamisch über Trunk'],
          ['02:11:22:33:44:55', '20', '8', 'eigenständiger Eintrag im anderen VLAN'],
          ['FF:FF:FF:FF:FF:FF', 'alle', '-', 'Broadcast wird nicht als Quelladresse gelernt'],
        ],
      }, bullets: ['Dynamische Einträge entstehen durch empfangene Quelladressen und altern aus.', 'Statische Einträge werden administrativ festgelegt und altern gewöhnlich nicht automatisch aus.', 'Die konkrete Tabellenbezeichnung und Aging-Zeit sind hersteller- und plattformabhängig.', 'Häufige MAC-Wechsel zwischen Ports können auf eine Schleife, doppelte Adressen, virtuelle Systeme oder eine bewegte Gegenstelle hinweisen.'] },
      { heading: 'Store-and-Forward und Cut-Through', image: { src: '/images/network/switching/forwarding-methods.svg', alt: 'Zeitlicher Vergleich von Store-and-Forward, Cut-Through und Fragment-Free bei der Verarbeitung eines Ethernet-Frames', caption: 'Store-and-Forward wartet bis zur vollständigen Prüfung. Cut-Through kann nach den notwendigen Headerinformationen beginnen; Fragment-Free wartet historisch mindestens das frühe Kollisionsfenster ab.' }, paragraphs: [
        'Beim Store-and-Forward-Verfahren wird der vollständige Frame empfangen, bevor die Weiterleitung beginnt. Dadurch kann der Switch die Länge und FCS prüfen und beschädigte Frames am Eingangsport verwerfen. Außerdem lassen sich unterschiedliche Eingangs- und Ausgangsgeschwindigkeiten über Puffer entkoppeln. Das Verfahren ist der allgemeine Regelfall in Ethernet-Switches.',
        'Cut-Through beginnt die Ausgabe, sobald genügend Headerinformationen für die Entscheidung vorliegen und der Ausgang verfügbar ist. Das kann die Latenz senken, birgt aber das Risiko, einen erst später als fehlerhaft erkannten Frame teilweise weiterzugeben. Cut-Through ist vor allem in speziellen, latenzkritischen Umgebungen relevant und kann je nach Gerät, Portgeschwindigkeit und Funktion eingeschränkt sein.',
        'Fragment-Free wartet historisch die ersten 64 Byte ab, um typische Kollisionsfragmente nicht weiterzugeben. Die Bezeichnung stammt aus Halbduplex-Ethernet und hat in modernen Vollduplex-Netzen nur geringe praktische Bedeutung. Adaptive Verfahren sind herstellerspezifisch und wechseln abhängig von Betriebsbedingungen zwischen Strategien.',
      ], table: {
        headers: ['Verfahren', 'Beginn der Ausgabe', 'Stärke', 'Grenze'],
        rows: [
          ['Store-and-Forward', 'Nach vollständigem Frame und Prüfung', 'FCS-/Längenprüfung, Pufferung, verschiedene Linkraten', 'Zusätzliche Weiterleitungslatenz'],
          ['Cut-Through', 'Nach ausreichendem Headerempfang', 'Sehr geringe Latenz möglich', 'Fehler können bereits teilweise weitergegeben sein.'],
          ['Fragment-Free', 'Nach den ersten 64 Byte', 'Historischer Schutz vor frühen Kollisionsfragmenten', 'Im heutigen Vollduplexbetrieb kaum relevant'],
          ['Adaptiv', 'Betriebsabhängig', 'Kombiniert Strategien', 'Nicht einheitlich implementiert'],
        ],
      } },
      { heading: 'Puffer, Warteschlangen und Überlastung', paragraphs: [
        'Auch ein schneller Switch kann Frames nicht unbegrenzt sofort weiterleiten. Treffen mehrere Eingangsströme gleichzeitig auf denselben Ausgangsport oder ist der Ausgang langsamer, entstehen Warteschlangen. Switches puffern Frames im verfügbaren Speicher. Ist dieser erschöpft, werden Frames verworfen; höhere Protokolle oder Anwendungen müssen den Verlust gegebenenfalls behandeln.',
        'Die beworbene Switching-Kapazität und Paketweiterleitungsrate müssen zur Portausstattung passen. Ein Gerät kann non-blocking ausgelegt sein oder bei gleichzeitiger Volllast aller Ports überbucht werden. Für die Praxis sind außerdem Pufferarchitektur, Quality of Service, Paketgröße und Verkehrsmuster wichtig.',
      ], table: {
        headers: ['Begriff', 'Bedeutung', 'Folge bei Engpass'],
        rows: [
          ['Ingress Queue', 'Warteschlange am Eingangsport', 'Head-of-Line-Blocking oder Drop je Architektur'],
          ['Egress Queue', 'Warteschlange vor dem Ausgangsport', 'Verzögerung und Verwerfen bei vollem Puffer'],
          ['Oversubscription', 'Summierte mögliche Eingangsrate übersteigt eine Engpasskapazität.', 'Nicht jeder Verkehr kann gleichzeitig mit Leitungsrate passieren.'],
          ['Switching Capacity', 'Interne Bruttokapazität der Switching-Fabric', 'Muss mit Zählweise und Duplexangabe interpretiert werden.'],
          ['Forwarding Rate', 'Verarbeitbare Frames beziehungsweise Pakete pro Sekunde', 'Kleine Frames beanspruchen besonders viele Entscheidungen pro Sekunde.'],
        ],
      } },
      { heading: 'Ethernet PAUSE und Flusskontrolle', paragraphs: [
        'IEEE-802.3x-PAUSE ermöglicht einem Linkpartner, die Übertragung gewöhnlicher Datenframes für eine angegebene Zeit anzuhalten. Der MAC-Control-Frame verwendet die reservierte Gruppenadresse 01:80:C2:00:00:01 und wirkt nur auf dem direkten Vollduplex-Link. Er ist keine Ende-zu-Ende-Flusskontrolle und wird nicht wie normaler Datenverkehr durch das Netz weitergeleitet.',
        'PAUSE kann kurzfristige Pufferengpässe entschärfen, verlagert Rückstau aber zum Nachbarn und kann auch unabhängigen Verkehr auf diesem Link blockieren. Deshalb ist die Funktion keine universelle Lösung gegen Überlastung. Priority-based Flow Control nach IEEE 802.1Qbb kann einzelne Prioritäten pausieren, erfordert jedoch ein bewusst geplantes verlustarmes Netz und gehört nicht zur gewöhnlichen Standardkonfiguration eines Arbeitsplatz-LANs.',
      ], table: {
        headers: ['Mechanismus', 'Wirkungsbereich', 'Wichtige Grenze'],
        rows: [
          ['IEEE 802.3x PAUSE', 'Gesamter direkter Vollduplex-Link', 'Kann auch nicht betroffenen Verkehr anhalten.'],
          ['Priority-based Flow Control', 'Einzelne Prioritätsklassen auf dem direkten Link', 'Komplexe Konfiguration; Staus können sich ausbreiten.'],
          ['TCP-Fluss-/Überlastungssteuerung', 'Ende zu Ende zwischen Transportpartnern', 'Arbeitet auf einer anderen Ebene und nicht für jeden Verkehr.'],
        ],
      } },
      { heading: 'Schleifen, Redundanz und Schutzfunktionen', paragraphs: [
        'Redundante Layer-2-Verbindungen benötigen eine kontrollierte schleifenfreie Topologie. Spanning Tree wird vollständig in 3.6 behandelt; an dieser Stelle genügt für die Switching-Diagnose, STP-Zustände und auffälliges MAC-Flapping als mögliche Hinweise zu prüfen.',
      ], bullets: ['Unmanaged Switches bieten wenig oder keine Kontrolle über VLANs, Schleifenschutz, Port-Sicherheit und Diagnose.', 'Port Security, 802.1X, DHCP Snooping und weitere Schutzfunktionen müssen passend zum Bedrohungsmodell konfiguriert werden.', 'Ein Switch verhindert das Mitschneiden fremden Verkehrs nicht grundsätzlich: Flooding, Port-Spiegelung, Manipulation oder Fehlkonfiguration bleiben mögliche Wege.'] },
      { heading: 'Switching systematisch prüfen', table: {
        headers: ['Prüfschritt', 'Frage beziehungsweise Kontrolle'],
        rows: [
          ['1. Port und Link', 'Ist der Port aktiv, fehlerfrei und mit richtiger Geschwindigkeit sowie Duplexart verbunden?'],
          ['2. VLAN', 'Gehören Eingangs- und Ausgangsport zum richtigen VLAN und stimmt die Tag-Konfiguration?'],
          ['3. MAC-Lernen', 'Wird die Quell-MAC im erwarteten VLAN am erwarteten Port gelernt?'],
          ['4. Weiterleitung', 'Ist die Ziel-MAC bekannt, unbekannt, Broadcast oder Multicast?'],
          ['5. Schleifenschutz', 'Welchen Zustand haben STP und Link Aggregation? Gibt es MAC-Flapping?'],
          ['6. Auslastung', 'Steigen Drops, Queue-Zähler, Pause-Frames oder Fehler unter Last?'],
          ['7. Messpunkt', 'Zeigt ein Port-Mirror beziehungsweise TAP tatsächlich den relevanten Ein- oder Ausgang?'],
        ],
      } },
    ],
    notes: [
      'MAC-Lernen wird korrekt aus der Quelladresse und Weiterleitung aus der Zieladresse hergeleitet.',
      'Die Filtering Database wird VLAN-bezogen statt als einfache dauerhafte Zuordnung eines Geräts zu einem Port erklärt.',
      'Known Unicast, Unknown Unicast, Broadcast und Multicast werden mit ihrem jeweiligen Weiterleitungsverhalten unterschieden.',
      'Store-and-Forward, Cut-Through, Fragment-Free und adaptive Verfahren werden nach heutiger praktischer Bedeutung eingeordnet.',
      'Puffer, Warteschlangen, Überbuchung und Weiterleitungsrate ergänzen die für moderne Switches wichtigen Leistungsmerkmale.',
      'IEEE-802.3x-PAUSE wird als linklokaler Mechanismus mit möglichen Nebenwirkungen und nicht als universelle Überlastungslösung dargestellt.',
      'Die pauschale Aussage, ein Switch sei automatisch sicher, wird durch konkrete Grenzen und Schutzfunktionen ersetzt.',
    ],
    sources: [
      { label: 'IEEE SA: IEEE 802.1Q-2022 - Bridges und Bridged Networks', url: 'https://standards.ieee.org/ieee/802.1Q/10323/' },
      { label: 'IEEE 802.1: MAC Bridges und VLAN-Bridges', url: 'https://www.ieee802.org/1/pages/802.1Q-2014.html' },
      { label: 'IEEE 802.1: Öffentliche Liste reservierter Gruppen-MAC-Adressen', url: 'https://www.ieee802.org/1/files/public/docs2018/maint-seaman-public-group-addresses-0918-v00.html' },
      { label: 'IEEE SA: IEEE 802.1Qbb - Priority-based Flow Control', url: 'https://standards.ieee.org/ieee/802.1Qbb/3745/' },
      { label: 'IEEE 802.1: Cut-Through Forwarding in Bridges', url: 'https://1.ieee802.org/nendica-ctf/' },
      { label: 'IEEE 802.3 Working Group: Ethernet', url: 'https://www.ieee802.org/3/' },
    ],
  },
  '3-6-spanning-tree-protocol': {
    reviewedOn: '30. Juli 2026',
    intro: 'Redundante Switch-Verbindungen erhöhen die Verfügbarkeit, erzeugen auf Schicht 2 jedoch mögliche Schleifen. Ethernet-Frames besitzen keinen allgemeinen Hop-Zähler und können daher dauerhaft zirkulieren und sich vervielfältigen. Spanning Tree berechnet aus der physischen Redundanz eine schleifenfreie aktive Topologie, hält alternative Links bereit und passt den Baum bei Änderungen neu an.',
    sections: [
      { heading: 'Warum Layer-2-Schleifen gefährlich sind', image: { src: '/images/network/stp/loop-problem.svg', alt: 'Drei Switches bilden eine Schleife, in der ein Broadcast mehrfach weitergeleitet und vervielfältigt wird', caption: 'Ohne Schleifenschutz kann ein einzelner Broadcast über mehrere Wege zurückkehren, erneut geflutet werden und die verfügbare Kapazität aufbrauchen.' }, paragraphs: [
        'Switches fluten Broadcasts und unbekannte Unicasts innerhalb eines VLANs. Existieren mehrere aktive Layer-2-Wege, kann ein Frame über einen anderen Port zurückkehren und erneut geflutet werden. Da der gewöhnliche Ethernet-Header kein TTL- oder Hop-Limit-Feld besitzt, beendet sich dieser Vorgang nicht selbstständig.',
        'Die Folgen sind Broadcast-Stürme, mehrfach empfangene Frames, stark steigende Auslastung und eine instabile MAC-Tabelle. Eine Quell-MAC kann abwechselnd an verschiedenen Ports gelernt werden; dieses MAC-Flapping erschwert zusätzlich die gezielte Weiterleitung. Spanning Tree blockiert deshalb ausgewählte redundante Wege logisch, ohne die Verkabelung entfernen zu müssen.',
      ], table: {
        headers: ['Folge', 'Beobachtung', 'Ursache'],
        rows: [
          ['Broadcast-Sturm', 'Sehr hohe Broadcast-Rate und Netzausfall', 'Frames zirkulieren und werden an mehreren Ports vervielfältigt.'],
          ['Mehrfachzustellung', 'Endgerät erhält denselben Frame mehrfach', 'Mehrere aktive Wege erreichen dasselbe Segment.'],
          ['MAC-Flapping', 'MAC-Adresse wechselt schnell zwischen Ports', 'Dieselbe Quelle erscheint über verschiedene Schleifenwege.'],
          ['Überlastung', 'Hohe Link- und CPU-Auslastung, Paketverlust', 'Schleifenverkehr beansprucht Bandbreite und Verarbeitung.'],
        ],
      } },
      { heading: 'Vom redundanten Netz zum Spannbaum', image: { src: '/images/network/stp/active-tree.svg', alt: 'Drei redundant verbundene Switches mit gewählter Root Bridge, Root Ports, Designated Ports und einem blockierten Alternate Port', caption: 'Alle Switches bestimmen einen gemeinsamen Root. Pro Nicht-Root-Switch führt ein Root Port zum günstigsten Pfad; pro Segment existiert ein Designated Port. Ein redundanter Port bleibt als Alternate im Discarding-Zustand.' }, paragraphs: [
        'Die Switches tauschen Bridge Protocol Data Units, BPDUs, aus. Aus den darin enthaltenen Informationen wählen sie eine Root Bridge und bestimmen für jeden Switch den besten Weg dorthin. Die daraus abgeleiteten Portrollen sorgen dafür, dass zwischen den beteiligten Segmenten nur eine schleifenfreie aktive Topologie übrig bleibt.',
        '„Bester“ Weg bedeutet der nach den STP-Regeln günstigste Prioritätsvektor, nicht zwangsläufig die niedrigste reale Latenz. Zuerst zählt die Root Bridge ID, danach unter anderem Root Path Cost, sendende Bridge ID und Port ID. Nur wenn ein wichtigeres Kriterium gleich ist, wird das nächste als Tie-Breaker verwendet.',
      ] },
      { heading: 'Root Bridge und Bridge Identifier', paragraphs: [
        'Root Bridge wird der Switch mit dem numerisch kleinsten Bridge Identifier. Der Bridge Identifier ist insgesamt acht Byte lang. Er kombiniert einen Prioritätsanteil einschließlich Extended System ID mit einer 48-Bit-MAC-Adresse. Bei VLAN-bezogenen Instanzen wird die VLAN- beziehungsweise Instanzinformation im Prioritätsfeld berücksichtigt.',
        'Der häufige Standardwert 32768 stammt aus der administrativen Bridge Priority. Viele Implementierungen erlauben Änderungen in Schritten von 4096. Haben mehrere Switches denselben Prioritätswert, entscheidet die kleinere MAC-Adresse. Für einen planbaren Betrieb sollte die Root-Rolle deshalb bewusst über Prioritäten festgelegt und nicht zufällig der niedrigsten MAC-Adresse überlassen werden.',
      ], table: {
        headers: ['Bestandteil', 'Bedeutung', 'Praxis'],
        rows: [
          ['Bridge Priority', 'Administrativ beeinflussbarer Prioritätsanteil', 'Niedrigerer Wert wird bevorzugt.'],
          ['Extended System ID', 'Kennzeichnet VLAN beziehungsweise Instanz im Prioritätsfeld', 'Reduziert den frei konfigurierbaren Prioritätsanteil.'],
          ['MAC-Adresse', 'Eindeutiger Tie-Breaker im Bridge Identifier', 'Bei gleicher Priorität entscheidet die kleinere Adresse.'],
          ['Root Bridge ID', 'Kleinster verglichener Bridge Identifier', 'Wird durch BPDUs im gesamten Baum bekannt gemacht.'],
        ],
      } },
      { heading: 'Pfadkosten statt Anzahl der Switches', paragraphs: [
        'Jeder STP-Port besitzt eine Pfadkostenangabe. Der Root Path Cost eines Switches ist die Summe der Kosten entlang seines besten Weges zur Root Bridge. Ein schneller Link erhält gewöhnlich niedrigere Kosten als ein langsamer Link. Die Zahl der durchlaufenen Switches ist kein eigenständiger zweiter Faktor; sie wirkt nur indirekt, weil jeder verwendete Link Kosten zur Summe beiträgt.',
        'Ältere Geräte und Unterlagen verwenden kurze Kostenwerte, die für hohe Datenraten kaum Abstufungen erlauben. Die lange Kostenmethode stellt einen deutlich größeren Wertebereich bereit. In einem Netz muss die verwendete Methode konsistent geplant werden; administrativ gesetzte Kosten können den automatisch aus der Linkrate abgeleiteten Wert ersetzen.',
      ], table: {
        headers: ['Linkrate', 'Ältere kurze Methode', 'Lange Methode'],
        rows: [
          ['10 Mbit/s', '100', '2.000.000'],
          ['100 Mbit/s', '19', '200.000'],
          ['1 Gbit/s', '4', '20.000'],
          ['10 Gbit/s', '2', '2.000'],
          ['100 Gbit/s', 'nicht sinnvoll abgestuft', '200'],
          ['1 Tbit/s', 'nicht sinnvoll abgestuft', '20'],
        ],
      }, bullets: ['Root Path Cost = Summe der Port-Pfadkosten bis zur Root Bridge.', 'Niedrigere Gesamtkosten werden bevorzugt.', 'Bei Gleichstand folgen weitere Tie-Breaker wie Bridge ID und Port ID.', 'Manuelle Werte müssen dokumentiert und auf allen beteiligten Geräten nachvollziehbar sein.'] },
      { heading: 'Portrollen und Portzustände', paragraphs: [
        'Die Portrolle beschreibt die Aufgabe eines Ports im berechneten Baum. Der Root Port ist auf jedem Nicht-Root-Switch der beste Port in Richtung Root. Der Designated Port ist auf einem Segment der Port, der den besten Weg zur Root anbietet. Ein Alternate Port hält einen alternativen Weg bereit; ein Backup Port ist ein Sonderfall für einen alternativen Port desselben Switches am selben gemeinsamen Segment.',
        'RSTP fasst das Weiterleitungsverhalten in drei Zustände: Discarding, Learning und Forwarding. Discarding leitet keine Nutzframes weiter und lernt keine Quell-MAC-Adressen. Learning lernt MAC-Adressen, leitet aber noch keine Nutzframes weiter. Forwarding lernt und leitet. Klassisches STP verwendete zusätzlich die getrennten Zustände Blocking und Listening sowie Disabled.',
      ], table: {
        headers: ['Rolle / Zustand', 'Bedeutung'],
        rows: [
          ['Root Port', 'Bester Port eines Nicht-Root-Switches in Richtung Root Bridge'],
          ['Designated Port', 'Bester weiterleitender Port für ein Segment'],
          ['Alternate Port', 'Alternativer Weg zur Root; normalerweise Discarding'],
          ['Backup Port', 'Alternativer Port desselben Switches zu einem gemeinsamen Segment'],
          ['Discarding', 'Keine Nutzdatenweiterleitung und kein MAC-Lernen'],
          ['Learning', 'MAC-Lernen, aber noch keine Nutzdatenweiterleitung'],
          ['Forwarding', 'MAC-Lernen und Nutzdatenweiterleitung'],
        ],
      } },
      { heading: 'BPDUs und die Entscheidungsreihenfolge', paragraphs: [
        'BPDUs transportieren die Informationen, mit denen Bridges ihre Sicht auf den Baum vergleichen. Eine bessere BPDU enthält einen übergeordneten Prioritätsvektor. Vereinfacht gewinnt zunächst die kleinere Root Bridge ID. Bei gleicher Root entscheidet der geringere Root Path Cost; danach folgen kleinere sendende Bridge ID und Port ID.',
        'Die Port ID enthält Port Priority und Port Number. Sie wird erst spät als Tie-Breaker benötigt. Eine IP-Adresse spielt bei Root-Wahl, Portrollen und Pfadkosten keine Rolle. BPDUs sind Layer-2-Steuerframes und werden von Bridges lokal verarbeitet statt wie gewöhnlicher Datenverkehr transparent durch den gesamten Baum geflutet zu werden.',
      ], table: {
        headers: ['Reihenfolge', 'Vergleich', 'Bevorzugt wird'],
        rows: [
          ['1', 'Root Bridge ID', 'kleinerer Wert'],
          ['2', 'Root Path Cost', 'kleinere Summe'],
          ['3', 'Sender Bridge ID', 'kleinerer Wert'],
          ['4', 'Sender Port ID', 'kleinerer Wert'],
          ['5', 'Empfangender Port', 'lokaler Tie-Breaker bei sonst gleichen Informationen'],
        ],
      } },
      { heading: 'STP, RSTP und MSTP', image: { src: '/images/network/stp/protocol-variants.svg', alt: 'Vergleich von klassischem STP, Rapid Spanning Tree und Multiple Spanning Tree', caption: 'RSTP beschleunigt die Rekonvergenz. MSTP ordnet mehrere VLANs wenigen berechneten Instanzen zu und kann dadurch unterschiedliche aktive Bäume bereitstellen.' }, paragraphs: [
        'Klassisches STP nach IEEE 802.1D arbeitet stark timerbasiert und kann nach Änderungen vergleichsweise lange bis zu einer stabilen Weiterleitung benötigen. Rapid Spanning Tree, ursprünglich IEEE 802.1w und heute in IEEE 802.1Q enthalten, ergänzt explizite Portrollen sowie schnelle Proposal-/Agreement-Verfahren auf Punkt-zu-Punkt-Links.',
        'Multiple Spanning Tree, ursprünglich IEEE 802.1s und ebenfalls in IEEE 802.1Q integriert, kann VLANs mehreren MST-Instanzen zuordnen. Switches einer MST-Region müssen unter anderem Region Name, Revision und VLAN-zu-Instanz-Zuordnung konsistent konfigurieren. MSTP ist nicht einfach „ein STP pro VLAN“, sondern bündelt VLANs in planbare Instanzen.',
      ], table: {
        headers: ['Variante', 'Kennzeichen', 'Einordnung'],
        rows: [
          ['STP', 'Klassische Portzustände und timerbasierte Konvergenz', 'Historische Basis und Kompatibilität'],
          ['RSTP', 'Schnellere Rollen- und Zustandsübergänge', 'Sinnvolle Grundlage für moderne einfache Layer-2-Netze'],
          ['MSTP', 'Mehrere VLANs werden MST-Instanzen zugeordnet.', 'Skalierbare mehrere aktive Bäume bei konsistenter Region'],
          ['Herstellervarianten', 'Beispielsweise Instanzen je VLAN', 'Bezeichnungen und Interoperabilität herstellerspezifisch prüfen'],
        ],
      } },
      { heading: 'Was bei einem Linkausfall geschieht', image: { src: '/images/network/stp/failover.svg', alt: 'Ein aktiver Link fällt aus und ein zuvor blockierter Alternate Port wechselt nach Neuberechnung in den Forwarding-Zustand', caption: 'Der redundante Link wird nicht gleichzeitig mit dem primären Pfad genutzt. Nach Erkennung und Neuberechnung kann RSTP den Alternate Port zum neuen aktiven Weg machen.' }, paragraphs: [
        'Fällt ein aktiver Link aus, erkennt der betroffene Switch die Änderung unmittelbar über den Linkstatus oder später durch ausbleibende Protokollinformationen. Ein geeigneter Alternate Port kann bei RSTP rasch die Root-Port-Rolle übernehmen. Die genaue Unterbrechungsdauer hängt von Topologie, Linkerkennung, Protokollvariante, Porttyp und Konfiguration ab.',
        'Spanning Tree verteilt einzelne Datenströme nicht automatisch über alle redundanten Links. Ein blockierter Link ist eine Bereitschaftsverbindung für den betreffenden Baum. Sollen mehrere physische Links gemeinsam aktiv sein, werden sie gewöhnlich konsistent als Link Aggregation gebündelt oder es wird eine andere dafür vorgesehene Netzarchitektur eingesetzt.',
      ] },
      { heading: 'Edge Ports und Schutzmechanismen', paragraphs: [
        'Ports zu Endgeräten können als Edge Ports gekennzeichnet werden und schneller in Forwarding wechseln, weil dort keine weitere Bridge erwartet wird. Diese Annahme muss stimmen. Wird an einem Edge Port dennoch eine Bridge angeschlossen, kann ohne Schutz eine Schleife entstehen. Herstellernamen wie PortFast bezeichnen entsprechende Umsetzungen.',
        'Schutzfunktionen reagieren auf unerwartete BPDUs oder ausbleibende Protokollinformationen. Die konkreten Namen und Aktionen unterscheiden sich zwischen Plattformen. Häufige Konzepte sind BPDU Guard für Endgeräteports, Root Guard gegen eine unerwünschte Root und Loop Guard gegen bestimmte unidirektionale Fehlerzustände. Sie ersetzen keine saubere Topologieplanung.',
      ], table: {
        headers: ['Funktion', 'Zweck', 'Typischer Einsatz'],
        rows: [
          ['Edge Port', 'Schneller Übergang für echte Endgeräteanschlüsse', 'Client, Server, Drucker ohne nachgelagerte Bridge'],
          ['BPDU Guard', 'Port bei unerwarteter BPDU schützen beziehungsweise abschalten', 'Edge-/Access-Port'],
          ['Root Guard', 'Verhindern, dass über einen Port eine bessere Root angeboten wird', 'Grenze zu einem nachgeordneten Netzbereich'],
          ['Loop Guard', 'Bestimmte Ports bei ausbleibenden BPDUs nicht fälschlich freigeben', 'Redundante Switch-Verbindungen'],
        ],
      } },
      { heading: 'Spanning Tree systematisch prüfen', table: {
        headers: ['Prüfschritt', 'Kontrolle'],
        rows: [
          ['1. Instanz und VLAN', 'Welcher Baum ist für das betroffene VLAN zuständig?'],
          ['2. Root Bridge', 'Ist die gewünschte Bridge Root und ist ihre Priorität dokumentiert?'],
          ['3. Root Path Cost', 'Welcher Pfad wird gewählt und sind automatische oder manuelle Kosten aktiv?'],
          ['4. Portrollen', 'Welche Ports sind Root, Designated oder Alternate?'],
          ['5. Portzustände', 'Welche Ports sind Discarding, Learning oder Forwarding?'],
          ['6. Änderungen', 'Gab es Topology Changes, MAC-Flapping oder Linkwechsel?'],
          ['7. Schutz', 'Sind Edge-, BPDU-, Root- und Loop-Schutz passend gesetzt?'],
          ['8. Redundanztest', 'Funktioniert ein geplanter Ausfall ohne Schleife und innerhalb der geforderten Zeit?'],
        ],
      } },
    ],
    notes: [
      'Die Bridge ID wird korrekt als acht Byte aus Prioritätsanteilen und MAC-Adresse statt als reine 16-Bit-ID erklärt.',
      'Root Path Cost wird als Summe der Portkosten und nicht zusätzlich anhand einer pauschalen Switchanzahl berechnet.',
      'Die ältere kurze Kostentabelle wird durch die für hohe Datenraten geeignete lange Kostenmethode ergänzt.',
      'Root Port, Designated Port, Alternate Port und Backup Port sowie die RSTP-Zustände werden getrennt erklärt.',
      'Die BPDU-Entscheidungsreihenfolge wird mit ihren Tie-Breakern dargestellt; IP-Adressen werden ausgeschlossen.',
      'STP, RSTP und MSTP werden nach heutiger Standardstruktur und praktischer Bedeutung abgegrenzt.',
      'Edge Ports, Schutzmechanismen, Rekonvergenz und ein planbarer Redundanztest ergänzen den Betriebsbezug.',
    ],
    sources: [
      { label: 'IEEE SA: IEEE 802.1Q-2022 - Bridges und Bridged Networks', url: 'https://standards.ieee.org/ieee/802.1Q/10323/' },
      { label: 'IEEE 802.1: IEEE 802.1D-2004 - MAC Bridges und RSTP', url: 'https://www.ieee802.org/1/pages/802.1D-2003.html' },
      { label: 'IEEE 802.1: Rapid Spanning Tree Migration', url: 'https://www.ieee802.org/1/files/public/docs1999/rstp_migration04.pdf' },
      { label: 'IEEE 802.1: IEEE 802.1s - Multiple Spanning Trees', url: 'https://www.ieee802.org/1/pages/802.1s.html' },
      { label: 'IEEE 802.1: Spanning-Tree-MIB und aktuelle Verwaltungsobjekte', url: 'https://www.ieee802.org/1/files/public/MIBs/IEEE8021-SPANNING-TREE-MIB-202211080000Z.mib' },
    ],
  },
}
