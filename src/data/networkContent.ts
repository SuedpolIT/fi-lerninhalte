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
      'FDM, TDM und WDM wurden vollständig übernommen und um die aktuelle Einordnung von CWDM und DWDM ergänzt.',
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
      'Rechenzentrumsnetze und die Herstellerübersicht wurden vollständig übernommen und zeitgemäß eingeordnet.',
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
}
