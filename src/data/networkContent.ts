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
  '4-1-uebersicht-network-layer': {
    reviewedOn: '3. August 2026',
    intro: 'Die Vermittlungsschicht verbindet unterschiedliche IP-Netze zu einem gemeinsamen Kommunikationsweg. Sie verwendet logische Adressen, wählt für jedes Paket einen nächsten Übertragungsschritt und begrenzt seine Lebensdauer im Netz. Router arbeiten dabei abschnittsweise: Sie entfernen den empfangenen Layer-2-Frame, prüfen das IP-Paket und kapseln es für den nächsten Link neu. IP stellt grundsätzlich einen verbindungslosen Best-Effort-Dienst bereit; zuverlässige Ende-zu-Ende-Übertragung ist Aufgabe höherer Schichten.',
    sections: [
      { heading: 'Schicht 3 zwischen lokalem Link und Ende-zu-Ende-Transport', image: { src: '/images/network/network-layer/schicht-3-position.svg', alt: 'Vermittlungsschicht zwischen Transportschicht und Sicherungsschicht mit Segment, IP-Paket und Frame', caption: 'Die Transportschicht liefert ihre Daten an IP. Für jeden einzelnen Link wird das IP-Paket in einen passenden Layer-2-Frame gekapselt.' }, paragraphs: [
        'Die Protokolldateneinheit der Vermittlungsschicht wird Paket beziehungsweise bei IP auch Datagramm genannt. Sie enthält unter anderem logische Quell- und Zieladressen. Anders als eine MAC-Adresse gilt eine IP-Adresse nicht nur auf einem einzelnen Ethernet-Link, sondern ermöglicht die hierarchische Einordnung in Netze und Präfixe.',
        'Ein Endsystem erzeugt und empfängt IP-Pakete. Ein Router leitet Pakete zwischen Netzen weiter. Dabei bleibt das eigentliche IP-Ziel grundsätzlich gleich, während sich die lokale Layer-2-Kapselung an jedem Link ändert. Transportprotokolle wie TCP und UDP liegen oberhalb von IP und werden in Kapitel 5 behandelt.',
      ], table: {
        headers: ['Ebene', 'Dateneinheit', 'Adressierung und Aufgabe'],
        rows: [
          ['Schicht 4 - Transport', 'TCP-Segment / UDP-Datagramm', 'Ports und Kommunikation zwischen Anwendungen'],
          ['Schicht 3 - Vermittlung', 'IP-Paket / IP-Datagramm', 'Logische Adressen und Weiterleitung zwischen Netzen'],
          ['Schicht 2 - Sicherung', 'Frame', 'Lokale Zustellung auf dem jeweiligen Link'],
          ['Schicht 1 - Bitübertragung', 'Bits / Symbole', 'Übertragung als elektrisches, optisches oder Funksignal'],
        ],
      } },
      { heading: 'Kernaufgaben der Vermittlungsschicht', paragraphs: [
        'Schicht 3 schafft eine gemeinsame, medienunabhängige Adressierungs- und Weiterleitungsebene. Ein IP-Paket kann nacheinander über Ethernet, WLAN, Glasfaser- oder Provider-Links transportiert werden, ohne dass IP jedes physische Medium selbst beschreiben muss.',
      ], table: {
        headers: ['Aufgabe', 'Bedeutung in der Praxis'],
        rows: [
          ['Logische Adressierung', 'Quell- und Zielsystem über IPv4- oder IPv6-Adresse sowie Netzpräfix einordnen'],
          ['Lokale oder entfernte Zustellung', 'Entscheiden, ob das Ziel direkt erreichbar ist oder ein Router als Next Hop benötigt wird'],
          ['Forwarding', 'Ein einzelnes Paket anhand der Weiterleitungstabelle zum passenden Ausgang weitergeben'],
          ['Routing', 'Wege und Präfixe statisch oder mit Routingprotokollen ermitteln und in Tabellen bereitstellen'],
          ['Lebensdauer begrenzen', 'TTL bei IPv4 beziehungsweise Hop Limit bei IPv6 an jedem Router vermindern'],
          ['Paketgröße behandeln', 'MTU des nächsten Links beachten und zu große Pakete abhängig von IP-Version und Kennzeichnung behandeln'],
          ['Steuer- und Fehlermeldungen', 'Mit ICMP beispielsweise Nichterreichbarkeit, Zeitüberschreitung oder Paketgrößenprobleme melden'],
          ['Verkehrskennzeichnung', 'Felder wie DSCP und ECN für priorisierte Behandlung beziehungsweise Überlastungssignale bereitstellen'],
        ],
      } },
      { heading: 'Ein IP-Paket über mehrere Netze', image: { src: '/images/network/network-layer/paketweg-router.svg', alt: 'Ein IP-Paket läuft von Client A über zwei Router zu Server B; die IP-Adressen bleiben erhalten und die Link-Layer-Adressen wechseln an jedem Abschnitt', caption: 'Jeder Router erzeugt für den nächsten Link einen neuen Frame. Quell- und Ziel-IP bleiben ohne Adressumsetzung gleich; TTL beziehungsweise Hop Limit sinkt an jedem Router.' }, paragraphs: [
        'Der sendende Host vergleicht die Zieladresse mit seinem eigenen Netzpräfix. Befindet sich das Ziel nicht im direkt angeschlossenen Netz, sendet er den Frame an den auf diesem Link erreichbaren Next Hop - gewöhnlich das Default Gateway. Das IP-Paket bleibt als Nutzlast im Frame erhalten.',
        'Der Router entfernt die empfangene Link-Layer-Kapselung, prüft den IP-Header und sucht den nächsten Weg. Vor dem Weiterleiten vermindert er TTL beziehungsweise Hop Limit. Danach ermittelt er die für den Ausgangslink benötigte lokale Zieladresse und erzeugt einen neuen Frame. Ein Router übersetzt dabei nicht allgemein ein Protokoll in ein anderes; Funktionen wie NAT oder Tunnel sind zusätzliche, getrennt zu betrachtende Mechanismen.',
      ], bullets: [
        'IP-Quell- und Zieladresse beschreiben die Ende-zu-Ende-Kommunikation und bleiben bei normalem Routing erhalten.',
        'MAC- oder andere Link-Layer-Adressen gelten nur für den jeweiligen Übertragungsabschnitt.',
        'TTL beziehungsweise Hop Limit verhindert, dass ein Paket bei einer Routing-Schleife unbegrenzt weiterläuft.',
        'Jeder Link kann eine andere MTU und eine andere Sicherungsschicht verwenden.',
      ] },
      { heading: 'Forwarding und Routing sind nicht dasselbe', image: { src: '/images/network/network-layer/forwarding-routing.svg', alt: 'Routing stellt Präfixwege bereit, während Forwarding für ein Zielpräfix den spezifischsten passenden Eintrag und den nächsten Hop auswählt', caption: 'Routing füllt die Wissensbasis. Forwarding nutzt sie für jedes Paket und bevorzugt den längsten passenden Präfixeintrag.' }, paragraphs: [
        'Forwarding bezeichnet die unmittelbare Entscheidung für ein empfangenes Paket. Der Router vergleicht die Zieladresse mit seinen Präfixeinträgen und verwendet normalerweise den spezifischsten passenden Eintrag - den Longest Prefix Match. Fehlt ein genauerer Weg, kann eine Default Route verwendet werden. Ohne passenden Eintrag wird das Paket verworfen und gegebenenfalls eine ICMP-Meldung erzeugt.',
        'Routing bezeichnet dagegen das Ermitteln und Verwalten von Wegen. Direkt angeschlossene Netze entstehen durch die Interface-Konfiguration. Statische Routen werden administrativ festgelegt. Dynamische Routingprotokolle tauschen Erreichbarkeitsinformationen aus und können auf Topologieänderungen reagieren. Die Auswahl zwischen mehreren angebotenen Wegen hängt von Protokoll, Metrik und administrativer Richtlinie ab; eine ausführliche Behandlung folgt in 4.7.',
      ], table: {
        headers: ['Begriff', 'Zeitpunkt', 'Ergebnis'],
        rows: [
          ['Routing', 'Beim Aufbau und bei Änderungen der Netzsicht', 'Geeignete Präfixwege werden ermittelt und in die Routinginformation übernommen.'],
          ['Forwarding', 'Für jedes zu verarbeitende Paket', 'Ausgang, Next Hop und weitere Behandlung werden festgelegt.'],
          ['Statische Route', 'Nach administrativer Konfiguration', 'Vorhersehbarer Weg; reagiert nicht selbstständig auf jede Topologieänderung.'],
          ['Dynamische Route', 'Nach Austausch durch ein Routingprotokoll', 'Kann nach Neuberechnung an eine geänderte Erreichbarkeit angepasst werden.'],
        ],
      } },
      { heading: 'IP arbeitet verbindungslos und nach dem Best-Effort-Prinzip', paragraphs: [
        'IPv4 und IPv6 bauen vor dem Senden gewöhnlicher Pakete keine virtuelle Verbindung durch alle Router auf. Jedes Paket wird anhand des aktuell verfügbaren Zustands weitergeleitet. Aufeinanderfolgende Pakete können deshalb grundsätzlich unterschiedliche Wege nehmen.',
        'Best Effort bedeutet, dass IP keine Garantie für Zustellung, Reihenfolge, Verzögerung oder Bandbreite gibt. Pakete können bei Fehlern, fehlenden Routen, abgelaufener Lebensdauer, Filterregeln oder Überlastung verworfen werden. Zuverlässigkeit, Wiederholung und Ende-zu-Ende-Flusskontrolle werden bei Bedarf von höheren Schichten oder der Anwendung bereitgestellt.',
      ], table: {
        headers: ['Funktion', 'Schicht 3 stellt sie bereit?', 'Einordnung'],
        rows: [
          ['Adressierung und Weiterleitung zwischen Netzen', 'Ja', 'Kernaufgabe von IPv4 und IPv6'],
          ['Garantierte Zustellung und Reihenfolge', 'Nein', 'Kann beispielsweise TCP oberhalb von IP bereitstellen.'],
          ['Ende-zu-Ende-Flusskontrolle', 'Nein', 'Nicht mit DSCP, ECN, Queuing oder lokaler Link-Flusskontrolle verwechseln.'],
          ['Allgemeine Protokollübersetzung', 'Nein', 'NAT, Proxy, Gateway oder Tunnel sind zusätzliche Funktionen mit eigenem Zweck.'],
          ['Abrechnung von Verbindungsdauer oder Tarifen', 'Nein', 'Provider können Verkehr messen und abrechnen; dies ist keine Grundfunktion des IP-Forwardings.'],
        ],
      } },
      { heading: 'MTU, Fragmentierung und Path MTU Discovery', image: { src: '/images/network/network-layer/mtu-fragmentierung.svg', alt: 'Vergleich: Ein zu großes IPv4-Paket kann abhängig vom DF-Bit fragmentiert werden, bei IPv6 meldet der Router Packet Too Big und nur der Sender passt die Paketgröße an', caption: 'IPv4 und IPv6 behandeln zu große Pakete unterschiedlich. Heute sollte der Sender eine für den gesamten Pfad geeignete Paketgröße ermitteln.' }, paragraphs: [
        'Die Maximum Transmission Unit, MTU, begrenzt die Größe des IP-Pakets, das ein Link ohne Zerlegung transportieren kann. Ist ein Paket für den nächsten Link zu groß, muss es kleiner gesendet, fragmentiert oder verworfen werden. Fragmentierung erhöht Aufwand und Fehleranfälligkeit, weil der Verlust eines Fragments das gesamte ursprüngliche Paket unbrauchbar machen kann.',
        'Bei IPv4 kann ein Router ein Paket fragmentieren, sofern das Don\'t-Fragment-Bit dies nicht verbietet. Ist DF gesetzt, verwirft der Router das Paket und sollte eine passende ICMP-Meldung senden. Bei IPv6 fragmentieren Router grundsätzlich nicht; sie senden ICMPv6 Packet Too Big zurück. Nur der IPv6-Quellknoten darf bei Bedarf einen Fragment-Header verwenden. Path MTU Discovery beziehungsweise Packetization Layer PMTUD hilft dem Sender, eine geeignete Größe zu bestimmen.',
      ], table: {
        headers: ['Eigenschaft', 'IPv4', 'IPv6'],
        rows: [
          ['Fragmentierung durch Router', 'Möglich, wenn DF nicht gesetzt ist', 'Nicht zulässig'],
          ['Rückmeldung bei zu großem Paket', 'ICMP Destination Unreachable - Fragmentation Needed', 'ICMPv6 Packet Too Big'],
          ['Fragmentierung durch Sender', 'Möglich', 'Möglich über Fragment Extension Header'],
          ['Empfohlene Praxis', 'Passende Path MTU ermitteln und Routerfragmentierung vermeiden', 'Path MTU ermitteln; Paketgröße am Sender anpassen'],
        ],
      } },
      { heading: 'Protokolle und Hilfsfunktionen einordnen', table: {
        headers: ['Protokoll / Funktion', 'Aufgabe', 'Heutige Einordnung'],
        rows: [
          ['IPv4', 'Verbindungslose Paketübertragung mit 32-Bit-Adressen', 'Weiterhin sehr verbreitet; Adressaufbau und Subnetting folgen in 4.2.'],
          ['IPv6', 'Verbindungslose Paketübertragung mit 128-Bit-Adressen', 'Aktueller Internetstandard neben IPv4; Details folgen in 4.3.'],
          ['ICMP / ICMPv6', 'Steuer-, Fehler- und Diagnosemeldungen', 'Für korrekten Betrieb wichtig; nicht pauschal vollständig blockieren.'],
          ['ARP', 'IPv4-Adresse auf lokale Link-Layer-Adresse abbilden', 'Wirkt an der Grenze zwischen Schicht 2 und 3; ausführlich in 4.5.'],
          ['Neighbor Discovery', 'IPv6-Nachbarschaft, Routererkennung und weitere lokale Funktionen', 'Basiert auf ICMPv6 und übernimmt unter anderem die Rolle von ARP.'],
          ['IPsec', 'Authentisierung und/oder Verschlüsselung von IP-Verkehr', 'Optionaler Sicherheitsmechanismus auf der Internetebene; Einsatz und Betriebsart müssen geplant werden.'],
          ['IPX', 'Historische verbindungslose Paketvermittlung in Novell-NetWare-Netzen', 'Legacy-Protokoll; für neue IP-Netze nicht mehr relevant.'],
        ],
      } },
      { heading: 'Fehlersuche auf Schicht 3', paragraphs: [
        'Die Prüfung beginnt beim betroffenen Host und folgt dem tatsächlichen Paketweg. Ein erfolgreicher Linktest beweist nur die lokale physische Verbindung. Umgekehrt ist ein fehlgeschlagener Ping kein eindeutiger Beweis für fehlende Erreichbarkeit, weil ICMP gefiltert oder am Ziel deaktiviert sein kann.',
      ], table: {
        headers: ['Prüfschritt', 'Leitfrage'],
        rows: [
          ['1. Lokale Konfiguration', 'Sind IP-Adresse, Präfixlänge, Default Gateway und gegebenenfalls DNS plausibel?'],
          ['2. Direktes Netz', 'Ist ein Ziel im eigenen Präfix direkt erreichbar und funktioniert die lokale Nachbarschaftsauflösung?'],
          ['3. Gateway', 'Ist der konfigurierte Router auf dem lokalen Link erreichbar?'],
          ['4. Routingtabelle', 'Existiert ein passender, aktiver Präfixeintrag und welcher Next Hop wird gewählt?'],
          ['5. Paketweg', 'An welchem Hop endet die Weiterleitung und gibt es ICMP-Fehlermeldungen?'],
          ['6. MTU', 'Scheitern nur große Pakete oder Protokolle wegen unterdrückter Packet-Too-Big-Meldungen?'],
          ['7. Richtlinien', 'Verwirft eine Firewall, ACL, NAT-Regel oder Sicherheitsrichtlinie den Verkehr?'],
          ['8. Rückweg', 'Existiert auch für die Antwort ein gültiger Weg zum ursprünglichen Sender?'],
        ],
      }, bullets: ['Hilfsmittel abhängig vom Betriebssystem: Adress- und Routentabelle anzeigen, Nachbartabelle prüfen, ping, traceroute beziehungsweise tracert sowie Paketmitschnitt.', 'Messpunkt und Richtung dokumentieren: Ein Paket kann den Hinweg passieren und am Rückweg scheitern.', 'ICMP-Meldungen, Interface-Zähler und Routingzustand gemeinsam auswerten.'] },
    ],
    notes: [
      'IP wird als verbindungsloser Best-Effort-Dienst ohne virtuelle Ende-zu-Ende-Verbindung eingeordnet.',
      'Forwarding eines einzelnen Pakets und Routing als Aufbau der Wegkenntnis werden klar getrennt.',
      'Die Layer-2-Kapselung wechselt pro Link, während die IP-Endpunkte bei normalem Routing erhalten bleiben.',
      'Ende-zu-Ende-Flusskontrolle, garantierte Zustellung und Abrechnung werden nicht als Kernfunktionen der Vermittlungsschicht dargestellt.',
      'IPv4- und IPv6-Fragmentierung werden nach ihren unterschiedlichen heutigen Regeln erklärt.',
      'IPv4, IPv6, ICMP, Neighbor Discovery und IPsec ergänzen die historische Einordnung von IPX.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 791 - Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc791.html' },
      { label: 'RFC Editor: RFC 1812 - Requirements for IPv4 Routers', url: 'https://www.rfc-editor.org/rfc/rfc1812.html' },
      { label: 'RFC Editor: RFC 8200 - Internet Protocol, Version 6', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'RFC Editor: RFC 8201 - Path MTU Discovery for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8201.html' },
      { label: 'RFC Editor: RFC 4443 - ICMPv6', url: 'https://www.rfc-editor.org/rfc/rfc4443.html' },
      { label: 'RFC Editor: RFC 8900 - IP Fragmentation Considered Fragile', url: 'https://www.rfc-editor.org/rfc/rfc8900.html' },
    ],
  },
  '4-2-ipv4-aufbau-subnetting': {
    reviewedOn: '3. August 2026',
    intro: 'Eine IPv4-Adresse besteht aus 32 Bit und wird üblicherweise als vier dezimale Oktette geschrieben. Erst die Präfixlänge legt fest, welche Bits das Netz und welche Bits die Adressen innerhalb dieses Netzes beschreiben. Subnetting teilt einen zusammenhängenden Adressblock in kleinere, präzise planbare Präfixe. Diese Lernseite führt von der Binärdarstellung über CIDR und Subnetzmasken bis zur vollständigen Berechnung von Netzadresse, Broadcast und nutzbarem Adressbereich.',
    sections: [
      { heading: 'Eine IPv4-Adresse besteht aus 32 Bit', image: { src: '/images/network/ipv4-subnetting/ipv4-binaer.svg', alt: 'Die IPv4-Adresse 192.168.178.1 wird in vier Oktette und ihre 32 Binärstellen zerlegt', caption: 'Jedes Oktett enthält acht Bit mit den Stellenwerten 128 bis 1. Die Punkte gehören nur zur lesbaren Dezimalschreibweise.' }, paragraphs: [
        'IPv4 verwendet einen 32 Bit großen Adressraum. Die gebräuchliche Dotted-Decimal-Schreibweise teilt diese 32 Bit in vier Oktette zu je acht Bit. Ein Oktett kann binär Werte von 00000000 bis 11111111 und damit dezimal Werte von 0 bis 255 darstellen.',
        'Die Adresse allein verrät noch nicht zuverlässig, wo der Netzanteil endet. Dafür wird eine Präfixlänge von /0 bis /32 beziehungsweise eine gleichwertige Subnetzmaske benötigt. 192.168.178.1/24 und 192.168.178.1/27 enthalten dieselbe Adresse, gehören aber zu unterschiedlich großen Netzen.',
      ], table: {
        headers: ['Oktett', 'Binär', 'Dezimal'],
        rows: [
          ['1', '11000000', '192'],
          ['2', '10101000', '168'],
          ['3', '10110010', '178'],
          ['4', '00000001', '1'],
        ],
      } },
      { heading: 'Binär und dezimal sicher umrechnen', paragraphs: [
        'In einem Oktett besitzen die Bitstellen von links nach rechts die Werte 128, 64, 32, 16, 8, 4, 2 und 1. Ein gesetztes Bit trägt seinen Stellenwert zur Summe bei. Für 11000000 werden 128 und 64 addiert; das Ergebnis ist 192. Für 10110010 ergeben 128 + 32 + 16 + 2 den Wert 178.',
        'Für die Rückrichtung wird eine Dezimalzahl in passende Stellenwerte zerlegt. Bei 137 wird zunächst 128 verwendet, Rest 9. Danach passen 8 und 1. Das Binärmuster lautet deshalb 10001001. Führende Nullen müssen innerhalb eines Oktetts mitgeschrieben werden.',
      ], table: {
        headers: ['Stellenwert', '128', '64', '32', '16', '8', '4', '2', '1'],
        rows: [
          ['Bitmuster für 137', '1', '0', '0', '0', '1', '0', '0', '1'],
          ['Beitrag', '128', '0', '0', '0', '8', '0', '0', '1'],
        ],
      }, bullets: ['Kontrolle: Die Summe aller acht Stellenwerte ist 255.', 'Jedes Oktett immer mit acht Bit darstellen.', 'Binärgruppen und Dezimaloktette in derselben Reihenfolge von links nach rechts lesen.'] },
      { heading: 'Präfix, Netzanteil und Hostanteil', image: { src: '/images/network/ipv4-subnetting/praefix-hostanteil.svg', alt: 'Die Adresse 10.213.137.24 mit Präfix /27 wird in 27 Netzbits und 5 Hostbits aufgeteilt', caption: 'Bei /27 gehören 27 Bit zum Präfix. Die verbleibenden fünf Hostbits ergeben 32 Adressen pro Subnetz.' }, paragraphs: [
        'Die Zahl hinter dem Schrägstrich gibt die Anzahl der von links beginnenden Netzbits an. Bei /27 sind die ersten 27 Bit Netzanteil und die letzten 5 Bit Hostanteil. Die entsprechende Subnetzmaske enthält deshalb 27 Einsen gefolgt von 5 Nullen: 255.255.255.224.',
        'Eine gültige Subnetzmaske besteht aus einem zusammenhängenden Block von Einsen und danach einem zusammenhängenden Block von Nullen. Eine Maske wie 255.0.255.0 ist keine gewöhnliche CIDR-Subnetzmaske, weil ihre gesetzten Bits nicht zusammenhängend sind.',
      ], table: {
        headers: ['Größe', 'Berechnung bei /27', 'Ergebnis'],
        rows: [
          ['Netzbits', 'Präfixlänge', '27'],
          ['Hostbits', '32 - 27', '5'],
          ['Adressen pro Block', '2 hoch 5', '32'],
          ['Maske', '27 Einsen, danach 5 Nullen', '255.255.255.224'],
        ],
      } },
      { heading: 'Netzklassen sind historische Orientierung', paragraphs: [
        'Frühe IPv4-Netze wurden anhand führender Bits in feste Klassen eingeteilt. Klasse A verwendete standardmäßig /8, Klasse B /16 und Klasse C /24. Das führte besonders bei mittelgroßen Organisationen zu großer Verschwendung: Ein Klasse-C-Netz war mit 254 nutzbaren Adressen oft zu klein, ein Klasse-B-Netz mit 65.534 nutzbaren Adressen viel zu groß.',
        'CIDR ersetzte diese starre Zuteilung in den 1990er-Jahren. Heute muss eine Präfixlänge ausdrücklich angegeben werden; aus dem ersten Oktett darf keine aktuelle Subnetzmaske abgeleitet werden. Die Klassen bleiben für historische Dokumentation und ältere Prüfungsbegriffe relevant.',
      ], table: {
        headers: ['Historische Klasse', 'Adressbereich nach führenden Bits', 'Standardmaske', 'Heutige Einordnung'],
        rows: [
          ['A', '0.0.0.0 bis 127.255.255.255', '/8 - 255.0.0.0', 'Historisch; 0.0.0.0/8 und 127.0.0.0/8 besitzen Sonderrollen.'],
          ['B', '128.0.0.0 bis 191.255.255.255', '/16 - 255.255.0.0', 'Historisch; keine heutige automatische Maskenableitung.'],
          ['C', '192.0.0.0 bis 223.255.255.255', '/24 - 255.255.255.0', 'Historisch; /24 ist nur eine mögliche Präfixlänge.'],
          ['D', '224.0.0.0 bis 239.255.255.255', 'keine Hostnetzklasse', 'IPv4-Multicast; Vertiefung in 4.4.'],
          ['E', '240.0.0.0 bis 255.255.255.255', 'keine Hostnetzklasse', 'Sonder- beziehungsweise reservierter Bereich; einzelne Werte besitzen eigene Bedeutung.'],
        ],
      } },
      { heading: 'CIDR-Größen und nutzbare Adressen', paragraphs: [
        'Ein Präfix /n enthält 32 - n Hostbits und damit insgesamt 2 hoch (32 - n) Adressen. In einem üblichen IPv4-Subnetz mit Broadcast werden die vollständig auf null gesetzten Hostbits als Netzadresse und die vollständig auf eins gesetzten Hostbits als Broadcastadresse reserviert. Für Präfixe bis /30 ergibt sich deshalb gewöhnlich: nutzbare Hostadressen = Gesamtadressen - 2.',
        'Die pauschale Subtraktion von zwei gilt nicht für jeden Präfix. Ein /31 kann nach RFC 3021 zwei Endpunkte einer Punkt-zu-Punkt-Verbindung adressieren, ohne Netz- und Broadcastadresse zu verschwenden. Ein /32 bezeichnet genau eine einzelne Adresse beziehungsweise Hostroute.',
      ], table: {
        headers: ['Präfix', 'Subnetzmaske', 'Adressen', 'Typisch nutzbar'],
        rows: [
          ['/16', '255.255.0.0', '65.536', '65.534'],
          ['/20', '255.255.240.0', '4.096', '4.094'],
          ['/22', '255.255.252.0', '1.024', '1.022'],
          ['/23', '255.255.254.0', '512', '510'],
          ['/24', '255.255.255.0', '256', '254'],
          ['/25', '255.255.255.128', '128', '126'],
          ['/26', '255.255.255.192', '64', '62'],
          ['/27', '255.255.255.224', '32', '30'],
          ['/28', '255.255.255.240', '16', '14'],
          ['/29', '255.255.255.248', '8', '6'],
          ['/30', '255.255.255.252', '4', '2'],
          ['/31', '255.255.255.254', '2', '2 auf geeigneter Punkt-zu-Punkt-Verbindung'],
          ['/32', '255.255.255.255', '1', '1 einzelne Adresse / Hostroute'],
        ],
      } },
      { heading: 'Private und besondere IPv4-Bereiche', paragraphs: [
        'Nicht jede syntaktisch gültige IPv4-Adresse ist eine weltweit routbare Unicastadresse. RFC 1918 reserviert drei Bereiche für private Netze. Darüber hinaus führt IANA weitere Sonderbereiche mit jeweils genau festgelegtem Zweck. Eine private Adresse ist nicht automatisch sicher; Filterung, Segmentierung und Zugriffskontrolle bleiben erforderlich.',
      ], table: {
        headers: ['Präfix', 'Zweck', 'Wichtige Einordnung'],
        rows: [
          ['10.0.0.0/8', 'Private Netze', 'Nicht im öffentlichen Internet geroutet'],
          ['172.16.0.0/12', 'Private Netze', 'Umfasst 172.16.0.0 bis 172.31.255.255'],
          ['192.168.0.0/16', 'Private Netze', 'Häufig in Heim- und Unternehmensnetzen'],
          ['127.0.0.0/8', 'Loopback', 'Bezeichnet das lokale System; 127.0.0.1 ist das bekannteste Beispiel.'],
          ['169.254.0.0/16', 'Link Local', 'Automatische lokale Adressierung; nicht durch Router weiterleiten'],
          ['100.64.0.0/10', 'Shared Address Space', 'Für Carrier-Grade NAT zwischen Provider und Teilnehmer'],
          ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Dokumentation', 'Für Beispiele und Dokumentation statt realer fremder Adressen'],
          ['224.0.0.0/4', 'Multicast', 'Keine gewöhnlichen Unicast-Hostadressen'],
          ['255.255.255.255/32', 'Limited Broadcast', 'Broadcast im lokalen Netz; nicht weiterleiten'],
        ],
      } },
      { heading: 'Subnetting in fünf Schritten', paragraphs: [
        'Eine zuverlässige Berechnung arbeitet mit Präfix und Blockgröße statt mit geratenen Netzklassen. Die Blockgröße im interessanten Oktett ergibt sich aus 256 minus dem Maskenwert dieses Oktetts. Bei /27 lautet das letzte Maskenoktett 224, also beträgt die Blockgröße 32. Die Netze beginnen bei 0, 32, 64, 96 und so weiter.',
      ], table: {
        headers: ['Schritt', 'Vorgehen'],
        rows: [
          ['1. Maske bestimmen', 'Präfix in 32 zusammenhängende Maskenbits und anschließend in Dezimaloktette umwandeln.'],
          ['2. Blockgröße bestimmen', 'Im ersten Maskenoktett ungleich 255 und 0: 256 - Maskenwert.'],
          ['3. Netzadresse finden', 'Den zur IP gehörenden Blockanfang bestimmen oder IP bitweise mit der Maske UND-verknüpfen.'],
          ['4. Broadcast bestimmen', 'Letzte Adresse unmittelbar vor dem nächsten Block; alle Hostbits auf 1 setzen.'],
          ['5. Hostbereich prüfen', 'Bei gewöhnlichen Broadcastnetzen erste Adresse = Netz + 1, letzte = Broadcast - 1.'],
        ],
      }, bullets: ['Netzadresse: IP-Adresse bitweise UND Subnetzmaske', 'Broadcast: Netzadresse mit allen Hostbits auf 1', 'Anzahl gleich großer Subnetze: 2 hoch zusätzlich verwendete Netzbits', 'Adressen je Subnetz: 2 hoch verbleibende Hostbits'] },
      { heading: 'Beispiel 1: 10.213.137.24/27', image: { src: '/images/network/ipv4-subnetting/subnetz-27.svg', alt: 'Der Adressblock 10.213.137.0 bis 10.213.137.31 mit Netzadresse, nutzbarem Hostbereich und Broadcast', caption: 'Die Adresse .24 liegt im ersten /27-Block von .0 bis .31. Netzadresse und Broadcast begrenzen den nutzbaren Bereich.' }, paragraphs: [
        'Ein /27 besitzt fünf Hostbits, 32 Adressen und die Maske 255.255.255.224. Die Blockgröße im vierten Oktett beträgt 256 - 224 = 32. Mögliche Blockanfänge sind 0, 32, 64, 96, 128, 160, 192 und 224. Der Wert 24 liegt im Block 0 bis 31.',
      ], table: {
        headers: ['Gesuchte Größe', 'Binär im letzten Oktett', 'Ergebnis'],
        rows: [
          ['IP-Adresse', '00011000', '10.213.137.24'],
          ['Subnetzmaske', '11100000', '255.255.255.224'],
          ['Netzadresse', '00000000', '10.213.137.0'],
          ['Erste nutzbare Adresse', '00000001', '10.213.137.1'],
          ['Letzte nutzbare Adresse', '00011110', '10.213.137.30'],
          ['Broadcast', '00011111', '10.213.137.31'],
        ],
      } },
      { heading: 'Beispiel 2: 193.122.199.55/17', paragraphs: [
        'Ein /17 besitzt 15 Hostbits, 32.768 Adressen und die Maske 255.255.128.0. Das interessante Oktett ist das dritte. Seine Blockgröße beträgt 256 - 128 = 128; mögliche Blöcke beginnen dort bei 0 und 128. Das dritte IP-Oktett 199 liegt im Block 128 bis 255.',
      ], table: {
        headers: ['Gesuchte Größe', 'Ergebnis'],
        rows: [
          ['IP-Adresse', '193.122.199.55/17'],
          ['Subnetzmaske', '255.255.128.0'],
          ['Netzadresse', '193.122.128.0'],
          ['Erste nutzbare Adresse', '193.122.128.1'],
          ['Letzte nutzbare Adresse', '193.122.255.254'],
          ['Broadcast', '193.122.255.255'],
          ['Gesamtadressen / typisch nutzbar', '32.768 / 32.766'],
        ],
      }, bullets: ['Netz- und Broadcastadresse sind nicht allgemein anhand „gerade“ oder „ungerade“ erkennbar.', 'Entscheidend sind ausschließlich Präfixgrenze und die Werte der Hostbits.', 'Bei /31 und /32 gelten andere Nutzungsregeln als bei einem gewöhnlichen Broadcastsubnetz.'] },
      { heading: 'Adressbedarf und Präfix auswählen', paragraphs: [
        'Für mindestens 300 nutzbare Adressen reicht ein /24 mit 254 Hosts nicht. Ein /23 besitzt 512 Gesamtadressen und typischerweise 510 nutzbare Hostadressen. Im früheren klassenbasierten Modell hätte eine Organisation dafür möglicherweise einen wesentlich größeren /16-Block erhalten. CIDR passt den Block näher an den tatsächlichen Bedarf an.',
      ], table: {
        headers: ['Schritt', 'Berechnung'],
        rows: [
          ['Benötigte Hostadressen', '300'],
          ['Kleinste passende Zweierpotenz', '512 Gesamtadressen'],
          ['Hostbits', '2 hoch 9 = 512'],
          ['Präfix', '32 - 9 = /23'],
          ['Typisch nutzbar', '512 - 2 = 510'],
          ['Ersparnis gegenüber /16', '65.536 - 512 = 65.024 Adressen'],
        ],
      } },
      { heading: 'Einen Adressblock in kleinere Präfixe teilen', image: { src: '/images/network/ipv4-subnetting/praefix-hierarchie.svg', alt: 'Ein /8-Netz wird in 16 /12-Netze und eines dieser /12-Netze in 4096 /24-Netze unterteilt', caption: 'Jedes zusätzlich verwendete Netzbit verdoppelt die Zahl gleich großer Subnetze. Gleichzeitig halbiert sich deren Adressanzahl.' }, paragraphs: [
        'Werden aus einem Ausgangspräfix gleich große kleinere Netze gebildet, bestimmt die Differenz der Präfixlängen die Anzahl der Teilnetze. Von /8 zu /12 kommen vier Netzbits hinzu: 2 hoch 4 ergibt 16 Teilnetze. Jedes /12 besitzt 20 Hostbits und damit 1.048.576 Adressen.',
        'Von /12 zu /24 kommen zwölf weitere Netzbits hinzu: 2 hoch 12 ergibt 4096 Teilnetze. Jedes /24 besitzt acht Hostbits und damit 256 Adressen, in einem üblichen Broadcastnetz davon 254 nutzbar.',
      ], table: {
        headers: ['Aufteilung', 'Anzahl Teilnetze', 'Adressen je Teilnetz'],
        rows: [
          ['/8 in /12', '2 hoch (12 - 8) = 16', '2 hoch (32 - 12) = 1.048.576'],
          ['/12 in /24', '2 hoch (24 - 12) = 4096', '2 hoch (32 - 24) = 256'],
          ['/16 in /20', '2 hoch (20 - 16) = 16', '2 hoch (32 - 20) = 4096'],
        ],
      } },
      { heading: 'VLSM: unterschiedlich große Subnetze planen', paragraphs: [
        'Variable Length Subnet Masking verwendet innerhalb eines zugeteilten Blocks unterschiedlich lange Präfixe. Dadurch erhält ein Bereich mit 100 Geräten beispielsweise ein /25, während eine Punkt-zu-Punkt-Verbindung nur ein geeignetes /31 benötigt. Die Teilnetze müssen sich an korrekten Blockgrenzen befinden und dürfen sich nicht überlappen.',
        'Für eine saubere Planung werden Anforderungen absteigend nach Größe sortiert. Zuerst wird das größte Teilnetz vergeben, anschließend werden die kleineren Netze lückenfrei an den nächsten gültigen Grenzen platziert. Reserven, Infrastrukturadressen, Hochverfügbarkeit und Wachstum müssen vor der endgültigen Zuteilung berücksichtigt werden.',
      ], table: {
        headers: ['Bedarf', 'Kleinster typischer Präfix', 'Kapazität'],
        rows: [
          ['100 Hosts', '/25', '126 nutzbare Adressen'],
          ['50 Hosts', '/26', '62 nutzbare Adressen'],
          ['20 Hosts', '/27', '30 nutzbare Adressen'],
          ['10 Hosts', '/28', '14 nutzbare Adressen'],
          ['2 Hosts im Broadcastnetz', '/30', '2 nutzbare Adressen'],
          ['Punkt-zu-Punkt-Link mit Unterstützung', '/31', '2 adressierbare Endpunkte'],
        ],
      } },
      { heading: 'Von IANA bis zum lokalen Adressplan', paragraphs: [
        'IANA koordiniert den globalen IP-Adressraum und delegiert große Blöcke an die fünf Regional Internet Registries. RIPE NCC ist für Europa, den Nahen Osten und Teile Zentralasiens zuständig. RIRs vergeben Ressourcen nach ihren Richtlinien an Mitglieder und Provider, die daraus wiederum Adressblöcke zuweisen können.',
        'Die technische Subnetzberechnung entscheidet nicht allein, ob eine Adresse öffentlich verwendet werden darf. Öffentliche Präfixe müssen rechtmäßig zugeteilt und geroutet werden. Für interne Dokumentation sollten die dafür reservierten Beispielnetze verwendet werden, nicht beliebige reale öffentliche Adressen.',
      ], table: {
        headers: ['Ebene', 'Aufgabe'],
        rows: [
          ['IANA', 'Globale Koordination des Adressraums und Delegation an RIRs'],
          ['RIR', 'Regionale Verwaltung und Vergabe nach gemeinschaftlichen Richtlinien'],
          ['LIR / Provider', 'Zuteilung oder Zuweisung kleinerer Präfixe an eigene Infrastruktur und Kunden'],
          ['Organisation', 'Interner Adressplan, Subnetze, Dokumentation und Betrieb'],
        ],
      } },
      { heading: 'Subnetting-Ergebnisse kontrollieren', table: {
        headers: ['Kontrolle', 'Frage'],
        rows: [
          ['Präfix und Maske', 'Besitzt die Maske genau so viele zusammenhängende Einsen wie die Präfixlänge angibt?'],
          ['Blockgrenze', 'Ist die Netzadresse ein gültiges Vielfaches der Blockgröße im interessanten Oktett?'],
          ['Adressbereich', 'Liegt die gegebene IP zwischen Netzadresse und Broadcast des berechneten Blocks?'],
          ['Größe', 'Entspricht die Gesamtzahl 2 hoch (32 - Präfixlänge)?'],
          ['Hostbereich', 'Wurden /31 und /32 korrekt statt pauschal mit minus zwei behandelt?'],
          ['Überlappung', 'Überschneiden sich geplante Subnetze oder liegen sie außerhalb des Ausgangspräfixes?'],
          ['Gateway und Reserven', 'Sind Infrastruktur, DHCP, statische Adressen, Hochverfügbarkeit und Wachstum berücksichtigt?'],
        ],
      } },
    ],
    notes: [
      'Netzklassen werden als historische Zuteilung erklärt; heutige Netze benötigen eine ausdrückliche CIDR-Präfixlänge.',
      '/31 wird als gültiger Punkt-zu-Punkt-Präfix und /32 als einzelne Adresse beziehungsweise Hostroute eingeordnet.',
      'Die Formel Gesamtadressen minus zwei wird nur auf gewöhnliche IPv4-Broadcastsubnetze angewendet.',
      'Netzadresse und Broadcast werden aus Hostbits und Blockgrenze statt mit gerade/ungerade-Merksätzen bestimmt.',
      'Private, Link-Local-, Loopback-, CGN-, Dokumentations- und Multicastbereiche werden klar unterschieden.',
      'Beide vollständigen Rechenbeispiele, die Auswahl für 300 Hosts und die hierarchische Präfixaufteilung bleiben erhalten.',
      'VLSM und ein kontrollierbarer Planungsablauf ergänzen die prüfungsrelevante Subnetzberechnung.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 791 - Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc791.html' },
      { label: 'RFC Editor: RFC 4632 - Classless Inter-domain Routing', url: 'https://www.rfc-editor.org/rfc/rfc4632.html' },
      { label: 'RFC Editor: RFC 1918 - Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918.html' },
      { label: 'RFC Editor: RFC 3021 - Using 31-Bit Prefixes on IPv4 Point-to-Point Links', url: 'https://www.rfc-editor.org/rfc/rfc3021.html' },
      { label: 'IANA: IPv4 Special-Purpose Address Space', url: 'https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml' },
      { label: 'IANA: Number Resources und Regional Internet Registries', url: 'https://www.iana.org/numbers' },
    ],
  },
  '4-3-ipv6-aufbau-subnetting': {
    reviewedOn: '3. August 2026',
    intro: 'IPv6 verwendet 128 Bit große Adressen und schreibt sie hexadezimal in acht Blöcken zu je 16 Bit. Der große Adressraum ermöglicht eine hierarchische Vergabe mit ausreichend vielen Subnetzen, ersetzt aber nicht die Notwendigkeit eines durchdachten Adressplans. Diese Lernseite erklärt die vollständige und gekürzte Schreibweise, wichtige Adresstypen, moderne Interface-Identifier, Neighbor Discovery und die praktische Aufteilung zugeteilter Präfixe in übliche /64-Subnetze.',
    sections: [
      { heading: '128 Bit in acht hexadezimalen Blöcken', image: { src: '/images/network/ipv6-subnetting/ipv6-aufbau.svg', alt: 'Eine vollständige IPv6-Adresse wird in acht Hextets mit je 16 Bit und insgesamt 128 Bit zerlegt', caption: 'Jedes Hextet enthält vier Hexadezimalstellen beziehungsweise 16 Bit. Acht Hextets ergeben zusammen 128 Bit.' }, paragraphs: [
        'Eine IPv6-Adresse besteht aus acht durch Doppelpunkte getrennten Blöcken. Ein solcher Block wird häufig Hextet genannt und enthält vier Hexadezimalstellen. Jede Hexadezimalstelle stellt vier Bit dar; ein Hextet besitzt damit 16 Bit. Acht Hextets ergeben 128 Bit.',
        'Das Hexadezimalsystem verwendet die Zeichen 0 bis 9 sowie a bis f. Dabei steht a für dezimal 10, b für 11 bis f für 15. Die Groß- und Kleinschreibung ist technisch gleichwertig; für eine einheitliche Darstellung empfiehlt RFC 5952 Kleinbuchstaben.',
      ], table: {
        headers: ['Hexadezimal', 'Binär', 'Dezimal'],
        rows: [
          ['0', '0000', '0'], ['7', '0111', '7'], ['8', '1000', '8'], ['9', '1001', '9'],
          ['a', '1010', '10'], ['b', '1011', '11'], ['c', '1100', '12'], ['d', '1101', '13'], ['e', '1110', '14'], ['f', '1111', '15'],
        ],
      } },
      { heading: 'IPv6-Adressen eindeutig kürzen', image: { src: '/images/network/ipv6-subnetting/kuerzung.svg', alt: 'Eine vollständige IPv6-Adresse wird in zwei Schritten durch Entfernen führender Nullen und Komprimieren der längsten Nullfolge gekürzt', caption: 'Führende Nullen werden je Hextet entfernt. Die längste zusammenhängende Folge aus Null-Hextets wird genau einmal durch :: ersetzt.' }, paragraphs: [
        'Innerhalb jedes Hextets dürfen führende Nullen entfernt werden. Aus 0db8 wird db8 und aus 0070 wird 70. Ein vollständig aus Nullen bestehendes Hextet wird zunächst als 0 geschrieben. Nachgestellte Nullen innerhalb eines Hextets dürfen dagegen nicht entfernt werden: 1200 darf nicht zu 12 werden.',
        'Eine zusammenhängende Folge aus einem oder mehreren Null-Hextets darf einmal pro Adresse durch :: ersetzt werden. Für eine kanonische Darstellung wird die längste Nullfolge gekürzt; bei gleich langen Folgen die erste. Zwei Vorkommen von :: wären mehrdeutig und sind deshalb unzulässig.',
      ], table: {
        headers: ['Schritt', 'Darstellung'],
        rows: [
          ['Vollständig', '2001:0db8:0000:0000:0000:8a2e:0070:7344'],
          ['Führende Nullen entfernen', '2001:db8:0:0:0:8a2e:70:7344'],
          ['Längste Nullfolge komprimieren', '2001:db8::8a2e:70:7344'],
          ['Wieder ausschreiben', 'Fehlende Hextets bis insgesamt acht mit 0000 ergänzen'],
        ],
      }, bullets: [':: darf in einer Adresse höchstens einmal vorkommen.', 'Ein einzelnes Hextet muss mindestens eine Hexadezimalstelle enthalten.', 'Zum Prüfen einer gekürzten Adresse zunächst alle vorhandenen Hextets zählen und anschließend die fehlenden Nullblöcke ergänzen.'] },
      { heading: 'IPv4-mapped-Adressen richtig einordnen', paragraphs: [
        'Bestimmte IPv6-Darstellungen enthalten in den niedrigsten 32 Bit eine IPv4-Adresse. Ein wichtiges Beispiel ist die IPv4-mapped IPv6 Address ::ffff:192.0.2.1. Betriebssystem- und Programmierschnittstellen können damit einen IPv4-Kommunikationspartner in einer IPv6-kompatiblen Adressstruktur darstellen.',
        'Das bedeutet nicht, dass jede beliebige IPv6-Adresse einfach eine IPv4-Adresse einbettet oder dass daraus automatisch ein Übergangsverfahren entsteht. Der konkrete Präfix und die jeweilige Spezifikation bestimmen die Bedeutung. Veraltete IPv4-compatible IPv6 Addresses dürfen nicht mit aktuellen IPv4-mapped-Adressen verwechselt werden.',
      ], table: {
        headers: ['Darstellung', 'Bedeutung'],
        rows: [
          ['::ffff:192.0.2.1', 'IPv4-mapped IPv6 Address mit lesbarer IPv4-Dezimalschreibweise'],
          ['::ffff:c000:0201', 'Dieselbe Bitfolge vollständig hexadezimal im unteren 32-Bit-Teil'],
          ['::ffff:127.0.0.1', 'Darstellung des IPv4-Loopbackpartners 127.0.0.1 in diesem Format'],
        ],
      } },
      { heading: 'Präfix, Subnet ID und Interface-Identifier', image: { src: '/images/network/ipv6-subnetting/praefix-interface-id.svg', alt: 'Eine typische globale IPv6-Adresse wird in Global Routing Prefix, Subnet ID und 64 Bit Interface-Identifier aufgeteilt', caption: 'Bei einem üblichen /64-Link bilden die ersten 64 Bit das Subnetzpräfix und die letzten 64 Bit den Interface-Identifier.' }, paragraphs: [
        'Wie bei IPv4 gibt die Zahl hinter dem Schrägstrich die Anzahl der von links beginnenden Präfixbits an. Bei einem üblichen /64-Subnetz gehören die ersten 64 Bit zum Subnetzpräfix und die verbleibenden 64 Bit zum Interface-Identifier. Ein Interface kann gleichzeitig mehrere IPv6-Adressen unterschiedlicher Art und Gültigkeitsdauer besitzen.',
        'Ein Standort kann beispielsweise ein /48 erhalten und die folgenden 16 Bit als Subnet ID verwenden. Daraus entstehen 65.536 mögliche /64-Subnetze. Ein /56 bietet acht Bit Subnet ID bis /64 und damit 256 /64-Subnetze. Welche Größe tatsächlich delegiert wird, hängt von Richtlinie, Provider und Bedarf ab; /48 oder /56 sind häufige Planungsgrößen, aber keine universelle feste Zuteilung.',
      ], table: {
        headers: ['Beispielpräfix', 'Bits bis /64 verfügbar', 'Mögliche /64-Subnetze'],
        rows: [
          ['/48', '16 Bit Subnet ID', '2 hoch 16 = 65.536'],
          ['/52', '12 Bit Subnet ID', '2 hoch 12 = 4.096'],
          ['/56', '8 Bit Subnet ID', '2 hoch 8 = 256'],
          ['/60', '4 Bit Subnet ID', '2 hoch 4 = 16'],
          ['/64', 'keine weiteren Subnetzbits bis /64', '1'],
        ],
      } },
      { heading: '/64 ist der Regelfall für Endgeräte - nicht das kleinste IPv6-Netz', paragraphs: [
        'Viele IPv6-Funktionen für normale LANs gehen von einem 64 Bit langen Interface-Identifier und damit einem /64-Präfix aus. Das gilt insbesondere für klassische Stateless Address Autoconfiguration. Ein /64 enthält 2 hoch 64 Interface-Identifier und wird nicht deshalb so groß gewählt, damit alle Adressen einzeln verbraucht werden, sondern wegen der IPv6-Architektur und ihrer Verfahren.',
        'Kürzere oder längere Präfixe haben dennoch gültige Aufgaben. Ein /127 kann auf geeigneten Router-zu-Router-Punkt-zu-Punkt-Links verwendet werden. Ein /128 bezeichnet genau eine Adresse beziehungsweise Hostroute. Solche Präfixe sind keine normalen SLAAC-Endgerätenetze und müssen passend zur Technik geplant werden.',
      ], table: {
        headers: ['Präfix', 'Typischer Einsatz', 'Einordnung'],
        rows: [
          ['/48 oder /56', 'Delegation an Standort oder Kunde', 'Planungsblock, aus dem meist mehrere /64 entstehen'],
          ['/64', 'Gewöhnliches LAN, WLAN oder Servernetz', 'Regelfall für SLAAC und 64-Bit-Interface-Identifier'],
          ['/127', 'Router-Punkt-zu-Punkt-Link', 'Nach RFC 6164 möglich; Unterstützung und Design prüfen'],
          ['/128', 'Einzelne Adresse / Hostroute', 'Kein Mehrteilnehmer-Subnetz'],
        ],
      } },
      { heading: 'Wichtige IPv6-Adressarten und Gültigkeitsbereiche', image: { src: '/images/network/ipv6-subnetting/adresstypen.svg', alt: 'Übersicht über Global Unicast, Unique Local, Link Local, Multicast, Loopback und die nicht spezifizierte IPv6-Adresse', caption: 'Der Präfix und der Scope bestimmen, wo eine Adresse gültig ist. IPv6 verwendet Multicast anstelle eines Broadcastadressraums.' }, table: {
        headers: ['Präfix / Adresse', 'Bezeichnung', 'Verwendung'],
        rows: [
          ['2000::/3', 'Aktuell global zugewiesener Unicastbereich', 'Global routbare Adressen aus zugeteilten Präfixen'],
          ['fc00::/7', 'Unique Local Address', 'Lokale Kommunikation; lokal erzeugte ULAs verwenden praktisch fd00::/8 mit zufälliger Global ID.'],
          ['fe80::/10', 'Link Local Unicast', 'Nur auf dem lokalen Link; Router leiten diese Adressen nicht weiter.'],
          ['ff00::/8', 'Multicast', 'Zustellung an eine Gruppe unter Beachtung des Scopes'],
          ['::1/128', 'Loopback', 'Kommunikation des Systems mit sich selbst'],
          ['::/128', 'Unspecified Address', 'Fehlende beziehungsweise noch nicht bekannte Quelladresse; nie einem Interface zuweisen'],
          ['2001:db8::/32', 'Dokumentation', 'Für Beispiele und Schulungsunterlagen statt realer fremder Präfixe'],
        ],
      }, paragraphs: [
        'Unicast adressiert eine Schnittstelle. Multicast adressiert eine Gruppe. Anycast verwendet eine Unicastadresse auf mehreren Knoten; das Routing führt ein Paket zu einem nach seiner Metrik geeigneten, meist nahen Ziel. Anycast ist nicht an einem eigenen sichtbaren Präfix erkennbar.',
        'IPv6 besitzt keine Broadcastadresse. Aufgaben, die bei IPv4 Broadcast verwenden, werden abhängig vom Protokoll durch Multicast oder gezielte Unicastkommunikation gelöst. ff02::1 bezeichnet beispielsweise alle IPv6-Knoten auf dem lokalen Link; diese Gruppe ist dennoch kein beliebig weiterleitbarer Broadcast.',
      ] },
      { heading: 'Link Local gehört zum normalen IPv6-Betrieb', paragraphs: [
        'Eine IPv6-fähige Schnittstelle besitzt im normalen Betrieb mindestens eine Link-Local-Adresse. Sie wird unter anderem für Neighbor Discovery und die Kommunikation mit Routern auf demselben Link verwendet. Weil fe80::/10 auf jedem Link erneut vorkommen kann, wird bei mehrdeutigen Zielen zusätzlich eine Zone beziehungsweise Interface-Angabe benötigt, beispielsweise fe80::1%12 unter Windows oder fe80::1%eth0 unter Linux.',
        'Link Local ist nicht einfach nur ein Fehlerersatz wie eine automatisch vergebene IPv4-Link-Local-Adresse. Ein System kann gleichzeitig Link-Local-, Global-Unicast- und gegebenenfalls ULA-Adressen besitzen. Welche Quelladresse verwendet wird, entscheidet die IPv6-Adressauswahl.',
      ], bullets: ['Link-Local-Adressen werden nicht durch Router weitergeleitet.', 'Das Default Gateway wird bei IPv6 häufig mit seiner Link-Local-Adresse angegeben.', 'Mehrere Adressen auf demselben Interface sind normal und besitzen jeweils Scope sowie Gültigkeitsdauer.'] },
      { heading: 'Interface-Identifier ohne pauschale MAC-Abbildung', paragraphs: [
        'Ein Interface-Identifier muss innerhalb des betreffenden Subnetzes passend eindeutig sein. Historisch wurde er häufig per Modified EUI-64 aus einer MAC-Adresse abgeleitet. Dadurch konnte ein stabiler hardwarebezogener Wert entstehen. Moderne Empfehlungen bevorzugen jedoch undurchsichtige, semantisch bedeutungslose Interface-Identifier statt einer direkt erkennbaren MAC-Abbildung.',
        'Betriebssysteme können stabile, pro Netz unterschiedliche Adressen sowie zusätzliche temporäre Adressen für ausgehende Verbindungen erzeugen. Privacy Extensions erschweren die langfristige Wiedererkennung über einen unveränderten Interface-Identifier, gewährleisten aber keine Anonymität: Konten, Cookies, Browsermerkmale, DNS und andere Metadaten können weiterhin korrelieren.',
      ], table: {
        headers: ['Verfahren', 'Eigenschaft', 'Einordnung'],
        rows: [
          ['Modified EUI-64', 'Kann aus MAC-Adresse gebildet werden', 'Historisch verbreitet; nicht als heutiger allgemeiner Standard voraussetzen'],
          ['Stabiler undurchsichtiger IID', 'Stabil innerhalb eines Präfixes, ohne MAC offenzulegen', 'Für dauerhafte Adressen moderner Systeme geeignet'],
          ['Temporärer IID', 'Wechselt nach einer Gültigkeitsdauer', 'Zusätzliche Quelladresse für ausgehende Kommunikation'],
          ['Manuell / DHCPv6', 'Administrativ beziehungsweise dienstgesteuert', 'Für Server und verwaltete Umgebungen abhängig vom Konzept'],
        ],
      } },
      { heading: 'Neighbor Discovery, SLAAC und DHCPv6', image: { src: '/images/network/ipv6-subnetting/ndp-autokonfiguration.svg', alt: 'Ein IPv6-Client nutzt Router Solicitation und Router Advertisement, bildet eine Adresse und prüft sie mit Neighbor Discovery', caption: 'Router Advertisements liefern Präfix- und Betriebsinformationen. Der Host kann daraus per SLAAC eine Adresse bilden; DHCPv6 kann je nach Netz weitere oder zustandsbehaftete Angaben liefern.' }, paragraphs: [
        'Neighbor Discovery Protocol basiert auf ICMPv6 und übernimmt mehrere lokale Aufgaben: Nachbarn auflösen, Router entdecken, Erreichbarkeit prüfen, Parameter bekanntgeben und doppelte Adressen erkennen. Es ersetzt damit nicht nur ARP, sondern deckt einen größeren Funktionsumfang ab.',
        'Bei SLAAC empfängt ein Host Router Advertisements und bildet zu einem angekündigten Präfix selbst eine Adresse. DHCPv6 kann zusätzliche Parameter oder zustandsbehaftete Adressen bereitstellen. Das Router Advertisement bleibt für wichtige IPv6-Informationen wie den Default Router relevant; DHCPv6 ersetzt es nicht vollständig.',
      ], table: {
        headers: ['Nachricht / Verfahren', 'Aufgabe'],
        rows: [
          ['Router Solicitation / Advertisement', 'Router und Präfixinformationen anfragen beziehungsweise ankündigen'],
          ['Neighbor Solicitation / Advertisement', 'Nachbaradresse auflösen und Erreichbarkeit bestätigen'],
          ['Duplicate Address Detection', 'Vor Nutzung prüfen, ob die gebildete Adresse bereits auf dem Link verwendet wird'],
          ['SLAAC', 'Adresse selbst aus angekündigtem Präfix und Interface-Identifier bilden'],
          ['DHCPv6', 'Adressen und/oder weitere Parameter nach administrativem Konzept bereitstellen'],
        ],
      } },
      { heading: 'IPv6-Subnetting arbeitet bevorzugt an Hexadezimalgrenzen', image: { src: '/images/network/ipv6-subnetting/subnetting-hierarchie.svg', alt: 'Ein Dokumentationspräfix /48 wird über eine 16-Bit-Subnet-ID in 65536 /64-Netze unterteilt; ein /56 ergibt 256 /64-Netze', caption: 'Vier zusätzliche Präfixbits entsprechen einer Hexadezimalstelle. Saubere Nibble-Grenzen erleichtern Planung und Dokumentation.' }, paragraphs: [
        'Eine Hexadezimalstelle entspricht vier Bit. Präfixlängen auf Nibble-Grenzen - also /48, /52, /56, /60 oder /64 - lassen sich deshalb besonders gut lesen und dokumentieren. Aus 2001:db8:1234::/48 stehen die 16 Bit des vierten Hextets als Subnet ID zur Verfügung. Die /64-Subnetze reichen von 2001:db8:1234:0000::/64 bis 2001:db8:1234:ffff::/64.',
        'Bei 2001:db8:1234:ab00::/56 sind die ersten zwei Hexadezimalstellen des vierten Hextets bereits Teil des Standortpräfixes. Für /64 bleiben die letzten zwei Stellen als acht Bit Subnet ID. Damit entstehen 256 /64-Netze von ab00 bis abff.',
      ], table: {
        headers: ['Ausgangspräfix', 'Zielpräfix', 'Zusätzliche Subnetzbits', 'Anzahl Teilnetze'],
        rows: [
          ['/48', '/64', '16', '2 hoch 16 = 65.536'],
          ['/52', '/64', '12', '2 hoch 12 = 4.096'],
          ['/56', '/64', '8', '2 hoch 8 = 256'],
          ['/60', '/64', '4', '2 hoch 4 = 16'],
        ],
      } },
      { heading: 'Beispiel: Ein /56 in /64-Netze aufteilen', table: {
        headers: ['Gesuchte Größe', 'Ergebnis'],
        rows: [
          ['Ausgangspräfix', '2001:db8:1234:ab00::/56'],
          ['Subnetzbits bis /64', '64 - 56 = 8 Bit'],
          ['Anzahl /64-Netze', '2 hoch 8 = 256'],
          ['Erstes /64', '2001:db8:1234:ab00::/64'],
          ['Zweites /64', '2001:db8:1234:ab01::/64'],
          ['Beispiel in der Mitte', '2001:db8:1234:ab80::/64'],
          ['Letztes /64', '2001:db8:1234:abff::/64'],
        ],
      }, bullets: ['Jedes /64 erhält eine eigene Link- beziehungsweise VLAN-Zuordnung.', 'Subnetz-IDs fachlich dokumentieren, beispielsweise getrennt nach Standort, Zone oder Funktion.', 'Nicht einzelne Endgeräte durch unnötig lange Präfixe „platzsparend“ adressieren; die IPv6-Verfahren und Betriebsanforderungen bestimmen die Präfixwahl.', 'Für Beispiele das Dokumentationspräfix 2001:db8::/32 verwenden.'] },
      { heading: 'IPv6-Konfiguration systematisch prüfen', table: {
        headers: ['Prüfschritt', 'Leitfrage'],
        rows: [
          ['1. Schreibweise', 'Lässt sich die Adresse eindeutig auf acht Hextets erweitern und steht :: höchstens einmal?'],
          ['2. Präfix', 'Sind Präfixlänge, Subnetzgrenze und zugewiesener Standortblock korrekt?'],
          ['3. Adresstyp und Scope', 'Ist die Adresse Global, ULA, Link Local, Multicast, Loopback oder Unspecified?'],
          ['4. Interface', 'Besitzt die Schnittstelle eine Link-Local-Adresse und gegebenenfalls mehrere gültige Unicastadressen?'],
          ['5. Router Advertisement', 'Werden Präfix, Default Router, Flags und Lebensdauern wie geplant angekündigt?'],
          ['6. Neighbor Discovery', 'Funktionieren NS/NA, Duplicate Address Detection und Nachbarerreichbarkeit?'],
          ['7. Routing', 'Existieren Hin- und Rückweg für das konkrete Präfix?'],
          ['8. Sicherheit', 'Werden ICMPv6 und NDP kontrolliert statt pauschal blockiert und sind unerwünschte Router Advertisements geschützt?'],
        ],
      } },
    ],
    notes: [
      'Die IPv6-Schreibweise folgt eindeutigen Kürzungsregeln mit Kleinbuchstaben, entfernten führenden Nullen und genau einem ::.',
      '/64 wird als üblicher Endgerätepräfix statt als kleinstmögliches IPv6-Netz eingeordnet; /127 und /128 erhalten ihre passenden Einsatzfälle.',
      'Zuteilungen wie /48 oder /56 werden als häufige Planungsgrößen und nicht als starre Providerregel beschrieben.',
      'Interface-Identifier müssen nicht aus einer MAC-Adresse entstehen; stabile und temporäre moderne Verfahren werden unterschieden.',
      'Privacy Extensions erschweren Adresskorrelation, stellen aber keine vollständige Anonymität her.',
      'IPv6-Multicast ersetzt ausgewählte Broadcastfunktionen; IPv6 besitzt keine Broadcastadresse.',
      'Neighbor Discovery wird mit Router Discovery, Adressauflösung, Erreichbarkeitsprüfung und Duplicate Address Detection vollständig eingeordnet.',
      'Die Subnetzberechnung für /48 und /56 wird an Hexadezimalgrenzen nachvollziehbar durchgeführt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 4291 - IPv6 Addressing Architecture', url: 'https://www.rfc-editor.org/rfc/rfc4291.html' },
      { label: 'RFC Editor: RFC 5952 - A Recommendation for IPv6 Address Text Representation', url: 'https://www.rfc-editor.org/rfc/rfc5952.html' },
      { label: 'RFC Editor: RFC 4861 - Neighbor Discovery for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc4861.html' },
      { label: 'RFC Editor: RFC 4862 - IPv6 Stateless Address Autoconfiguration', url: 'https://www.rfc-editor.org/rfc/rfc4862.html' },
      { label: 'RFC Editor: RFC 4193 - Unique Local IPv6 Unicast Addresses', url: 'https://www.rfc-editor.org/rfc/rfc4193.html' },
      { label: 'RFC Editor: RFC 6164 - Using 127-Bit IPv6 Prefixes on Inter-Router Links', url: 'https://www.rfc-editor.org/rfc/rfc6164.html' },
      { label: 'RFC Editor: RFC 6177 - IPv6 Address Assignment to End Sites', url: 'https://www.rfc-editor.org/rfc/rfc6177.html' },
      { label: 'RFC Editor: RFC 8064 - Recommendation on Stable IPv6 Interface Identifiers', url: 'https://www.rfc-editor.org/rfc/rfc8064.html' },
      { label: 'RFC Editor: RFC 8981 - Temporary Address Extensions for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8981.html' },
    ],
  },
  '4-4-multicast-flag-scope': {
    reviewedOn: '3. August 2026',
    intro: 'Multicast überträgt ein Paket gezielt an eine Gruppe interessierter Empfänger. Dadurch muss ein Sender denselben Datenstrom nicht für jedes Ziel einzeln erzeugen. Bei IPv6 kennzeichnet ff00::/8 den Multicast-Adressraum; Flag- und Scope-Felder beschreiben die Art der Gruppe und ihren räumlichen Gültigkeitsbereich. Diese Lernseite erläutert den Adressaufbau, die wichtigsten Scope-Werte und die Herleitung von ff02::1.',
    sections: [
      { heading: 'Ein Datenstrom für eine Empfängergruppe', image: { src: '/images/network/multicast/multicast-prinzip.svg', alt: 'Vergleich von Unicast mit einzelnen Übertragungen und Multicast mit einer gezielten Übertragung an eine Empfängergruppe', caption: 'Unicast adressiert jeweils ein Ziel. Multicast adressiert eine Gruppe; nur beigetretene beziehungsweise durch das Protokoll angesprochene Teilnehmer sollen die Daten verarbeiten.' }, paragraphs: [
        'Bei Unicast besitzt jeder Datenstrom genau ein Ziel. Soll derselbe Inhalt viele Empfänger erreichen, muss der Sender mehrere Unicast-Datenströme erzeugen. Multicast verwendet stattdessen eine Gruppenadresse. Das Netz kann den Datenstrom nur dort vervielfältigen, wo sich die Wege zu den Empfängern trennen.',
        'Multicast bedeutet nicht automatisch, dass jedes Gerät im Netz die Nutzdaten verarbeitet. Empfänger treten einer Gruppe protokollabhängig bei oder gehören zu einer vordefinierten Gruppe. Switches und Router können Gruppenmitgliedschaften berücksichtigen. Ohne passende Steuerung kann Multicast innerhalb eines Layer-2-Bereichs dennoch ähnlich wie Broadcast an mehrere Ports verteilt werden.',
      ], table: {
        headers: ['Übertragungsart', 'Adressiertes Ziel', 'Typisches Verhalten'],
        rows: [
          ['Unicast', 'genau ein Interface', 'separate Übertragung pro Kommunikationspartner'],
          ['Multicast', 'eine Gruppe von Interfaces', 'ein Datenstrom kann entlang des Verteilwegs vervielfältigt werden'],
          ['Broadcast', 'alle Teilnehmer eines IPv4-Broadcastbereichs', 'IPv6 besitzt keine Broadcastadresse'],
          ['Anycast', 'mehrere Interfaces mit derselben Unicastadresse', 'Routing führt zum nach Metrik geeigneten Ziel; keine Gruppenverteilung'],
        ],
      } },
      { heading: 'IPv6-Multicast beginnt mit ff', image: { src: '/images/network/multicast/ipv6-multicast-aufbau.svg', alt: 'Aktuelle Bitaufteilung einer IPv6-Multicastadresse in acht Bit FF, vier Bit Flagfeld 1, vier Bit Scope, vier Bit Flagfeld 2 und 108 Bit Group ID', caption: 'Das erste Byte ff identifiziert IPv6-Multicast. RFC 7371 bezeichnet die beiden vier Bit großen Flagfelder als ff1 und ff2; dazwischen liegt der vier Bit große Scope.' }, paragraphs: [
        'Alle IPv6-Multicastadressen liegen in ff00::/8. Die ersten acht Bit sind daher immer 1111 1111 beziehungsweise hexadezimal ff. Danach folgen das vier Bit große Flagfeld ff1 und der vier Bit große Scope. RFC 7371 verwendet die nächsten vier Bit als zusätzliches Flagfeld ff2; für die allgemeine Darstellung verbleiben anschließend 108 Bit Group ID.',
        'Die bekannte Kurzform ff02::1 lässt sich deshalb nicht allein als gewöhnliches Netzpräfix lesen. ff markiert Multicast, 0 ist das Flag-Nibble, 2 ist der Link-Local-Scope und die abschließende 1 ist die Group ID der vordefinierten Gruppe „All Nodes“.',
      ], table: {
        headers: ['Feld', 'Länge', 'Aufgabe bei ff02::1'],
        rows: [
          ['ff', '8 Bit', 'kennzeichnet den IPv6-Multicast-Adressraum'],
          ['Flagfeld ff1 = 0', '4 Bit', 'vordefinierte, dauerhaft zugewiesene Gruppenkennung ohne gesetzte Zusatzflags'],
          ['Scope = 2', '4 Bit', 'Link-Local: Gültigkeit ist auf den lokalen Link begrenzt'],
          ['Flagfeld ff2 = 0', '4 Bit', 'derzeit keine dort definierten Zusatzflags gesetzt'],
          ['Group ID = 1', '108 Bit', 'vordefinierte Gruppe „All Nodes“'],
        ],
      } },
      { heading: 'Flag-Feld nicht nur als permanent oder temporär lesen', paragraphs: [
        'In der ursprünglichen IPv6-Adressarchitektur wurde vor allem das niederwertige T-Bit betrachtet: T = 0 kennzeichnet eine von der IANA dauerhaft zugewiesene Group ID, T = 1 eine nicht dauerhaft zugewiesene beziehungsweise dynamische Gruppe. Der Begriff „permanent“ bedeutet dabei nicht, dass zu jedem Zeitpunkt Empfänger aktiv sein müssen.',
        'Aktuelle Spezifikationen verwenden die vier Bit des ersten Flagfelds ff1 differenzierter. Neben T können P für unicast-präfixbasierte Multicastadressen und R für eingebettete Rendezvous-Point-Informationen gesetzt sein; X ist für weitere Definitionen vorgesehen. RFC 7371 bezeichnet außerdem die folgenden vier Bit nach dem Scope als ff2. Dessen noch nicht zugewiesene Bits werden beim Senden auf 0 gesetzt und beim Empfangen ignoriert. Für ff02::1 sind ff1 und ff2 jeweils 0.',
      ], table: {
        headers: ['Bit', 'Kurzbezeichnung', 'Grundlegende Bedeutung'],
        rows: [
          ['X', 'zusätzliches Flag', 'für weitere Definitionen vorgesehen; Bedeutung nur durch eine zugehörige Spezifikation'],
          ['R', 'Rendezvous Point', 'kennzeichnet eine nach RFC 3956 gebildete Adresse mit eingebetteter RP-Information'],
          ['P', 'Prefix based', 'kennzeichnet eine nach RFC 3306 aus einem Unicastpräfix gebildete Multicastadresse'],
          ['T', 'Transient', '0: dauerhaft zugewiesene Group ID; 1: nicht dauerhaft zugewiesene Gruppe'],
          ['ff2', 'zweites Flagfeld', 'vier weitere Flag-Bits; derzeit nicht zugewiesene Bits werden mit 0 gesendet'],
        ],
      } },
      { heading: 'Der Scope begrenzt die Reichweite', image: { src: '/images/network/multicast/multicast-scopes.svg', alt: 'Verschachtelte Bereiche für Interface Local, Link Local, Realm Local, Admin Local, Site Local, Organization Local und Global', caption: 'Der Scope ist Bestandteil der Zieladresse. Router dürfen ein Multicastpaket nicht über die durch den Scope festgelegte Grenze hinaus weiterleiten.' }, paragraphs: [
        'Das Scope-Nibble legt fest, in welchem Bereich die Multicastadresse gültig ist. Der Scope beschreibt nicht die Anzahl der Empfänger, sondern die maximale räumliche Reichweite. Ein Router darf ein Multicastpaket nicht über die passende Scope-Grenze hinaus weiterleiten.',
        'Nicht jeder mögliche Nibble-Wert besitzt eine allgemeine Bedeutung. Die Werte 0 und f sind reserviert, 6 bis 7 sowie 9 bis d sind derzeit nicht allgemein zugewiesen. Realm Local wird nur verwendet, wenn eine Netztechnik den dazugehörigen Bereich eindeutig definiert.',
      ], table: {
        headers: ['Hexwert', 'Scope', 'Einordnung'],
        rows: [
          ['1', 'Interface Local', 'nur innerhalb eines einzelnen Interfaces beziehungsweise Knotens'],
          ['2', 'Link Local', 'nur auf demselben lokalen Link; nicht über Router weiterleiten'],
          ['3', 'Realm Local', 'für eine durch die jeweilige Netztechnik definierte lokale Domäne'],
          ['4', 'Admin Local', 'kleinster administrativ festlegbarer Bereich'],
          ['5', 'Site Local', 'auf einen Standort begrenzter Bereich'],
          ['8', 'Organization Local', 'auf mehrere Standorte einer Organisation begrenzbar'],
          ['e', 'Global', 'globale Reichweite, sofern Routing und Anwendung dies unterstützen'],
        ],
      } },
      { heading: 'ff02::1 Schritt für Schritt herleiten', image: { src: '/images/network/multicast/ff02-all-nodes.svg', alt: 'Herleitung der IPv6-Multicastadresse ff02::1 aus Kennung FF, Flags 0, Scope 2 und Group ID 1', caption: 'ff02::1 adressiert alle IPv6-Knoten auf dem lokalen Link. Die Adresse darf nicht als Quelladresse verwendet und nicht über den Link hinaus weitergeleitet werden.' }, table: {
        headers: ['Schritt', 'Wert', 'Erklärung'],
        rows: [
          ['1. Adresstyp', '1111 1111 = ff', 'IPv6-Multicast'],
          ['2. Flags', '0000 = 0', 'keine Zusatzflags; dauerhaft zugewiesene Group ID'],
          ['3. Scope', '0010 = 2', 'Link-Local-Scope'],
          ['4. Group ID', '…0001 = 1', 'All-Nodes-Gruppe'],
          ['5. Vollständig', 'ff02:0000:0000:0000:0000:0000:0000:0001', 'acht Hextets'],
          ['6. Gekürzt', 'ff02::1', 'zusammenhängende Null-Hextets einmal durch :: ersetzt'],
        ],
      }, paragraphs: [
        'Jedes IPv6-fähige Interface gehört auf seinem lokalen Link zur Gruppe ff02::1. Ein an diese Zieladresse gesendetes Paket kann daher alle IPv6-Knoten dieses Links erreichen. Es handelt sich trotzdem nicht um Broadcast: Die Zustellung verwendet die Multicastmechanismen und einen ausdrücklich festgelegten Scope.',
      ] },
      { heading: 'Wichtige Gruppenadressen korrekt zuordnen', table: {
        headers: ['IPv6-Multicastadresse', 'Gruppe / Protokoll', 'Scope und Verwendung'],
        rows: [
          ['ff01::1', 'All Nodes', 'alle IPv6-Knoten innerhalb des lokalen Interfaces'],
          ['ff02::1', 'All Nodes', 'alle IPv6-Knoten auf dem lokalen Link'],
          ['ff01::2', 'All Routers', 'alle IPv6-Router innerhalb des lokalen Interfaces'],
          ['ff02::2', 'All Routers', 'alle IPv6-Router auf dem lokalen Link'],
          ['ff02::1:2', 'All DHCP Agents', 'DHCPv6-Server und Relay Agents auf dem lokalen Link'],
          ['ff05::1:3', 'All DHCP Servers', 'DHCPv6-Server innerhalb des Site-Local-Scope'],
          ['ff02::fb', 'mDNS', 'Multicast DNS auf dem lokalen Link'],
          ['ff02::1:ff00:0/104', 'Solicited-Node Multicast', 'für Neighbor Discovery aus den unteren 24 Bit einer Unicast- oder Anycastadresse gebildet'],
        ],
      }, paragraphs: [
        'Die Bedeutung einer dauerhaft zugewiesenen Group ID kann in mehreren zulässigen Scopes vorkommen. Die Kombination aus Flag, Scope und Group ID ist deshalb vollständig zu betrachten. Aktuelle Zuweisungen müssen bei Bedarf im IANA-Register geprüft werden.',
        'Multicastadressen dürfen bei IPv6 nicht als Quelladresse verwendet werden. Ein Host sendet mit einer passenden Unicastadresse als Quelle an die Multicast-Zieladresse.',
      ] },
      { heading: 'Gruppenmitgliedschaft und lokale Ethernet-Zustellung', paragraphs: [
        'IPv6-Hosts teilen ihre Multicast-Gruppenmitgliedschaften mit Multicast Listener Discovery mit. MLD ist Teil von ICMPv6. Router verwenden diese Informationen, um festzustellen, ob auf einem Link Empfänger für eine Gruppe vorhanden sind. Auf Switches kann MLD Snooping die unnötige Verteilung auf Ports reduzieren.',
        'Bei Ethernet werden IPv6-Multicastziele auf MAC-Adressen im Bereich 33-33-xx-xx-xx-xx abgebildet. Dafür werden die unteren 32 Bit der IPv6-Multicastadresse übernommen. Diese Abbildung ist nicht eindeutig: Mehrere IPv6-Gruppen können dieselbe Ethernet-Multicastadresse ergeben, weshalb die Netzwerkschicht das Ziel zusätzlich prüfen muss.',
      ], bullets: [
        'Multicast-Routing zwischen Netzen benötigt ausdrücklich dafür konfigurierte Verfahren; gewöhnliches Unicast-Routing genügt nicht.',
        'MLD und notwendige ICMPv6-Nachrichten dürfen nicht pauschal gefiltert werden, wenn IPv6-Multicast funktionieren soll.',
        'Auf WLAN und anderen geteilten Medien kann Multicast geringere Datenraten und besondere Zuverlässigkeitseigenschaften besitzen; die konkrete Infrastruktur ist zu berücksichtigen.',
      ] },
      { heading: 'IPv4 und IPv6 im Vergleich', table: {
        headers: ['Eigenschaft', 'IPv4', 'IPv6'],
        rows: [
          ['Multicast-Adressraum', '224.0.0.0/4', 'ff00::/8'],
          ['Gruppenverwaltung', 'IGMP', 'MLD als Teil von ICMPv6'],
          ['Lokale Ethernet-Abbildung', '01-00-5e plus ausgewählte untere 23 Bit', '33-33 plus untere 32 Bit'],
          ['Broadcast', 'vorhanden', 'nicht vorhanden; Funktionen nutzen je nach Protokoll Multicast oder Unicast'],
          ['Scope-Kennzeichnung', 'durch besondere Adressbereiche und Routingregeln', 'vier Bit Scope direkt in der Multicastadresse'],
        ],
      } },
    ],
    notes: [
      'Das IPv6-Multicast-Flagfeld wird nach den aktuellen Erweiterungen und nicht nur als einfache Permanent-/Transient-Auswahl beschrieben.',
      'Realm Local ersetzt die ältere pauschale Bezeichnung Subnet Local für den Scope-Wert 3.',
      'Die Adresse ff02::fb wird korrekt Multicast DNS statt einem allgemeinen DNS-Serverdienst zugeordnet.',
      'DHCPv6-Gruppen werden mit den aktuell registrierten Adressen ff02::1:2 und ff05::1:3 angegeben.',
      'Solicited-Node Multicast, MLD und die Ethernet-Abbildung 33-33 werden als praxisrelevante Ergänzungen aufgenommen.',
      'IPv4-Multicast wird zur Einordnung knapp gegenübergestellt; der Schwerpunkt bleibt auf Aufbau, Flags und Scope von IPv6-Multicast.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 4291 - IPv6 Addressing Architecture', url: 'https://www.rfc-editor.org/rfc/rfc4291.html' },
      { label: 'RFC Editor: RFC 7346 - IPv6 Multicast Address Scopes', url: 'https://www.rfc-editor.org/rfc/rfc7346.html' },
      { label: 'RFC Editor: RFC 7371 - IPv6 Multicast Address Flag Bits', url: 'https://www.rfc-editor.org/rfc/rfc7371.html' },
      { label: 'RFC Editor: RFC 2710 - Multicast Listener Discovery for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc2710.html' },
      { label: 'RFC Editor: RFC 3810 - Multicast Listener Discovery Version 2', url: 'https://www.rfc-editor.org/rfc/rfc3810.html' },
      { label: 'RFC Editor: RFC 9542 - IANA Considerations and IETF Protocol Usage for IEEE 802 Parameters', url: 'https://www.rfc-editor.org/rfc/rfc9542.html' },
      { label: 'IANA: IPv6 Multicast Address Space Registry', url: 'https://www.iana.org/assignments/ipv6-multicast-addresses/ipv6-multicast-addresses.xhtml' },
      { label: 'IANA: IPv4 Multicast Address Space Registry', url: 'https://www.iana.org/assignments/multicast-addresses/multicast-addresses.xhtml' },
    ],
  },
  '3-7-arp-anfrage-reply': {
    reviewedOn: '3. August 2026',
    intro: 'Das Address Resolution Protocol ermittelt zu einer IPv4-Adresse die passende lokale Hardwareadresse. Erst dadurch kann ein IPv4-Paket innerhalb eines Ethernet-Netzes in einen Frame für den nächsten direkten Kommunikationspartner gekapselt werden. ARP wirkt damit an der Grenze zwischen Vermittlungs- und Sicherungsschicht; in diesem Lernpfad steht es bei Layer 2, weil sein praktischer Zweck die lokale Layer-2-Zustellung ist.',
    sections: [
      { heading: 'Warum IPv4 im lokalen Netz ARP benötigt', image: { src: '/images/network/arp/arp-einordnung.svg', alt: 'Ein IPv4-Paket benötigt für die lokale Ethernet-Zustellung zusätzlich die MAC-Adresse des nächsten direkten Kommunikationspartners', caption: 'Die Routingentscheidung bestimmt die IPv4-Adresse des nächsten direkten Ziels. ARP ermittelt dazu die lokale MAC-Adresse für den Ethernet-Frame.' }, paragraphs: [
        'Anwendungen und Transportprotokolle kommunizieren über IP-Adressen. Ein Ethernet-Frame benötigt auf dem lokalen Link dagegen eine Quell- und Ziel-MAC-Adresse. Bevor ein Host ein IPv4-Paket über Ethernet versenden kann, muss er deshalb die IPv4-Adresse des nächsten direkten Kommunikationspartners einer MAC-Adresse zuordnen.',
        'ARP arbeitet nur innerhalb des lokalen Layer-2-Broadcastbereichs. Router leiten gewöhnliche ARP-Anfragen nicht weiter. Für ein Ziel in einem entfernten IPv4-Netz wird daher nicht die MAC-Adresse des entfernten Endgeräts gesucht, sondern die MAC-Adresse des lokalen Next Hops - normalerweise des Default Gateways.',
      ], table: {
        headers: ['Ziel laut Routingentscheidung', 'ARP sucht die MAC-Adresse von', 'Ethernet-Ziel'],
        rows: [
          ['Ziel liegt im eigenen Subnetz', 'IPv4-Adresse des Zielhosts', 'MAC-Adresse des Zielhosts'],
          ['Ziel liegt in einem entfernten Netz', 'IPv4-Adresse des gewählten Next Hops', 'MAC-Adresse des Routers beziehungsweise Next Hops'],
          ['passender Eintrag bereits vorhanden', 'keine neue Anfrage erforderlich', 'gespeicherte MAC-Adresse aus der Nachbartabelle'],
        ],
      } },
      { heading: 'ARP Request und ARP Reply', image: { src: '/images/network/arp/arp-request-reply.svg', alt: 'Host A sendet eine ARP-Anfrage als Ethernet-Broadcast; der gesuchte Host B antwortet normalerweise per Unicast', caption: 'Die Anfrage erreicht als Broadcast alle Teilnehmer des lokalen Netzes. Nur der angesprochene Besitzer der Ziel-IPv4-Adresse beantwortet sie regulär; die Antwort wird gewöhnlich direkt an den Fragesteller gesendet.' }, paragraphs: [
        'Kennt Host A die MAC-Adresse zu einer lokalen IPv4-Adresse noch nicht, sendet er einen ARP Request in einem Ethernet-Frame mit der Zieladresse ff:ff:ff:ff:ff:ff. Dadurch prüfen alle Geräte im Broadcastbereich die Anfrage. Der Request lässt sich sinngemäß lesen als: „Wer besitzt 192.0.2.20? Antworte 192.0.2.10.“',
        'Host B erkennt seine eigene IPv4-Adresse im Target Protocol Address-Feld und antwortet mit einem ARP Reply. Dieser wird im Normalfall als Ethernet-Unicast an Host A gesendet. Die Antwort teilt die Zuordnung 192.0.2.20 zu 02:00:00:00:00:20 mit. Host A kann sie in seiner Nachbartabelle speichern und danach den eigentlichen IPv4-Datenverkehr senden.',
      ], table: {
        headers: ['Nachricht', 'Ethernet-Ziel', 'Kernaussage'],
        rows: [
          ['ARP Request', 'ff:ff:ff:ff:ff:ff', 'gesuchte IPv4-Adresse ist bekannt, zugehörige MAC-Adresse wird angefragt'],
          ['ARP Reply', 'gewöhnlich MAC-Adresse des Fragestellers', 'Besitzer nennt seine IPv4-/MAC-Zuordnung'],
        ],
      } },
      { heading: 'Die vier Adressfelder richtig lesen', image: { src: '/images/network/arp/arp-adressfelder.svg', alt: 'Vergleich der vier Adressfelder Sender MAC, Sender IPv4, Target MAC und Target IPv4 in ARP Request und ARP Reply', caption: 'Im Request ist die gesuchte Target Hardware Address unbekannt und wird mit Nullen belegt. Im Reply enthält der Absender seine vollständige IPv4-/MAC-Zuordnung.' }, paragraphs: [
        'ARP bezeichnet IPv4-Adressen als Protocol Addresses und MAC-Adressen als Hardware Addresses. Sowohl Request als auch Reply enthalten Sender Hardware Address, Sender Protocol Address, Target Hardware Address und Target Protocol Address. Entscheidend ist, aus wessen Sicht die Felder gelesen werden: Sender bezeichnet immer den Erzeuger der jeweiligen ARP-Nachricht.',
        'Im Request kennt Host A seine eigene IPv4- und MAC-Adresse sowie die gesuchte IPv4-Adresse von Host B. Die Target Hardware Address ist noch unbekannt und wird bei Ethernet mit 00:00:00:00:00:00 belegt. Im Reply ist Host B der Sender und trägt deshalb seine Daten in die Senderfelder ein; die Daten von Host A stehen nun in den Targetfeldern.',
      ], table: {
        headers: ['ARP-Feld', 'Request von Host A', 'Reply von Host B'],
        rows: [
          ['Sender Hardware Address', 'MAC von Host A', 'MAC von Host B'],
          ['Sender Protocol Address', 'IPv4 von Host A', 'IPv4 von Host B'],
          ['Target Hardware Address', '00:00:00:00:00:00 - noch unbekannt', 'MAC von Host A'],
          ['Target Protocol Address', 'IPv4 von Host B - gesucht', 'IPv4 von Host A'],
        ],
      } },
      { heading: 'Aufbau einer ARP-Nachricht', table: {
        headers: ['Feld', 'Länge bei Ethernet/IPv4', 'Bedeutung / typischer Wert'],
        rows: [
          ['Hardware Type', '16 Bit', '1 für Ethernet'],
          ['Protocol Type', '16 Bit', '0x0800 für IPv4'],
          ['Hardware Address Length', '8 Bit', '6 Byte für eine Ethernet-MAC-Adresse'],
          ['Protocol Address Length', '8 Bit', '4 Byte für eine IPv4-Adresse'],
          ['Operation', '16 Bit', '1 = Request, 2 = Reply'],
          ['Sender Hardware Address', '48 Bit', 'MAC-Adresse des ARP-Senders'],
          ['Sender Protocol Address', '32 Bit', 'IPv4-Adresse des ARP-Senders'],
          ['Target Hardware Address', '48 Bit', 'gesuchte oder bekannte MAC-Adresse des Ziels'],
          ['Target Protocol Address', '32 Bit', 'IPv4-Adresse des ARP-Ziels'],
        ],
      }, paragraphs: [
        'Eine ARP-Nachricht für Ethernet und IPv4 ist 28 Byte groß. Sie wird direkt in einem Ethernet-Frame mit dem EtherType 0x0806 transportiert und besitzt keinen IPv4-Header. Genau deshalb ist ARP nicht einfach ein gewöhnliches Layer-3-Protokoll, obwohl es IPv4-Adressen als Protocol Addresses verarbeitet.',
      ] },
      { heading: 'ARP- beziehungsweise Nachbartabelle', paragraphs: [
        'Gelernte Zuordnungen werden für eine begrenzte Zeit in einer ARP- oder Nachbartabelle gespeichert. Dadurch muss nicht vor jedem IPv4-Paket erneut ein Broadcast gesendet werden. Dynamische Einträge besitzen Zustände und Zeitgeber; das konkrete Verhalten unterscheidet sich zwischen Betriebssystemen.',
        'Ein gespeicherter Eintrag ist kein dauerhafter Beweis für die Identität eines Geräts. Er beschreibt die momentan angenommene Zuordnung auf einem bestimmten Interface. Nach Ablauf, Änderung oder fehlender Erreichbarkeit kann das System die Zuordnung erneut prüfen.',
      ], table: {
        headers: ['System', 'Kompakter Prüfweg', 'Zweck'],
        rows: [
          ['Windows', 'arp -a', 'aktuelle ARP-Einträge aller beziehungsweise ausgewählter Interfaces anzeigen'],
          ['Windows', 'Get-NetNeighbor -AddressFamily IPv4', 'IPv4-Nachbarn mit Interface und Zustand in PowerShell anzeigen'],
          ['Linux', 'ip neigh show', 'Nachbartabelle einschließlich Zuständen anzeigen'],
          ['Linux', 'ip neigh get 192.0.2.20 dev eth0', 'gezielt einen Nachbareintrag auf einem Interface abfragen'],
        ],
      }, bullets: [
        'Ein Ping kann eine ARP-Auflösung auslösen, sofern das Ziel beziehungsweise der Next Hop lokal erreichbar sein soll.',
        'Fehlt der Nachbareintrag dauerhaft im Zustand INCOMPLETE oder FAILED, sind VLAN, Link, IPv4-Konfiguration, Zielerreichbarkeit und Filterregeln zu prüfen.',
        'Statische Einträge sind für Sonderfälle möglich, erhöhen aber den Verwaltungsaufwand und beheben keine falsche Netzplanung.',
      ] },
      { heading: 'ARP Probe, Announcement und Adresskonflikte', paragraphs: [
        'Vor der Verwendung einer IPv4-Adresse kann ein Host mit ARP Probes prüfen, ob die Adresse bereits auf dem Link verwendet wird. Dabei enthält die Sender Protocol Address 0.0.0.0, damit fremde ARP-Caches nicht mit einer noch ungeprüften Zuordnung befüllt werden. Die Target Protocol Address enthält die zu prüfende IPv4-Adresse.',
        'Nach erfolgreicher Prüfung kann ein ARP Announcement die eigene Zuordnung bekannt geben und veraltete Einträge anderer Teilnehmer aktualisieren. Sender und Target Protocol Address enthalten dabei die eigene IPv4-Adresse. Ein Announcement allein ersetzt keine vollständige Konflikterkennung; RFC 5227 beschreibt Probe, Announcement und laufende Konfliktprüfung zusammenhängend.',
      ], table: {
        headers: ['Nachricht', 'Sender IPv4', 'Target IPv4', 'Zweck'],
        rows: [
          ['ARP Probe', '0.0.0.0', 'zu prüfende Adresse', 'vor Nutzung erkennen, ob die Adresse bereits belegt ist'],
          ['ARP Announcement', 'eigene Adresse', 'eigene Adresse', 'Zuordnung bekannt geben und Caches aktualisieren'],
          ['gewöhnlicher ARP Request', 'eigene Adresse', 'Adresse des gesuchten Nachbarn', 'MAC-Adresse für lokale Zustellung ermitteln'],
        ],
      } },
      { heading: 'Proxy ARP und ARP-Sicherheit', paragraphs: [
        'Bei Proxy ARP beantwortet ein Router oder anderes System eine ARP-Anfrage stellvertretend für ein Ziel hinter einem anderen Layer-3-Weg. Der anfragende Host behandelt das Ziel dadurch scheinbar als lokal. Das kann in bestimmten Alt- oder Übergangsszenarien helfen, verschleiert aber Netzgrenzen und sollte nicht mit gewöhnlichem Routing verwechselt werden.',
        'ARP besitzt keine eingebaute Authentisierung. Ein Angreifer oder falsch konfiguriertes Gerät kann gefälschte Zuordnungen verbreiten und Verkehr umleiten oder stören. Dieses Verhalten wird als ARP Spoofing beziehungsweise ARP Poisoning bezeichnet. Switch-Funktionen wie DHCP Snooping und Dynamic ARP Inspection können in verwalteten Netzen helfen, benötigen aber eine korrekte Vertrauens- und Portkonfiguration.',
      ], bullets: [
        'Unerwartete oder häufig wechselnde MAC-Zuordnungen untersuchen, statt nur den Cache wiederholt zu löschen.',
        'Statische ARP-Einträge skalieren schlecht und sind kein allgemeiner Ersatz für Netzsegmentierung und Switch-Schutzfunktionen.',
        'Verschlüsselte Anwendungsprotokolle begrenzen die Folgen einer Umleitung, verhindern jedoch nicht die Störung der lokalen Zustellung.',
      ] },
      { heading: 'IPv6 verwendet Neighbor Discovery statt ARP', paragraphs: [
        'ARP wird für IPv4 verwendet. IPv6 löst lokale Nachbaradressen über das Neighbor Discovery Protocol mit ICMPv6 Neighbor Solicitation und Neighbor Advertisement auf. Dabei kommen gezielte Solicited-Node-Multicastgruppen statt eines Ethernet-Broadcasts an alle Teilnehmer zum Einsatz.',
        'Neighbor Discovery übernimmt zusätzlich Router Discovery, Erreichbarkeitsprüfung, Duplicate Address Detection und weitere Aufgaben. ARP und NDP erfüllen daher bei der Adressauflösung einen ähnlichen Zweck, sind aber weder paketgleich noch vollständig funktionsgleich.',
      ], table: {
        headers: ['Aufgabe', 'IPv4', 'IPv6'],
        rows: [
          ['lokale Adressauflösung', 'ARP Request / Reply', 'Neighbor Solicitation / Advertisement'],
          ['Anfragezustellung', 'Ethernet-Broadcast', 'IPv6-Multicast, meist Solicited-Node-Gruppe'],
          ['Protokolltransport', 'direkt im Ethernet-Frame, EtherType 0x0806', 'ICMPv6 innerhalb eines IPv6-Pakets'],
          ['zusätzliche Funktionen', 'Adresskonfliktprüfung über ergänzende ARP-Verfahren', 'unter anderem Router Discovery, DAD und Neighbor Unreachability Detection'],
        ],
      } },
      { heading: 'ARP-Fehler systematisch eingrenzen', table: {
        headers: ['Prüfschritt', 'Leitfrage'],
        rows: [
          ['1. Routingentscheidung', 'Gilt das Ziel als lokal oder wird die MAC-Adresse eines Next Hops benötigt?'],
          ['2. Interface und VLAN', 'Befinden sich Sender und erwarteter ARP-Partner tatsächlich im selben Layer-2-Broadcastbereich?'],
          ['3. Request', 'Ist ein ARP Request mit korrekter Sender- und Target-IPv4-Adresse sichtbar?'],
          ['4. Reply', 'Antwortet der Besitzer der Adresse und erreicht der Reply den Fragesteller?'],
          ['5. Tabelle', 'Entsteht ein plausibler dynamischer Nachbareintrag auf dem richtigen Interface?'],
          ['6. Konflikt', 'Wird dieselbe IPv4-Adresse von mehreren MAC-Adressen beansprucht?'],
          ['7. Sicherheit', 'Blockieren Port Security, Dynamic ARP Inspection oder andere Regeln die Nachricht berechtigt oder fehlerhaft?'],
        ],
      } },
    ],
    notes: [
      'ARP wird als Grenzfunktion zwischen IPv4 und lokaler Layer-2-Zustellung erklärt und im Lernpfad dem Data Link Layer zugeordnet.',
      'Request und Reply enthalten jeweils vier Adressfelder; deren Rollen werden aus Sicht des jeweiligen Senders eindeutig gegenübergestellt.',
      'Die Remote-Zustellung wird korrigiert: ARP sucht bei entfernten Netzen die MAC-Adresse des lokalen Next Hops und nicht die des entfernten Endgeräts.',
      'ARP-Nachrichten werden direkt in Ethernet gekapselt und besitzen keinen IPv4-Header.',
      'ARP Probe, ARP Announcement und laufende IPv4-Adresskonfliktprüfung werden nach RFC 5227 unterschieden.',
      'Nachbartabelle, Proxy ARP, ARP Spoofing und moderne Diagnosebefehle ergänzen die ursprüngliche Gegenüberstellung.',
      'IPv6 Neighbor Discovery wird als Nachfolger für IPv6 eingeordnet, ohne ARP und NDP gleichzusetzen.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 826 - An Ethernet Address Resolution Protocol', url: 'https://www.rfc-editor.org/rfc/rfc826.html' },
      { label: 'RFC Editor: RFC 5227 - IPv4 Address Conflict Detection', url: 'https://www.rfc-editor.org/rfc/rfc5227.html' },
      { label: 'RFC Editor: RFC 1122 - Requirements for Internet Hosts - Communication Layers', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
      { label: 'RFC Editor: RFC 4861 - Neighbor Discovery for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc4861.html' },
      { label: 'Microsoft Learn: arp command', url: 'https://learn.microsoft.com/windows-server/administration/windows-commands/arp' },
      { label: 'Microsoft Learn: Get-NetNeighbor', url: 'https://learn.microsoft.com/powershell/module/nettcpip/get-netneighbor' },
      { label: 'Linux iproute2: ip-neighbour manual', url: 'https://man7.org/linux/man-pages/man8/ip-neighbour.8.html' },
    ],
  },
  '4-5-ip-header-ipv4-ipv6': {
    reviewedOn: '3. August 2026',
    intro: 'IPv4 und IPv6 transportieren Daten über Netzgrenzen hinweg. Ihr jeweiliger Header enthält alle Informationen, die Endsysteme und Router für Adressierung, Weiterleitung und Verarbeitung benötigen. Diese Lernseite zeigt die Kapselung eines Transportsegments, erklärt jedes Feld der beiden IP-Header, liest reale Hexadezimalbeispiele und ordnet MTU, Path MTU Discovery sowie Fragmentierung ein.',
    sections: [
      { heading: 'Kapselung: Jeder Header gehört zu einer Schicht', image: { src: '/images/network/ip-header/kapselung.svg', alt: 'Anwendungsdaten werden in ein TCP-Segment, ein IP-Paket und anschließend einen Ethernet-Frame gekapselt', caption: 'Beim Senden ergänzt jede Schicht ihre Steuerinformationen. Router verarbeiten und ersetzen die lokale Layer-2-Kapselung, während das IP-Paket grundsätzlich weitertransportiert wird.' }, paragraphs: [
        'Anwendungsdaten werden auf dem Weg durch den Protokollstapel schrittweise gekapselt. Ein Transportprotokoll ergänzt beispielsweise einen TCP- oder UDP-Header. IPv4 oder IPv6 ergänzt davor einen IP-Header. Für die Übertragung auf einem Ethernet-Link wird das vollständige IP-Paket anschließend als Nutzlast eines Ethernet-Frames transportiert.',
        'Der Empfänger entfernt und verarbeitet die Header in umgekehrter Reihenfolge. Ein Router beendet dabei nur die lokale Layer-2-Verbindung: Er entfernt den empfangenen Ethernet-Header, verarbeitet den IP-Header und kapselt das Paket für den nächsten Link neu. MAC-Adressen gelten deshalb nur auf dem jeweiligen Link; IP-Adressen identifizieren die Kommunikation über mehrere Netze hinweg.',
      ], table: {
        headers: ['Schicht', 'Protokolldateneinheit', 'Beispielhafte Bestandteile'],
        rows: [
          ['Anwendung', 'Daten', 'Anwendungsprotokoll und Nutzdaten'],
          ['Transport', 'TCP-Segment / UDP-Datagramm', 'Ports, Sequenzierung oder UDP-Länge'],
          ['Vermittlung', 'IPv4- oder IPv6-Paket', 'IP-Quell- und Zieladresse, Weiterleitungsfelder'],
          ['Sicherung', 'Ethernet-Frame', 'lokale MAC-Adressen, EtherType und FCS'],
          ['Bitübertragung', 'Bits beziehungsweise Symbole', 'physische Übertragung auf dem Medium'],
        ],
      } },
      { heading: 'IPv4-Header: variabel zwischen 20 und 60 Byte', image: { src: '/images/network/ip-header/ipv4-header.svg', alt: 'IPv4-Header im 32-Bit-Raster mit Version, IHL, DSCP, ECN, Total Length, Identification, Flags, Fragment Offset, TTL, Protocol, Checksum, Adressen und Options', caption: 'Ohne Optionen umfasst der IPv4-Header fünf 32-Bit-Zeilen beziehungsweise 20 Byte. Die IHL gibt die tatsächliche Headerlänge in 32-Bit-Wörtern an.' }, paragraphs: [
        'Der IPv4-Header wird in 32-Bit-Zeilen dargestellt. Das vier Bit große IHL-Feld enthält die Headerlänge als Anzahl von 32-Bit-Wörtern. Der Mindestwert 5 bedeutet 5 × 4 Byte = 20 Byte. Der Maximalwert 15 bedeutet 60 Byte. Erst nach dieser Länge beginnt die Nutzlast des IPv4-Pakets.',
        'Die ersten vier Bit enthalten im IPv4-Header immer den Wert 4. Ein IPv6-Paket verwendet einen anderen Headeraufbau und ist nicht an einer 6 innerhalb eines IPv4-Headers zu erkennen.',
      ], table: {
        headers: ['Feld', 'Bits', 'Bedeutung'],
        rows: [
          ['Version', '4', 'Wert 4 kennzeichnet den IPv4-Header'],
          ['IHL', '4', 'Headerlänge in 32-Bit-Wörtern; 5 bis 15'],
          ['DSCP', '6', 'Differentiated Services Code Point für eine konfigurierte Dienstklasse'],
          ['ECN', '2', 'Explicit Congestion Notification für signalisierbare Überlast'],
          ['Total Length', '16', 'gesamtes IPv4-Paket aus Header und Daten; maximal 65.535 Byte'],
          ['Identification', '16', 'unter anderem Zuordnung von Fragmenten eines ursprünglichen Datagramms'],
          ['Flags', '3', 'reserviert, DF = Don\'t Fragment, MF = More Fragments'],
          ['Fragment Offset', '13', 'Position eines Fragments in Einheiten von acht Byte'],
          ['TTL', '8', 'wird von jedem weiterleitenden Router mindestens um 1 vermindert'],
          ['Protocol', '8', 'Typ der enthaltenen Nutzlast, beispielsweise ICMP = 1, TCP = 6 oder UDP = 17'],
          ['Header Checksum', '16', 'Prüfsumme nur über den IPv4-Header; wegen TTL an jedem Router neu berechnet'],
          ['Source Address', '32', 'IPv4-Adresse des Absenders'],
          ['Destination Address', '32', 'IPv4-Adresse des Ziels'],
          ['Options und Padding', '0 bis 320', 'optionale Angaben; Padding richtet den Header auf 32 Bit aus'],
        ],
      } },
      { heading: 'DSCP und ECN teilen sich das frühere ToS-Byte', paragraphs: [
        'Das historisch als Type of Service bezeichnete Byte wird heute in sechs Bit DSCP und zwei Bit ECN aufgeteilt. DSCP kann Pakete einer administrativ festgelegten Behandlungsklasse zuordnen. Daraus entsteht nur dann eine praktische Priorisierung, wenn die beteiligten Geräte passende QoS-Regeln anwenden; ein gesetzter Wert garantiert für sich allein keine bevorzugte Zustellung.',
        'ECN ermöglicht kompatiblen Endsystemen und Netzgeräten, bevorstehende Überlast zu signalisieren, ohne jedes betroffene Paket allein zu diesem Zweck zu verwerfen. Die Wirkung hängt von der Unterstützung des Transportprotokolls und der Netzinfrastruktur ab.',
      ] },
      { heading: 'IPv4-Fragmentierung über drei Felder steuern', paragraphs: [
        'Identification, Flags und Fragment Offset gehören zusammen. Ist ein IPv4-Paket größer als die MTU des nächsten Links, darf ein Router es nur fragmentieren, wenn DF nicht gesetzt ist. Alle erzeugten Fragmente tragen eine passende Identification; der Fragment Offset beschreibt die Position, und MF kennzeichnet, dass weitere Fragmente folgen.',
        'Fragmentierung erhöht Aufwand und Fehleranfälligkeit. Fehlt ein Fragment, kann das ursprüngliche Paket nicht vollständig wieder zusammengesetzt werden. Moderne Kommunikation versucht daher, die Path MTU zu ermitteln und passende Paketgrößen bereits am Sender zu verwenden.',
      ], table: {
        headers: ['Feld / Wert', 'Aussage'],
        rows: [
          ['DF = 1', 'Paket darf unterwegs nicht fragmentiert werden; bei zu kleiner MTU verwerfen und passende ICMP-Meldung senden'],
          ['MF = 1', 'nach diesem Fragment folgen weitere Fragmente'],
          ['MF = 0', 'letztes Fragment oder unfragmentiertes Paket'],
          ['Fragment Offset = 0', 'Paketbeginn beziehungsweise erstes Fragment'],
          ['Offset > 0', 'Position in der ursprünglichen fragmentierbaren Nutzlast, angegeben in 8-Byte-Einheiten'],
        ],
      } },
      { heading: 'IPv4-Hexdump schrittweise lesen', paragraphs: [
        'Ein Hexdump wird Byte für Byte gelesen. Beim Beispiel beginnt der IPv4-Header nach dem Ethernet-EtherType 0x0800 mit 45 00 00 58 4b ff 40 00 80 06 00 00 c0 a8 b2 31 d4 a2 37 c4. Das erste Byte 0x45 enthält zwei Nibbles: Version 4 und IHL 5. Damit ist der Header 20 Byte lang.',
        'Der Beispielwert der Header Checksum ist 0x0000. In einem lokal aufgezeichneten Paket kann dies durch Checksum Offloading entstehen: Die Netzwerkkarte ergänzt oder prüft die Prüfsumme erst außerhalb des Mitschnittpunkts. Auf dem tatsächlich übertragenen IPv4-Paket muss das Feld korrekt gebildet sein.',
      ], table: {
        headers: ['Bytes', 'Feld', 'Auswertung'],
        rows: [
          ['45', 'Version und IHL', 'IPv4, 5 × 4 Byte = 20 Byte Header'],
          ['00', 'DSCP und ECN', 'im Beispiel keine Markierung gesetzt'],
          ['00 58', 'Total Length', '0x0058 = 88 Byte gesamtes IPv4-Paket'],
          ['4b ff', 'Identification', '0x4bff'],
          ['40 00', 'Flags und Offset', 'DF gesetzt, MF nicht gesetzt, Offset 0'],
          ['80', 'TTL', '0x80 = 128'],
          ['06', 'Protocol', 'TCP'],
          ['00 00', 'Header Checksum', 'im Mitschnitt 0; möglichen Offloading-Effekt beachten'],
          ['c0 a8 b2 31', 'Source Address', '192.168.178.49'],
          ['d4 a2 37 c4', 'Destination Address', '212.162.55.196'],
        ],
      } },
      { heading: 'IPv6-Basisheader: fest 40 Byte', image: { src: '/images/network/ip-header/ipv6-header.svg', alt: 'IPv6-Basisheader im 32-Bit-Raster mit Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit sowie 128-Bit-Adressen', caption: 'Der IPv6-Basisheader ist immer 40 Byte lang. Optionale Informationen stehen in verketteten Extension Headern hinter dem Basisheader.' }, paragraphs: [
        'IPv6 vereinfacht den Basisheader und macht ihn auf feste 40 Byte. Optionen stehen nicht in einem variablen Basisheader, sondern in Extension Headern. Diese befinden sich zwischen dem IPv6-Basisheader und dem Header des übergeordneten Protokolls.',
        'Die ersten vier Bit enthalten immer 6. Traffic Class verwendet wie bei IPv4 DSCP und ECN. Ein Flow Label kann Pakete desselben Flows kennzeichnen, damit Systeme eine konsistente Behandlung unterstützen können. Es erzwingt jedoch weder einen bestimmten Pfad noch automatisch eine garantierte Dienstgüte.',
      ], table: {
        headers: ['Feld', 'Bits', 'Bedeutung'],
        rows: [
          ['Version', '4', 'Wert 6 kennzeichnet den IPv6-Basisheader'],
          ['Traffic Class', '8', 'DSCP und ECN analog zur modernen IPv4-Nutzung'],
          ['Flow Label', '20', 'Kennzeichnung eines Flows nach den dafür geltenden Regeln'],
          ['Payload Length', '16', 'Länge hinter dem 40-Byte-Basisheader einschließlich vorhandener Extension Header'],
          ['Next Header', '8', 'Typ des unmittelbar folgenden Headers: Extension Header oder Protokoll der oberen Schicht'],
          ['Hop Limit', '8', 'wird von jedem weiterleitenden Knoten um 1 vermindert'],
          ['Source Address', '128', 'IPv6-Adresse des Absenders'],
          ['Destination Address', '128', 'IPv6-Adresse des aktuellen Ziels; ein Routing Header kann ein späteres Endziel enthalten'],
        ],
      } },
      { heading: 'Extension Header bilden eine Headerkette', paragraphs: [
        'Das Next-Header-Feld zeigt immer auf den unmittelbar folgenden Header. Folgt direkt TCP, enthält es den Wert 6. Ist zuerst ein Routing-, Fragment- oder anderer Extension Header vorhanden, benennt der IPv6-Basisheader diesen. Der Extension Header besitzt wiederum ein Next-Header-Feld, bis schließlich das Protokoll der oberen Schicht erreicht ist.',
        'IPv6-Router fragmentieren Pakete nicht. Nur der Quellknoten darf bei Bedarf einen Fragment Extension Header erzeugen. Trifft ein Router auf einen Link mit zu kleiner MTU, verwirft er das Paket und sendet ICMPv6 Packet Too Big an die Quelle zurück.',
      ], table: {
        headers: ['Beispielkette', 'Next-Header-Folge'],
        rows: [
          ['IPv6 + TCP', 'IPv6 Next Header = 6 (TCP)'],
          ['IPv6 + Routing + TCP', 'IPv6 → Routing Header → TCP'],
          ['IPv6 + Routing + Fragment + UDP', 'IPv6 → Routing Header → Fragment Header → UDP'],
          ['IPv6 ohne Folgeheader', 'Next Header = 59 (No Next Header)'],
        ],
      } },
      { heading: 'IPv6-Hexdump schrittweise lesen', paragraphs: [
        'Im Beispiel beginnt der IPv6-Basisheader nach dem Ethernet-EtherType 0x86dd mit 60 05 e3 1f 00 14 06 ff. Die ersten vier Byte enthalten Version, Traffic Class und Flow Label. Danach folgen Payload Length, Next Header und Hop Limit.',
        'Die beiden 128-Bit-Adressen belegen zusammen 32 der insgesamt 40 Byte des Basisheaders. Beim Ausschreiben werden jeweils zwei aufeinanderfolgende Byte zu einem Hextet zusammengefasst und anschließend nach den IPv6-Regeln gekürzt.',
      ], table: {
        headers: ['Bytes', 'Feld', 'Auswertung'],
        rows: [
          ['60 05 e3 1f', 'Version, Traffic Class, Flow Label', 'Version 6, Traffic Class 0, Flow Label 0x5e31f'],
          ['00 14', 'Payload Length', '0x0014 = 20 Byte hinter dem Basisheader'],
          ['06', 'Next Header', 'TCP folgt unmittelbar'],
          ['ff', 'Hop Limit', '0xff = 255'],
          ['20 03 00 f4 e7 35 07 00 29 95 3a 19 36 b0 e9 70', 'Source Address', '2003:f4:e735:700:2995:3a19:36b0:e970'],
          ['2a 01 bc 80 00 05 01 05 00 00 00 00 9b 85 fa 48', 'Destination Address', '2a01:bc80:5:105::9b85:fa48'],
        ],
      } },
      { heading: 'IPv4- und IPv6-Header im direkten Vergleich', table: {
        headers: ['Eigenschaft', 'IPv4', 'IPv6'],
        rows: [
          ['Basisheader', 'variabel 20 bis 60 Byte', 'fest 40 Byte'],
          ['Adressen', '32 Bit', '128 Bit'],
          ['Paketlänge', 'Total Length enthält Header und Daten', 'Payload Length zählt den Bereich nach dem Basisheader'],
          ['Lebensdauer', 'TTL', 'Hop Limit'],
          ['Folgeprotokoll', 'Protocol', 'Next Header als verkettete Angabe'],
          ['Headerprüfsumme', 'vorhanden; an jedem Router neu berechnen', 'keine Prüfsumme im Basisheader'],
          ['Optionale Informationen', 'Options im variablen Header', 'separate Extension Header'],
          ['Fragmentierung', 'Quelle und gegebenenfalls Router, wenn DF nicht gesetzt', 'nur durch den Quellknoten mit Fragment Header'],
        ],
      } },
      { heading: 'MTU, Link MTU und Path MTU', image: { src: '/images/network/ip-header/mtu-pmtu.svg', alt: 'Ein Pfad mit Link-MTUs 9000, 1500 und 1492 Byte; die kleinste Link-MTU bestimmt die Path MTU', caption: 'Die Path MTU ist die kleinste MTU aller Links auf dem Weg. Ein großer Wert am ersten Link erlaubt nicht automatisch gleich große IP-Pakete auf dem gesamten Pfad.' }, paragraphs: [
        'Die Maximum Transmission Unit eines Links gibt an, wie groß ein Netzwerkschichtpaket sein darf, das ohne Fragmentierung in dessen Layer-2-Nutzlast transportiert wird. Bei gewöhnlichem Ethernet beträgt die IP-MTU typischerweise 1500 Byte. Die 14 Byte Ethernet-Header und 4 Byte FCS gehören nicht zu dieser MTU; Präambel und Interpacket Gap ebenfalls nicht.',
        'Die Path MTU ist die kleinste Link MTU auf dem gesamten Weg. Path MTU Discovery versucht, diesen Wert zu ermitteln. IPv4 verwendet dafür üblicherweise DF und ICMP Destination Unreachable, Fragmentation Needed. IPv6-Router senden ICMPv6 Packet Too Big. Werden diese Rückmeldungen fehlerhaft blockiert, können Verbindungen scheinbar beginnen und bei größeren Paketen hängen bleiben.',
      ], table: {
        headers: ['Technik / Link', 'Typischer IP-MTU-Wert', 'Einordnung'],
        rows: [
          ['Ethernet ohne zusätzliche Kapselung', '1500 Byte', 'weit verbreiteter Standardwert'],
          ['PPPoE über Ethernet', '1492 Byte', 'klassisch 8 Byte PPPoE-/PPP-Aufwand innerhalb der Ethernet-Nutzlast'],
          ['IPv6 Mindest-Link-MTU', '1280 Byte', 'jeder IPv6-Link muss die Anforderungen aus RFC 8200 erfüllen'],
          ['Jumbo Frames', 'häufig etwa 9000 Byte', 'kein einheitlicher Ethernet-Standardwert; muss auf dem gesamten lokalen Pfad zusammenpassen'],
          ['IPv4 576 Byte', 'historische Mindestgröße für Reassembly', 'keine allgemeine ISDN-MTU und nicht als moderner Zielwert missverstehen'],
        ],
      } },
      { heading: 'PPPoE und der Unterschied zwischen MTU und Framegröße', paragraphs: [
        'Bei Ethernet mit 1500 Byte Nutzlast kann ein vollständiges IP-Paket bis 1500 Byte transportiert werden. Ein ungetaggter Ethernet-MAC-Frame umfasst dann vom Destination-MAC-Feld bis zur FCS typischerweise 1518 Byte. Ein einzelnes 802.1Q-Tag erhöht diese Framegröße auf 1522 Byte, ohne die übliche IP-MTU zwingend zu verändern.',
        'Klassisches PPPoE benötigt innerhalb der Ethernet-Nutzlast acht Byte für PPPoE und PPP. Ohne zusätzliche Verfahren bleiben deshalb 1492 Byte für das IP-Paket. Das ist kein größerer Ethernet-Frame, sondern eine kleinere IP-MTU aufgrund der zusätzlichen Kapselung.',
      ], table: {
        headers: ['Beispiel', 'Layer-2-Nutzlast', 'Für das IP-Paket verfügbar'],
        rows: [
          ['Ethernet, MTU 1500', '1500 Byte', '1500 Byte'],
          ['PPPoE auf Ethernet', '1500 Byte', 'typischerweise 1492 Byte nach 8 Byte PPPoE/PPP'],
          ['Ethernet mit 802.1Q', 'IP-MTU häufig weiterhin 1500 Byte', 'Tag vergrößert den Layer-2-Frame um 4 Byte'],
        ],
      } },
      { heading: 'MTU mit einem Transportbehälter vergleichen', paragraphs: [
        'Als Merkhilfe kann ein Transportbehälter dienen: Ein Fahrzeug erlaubt eine begrenzte Gesamtgröße für einen Behälter. Ein Teil davon wird für die äußere Verpackung und Kennzeichnung benötigt; nur der verbleibende Bereich steht für den eigentlichen Inhalt zur Verfügung. Zusätzliche Kapselungen verkleinern den nutzbaren Innenraum, wenn die äußere Maximalgröße gleich bleibt.',
        'Die Analogie hilft beim Verhältnis von Frame, Headern und Nutzdaten, ersetzt aber nicht die Schichtbegriffe. Die Ethernet-MTU bezeichnet die maximal transportierbare Layer-3-PDU, nicht die gesamte Größe einschließlich aller physischen Übertragungsbestandteile.',
      ] },
      { heading: 'Header und MTU systematisch prüfen', table: {
        headers: ['Prüfschritt', 'Leitfrage'],
        rows: [
          ['1. Startposition', 'Beginnt die Analyse wirklich am IP-Header oder enthält der Dump davor einen Ethernet-Header?'],
          ['2. Version', 'Zeigt das erste Nibble 4 oder 6 und wird der passende Headeraufbau verwendet?'],
          ['3. Länge', 'Sind IHL und Total Length bei IPv4 beziehungsweise Payload Length bei IPv6 plausibel?'],
          ['4. Folgeheader', 'Verweist Protocol oder die Next-Header-Kette auf das tatsächlich enthaltene Protokoll?'],
          ['5. Adressen', 'Wurden jeweils vier beziehungsweise sechzehn Byte korrekt gruppiert und umgerechnet?'],
          ['6. Weiterleitung', 'Sind TTL oder Hop Limit ausreichend und werden sie pro Router vermindert?'],
          ['7. MTU', 'Passt die Paketgröße zur kleinsten MTU des Pfads und erreichen notwendige ICMP-Meldungen die Quelle?'],
          ['8. Mitschnitt', 'Können Checksum-, Segmentierungs- oder Empfangs-Offloading die lokale Darstellung beeinflussen?'],
        ],
      } },
    ],
    notes: [
      'Die Seitennummer wurde nach dem Verschieben von ARP lückenlos von 4.6 auf 4.5 geändert.',
      'Die IPv4-Quelladresse c0 a8 b2 31 wird korrekt als 192.168.178.49 statt 192.168.172.49 ausgewertet.',
      'Das frühere ToS-Byte wird in die heutigen Felder DSCP und ECN aufgeteilt und nicht als automatische Prioritätsgarantie beschrieben.',
      'IPv6 Payload Length zählt Extension Header und obere Nutzlast, nicht den 40-Byte-Basisheader.',
      'IPv6 Next Header verweist auf den unmittelbar folgenden Header und kann daher einen Extension Header statt direkt TCP oder UDP benennen.',
      'IPv4- und IPv6-Fragmentierung werden getrennt: IPv6-Router fragmentieren grundsätzlich nicht.',
      'Der Wert 576 Byte wird als historische IPv4-Reassembly-Anforderung und nicht als pauschale ISDN-MTU eingeordnet.',
      'Ethernet-MTU, Framegröße, 802.1Q, PPPoE, Jumbo Frames und Path MTU Discovery werden klar voneinander abgegrenzt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 791 - Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc791.html' },
      { label: 'RFC Editor: RFC 8200 - Internet Protocol, Version 6 Specification', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'RFC Editor: RFC 2474 - Differentiated Services Field', url: 'https://www.rfc-editor.org/rfc/rfc2474.html' },
      { label: 'RFC Editor: RFC 3168 - Explicit Congestion Notification', url: 'https://www.rfc-editor.org/rfc/rfc3168.html' },
      { label: 'RFC Editor: RFC 6864 - Updated Specification of the IPv4 ID Field', url: 'https://www.rfc-editor.org/rfc/rfc6864.html' },
      { label: 'RFC Editor: RFC 1191 - Path MTU Discovery for IPv4', url: 'https://www.rfc-editor.org/rfc/rfc1191.html' },
      { label: 'RFC Editor: RFC 8201 - Path MTU Discovery for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8201.html' },
      { label: 'RFC Editor: RFC 2516 - PPP over Ethernet', url: 'https://www.rfc-editor.org/rfc/rfc2516.html' },
      { label: 'IANA: Protocol Numbers', url: 'https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml' },
    ],
  },
  '4-6-routing': {
    reviewedOn: '3. August 2026',
    intro: 'Routing verbindet unterschiedliche IP-Netze. Endsysteme und Router vergleichen die Zieladresse eines Pakets mit ihrer Routingtabelle, wählen den passendsten Präfixeintrag und bestimmen daraus Ausgangsschnittstelle und nächsten Hop. Diese Lernseite erklärt den Weiterleitungsprozess, statische und dynamische Routen, Metriken sowie die wichtigsten Routingprotokolle.',
    sections: [
      { heading: 'Routing und Forwarding unterscheiden', paragraphs: [
        'Routing bezeichnet das Ermitteln, Austauschen und Auswählen von Wegen zu IP-Netzen. Forwarding ist die eigentliche Weiterleitung eines einzelnen Pakets anhand der daraus entstandenen Weiterleitungstabelle. Ein Router arbeitet dabei an jeder seiner Schnittstellen in einem eigenen Layer-2-Netz und verbindet diese Netze auf Layer 3.',
        'Auch ein PC besitzt eine Routingtabelle. Liegt das Ziel im direkt angeschlossenen Netz, sendet er das Paket unmittelbar an das Ziel. Liegt es außerhalb, übergibt er es an einen passenden Router - häufig an das Standardgateway. Die lokale MAC-Adresse des nächsten Hops wird anschließend über ARP beziehungsweise IPv6 Neighbor Discovery ermittelt.',
        'Router trennen IP-Subnetze und damit auch Broadcast-Domänen. Kollisionsdomänen werden in heutigen Ethernet-Netzen dagegen vor allem durch Switch-Ports getrennt; ihre Verkleinerung ist nicht der eigentliche Zweck des Routings.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Route', 'Wegbeschreibung zu einem Zielpräfix'],
          ['Next Hop', 'nächster Router auf dem Weg zum Ziel'],
          ['Ausgangsschnittstelle', 'lokales Interface, über das das Paket gesendet wird'],
          ['Routingtabelle', 'vom Betriebssystem oder Routingprozess verwaltete Menge bekannter Routen'],
          ['Forwarding-Tabelle', 'für die schnelle Paketweiterleitung aufbereitete Auswahl nutzbarer Routen'],
        ],
      } },
      { heading: 'So wird ein IP-Paket weitergeleitet', image: { src: '/images/network/routing/weiterleitung.svg', alt: 'Entscheidungsweg für die lokale Verarbeitung oder Weiterleitung eines IP-Pakets', caption: 'Die Zieladresse entscheidet zuerst zwischen lokaler Verarbeitung und Weiterleitung. Fehlt jede passende Route einschließlich Default-Route, kann das Paket nicht zugestellt werden.' }, paragraphs: [
        'Nach dem Empfang prüft ein Gerät zuerst, ob die Zieladresse zu ihm selbst gehört. Ein Router sucht für andere Ziele in seiner Routingtabelle. Das konkrete Ziel muss dabei nicht als einzelne Hostroute vorhanden sein: Meist genügt ein passender Netzpräfix, beispielsweise 10.20.0.0/16.',
        'Vor der Weiterleitung vermindert ein IPv4-Router die TTL beziehungsweise ein IPv6-Router das Hop Limit. Er ersetzt die lokale Layer-2-Kapselung für den nächsten Link. Ist keine passende Route vorhanden, wird das Paket verworfen; sofern zulässig, informiert ICMP beziehungsweise ICMPv6 den Absender über die Nichterreichbarkeit.',
      ], table: {
        headers: ['Prüfschritt', 'Ergebnis'],
        rows: [
          ['Zieladresse ist lokal', 'Paket an die lokale Protokollverarbeitung übergeben'],
          ['Passende spezifische Route vorhanden', 'über deren Ausgangsschnittstelle und gegebenenfalls Next Hop senden'],
          ['Nur Default-Route passt', 'an das dort eingetragene Gateway beziehungsweise Interface senden'],
          ['Keine Route passt', 'Paket verwerfen; gegebenenfalls Destination Unreachable melden'],
        ],
      } },
      { heading: 'Die längste Präfixübereinstimmung gewinnt', image: { src: '/images/network/routing/longest-prefix.svg', alt: 'Drei passende Routen für dieselbe Zieladresse, von denen der längste Präfix ausgewählt wird', caption: 'Für 10.20.30.40 passen drei Einträge. 10.20.30.0/24 beschreibt die kleinste und damit spezifischste Zielmenge und wird ausgewählt.' }, paragraphs: [
        'Eine Zieladresse kann zu mehreren Einträgen passen. Dann gilt Longest Prefix Match: Der Eintrag mit der größten Präfixlänge ist am spezifischsten und wird bevorzugt. Diese Regel wird vor einem Vergleich von Metriken angewendet.',
        'Die Default-Route 0.0.0.0/0 beziehungsweise ::/0 besitzt die Präfixlänge 0 und passt zu jeder Zieladresse. Sie wird deshalb nur verwendet, wenn kein spezifischerer Eintrag passt. Eine Hostroute /32 bei IPv4 oder /128 bei IPv6 ist dagegen maximal spezifisch.',
      ], table: {
        headers: ['Eintrag', 'Passt zu 10.20.30.40?', 'Einordnung'],
        rows: [
          ['0.0.0.0/0', 'ja', 'Default-Route, am wenigsten spezifisch'],
          ['10.20.0.0/16', 'ja', 'spezifischer als /0'],
          ['10.20.30.0/24', 'ja', 'längster passender Präfix - wird gewählt'],
          ['10.20.30.40/32', 'nur falls vorhanden', 'Hostroute, maximal spezifisch'],
        ],
      } },
      { heading: 'Bestandteile einer Route', paragraphs: [
        'Die Darstellung unterscheidet sich zwischen Betriebssystemen und Netzwerkgeräten. Inhaltlich benötigt eine Route mindestens ein Zielpräfix und eine Information zur Weiterleitung. Bei einem direkt angeschlossenen Netz genügt oft die Ausgangsschnittstelle; bei einem entfernten Netz wird gewöhnlich zusätzlich ein Next Hop angegeben.',
        'Eine Metrik bewertet Routen innerhalb eines bestimmten Verfahrens. Ihre Bedeutung ist nicht universell: RIP zählt Hops, OSPF addiert Linkkosten, und Betriebssysteme können eigene Schnittstellen- oder Routenmetriken verwenden. Werte verschiedener Routingprotokolle dürfen daher nicht ohne die jeweilige Auswahlregel des Geräts direkt verglichen werden.',
      ], table: {
        headers: ['Feld', 'Beispiel', 'Bedeutung'],
        rows: [
          ['Zielpräfix', '192.168.178.0/24', 'Adressbereich, für den die Route gilt'],
          ['Next Hop / Gateway', '192.168.1.1', 'nächster Router; bei On-Link-Routen nicht erforderlich'],
          ['Interface', 'Ethernet 1 / eth0', 'Ausgangsschnittstelle'],
          ['Metrik / Kosten', '25', 'protokoll- oder systemspezifische Bewertung'],
          ['Quelle', 'connected, static, OSPF, RIP', 'wie die Route gelernt wurde'],
          ['Status', 'active / inactive', 'ob die Route aktuell zur Weiterleitung verwendet werden kann'],
        ],
      } },
      { heading: 'Beispiel einer Routenauswahl', image: { src: '/images/network/routing/routing-beispiel.svg', alt: 'PC, Router und drei Zielnetze mit einer konkreten Routentabelle', caption: 'Der PC kennt sein lokales Netz und eine Default-Route. Der Router besitzt spezifische Routen zu den angeschlossenen und entfernten Netzen.' }, paragraphs: [
        'Der PC 192.168.10.25/24 erreicht 192.168.10.0/24 direkt. Für 10.20.30.40 passt keine spezifische lokale Route, deshalb sendet der PC das Paket an sein Standardgateway 192.168.10.1. Der Router sucht erneut - unabhängig von der Entscheidung des PCs - und verwendet seine Route 10.20.30.0/24 über den Next Hop 172.16.0.2.',
        'Auf jedem Link werden neue lokale MAC-Adressen verwendet. Die IP-Quell- und Zieladresse bleiben bei gewöhnlicher Weiterleitung erhalten; NAT auf der nächsten Lernseite ist ein zusätzlicher Vorgang und nicht Bestandteil des Routings selbst.',
      ], table: {
        headers: ['Zielpräfix', 'Next Hop', 'Ausgang', 'Herkunft'],
        rows: [
          ['192.168.10.0/24', 'direkt', 'LAN', 'verbunden'],
          ['172.16.0.0/30', 'direkt', 'WAN', 'verbunden'],
          ['10.20.30.0/24', '172.16.0.2', 'WAN', 'statisch oder dynamisch gelernt'],
          ['0.0.0.0/0', '203.0.113.1', 'Uplink', 'Default-Route'],
        ],
      } },
      { heading: 'Statisches und dynamisches Routing', paragraphs: [
        'Statische Routen werden administrativ eingetragen und ändern sich nicht selbstständig, wenn sich die Topologie ändert. Sie sind übersichtlich, erzeugen keinen Austausch von Routinginformationen und eignen sich beispielsweise für kleine, stabile Netze, Stub-Netze oder eine definierte Default-Route. Ausweichwege müssen jedoch bewusst geplant und gepflegt werden.',
        'Dynamische Routingprotokolle tauschen Erreichbarkeitsinformationen zwischen Routern aus. Sie können neue oder ausgefallene Wege erkennen und die Routingtabellen neu berechnen. Dies erhöht Skalierbarkeit und Ausfallsicherheit, benötigt aber Konfiguration, Ressourcen und Schutz vor falschen Routinginformationen.',
      ], table: {
        headers: ['Eigenschaft', 'Statisch', 'Dynamisch'],
        rows: [
          ['Einrichtung', 'manuell oder automatisiert vorgegeben', 'Nachbarschaften und Protokollparameter konfigurieren'],
          ['Topologieänderung', 'keine automatische Neuberechnung', 'Protokoll konvergiert auf neue Wege'],
          ['Betriebsaufwand', 'bei vielen Netzen schnell hoch', 'höherer Einstieg, danach automatischer Austausch'],
          ['Typischer Einsatz', 'kleine/stabile Bereiche, Default- und Spezialrouten', 'größere oder redundante Netze'],
          ['Fehlerrisiko', 'veraltete oder falsch eingetragene Route', 'Fehlkonfiguration, falsche Ankündigung oder vorübergehende Schleife'],
        ],
      } },
      { heading: 'Distance Vector und Link State', image: { src: '/images/network/routing/protokollfamilien.svg', alt: 'Vergleich des Informationsaustauschs bei Distance Vector und Link State', caption: 'Distance Vector lernt Entfernungen und Richtungen von Nachbarn. Link State verteilt Zustandsinformationen und berechnet daraus eine Topologiesicht.' }, paragraphs: [
        'Bei klassischen Distance-Vector-Verfahren kennt ein Router vor allem die von Nachbarn gemeldete Entfernung und Richtung zu Zielen. RIP verwendet dafür den Bellman-Ford-Ansatz und die Hop-Anzahl. Schutzmechanismen wie Split Horizon und Route Poisoning begrenzen typische Schleifenprobleme, beseitigen aber nicht jede Konvergenzverzögerung.',
        'Link-State-Protokolle verteilen Link-State-Informationen innerhalb ihres Bereichs. Jeder Router bildet daraus eine Link-State-Datenbank und berechnet mit einem Shortest-Path-First-Verfahren die besten Wege. OSPF und IS-IS gehören in diese Familie. Auch hier können Fehlkonfigurationen oder ein noch nicht konvergierter Zustand vorübergehend zu Problemen führen; „schleifenfrei“ ist daher keine pauschale Garantie.',
        'EIGRP wird häufig als Advanced Distance Vector bezeichnet. Es ist deshalb fachlich sauberer, EIGRP nicht einfach mit klassischem RIP gleichzusetzen. Für Netzwerkgrundlagen genügt die Einordnung, dass unterschiedliche Protokolle verschiedene Algorithmen und Metriken verwenden.',
      ], table: {
        headers: ['Eigenschaft', 'Distance Vector', 'Link State'],
        rows: [
          ['Grundidee', 'Entfernung und Richtung aus Nachbarinformationen', 'Topologie aus verteilten Link-Zuständen'],
          ['Beispiele', 'RIP; EIGRP als weiterentwickelte Variante', 'OSPF, IS-IS'],
          ['Algorithmischer Bezug', 'Bellman-Ford bei RIP', 'Shortest Path First / Dijkstra'],
          ['Austausch', 'RIP sendet periodische und ausgelöste Updates', 'Link-State-Informationen werden bei Änderungen geflutet und aktualisiert'],
          ['Metrik', 'bei RIP Hop-Anzahl', 'bei OSPF aufsummierte Linkkosten'],
          ['Einsatz', 'RIP heute vor allem Lehr-, Alt- oder Spezialumgebungen', 'häufig in größeren Unternehmens- und Providernetzen'],
        ],
      } },
      { heading: 'Weitere Strategien historisch und fachlich einordnen', paragraphs: [
        'Bei einem zentralisierten Ansatz sammelt eine zentrale Instanz Zustandsinformationen und berechnet daraus Wege. Die ältere Bezeichnung Routing Control Center ist im heutigen IP-Unterricht unüblich, die Grundidee lebt aber in Software-Defined Networking und zentralen Controllern weiter. Die tatsächlich weiterleitenden Geräte benötigen dennoch lokale Regeln und einen sinnvollen Umgang mit dem Ausfall der Steuerung.',
        'Isoliertes Routing trifft Entscheidungen nur aus lokal verfügbaren Informationen, ohne eine vollständige Topologiesicht mit anderen Routern abzugleichen. Die in älteren Darstellungen genannten Verfahren sind keine gleichwertigen heutigen Routingprotokollfamilien, beschreiben aber besondere Entscheidungsprinzipien.',
      ], table: {
        headers: ['Begriff', 'Kompakte Einordnung'],
        rows: [
          ['Zentralisiertes Routing', 'eine zentrale Steuerung sammelt Informationen und berechnet oder verteilt Weiterleitungsregeln'],
          ['Isoliertes Routing', 'ein Knoten entscheidet nur anhand eigener beziehungsweise unmittelbar beobachteter Informationen'],
          ['Hot Potato Routing', 'Verkehr wird möglichst früh an ein anderes Netz beziehungsweise den nächstgelegenen geeigneten Ausgang übergeben'],
          ['Broadcast Routing', 'ein Paket wird über mehrere oder alle geeigneten Ausgänge verteilt; nur für besondere Aufgaben sinnvoll und gegen Schleifen zu begrenzen'],
          ['Backward Learning', 'ein Gerät lernt aus der Eingangsrichtung empfangener Pakete einen Rückweg zum Absender; als Prinzip eher aus älteren oder speziellen Verfahren bekannt'],
        ],
      } },
      { heading: 'Konvergenz, Redundanz und Equal-Cost-Pfade', paragraphs: [
        'Konvergenz bezeichnet den Zustand, in dem die beteiligten Router nach einer Änderung wieder eine konsistente Sicht auf die erreichbaren Wege besitzen. Während der Übergangszeit können Pakete verworfen, über Umwege gesendet oder in einer Schleife weitergeleitet werden. Deshalb sind schnelle Fehlererkennung, korrektes Protokolldesign und ausreichende Redundanz wichtig.',
        'Existieren mehrere gleichwertige Wege zum selben Präfix, können viele Router Equal-Cost Multi-Path nutzen. Die Last wird dabei typischerweise anhand eines Hashes über Merkmale eines Datenstroms verteilt, damit zusammengehörige Pakete möglichst denselben Pfad verwenden. ECMP bedeutet nicht, dass jedes einzelne Paket abwechselnd über einen anderen Weg gesendet werden muss.',
      ] },
      { heading: 'Routingtabellen praktisch lesen', paragraphs: [
        'Windows, Linux und Netzwerkbetriebssysteme zeigen Routinginformationen unterschiedlich an. Entscheidend ist, Zielpräfix, Next Hop, Ausgangsschnittstelle, Metrik und Herkunft der Route zu erkennen. Änderungen sollten nur mit administrativen Rechten und einem klaren Rückweg vorgenommen werden - besonders auf entfernten Systemen.',
      ], table: {
        headers: ['System', 'Anzeige', 'Typische Verwaltung'],
        rows: [
          ['Windows PowerShell', 'Get-NetRoute', 'New-NetRoute, Set-NetRoute, Remove-NetRoute'],
          ['Windows klassisch', 'route print', 'route add / route delete'],
          ['Linux mit iproute2', 'ip route; ip -6 route', 'ip route add / replace / del'],
          ['Router/Firewall', 'herstellerspezifische Routing- oder Forwarding-Tabelle', 'CLI, Weboberfläche oder zentrale Verwaltung'],
        ],
      } },
      { heading: 'Fehlersuche in sinnvoller Reihenfolge', table: {
        headers: ['Schritt', 'Prüfung'],
        rows: [
          ['1. Lokale Adressierung', 'IP-Adresse, Präfixlänge und Interface-Status korrekt?'],
          ['2. Ziel einordnen', 'Ist das Ziel lokal oder muss ein Router genutzt werden?'],
          ['3. Routenauswahl', 'Welcher längste Präfix passt tatsächlich?'],
          ['4. Next Hop', 'Ist das Gateway über die angegebene Schnittstelle erreichbar?'],
          ['5. Rückweg', 'Besitzt die Gegenseite eine Route zurück zum Quellnetz?'],
          ['6. Paketpfad', 'tracert beziehungsweise traceroute zeigt, bis zu welchem Hop die Weiterleitung funktioniert'],
          ['7. Filter und NAT', 'Blockiert eine Firewall oder verändert NAT die Kommunikation?'],
          ['8. Dynamisches Routing', 'Nachbarschaft, gelernte Präfixe, Metriken und Konvergenzzustand prüfen'],
        ],
      } },
    ],
    notes: [
      'Routing und Forwarding werden getrennt und die Rolle der Weiterleitungstabelle ergänzt.',
      'Die Routenauswahl wird korrekt über Longest Prefix Match vor einer Metrikbewertung erklärt.',
      'Metrik wird nicht mehr pauschal als Anzahl von Gateways definiert, sondern protokoll- und systemspezifisch eingeordnet.',
      'Die Aussage, bei Link-State-Routing könnten keine Schleifen auftreten, wurde korrigiert.',
      'EIGRP wird als weiterentwickeltes Distance-Vector-Verfahren und nicht als identisch mit klassischem RIP dargestellt.',
      'Zentralisiertes und isoliertes Routing sowie Hot Potato, Broadcast Routing und Backward Learning bleiben erhalten, werden aber historisch beziehungsweise als spezielle Prinzipien eingeordnet.',
      'IPv4 und IPv6, direkt angeschlossene Routen, Default-Routen, Next Hop, ECMP, Konvergenz und Rückwegprüfung wurden ergänzt.',
      'Die Beispielroute nutzt Dokumentationsadressen statt zufälliger öffentlicher Netze.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1812 - Requirements for IP Version 4 Routers', url: 'https://www.rfc-editor.org/rfc/rfc1812.html' },
      { label: 'RFC Editor: RFC 7608 - IPv6 Prefix Length Recommendation for Forwarding', url: 'https://www.rfc-editor.org/rfc/rfc7608.html' },
      { label: 'RFC Editor: RFC 2453 - RIP Version 2', url: 'https://www.rfc-editor.org/rfc/rfc2453.html' },
      { label: 'RFC Editor: RFC 2328 - OSPF Version 2', url: 'https://www.rfc-editor.org/rfc/rfc2328.html' },
      { label: 'Microsoft Learn: Get-NetRoute', url: 'https://learn.microsoft.com/powershell/module/nettcpip/get-netroute' },
      { label: 'Linux iproute2: ip-route manual', url: 'https://man7.org/linux/man-pages/man8/ip-route.8.html' },
    ],
  },
  '4-7-nat-pat': {
    reviewedOn: '3. August 2026',
    intro: 'Network Address Translation verändert IP-Adressen und bei der heute üblichen Portübersetzung zusätzlich Transportkennungen. Dadurch können private IPv4-Netze mit öffentlichen Netzen kommunizieren und viele Verbindungen eine öffentliche Adresse teilen. Diese Lernseite trennt NAT, NAPT/PAT, SNAT, DNAT, Masquerading und Portweiterleitung und erklärt Zustände, Grenzen sowie NAT-Traversal.',
    sections: [
      { heading: 'Warum IPv4-NAT eingesetzt wird', image: { src: '/images/network/nat-pat/nat-grundprinzip.svg', alt: 'Mehrere private IPv4-Geräte teilen über einen NAT-Router eine öffentliche IPv4-Adresse', caption: 'Das NAT-Gateway liegt zwischen zwei Adressbereichen. Es übersetzt die internen Verbindungen auf eine öffentliche Adresse und ordnet Antworten wieder zu.' }, paragraphs: [
        'Private IPv4-Adressen sind im öffentlichen Internet nicht global routbar. Ein NAT-Gateway verbindet den privaten und den öffentlichen Adressbereich, indem es Adressinformationen beim Weiterleiten verändert. Am häufigsten geschieht dies am Internetzugang eines Haushalts oder Unternehmens.',
        'In der Alltagssprache wird die gemeinsame Nutzung einer öffentlichen IPv4-Adresse oft einfach NAT genannt. Technisch handelt es sich dabei meistens um Network Address and Port Translation, kurz NAPT, beziehungsweise Port Address Translation, kurz PAT. Neben der Adresse werden Transportkennungen wie TCP- oder UDP-Ports umgesetzt.',
      ], table: {
        headers: ['Privater IPv4-Bereich', 'Präfix', 'Typischer Einsatz'],
        rows: [
          ['10.0.0.0 bis 10.255.255.255', '10.0.0.0/8', 'große private Netze'],
          ['172.16.0.0 bis 172.31.255.255', '172.16.0.0/12', 'private Netze unterschiedlicher Größe'],
          ['192.168.0.0 bis 192.168.255.255', '192.168.0.0/16', 'häufig in Heim- und kleinen Unternehmensnetzen'],
          ['100.64.0.0 bis 100.127.255.255', '100.64.0.0/10', 'Shared Address Space für Carrier-Grade NAT; kein RFC-1918-Bereich'],
        ],
      } },
      { heading: 'NAT und PAT sauber unterscheiden', paragraphs: [
        'Basic NAT bildet eine IP-Adresse auf eine andere IP-Adresse ab. Dafür kann ein Pool externer Adressen verwendet werden. PAT beziehungsweise NAPT ergänzt diese Abbildung um Ports oder vergleichbare Transportkennungen. Dadurch lassen sich viele gleichzeitige Verbindungen verschiedener interner Geräte über dieselbe externe IPv4-Adresse unterscheiden.',
        'Bei TCP und UDP ist eine Kommunikation durch Quell-IP, Quellport, Ziel-IP, Zielport und Protokoll eindeutig beschreibbar. Das NAT-Gateway muss die zugehörigen Prüfsummen nach einer Änderung ebenfalls anpassen. Bei ICMP können statt Ports beispielsweise Query-Identifier zur Zuordnung dienen.',
      ], table: {
        headers: ['Verfahren', 'Geänderte Angaben', 'Typischer Zweck'],
        rows: [
          ['Basic NAT', 'IP-Adresse', 'Adressbereiche statisch oder dynamisch abbilden'],
          ['NAPT / PAT', 'IP-Adresse und Transportkennung', 'viele Sitzungen über eine oder wenige externe Adressen multiplexen'],
          ['SNAT', 'Quelladresse, gegebenenfalls Quellport', 'ausgehenden Verkehr übersetzen'],
          ['DNAT', 'Zieladresse, gegebenenfalls Zielport', 'eingehenden Verkehr zu einem internen Ziel lenken'],
          ['Twice NAT', 'Quell- und Zielangaben', 'beide Seiten derselben Kommunikation übersetzen'],
        ],
      } },
      { heading: 'SNAT und PAT bei einer ausgehenden Verbindung', image: { src: '/images/network/nat-pat/pat-ablauf.svg', alt: 'Ausgehende TCP-Verbindungen werden auf verschiedene externe Quellports derselben öffentlichen IPv4-Adresse abgebildet', caption: 'Die externen Portnummern unterscheiden die Sitzungen. Antworten an 203.0.113.8:50001 und :50002 können dadurch den richtigen internen Geräten zugeordnet werden.' }, paragraphs: [
        'Beginnt ein internes Gerät eine Verbindung, ersetzt das Gateway die private Quelladresse durch eine externe Adresse. Bei PAT wählt oder erhält die Verbindung zusätzlich einen externen Quellport. Das Ziel im Internet sieht deshalb das NAT-Gateway als Kommunikationspartner auf IP-Ebene.',
        'Bei der Rückrichtung findet das Gateway anhand des externen Zielports und weiterer Sitzungsmerkmale den passenden Eintrag. Es stellt die interne Zieladresse und den internen Zielport wieder her. Die Zuordnung ist zustandsbehaftet und läuft nach Protokoll- und Implementierungsregeln ab, wenn sie nicht mehr benötigt wird.',
      ], table: {
        headers: ['Intern', 'Übersetzte Außenseite', 'Ziel'],
        rows: [
          ['192.168.10.25:51520 TCP', '203.0.113.8:50001 TCP', '198.51.100.20:443'],
          ['192.168.10.30:51520 TCP', '203.0.113.8:50002 TCP', '198.51.100.20:443'],
          ['192.168.10.40:53000 UDP', '203.0.113.8:50003 UDP', '192.0.2.53:53'],
        ],
      } },
      { heading: 'NAT-Tabelle, Bindings und Sitzungszustand', paragraphs: [
        'Die Begriffe NAT-Tabelle und Session-Tabelle werden je nach Hersteller unterschiedlich verwendet. Fachlich hilfreich ist die Trennung zwischen einem Translation Binding und dem Zustand einer konkreten Kommunikation. Ein Binding beschreibt die Abbildung eines internen Transportendpunkts auf die externe Seite. Ein Sitzungs- oder Connection-Tracking-Eintrag kann zusätzlich Gegenstelle, Protokollstatus, Zeitstempel und Zeitüberschreitungen enthalten.',
        'Eine Firewall kann dieselben Verbindungsinformationen zur Zustandsprüfung nutzen, NAT und Firewall sind dennoch verschiedene Funktionen. NAT allein ist keine Sicherheitsrichtlinie. Es verändert Adressinformationen, entscheidet aber nicht automatisch nach einem vollständigen Regelwerk, welcher Verkehr erlaubt sein soll.',
      ], table: {
        headers: ['Information', 'Beispiel', 'Aufgabe'],
        rows: [
          ['Inside Local', '192.168.10.25:51520', 'interner Transportendpunkt'],
          ['Outside Mapping', '203.0.113.8:50001', 'von außen sichtbare Abbildung'],
          ['Remote Endpoint', '198.51.100.20:443', 'Gegenstelle der Kommunikation'],
          ['Protokoll', 'TCP', 'getrennte Namensräume und Zustandslogik'],
          ['Zustand / Timer', 'ESTABLISHED / Restzeit', 'Lebensdauer und Rückverkehr verwalten'],
        ],
      } },
      { heading: 'Masquerading und dynamische WAN-Adressen', paragraphs: [
        'Masquerading bezeichnet in vielen Systemen eine Form von dynamischem SNAT beziehungsweise PAT, bei der die aktuell am externen Interface vorhandene Adresse verwendet wird. Das ist für Internetanschlüsse praktisch, deren öffentliche IPv4-Adresse wechseln kann.',
        'Bei einer festen öffentlichen Adresse kann eine explizite SNAT-Regel leichter nachvollziehbar sein. Der genaue Sprachgebrauch und die Konfiguration unterscheiden sich zwischen Linux, Firewalls und Herstellern; entscheidend bleibt, welche Quelladresse und gegebenenfalls welcher Port tatsächlich abgebildet werden.',
      ], table: {
        headers: ['Eigenschaft', 'Explizites SNAT', 'Masquerading'],
        rows: [
          ['Externe Adresse', 'in der Regel fest in der Regel angegeben', 'vom Ausgangsinterface übernommen'],
          ['Geeignet für', 'statische öffentliche Adresse oder Adresspool', 'dynamisch zugewiesene WAN-Adresse'],
          ['Portübersetzung', 'je nach Regel möglich', 'bei gemeinsamer Adresse typischerweise enthalten'],
        ],
      } },
      { heading: 'DNAT und Portweiterleitung', image: { src: '/images/network/nat-pat/portweiterleitung.svg', alt: 'Eine eingehende HTTPS-Verbindung wird von einer öffentlichen Adresse zu einem internen Webserver weitergeleitet', caption: 'Die Regel übersetzt das externe Ziel 203.0.113.8:443 auf 192.168.10.50:443. Der Rückweg muss durch dasselbe NAT-Gateway passen.' }, paragraphs: [
        'Bei DNAT wird die Zieladresse und gegebenenfalls der Zielport eines eingehenden Pakets verändert. Eine Portweiterleitung ist ein typischer Anwendungsfall: Eine Verbindung an einer öffentlichen Adresse und einem festgelegten Port wird an einen internen Server weitergegeben.',
        'Die Rückpakete müssen passend zur ursprünglichen Abbildung übersetzt werden. Dafür benötigt das Gateway den Verbindungszustand und einen korrekten Rückweg. Eine Weiterleitung sollte nur für tatsächlich benötigte Dienste eingerichtet und durch Firewallregeln, aktuelle Software, starke Authentisierung und Protokollverschlüsselung geschützt werden.',
      ], table: {
        headers: ['Außen', 'Internes Ziel', 'Beispiel'],
        rows: [
          ['203.0.113.8:443 TCP', '192.168.10.50:443 TCP', 'HTTPS-Server'],
          ['203.0.113.8:2222 TCP', '192.168.10.60:22 TCP', 'externer Port 2222 auf internen SSH-Port 22'],
          ['203.0.113.8:51820 UDP', '192.168.10.70:51820 UDP', 'VPN-Endpunkt'],
        ],
      } },
      { heading: 'NAT-Verhalten nicht mit alten Cone-Klassen verwechseln', paragraphs: [
        'Die älteren Begriffe Full Cone, Restricted Cone, Port Restricted Cone und Symmetric NAT vermischen Mapping- und Filterverhalten. Für eine präzisere Beschreibung werden diese Eigenschaften getrennt betrachtet: Welche externe Abbildung entsteht, und von welchen externen Endpunkten wird Rückverkehr akzeptiert?',
        'Endpoint-Independent Mapping verwendet für denselben internen Endpunkt grundsätzlich dieselbe externe Abbildung, unabhängig von der Gegenstelle. Bei Address- oder Address-and-Port-Dependent Mapping kann sich die Abbildung je nach Ziel unterscheiden. Filtering beschreibt davon getrennt, welche Gegenstellen an ein bestehendes Mapping senden dürfen.',
      ], table: {
        headers: ['Eigenschaft', 'Frage'],
        rows: [
          ['Endpoint-Independent Mapping', 'Bleibt die externe Abbildung für verschiedene Gegenstellen gleich?'],
          ['Address-Dependent Mapping', 'Hängt die Abbildung von der Ziel-IP ab?'],
          ['Address-and-Port-Dependent Mapping', 'Hängt sie von Ziel-IP und Zielport ab?'],
          ['Endpoint-Independent Filtering', 'Darf grundsätzlich jede externe Gegenstelle das vorhandene Mapping erreichen?'],
          ['Address-Dependent Filtering', 'Muss das interne Gerät zuvor an diese externe IP gesendet haben?'],
          ['Address-and-Port-Dependent Filtering', 'Muss es zuvor genau an diese externe IP und diesen Port gesendet haben?'],
        ],
      } },
      { heading: 'STUN, ICE und TURN für NAT-Traversal', image: { src: '/images/network/nat-pat/stun-ice-turn.svg', alt: 'STUN ermittelt eine öffentliche Abbildung, ICE prüft Kandidaten und TURN stellt bei Bedarf einen Relay-Pfad bereit', caption: 'STUN ist ein Werkzeug innerhalb einer Traversal-Lösung. ICE koordiniert die Verbindungsprüfung; wenn kein direkter Pfad funktioniert, kann TURN den Verkehr weiterleiten.' }, paragraphs: [
        'STUN ermöglicht einem Endpunkt unter anderem, die vom NAT zugewiesene öffentliche IP-Adresse und den Port zu ermitteln, Konnektivität zu prüfen und ein Binding durch Keep-alives aufrechtzuerhalten. STUN ist meist UDP-basiert, kann laut aktueller Spezifikation aber auch über weitere Transportvarianten genutzt werden.',
        'STUN allein garantiert keine direkte bidirektionale Verbindung. In Echtzeitkommunikation wird es häufig innerhalb von ICE eingesetzt. ICE sammelt mögliche Verbindungswege und prüft Kandidatenpaare. Ist keine geeignete direkte Verbindung möglich, kann TURN als Relay dienen, über das die Nutzdaten laufen.',
      ], table: {
        headers: ['Baustein', 'Hauptaufgabe'],
        rows: [
          ['STUN', 'öffentliche Abbildung ermitteln, Konnektivitätsprüfung und Keep-alive unterstützen'],
          ['ICE', 'mehrere lokale, reflexive und Relay-Kandidaten prüfen und einen funktionierenden Pfad auswählen'],
          ['TURN', 'Daten über einen Relay-Server transportieren, wenn ein direkter Pfad nicht funktioniert'],
        ],
      } },
      { heading: 'Grenzen, Doppel-NAT und Carrier-Grade NAT', paragraphs: [
        'NAT durchbricht das einfache Ende-zu-Ende-Adressmodell. Anwendungen, die Adressen oder Ports in ihren Nutzdaten übertragen, eingehende Verbindungen erwarten oder Ende-zu-Ende-Schutz über veränderte Header benötigen, können zusätzliche Verfahren erfordern. Portknappheit, Zeitüberschreitungen und schwerer nachvollziehbare Protokollpfade erschweren Betrieb und Fehlersuche.',
        'Bei Doppel-NAT durchläuft die Verbindung zwei Übersetzungsstufen, beispielsweise einen eigenen Router hinter einem Providerrouter. Carrier-Grade NAT teilt zusätzlich eine öffentliche IPv4-Adresse zwischen mehreren Anschlüssen und verwendet dafür häufig 100.64.0.0/10. Eine Portweiterleitung am eigenen Router genügt dann nicht, weil die vorgelagerte Übersetzungsstufe ebenfalls berücksichtigt werden müsste.',
      ], table: {
        headers: ['Symptom', 'Mögliche Ursache'],
        rows: [
          ['Portweiterleitung bleibt von außen unerreichbar', 'CGN, Doppel-NAT, Firewall, falscher Rückweg oder Dienst lauscht nicht'],
          ['Telefonie oder Echtzeitmedien nur einseitig', 'abweichendes Mapping/Filtering, kurze UDP-Timer oder fehlerhafte Kandidatenauswahl'],
          ['Viele Verbindungen schlagen sporadisch fehl', 'Port- oder Zustandstabellen erschöpft'],
          ['Protokoll funktioniert ohne NAT, aber nicht mit NAT', 'Adresse/Port in Nutzdaten, fehlender ALG-Support oder Ende-zu-Ende-Abhängigkeit'],
        ],
      } },
      { heading: 'IPv6: globale Adressen, Firewall und Übersetzung', paragraphs: [
        'IPv6 stellt einen sehr großen globalen Adressraum bereit. Geräte können global eindeutige Adressen besitzen, sodass die bei IPv4 übliche Adress- und Portteilung nicht zur Adressersparnis benötigt wird. Das bedeutet nicht, dass jedes IPv6-Gerät ungefiltert erreichbar sein sollte: Eine zustandsbehaftete Firewall kann eingehende Verbindungen blockieren, ohne Adressen zu übersetzen.',
        'Für Übergänge zwischen IPv6- und IPv4-Netzen existieren spezielle Verfahren wie NAT64. Sie lösen ein Interworking-Problem zwischen Adressfamilien und sind nicht mit dem gewöhnlichen IPv4-PAT am Heimanschluss gleichzusetzen. IPv6-Präfixübersetzung und Provideranforderungen sind Spezialthemen; in einem normalen Dual-Stack-Netz sollte zunächst natives Routing mit klaren Firewallregeln bevorzugt werden.',
      ], table: {
        headers: ['Aussage', 'Einordnung'],
        rows: [
          ['IPv6 macht eine Firewall überflüssig', 'falsch - Erreichbarkeit und Sicherheitsrichtlinie bleiben getrennte Aufgaben'],
          ['IPv6 benötigt PAT zur Adressersparnis', 'im normalen IPv6-Betrieb nein'],
          ['NAT64 verbindet IPv6-Clients mit IPv4-Diensten', 'ja, als gezieltes Übergangsverfahren zusammen mit passender DNS-/Netzinfrastruktur'],
          ['Private Adressen sind automatisch sicher', 'falsch - Adressbereich ersetzt keine Zugriffskontrolle'],
        ],
      } },
      { heading: 'NAT-Probleme systematisch prüfen', table: {
        headers: ['Schritt', 'Prüfung'],
        rows: [
          ['1. Adressbereiche', 'Welche privaten, öffentlichen oder Shared-Adressen liegen an jeder Stufe an?'],
          ['2. Route und Rückweg', 'Erreichen Hin- und Rückpakete dasselbe zuständige Gateway?'],
          ['3. Regelrichtung', 'Wird Quelle oder Ziel auf der richtigen Schnittstelle und in der richtigen Richtung übersetzt?'],
          ['4. Binding', 'Existiert ein passender Translation- beziehungsweise Connection-Tracking-Eintrag?'],
          ['5. Ports und Protokoll', 'Stimmen TCP/UDP, externer Port, interner Port und Serverzustand?'],
          ['6. Firewall', 'Erlaubt die Sicherheitsrichtlinie den Verkehr unabhängig von der NAT-Regel?'],
          ['7. Weitere NAT-Stufe', 'Liegt Doppel-NAT oder Carrier-Grade NAT vor?'],
          ['8. Mitschnitt', 'Zeigen Paketmitschnitte auf Innen- und Außenseite die erwartete Übersetzung?'],
        ],
      } },
    ],
    notes: [
      'Die im Alltag NAT genannte gemeinsame IPv4-Nutzung wird fachlich als NAPT beziehungsweise PAT eingeordnet.',
      'NAT-, Binding-, Sitzungs- und Connection-Tracking-Zustand werden unterschieden, ohne herstellerspezifische Tabellennamen als allgemeingültig darzustellen.',
      'NAT wird ausdrücklich von einer Firewall und einer Sicherheitsrichtlinie getrennt.',
      'Masquerading wird als dynamische Form von SNAT/PAT mit der Interfaceadresse erklärt.',
      'Portweiterleitung enthält DNAT, Rückübersetzung, Rückweg und Sicherheitsanforderungen.',
      'Die alten Cone-Klassen werden durch die getrennte Betrachtung von Mapping und Filtering aktualisiert.',
      'STUN wird nach RFC 8489 als Werkzeug und nicht als vollständige NAT-Traversal-Lösung beschrieben; ICE und TURN wurden ergänzt.',
      'Doppel-NAT, Carrier-Grade NAT, 100.64.0.0/10, Portknappheit und moderne Fehlersuche wurden ergänzt.',
      'IPv6 wird ohne den Fehlschluss eingeordnet, globale Adressen ersetzten Firewallregeln; NAT64 wird als Übergangsverfahren ergänzt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1918 - Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918.html' },
      { label: 'RFC Editor: RFC 2663 - NAT Terminology and Considerations', url: 'https://www.rfc-editor.org/rfc/rfc2663.html' },
      { label: 'RFC Editor: RFC 4787 - NAT Behavioral Requirements for UDP', url: 'https://www.rfc-editor.org/rfc/rfc4787.html' },
      { label: 'RFC Editor: RFC 7857 - Updates to NAT Behavioral Requirements', url: 'https://www.rfc-editor.org/rfc/rfc7857.html' },
      { label: 'RFC Editor: RFC 8489 - Session Traversal Utilities for NAT', url: 'https://www.rfc-editor.org/rfc/rfc8489.html' },
      { label: 'RFC Editor: RFC 8445 - Interactive Connectivity Establishment', url: 'https://www.rfc-editor.org/rfc/rfc8445.html' },
      { label: 'RFC Editor: RFC 8656 - Traversal Using Relays around NAT', url: 'https://www.rfc-editor.org/rfc/rfc8656.html' },
      { label: 'RFC Editor: RFC 6598 - Shared Address Space', url: 'https://www.rfc-editor.org/rfc/rfc6598.html' },
      { label: 'RFC Editor: RFC 6146 - Stateful NAT64', url: 'https://www.rfc-editor.org/rfc/rfc6146.html' },
    ],
  },
  '5-1-uebersicht-transport-layer': {
    reviewedOn: '4. August 2026',
    intro: 'Die Transportschicht stellt Anwendungen eine Ende-zu-Ende-Kommunikation zwischen Prozessen bereit. Sie ordnet Daten mithilfe von Ports den richtigen Anwendungen zu und kann - abhängig vom verwendeten Protokoll - Verbindungen, Segmentierung, Reihenfolge, Zuverlässigkeit, Flusssteuerung und Überlastkontrolle bereitstellen. Diese Übersicht grenzt die allgemeinen Layer-4-Aufgaben von den Eigenschaften einzelner Protokolle ab.',
    sections: [
      { heading: 'Von Host-zu-Host zu Prozess-zu-Prozess', image: { src: '/images/network/transport-layer/ende-zu-ende.svg', alt: 'Die Transportschicht verbindet Anwendungen auf zwei Endsystemen über mehrere Netze hinweg', caption: 'IP bringt Pakete zum Zielhost. Die Transportschicht ordnet die Kommunikation dort dem richtigen Prozess zu und stellt den vom Protokoll angebotenen Transportdienst bereit.' }, paragraphs: [
        'Die Vermittlungsschicht transportiert IP-Pakete zwischen Endsystemen. Die Transportschicht ergänzt darüber eine logische Kommunikation zwischen Anwendungsprozessen. Zwischenliegende Router leiten IP-Pakete weiter, sind aber normalerweise nicht Endpunkt der TCP-, UDP- oder QUIC-Kommunikation.',
        'Für Anwendungen erscheint der Transport weitgehend unabhängig von den konkreten Übertragungsmedien und Zwischenroutern. Vollständig transparent ist er dennoch nicht: Verzögerung, Verlust, verfügbare Bandbreite, MTU und Pfadänderungen beeinflussen den Dienst, den ein Transportprotokoll bereitstellen kann.',
      ], table: {
        headers: ['Ebene', 'Adressiert', 'Beispiel'],
        rows: [
          ['Anwendung', 'Dienst oder Anwendungsfunktion', 'HTTPS, DNS, SSH'],
          ['Transport', 'Prozess beziehungsweise Transportendpunkt', 'TCP-/UDP-Port oder QUIC-Verbindungskennung'],
          ['Vermittlung', 'Netzinterface beziehungsweise Host', 'IPv4- oder IPv6-Adresse'],
          ['Sicherung', 'Interface im lokalen Link', 'MAC-Adresse auf Ethernet'],
        ],
      } },
      { heading: 'Allgemeine Aufgaben der Transportschicht', paragraphs: [
        'Nicht jedes Transportprotokoll erfüllt alle denkbaren Aufgaben. Portadressierung und die Übergabe zwischen Anwendung und IP gehören zum gemeinsamen Kern von TCP und UDP. Zuverlässige Zustellung, geordnete Ausgabe, Verbindungszustand sowie Fluss- und Überlaststeuerung werden dagegen nur von Protokollen angeboten, die diese Funktionen ausdrücklich definieren.',
      ], table: {
        headers: ['Aufgabe', 'Bedeutung', 'Protokollabhängig?'],
        rows: [
          ['Multiplexing und Demultiplexing', 'mehrere Anwendungen nutzen denselben Host und dieselbe IP-Verbindung', 'Ports bei TCP und UDP; andere Kennungen sind möglich'],
          ['Segmentierung und Wiederzusammensetzen', 'Anwendungsdaten in übertragbare Einheiten aufteilen und am Ziel zuordnen', 'ja, Form und Verhalten unterscheiden sich'],
          ['Verbindungsverwaltung', 'Zustand aufbauen, halten und beenden', 'TCP und QUIC ja; UDP nein'],
          ['Zuverlässigkeit', 'Verluste erkennen und Daten erneut übertragen', 'TCP und QUIC ja; UDP selbst nein'],
          ['Reihenfolgesteuerung', 'Daten in der vorgesehenen Reihenfolge an die Anwendung geben', 'TCP-Bytestrom und QUIC-Streams ja'],
          ['Flusssteuerung', 'schnellen Sender an die Aufnahmefähigkeit des Empfängers anpassen', 'TCP und QUIC ja'],
          ['Überlastkontrolle', 'Sender an die Belastbarkeit des Netzes anpassen', 'TCP und QUIC ja; nicht Bestandteil des einfachen UDP-Dienstes'],
        ],
      } },
      { heading: 'Ports ermöglichen Multiplexing', image: { src: '/images/network/transport-layer/ports-multiplexing.svg', alt: 'Mehrere Anwendungen werden durch Ports über dieselbe IP-Adresse gemultiplext', caption: 'Die Ziel-IP führt zum Host, der Zielport zur passenden Anwendung. Quellport und weitere Merkmale unterscheiden parallele Kommunikationsbeziehungen.' }, paragraphs: [
        'Ein Host kann gleichzeitig Webzugriffe, Namensauflösung, Fernadministration und viele weitere Kommunikationen ausführen. TCP und UDP verwenden dafür jeweils einen eigenen 16-Bit-Portraum von 0 bis 65535. Ein Port ist keine physische Buchse, sondern eine logische Kennung innerhalb eines Transportprotokolls.',
        'Ein Socket wird im praktischen Sprachgebrauch häufig als Kombination aus IP-Adresse, Transportprotokoll und Port beschrieben. Eine konkrete TCP-Verbindung wird durch Quell-IP, Quellport, Ziel-IP und Zielport eindeutig unterschieden. TCP-Port 53 und UDP-Port 53 sind deshalb getrennte Transportendpunkte.',
      ], table: {
        headers: ['Portbereich', 'Bezeichnung', 'Einordnung'],
        rows: [
          ['0 bis 1023', 'System / Well-Known Ports', 'für bekannte Dienste; Vergabe durch IANA'],
          ['1024 bis 49151', 'User / Registered Ports', 'für registrierte Anwendungen und Dienste'],
          ['49152 bis 65535', 'Dynamic / Private Ports', 'typischer Bereich für kurzlebige Clientports; konkrete Betriebssystembereiche können abweichen'],
        ],
      } },
      { heading: 'Segmentierung, Kapselung und Wiederzusammensetzen', image: { src: '/images/network/transport-layer/segmentierung.svg', alt: 'Anwendungsdaten werden in mehrere Transportsegmente aufgeteilt, als IP-Pakete übertragen und am Ziel zusammengesetzt', caption: 'Die Transportschicht bildet ihre eigenen Protokolleinheiten und übergibt sie an IP. Der Empfänger verarbeitet sie nach den Regeln des verwendeten Transportprotokolls.' }, paragraphs: [
        'Große Datenmengen werden nicht als ein einziges beliebig großes IP-Paket übertragen. Die Transportschicht beziehungsweise die jeweilige Protokollimplementierung bildet passende Einheiten. Bei TCP spricht man von Segmenten, bei UDP von Datagrammen; QUIC transportiert Frames innerhalb von QUIC-Paketen, die wiederum in UDP-Datagrammen liegen.',
        'Der Begriff Blockung bezeichnet in älteren Darstellungen das Zusammenfassen oder Aufteilen von Daten in geeignete Übertragungseinheiten. Moderne Erklärungen unterscheiden genauer zwischen dem Bytestrom oder den Nachrichten der Anwendung, den Einheiten des Transportprotokolls und den daraus gebildeten IP-Paketen.',
      ], table: {
        headers: ['Protokoll', 'Dienst für die Anwendung', 'Erhält Nachrichtengrenzen?'],
        rows: [
          ['TCP', 'zuverlässiger geordneter Bytestrom', 'nein - Anwendung muss eigene Struktur festlegen'],
          ['UDP', 'einzelne Datagramme mit geringem Protokollaufwand', 'ja'],
          ['QUIC', 'sichere Verbindung mit mehreren zuverlässigen Streams und optionalen Datagrammen', 'Stream- beziehungsweise Datagrammstruktur'],
        ],
      } },
      { heading: 'Zuverlässigkeit ist kein Automatismus von Layer 4', paragraphs: [
        'Die Transportschicht kann einen zuverlässigen Ende-zu-Ende-Dienst bereitstellen, sie muss es aber nicht. TCP erkennt fehlende Daten, bestätigt empfangene Bereiche und überträgt bei Bedarf erneut. UDP garantiert weder Zustellung noch Reihenfolge noch Schutz vor Duplikaten. Benötigt eine UDP-Anwendung solche Eigenschaften, muss sie diese selbst oder durch ein darüberliegendes Protokoll ergänzen.',
        'Auch ein zuverlässiges Transportprotokoll garantiert keinen erfolgreichen Geschäftsprozess. Ein bestätigtes TCP-Segment beweist beispielsweise nicht, dass eine Anwendung einen Datensatz fachlich verarbeitet oder dauerhaft gespeichert hat. Solche Bestätigungen gehören in das Anwendungsprotokoll.',
      ], table: {
        headers: ['Ebene', 'Beispiel einer Bestätigung'],
        rows: [
          ['Transport', 'Bytes wurden vom Transportendpunkt empfangen'],
          ['Anwendung', 'HTTP-Anfrage wurde mit einem Status beantwortet'],
          ['Fachprozess', 'Auftrag wurde geprüft, gespeichert und angenommen'],
        ],
      } },
      { heading: 'Flusssteuerung und Überlastkontrolle unterscheiden', paragraphs: [
        'Flusssteuerung schützt den Empfänger davor, schneller mit Daten beliefert zu werden, als er sie puffern und verarbeiten kann. Überlastkontrolle schützt den Netzpfad vor zu viel gleichzeitig eingespeistem Verkehr. Beide Mechanismen können die Sendemenge begrenzen, reagieren aber auf unterschiedliche Engpässe.',
        'Die ältere Formulierung einer kosten- oder ressourceneffizienten Übertragung lässt sich heute deshalb präziser fassen: Ein geeignetes Transportprotokoll soll die verfügbaren Ressourcen fair und wirksam nutzen, Verluste und Verzögerungen berücksichtigen und gleichzeitig die Anforderungen der Anwendung erfüllen.',
      ], table: {
        headers: ['Mechanismus', 'Zu schützende Ressource', 'Typisches Signal'],
        rows: [
          ['Flusssteuerung', 'Empfangspuffer und verarbeitender Endpunkt', 'vom Empfänger gemeldetes Fenster oder Credit'],
          ['Überlastkontrolle', 'Netzpfad und gemeinsam genutzte Übertragungskapazität', 'Verlust, ECN, Laufzeit- und Bestätigungsmuster'],
        ],
      } },
      { heading: 'TCP, UDP, QUIC und SCTP einordnen', paragraphs: [
        'TCP und UDP bleiben die grundlegenden Transportprotokolle des Internet Protocol Suite und werden auf der nächsten Lernseite detailliert verglichen. QUIC ist ein modernes, verbindungsorientiertes und abgesichertes Transportprotokoll, das zur leichteren Bereitstellung in UDP-Datagrammen transportiert wird. HTTP/3 verwendet QUIC.',
        'SCTP ist ein weiteres standardisiertes Transportprotokoll. Es unterstützt Nachrichten, mehrere Streams und mehrere Netzpfade. Im allgemeinen Client-Server-Alltag ist es deutlich seltener sichtbar als TCP, UDP oder QUIC, gehört aber zur fachlich vollständigen Einordnung moderner Transportprotokolle.',
      ], table: {
        headers: ['Protokoll', 'Grundmodell', 'Typische Einordnung'],
        rows: [
          ['TCP', 'verbindungsorientierter, zuverlässiger Bytestrom', 'Web, Mail, Dateiübertragung, Administration und viele weitere Dienste'],
          ['UDP', 'verbindungsloses Datagramm', 'DNS, Echtzeitverkehr, einfache Anfragen und Träger für andere Protokolle'],
          ['QUIC', 'sichere Verbindung mit gemultiplexten Streams über UDP', 'HTTP/3 und moderne Anwendungen mit geringer Aufbauverzögerung'],
          ['SCTP', 'zuverlässige Nachrichten mit Multi-Streaming und Multi-Homing', 'Telekommunikation und spezielle Infrastrukturen'],
        ],
      } },
      { heading: 'Historische OSI-Transportprotokollklassen TP0 bis TP4', paragraphs: [
        'Das klassische OSI-Transportprotokoll nach ISO/IEC 8073 beziehungsweise ITU-T X.224 definiert fünf Protokollklassen. Diese Klassen sind nicht mit TCP- oder UDP-Portbereichen und nicht mit heutigen Quality-of-Service-Klassen gleichzusetzen. Sie zeigen historisch, wie Transportfunktionen an unterschiedlich zuverlässige Netzdienste angepasst wurden.',
        'ISO/IEC 8072 beschreibt den verbindungsorientierten Transportdienst und seine Qualitätsmerkmale, während ISO/IEC 8073 das dazugehörige Protokoll und die Klassen festlegt. Für heutige Fachinformatiker ist vor allem die Einordnung wichtig; TCP und UDP verwenden diese TP-Klassen nicht.',
      ], table: {
        headers: ['Klasse', 'Bezeichnung', 'Kernidee'],
        rows: [
          ['TP0', 'Simple Class', 'einfacher Transport über einen bereits zuverlässigen verbindungsorientierten Netzdienst'],
          ['TP1', 'Basic Error Recovery Class', 'grundlegende Wiederherstellung nach Netzverbindungsfehlern'],
          ['TP2', 'Multiplexing Class', 'mehrere Transportverbindungen über eine Netzverbindung multiplexen'],
          ['TP3', 'Error Recovery and Multiplexing Class', 'Fehlerwiederherstellung und Multiplexing kombinieren'],
          ['TP4', 'Error Detection and Recovery Class', 'Fehlererkennung, Wiederherstellung, Flusssteuerung und Betrieb auch über verbindungslose Netzdienste'],
        ],
      } },
      { heading: 'Transportschicht bei der Fehlersuche', table: {
        headers: ['Prüfschritt', 'Leitfrage'],
        rows: [
          ['1. Protokoll', 'Verwendet die Anwendung TCP, UDP, QUIC oder ein anderes Transportprotokoll?'],
          ['2. Endpunkte', 'Welche Quell- und Zieladressen sowie Ports gehören zur Kommunikation?'],
          ['3. Listener', 'Lauscht der erwartete Dienst am richtigen Interface und Port?'],
          ['4. Verbindungszustand', 'Kommt bei verbindungsorientierten Protokollen ein Handshake zustande?'],
          ['5. Rückweg', 'Erreichen Antworten den ursprünglichen Transportendpunkt?'],
          ['6. Filter und NAT', 'Blockieren Firewall, ACL oder Übersetzung den benötigten Port oder Zustand?'],
          ['7. Verlust und Laufzeit', 'Zeigen Mitschnitt und Messwerte Wiederholungen, Lücken oder auffällige Verzögerungen?'],
          ['8. Anwendung', 'Ist der Transport funktionsfähig, aber das Anwendungsprotokoll meldet einen Fehler?'],
        ],
      } },
    ],
    notes: [
      'Die Aufgaben der Transportschicht werden von TCP-spezifischen Eigenschaften getrennt; UDP bietet selbst keine zuverlässige oder geordnete Zustellung.',
      'Die Ende-zu-Ende-Kommunikation wird präzise als Kommunikation zwischen Prozessen beziehungsweise Transportendpunkten dargestellt.',
      'Multiplexing, Ports, Sockets und die getrennten TCP-/UDP-Porträume wurden ergänzt.',
      'Segmentierung, Datagramme, Bytestrom und Nachrichtengrenzen werden modern unterschieden.',
      'Flusssteuerung und Überlastkontrolle werden als unterschiedliche Mechanismen erklärt.',
      'QUIC und SCTP ergänzen die historische Beschränkung auf TCP und UDP, ohne der Detailseite 5.2 vorzugreifen.',
      'Die früher als Transportdienstklassen bezeichneten Klassen werden korrekt als OSI-Transportprotokollklassen TP0 bis TP4 eingeordnet.',
      'Die historische Bedeutung von ISO/IEC 8072, ISO/IEC 8073 und X.25-nahen OSI-Umgebungen bleibt erhalten, wird aber nicht als heutiger Internetstandard dargestellt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 9293 - Transmission Control Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      { label: 'RFC Editor: RFC 768 - User Datagram Protocol', url: 'https://www.rfc-editor.org/rfc/rfc768.html' },
      { label: 'RFC Editor: RFC 9000 - QUIC Transport Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9000.html' },
      { label: 'RFC Editor: RFC 9260 - Stream Control Transmission Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9260.html' },
      { label: 'IANA: Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
      { label: 'ITU-T: X.224 - OSI connection-mode transport protocol', url: 'https://www.itu.int/rec/T-REC-X.224' },
      { label: 'ISO: ISO/IEC 8073:1997 - Connection-mode transport protocol', url: 'https://www.iso.org/standard/24077.html' },
    ],
  },
  '5-2-tcp-udp': {
    reviewedOn: '4. August 2026',
    intro: 'TCP und UDP transportieren Anwendungsdaten zwischen Prozessen, verwenden Ports und werden in IPv4- oder IPv6-Paketen gekapselt. Ihr Dienstmodell unterscheidet sich jedoch grundlegend: TCP stellt einen verbindungsorientierten, zuverlässigen und geordneten Bytestrom bereit. UDP überträgt einzelne Datagramme ohne eigenen Verbindungsaufbau und ohne Garantie für Zustellung oder Reihenfolge. Die Wahl richtet sich deshalb nach den Anforderungen der Anwendung und nicht nach einer pauschalen Einteilung in „sauber“ oder „schnell“.',
    sections: [
      { heading: 'Gemeinsame Grundlage, unterschiedlicher Dienst', paragraphs: [
        'TCP und UDP arbeiten an den Endsystemen oberhalb von IP. Router müssen für die gewöhnliche Weiterleitung weder eine TCP-Verbindung aufbauen noch UDP-Endpunkte bereitstellen. Firewalls, NAT-Gateways und Lastverteiler können Transportinformationen dennoch auswerten oder verändern.',
        'Beide Protokolle besitzen getrennte 16-Bit-Porträume von 0 bis 65535. Ein TCP-Port und ein UDP-Port mit derselben Nummer sind daher verschiedene Endpunkte. TCP bildet Segmente und UDP Datagramme; beide werden als Nutzlast eines IP-Pakets übertragen.',
      ], table: {
        headers: ['Merkmal', 'TCP', 'UDP'],
        rows: [
          ['Dienstmodell', 'verbindungsorientierter Bytestrom', 'verbindungslose einzelne Datagramme'],
          ['Zustellung', 'Verluste erkennen und durch Wiederholung behandeln', 'keine Zustellgarantie durch UDP selbst'],
          ['Reihenfolge', 'geordnet für die Anwendung', 'kann vertauscht, dupliziert oder verworfen ankommen'],
          ['Nachrichtengrenzen', 'werden im Bytestrom nicht erhalten', 'jedes Datagramm bleibt eine eigene Nachricht'],
          ['Flusssteuerung', 'Empfangsfenster schützt den Empfänger', 'nicht Bestandteil von UDP'],
          ['Überlastkontrolle', 'Bestandteil moderner TCP-Implementierungen', 'muss eine UDP-basierte Anwendung selbst oder durch ein höheres Protokoll lösen'],
          ['Header', 'mindestens 20 Byte, mit Optionen bis 60 Byte', 'fest 8 Byte'],
          ['Broadcast / Multicast', 'nein, TCP ist auf Unicast-Verbindungen ausgelegt', 'UDP kann über IP auch Broadcast oder Multicast nutzen'],
        ],
      } },
      { heading: 'Ports, Dienste und Sockets', paragraphs: [
        'Ein Port bezeichnet eine logische Transportadresse, keine physische Buchse. System- beziehungsweise Well-Known Ports reichen von 0 bis 1023, registrierte Ports von 1024 bis 49151 und dynamische oder private Ports von 49152 bis 65535. Ein Betriebssystem kann für kurzlebige Clientverbindungen einen eigenen Teilbereich verwenden.',
        'Die IANA-Zuordnung beschreibt den vorgesehenen Dienst, beweist aber nicht, dass ein Dienst tatsächlich läuft oder durch eine Firewall erreichbar ist. Anwendungen dürfen außerdem abweichende Ports verwenden. Manche Anwendungsprotokolle nutzen bewusst TCP und UDP.',
      ], table: {
        headers: ['Port', 'Transport', 'Typischer Dienst', 'Einordnung'],
        rows: [
          ['22', 'TCP', 'SSH', 'verschlüsselte Fernadministration'],
          ['25', 'TCP', 'SMTP', 'Übertragung von E-Mail zwischen Mailservern'],
          ['53', 'UDP und TCP', 'DNS', 'kurze Anfragen häufig über UDP; TCP unter anderem bei großen Antworten und Zonentransfers'],
          ['67 / 68', 'UDP', 'DHCPv4', 'Server- und Clientport für die Adresskonfiguration'],
          ['80', 'TCP', 'HTTP', 'unverschlüsseltes HTTP/1.1 oder HTTP/2'],
          ['161 / 162', 'meist UDP', 'SNMP', 'Abfragen sowie Traps oder Informs'],
          ['443', 'TCP und UDP', 'HTTPS / HTTP/3', 'HTTP/1.1 und HTTP/2 über TCP; HTTP/3 über QUIC und UDP'],
        ],
      } },
      { heading: 'TCP- und UDP-Header im direkten Vergleich', image: { src: '/images/network/tcp-udp/header-vergleich.svg', alt: 'Vergleich des mindestens 20 Byte langen TCP-Headers mit dem 8 Byte langen UDP-Header', caption: 'TCP trägt Zustand für Sequenzierung, Bestätigung und Steuerung im Header. UDP beschränkt sich auf Ports, Länge und Prüfsumme.' }, paragraphs: [
        'Der TCP-Header ist wegen seiner zusätzlichen Aufgaben deutlich umfangreicher. Ohne Optionen umfasst er 20 Byte. TCP-Optionen wie Maximum Segment Size, Window Scale, Selective Acknowledgment oder Zeitstempel können den Header erweitern. Der UDP-Header besteht immer aus vier 16-Bit-Feldern und umfasst genau 8 Byte.',
        'Weniger Headerfelder bedeuten nicht automatisch, dass eine UDP-Anwendung insgesamt schneller oder einfacher ist. Muss sie Zuverlässigkeit, Reihenfolge, Sicherheit oder Überlastkontrolle selbst ergänzen, entsteht die Komplexität oberhalb von UDP. QUIC ist ein wichtiges Beispiel dafür.',
      ] },
      { heading: 'Die Felder des TCP-Headers', table: {
        headers: ['Feld', 'Länge', 'Bedeutung'],
        rows: [
          ['Quellport / Zielport', 'je 16 Bit', 'ordnen das Segment den Transportendpunkten zu'],
          ['Sequenznummer', '32 Bit', 'Nummer des ersten Datenbytes im Segment; SYN belegt ebenfalls eine Sequenznummer'],
          ['Bestätigungsnummer', '32 Bit', 'nächste Sequenznummer, die der Absender des ACK erwartet'],
          ['Data Offset', '4 Bit', 'Länge des TCP-Headers in 32-Bit-Wörtern; Mindestwert 5'],
          ['Reserviert', '4 Bit', 'für zukünftige Verwendung; ohne definierte Erweiterung null'],
          ['Steuerbits', '8 Bit', 'CWR, ECE, URG, ACK, PSH, RST, SYN und FIN'],
          ['Window', '16 Bit', 'vom Empfänger angekündigte Menge weiterer Bytes; Window Scale kann den wirksamen Wert vergrößern'],
          ['Prüfsumme', '16 Bit', 'prüft TCP-Header, Daten und einen IPv4- beziehungsweise IPv6-Pseudoheader; nicht optional'],
          ['Urgent Pointer', '16 Bit', 'nur bei gesetztem URG auszuwerten; kennzeichnet die Grenze dringender Daten'],
          ['Optionen / Füllung', '0 bis 40 Byte', 'unter anderem MSS, Window Scale, SACK und Zeitstempel; Header endet auf einer 32-Bit-Grenze'],
        ],
      } },
      { heading: 'TCP-Steuerbits richtig lesen', paragraphs: [
        'Die sechs klassischen Flags aus vielen Lehrdarstellungen werden heute durch ECE und CWR für Explicit Congestion Notification ergänzt. Ein einzelnes Flag erklärt noch nicht den vollständigen Zustand; entscheidend sind Kombination, Verbindungsphase, Sequenz- und Bestätigungsnummern.',
      ], table: {
        headers: ['Flag', 'Bedeutung'],
        rows: [
          ['CWR', 'Sender signalisiert, dass sein Congestion Window als Reaktion auf ECN reduziert wurde.'],
          ['ECE', 'übermittelt ECN-bezogene Überlastinformationen und wird beim Aufbau auch zur Aushandlung verwendet.'],
          ['URG', 'Urgent Pointer ist gültig; heute nur selten genutzt.'],
          ['ACK', 'Bestätigungsnummer ist gültig; nach dem Aufbau bei normalen Segmenten gesetzt.'],
          ['PSH', 'Empfänger soll bereitstehende Daten zeitnah an die Anwendung weitergeben.'],
          ['RST', 'Verbindung wird abrupt zurückgesetzt oder ein unerwartetes Segment abgewiesen.'],
          ['SYN', 'Sequenznummern werden beim Verbindungsaufbau synchronisiert.'],
          ['FIN', 'Absender hat in dieser Richtung keine weiteren Daten.'],
        ],
      } },
      { heading: 'TCP-Verbindung aufbauen und geordnet schließen', image: { src: '/images/network/tcp-udp/tcp-verbindungsablauf.svg', alt: 'TCP-Verbindungsaufbau mit Three-Way Handshake, bidirektionaler Datenaustausch und Verbindungsabbau mit FIN und ACK', caption: 'SYN, SYN-ACK und ACK etablieren den Zustand beider Endpunkte. Da jede Richtung getrennt geschlossen wird, sind beim geordneten Abbau typischerweise FIN und ACK in beide Richtungen sichtbar.' }, paragraphs: [
        'Der Client beginnt den Three-Way Handshake mit SYN und einer Initial Sequence Number. Der Server antwortet mit SYN und ACK sowie seiner eigenen Initial Sequence Number. Das abschließende ACK bestätigt die Serversequenz. Erst dann besteht auf beiden Seiten ein abgestimmter Verbindungszustand.',
        'TCP ist vollduplex: Beide Seiten können unabhängig Daten senden. Beim geordneten Schließen beendet FIN jeweils nur eine Senderichtung. ACK und FIN können in getrennten oder kombinierten Segmenten auftreten. RST beendet eine Verbindung dagegen abrupt. Der Zustand TIME_WAIT verhindert am aktiv schließenden Endpunkt, dass verspätete Segmente sofort einer neuen Verbindung mit denselben Endpunkten zugeordnet werden.',
      ] },
      { heading: 'Sequenznummern, ACK und Retransmission', image: { src: '/images/network/tcp-udp/tcp-zuverlaessigkeit.svg', alt: 'Ein verlorenes TCP-Segment erzeugt eine Lücke, die durch wiederholte ACKs sichtbar und durch Retransmission geschlossen wird', caption: 'TCP nummeriert Bytes. Kumulative ACKs bestätigen zusammenhängend empfangene Bereiche; eine Lücke bleibt erkennbar, bis die fehlenden Daten erneut eintreffen.' }, paragraphs: [
        'TCP nummeriert nicht einfach Pakete, sondern Bytes im Datenstrom. Die Bestätigungsnummer nennt das nächste erwartete Byte. Dadurch bestätigt ein kumulatives ACK alle davor lückenlos empfangenen Bytes. Ein Empfänger darf ACKs verzögern oder mehrere Segmente gemeinsam bestätigen; deshalb folgt nicht zwingend auf jedes Segment sofort ein eigenes ACK.',
        'Fehlende Daten können nach Ablauf eines berechneten Retransmission Timeout erneut gesendet werden. Mehrere gleiche ACKs können eine Lücke früher sichtbar machen und eine schnelle Wiederholung auslösen. Mit Selective Acknowledgment kann der Empfänger zusätzlich bereits vorhandene Bereiche oberhalb der Lücke melden.',
        'Die TCP-Prüfsumme erkennt viele Übertragungsfehler, ist aber weder Verschlüsselung noch kryptografischer Manipulationsschutz. Vertraulichkeit, Authentizität und ein stärkerer Integritätsschutz werden beispielsweise durch TLS oberhalb von TCP ergänzt.',
      ] },
      { heading: 'Flusssteuerung und Überlastkontrolle sind nicht dasselbe', paragraphs: [
        'Die Flusssteuerung richtet sich nach dem Empfänger. Er meldet mit dem Receive Window, kurz rwnd, wie viele weitere Bytes er aufnehmen kann. Ein Fenster von null stoppt neue Nutzdaten vorübergehend; Window-Probes helfen zu erkennen, wann wieder Platz vorhanden ist.',
        'Die Überlastkontrolle richtet sich nach dem Netzpfad. Der Sender verwaltet dafür ein Congestion Window, kurz cwnd, und reagiert abhängig vom eingesetzten Algorithmus auf ACK-Verhalten, Verlust, Laufzeit und gegebenenfalls ECN. Die praktisch sendbare Datenmenge wird unter anderem durch den kleineren Wert aus rwnd und cwnd begrenzt. Die ältere Pauschalaussage, bei jedem Verlust werde die Zahl aller Pakete einfach halbiert, ist deshalb zu ungenau.',
      ], table: {
        headers: ['Mechanismus', 'Schützt', 'Zentrale Größe'],
        rows: [
          ['Flusssteuerung', 'Empfangspuffer und Empfänger', 'rwnd - angekündigtes Empfangsfenster'],
          ['Überlastkontrolle', 'gemeinsam genutzten Netzpfad', 'cwnd - senderseitiges Überlastfenster'],
          ['Sendefenster', 'beide Grenzen', 'unter anderem Minimum aus rwnd und cwnd'],
        ],
      } },
      { heading: 'Sockets verbinden Anwendung und Transport', paragraphs: [
        'Ein Socket ist eine vom Betriebssystem bereitgestellte Kommunikationsschnittstelle. Anwendungen erzeugen einen Socket, binden ihn bei Bedarf an eine lokale Adresse und einen Port und lesen oder schreiben darüber Daten. Server binden typischerweise einen bekannten Port, lauschen und nehmen Verbindungen an; Clients verwenden häufig einen dynamisch vergebenen Quellport.',
        'Diese Rollen sind ein häufiges Anwendungsmuster, aber keine allgemeine technische Pflicht jedes Sockets. Peer-to-Peer-Anwendungen können beide Rollen übernehmen. Stream-Sockets werden üblicherweise mit TCP verwendet, Datagram-Sockets mit UDP. Eine TCP-Verbindung wird durch Transportprotokoll, Quell-IP, Quellport, Ziel-IP und Zielport unterschieden.',
      ], table: {
        headers: ['Socket-Typ', 'Typischer Transport', 'Sicht der Anwendung'],
        rows: [
          ['Stream', 'TCP', 'geordneter Bytestrom ohne erhaltene Nachrichtengrenzen'],
          ['Datagram', 'UDP', 'einzelne Nachrichten mit erhaltenen Datagrammgrenzen'],
        ],
      } },
      { heading: 'UDP-Header und Prüfsumme', paragraphs: [
        'Der UDP-Header enthält Quellport, Zielport, Länge und Prüfsumme. Das Längenfeld umfasst Header und Nutzdaten. Der kleinste Wert ist deshalb 8 Byte. Das theoretische Maximum eines gewöhnlichen UDP-Datagramms wird durch das 16-Bit-Längenfeld bestimmt; praktisch begrenzen Pfad-MTU, IP-Header und Anwendungsprotokoll die sinnvolle Größe.',
        'Bei IPv4 darf eine UDP-Prüfsumme als null übertragen werden und ist dann deaktiviert. Bei gewöhnlichem UDP über IPv6 ist die Prüfsumme erforderlich. Sie deckt UDP-Header, Nutzdaten und einen IP-Pseudoheader ab, erkennt aber keinen Verlust eines vollständigen Datagramms und erzeugt keine Wiederholung.',
      ], table: {
        headers: ['Feld', 'Länge', 'Bedeutung'],
        rows: [
          ['Quellport', '16 Bit', 'Port des Absenders; darf in besonderen Fällen null sein'],
          ['Zielport', '16 Bit', 'Port des vorgesehenen Empfängers'],
          ['Länge', '16 Bit', 'Gesamtlänge von UDP-Header und Nutzdaten'],
          ['Prüfsumme', '16 Bit', 'Fehlererkennung über Header, Daten und IP-Pseudoheader'],
        ],
      } },
      { heading: 'MTU, MSS und Fragmentierung', paragraphs: [
        'Die häufige Ethernet-MTU von 1500 Byte beschreibt die maximale Größe des IP-Pakets im Ethernet-Frame, nicht die maximale Größe eines TCP-Segments. Ohne IP- oder TCP-Optionen bleiben bei IPv4 typischerweise 1460 Byte und bei IPv6 1440 Byte TCP-Nutzdaten. Die Maximum Segment Size, kurz MSS, bezieht sich auf die TCP-Nutzdaten und wird beim Verbindungsaufbau angekündigt.',
        'UDP besitzt keine MSS-Aushandlung. Eine Anwendung sollte Datagramme an die zulässige Größe des Pfades anpassen. Zu große IP-Pakete können bei IPv4 fragmentiert werden; bei IPv6 fragmentieren Router nicht. Fragmentverlust macht das gesamte ursprüngliche Datagramm unbrauchbar. Die historische 512-Byte-Grenze betrifft klassische DNS-Antworten ohne EDNS und ist keine allgemeine UDP-Grenze.',
      ], table: {
        headers: ['Größe bei Ethernet-MTU 1500', 'IPv4 ohne Optionen', 'IPv6 ohne Erweiterungsheader'],
        rows: [
          ['IP-Header', '20 Byte', '40 Byte'],
          ['TCP-Header ohne Optionen', '20 Byte', '20 Byte'],
          ['typische TCP-MSS', '1460 Byte', '1440 Byte'],
          ['UDP-Nutzdaten ohne Fragmentierung', '1472 Byte', '1452 Byte'],
        ],
      } },
      { heading: 'Welches Protokoll passt zur Anwendung?', paragraphs: [
        'TCP eignet sich, wenn ein geordneter zuverlässiger Bytestrom gewünscht ist und die Anwendung diese Funktionen nicht selbst implementieren soll. UDP eignet sich für kompakte Anfrage-Antwort-Protokolle, Broadcast oder Multicast und Anwendungen, die Aktualität höher bewerten als die Wiederholung veralteter Daten. Echtzeitverkehr kann Paketverluste tolerieren, benötigt aber weiterhin eine kontrollierte Senderate.',
        'QUIC zeigt, dass UDP auch als Träger für ein komplexes Transportprotokoll dienen kann. QUIC ergänzt unter anderem sichere Verbindungen, zuverlässige Streams, Verlustbehandlung und Überlastkontrolle und bildet die Transportbasis von HTTP/3. Die Aussage „UDP ist immer schneller“ ist daher fachlich nicht haltbar; entscheidend sind Aufbau, Datenmenge, Netzbedingungen und Protokollfunktionen der gesamten Anwendung.',
      ], table: {
        headers: ['Anforderung', 'Naheliegende Wahl', 'Beispiel'],
        rows: [
          ['zuverlässiger geordneter Bytestrom', 'TCP', 'SSH, SMTP, HTTP/1.1 und HTTP/2'],
          ['kleine einzelne Anfrage und Antwort', 'UDP', 'viele DNS-Abfragen'],
          ['Broadcast oder Multicast', 'UDP', 'DHCPv4 oder ausgewählte Streaming-/Discovery-Verfahren'],
          ['moderne sichere Streams mit geringer Aufbauverzögerung', 'QUIC über UDP', 'HTTP/3'],
          ['Echtzeitdaten mit eigener Verlustbehandlung', 'häufig UDP-basiert', 'Sprach- oder Videokommunikation'],
        ],
      } },
      { heading: 'TCP und UDP bei der Fehlersuche', table: {
        headers: ['Beobachtung', 'Mögliche Bedeutung', 'Nächster Prüfschritt'],
        rows: [
          ['SYN ohne SYN-ACK', 'Dienst nicht erreichbar, Filter, falscher Port oder fehlender Rückweg', 'Listener, Firewall, Routing und Mitschnitt an beiden Enden prüfen'],
          ['sofortiges RST', 'kein Listener oder Verbindung bewusst abgewiesen', 'Dienststatus und Zielport prüfen'],
          ['viele Retransmissions', 'Verlust, starke Verzögerung oder fehlerhafter Rückweg', 'Paketpfad, Interfacezähler, RTT und MTU untersuchen'],
          ['Zero Window', 'Empfangsanwendung liest zu langsam oder Puffer ist gefüllt', 'Empfängerressourcen und Anwendung analysieren'],
          ['UDP-Anfrage ohne Antwort', 'Verlust, Filter, falscher Port oder Anwendungsfehler', 'beide Richtungen mitschneiden und Anwendungsprotokoll prüfen'],
          ['ICMP Port Unreachable', 'am Ziel ist gewöhnlich kein passender UDP-Empfänger vorhanden', 'Dienst und Portzuordnung kontrollieren'],
        ],
      } },
    ],
    notes: [
      'Die unzutreffende gemeinsame virtuelle Verbindung wurde korrigiert: Nur TCP verwaltet eine Verbindung, UDP arbeitet verbindungslos.',
      'TCP-Segmente und UDP-Datagramme werden korrekt von den umgebenden IP-Paketen und der MTU unterschieden.',
      'Die Portbereiche wurden auf 0-1023, 1024-49151 und 49152-65535 berichtigt; DNS und HTTPS/HTTP/3 zeigen die parallele Nutzung beider Transportprotokolle.',
      'Der TCP-Header wurde auf die acht aktuell zugewiesenen Steuerbits einschließlich ECE und CWR aktualisiert.',
      'Sequenznummern werden byteorientiert, ACKs kumulativ und Retransmission mit Timeout, Duplicate ACK und SACK eingeordnet.',
      'Flusssteuerung über rwnd und Überlastkontrolle über cwnd werden als getrennte Mechanismen dargestellt.',
      'Die pauschale 512-Byte-Grenze für UDP wurde entfernt und als historischer DNS-Sonderfall eingeordnet.',
      'Sockets werden als Betriebssystemschnittstelle beschrieben, ohne eine zwingend asymmetrische Client-Server-Beziehung zu behaupten.',
      'QUIC über UDP und HTTP/3 ergänzen die moderne praktische Einordnung.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 9293 - Transmission Control Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      { label: 'RFC Editor: RFC 768 - User Datagram Protocol', url: 'https://www.rfc-editor.org/rfc/rfc768.html' },
      { label: 'RFC Editor: RFC 1122 - Requirements for Internet Hosts', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
      { label: 'RFC Editor: RFC 5681 - TCP Congestion Control', url: 'https://www.rfc-editor.org/rfc/rfc5681.html' },
      { label: 'RFC Editor: RFC 7323 - TCP Extensions for High Performance', url: 'https://www.rfc-editor.org/rfc/rfc7323.html' },
      { label: 'RFC Editor: RFC 8200 - Internet Protocol Version 6', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'RFC Editor: RFC 9000 - QUIC Transport Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9000.html' },
      { label: 'IANA: Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
    ],
  },
  '5-3-paketvermittlungsverfahren': {
    reviewedOn: '4. August 2026',
    intro: 'Paketvermittelte Netze zerlegen Datenströme in handhabbare Übertragungseinheiten, die sich Übertragungswege und Netzwerkkomponenten mit vielen anderen Kommunikationsbeziehungen teilen. Entscheidend ist die Unterscheidung zwischen verbindungsloser Datagrammvermittlung, virtuellen Verbindungen und einer Transportverbindung zwischen Anwendungen. Diese Begriffe beschreiben unterschiedliche Ebenen und dürfen nicht gleichgesetzt werden.',
    sections: [
      { heading: 'Warum Daten in Paketen übertragen werden', paragraphs: [
        'Bei der Paketvermittlung wird eine Übertragungsressource nicht dauerhaft exklusiv für genau eine Kommunikation reserviert. Viele Teilnehmer können einen Link zeitlich nacheinander nutzen. Netzwerkkomponenten empfangen Übertragungseinheiten, prüfen die für ihre Aufgabe relevanten Steuerinformationen und leiten sie über einen geeigneten Ausgang weiter. Dieses Prinzip wird Store-and-Forward genannt.',
        'Die Aufteilung ermöglicht eine flexible gemeinsame Nutzung vorhandener Kapazität. Gleichzeitig können Warteschlangen entstehen. Ist ein Ausgang ausgelastet, werden Pakete zwischengespeichert, verzögert oder bei gefülltem Puffer verworfen. Paketvermittlung garantiert daher nicht automatisch eine konstante Laufzeit oder Datenrate.',
      ], table: {
        headers: ['Eigenschaft', 'Auswirkung'],
        rows: [
          ['gemeinsam genutzte Links', 'Kapazität kann dynamisch zwischen vielen Kommunikationsbeziehungen verteilt werden'],
          ['Store-and-Forward', 'jede beteiligte Komponente benötigt Zeit zum Empfangen, Prüfen und Weiterleiten'],
          ['Warteschlangen', 'Auslastung führt zu zusätzlicher und schwankender Verzögerung'],
          ['begrenzte Puffer', 'bei Überlast können Pakete verworfen werden'],
          ['Header je Übertragungseinheit', 'Adressierung und Steuerung erzeugen Protokoll-Overhead'],
        ],
      } },
      { heading: 'Datagrammvermittlung und virtuelle Verbindungen', image: { src: '/images/network/paketvermittlung/datagramm-virtueller-pfad.svg', alt: 'Vergleich von verbindungsloser IP-Datagrammvermittlung und labelbasierter MPLS-Weiterleitung über einen festgelegten Pfad', caption: 'IP-Router treffen für jedes Paket eine Weiterleitungsentscheidung. MPLS leitet innerhalb einer Domäne anhand kurzer Labels über einen Label-Switched Path weiter.' }, paragraphs: [
        'Bei einem verbindungslosen Datagrammdienst wird vor dem Senden kein Pfad im Netz eingerichtet. Jedes IP-Paket trägt die für die Weiterleitung benötigte Zieladresse. Router behandeln Pakete grundsätzlich einzeln. Änderungen am Routing oder eine Lastverteilung können dazu führen, dass Pakete derselben Kommunikation unterschiedliche Wege nehmen. Daraus folgt keine Garantie für Zustellung, Reihenfolge oder konstante Laufzeit.',
        'Bei einer virtuellen Verbindung beziehungsweise einem verbindungsorientierten Paketdienst wird zunächst ein logischer Pfad oder Zustand im Netz eingerichtet. Nachfolgende Übertragungseinheiten können eine kürzere Kennung statt einer vollständigen Endadresse für jede interne Weiterleitungsentscheidung verwenden. ATM verwendete dafür unter anderem VPI und VCI. MPLS verwendet Labels und bildet Label-Switched Paths. Die physische Leitung bleibt dennoch mit anderem Verkehr geteilt.',
      ], table: {
        headers: ['Merkmal', 'Verbindungslose Datagrammvermittlung', 'Virtuelle Verbindung / Labelpfad'],
        rows: [
          ['Vorbereitung im Netz', 'kein Verbindungsaufbau für den Datenpfad', 'logischer Pfad oder Weiterleitungszustand wird eingerichtet'],
          ['Weiterleitungsinformation', 'beispielsweise vollständige Ziel-IP-Adresse', 'kurze Verbindungskennung oder Label'],
          ['Pfad', 'kann sich zwischen Paketen ändern', 'folgt innerhalb des Gültigkeitsbereichs dem eingerichteten Pfad'],
          ['Reihenfolge', 'nicht durch den Datagrammdienst garantiert', 'gemeinsamer Pfad begünstigt Reihenfolge, ist aber keine allgemeine Ende-zu-Ende-Garantie'],
          ['Beispiele', 'IPv4 und IPv6', 'ATM sowie MPLS-Label-Switched Paths'],
        ],
      } },
      { heading: 'Netzwerkverbindung und Transportverbindung trennen', paragraphs: [
        'TCP ist verbindungsorientiert, aber kein Paketvermittlungsverfahren innerhalb von Routern. Eine TCP-Verbindung besteht als Zustand zwischen zwei Transportendpunkten. Die TCP-Segmente werden weiterhin in verbindungslosen IP-Paketen transportiert. Router im Internet müssen den TCP-Zustand für die normale IP-Weiterleitung nicht kennen.',
        'UDP stellt keinen Verbindungszustand bereit. Seine Datagramme werden ebenfalls in IP-Paketen transportiert. Ethernet ist auf einem einzelnen Link ein Frame-basiertes Sicherungsprotokoll und nicht mit einer IP-Ende-zu-Ende-Verbindung gleichzusetzen. Die Begriffe „verbindungslos“ und „verbindungsorientiert“ müssen deshalb immer zusammen mit der betrachteten Schicht und dem konkreten Protokoll genannt werden.',
      ], table: {
        headers: ['Ebene', 'Beispiel', 'Was „Verbindung“ hier bedeutet'],
        rows: [
          ['Transport zwischen Anwendungen', 'TCP', 'Endpunkte bauen einen gemeinsamen Transportzustand mit Sequenzierung und Bestätigung auf.'],
          ['Internet-/Vermittlungsschicht', 'IPv4, IPv6', 'Pakete werden ohne vorher eingerichtete IP-Verbindung weitergeleitet.'],
          ['Weiterleitung in einer Providerdomäne', 'MPLS', 'Labels ordnen Pakete einem Label-Switched Path zu.'],
          ['historische zellbasierte Vermittlung', 'ATM', 'Zellen werden anhand von VPI/VCI einer virtuellen Verbindung zugeordnet.'],
          ['lokaler Link', 'Ethernet', 'Frames werden innerhalb eines Layer-2-Netzes anhand von MAC-Adressen vermittelt.'],
        ],
      } },
      { heading: 'Was ein Router mit einem IP-Paket macht', paragraphs: [
        'Ein Router empfängt einen Link-Layer-Frame und entnimmt daraus das IP-Paket. Er prüft die IP-Zieladresse, sucht eine passende Route nach dem Longest-Prefix-Match-Prinzip, reduziert bei IPv4 die TTL beziehungsweise bei IPv6 den Hop Limit und kapselt das Paket für den nächsten Link in einen neuen Frame. Der Router stellt dabei keine Zuverlässigkeit für TCP oder UDP her.',
        'Existieren mehrere gleichwertige Pfade, kann ein Router Verkehr verteilen. In der Praxis wird dafür häufig ein Hash über Felder einer Kommunikation verwendet, damit zusammengehörige Pakete möglichst denselben Pfad nehmen. Eine Garantie des verbindungslosen IP-Dienstes ist dies trotzdem nicht.',
      ], table: {
        headers: ['Schritt', 'Typische Aktion'],
        rows: [
          ['1. Empfangen', 'Frame prüfen und IP-Paket entnehmen'],
          ['2. Ziel auswerten', 'passendsten Routingeintrag für die Ziel-IP-Adresse bestimmen'],
          ['3. Weiterleitbarkeit prüfen', 'Hop Limit beziehungsweise TTL und weitere Richtlinien auswerten'],
          ['4. Nächsten Hop bestimmen', 'Ausgangsschnittstelle und gegebenenfalls Nachbaradresse auswählen'],
          ['5. Neu kapseln', 'neuen Link-Layer-Frame für die nächste Teilstrecke erzeugen'],
        ],
      } },
      { heading: 'ATM und MPLS heute einordnen', paragraphs: [
        'ATM überträgt Zellen mit fester Länge und war in Telekommunikations- und Zugangsnetzen bedeutend. In aktuellen Ethernet- und IP-Umgebungen spielt es für neue Installationen meist keine zentrale Rolle, bleibt aber zum Verständnis älterer Infrastrukturen und des Konzepts virtueller Verbindungen relevant.',
        'MPLS wird weiterhin in Provider- und Unternehmens-WANs eingesetzt. Ein Eingangsrouter ordnet ein Paket einer Forwarding Equivalence Class zu und fügt ein Label hinzu. Label Switch Router leiten anhand des Labels weiter und können es austauschen; am Ausgang wird das Label entfernt. MPLS selbst verschlüsselt die Nutzdaten nicht und ist nicht automatisch ein VPN-Sicherheitsmechanismus.',
      ], bullets: [
        'LER: Label Edge Router am Rand einer MPLS-Domäne',
        'LSR: Label Switch Router innerhalb der MPLS-Domäne',
        'LSP: Label-Switched Path, dem gelabelte Pakete folgen',
        'FEC: Gruppe von Paketen, die gleich behandelt und über denselben LSP weitergeleitet werden können',
      ] },
      { heading: 'Paketvermittlung bei der Fehlersuche', table: {
        headers: ['Beobachtung', 'Mögliche Erklärung', 'Geeignetes Werkzeug'],
        rows: [
          ['Laufzeit schwankt stark', 'wechselnde Warteschlangen oder Auslastung', 'Ping-Reihen, Interfaceauslastung und Telemetrie vergleichen'],
          ['Pakete erreichen das Ziel nicht', 'fehlende Route, Filter, Schleife oder erschöpfter Hop-Zähler', 'Routingtabelle, Traceroute und Paketmitschnitt prüfen'],
          ['Reihenfolge stimmt nicht', 'parallele Pfade oder unterschiedliche Verzögerungen', 'Mitschnitt an mehreren Punkten und ECMP-Konfiguration untersuchen'],
          ['TCP wiederholt Daten', 'IP-Paket oder Bestätigung ging verloren', 'TCP-Analyse mit dem zugrunde liegenden Pfad und Interfacezählern verbinden'],
          ['MPLS-Ziel nicht erreichbar', 'Labelverteilung oder LSP gestört', 'Provider-/Routerdiagnose für Labels und LSP verwenden'],
        ],
      } },
    ],
    notes: [
      'Die Transportprotokolle TCP und UDP werden von Paketvermittlungsverfahren auf der Netzwerkebene getrennt.',
      'Die pauschale Aussage, jedes verbindungslose Paket trage eine Sequenznummer, wurde entfernt; IP selbst besitzt keine allgemeine Sequenznummer zur Ende-zu-Ende-Reihenfolge.',
      'Ethernet wird als Link-Layer-Verfahren und nicht als gleichwertiges Beispiel zu UDP und IP eingeordnet.',
      'MPLS wird korrekt als labelbasierte Weiterleitung über Label-Switched Paths beschrieben und nicht mit einer TCP-Verbindung gleichgesetzt.',
      'ATM bleibt als historisch relevantes Beispiel virtueller Verbindungen erhalten.',
      'Store-and-Forward, Warteschlangen, Paketverlust und ECMP ergänzen die praktische Einordnung.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1122 - Requirements for Internet Hosts', url: 'https://www.rfc-editor.org/rfc/rfc1122.html' },
      { label: 'RFC Editor: RFC 8200 - Internet Protocol, Version 6', url: 'https://www.rfc-editor.org/rfc/rfc8200.html' },
      { label: 'RFC Editor: RFC 9293 - Transmission Control Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      { label: 'RFC Editor: RFC 3031 - Multiprotocol Label Switching Architecture', url: 'https://www.rfc-editor.org/rfc/rfc3031.html' },
    ],
  },
  '6-1-session-layer': {
    reviewedOn: '4. August 2026',
    intro: 'Die Sitzungsschicht ist Schicht 5 des OSI-Referenzmodells. Sie beschreibt Funktionen, mit denen Kommunikationspartner einen geordneten Dialog beginnen, steuern, synchronisieren, nach Unterbrechungen fortsetzen und beenden können. Im heutigen TCP/IP-Stapel erscheint dafür meist keine eigenständige Schicht: Anwendungen, Anwendungsprotokolle, Sicherheitsprotokolle und Laufzeitumgebungen übernehmen die Sitzungsfunktionen gemeinsam.',
    sections: [
      { heading: 'Was eine Sitzung von einer Transportverbindung unterscheidet', paragraphs: [
        'Eine Transportschichtverbindung beschreibt den Datentransport zwischen Endpunkten. TCP verwaltet dafür unter anderem Sequenznummern, Bestätigungen und Flusssteuerung. Eine Anwendungssitzung beschreibt dagegen den fachlichen Zusammenhang einer Kommunikation: welcher Benutzer angemeldet ist, welcher Vorgang bearbeitet wird, welcher Zustand erreicht wurde und ob der Dialog nach einer Unterbrechung fortgesetzt werden kann.',
        'Beide Lebenszyklen müssen nicht identisch sein. Eine Anwendungssitzung kann mehrere nacheinander aufgebaute TCP-Verbindungen überdauern. Umgekehrt kann eine einzelne TCP-Verbindung mehrere unabhängige Anfragen oder logische Vorgänge transportieren. Der Begriff „Session“ muss deshalb immer im Kontext des verwendeten Protokolls oder der Anwendung verstanden werden.',
      ], table: {
        headers: ['Ebene', 'Beispiel für Zustand', 'Typische Lebensdauer'],
        rows: [
          ['Transport', 'TCP-Sequenznummern, Fenster und Verbindungszustand', 'bis zum Schließen oder Abbruch der TCP-Verbindung'],
          ['Sicherheit', 'ausgehandelte Schlüssel und TLS-bezogener Zustand', 'abhängig von Sicherheitsprotokoll und Wiederaufnahmeverfahren'],
          ['Anwendung', 'angemeldeter Benutzer, Warenkorb, Transaktion oder Arbeitsstand', 'kann eine oder mehrere Transportverbindungen umfassen'],
        ],
      } },
      { heading: 'Die klassischen Aufgaben der Sitzungsschicht', image: { src: '/images/network/session-layer/sitzungsfunktionen-heute.svg', alt: 'Zuordnung klassischer OSI-Sitzungsfunktionen zu Anwendungen, Protokollen und Laufzeitumgebungen heutiger TCP-IP-Systeme', caption: 'Die Sitzungsaufgaben sind weiterhin relevant. In realen TCP/IP-Anwendungen liegen sie jedoch selten gesammelt in einer separat sichtbaren Schicht 5.' }, bullets: [
        'Aufbau, geordnete Durchführung und Beendigung einer Sitzung',
        'Zuordnung und Synchronisation der beteiligten Kommunikationspartner',
        'Dialogverwaltung einschließlich möglicher Sprecher- oder Senderechte',
        'Setzen von Synchronisationspunkten innerhalb längerer Abläufe',
        'Wiederaufnahme eines Vorgangs ab einem bekannten Zustand',
        'Meldung und Behandlung sitzungsbezogener Fehler',
        'Koordination mehrerer logischer Dialoge über gemeinsame Transportmöglichkeiten',
      ] },
      { heading: 'Dialogsteuerung und Senderecht', paragraphs: [
        'Die OSI-Sitzungsschicht kann festlegen, ob beide Partner gleichzeitig senden dürfen oder ob ein kontrollierter Wechsel vorgesehen ist. Bei einer Token- beziehungsweise Senderechtsverwaltung darf nur der Partner mit dem entsprechenden Recht eine bestimmte Aktion ausführen. Dadurch lassen sich konkurrierende Änderungen oder ungeordnete Dialoge vermeiden.',
        'Moderne Anwendungen lösen solche Anforderungen meist in ihrer eigenen Logik. Beispiele sind eine Moderationsrolle in einer Konferenz, das Sperren eines gemeinsam bearbeiteten Datensatzes oder ein Protokollzustand, der nur eine bestimmte nächste Nachricht erlaubt. Das ist nicht mit dem Token in einem Zugriffskontrollverfahren wie Token Ring und auch nicht automatisch mit einem Anmelde-Token gleichzusetzen.',
      ], table: {
        headers: ['Dialogform', 'Bedeutung', 'Praktische Einordnung'],
        rows: [
          ['Simplex', 'Nutzdaten fließen nur in eine Richtung.', 'beispielsweise ein einseitiger Datenstrom'],
          ['Halbduplex', 'beide Seiten können senden, aber nicht gleichzeitig.', 'Senderecht oder Sprecherwechsel kann erforderlich sein'],
          ['Vollduplex', 'beide Seiten können gleichzeitig senden.', 'TCP stellt einen vollduplexen Bytestrom bereit; die Anwendung kann ihn dennoch logisch einschränken'],
        ],
      } },
      { heading: 'Synchronisationspunkte und Wiederaufnahme', paragraphs: [
        'Bei langen Vorgängen können Synchronisationspunkte einen bestätigten Zwischenstand kennzeichnen. Nach einer Unterbrechung muss dann nicht zwingend der gesamte Vorgang von vorn beginnen. Wichtig ist, dass beide Partner eindeutig bestimmen können, welche Daten vollständig verarbeitet wurden und ab welchem Zustand die Fortsetzung sicher ist.',
        'Ein Checkpoint ist mehr als die zuletzt empfangene Netzwerkposition. Eine Anwendung muss auch berücksichtigen, ob Daten bereits dauerhaft gespeichert, eine Transaktion abgeschlossen oder eine Aktion nur teilweise ausgeführt wurde. Andernfalls kann eine Wiederholung doppelte Buchungen, unvollständige Dateien oder widersprüchliche Zustände erzeugen.',
      ], table: {
        headers: ['Beispiel', 'Möglicher Synchronisationszustand', 'Risiko ohne saubere Prüfung'],
        rows: [
          ['Dateiübertragung', 'bestätigter Byte-Offset und Identität der Datei', 'doppelte oder fehlende Datenbereiche'],
          ['Datenimport', 'zuletzt vollständig verarbeiteter Datensatz', 'Datensätze werden doppelt importiert'],
          ['Arbeitsablauf', 'abgeschlossener Prozessschritt mit eindeutiger Vorgangs-ID', 'Aktion wird mehrfach ausgelöst'],
          ['Medienwiedergabe', 'bestätigte Zeitposition oder Segmentnummer', 'Sprung oder Wiederholung nach Wiederaufnahme'],
        ],
      } },
      { heading: 'Multiplexing richtig einordnen', paragraphs: [
        'Multiplexing bedeutet, mehrere logische Kommunikationsbeziehungen über eine gemeinsame darunterliegende Verbindung oder Ressource abzubilden. Das Ausgangsdokument ordnet diese Anpassung der Sitzungsschicht zu. Das ist im OSI-Kontext nachvollziehbar, in heutigen Protokollstapeln aber keine exklusive Schicht-5-Aufgabe.',
        'TCP unterscheidet Verbindungen über Endpunktinformationen, HTTP/2 und HTTP/3 transportieren mehrere Streams innerhalb einer Verbindung, und Anwendungen können mehrere Benutzer- oder Arbeitskontexte über denselben Dienst verwalten. Welche Ebene multiplext, hängt daher vom konkreten Protokoll ab.',
      ], table: {
        headers: ['Beispiel', 'Was gemeinsam genutzt wird', 'Was getrennt bleibt'],
        rows: [
          ['TCP/IP', 'IP-Netz und darunterliegende Links', 'TCP-Verbindungen anhand ihrer Endpunkte'],
          ['HTTP/2', 'eine TCP-Verbindung', 'mehrere HTTP-Streams'],
          ['HTTP/3', 'eine QUIC-Verbindung über UDP', 'mehrere unabhängige QUIC-Streams'],
          ['Anwendungsserver', 'Dienst und Infrastruktur', 'Benutzer-, Mandanten- oder Vorgangssitzungen'],
        ],
      } },
      { heading: 'RPC: entfernte Funktionen aufrufen', paragraphs: [
        'Remote Procedure Call, kurz RPC, lässt eine Anwendung eine Funktion auf einem entfernten System so aufrufen, als wäre sie Teil eines lokalen Programms. Unter der Oberfläche müssen Anfrage, Parameter, Ergebnis und Fehler in Nachrichten übersetzt, übertragen und dem richtigen Aufruf zugeordnet werden. Zeitüberschreitungen, Wiederholungen und doppelte Ausführung müssen ausdrücklich behandelt werden.',
        'RPC ist kein einzelnes universelles OSI-Schicht-5-Protokoll. Es ist ein Kommunikationsmodell mit verschiedenen konkreten Umsetzungen. ONC RPC ist beispielsweise in RFC 5531 beschrieben; weitere heutige Umsetzungen verwenden andere Datenformate und Transportprotokolle. Ein RPC-Aufruf kann Sitzungsfunktionen benötigen, wird in der Internetarchitektur aber gewöhnlich der Anwendungsebene zugerechnet.',
      ], table: {
        headers: ['RPC-Schritt', 'Aufgabe'],
        rows: [
          ['1. Aufruf bilden', 'Prozedur, Parameter und eindeutige Aufrufkennung codieren'],
          ['2. Übertragen', 'Nachricht über ein geeignetes Transportprotokoll senden'],
          ['3. Zuordnen', 'Server ordnet die Anfrage einer Prozedur und einem Ausführungskontext zu'],
          ['4. Antworten', 'Ergebnis oder Fehler codieren und zurücksenden'],
          ['5. Fehlerfall behandeln', 'Timeout, Wiederholung und mögliche doppelte Ausführung berücksichtigen'],
        ],
      } },
      { heading: 'SCP historisch und begrifflich einordnen', paragraphs: [
        'In älteren Darstellungen wird SCP als Session Control Protocol der Sitzungsschicht genannt. Diese Bezeichnung ist ohne konkrete Spezifikation jedoch nicht eindeutig und spielt im heutigen TCP/IP-Alltag keine mit TCP, HTTP oder DNS vergleichbare Rolle. Sie eignet sich daher vor allem als Hinweis auf historische oder produktspezifische Sitzungssteuerung.',
        'SCP darf außerdem nicht mit Secure Copy verwechselt werden. Das gleichnamige Dateiübertragungswerkzeug nutzt SSH und gehört aus Sicht des TCP/IP-Modells zur Anwendungsebene. Bei Abkürzungen muss deshalb immer der Kontext oder die vollständige Protokollbezeichnung angegeben werden.',
      ] },
      { heading: 'Sitzungsprobleme in der Praxis untersuchen', table: {
        headers: ['Beobachtung', 'Mögliche Ebene', 'Prüfung'],
        rows: [
          ['Benutzer wird unerwartet abgemeldet', 'Anwendungssitzung, Cookie oder Token abgelaufen', 'Ablaufzeiten, Serverprotokolle und Clientzustand prüfen'],
          ['TCP-Verbindung bricht ab, Anmeldung bleibt erhalten', 'Transport wurde erneuert, Anwendungssitzung besteht weiter', 'Neuaufbau der Verbindung und Sitzungs-ID nachvollziehen'],
          ['Vorgang wird nach Wiederholung doppelt ausgeführt', 'fehlende Idempotenz oder unklare RPC-Wiederholung', 'Vorgangs-ID, Serverprotokoll und Transaktionsgrenzen untersuchen'],
          ['Fortsetzung beginnt an falscher Stelle', 'Checkpoint oder bestätigter Zustand widersprüchlich', 'Offset, Versionskennung und dauerhaft gespeicherten Stand vergleichen'],
          ['mehrere Dialoge blockieren sich gegenseitig', 'fehlerhafte Zustands- oder Ressourcenverwaltung', 'Locks, Streamzuordnung und Parallelitätsgrenzen analysieren'],
        ],
      } },
    ],
    notes: [
      'Die Sitzungsschicht wird als OSI-Modellfunktion und nicht als zwingend separat implementierte Schicht jedes TCP/IP-Systems dargestellt.',
      'Transportverbindung, Sicherheitssitzung und Anwendungssitzung werden voneinander unterschieden.',
      'Dialogverwaltung, Senderecht, Synchronisation, Fehlerbehandlung und Multiplexing aus dem Ausgangsdokument bleiben vollständig erhalten.',
      'RPC wird korrekt als Kommunikationsmodell mit verschiedenen Protokollumsetzungen eingeordnet.',
      'Die mehrdeutige Abkürzung SCP wird erklärt und von Secure Copy über SSH abgegrenzt.',
      'HTTP/2-, HTTP/3- und Anwendungsserver-Beispiele ergänzen die moderne Umsetzung von Multiplexing und Sitzungszustand.',
    ],
    sources: [
      { label: 'ITU-T: X.225 - OSI connection-mode session protocol', url: 'https://www.itu.int/rec/T-REC-X.225' },
      { label: 'RFC Editor: RFC 5531 - RPC: Remote Procedure Call Protocol Specification Version 2', url: 'https://www.rfc-editor.org/rfc/rfc5531.html' },
      { label: 'RFC Editor: RFC 8446 - The Transport Layer Security Protocol Version 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446.html' },
      { label: 'RFC Editor: RFC 9113 - HTTP/2', url: 'https://www.rfc-editor.org/rfc/rfc9113.html' },
      { label: 'RFC Editor: RFC 9114 - HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
    ],
  },
  '6-2-presentation-layer': {
    reviewedOn: '4. August 2026',
    intro: 'Die Darstellungsschicht ist Schicht 6 des OSI-Referenzmodells. Sie beschreibt, wie unterschiedliche Systeme Daten in eine gemeinsam verstandene Darstellung überführen. Dazu gehören Syntax, Zeichencodierung, Serialisierung, Zahlen- und Byteanordnung, Kompression sowie der Schutz übertragener Daten. In heutigen TCP/IP-Anwendungen liegen diese Aufgaben meist in Datenformaten, Bibliotheken, Medien-Codecs, Anwendungsprotokollen und TLS.',
    sections: [
      { heading: 'Syntax, Semantik und gemeinsame Darstellung', paragraphs: [
        'Syntax beschreibt den formalen Aufbau von Daten, Semantik ihre Bedeutung. Zwei Systeme können dieselbe Information intern unterschiedlich speichern und trotzdem kommunizieren, wenn das Übertragungsformat eindeutig festlegt, wie Werte codiert, angeordnet und interpretiert werden. Die Darstellung darf sich ändern, der beabsichtigte Bedeutungsinhalt muss erhalten bleiben.',
        'Eine reine Bytefolge erklärt sich nicht selbst. Sender und Empfänger benötigen Vereinbarungen über Datentypen, Feldreihenfolge, Länge, Zeichencodierung, Zahlenformat, Version und zulässige Werte. Ein formal korrektes Dokument kann trotzdem fachlich ungültig sein, wenn beispielsweise ein Pflichtfeld fehlt oder ein Wert außerhalb des erlaubten Bereichs liegt.',
      ], table: {
        headers: ['Ebene der Prüfung', 'Frage', 'Beispiel'],
        rows: [
          ['Syntax', 'Entspricht die Byte- oder Textfolge den Grammatikregeln?', 'JSON-Klammern und Zeichenfolgen sind korrekt aufgebaut.'],
          ['Struktur', 'Sind erwartete Felder und Datentypen vorhanden?', 'Die Eigenschaft „port“ enthält eine Ganzzahl.'],
          ['Semantik', 'Hat der Wert im Anwendungsfall eine zulässige Bedeutung?', 'Der Port liegt zwischen 0 und 65535.'],
        ],
      } },
      { heading: 'Vom Datenobjekt zur Übertragung und zurück', image: { src: '/images/network/presentation-layer/darstellungspipeline.svg', alt: 'Sender serialisiert, komprimiert und schützt Daten; der Empfänger prüft, entschlüsselt, dekomprimiert und deserialisiert sie', caption: 'Darstellungsfunktionen bilden eine Verarbeitungskette. Die Empfangsseite kann die Schritte nur mit denselben vereinbarten Formaten und Parametern rückgängig machen.' }, paragraphs: [
        'Serialisierung wandelt interne Objekte und abstrakte Datentypen in eine übertragbare Bytefolge um. Deserialisierung prüft und rekonstruiert daraus eine für die Zielanwendung nutzbare Struktur. Dabei dürfen empfangene Daten niemals ungeprüft als vertrauenswürdig gelten.',
        'Kompression wird gewöhnlich vor der Verschlüsselung durchgeführt. Gut verschlüsselte Daten wirken statistisch nahezu zufällig und lassen sich anschließend kaum sinnvoll komprimieren. Welche Schritte tatsächlich vorkommen und in welcher Reihenfolge sie ausgeführt werden, legt das konkrete Protokoll fest.',
      ] },
      { heading: 'Zeichen, Unicode und UTF-8', paragraphs: [
        'Ein Zeichen ist nicht dasselbe wie ein Byte. Unicode ordnet Zeichen abstrakte Codepoints zu; eine Codierung wie UTF-8 legt fest, wie diese Codepoints als Bytes dargestellt werden. UTF-8 verwendet je nach Codepoint unterschiedlich viele Bytes und ist mit ASCII für dessen Zeichenbereich kompatibel.',
        'Fehler entstehen, wenn Bytes mit der falschen Zeichencodierung interpretiert werden oder wenn Anwendungen unterschiedlich mit Normalisierungsformen umgehen. Deshalb müssen Protokolle die erwartete Codierung eindeutig festlegen. Längenangaben müssen außerdem unterscheiden, ob Bytes, Codepoints oder angezeigte Zeichen gemeint sind.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [
          ['Codepoint', 'abstrakte Unicode-Nummer eines Zeichens oder Zeichenelements'],
          ['UTF-8', 'variable Bytecodierung für Unicode-Codepoints'],
          ['Graphem', 'für Benutzer sichtbare Einheit; kann aus mehreren Codepoints bestehen'],
          ['Normalisierung', 'vereinheitlicht unterschiedliche, aber äquivalente Codepointfolgen'],
          ['Mojibake', 'unleserliche Darstellung durch falsche Interpretation der Bytes'],
        ],
      } },
      { heading: 'Zahlen, Byte-Reihenfolge und Datentypen', paragraphs: [
        'Rechnersysteme können mehrbyteige Zahlen intern unterschiedlich anordnen. Bei Big Endian steht das höchstwertige Byte zuerst, bei Little Endian das niedrigstwertige. Viele Internetprotokolle verwenden die Network Byte Order, also Big Endian. Ein Übertragungsformat muss die Reihenfolge ausdrücklich festlegen oder vollständig durch seine Codierungsregeln bestimmen.',
        'Auch Ganzzahlbreite, Vorzeichen, Fließkommadarstellung, Rundung, Datumsformat und Zeitzone sind Teil der Darstellung. Eine direkte Übertragung interner Speicherstrukturen ist deshalb nicht portabel: Padding, Architektur, Compiler und Programmiersprache können die interne Repräsentation verändern.',
      ], table: {
        headers: ['Problem', 'Notwendige Vereinbarung'],
        rows: [
          ['16-, 32- oder 64-Bit-Zahl', 'Breite und Vorzeichen'],
          ['mehrbyteige Ganzzahl', 'Byte-Reihenfolge'],
          ['Fließkommazahl', 'Format, Genauigkeit und Umgang mit Sonderwerten'],
          ['Zeitangabe', 'Format, Zeitzone und Genauigkeit'],
          ['optionales Feld', 'Kennzeichnung, Standardwert und Versionsverhalten'],
        ],
      } },
      { heading: 'Textuelle und binäre Serialisierungsformate', paragraphs: [
        'Textformate sind häufig leicht lesbar und gut mit Standardwerkzeugen zu untersuchen. Binärformate können kompakter sein und Datentypen direkter abbilden, benötigen aber passende Decoder. Die Wahl hängt von Interoperabilität, Datenmenge, Rechenaufwand, Schemaanforderungen und Fehlersuche ab.',
        'ASN.1 ist eine formale Notation zur Beschreibung abstrakter Datentypen. Konkrete Encoding Rules wie BER, DER oder PER bestimmen daraus die Bytes. ASN.1 ist weiterhin in Bereichen wie Zertifikaten und Telekommunikation relevant. Daneben sind heute JSON, XML, CBOR und schemaorientierte binäre Formate verbreitet.',
      ], table: {
        headers: ['Format / Konzept', 'Darstellung', 'Typische Stärke'],
        rows: [
          ['JSON', 'textuell', 'breite Unterstützung und gute Lesbarkeit'],
          ['XML', 'textuell', 'Namensräume, Schemas und dokumentorientierte Strukturen'],
          ['CBOR', 'binär', 'kompakte, erweiterbare Darstellung auch für eingeschränkte Systeme'],
          ['ASN.1 mit Encoding Rules', 'abstraktes Schema plus definierte Binärcodierung', 'präzise Typen und standardisierte Codierungsvarianten'],
          ['Protocol Buffers', 'schemaorientiert binär', 'kompakte Nachrichten und Codegenerierung'],
        ],
      } },
      { heading: 'Verlustfreie Kompression', paragraphs: [
        'Verlustfreie Kompression ermöglicht die exakte Rekonstruktion der ursprünglichen Daten. Sie ist für Programme, Dokumente, Datenbanken und andere Inhalte erforderlich, bei denen kein Informationsverlust akzeptabel ist. Der erreichbare Gewinn hängt von Wiederholungen und statistischen Eigenschaften der Daten ab.',
        'Lauflängencodierung ersetzt längere Folgen gleicher Werte durch Wert und Anzahl. Huffman-Codierung ordnet häufigen Symbolen kürzere und seltenen Symbolen längere Bitmuster zu. Arithmetische Codierung beschreibt eine gesamte Symbolfolge als Bereich. Wörterbuch- und Substitutionsverfahren ersetzen wiederkehrende Muster durch Referenzen. Praktische Formate kombinieren häufig mehrere Verfahren.',
      ], table: {
        headers: ['Verfahren', 'Grundidee', 'Geeignet, wenn'],
        rows: [
          ['RLE', 'Folgen gleicher Werte als Wert plus Anzahl speichern', 'lange Wiederholungen vorkommen'],
          ['Huffman', 'variable Codelängen nach Häufigkeit', 'Symbolhäufigkeiten ungleich verteilt sind'],
          ['arithmetische Codierung', 'Symbolfolge als Wahrscheinlichkeitsintervall darstellen', 'feine Wahrscheinlichkeitsmodelle genutzt werden'],
          ['Wörterbuchverfahren', 'wiederkehrende Muster referenzieren', 'Text oder strukturierte Daten viele Wiederholungen enthalten'],
        ],
      } },
      { heading: 'Verlustbehaftete Medienkompression', paragraphs: [
        'Verlustbehaftete Verfahren entfernen Informationen, die für den vorgesehenen Wahrnehmungs- oder Qualitätszweck als weniger wichtig bewertet werden. Das Original lässt sich nicht exakt zurückgewinnen. Dafür können Bild-, Audio- und Videodaten deutlich stärker verkleinert werden. Qualität, Bitrate, Auflösung, Bildrate und Latenz müssen zum Einsatzgebiet passen.',
        'Prädiktive Verfahren codieren Abweichungen von einer Vorhersage. Transformationsverfahren überführen Daten in einen anderen Wertebereich, in dem weniger wichtige Anteile gröber quantisiert oder entfernt werden können. Viele Medien-Codecs kombinieren Prädiktion, Transformation, Quantisierung und Entropiecodierung.',
      ], table: {
        headers: ['Bereich', 'Historische Beispiele', 'Heute verbreitete Beispiele'],
        rows: [
          ['Einzelbilder', 'JPEG', 'JPEG, PNG verlustfrei, WebP und AVIF'],
          ['Video', 'MPEG-1/2, H.261 und p×64', 'H.264/AVC, H.265/HEVC, VP9 und AV1'],
          ['Audio', 'DVI/IMA ADPCM und frühe MPEG-Audioverfahren', 'AAC, Opus und FLAC verlustfrei'],
        ],
      } },
      { heading: 'Kryptografie: drei Schutzziele unterscheiden', paragraphs: [
        'Verschlüsselung schützt die Vertraulichkeit, also den Inhalt vor unberechtigtem Lesen. Sie beweist allein weder, dass Daten unverändert sind, noch wer sie gesendet hat. Moderne gesicherte Verbindungen kombinieren Verschlüsselung mit Integritäts- und Authentisierungsmechanismen.',
        'TLS 1.3 schützt Anwendungsprotokolle während der Übertragung und wird praktisch häufig zwischen Anwendungs- und Transportschicht eingeordnet. Die Anwendung muss Zertifikate, Namen, Vertrauenskette und Fehler korrekt prüfen. Kompression und Verschlüsselung dürfen nicht beliebig kombiniert werden, weil Größenunterschiede trotz Verschlüsselung Informationen über geheime Inhalte verraten können.',
      ], table: {
        headers: ['Schutzziel', 'Bedeutung', 'Beispielmechanismus'],
        rows: [
          ['Vertraulichkeit', 'Unbefugte sollen den Inhalt nicht lesen.', 'Verschlüsselung'],
          ['Integrität', 'Unbemerkte Veränderungen sollen erkannt werden.', 'authentisierte Verschlüsselung oder MAC'],
          ['Authentizität', 'Identität beziehungsweise Herkunft soll geprüft werden.', 'Zertifikate, Signaturen oder gemeinsam bekannte Schlüssel'],
        ],
      } },
      { heading: 'Darstellungsfehler systematisch untersuchen', table: {
        headers: ['Fehlerbild', 'Mögliche Ursache', 'Prüfung'],
        rows: [
          ['Umlaute erscheinen falsch', 'falsche Zeichencodierung', 'Content-Type, Charset und tatsächliche Bytes vergleichen'],
          ['Zahl ist extrem groß oder negativ', 'falsche Byte-Reihenfolge, Breite oder Vorzeichen', 'Formatspezifikation und Hexdarstellung prüfen'],
          ['Nachricht lässt sich nicht parsen', 'Syntaxfehler, falsche Version oder abgeschnittene Daten', 'Länge, Schema, Decoderfehler und Mitschnitt prüfen'],
          ['Bild oder Audio ist beschädigt', 'falscher Codec, fehlende Daten oder unpassende Parameter', 'Medientyp, Container, Codec und Prüfsummen kontrollieren'],
          ['TLS-Verbindung scheitert', 'Zertifikat, Name, Zeit, Version oder Cipher Suite unpassend', 'TLS-Handshake und Zertifikatskette analysieren'],
        ],
      } },
    ],
    notes: [
      'Die vollständigen Themen Datenformatumwandlung, Codekonvertierung, abstrakte Datentypen, ASN.1, Kompression und Kryptografie bleiben erhalten.',
      'Zeichencodierung, Unicode, UTF-8, Byte-Reihenfolge, Versionierung und sichere Deserialisierung ergänzen die heutige Praxis.',
      'H.261/p×64 und DVI werden historisch eingeordnet und um aktuelle Bild-, Audio- und Videoformate ergänzt.',
      'Verlustfreie Entropie- und Wörterbuchverfahren werden von verlustbehafteter Prädiktion, Transformation und Quantisierung getrennt.',
      'Vertraulichkeit, Integrität und Authentizität werden als unterschiedliche Schutzziele erklärt.',
      'TLS wird als praktische Umsetzung oberhalb des Transports eingeordnet, nicht als pauschal eigenständige OSI-Schicht 6.',
    ],
    sources: [
      { label: 'ITU-T: X.216 - OSI presentation service definition', url: 'https://www.itu.int/rec/T-REC-X.216' },
      { label: 'ITU-T: X.680 - Abstract Syntax Notation One (ASN.1)', url: 'https://www.itu.int/rec/T-REC-X.680' },
      { label: 'Unicode Consortium: The Unicode Standard', url: 'https://www.unicode.org/standard/standard.html' },
      { label: 'RFC Editor: RFC 8259 - The JavaScript Object Notation Data Interchange Format', url: 'https://www.rfc-editor.org/rfc/rfc8259.html' },
      { label: 'RFC Editor: RFC 8949 - Concise Binary Object Representation', url: 'https://www.rfc-editor.org/rfc/rfc8949.html' },
      { label: 'RFC Editor: RFC 8446 - The Transport Layer Security Protocol Version 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446.html' },
    ],
  },
  '6-3-application-layer': {
    reviewedOn: '4. August 2026',
    intro: 'Die Anwendungsschicht ist Schicht 7 und damit die oberste Schicht des OSI-Referenzmodells. Sie stellt Netzwerkfunktionen für Anwendungsprozesse bereit und definiert die Nachrichten, mit denen Dienste wie Web, E-Mail, Dateiübertragung, Fernadministration und Netzwerküberwachung genutzt werden. Eine Benutzeranwendung ist dabei nicht automatisch selbst ein Protokoll, und ein Anwendungsprotokoll ist nicht mit dem bereitgestellten Dienst gleichzusetzen.',
    sections: [
      { heading: 'Anwendung, Anwendungsprotokoll und Netzwerkdienst', image: { src: '/images/network/application-layer/anwendung-protokoll-dienst.svg', alt: 'Ein Webbrowser nutzt HTTP, um einen Webdienst auf einem Server über Transportprotokoll und IP anzusprechen', caption: 'Die Anwendung stellt die Benutzerfunktion bereit, das Anwendungsprotokoll definiert die ausgetauschten Nachrichten und der Server stellt den eigentlichen Netzwerkdienst bereit.' }, paragraphs: [
        'Eine Benutzeranwendung ist beispielsweise ein Browser, Mailprogramm oder Administrationswerkzeug. Sie nutzt ein Anwendungsprotokoll mit festgelegten Nachrichtentypen, Feldern, Reihenfolgen und Fehlerantworten. Der Netzwerkdienst ist die auf einem System bereitgestellte Funktion, etwa eine Website, ein Postfach oder eine entfernte Kommandozeile.',
        'Die Anwendungsschicht existiert logisch zwischen den beteiligten Anwendungsprozessen. Tatsächlich werden ihre Nachrichten über Transport, IP und Linktechnik übertragen. Router im Pfad müssen für die gewöhnliche Weiterleitung nicht verstehen, ob ein IP-Paket eine HTTP-Anfrage oder eine SSH-Sitzung enthält.',
      ], table: {
        headers: ['Begriff', 'Beispiel', 'Aufgabe'],
        rows: [
          ['Benutzeranwendung', 'Browser', 'stellt Bedienoberfläche und Fachfunktion bereit'],
          ['Anwendungsprotokoll', 'HTTP', 'definiert Anfrage, Antwort, Methoden, Felder und Statuscodes'],
          ['Netzwerkdienst', 'Webdienst', 'verarbeitet Anfragen und stellt Ressourcen oder Funktionen bereit'],
          ['Transportendpunkt', 'TCP- oder UDP-Port', 'ordnet Daten dem passenden Prozess beziehungsweise Socket zu'],
        ],
      } },
      { heading: 'Zentrale Aufgaben der Anwendungsschicht', paragraphs: [
        'Anwendungsprotokolle bestimmen, wie Kommunikationspartner identifiziert und angesprochen, Fähigkeiten ausgehandelt, Anfragen gestellt, Antworten interpretiert und Fehler gemeldet werden. Sie können außerdem Authentisierung, Autorisierung, Zustandsverwaltung, Datenvalidierung und Anforderungen an Antwortzeit oder Zuverlässigkeit beschreiben.',
        'Die Anwendungsschicht kann Dienstqualität anfordern, messen oder darauf reagieren, garantiert aber nicht allein Durchsatz, Antwortzeit und Fehlerrate des gesamten Netzes. Diese Werte hängen zusätzlich von Anwendung, Endsystemen, Transport, Routing, Warteschlangen und Übertragungsmedien ab.',
      ], bullets: [
        'Kommunikationspartner und gewünschte Ressource benennen',
        'Erreichbarkeit und Fähigkeiten eines Dienstes ermitteln',
        'Nachrichtenablauf und erlaubte Operationen festlegen',
        'Zugriff kontrollieren und unberechtigte Nutzung verhindern',
        'Syntax, Pflichtfelder und zulässige Werte prüfen',
        'Anwendungsprozesse und gemeinsam genutzte Ressourcen koordinieren',
        'Fehler, Status und Wiederholbarkeit von Operationen beschreiben',
        'Antwortzeit, Verfügbarkeit und Fehlerraten überwachen',
      ] },
      { heading: 'Dienst finden und Kommunikationspartner identifizieren', paragraphs: [
        'Ein Benutzer arbeitet meist mit Namen und Ressourcenbezeichnern statt direkt mit IP-Adressen. Eine Anwendung kann einen Hostnamen auflösen, einen Dienstport bestimmen, einen Proxy oder Load Balancer verwenden und anschließend einen Transportendpunkt kontaktieren. DNS wird auf der folgenden Lernseite detailliert behandelt.',
        'Technische Erreichbarkeit bedeutet noch nicht, dass der gewünschte Dienst vorhanden oder fachlich nutzbar ist. Ein erreichbarer Host kann auf dem erwarteten Port keinen Listener besitzen, eine Anwendung kann einen anderen Pfad verlangen oder ein Dienst kann zwar antworten, aber wegen Wartung oder fehlender Berechtigung nicht verfügbar sein.',
      ], table: {
        headers: ['Ebene der Erreichbarkeit', 'Prüffrage'],
        rows: [
          ['Namensauflösung', 'Lässt sich der Dienstname in geeignete Zielinformationen auflösen?'],
          ['Netzwerk', 'Existiert ein erreichbarer IP-Pfad zum Ziel?'],
          ['Transport', 'Ist der benötigte Port erreichbar und nimmt ein Prozess Verbindungen oder Datagramme an?'],
          ['Anwendung', 'Spricht die Gegenstelle das erwartete Protokoll und akzeptiert die Anfrage?'],
          ['Fachfunktion', 'Darf der angemeldete Benutzer die gewünschte Aktion durchführen?'],
        ],
      } },
      { heading: 'Authentisierung, Autorisierung und Integrität', paragraphs: [
        'Authentisierung prüft die behauptete Identität eines Benutzers, Dienstes oder Systems. Autorisierung entscheidet anschließend, welche Aktionen diese Identität ausführen darf. Beides ist von der Integrität zu unterscheiden, die unbemerkte Veränderungen an Daten oder Nachrichten verhindern beziehungsweise erkennbar machen soll.',
        'Ein erfolgreicher Netzwerkzugriff ist keine Berechtigung. Anwendungen müssen Zugriffsentscheidungen für jede schützenswerte Operation serverseitig prüfen. Passwörter, Schlüssel, Token und Sitzungskennungen dürfen nicht ungeschützt übertragen oder protokolliert werden. Transportverschlüsselung wie TLS schützt den Übertragungsweg, ersetzt aber keine fachliche Rechteprüfung.',
      ], table: {
        headers: ['Begriff', 'Frage', 'Beispiel'],
        rows: [
          ['Identifikation', 'Welche Identität wird behauptet?', 'Benutzername oder Zertifikatsname'],
          ['Authentisierung', 'Ist die behauptete Identität nachgewiesen?', 'Passwort plus zweiter Faktor oder Schlüssel'],
          ['Autorisierung', 'Welche Ressource oder Aktion ist erlaubt?', 'Lesen erlaubt, Administration verweigert'],
          ['Accounting / Protokollierung', 'Wer hat wann welche Aktion durchgeführt?', 'Audit-Log mit Vorgangskennung'],
        ],
      } },
      { heading: 'Wichtige Anwendungsprotokolle', paragraphs: [
        'Ein Port ist nur eine übliche Zuordnung und kein sicherer Protokollnachweis. Dienste können abweichende Ports nutzen, und auf demselben Port können je nach Aushandlung unterschiedliche Protokollvarianten vorkommen. Unverschlüsselte historische Varianten sollten nicht ohne Schutz in nicht vertrauenswürdigen Netzen eingesetzt werden.',
      ], table: {
        headers: ['Aufgabe', 'Protokoll', 'Typische Ports / Transport', 'Heutige Einordnung'],
        rows: [
          ['Web', 'HTTP / HTTPS / HTTP/3', '80 TCP; 443 TCP oder UDP', 'HTTPS schützt HTTP mit TLS; HTTP/3 verwendet QUIC über UDP'],
          ['E-Mail übertragen', 'SMTP', '25, 465 oder 587 TCP', 'Port und TLS-Nutzung hängen von Server-zu-Server- oder Client-Einlieferung ab'],
          ['E-Mail abrufen', 'IMAP', '143 oder 993 TCP', '993 verwendet TLS von Beginn an'],
          ['Datei übertragen', 'FTP / FTPS / SFTP', '21 TCP; FTPS abhängig vom Modus; SFTP meist 22 TCP', 'SFTP ist ein SSH-Subsystem und nicht FTP mit Verschlüsselung'],
          ['Fernadministration', 'SSH', '22 TCP', 'verschlüsselte Anmeldung, Kommandozeile, Tunneling und weitere Subsysteme'],
          ['Netzwerkmanagement', 'SNMP', '161 und 162 meist UDP', 'SNMPv3 kann Authentisierung und Vertraulichkeit bereitstellen'],
          ['Zeit synchronisieren', 'NTP', '123 UDP', 'Zeitbasis für Protokolle, Zertifikatsprüfung und Protokollauswertung'],
          ['Namen auflösen', 'DNS', '53 UDP und TCP; weitere geschützte Varianten', 'wird in 6.4 ausführlich behandelt'],
        ],
      } },
      { heading: 'Anfrage, Antwort, Ereignis und Datenstrom', paragraphs: [
        'Nicht jedes Anwendungsprotokoll folgt einem einfachen Anfrage-Antwort-Muster. Manche Protokolle übertragen kontinuierliche Datenströme, senden Ereignisse ohne vorherige Einzelanfrage oder halten eine bidirektionale Kommunikation offen. Das Nachrichtenmodell muss daher zur Fachfunktion passen.',
      ], table: {
        headers: ['Muster', 'Beschreibung', 'Beispielhafte Nutzung'],
        rows: [
          ['Request/Response', 'Client fragt an, Server antwortet.', 'HTTP-Anfrage und HTTP-Antwort'],
          ['Publish/Subscribe', 'Teilnehmer abonnieren Themen und erhalten veröffentlichte Ereignisse.', 'Messaging und IoT-Telemetrie'],
          ['Streaming', 'Daten werden fortlaufend oder in Segmenten übertragen.', 'Audio, Video oder Protokolldaten'],
          ['bidirektionaler Dialog', 'beide Seiten senden unabhängig Nachrichten.', 'Chat, Fernsteuerung oder WebSocket-basierte Anwendung'],
          ['Store-and-Forward', 'Zwischensystem nimmt Nachricht an und leitet sie später weiter.', 'E-Mail-Transport zwischen Mailservern'],
        ],
      } },
      { heading: 'System-Management und Application-Management', paragraphs: [
        'Ältere OSI-Lehrdarstellungen teilen die Anwendungsschicht teils in Standardanwendungsdienste und Netzverwaltung sowie in eine anwendungsnahe Teilschicht auf. Auch die Begriffe System-Management und Application-Management werden verwendet. Diese Unterteilungen sind keine übliche Schichtdarstellung moderner TCP/IP-Architekturen, die enthaltenen Betriebsaufgaben sind jedoch weiterhin wichtig.',
      ], table: {
        headers: ['Bereich', 'Aufgaben aus der klassischen Darstellung', 'Heutige Beispiele'],
        rows: [
          ['System-Management', 'Ressourcen aktivieren, konfigurieren, überwachen und Fehler behandeln', 'Konfigurationsmanagement, SNMP, Telemetrie, Logging und automatische Wiederherstellung'],
          ['Application-Management', 'Anwendungsprozesse initialisieren, betreiben, beenden und mit Ressourcen versorgen', 'Service Manager, Container-Orchestrierung, Health Checks und Anwendungsmetriken'],
          ['Konflikt- und Integritätssteuerung', 'Ressourcenkonflikte verhindern und konsistente Zustände erhalten', 'Transaktionen, Locks, Idempotenz und verteilte Koordination'],
          ['Wiederanlauf', 'Anwendungsprozess nach Fehler erneut starten', 'Restart-Policy, Failover und Wiederaufnahme anhand gespeicherten Zustands'],
        ],
      } },
      { heading: 'Anwendungsprotokolle bei der Fehlersuche', paragraphs: [
        'Eine erfolgreiche Ping-Antwort beweist nur eine begrenzte IP-Erreichbarkeit. Für die Fehlersuche muss jede Stufe vom Namen bis zur Fachfunktion getrennt geprüft werden. Verschlüsselte Anwendungsdaten lassen sich im Mitschnitt ohne passende Schlüssel normalerweise nicht inhaltlich lesen; Metadaten und Endpunktprotokolle bleiben dann besonders wichtig.',
      ], table: {
        headers: ['Beobachtung', 'Mögliche Ursache', 'Nächster Schritt'],
        rows: [
          ['Name funktioniert nicht', 'DNS- oder Konfigurationsfehler', 'Namensauflösung und verwendeten Resolver prüfen'],
          ['Verbindung wird abgewiesen', 'kein Listener oder aktives Reject', 'Dienststatus, Bind-Adresse und Port prüfen'],
          ['Timeout', 'Paketverlust, Filter oder nicht antwortende Anwendung', 'Pfad, Firewall und Serverprotokolle vergleichen'],
          ['HTTP 401', 'Authentisierung fehlt oder ist ungültig', 'Anmeldedaten und Authentisierungsschema prüfen'],
          ['HTTP 403', 'Identität erkannt, Aktion nicht erlaubt', 'Rollen, Richtlinien und Ressourcenberechtigung prüfen'],
          ['HTTP 5xx', 'Server oder vorgelagerter Dienst meldet Fehler', 'Vorgangs-ID, Serverlogs, Abhängigkeiten und Kapazität untersuchen'],
          ['Daten formal korrekt, Inhalt falsch', 'semantischer oder fachlicher Fehler', 'Schema, Version und Anwendungslogik prüfen'],
        ],
      } },
    ],
    notes: [
      'Alle Grundaufgaben des Ausgangsdokuments - Identifikation, Erreichbarkeit, Zugriffsschutz, Dienstqualität, Synchronisation und Datenstrukturprüfung - bleiben erhalten.',
      'Benutzeranwendung, Anwendungsprotokoll und Netzwerkdienst werden als unterschiedliche Begriffe erklärt.',
      'Die historische Einteilung in 7a/7b sowie System- und Application-Management wird beibehalten, aber in heutige Betriebsbegriffe übersetzt.',
      'Dienstqualität wird nicht als alleinige Garantie der Anwendungsschicht dargestellt.',
      'Authentisierung, Autorisierung, Integrität und Protokollierung werden sauber getrennt.',
      'Aktuelle geschützte Varianten und die Abgrenzung von SFTP, FTPS und FTP ergänzen die Dienstübersicht.',
      'Die Fehlersuche folgt einer überprüfbaren Kette von Namensauflösung, Netzwerk, Transport, Protokoll und Fachberechtigung.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1123 - Requirements for Internet Hosts - Application and Support', url: 'https://www.rfc-editor.org/rfc/rfc1123.html' },
      { label: 'RFC Editor: RFC 9110 - HTTP Semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
      { label: 'RFC Editor: RFC 4251 - The Secure Shell Protocol Architecture', url: 'https://www.rfc-editor.org/rfc/rfc4251.html' },
      { label: 'RFC Editor: RFC 3411 - Architecture for SNMP Management Frameworks', url: 'https://www.rfc-editor.org/rfc/rfc3411.html' },
      { label: 'RFC Editor: RFC 5321 - Simple Mail Transfer Protocol', url: 'https://www.rfc-editor.org/rfc/rfc5321.html' },
      { label: 'RFC Editor: RFC 9114 - HTTP/3', url: 'https://www.rfc-editor.org/rfc/rfc9114.html' },
    ],
  },
  '6-4-dns': {
    reviewedOn: '4. August 2026',
    intro: 'Das Domain Name System, kurz DNS, ist ein hierarchisch aufgebautes, verteiltes Namenssystem und ein Anfrage-Antwort-Protokoll. Es ordnet Namen nicht nur IP-Adressen zu, sondern veröffentlicht zahlreiche weitere Informationen zu Zonen und Diensten. Resolver, autoritative Nameserver, Delegationen und Caches sorgen gemeinsam dafür, dass Anwendungen Namen zuverlässig und skalierbar auflösen können.',
    sections: [
      { heading: 'Warum DNS entstanden ist', paragraphs: [
        'In kleinen Netzen lassen sich Namen und Adressen noch in lokalen hosts-Dateien pflegen. Mit wachsender Teilnehmerzahl werden zentrale Verteilung, Aktualisierung und Konfliktvermeidung jedoch unbeherrschbar. Paul Mockapetris beschrieb DNS 1983 zunächst in RFC 882 und RFC 883. Die grundlegenden RFC 1034 und RFC 1035 ersetzten diese Dokumente 1987 und wurden seitdem durch zahlreiche Standards erweitert.',
        'DNS ist heute zugleich Namensraum, verteilte Datenbank und Protokoll. Seine Aufgabe ist nicht auf die Zuordnung eines Hostnamens zu einer IP-Adresse beschränkt. Es veröffentlicht unter anderem zuständige Nameserver, Mailserver, Textinformationen, Dienstparameter und kryptografische Daten für DNSSEC.',
      ], table: {
        headers: ['Komponente', 'Aufgabe'],
        rows: [
          ['Domain-Namensraum', 'ordnet Namen hierarchisch als Baum aus Labels'],
          ['autoritative Nameserver', 'veröffentlichen die maßgeblichen Daten einer Zone'],
          ['Resolver', 'nehmen Anfragen entgegen, suchen Antworten und nutzen Caches'],
          ['Resource Records', 'speichern typisierte Informationen zu Namen'],
        ],
      } },
      { heading: 'Labels, Domainnamen und FQDN', paragraphs: [
        'Ein Domainname besteht aus einer geordneten Folge von Labels. In der üblichen Schreibweise werden Labels durch Punkte getrennt. Die Hierarchie wird von rechts nach links gelesen: Bei www.example.de steht de näher an der Root, darunter folgt example und darunter www. Der abschließende Punkt in www.example.de. stellt das leere Root-Label ausdrücklich dar und kennzeichnet den vollständig qualifizierten Namen.',
        'Ein Label umfasst im DNS-Wire-Format höchstens 63 Oktette. Der vollständige Name darf dort einschließlich Längenangaben und Root-Label höchstens 255 Oktette belegen. Die ältere pauschale Regel, jedes Label müsse mit einem Buchstaben beginnen, gilt nicht allgemein; für Hostnamen sind jedoch strengere Zeichenregeln üblich. Internationalisierte Namen werden für das DNS über IDNA in ASCII-kompatibler Form dargestellt.',
      ], table: {
        headers: ['Schreibweise', 'Einordnung'],
        rows: [
          ['www.example.de.', 'FQDN im Präsentationsformat mit sichtbarem Root-Label'],
          ['www.example.de', 'übliche Anzeigeform; der abschließende Root-Punkt wird weggelassen'],
          ['www', 'relativer Name, dessen Ergänzung vom Suchkontext abhängt'],
          ['xn--…', 'ASCII-kompatible IDNA-Darstellung eines internationalisierten Labels'],
        ],
      } },
      { heading: 'Root, TLD, Domain und Delegation', paragraphs: [
        'Die Root-Zone steht an der Spitze des globalen DNS. Sie delegiert Top-Level-Domains wie de, ch, com oder org an deren zuständige Nameserver. Länderspezifische TLDs werden als ccTLDs bezeichnet; generische TLDs als gTLDs. Die heutige Auswahl ist wesentlich größer als die ursprünglich wenigen generischen TLDs.',
        'Eine Delegation überträgt die Verantwortung für einen Teilbaum des Namensraums an andere autoritative Nameserver. Die übergeordnete Zone veröffentlicht dafür NS-Einträge und bei Bedarf Glue Records mit Adressen, damit die delegierten Server erreichbar sind. Eine Domain ist ein Bereich des Namensraums; eine Zone ist der administrativ zusammenhängend veröffentlichte Teil davon. Beide Begriffe sind daher nicht immer deckungsgleich.',
      ], table: {
        headers: ['Begriff', 'Beispiel', 'Bedeutung'],
        rows: [
          ['Root', '.', 'Ausgangspunkt der globalen DNS-Hierarchie'],
          ['TLD', 'de.', 'direkt unterhalb der Root delegierter Namensbereich'],
          ['Second-Level-Domain', 'example.de.', 'unter einer TLD registrierter beziehungsweise delegierter Name'],
          ['Subdomain', 'intern.example.de.', 'weiterer Namensbereich unterhalb einer Domain'],
          ['Zone', 'example.de. mit verwalteten Records', 'von autoritativen Servern veröffentlichter Verwaltungsbereich'],
        ],
      } },
      { heading: 'Autoritative Nameserver und Resolver', paragraphs: [
        'Ein autoritativer Nameserver beantwortet Anfragen aus den maßgeblichen Daten einer Zone. Sowohl Primary- als auch Secondary-Server sind autoritativ. Der Primary bezieht die Zone typischerweise aus einer lokal gepflegten Quelle; Secondaries übernehmen sie über Zonentransfer oder andere Bereitstellungsverfahren. Die ältere Aussage, ein Secondary sei nicht autoritativ oder seine Daten seien grundsätzlich ungesichert, ist falsch.',
        'Ein rekursiver Resolver sucht Antworten im Auftrag seiner Clients und speichert Ergebnisse zeitlich begrenzt im Cache. Er ist für fremde Zonen normalerweise nicht autoritativ. Ein einzelner DNS-Serverprozess kann je nach Konfiguration mehrere Rollen besitzen, diese sollten aber begrifflich getrennt bleiben.',
      ], table: {
        headers: ['Rolle', 'Datenquelle', 'Antwortverhalten'],
        rows: [
          ['Primary autoritativ', 'lokal verwaltete oder anderweitig führende Zonendaten', 'maßgebliche Antwort für die Zone'],
          ['Secondary autoritativ', 'übertragene oder replizierte Zonendaten', 'ebenfalls maßgebliche Antwort für die Zone'],
          ['rekursiver Resolver', 'Cache und Abfragen an andere DNS-Server', 'liefert dem Client eine fertige Antwort oder einen Fehler'],
          ['Stub Resolver', 'Betriebssystembibliothek auf dem Client', 'sendet Anfragen an einen konfigurierten rekursiven Resolver'],
          ['Forwarder', 'leitet rekursive Anfragen an einen anderen Resolver weiter', 'nutzt eine übergeordnete Auflösungsinstanz'],
        ],
      } },
      { heading: 'Rekursive und iterative Namensauflösung', image: { src: '/images/network/dns/dns-aufloesung.svg', alt: 'Ein Client fragt einen rekursiven Resolver, der bei Bedarf Root-, TLD- und autoritative Nameserver iterativ abfragt und das Ergebnis zwischenspeichert', caption: 'Der Client erwartet vom rekursiven Resolver eine fertige Antwort. Der Resolver folgt Verweisen durch die DNS-Hierarchie, bis er eine autoritative Antwort erhält oder einen Fehler feststellen kann.' }, paragraphs: [
        'Bei einer rekursiven Anfrage soll der angesprochene Resolver die vollständige Auflösung übernehmen. Autoritative Server beantworten dagegen typischerweise die Frage aus ihrer Zone oder liefern einen Verweis auf zuständigere Server. Der rekursive Resolver führt diese iterativen Schritte aus.',
        'Vor externen Anfragen prüft der Resolver seinen Cache. Resource Records besitzen eine Time to Live, kurz TTL. Sie begrenzt, wie lange ein Ergebnis weiterverwendet werden darf. Auch negative Antworten wie NXDOMAIN können zwischengespeichert werden. Änderungen an einer Zone sind deshalb nicht sofort überall sichtbar, sondern verbreiten sich abhängig von vorherigen Cacheeinträgen und deren Restlaufzeit.',
      ] },
      { heading: 'Root-Server richtig verstehen', paragraphs: [
        'Das Root-Server-System veröffentlicht die Root-Zone. Es gibt 13 benannte Root-Serveridentitäten von A bis M, weil das historische Protokoll- und Paketformat diese überschaubare Menge begünstigte. Diese Bezeichnungen stehen nicht für nur 13 physische Rechner. Jede Identität wird über viele weltweit verteilte Anycast-Instanzen bereitgestellt.',
        'Ein rekursiver Resolver fragt Root-Server nur, wenn sein Cache keine ausreichenden Delegationsinformationen enthält. Root-Server kennen normalerweise nicht die Adresse jedes beliebigen Hosts. Sie verweisen auf die zuständigen Nameserver der Top-Level-Domain. Die IANA-Funktionen für die Root-Zone werden durch Public Technical Identifiers im ICANN-Umfeld ausgeführt; die Root-Server werden von mehreren unabhängigen Organisationen betrieben.',
      ] },
      { heading: 'DNS-Nachrichten und Transport', paragraphs: [
        'Klassisches DNS verwendet Port 53 über UDP und TCP. Kleine Anfragen und Antworten werden häufig über UDP übertragen. TCP ist jedoch kein reiner Sonderweg für Zonentransfers: DNS-Implementierungen müssen TCP unterstützen, unter anderem für große Antworten, abgeschnittene UDP-Antworten und robuste Kommunikation. AXFR-Zonentransfers verwenden TCP; Benachrichtigung und Prüfung von Seriennummern folgen eigenen Abläufen.',
        'Die historische UDP-Nutzlastgrenze von 512 Byte gilt für klassisches DNS ohne Erweiterungen. EDNS(0) erlaubt größere UDP-Nachrichten und zusätzliche Optionen. Zu große UDP-Antworten können fragmentiert werden oder verloren gehen. Resolver müssen das gesetzte TC-Bit als abgeschnittene Antwort erkennen und gegebenenfalls auf TCP wechseln. Eine übermäßig große angekündigte EDNS-Puffergröße ist nicht automatisch sinnvoll.',
      ], table: {
        headers: ['Transport', 'Port', 'Typische Nutzung'],
        rows: [
          ['UDP', '53', 'viele gewöhnliche DNS-Anfragen und Antworten'],
          ['TCP', '53', 'große oder abgeschnittene Antworten, AXFR und weitere Fälle'],
          ['DNS over TLS', '853 TCP', 'verschlüsselter DNS-Transport zu einem Resolver'],
          ['DNS over HTTPS', '443 TCP oder über HTTP/3 UDP', 'DNS-Nachrichten über HTTPS'],
          ['DNS over QUIC', '853 UDP', 'DNS über QUIC'],
        ],
      } },
      { heading: 'Aufbau einer DNS-Nachricht', paragraphs: [
        'Anfrage und Antwort verwenden denselben Grundaufbau. Ein 12 Byte langer Header enthält Transaktionskennung, Flags und Zähler für die folgenden Bereiche. Danach folgen Question, Answer, Authority und Additional. Namen können innerhalb einer Nachricht per Zeiger komprimiert werden.',
      ], table: {
        headers: ['Bereich / Flag', 'Bedeutung'],
        rows: [
          ['Transaction ID', 'ordnet eine Antwort der passenden Anfrage zu'],
          ['QR', 'kennzeichnet Anfrage oder Antwort'],
          ['AA', 'Antwort stammt autoritativ für den beantworteten Namen aus einer Zone'],
          ['TC', 'Nachricht wurde abgeschnitten; erneute Anfrage über geeigneten Transport kann nötig sein'],
          ['RD / RA', 'Rekursion gewünscht beziehungsweise vom Server verfügbar'],
          ['AD / CD', 'DNSSEC-validierte Daten beziehungsweise Abschalten der clientseitig verlangten Prüfung'],
          ['RCODE', 'Ergebniscode wie NOERROR, SERVFAIL oder NXDOMAIN'],
          ['Question', 'gesuchter Name, Record-Typ und Klasse'],
          ['Answer / Authority / Additional', 'Antwortdaten, Autoritätsinformationen und ergänzende Records'],
        ],
      } },
      { heading: 'Wichtige Resource-Record-Typen', paragraphs: [
        'Ein Resource Record besteht unter anderem aus Name, Typ, Klasse, TTL und typabhängigen Daten. Records gleichen Namens und Typs bilden ein RRset. CNAME ist kein beliebiger Zusatztext, sondern kennzeichnet einen Alias, dessen Zielname weiter aufgelöst wird. PTR wird für Reverse DNS genutzt und liegt bei IPv4 unter in-addr.arpa beziehungsweise bei IPv6 unter ip6.arpa.',
      ], table: {
        headers: ['Typ', 'Aufgabe', 'Beispielhafte Daten'],
        rows: [
          ['A', 'IPv4-Adresse zu einem Namen', '192.0.2.10'],
          ['AAAA', 'IPv6-Adresse zu einem Namen', '2001:db8::10'],
          ['CNAME', 'Alias verweist auf einen kanonischen Namen', 'www → service.example.net.'],
          ['NS', 'autoritativer Nameserver einer Zone oder Delegation', 'ns1.example.net.'],
          ['SOA', 'Verwaltungsdaten einer Zone', 'Primary-Name, Kontakt, Serial und Zeitparameter'],
          ['MX', 'Mailserver mit Priorität', '10 mail.example.de.'],
          ['PTR', 'Reverse-Zuordnung zu einem Namen', '10.2.0.192.in-addr.arpa. → host.example.'],
          ['TXT', 'Textdaten für definierte Anwendungen', 'unter anderem SPF-Richtlinien oder Verifikationswerte'],
          ['SRV', 'Dienstziel mit Port, Priorität und Gewicht', 'Dienstsuche innerhalb einer Domain'],
          ['CAA', 'legt zulässige Zertifizierungsstellen für eine Domain fest', 'issue "ca.example"'],
          ['SVCB / HTTPS', 'Dienstparameter und alternative Endpunkte', 'Hinweise für moderne Dienstverbindungen'],
        ],
      } },
      { heading: 'Zonenverwaltung und Zonentransfer', paragraphs: [
        'Der SOA-Record enthält unter anderem eine Seriennummer. Secondaries vergleichen den Stand und können eine vollständige Zone per AXFR oder Änderungen per IXFR übernehmen. NOTIFY kann sie auf eine mögliche Änderung hinweisen. Transfers dürfen nicht unkontrolliert für beliebige Clients zugänglich sein, weil Zonendaten interne Strukturen offenlegen können.',
        'Redundanz erfordert mehrere autoritative Server, möglichst in getrennten Fehlerdomänen. Eine hohe Seriennummer allein beweist jedoch keine korrekte oder konsistente Zone. Betreiber müssen Syntax, Delegationen, DNSSEC-Zustand, Erreichbarkeit über IPv4 und IPv6 sowie Antworten über UDP und TCP überwachen.',
      ] },
      { heading: 'DNSSEC: Herkunft und Integrität prüfen', image: { src: '/images/network/dns/dnssec-verschluesseltes-dns.svg', alt: 'DNSSEC validiert signierte DNS-Daten, während DoT, DoH und DoQ den Transport zwischen Client und Resolver verschlüsseln', caption: 'DNSSEC und verschlüsselter DNS-Transport lösen unterschiedliche Probleme. DNSSEC verschlüsselt Namen und Antworten nicht.' }, paragraphs: [
        'DNS Security Extensions ergänzen kryptografische Signaturen und eine Vertrauenskette von der Root über Delegationen bis zur signierten Zone. RRSIG enthält Signaturen zu RRsets, DNSKEY veröffentlicht Zonenschlüssel und DS verknüpft eine Delegation mit dem Schlüssel der untergeordneten Zone. NSEC beziehungsweise NSEC3 ermöglichen den authentisierten Nachweis, dass ein Name oder Record nicht existiert.',
        'Ein validierender Resolver unterscheidet erfolgreich validierte Daten, absichtlich unsignierte Bereiche und fehlerhafte beziehungsweise bogus Antworten. DNSSEC bietet Datenherkunftsauthentisierung und Integrität, aber keine Vertraulichkeit. Schlüsselwechsel und Signaturgültigkeit müssen sorgfältig betrieben werden; alte Nutzungsstatistiken oder ein einzelnes Root-Key-Rollover-Datum sind keine dauerhafte Beschreibung des Verfahrens.',
      ], table: {
        headers: ['Record', 'Aufgabe'],
        rows: [
          ['DNSKEY', 'veröffentlicht öffentliche Schlüssel einer Zone'],
          ['DS', 'bindet den Schlüssel einer delegierten Zone an die übergeordnete Zone'],
          ['RRSIG', 'Signatur eines RRsets'],
          ['NSEC / NSEC3', 'signierter Nachweis nicht vorhandener Namen oder Record-Typen'],
        ],
      } },
      { heading: 'DoT, DoH und DoQ', paragraphs: [
        'DNS over TLS, DNS over HTTPS und DNS over QUIC verschlüsseln die Verbindung zwischen Client und Resolver. Dadurch können Beobachter auf diesem Abschnitt die DNS-Nachrichten nicht ohne Weiteres mitlesen oder verändern. Der verwendete Resolver sieht die Anfragen weiterhin, und die weitere Auflösung zu autoritativen Servern ist nicht automatisch Ende-zu-Ende verschlüsselt.',
        'DoT verwendet einen eigenen Port und ist im Netz vergleichsweise eindeutig erkennbar. DoH nutzt HTTPS und kann sich daher in gewöhnlichen Webverkehr einfügen. DoQ verwendet QUIC. Welcher Resolver gewählt wird, welche Protokolle zulässig sind und ob Geräte einen Unternehmensresolver umgehen dürfen, ist eine Betriebs- und Datenschutzentscheidung und keine pauschal für alle Netze gleiche Antwort.',
      ], table: {
        headers: ['Verfahren', 'Transport', 'Stärke', 'Betriebliche Frage'],
        rows: [
          ['DoT', 'TLS über TCP, Port 853', 'klarer geschützter DNS-Kanal', 'kann gezielt erlaubt, blockiert oder bereitgestellt werden'],
          ['DoH', 'HTTPS, üblicherweise Port 443', 'Integration in Webinfrastruktur', 'kann lokale DNS-Richtlinien oder Split DNS umgehen, wenn fremde Resolver genutzt werden'],
          ['DoQ', 'QUIC über UDP, Port 853', 'verschlüsselter Transport ohne TCP', 'benötigt passende Client-, Resolver- und Firewallunterstützung'],
        ],
      } },
      { heading: 'Interner DNS und eigener Resolver', paragraphs: [
        'Unternehmen verwenden DNS häufig für interne Namen, Active-Directory-nahe Dienste, Split DNS, lokale Richtlinien und die Erkennung schädlicher Ziele. Ein selbst betriebener Resolver kann Kontrolle und Protokollierbarkeit verbessern, erzeugt aber Verantwortung für Updates, Härtung, Verfügbarkeit, Datenschutz und Missbrauchsschutz.',
        'Verschlüsseltes DNS verhindert nicht grundsätzlich Load Balancing, CDN-Nutzung oder Malware-Schutz. Probleme entstehen vor allem dann, wenn ein Client einen nicht vorgesehenen externen Resolver wählt und dadurch interne Ansichten oder Richtlinien umgeht. Moderne Planung definiert deshalb Resolverauswahl, Fallback, mobile Geräte, Gastnetze und Ausfallszenarien ausdrücklich.',
      ], bullets: [
        'rekursive Anfragen nur für berechtigte interne Clients zulassen',
        'keinen offenen Resolver für das Internet betreiben',
        'redundante Resolver und erreichbare Fallbackpfade planen',
        'DNSSEC-Validierung und verschlüsselten Clientzugang getrennt konfigurieren',
        'Abfrageprotokollierung datensparsam und mit klarer Aufbewahrung gestalten',
        'interne und öffentliche Zonen sowie Split-DNS-Verhalten dokumentieren',
      ] },
      { heading: 'Angriffe und Missbrauch', paragraphs: [
        'DNS-Spoofing und Cache Poisoning versuchen, falsche Antworten als gültig erscheinen zu lassen. Zufällige Transaktionskennungen, zufällige Quellports, Bailiwick-Prüfungen und DNSSEC-Validierung erschweren solche Angriffe. DNS-Amplification missbraucht offene rekursive Resolver oder falsch konfigurierte autoritative Server als Reflektoren gegen gefälschte Quelladressen.',
        'DNS kann außerdem als Steuer- oder Exfiltrationskanal missbraucht werden, beispielsweise durch auffällige TXT-Abfragen oder lange, ständig wechselnde Subdomains. TXT ist dabei nicht „der Schadkanal“, sondern ein legitimer Record-Typ, der missbraucht werden kann. Erkennung benötigt Kontext, Baselines, Rate-Limits und gegebenenfalls Analyse ungewöhnlicher Namen und Antwortmuster.',
      ], table: {
        headers: ['Angriff / Missbrauch', 'Prinzip', 'Gegenmaßnahmen'],
        rows: [
          ['Cache Poisoning', 'gefälschte Antwort wird zwischengespeichert', 'Quellport-/ID-Zufall, strenge Prüfung und DNSSEC-Validierung'],
          ['Amplification / Reflection', 'kleine Anfrage erzeugt große Antwort an gefälschte Quelle', 'keine offenen Resolver, Response Rate Limiting und Source Address Validation'],
          ['DoS gegen autoritative Infrastruktur', 'Kapazität oder Erreichbarkeit erschöpfen', 'Anycast, Redundanz, Rate-Limits und DDoS-Schutz'],
          ['DNS-Tunneling', 'Daten oder Steuerbefehle in Namen und Antworten verstecken', 'Anomalieerkennung, Richtlinien und kontrollierte Resolverpfade'],
          ['Domain-Hijacking', 'Kontrolle über Registrierung oder Zonendaten übernehmen', 'MFA, Registry Lock, Rollen- und Änderungsüberwachung'],
        ],
      } },
      { heading: 'Alternative Namenssysteme und Blockchain-DNS', paragraphs: [
        'Blockchain-basierte und andere dezentrale Namenssysteme verwenden teilweise domainähnliche Namen, sind aber nicht automatisch Teil des globalen DNS. Sie können andere Vertrauens-, Governance- und Auflösungsmodelle besitzen und benötigen häufig besondere Resolver, Browsererweiterungen oder Gateways.',
        'Dezentralität beseitigt nicht automatisch Namenskonflikte, Schlüsselverlust, Missbrauch, Datenschutzprobleme oder die Notwendigkeit einer verlässlichen Softwareverteilung. Solche Systeme sind deshalb nicht pauschal „der Nachfolger von DNS“. Sie müssen nach Interoperabilität, Verwaltung, Wiederherstellung, Sicherheitsmodell und tatsächlicher Verbreitung beurteilt werden. DNSCrypt, Proxies, VPN, Tor oder I2P sind ebenfalls keine direkten DNS-Nachfolger, sondern lösen jeweils andere Transport-, Datenschutz- oder Erreichbarkeitsprobleme.',
      ] },
      { heading: 'DNS systematisch prüfen', table: {
        headers: ['Prüfung', 'Aussage'],
        rows: [
          ['lokaler Cache und hosts-Datei', 'zeigt, ob die Antwort überhaupt aus DNS stammt'],
          ['konfigurierter Resolver', 'bestimmt, an wen der Client seine Anfrage sendet'],
          ['A/AAAA/CNAME-Antwort und TTL', 'zeigt Ziel, Alias-Kette und Cache-Laufzeit'],
          ['autoritative Abfrage', 'trennt Zonendaten von Resolvercache und Weiterleitung'],
          ['Delegation mit NS und Glue', 'zeigt den Übergang zwischen Parent- und Child-Zone'],
          ['UDP und TCP', 'deckt blockierte TCP-Antworten oder Größenprobleme auf'],
          ['DNSSEC-Status', 'unterscheidet validiert, unsigniert und fehlerhaft'],
          ['SERVFAIL, NXDOMAIN und NODATA', 'trennt Serverfehler, fehlenden Namen und fehlenden Record-Typ'],
          ['Paketmitschnitt und Serverlogs', 'zeigen tatsächlichen Resolverpfad, Transport und Antwortcode'],
        ],
      } },
    ],
    notes: [
      'Alle Themen des Ausgangsdokuments von Geschichte und Namensraum bis DNSSEC, DoT, DoH, Angriffen und alternativen Namenssystemen bleiben erhalten.',
      'Primary und Secondary werden korrekt als autoritative Nameserver eingeordnet; Resolver und Caching sind davon getrennt.',
      'Die historischen 512 Byte werden als klassisches DNS ohne EDNS erklärt und TCP als regulärer DNS-Transport ergänzt.',
      'Die 13 Root-Server werden korrekt als benannte Identitäten mit vielen Anycast-Instanzen dargestellt.',
      'Veraltete Momentaufnahmen zu Betriebssystemen, Browsern, Testserverzahlen und nationalen DNSSEC-Prozenten wurden entfernt.',
      'DNSSEC wird von DoT, DoH und DoQ nach Schutzziel und geschütztem Pfad abgegrenzt.',
      'Die pauschalen Aussagen, verschlüsseltes DNS verhindere CDN oder Load Balancing und DNS benötige zwingend einen Nachfolger, wurden korrigiert.',
      'Moderne Records wie SRV, CAA und SVCB/HTTPS sowie aktuelle Betriebs- und Fehlersuchaspekte wurden ergänzt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1034 - Domain Names - Concepts and Facilities', url: 'https://www.rfc-editor.org/rfc/rfc1034.html' },
      { label: 'RFC Editor: RFC 1035 - Domain Names - Implementation and Specification', url: 'https://www.rfc-editor.org/rfc/rfc1035.html' },
      { label: 'RFC Editor: RFC 8499 - DNS Terminology', url: 'https://www.rfc-editor.org/rfc/rfc8499.html' },
      { label: 'RFC Editor: RFC 6891 - Extension Mechanisms for DNS (EDNS(0))', url: 'https://www.rfc-editor.org/rfc/rfc6891.html' },
      { label: 'RFC Editor: RFC 7766 - DNS Transport over TCP', url: 'https://www.rfc-editor.org/rfc/rfc7766.html' },
      { label: 'RFC Editor: RFC 4033 - DNS Security Introduction and Requirements', url: 'https://www.rfc-editor.org/rfc/rfc4033.html' },
      { label: 'RFC Editor: RFC 7858 - DNS over TLS', url: 'https://www.rfc-editor.org/rfc/rfc7858.html' },
      { label: 'RFC Editor: RFC 8484 - DNS Queries over HTTPS', url: 'https://www.rfc-editor.org/rfc/rfc8484.html' },
      { label: 'RFC Editor: RFC 9250 - DNS over Dedicated QUIC Connections', url: 'https://www.rfc-editor.org/rfc/rfc9250.html' },
      { label: 'Root Server Technical Operations Association', url: 'https://root-servers.org/' },
      { label: 'IANA: Root Zone Management', url: 'https://www.iana.org/domains/root' },
    ],
  },
  '6-5-dhcp-nat-pat': {
    reviewedOn: '4. August 2026',
    intro: 'DHCP automatisiert die Netzwerkkonfiguration von Clients. NAT verändert Adressen zwischen unterschiedlichen Adressräumen, während NAPT beziehungsweise PAT zusätzlich Transportports übersetzt und dadurch viele interne IPv4-Verbindungen über wenige öffentliche Adressen führen kann. Die Verfahren lösen verschiedene Aufgaben und müssen getrennt von Routing, Firewallregeln und IPv6-Adresskonfiguration betrachtet werden.',
    sections: [
      { heading: 'Private IPv4-Adressbereiche', paragraphs: [
        'RFC 1918 reserviert drei IPv4-Bereiche für private Netze. Sie dürfen innerhalb von Organisationen geroutet werden, werden aber im globalen öffentlichen Internet nicht als gewöhnliche Ziel- oder Quelladressen weitergeleitet. Die alte Zuordnung zu den Klassen A, B und C ist nur noch historisch; geplant wird mit CIDR-Präfixen.',
      ], table: {
        headers: ['Bereich', 'Präfix', 'Adressanzahl'],
        rows: [['10.0.0.0 bis 10.255.255.255', '10.0.0.0/8', '16.777.216'], ['172.16.0.0 bis 172.31.255.255', '172.16.0.0/12', '1.048.576'], ['192.168.0.0 bis 192.168.255.255', '192.168.0.0/16', '65.536']],
      } },
      { heading: 'Was NAT verändert', paragraphs: [
        'Network Address Translation verändert IPv4-Quell- oder Zieladressen beim Übergang zwischen Adressräumen. Das Gateway muss dabei auch abhängige Prüfsummen anpassen. Source NAT verändert typischerweise die Quelle ausgehender Pakete; Destination NAT verändert das Ziel, beispielsweise bei einer veröffentlichten internen Serveradresse.',
        'Die Cisco-Begriffe Inside Local, Inside Global, Outside Local und Outside Global beschreiben die Sicht auf Adressen. In vielen einfachen Netzen sind Outside Local und Outside Global identisch. Die Begriffe sind hilfreich für Geräteausgaben, aber kein Ersatz für die klare Angabe, welche Adresse vor und nach der Übersetzung vorhanden ist.',
      ], table: {
        headers: ['Begriff', 'Bedeutung'],
        rows: [['Inside Local', 'Adresse eines internen Hosts aus Sicht des internen Netzes'], ['Inside Global', 'Adresse, mit der dieser interne Host außen dargestellt wird'], ['Outside Global', 'tatsächliche globale Adresse eines externen Hosts'], ['Outside Local', 'Adresse des externen Hosts, wie sie im internen Netz erscheint']],
      } },
      { heading: 'Statisches NAT, dynamisches NAT und PAT', image: { src: '/images/network/dhcp-nat/pat-uebersetzung.svg', alt: 'Zwei interne Clients mit demselben Quellport werden durch unterschiedliche externe PAT-Ports über eine öffentliche IPv4-Adresse unterschieden', caption: 'PAT führt eine zustandsbehaftete Zuordnung. Der externe Port muss nicht dem internen Quellport entsprechen.' }, table: {
        headers: ['Verfahren', 'Zuordnung', 'Typischer Einsatz'],
        rows: [['statisches NAT', 'feste 1:1-Abbildung', 'dauerhaft veröffentlichte Adresse oder Kopplung überlappender Netze'], ['dynamisches NAT', 'temporäre 1:1-Adresse aus einem Pool', 'ausgehende Verbindungen mit mehreren öffentlichen Adressen'], ['NAPT / PAT', 'Adresse und TCP-/UDP-Port werden abgebildet', 'viele interne Verbindungen teilen eine öffentliche IPv4-Adresse'], ['Portweiterleitung / DNAT', 'öffentliche Zieladresse und Port auf internen Dienst abbilden', 'gezielt eingehenden Dienst veröffentlichen']],
      }, paragraphs: [
        'Eine TCP-Verbindung wird an einem Beobachtungspunkt durch Protokoll, Quelladresse, Quellport, Zieladresse und Zielport unterschieden. PAT verwaltet für aktive Verbindungen passende Zuordnungen. Bei UDP verwendet das Gateway zeitlich begrenzte Zustände; für ICMP können andere Identifikatoren berücksichtigt werden.',
        'Ports werden nicht zwingend nur aus einem historischen Bereich oberhalb 32767 gewählt. Die Implementierung bestimmt die externe Portauswahl und muss Konflikte vermeiden. Bei erschöpften Adressen oder Ports können keine neuen Zuordnungen angelegt werden.',
      ] },
      { heading: 'NAT ist keine Firewall', paragraphs: [
        'Eine zustandsbehaftete PAT-Zuordnung führt dazu, dass eine unerwartete neue Verbindung von außen ohne Portweiterleitung meist keinem internen Host zugeordnet werden kann. Das ist ein Nebeneffekt des Übersetzungszustands, aber kein vollständiges Sicherheitskonzept. NAT prüft nicht automatisch Benutzerrechte, Anwendungsinhalte oder Schadsoftware.',
        'Eine Firewall setzt ausdrücklich Regeln durch und protokolliert Entscheidungen. NAT und Firewall werden häufig auf demselben Gerät kombiniert, bleiben technisch jedoch verschiedene Funktionen. Die interne Adressstruktur zu verbergen bietet nur begrenzten Zusatznutzen und ersetzt weder Segmentierung noch Härtung.',
      ] },
      { heading: 'Nutzen und Grenzen von NAT/PAT', table: {
        headers: ['Nutzen', 'Grenze oder Folge'],
        rows: [['spart öffentliche IPv4-Adressen', 'erzeugt Zustand und begrenzt die Zahl gleichzeitiger Zuordnungen'], ['interne Adressen bleiben bei Providerwechsel stabil', 'öffentliche Dienste und Abhängigkeiten müssen dennoch angepasst werden'], ['kann überlappende private Netze verbinden', 'Adressübersetzung und Fehlersuche werden komplex'], ['ermöglicht Portweiterleitung', 'eingehende Erreichbarkeit muss ausdrücklich geplant werden'], ['verbirgt interne Adressen', 'ist kein Ersatz für Firewall und Zugriffsschutz'], ['CGNAT spart Provideradressen', 'erschwert eingehende Dienste, Protokollierung und eindeutige Kundenzuordnung']],
      } },
      { heading: 'NAT-Konfiguration, Prüfung und Fehlersuche', paragraphs: [
        'Die konkrete Syntax hängt vom Hersteller ab. In Cisco-IOS-artigen Konfigurationen werden Schnittstellen als innen oder außen markiert, übersetzbare Quellen ausgewählt und statische Regeln, Pools oder Overload/PAT eingerichtet. Vor jeder Änderung müssen Richtung, Adressräume und erwarteter Datenfluss skizziert werden.',
      ], table: {
        headers: ['Schritt', 'Cisco-IOS-artiges Beispiel beziehungsweise Prüfung'],
        rows: [['Innen/Außen festlegen', '`ip nat inside` und `ip nat outside` an den richtigen Interfaces'], ['statische Abbildung', '`ip nat inside source static …`'], ['dynamischer Pool', '`ip nat pool …` plus passende Auswahlregel'], ['PAT aktivieren', '`ip nat inside source … overload`'], ['Zuordnungen anzeigen', '`show ip nat translations`'], ['Statistik prüfen', '`show ip nat statistics`'], ['Fehler eingrenzen', 'Routing, ACL-Auswahl, Interface-Rolle, Rückweg und Übersetzungstabelle vergleichen']],
      }, bullets: ['Existiert vor NAT eine passende Route?', 'Trifft die Auswahlregel wirklich den Quellverkehr?', 'Wurde eine Zuordnung erzeugt und läuft ihr Timer noch?', 'Ist der Rückweg über dasselbe übersetzende Gerät geführt?', 'Sind Protokolle mit eingebetteten Adressen durch passende Verfahren unterstützt?', 'Ist der Port- oder Adresspool erschöpft?'] },
      { heading: 'NAT in IPv6-Netzen', paragraphs: [
        'IPv6 benötigt für gewöhnliche Endsystemadressierung kein PAT zur Adressersparnis. Globale IPv6-Adressen und eine zustandsbehaftete Firewall ermöglichen das Ende-zu-Ende-Adressmodell, ohne jedes interne System ungefiltert erreichbar zu machen.',
        'Für besondere Übergänge existieren dennoch Übersetzungsverfahren. NAT64 übersetzt zwischen IPv6- und IPv4-Kommunikation und wird häufig mit DNS64 kombiniert. NPTv6 übersetzt IPv6-Präfixe zustandslos, ist aber kein portübersetzendes PAT. Diese Verfahren sind keine Begründung, IPv6 grundsätzlich wie ein privates IPv4-Netz mit NAT zu planen.',
      ], table: { headers: ['Verfahren', 'Aufgabe'], rows: [['NAT64', 'IPv6-Clients erreichen IPv4-Ziele über Protokollübersetzung'], ['DNS64', 'erzeugt passende synthetische AAAA-Antworten für NAT64'], ['NPTv6', 'zustandslose Übersetzung zwischen IPv6-Präfixen'], ['Firewall ohne NAT', 'steuert eingehende und ausgehende IPv6-Verbindungen anhand expliziter Regeln']] } },
      { heading: 'DHCPv4 verteilt mehr als eine Adresse', paragraphs: [
        'DHCPv4 vergibt Netzparameter als zeitlich begrenztes Lease. Neben der IPv4-Adresse können unter anderem Präfix beziehungsweise Subnetzmaske, Standardgateway, DNS-Server, Domain-Suchliste und weitere Optionen übertragen werden. Ein Client darf nicht annehmen, jede mögliche Option werde immer bereitgestellt.',
        'Automatische beziehungsweise dynamische Vergabe wählt eine freie Adresse aus einem Pool. Eine Reservierung ordnet einem bekannten Client eine bestimmte Konfiguration zu. BOOTP arbeitete stärker mit festen Zuordnungen und gilt heute hauptsächlich als historischer Vorläufer; DHCP behielt Teile des Nachrichtenformats und der Relay-Logik bei.',
      ], table: { headers: ['DHCPv4-Element', 'Bedeutung'], rows: [['Scope / Pool', 'Adressbereich und gemeinsame Optionen eines Netzes'], ['Ausschluss', 'Adressen im Bereich, die nicht dynamisch vergeben werden'], ['Reservierung', 'vorbestimmte Zuordnung für einen Client-Identifier beziehungsweise ein Gerät'], ['Lease', 'befristetes Nutzungsrecht an einer Konfiguration'], ['Option', 'zusätzlicher Parameter wie Router oder DNS-Server'], ['Relay', 'leitet DHCP-Nachrichten über Routergrenzen zum Server weiter']] } },
      { heading: 'DORA: Discover, Offer, Request, Acknowledge', image: { src: '/images/network/dhcp-nat/dhcp-dora.svg', alt: 'DHCPv4-Client und Server tauschen Discover, Offer, Request und Acknowledge aus', caption: 'Der anfänglich unkonfigurierte Client nutzt UDP 68, der Server UDP 67. Broadcasts bleiben ohne Relay auf die lokale Broadcast-Domäne begrenzt.' }, paragraphs: [
        'Ein neuer Client sendet DHCPDISCOVER, weil er Server und eigene IPv4-Konfiguration noch nicht kennt. Server können DHCPOFFER senden. Mit DHCPREQUEST wählt der Client ein Angebot und macht seine Auswahl auch für andere Server sichtbar. DHCPACK bestätigt das Lease; DHCPNAK kann eine ungültige Anforderung ablehnen.',
        'Ein DHCP-Relay empfängt lokale Clientnachrichten und leitet sie als Unicast zum entfernten Server weiter. Es liefert Informationen über das Clientnetz, damit der Server den richtigen Pool auswählt. Ohne Relay erreicht ein Broadcast keinen Server in einem anderen IP-Netz.',
      ] },
      { heading: 'Lease verlängern und freigeben', paragraphs: [
        'Ein Lease endet nicht erst plötzlich am Ablaufzeitpunkt. Der Client versucht zunächst bei T1, üblicherweise nach 50 Prozent der Lease-Zeit, den bisherigen Server per DHCPREQUEST zu erreichen. Bei T2, üblicherweise nach 87,5 Prozent, versucht er die Verlängerung breiter. Diese Standardwerte können durch den Server beeinflusst werden.',
      ], table: { headers: ['Ereignis', 'Bedeutung'], rows: [['T1 / RENEWING', 'Client fragt bevorzugt den bisherigen Server nach Verlängerung'], ['T2 / REBINDING', 'Client versucht jeden erreichbaren DHCP-Server zu nutzen'], ['Ablauf', 'Adresse darf ohne gültiges Lease nicht weiterverwendet werden'], ['DHCPRELEASE', 'Client gibt das Lease freiwillig zurück; Zustellung ist nicht garantiert'], ['DHCPDECLINE', 'Client meldet eine angebotene Adresse als offenbar bereits benutzt']] } },
      { heading: 'DHCPv6 und SLAAC', paragraphs: [
        'DHCPv6 ist ein eigenes Protokoll und keine einfache Portvariante von DHCPv4. Es verwendet UDP 546 am Client und UDP 547 an Server beziehungsweise Relay. Stateful DHCPv6 kann Adressen und Präfixe vergeben; Stateless DHCPv6 liefert nur weitere Konfigurationsparameter. Prefix Delegation versorgt Router mit einem delegierten IPv6-Präfix.',
        'SLAAC bildet Adressen aus Router Advertisements. DHCPv6 kann anstelle von oder zusätzlich zu SLAAC verwendet werden. Das Standardgateway wird bei IPv6 grundsätzlich über Router Advertisements gelernt, nicht als gewöhnliche DHCPv6-Gateway-Option. Die Flags in Router Advertisements und die Clientimplementierung beeinflussen das Verhalten.',
      ], table: { headers: ['Verfahren', 'Adressvergabe', 'Weitere Parameter'], rows: [['SLAAC', 'aus Präfix des Router Advertisements', 'unter anderem Routerinformationen; DNS je nach RA-Option'], ['Stateless DHCPv6', 'nicht durch DHCPv6', 'beispielsweise DNS- oder Domaininformationen'], ['Stateful DHCPv6', 'Server verwaltet IPv6-Adresszuordnung', 'weitere Optionen möglich'], ['DHCPv6 Prefix Delegation', 'delegiert ein Präfix an einen Router', 'Router bildet daraus Netze für nachgelagerte Segmente']] } },
      { heading: 'DHCP absichern', paragraphs: [
        'Ein nicht autorisierter DHCP-Server kann falsche Gateways oder DNS-Server verteilen und Verkehr umleiten. DHCP-Starvation versucht, einen Pool durch viele vorgetäuschte Clients zu erschöpfen. Switchfunktionen wie DHCP Snooping können vertrauenswürdige Serverports festlegen und Bindings für weitere Schutzmechanismen erzeugen.',
      ], table: { headers: ['Risiko', 'Gegenmaßnahme'], rows: [['Rogue DHCP', 'DHCP Snooping, kontrollierte Server-/Relaypfade und Monitoring'], ['Pool-Erschöpfung', 'Port Security, Rate Limits, Snooping und ausreichend dimensionierte Pools'], ['Adresskonflikt', 'Ausschlüsse, Reservierungen, Konflikterkennung und saubere statische Adressplanung'], ['falscher Scope', 'Relayinformation, VLAN-Zuordnung und Poolauswahl prüfen'], ['Manipulierte Optionen', 'Zugang zum lokalen Netz begrenzen und kritische Dienste zusätzlich authentisieren']] } },
      { heading: 'DHCP prüfen und Fehler finden', table: {
        headers: ['Beobachtung', 'Prüfung'],
        rows: [['Client erhält keine Adresse', 'Link/VLAN, Discover, Relay, Serverdienst und freien Pool prüfen'], ['Client nutzt 169.254.0.0/16', 'DHCPv4 ist fehlgeschlagen; APIPA/Link-Local ist kein Server-Lease'], ['Adresse stimmt, Gateway oder DNS nicht', 'Optionen im richtigen Scope und Client-Lease kontrollieren'], ['nur andere Subnetze funktionieren nicht', 'Relay und Auswahl des Clientnetzes prüfen'], ['Lease wird nicht verlängert', 'Unicast zu Server, T1/T2-Ablauf, Firewall und Serverbindung untersuchen'], ['doppelte Adresse', 'statische Adressen, Ausschlüsse, Reservierungen und mehrere DHCP-Server abgleichen'], ['IPv6 verhält sich unerwartet', 'Router Advertisements, M/O-Flags, SLAAC und DHCPv6 getrennt mitschneiden']],
      } },
    ],
    notes: [
      'Alle Themen der 42 Folien - private Adressen, NAT-Begriffe, statische und dynamische Übersetzung, PAT, Konfiguration, Verifikation, Fehlersuche, BOOTP und DHCP - bleiben erhalten.',
      'Klassenbasierte private Netze wurden in die heute gültige CIDR-Darstellung überführt.',
      'PAT wird als NAPT eingeordnet und die zustandsbehaftete Zuordnung anhand vollständiger Endpunkte erklärt.',
      'Die unzutreffende Gleichsetzung von NAT und Sicherheit wurde korrigiert.',
      'CGNAT, NAT64, DNS64, NPTv6 und eine IPv6-Firewall ohne NAT ergänzen die aktuelle Praxis.',
      'DHCPv4 wurde um Relay, Lease-Zustände, T1/T2, Optionen und Sicherheitsrisiken erweitert.',
      'DHCPv6, SLAAC, stateless/stateful DHCPv6 und Prefix Delegation wurden ergänzt.',
      'Historische Cisco-Befehle werden als herstellerspezifische Beispiele statt als allgemeine Protokollregeln dargestellt.',
    ],
    sources: [
      { label: 'RFC Editor: RFC 1918 - Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918.html' },
      { label: 'RFC Editor: RFC 3022 - Traditional IP Network Address Translator', url: 'https://www.rfc-editor.org/rfc/rfc3022.html' },
      { label: 'RFC Editor: RFC 6888 - Common Requirements for Carrier-Grade NATs', url: 'https://www.rfc-editor.org/rfc/rfc6888.html' },
      { label: 'RFC Editor: RFC 6146 - Stateful NAT64', url: 'https://www.rfc-editor.org/rfc/rfc6146.html' },
      { label: 'RFC Editor: RFC 6296 - IPv6-to-IPv6 Network Prefix Translation', url: 'https://www.rfc-editor.org/rfc/rfc6296.html' },
      { label: 'RFC Editor: RFC 2131 - Dynamic Host Configuration Protocol', url: 'https://www.rfc-editor.org/rfc/rfc2131.html' },
      { label: 'RFC Editor: RFC 2132 - DHCP Options and BOOTP Vendor Extensions', url: 'https://www.rfc-editor.org/rfc/rfc2132.html' },
      { label: 'RFC Editor: RFC 8415 - DHCP for IPv6', url: 'https://www.rfc-editor.org/rfc/rfc8415.html' },
      { label: 'RFC Editor: RFC 4862 - IPv6 Stateless Address Autoconfiguration', url: 'https://www.rfc-editor.org/rfc/rfc4862.html' },
    ],
  },
  '7-1-vlan': {
    reviewedOn: '4. August 2026',
    intro: 'Virtual LANs teilen eine gemeinsam genutzte Switch-Infrastruktur in getrennte logische Layer-2-Netze und Broadcast-Domänen. Die Zuordnung erfolgt heute meist portbasiert oder dynamisch über eine Zugangskontrolle. IEEE 802.1Q kennzeichnet VLANs auf Verbindungen, die mehrere dieser Netze transportieren. Kommunikation zwischen VLANs benötigt immer eine Layer-3-Instanz und ausdrücklich geplante Sicherheitsregeln.',
    sections: [
      { heading: 'Was ein VLAN leistet', image: { src: '/images/network/vlan/vlan-broadcast-routing.svg', alt: 'Zwei VLANs bilden auf zwei gemeinsam genutzten Switches getrennte Broadcast-Domänen und werden über ein Layer-3-Gateway verbunden', caption: 'Physische Switches können mehrere logische Layer-2-Netze tragen. Ein Broadcast bleibt in seinem VLAN; Verkehr in ein anderes VLAN wird geroutet.' }, paragraphs: [
        'Ein VLAN ist eine logische Broadcast-Domäne innerhalb eines VLAN-fähigen Bridged Networks. Ports desselben VLANs können auf unterschiedlichen Switches liegen und auf Layer 2 miteinander kommunizieren. Frames eines anderen VLANs werden ohne Routing nicht zugestellt.',
        'Ein VLAN ersetzt keine IP-Planung. Üblicherweise wird jedem VLAN ein eigenes IPv4-Subnetz und ein eigenes IPv6-Präfix zugeordnet. Mehrere IP-Netze im selben VLAN oder dasselbe IP-Netz über mehrere getrennte VLANs sind technisch in Sonderfällen möglich, erschweren jedoch Betrieb und Fehlersuche.',
      ], table: { headers: ['Ebene', 'Trennung beziehungsweise Aufgabe'], rows: [['VLAN / Layer 2', 'trennt Broadcast-Domänen und die MAC-Weiterleitung'], ['IP-Subnetz / Layer 3', 'definiert den logischen Adressbereich und die lokale Zustellung'], ['Routing', 'vermittelt Pakete zwischen VLANs beziehungsweise IP-Netzen'], ['Firewall oder ACL', 'entscheidet, welcher geroutete Verkehr tatsächlich erlaubt ist']] } },
      { heading: 'Warum VLANs eingesetzt werden', paragraphs: [
        'VLANs ermöglichen eine Struktur nach Funktion, Vertrauensniveau oder Betriebsaufgabe, ohne für jede Gruppe eine eigene Switch-Hardware zu benötigen. Ein Arbeitsplatz kann dadurch auch nach einem Umzug im passenden logischen Netz bleiben, sofern der neue Port korrekt konfiguriert oder die Zuordnung automatisiert wird.',
      ], table: { headers: ['Ziel', 'Beispiel'], rows: [['Broadcast-Domäne begrenzen', 'Clients, Server oder Geräteklassen erzeugen Broadcasts nur im zugeordneten VLAN'], ['Organisation abbilden', 'Verwaltung, Schulungsräume, VoIP, Drucker und Gebäudetechnik trennen'], ['Sicherheitszonen vorbereiten', 'Verkehr muss eine kontrollierbare Layer-3- beziehungsweise Firewall-Grenze passieren'], ['Betrieb vereinfachen', 'Ports, IP-Netze, DHCP-Scopes, Regeln und Monitoring eindeutig zuordnen'], ['Fehler eingrenzen', 'Störungen und Schleifen betreffen bei sauberem Design einen kleineren Layer-2-Bereich']] } },
      { heading: 'VLAN-Zuordnung: statisch und dynamisch', paragraphs: [
        'Bei der statischen portbasierten Zuordnung gehört ein Access-Port zu genau einem Daten-VLAN. Das angeschlossene Endgerät sendet und empfängt seinen gewöhnlichen Datenverkehr dort ungetaggt. Separate Voice-VLAN-Funktionen oder VLAN-fähige Endsysteme sind zusätzliche Hersteller- und Einsatzvarianten und müssen bewusst konfiguriert werden.',
        'Dynamische VLAN-Zuordnung geschieht heute typischerweise im Rahmen von Network Access Control: Ein Switch oder Access Point authentifiziert Gerät oder Benutzer beispielsweise mit IEEE 802.1X und erhält die VLAN-Zuordnung von einem RADIUS-Server. MAC Authentication Bypass kann Geräte ohne 802.1X einbinden, besitzt aber eine schwächere Identität. Historische switchlokale MAC-Datenbanken und protokollbasierte VLANs für IPX, DECnet oder AppleTalk spielen in modernen Unternehmensnetzen kaum noch eine Rolle.',
      ], table: { headers: ['Methode', 'Entscheidungsgrundlage', 'Einordnung'], rows: [['statischer Access-Port', 'manuell konfigurierte Portzuordnung', 'einfach und verbreitet für feste Anschlüsse'], ['802.1X mit RADIUS', 'authentifizierter Benutzer oder authentifiziertes Gerät', 'skalierbare dynamische Zuweisung'], ['MAC Authentication Bypass', 'beobachtete MAC-Adresse', 'für Geräte ohne 802.1X; MAC-Adressen sind nachahmbar'], ['protokollbasiert', 'älteres Layer-3-Protokoll im Frame', 'historisch; für heutige IP-Netze gewöhnlich nicht sinnvoll']] } },
      { heading: 'Access-Port und Trunk', image: { src: '/images/network/vlan/access-trunk-tag.svg', alt: 'Endgeräte sind über ungetaggte Access-Ports angebunden, während ein 802.1Q-Trunk zwei VLANs getaggt zwischen Switches transportiert', caption: 'Der Access-Port ordnet ungetaggten Endgeräteverkehr einem VLAN zu. Auf dem Trunk macht der 802.1Q-Tag die VLAN-Zugehörigkeit eindeutig.' }, table: {
        headers: ['Porttyp', 'Transport', 'Typische Gegenstelle'], rows: [['Access', 'gewöhnlich ein VLAN, Endgeräteframes ungetaggt', 'PC, Drucker, Kamera oder nicht VLAN-fähiger Server'], ['Trunk', 'mehrere zugelassene VLANs mit 802.1Q-Kennzeichnung', 'Switch, Router, Firewall, Hypervisor oder VLAN-fähiger Access Point'], ['Hybrid / General', 'herstellerabhängige Mischung aus getaggten und ungetaggten VLANs', 'Sonderfälle; Begriffe und Verhalten im Handbuch prüfen']],
      }, paragraphs: [
        'Ein Trunk ist eine Punkt-zu-Punkt-Verbindung, auf der mehrere VLANs transportiert werden können. Er erweitert nicht automatisch alle vorhandenen VLANs: Eine Allowed-VLAN-Liste sollte nur die tatsächlich benötigten VLANs zulassen. Beide Enden müssen bei Tagging, zugelassenen VLANs und gegebenenfalls ungetaggtem beziehungsweise Native-VLAN zusammenpassen.',
        'Das Native-VLAN-Konzept ist nicht auf jedem Hersteller gleich benannt. Bei klassischem Cisco-802.1Q-Verhalten werden Frames des Native VLAN auf dem Trunk standardmäßig ungetaggt übertragen. Eine Abweichung zwischen beiden Seiten kann Verkehr in das falsche VLAN einordnen. Moderne Designs vermeiden unnötigen ungetaggten Trunkverkehr und verwenden keine produktiven Endgeräteports für das Native VLAN.',
      ] },
      { heading: 'Aufbau des IEEE-802.1Q-Tags', paragraphs: [
        '802.1Q fügt in einen Ethernet-Frame vier Byte zwischen Quell-MAC-Adresse und dem ursprünglichen EtherType-/Längenfeld ein. Das Tag Protocol Identifier-Feld besitzt bei einem gewöhnlichen Customer-VLAN-Tag den Wert 0x8100. Die Tag Control Information enthält Priorität, einen Drop-Eligible-Indikator und die VLAN-ID.',
      ], table: { headers: ['Feld', 'Breite', 'Bedeutung'], rows: [['TPID', '16 Bit', 'kennzeichnet den nachfolgenden 802.1Q-Tag; gewöhnlich 0x8100'], ['PCP', '3 Bit', 'Priority Code Point für Layer-2-Priorisierung nach 802.1p'], ['DEI', '1 Bit', 'kennzeichnet Verkehr, der bei Überlast eher verworfen werden darf'], ['VID', '12 Bit', 'VLAN-Identifier; 1 bis 4094 nutzbar, 0 und 4095 reserviert']] } },
      { heading: 'Was beim Tagging mit dem Frame geschieht', paragraphs: [
        'Ein Access-Port ordnet einen eingehenden ungetaggten Frame zunächst seinem konfigurierten VLAN zu. Soll der Frame über einen Trunk weitergeleitet werden, fügt der Switch den passenden 802.1Q-Tag ein. Der entfernte Switch liest die VLAN-ID, trifft seine Weiterleitungsentscheidung innerhalb dieses VLANs und entfernt den Tag wieder, wenn der Zielport ein gewöhnlicher Access-Port ist.',
        'Durch die zusätzlichen vier Byte wächst der getaggte Ethernet-Frame. Die Frame Check Sequence wird beim Verändern des Frames neu berechnet. Endgeräte an gewöhnlichen Access-Ports müssen den Tag deshalb weder erzeugen noch auswerten. VLAN-fähige Server, Hypervisor oder Access Points können dagegen selbst getaggte Frames verwenden.',
      ], bullets: ['VLAN-ID und Ziel-MAC erfüllen unterschiedliche Aufgaben: Die VLAN-ID wählt die logische Forwarding-Domäne, die Ziel-MAC das Ziel innerhalb dieser Domäne.', 'Ein Tag ist keine Verschlüsselung und authentisiert weder Absender noch Inhalt.', 'QinQ beziehungsweise Provider Bridging kann mehrere Tags verschachteln; das ist eine Erweiterung für Provider- und Campus-Szenarien, kein gewöhnlicher Access-Port-Fall.'] },
      { heading: 'Inter-VLAN-Routing', paragraphs: [
        'Switches leiten Frames nur innerhalb der zugehörigen VLAN-Forwarding-Domäne weiter. Für Kommunikation zwischen VLAN 10 und VLAN 20 sendet ein Client das IP-Paket an sein Standardgateway. Dieses routet über ein Router-Subinterface, eine Firewall-Schnittstelle oder ein Switch Virtual Interface auf einem Layer-3-Switch in das Zielnetz.',
      ], table: { headers: ['Variante', 'Prinzip', 'Einsatz'], rows: [['Router-on-a-Stick', 'ein physischer Routerlink mit mehreren 802.1Q-Subinterfaces', 'Labor, kleine Netze oder geringe Datenraten'], ['Layer-3-Switch mit SVIs', 'virtuelle Layer-3-Schnittstelle je VLAN routet im Switch', 'Campus- und Unternehmensnetze mit hoher Leistung'], ['Firewall als Gateway', 'Firewall-Interfaces oder Subinterfaces verbinden Sicherheitszonen', 'wenn Verkehr zwischen VLANs kontrolliert und protokolliert werden soll']] } },
      { heading: 'Lokale VLANs statt unnötig großer Layer-2-Domänen', paragraphs: [
        'Ein VLAN kann technisch über viele Switches und Gebäude ausgedehnt werden. Das ist jedoch nicht automatisch ein gutes Design. Lokale VLANs begrenzen Fehlerdomänen, Broadcast-Ausbreitung und die Reichweite von Spanning-Tree-Ereignissen. Routing findet dann näher an den Zugangsbereichen oder im Distribution-/Core-Bereich statt.',
        'Die historische 80/20-Regel ist keine belastbare Planungsgrundlage für heutige Netze. Anwendungen, Cloud-Dienste, Rechenzentren, WLAN, Echtzeitkommunikation und lokale Dienste erzeugen je nach Umgebung sehr unterschiedliche Verkehrsflüsse. VLAN-Grenzen werden anhand von Anforderungen, Fehlerdomänen, Sicherheitszonen, Mobilität und Betriebsaufwand geplant.',
      ] },
      { heading: 'Cisco-IOS-artige Grundkonfiguration', paragraphs: [
        'Die Befehle sind ein herstellerspezifisches Beispiel. Aktuelle Cisco-IOS-artige Systeme legen VLANs im globalen Konfigurationsmodus an. Der frühere Modus `vlan database` ist historisch und gehört nicht in eine neue Standardkonfiguration. Portnamen und unterstützte Funktionen hängen vom Gerät ab.',
      ], table: { headers: ['Aufgabe', 'Beispiel'], rows: [['VLAN anlegen', '`vlan 10` und anschließend `name VERWALTUNG`'], ['Access-Port festlegen', '`switchport mode access`'], ['Access-VLAN zuweisen', '`switchport access vlan 10`'], ['Trunk statisch festlegen', '`switchport mode trunk`'], ['VLANs begrenzen', '`switchport trunk allowed vlan 10,20`'], ['DTP bei passender Plattform deaktivieren', '`switchport nonegotiate`'], ['VLANs prüfen', '`show vlan brief`'], ['Trunks prüfen', '`show interfaces trunk`'], ['Portdetails prüfen', '`show interfaces <port> switchport`']] } },
      { heading: 'VLAN 1, Management und sichere Portpraxis', paragraphs: [
        'VLAN 1 existiert auf vielen Switch-Plattformen als Standard-VLAN, doch genaue Defaultwerte, löschbare VLANs, Managementzugang und Steuerprotokolle sind hersteller- und modellabhängig. Eine alte Aussage wie „die Switch-IP gehört immer zu VLAN 1“ ist daher nicht allgemein gültig. Das Managementnetz wird ausdrücklich geplant und auf einem Layer-3-Interface beziehungsweise Management-Interface konfiguriert.',
      ], bullets: ['Unbenutzte Ports administrativ deaktivieren und einem ungenutzten VLAN zuweisen.', 'Endgeräteports ausdrücklich als Access konfigurieren; Trunks ebenfalls statisch festlegen.', 'Auf Trunks nur benötigte VLANs zulassen und beide Seiten konsistent dokumentieren.', 'Managementzugriff in ein eigenes, kontrolliertes Netz legen und durch ACL oder Firewall begrenzen.', 'Native-VLAN-Abweichungen, unerwartete Trunks und neue VLANs überwachen.', 'VLANs sind Segmentierung, aber keine alleinige Sicherheitsgrenze; Inter-VLAN-Regeln und Endgeräteschutz bleiben erforderlich.'] },
      { heading: 'Prüfung und Fehlersuche', table: { headers: ['Symptom', 'Prüfung'], rows: [['Hosts im selben VLAN erreichen sich nicht', 'Portstatus, Access-VLAN, MAC-Tabelle, lokale Firewall und Verkabelung prüfen'], ['Verkehr über Switchgrenze fehlt', 'Trunkstatus, Allowed-VLAN-Liste und Existenz des VLANs auf beiden Switches prüfen'], ['Inter-VLAN-Verkehr fehlt', 'Clientpräfix, Standardgateway, SVI/Subinterface, Routing und ACL/Firewall prüfen'], ['ein VLAN landet im falschen Netz', 'Native-/PVID-Zuordnung und ungetaggten Verkehr an beiden Trunkenden vergleichen'], ['DHCP funktioniert nur in einem VLAN', 'DHCP-Scope und Relay je geroutetem VLAN prüfen'], ['sporadische Schleifen oder Ausfälle', 'Spanning Tree, redundante Links, Native-VLAN-Mismatch und MAC-Flapping untersuchen'], ['VoIP oder WLAN-VLAN fehlt', 'Endgeräte-/AP-Tagging, Voice-VLAN und Trunk-Allowlist kontrollieren']] } },
    ],
    notes: [
      'Definition, Nutzen, Broadcast-Domänen, statische und dynamische Zuordnung, Tagging, Inter-VLAN-Routing, VLAN-Design, Konfiguration, Verifikation und Löschen beziehungsweise Entfernen von Zuordnungen wurden vollständig übernommen.',
      'Die historischen protokollbasierten VLAN-Beispiele mit IPX, DECnet, AppleTalk und weiteren Altprotokollen wurden eingeordnet, nicht als moderne Empfehlung fortgeführt.',
      'ISL, `vlan database`, Catalyst-29xx-Grenzen und pauschale VLAN-1-/DTP-Defaults wurden durch aktuelle und herstellerneutrale Erläuterungen ersetzt.',
      'Dynamische VLANs wurden um die heute übliche Verbindung aus IEEE 802.1X, RADIUS und Network Access Control ergänzt.',
      'Native VLAN, Allowed-VLAN-Liste, sichere statische Portmodi, Inter-VLAN-Firewalling, DHCP-Relay und moderne Fehlersuche wurden ergänzt.',
      'Die überholte 80/20-Regel wurde durch eine an Anforderungen und Fehlerdomänen orientierte Planung ersetzt.',
    ],
    sources: [
      { label: 'IEEE Standards Association: IEEE 802.1Q-2018 - Bridges and Bridged Networks', url: 'https://standards.ieee.org/ieee/802.1Q/6844/' },
      { label: 'IEEE 802.1 Working Group: 802.1Q Bridges and Bridged Networks', url: 'https://1.ieee802.org/tsn/802-1q/' },
      { label: 'Cisco: VLAN Configuration Guide - Configure VLAN Trunking', url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vlan-trunks.html' },
      { label: 'RFC Editor: RFC 5517 - Private VLANs', url: 'https://www.rfc-editor.org/rfc/rfc5517.html' },
      { label: 'RFC Editor: RFC 4675 - VLAN and Priority Attributes for RADIUS', url: 'https://www.rfc-editor.org/rfc/rfc4675.html' },
      { label: 'RFC Editor: RFC 8944 - Layer 2 Network Topologies', url: 'https://www.rfc-editor.org/rfc/rfc8944.html' },
    ],
  },
  '7-2-vpn': {
    reviewedOn: '4. August 2026',
    intro: 'Ein Virtual Private Network bildet über eine gemeinsam genutzte oder nicht vollständig vertrauenswürdige Infrastruktur eine logisch private Verbindung. In der betrieblichen Praxis schützt das VPN ausgewählte Datenströme kryptografisch und verbindet Endgeräte, Standorte oder einzelne Systeme. Der Tunnel allein legt jedoch weder Berechtigungen fest noch macht er einen Nutzer automatisch anonym.',
    sections: [
      { heading: 'VPN richtig einordnen', paragraphs: [
        'Ein VPN kapselt Verkehr so, dass er durch ein anderes Netz transportiert werden kann. Häufig ist dieses Transportnetz das Internet. Die äußeren Paketheader müssen für Router weiterhin sichtbar bleiben; geschützt wird der innere Verkehr zwischen den festgelegten VPN-Endpunkten.',
        'Nicht jedes Tunnelprotokoll bietet automatisch Vertraulichkeit. GRE oder einfache Layer-2-Tunnel können Daten kapseln, ohne sie zu verschlüsseln. Ein betriebliches Sicherheits-VPN kombiniert Kapselung daher mit kryptografischem Schutz, gegenseitiger oder serverseitiger Authentisierung und einer kontrollierten Verkehrsauswahl.',
      ], table: { headers: ['Begriff', 'Bedeutung'], rows: [['Transportnetz', 'Netz, über das der Tunnel geführt wird, beispielsweise das Internet'], ['VPN-Endpunkt', 'Client, Router, Firewall oder Server, der den Tunnel aufbaut und verarbeitet'], ['inneres Paket', 'ursprünglicher Verkehr, der durch den Tunnel transportiert wird'], ['äußeres Paket', 'Paket, das zwischen den VPN-Endpunkten im Transportnetz geroutet wird'], ['VPN-Gateway', 'Endpunkt, der ein ganzes Netz oder mehrere Nutzer anbindet'], ['Security Association', 'vereinbarter Satz aus Schlüsseln, Algorithmen, Lebensdauer und weiteren Parametern für eine Verkehrsrichtung']] } },
      { heading: 'Sicherheitsziele und ihre Grenzen', paragraphs: [
        'Ein sicher konfiguriertes VPN soll Vertraulichkeit, Integrität und Authentizität für den geschützten Kommunikationsweg erreichen. Replay-Schutz kann wiederholt eingespielte Pakete erkennen. Die Verfügbarkeit bleibt dagegen von Internetzugang, Gateway, Software und Gegenstelle abhängig.',
      ], table: { headers: ['Ziel', 'Umsetzung', 'Nicht automatisch gelöst'], rows: [['Vertraulichkeit', 'Verschlüsselung der geschützten Daten', 'Schadsoftware oder berechtigte Nutzer können Daten an den Endpunkten lesen'], ['Integrität', 'authentisierte Verschlüsselung oder MAC erkennt Veränderungen', 'fehlerhafte oder bösartige Anwendungseingaben'], ['Authentizität', 'Zertifikat, Schlüssel, Benutzeranmeldung oder EAP bestätigt Identität', 'pauschale Berechtigung auf alle internen Ressourcen'], ['Replay-Schutz', 'Sequenznummern und Empfangsfenster erkennen Wiederholungen', 'Denial-of-Service gegen Leitung oder Gateway'], ['Verfügbarkeit', 'Redundanz, Monitoring und Kapazitätsplanung', 'ein VPN garantiert keine störungsfreie Verbindung']] } },
      { heading: 'Verbindungsarten', image: { src: '/images/network/vpn/vpn-verbindungsarten.svg', alt: 'Site-to-Site verbindet zwei Netze, Remote Access ein Endgerät mit einem Netz und Host-to-Host zwei Endsysteme', caption: 'Die VPN-Endpunkte bestimmen, welcher Abschnitt geschützt ist. Innerhalb der angebundenen Netze muss der weitere Datenweg separat abgesichert werden.' }, table: {
        headers: ['Art', 'Endpunkte', 'Typischer Einsatz'], rows: [['Site-to-Site', 'Gateway eines Standorts zu Gateway des anderen Standorts', 'Niederlassungen oder Cloud-Netze verbinden'], ['Remote Access / End-to-Site', 'Clientsoftware zu Unternehmensgateway', 'Homeoffice, Außendienst oder Administration'], ['Host-to-Host / End-to-End', 'zwei Endsysteme', 'gezielte Systemkommunikation oder Administrationspfad'], ['Host-to-Gateway', 'ein Endsystem zu einem Sicherheitsgateway', 'geschützter Zugriff auf ausgewählte interne Netze']],
      } },
      { heading: 'Bestandteile einer VPN-Lösung', paragraphs: [
        'Eine funktionierende Lösung besteht nicht nur aus einem Protokoll. Sie benötigt erreichbare Endpunkte, eine Identitätsprüfung, Schlüsselmaterial, eine Richtlinie für den geschützten Verkehr und passende Routen sowie Firewallregeln. Bei Remote Access kommen Clientverwaltung, Gerätezustand und Benutzerrechte hinzu.',
      ], bullets: ['VPN-Client oder VPN-Gateway mit gepflegter Software', 'Identitätsquelle, Zertifikate oder vorab vereinbarte Schlüssel', 'Schlüsselaustausch und regelmäßige Schlüsselerneuerung', 'Security Policy beziehungsweise Traffic Selector für die zu schützenden Netze und Ports', 'Routen, DNS-Konfiguration, MTU und Firewallfreigaben', 'Protokollierung, Monitoring, Zeitabgleich und sichere Administration', 'Widerruf beziehungsweise Sperrung verlorener Geräte und kompromittierter Zugangsdaten'] },
      { heading: 'Aktuelle und veraltete Kryptografie', paragraphs: [
        'Ein VPN-Profil ist nur so stark wie seine ausgehandelte Kombination. Moderne Verfahren verwenden authentisierte Verschlüsselung wie AES-GCM oder ChaCha20-Poly1305, geeignete Diffie-Hellman-Gruppen und starke Authentisierung. HMAC mit SHA-2 bleibt relevant, wenn Verschlüsselung und Integrität getrennt umgesetzt werden.',
        'DES, 3DES, Blowfish, MD5 und SHA-1 gehören nicht in neue VPN-Konfigurationen. RSA ist nicht pauschal „die Authentifizierung“, sondern kann abhängig vom Protokoll für Signaturen oder ältere Schlüsselaustauschverfahren eingesetzt werden. Zertifikate, Pre-Shared Keys und Benutzeranmeldung sind ebenfalls keine austauschbaren Algorithmen, sondern unterschiedliche Bausteine der Identitätsprüfung.',
      ], table: { headers: ['Aufgabe', 'Heute übliche Richtung', 'Nicht neu einsetzen'], rows: [['Verschlüsselung mit Integrität', 'AES-GCM oder ChaCha20-Poly1305', 'DES, 3DES, Blowfish'], ['separater Integritätsschutz', 'HMAC-SHA-256 oder stärkere passende Verfahren', 'MD5, HMAC-MD5, SHA-1'], ['Schlüsselaustausch', 'IKEv2 mit geeigneten DH-/ECDH-Gruppen und Perfect Forward Secrecy', 'schwache oder zu kleine DH-Gruppen'], ['Authentisierung', 'Zertifikate, starke Schlüssel oder EAP mit abgesichertem Servernachweis', 'gemeinsame schwache Passwörter beziehungsweise PSKs'], ['Benutzerzugriff', 'MFA und zentral verwaltete Identitäten', 'nur ein statisches Kennwort']] } },
      { heading: 'IPsec: Architektur und Rollen', paragraphs: [
        'IPsec schützt IP-Verkehr auf der Vermittlungsschicht. IKEv2 authentisiert die Gegenstellen, handelt Algorithmen und Schlüssel aus und verwaltet Security Associations. Eine IKE SA schützt die IKE-Steuerkommunikation; Child SAs schützen den eigentlichen Nutzdatenverkehr. SAs gelten jeweils für eine Richtung, weshalb für bidirektionalen Verkehr passende Zuordnungen in beide Richtungen bestehen.',
        'Die Security Policy Database entscheidet anhand von Traffic Selectors, welcher Verkehr geschützt, verworfen oder ungeschützt weitergeleitet wird. Die Security Association Database enthält die aktiven Parameter. Dieses Zusammenspiel erklärt, warum ein aufgebauter IKE-Tunnel allein noch nicht beweist, dass das gewünschte Subnetz tatsächlich durch den Tunnel läuft.',
      ], table: { headers: ['Baustein', 'Aufgabe'], rows: [['IKEv2', 'Gegenstellen authentisieren, Schlüssel ableiten und SAs verwalten'], ['ESP', 'Vertraulichkeit und/oder Integrität, Authentizität sowie Replay-Schutz für IP-Verkehr'], ['AH', 'Integrität und Authentizität ohne Verschlüsselung; heute selten und NAT-unfreundlich'], ['SPD', 'Richtlinie, welcher Verkehr geschützt, umgangen oder verworfen wird'], ['SAD', 'aktive Security Associations mit Schlüsseln, Algorithmen, SPI und Zählern'], ['Traffic Selector', 'lokale und entfernte Adress-/Portbereiche einer Child SA']] } },
      { heading: 'AH und ESP unterscheiden', paragraphs: [
        'Authentication Header schützt ausgewählte Bestandteile des IP-Pakets gegen Manipulation, verschlüsselt aber keine Nutzdaten. Veränderliche IP-Headerfelder werden bei der Berechnung passend behandelt. Weil NAT Adressfelder ändert, ist AH mit NAT problematisch und wird in üblichen VPN-Szenarien kaum verwendet.',
        'Encapsulating Security Payload ist das praktisch dominierende IPsec-Nutzdatenprotokoll. ESP kann die Nutzdaten verschlüsseln und ihre Integrität sowie Authentizität sichern. Bei modernen AEAD-Verfahren werden Verschlüsselung und Integrität gemeinsam erbracht. Der äußere IP-Header im Tunnelmodus bleibt sichtbar, da das Transportnetz ihn routen muss.',
      ] },
      { heading: 'Transportmodus und Tunnelmodus', image: { src: '/images/network/vpn/ipsec-transport-tunnel.svg', alt: 'Im IPsec-Transportmodus bleibt der ursprüngliche IP-Header sichtbar, im Tunnelmodus wird das vollständige innere IP-Paket hinter einem neuen äußeren IP-Header gekapselt', caption: 'ESP schützt nicht den neuen äußeren IP-Header als geheimen Inhalt. Er muss für die Weiterleitung zwischen den VPN-Endpunkten lesbar bleiben.' }, paragraphs: [
        'Im Transportmodus bleibt der ursprüngliche IP-Header bestehen und ESP schützt vor allem die nachfolgenden Transportdaten. Er eignet sich hauptsächlich für Host-to-Host-Szenarien.',
        'Im Tunnelmodus wird das vollständige ursprüngliche IP-Paket einschließlich seines Headers als inneres Paket gekapselt. Ein neuer äußerer IP-Header adressiert die VPN-Endpunkte. Site-to-Site- und Remote-Access-VPNs nutzen überwiegend diesen Modus.',
      ] },
      { heading: 'IKEv2-Verbindungsaufbau vereinfacht', timeline: [
        { label: '1. IKE_SA_INIT', text: 'Die Gegenstellen handeln kryptografische Verfahren aus, tauschen Diffie-Hellman-Werte und Nonces aus und bereiten gemeinsame Schlüssel vor.' },
        { label: '2. IKE_AUTH', text: 'Die Partner authentisieren sich, schützen ihre Identitäten innerhalb der IKE-Kommunikation und erzeugen die erste Child SA.' },
        { label: '3. ESP-Datenverkehr', text: 'Pakete passend zu den Traffic Selectors werden über die ausgehandelten Child SAs geschützt.' },
        { label: '4. Wartung', text: 'CREATE_CHILD_SA erneuert Schlüssel oder erzeugt weitere Child SAs; INFORMATIONAL meldet Zustände und beendet Zuordnungen.' },
      ], paragraphs: ['IKEv2 verwendet gewöhnlich UDP 500. Befindet sich NAT auf dem Weg, wird NAT Traversal eingesetzt und ESP in UDP 4500 gekapselt. Native ESP-Pakete verwenden die IP-Protokollnummer 50 und besitzen keine TCP- oder UDP-Ports.'] },
      { heading: 'Weitere heutige VPN-Familien', table: { headers: ['Familie', 'Eigenschaften', 'Einordnung'], rows: [['IPsec mit IKEv2', 'standardisierte IP-Schicht-Sicherung, viele Plattformen, Site-to-Site und Remote Access', 'starke Interoperabilität bei abgestimmten Profilen'], ['TLS-basierte VPNs', 'nutzen TLS und häufig TCP oder UDP; können Netzwerk- oder Anwendungszugriff bereitstellen', 'Produktbegriff „SSL-VPN“ beschreibt nicht immer dieselbe Technik'], ['WireGuard', 'kleiner Protokollentwurf über UDP mit festgelegter moderner Kryptografie und öffentlichen Schlüsseln', 'einfacher Datenpfad; Identitäts-, Adress- und Richtlinienverwaltung muss ergänzt werden'], ['L2TP over IPsec', 'Layer-2-Tunnel wird durch IPsec geschützt', 'noch vorhanden, für neue Designs meist nicht erste Wahl'], ['PPTP', 'historisches Tunnelverfahren mit bekannten Schwächen', 'nicht mehr sicher einsetzen']] } },
      { heading: 'Full Tunnel und Split Tunnel', paragraphs: [
        'Bei einem Full Tunnel wird der gesamte oder nahezu gesamte Clientverkehr über das Unternehmensgateway geleitet. Dadurch können zentrale Filter und Protokollierung greifen, das Gateway und die Standortanbindung müssen aber genügend Kapazität besitzen.',
        'Split Tunneling sendet nur definierte Zielnetze durch das VPN; übriger Internetverkehr nutzt den lokalen Zugang. Das spart Bandbreite und kann Cloud- oder Videodienste beschleunigen, erweitert jedoch die Sicherheits- und DNS-Planung. Die Entscheidung ist eine Richtlinienfrage und keine pauschale Eigenschaft des VPN-Protokolls.',
      ], table: { headers: ['Kriterium', 'Full Tunnel', 'Split Tunnel'], rows: [['Datenweg', 'gesamter Verkehr über das VPN-Gateway', 'nur ausgewählte Präfixe oder Anwendungen durch das VPN'], ['Kontrolle', 'zentrale Filterung einfacher', 'lokaler und zentraler Pfad müssen getrennt betrachtet werden'], ['Kapazität', 'höhere Last und längere Wege möglich', 'entlastet Gateway und WAN'], ['DNS', 'meist zentral lösbar', 'Split DNS und Suchdomänen sorgfältig konfigurieren'], ['Risiko', 'Gateway wird zentraler Engpass', 'Client ist gleichzeitig mit lokalem und Unternehmensnetz verbunden']] } },
      { heading: 'Authentisierung und Zugriffsschutz', paragraphs: [
        'Ein gemeinsamer Pre-Shared Key für viele Benutzer ist schwer sicher zu verteilen und zu widerrufen. Für Remote Access sind individuelle Konten, Mehrfaktor-Authentisierung und verwaltete Geräte beziehungsweise Zertifikate vorzuziehen. Site-to-Site-Gateways nutzen häufig starke individuelle PSKs oder Zertifikate.',
        'Nach erfolgreichem Tunnelaufbau gilt weiterhin das Prinzip der geringsten Rechte. Benutzer, Geräte und Standorte erhalten nur Zugriff auf benötigte Netze und Dienste. Ein VPN darf ein kompromittiertes Endgerät nicht ungefiltert in das gesamte interne Netz stellen.',
      ], bullets: ['VPN-Gateway und Clients regelmäßig aktualisieren', 'Zertifikatslaufzeiten, Widerruf und Schlüsselrotation überwachen', 'MFA gegen gestohlene Kennwörter einsetzen', 'Administrationszugänge und Benutzerzugänge trennen', 'Gerätezustand und verwaltete Endgeräte berücksichtigen', 'Anmeldeversuche, neue Geräte, ungewöhnliche Länder und Datenmengen überwachen'] },
      { heading: 'Was ein VPN nicht leistet', paragraphs: [
        'Ein Unternehmens-VPN bietet keine allgemeine Anonymität. Gegenstellen im Internet sehen gegebenenfalls die öffentliche Adresse des VPN-Ausgangs, während der VPN-Betreiber Verbindungen technisch zuordnen kann. Cookies, Benutzerkonten, Browsermerkmale und Endgerätesoftware bleiben davon unberührt.',
        'Der Schutz endet an den konfigurierten VPN-Endpunkten. Wird ein Site-to-Site-Tunnel an zwei Gateways beendet, läuft der Verkehr innerhalb der angeschlossenen Netze nicht automatisch weiter verschlüsselt. Anwendungssicherheit wie TLS bleibt deshalb sinnvoll und häufig erforderlich.',
      ] },
      { heading: 'Planung und Betrieb', table: { headers: ['Planungspunkt', 'Frage'], rows: [['Schutzumfang', 'Welche Netze, Anwendungen, Benutzer und Geräte dürfen den Tunnel nutzen?'], ['Adressierung', 'Überlappen lokale und entfernte Netze? Welche virtuellen Clientadressen werden vergeben?'], ['Routing', 'Welche Präfixe laufen durch den Tunnel und ist der Rückweg symmetrisch?'], ['DNS', 'Welche Resolver und Suchdomänen gelten innerhalb und außerhalb des VPNs?'], ['MTU', 'Verkleinert die Kapselung die nutzbare Paketgröße und entsteht Fragmentierung?'], ['Redundanz', 'Gibt es zweite Gateways, alternative Provider und getestetes Failover?'], ['Protokollierung', 'Welche Ereignisse werden datenschutzgerecht erfasst und wie lange aufbewahrt?'], ['Notfall', 'Wie werden Schlüssel, Zertifikate oder Konten schnell gesperrt?']] } },
      { heading: 'Fehlersuche systematisch durchführen', table: { headers: ['Symptom', 'Prüfung'], rows: [['Gegenstelle nicht erreichbar', 'DNS, öffentliche Route, Firewall und UDP 500/4500 beziehungsweise verwendeten VPN-Port prüfen'], ['IKE startet, Authentisierung scheitert', 'Identität, Zertifikatskette, Uhrzeit, PSK, EAP und erlaubte Verfahren vergleichen'], ['Tunnel steht, aber kein Nutzverkehr', 'Traffic Selectors, Routen, Firewall, NAT-Ausnahmen und Rückweg prüfen'], ['nur bestimmte Ziele fehlen', 'Split-Tunnel-Präfixe, ACL, DNS und überlappende Netze kontrollieren'], ['kleine Pakete funktionieren, große nicht', 'Path MTU, Fragmentierung, MSS-Anpassung und Kapselungs-Overhead untersuchen'], ['Verbindung bricht regelmäßig ab', 'SA-Lebensdauer, Rekeying, NAT-Timer, Mobilfunkwechsel und Dead Peer Detection prüfen'], ['Name funktioniert nicht, IP-Adresse schon', 'VPN-DNS, Suchsuffix, Split DNS und Resolvererreichbarkeit prüfen'], ['Leistung ist gering', 'Latenz, Paketverlust, CPU/Krypto-Beschleunigung, Full-Tunnel-Umweg und Gatewayauslastung messen']] } },
    ],
    notes: [
      'Definition, VPN-Komponenten, Sicherheitsziele, Security Associations, AH, ESP, Transport-/Tunnelmodus, Site-to-Site, End-to-Site, End-to-End sowie Vor- und Nachteile wurden vollständig übernommen.',
      'DES, 3DES, Blowfish, MD5 und SHA-1 wurden als veraltet gekennzeichnet und durch zeitgemäße Verfahren wie AES-GCM, ChaCha20-Poly1305 und SHA-2-basierte Integrität ergänzt.',
      'Die pauschale Aussage, VPNs erzeugten Anonymität, wurde fachlich korrigiert.',
      'IKEv2, IKE SA, Child SA, Traffic Selectors, NAT Traversal sowie UDP 500/4500 wurden ergänzt.',
      'TLS-basierte VPNs, WireGuard, Full Tunnel, Split Tunnel, MFA, Gerätezustand und zentrale Identitätsverwaltung bilden die aktuelle Betriebspraxis ab.',
      'Die Vorteile wurden um konkrete Grenzen bei Endpunktsicherheit, Kapazität, MTU, DNS, Routing und Berechtigungen ergänzt.',
    ],
    sources: [
      { label: 'BSI: TR-02102-3 - IPsec und IKEv2', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/TechnischeRichtlinien/TR02102/BSI-TR-02102-3.html' },
      { label: 'BSI IT-Grundschutz: NET.3.3 VPN', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2021/09_NET_Netze_und_Kommunikation/NET_3_3_VPN_Edition_2021.pdf' },
      { label: 'RFC Editor: RFC 4301 - Security Architecture for IP', url: 'https://www.rfc-editor.org/rfc/rfc4301.html' },
      { label: 'RFC Editor: RFC 4302 - IP Authentication Header', url: 'https://www.rfc-editor.org/rfc/rfc4302.html' },
      { label: 'RFC Editor: RFC 4303 - IP Encapsulating Security Payload', url: 'https://www.rfc-editor.org/rfc/rfc4303.html' },
      { label: 'RFC Editor: RFC 7296 - Internet Key Exchange Protocol Version 2', url: 'https://www.rfc-editor.org/rfc/rfc7296.html' },
      { label: 'WireGuard: Protocol and Cryptography', url: 'https://www.wireguard.com/protocol/' },
    ],
  },
  '7-3-firewall-dmz': {
    reviewedOn: '4. August 2026',
    intro: 'Firewalls kontrollieren Datenflüsse zwischen Systemen oder Sicherheitszonen anhand einer festgelegten Richtlinie. Sie sind kein automatisch wirksames Allzweckmittel, sondern ein technisch durchgesetzter Teil eines Sicherheitskonzepts. Eine DMZ nimmt bewusst erreichbare Dienste in einer getrennten Zone auf, damit eine Kompromittierung nicht unmittelbar den Zugang zum internen Netz eröffnet.',
    sections: [
      { heading: 'Aufgabe einer Firewall', paragraphs: [
        'Eine Firewall erlaubt, verwirft oder weist Netzwerkverkehr nach definierten Regeln zurück. Sie kann an einer Netzgrenze, zwischen internen Segmenten, auf einem einzelnen Endsystem oder innerhalb einer Cloud- und Virtualisierungsplattform arbeiten. Grundlage ist immer die Einteilung in unterschiedlich vertrauenswürdige Zonen und die Beschreibung der tatsächlich benötigten Kommunikationsbeziehungen.',
        'Eine Firewall verhindert nicht pauschal Viren, Angriffe oder Überlastung. Verkehr über erlaubte Verbindungen, kompromittierte Endgeräte, gestohlene Zugangsdaten und Schwachstellen in freigegebenen Diensten bleiben mögliche Angriffswege. Updates, Härtung, Segmentierung, Identitätsmanagement, Schutz vor Schadsoftware, Backups und Monitoring bleiben erforderlich.',
      ], table: { headers: ['Firewall kann', 'Firewall kann nicht allein'], rows: [['unerwünschte Verbindungen an einer kontrollierten Grenze blockieren', 'Schwachstellen in erlaubten Diensten beseitigen'], ['Datenflüsse nach Adresse, Dienst, Zustand oder Anwendung begrenzen', 'berechtigte Benutzer automatisch von missbräuchlichem Verhalten abhalten'], ['Entscheidungen und Sitzungsdaten protokollieren', 'jede verschlüsselte Nutzlast ohne zusätzliche Maßnahmen bewerten'], ['Zonen und interne Segmente voneinander abschotten', 'ein bereits kompromittiertes System automatisch bereinigen'], ['bestimmte Angriffe erkennen oder begrenzen', 'großvolumige DDoS-Angriffe ohne vorgelagerte Providermaßnahmen abfangen']] } },
      { heading: 'Firewallrichtlinie: Default Deny statt Reaktion auf Bekanntes', paragraphs: [
        'Bei einer Allowlist- beziehungsweise Default-Deny-Strategie ist nur ausdrücklich benötigter Verkehr erlaubt. Alles andere trifft am Ende auf eine implizite oder explizite Sperrregel. Dieses Prinzip reduziert die Angriffsfläche, verlangt aber eine saubere Erhebung der Kommunikationsanforderungen.',
        'Eine reine Denylist erlaubt zunächst alles und versucht nur bekannte unerwünschte Fälle zu blockieren. Neue Protokolle, unbekannte Ziele oder abweichende Ports können dadurch unkontrolliert passieren. Für Sicherheitszonengrenzen ist sie deshalb keine geeignete Grundstrategie. Ausnahmen müssen fachlich begründet, befristet und überprüfbar sein.',
      ], table: { headers: ['Strategie', 'Grundregel', 'Einordnung'], rows: [['Default Deny / Allowlist', 'Alles sperren, nur benötigte Kommunikation freigeben.', 'empfohlene Basis für Zonengrenzen'], ['Default Allow / Denylist', 'Alles freigeben, nur bekannte unerwünschte Fälle sperren.', 'bequem, aber lückenhaft und schwer beherrschbar'], ['Defense in Depth', 'Mehrere unabhängige Kontrollen ergänzen sich.', 'Firewall, Endgeräteschutz, Identität, Segmentierung, Monitoring und Backups kombinieren']] } },
      { heading: 'Wie eine zustandsbehaftete Firewall entscheidet', image: { src: '/images/network/firewall/firewall-entscheidungsweg.svg', alt: 'Ein Paket wird nach Zone, Verbindungszustand, Regelparametern und optionaler Anwendungsprüfung erlaubt oder verworfen', caption: 'Regelreihenfolge und Verbindungszustand sind entscheidend. Eine allgemeine Regel vor einer speziellen kann diese vollständig überdecken.' }, paragraphs: [
        'Eine zustandsbehaftete Firewall führt eine Zustandstabelle. Sie kann Rückverkehr einer zuvor erlaubten Verbindung zuordnen, ohne dafür eine gleich breite Gegenregel zu benötigen. Bei TCP berücksichtigt sie unter anderem Verbindungsphasen und Flags; bei UDP und ICMP arbeitet sie mit zeitlich begrenzten Zuordnungen und protokollspezifischen Merkmalen.',
        '„Stateful“ bedeutet nicht, dass jede DoS-Attacke automatisch erkannt oder abgewehrt wird. Zustandstabellen können selbst erschöpft werden. Schutz benötigt passende Grenzwerte, SYN-Schutz, Ressourcenplanung und bei großen volumetrischen Angriffen Unterstützung durch Provider oder vorgelagerte DDoS-Dienste.',
      ] },
      { heading: 'Technologien und Prüftiefe', table: { headers: ['Technik', 'Prüfung', 'Grenze'], rows: [['zustandsloser Paketfilter', 'Headerfelder einzelner Pakete wie Adresse, Protokoll und Port', 'kennt den Zusammenhang einer Sitzung nicht'], ['Stateful Packet Inspection', 'Header plus Zustand einer Verbindung', 'kennt nicht automatisch Bedeutung und Berechtigung der Anwendung'], ['Proxy / Application Gateway', 'beendet eine Verbindung und erzeugt eine neue zur Gegenstelle', 'protokoll- und leistungsabhängig'], ['Contentfilter', 'bewertet übertragene Inhalte, Dateitypen, URLs oder Kategorien', 'verschlüsselte oder unbekannte Formate begrenzen die Sicht'], ['Deep Packet Inspection', 'analysiert protokollspezifische Inhalte und Abweichungen', 'Ressourcenbedarf, Datenschutz, Verschlüsselung und Evasion'], ['IDS / IPS', 'erkennt beziehungsweise blockiert verdächtige Muster und Verhalten', 'Signaturen und Heuristiken erzeugen Fehlalarme oder übersehen Neues'], ['Web Application Firewall', 'prüft HTTP-Anfragen vor Webanwendungen', 'ersetzt keine sichere Anwendung und keine allgemeine Netzwerk-Firewall']] } },
      { heading: 'TLS-Inspektion bewusst einsetzen', paragraphs: [
        'Für die Inhaltsprüfung verschlüsselter Verbindungen kann eine Organisation TLS am Sicherheitsproxy terminieren und zum Ziel neu aufbauen. Der Client muss dafür einer organisationsinternen Zertifizierungsstelle vertrauen. Technisch wird die Ende-zu-Ende-TLS-Verbindung in zwei Verbindungen geteilt; die Prüfinstanz kann den Klartext sehen.',
        'Das Verfahren ist kein unsichtbares Zusatzmerkmal. Es benötigt Rechts- und Datenschutzprüfung, Schutz der CA-Schlüssel, sichere Zertifikatsvalidierung, dokumentierte Ausnahmen und ausreichende Leistung. Certificate Pinning, gegenseitige TLS-Authentisierung, QUIC oder nicht unterstützte Anwendungen können die Inspektion verhindern oder erfordern angepasste Richtlinien. Besonders sensible Kategorien werden häufig von der Entschlüsselung ausgenommen.',
      ] },
      { heading: 'Firewallarten nach Einsatzort', table: { headers: ['Art', 'Position', 'Typische Stärke'], rows: [['Host-Firewall / Personal Firewall', 'direkt auf Client oder Server', 'kann lokale Prozesse, Benutzerprofile und einzelne Schnittstellen berücksichtigen'], ['Netzwerk-Firewall', 'zwischen Netzen oder Sicherheitszonen', 'kontrolliert viele Systeme unabhängig von deren Betriebssystem'], ['virtuelle Firewall', 'als virtuelle Appliance oder Funktion im Hypervisor', 'segmentiert virtuelle Netze und Workloads'], ['Cloud Firewall / Security Group', 'providerseitig an VPC, Subnetz oder Instanz', 'automatisierbare Regeln nahe an Cloud-Ressourcen'], ['Next Generation Firewall', 'Netzgrenze oder interne Segmentierung', 'kombiniert Stateful Inspection mit Anwendungsidentifikation und optional IDS/IPS'], ['Web Application Firewall', 'vor HTTP-/Webanwendungen', 'anwendungsspezifische Filterung von Webanfragen']] } },
      { heading: 'Host- und Netzwerk-Firewall ergänzen sich', paragraphs: [
        'Eine Host-Firewall bleibt wirksam, wenn sich ein Notebook außerhalb des Unternehmensnetzes befindet oder Verkehr innerhalb desselben VLANs nicht über die zentrale Firewall läuft. Eine Netzwerk-Firewall setzt dagegen gemeinsame Zonengrenzen durch und lässt sich zentral überwachen. Beide Kontrollen ersetzen einander nicht.',
        'Der Begriff „Hardware-Firewall“ ist unscharf. Auch ein dediziertes Gerät besteht aus Software auf einer Hardwareplattform. Entscheidend sind Funktionsumfang, sichere Implementierung, Durchsatz unter aktivierten Prüfungen, Wartung, Support und die Einbindung in die Architektur - nicht allein die Gehäuseform.',
      ] },
      { heading: 'Aufbau einer Firewallregel', paragraphs: [
        'Eine Regel beschreibt nicht einfach nur einen Port. Sie verbindet Quelle und Ziel mit Zonen, Protokoll beziehungsweise Anwendung, Richtung, Zustand und Aktion. Kommentare, Verantwortliche und ein fachlicher Zweck machen das Regelwerk langfristig wartbar.',
      ], table: { headers: ['Feld', 'Beispiel', 'Frage'], rows: [['Quellzone und Quelle', 'Intern / 10.20.30.0/24', 'Wer beginnt die Kommunikation?'], ['Zielzone und Ziel', 'DMZ / 192.0.2.20', 'Welches konkrete System soll erreicht werden?'], ['Dienst / Anwendung', 'TCP 443 / HTTPS', 'Welches Protokoll ist wirklich nötig?'], ['Zustand', 'neue sowie aufgebaute Verbindung', 'Darf eine Sitzung aufgebaut werden oder nur Rückverkehr passieren?'], ['Aktion', 'Allow, Drop oder Reject', 'Wie wird mit einem Treffer verfahren?'], ['Protokollierung', 'Verbindungsbeginn und Regel-ID', 'Welche Daten werden für Betrieb und Erkennung benötigt?'], ['Gültigkeit', 'bis Projektende', 'Ist die Ausnahme dauerhaft erforderlich?'], ['Begründung / Owner', 'Webfrontend zu API, Team X', 'Wer verantwortet und überprüft die Freigabe?']] } },
      { heading: 'Drop und Reject unterscheiden', paragraphs: [
        'Drop verwirft ein Paket ohne Antwort. Reject weist die Verbindung aktiv zurück, beispielsweise mit TCP RST oder einer passenden ICMP-Fehlermeldung. Reject kann die Fehlersuche und das schnelle Scheitern legitimer Clients verbessern; Drop gibt weniger direkte Rückmeldung. Die Wahl hängt von Zone, Protokoll und Richtlinie ab.',
        'ICMP pauschal zu blockieren ist keine gute Standardlösung. IPv4 und besonders IPv6 benötigen bestimmte ICMP-Nachrichten unter anderem für Fehlerbehandlung, Path MTU Discovery und Neighbor Discovery. Erlaubt werden notwendige Typen und Richtungen statt „alles“ oder „nichts“.',
      ] },
      { heading: 'Regelreihenfolge und implizite Sperre', paragraphs: [
        'Viele Firewalls werten Regeln von oben nach unten aus und verwenden die erste passende Regel. Objektsammlungen, verschachtelte Policies oder Plattformlogik können davon abweichen; das konkrete Produktverhalten muss bekannt sein. Eine breite Freigabe vor einer engen Regel macht die engere Regel wirkungslos.',
      ], table: { headers: ['Reihenfolge', 'Quelle', 'Ziel', 'Dienst', 'Aktion'], rows: [['1', 'Internet', 'DMZ-Webproxy', 'TCP 443', 'Allow + Log'], ['2', 'DMZ-Webproxy', 'interne Web-API', 'TCP 8443', 'Allow + Log'], ['3', 'Adminnetz', 'DMZ-Systeme', 'SSH/HTTPS-Management', 'Allow + Log'], ['4', 'DMZ', 'Intern', 'beliebig', 'Drop + Log'], ['5', 'beliebig', 'beliebig', 'beliebig', 'Default Deny']] } },
      { heading: 'DMZ: öffentlich erreichbar, aber nicht intern', image: { src: '/images/network/firewall/dmz-architektur.svg', alt: 'Internet, äußere Firewall, DMZ mit Reverse Proxy, Mail-Relay und VPN-Gateway, innere Firewall und internes Netz sind als getrennte Zonen dargestellt', caption: 'Ein erfolgreicher Angriff auf einen DMZ-Server darf nicht automatisch den Weg in das interne Netz öffnen. Nur fachlich erforderliche Verbindungen werden durch die innere Firewall erlaubt.' }, paragraphs: [
        'Eine Demilitarized Zone ist ein eigenes physisches oder logisches Netzsegment für Systeme, die aus einem nicht vertrauenswürdigen Netz erreichbar sein müssen. Sie liegt zwischen Internet und internem Netz oder bildet an einer mehrarmigen Firewall eine eigene Zone. Entscheidend ist nicht die Zahl der Geräte, sondern die wirksame Trennung und ein restriktives Regelwerk in jede Richtung.',
        'Typische DMZ-Systeme sind Reverse Proxies, öffentliche DNS-Dienste, Mail-Relays und VPN-Gateways. Datenbanken, Verzeichnisdienste und Administrationssysteme gehören gewöhnlich nicht direkt in die öffentlich erreichbare Zone. Benötigt ein Frontend Zugriff auf eine interne API, wird nur genau diese Verbindung erlaubt.',
      ] },
      { heading: 'DMZ-Architekturvarianten', table: { headers: ['Variante', 'Aufbau', 'Einordnung'], rows: [['mehrarmige Firewall', 'eine Firewall besitzt getrennte Interfaces/Zonen für Internet, DMZ und intern', 'verbreitet und wirtschaftlich; Firewall bleibt zentrale Vertrauensinstanz'], ['Screened Subnet mit zwei Firewalls', 'äußere und innere Firewall begrenzen die DMZ', 'zusätzliche Trennung; höherer Betriebs- und Konfigurationsaufwand'], ['Cloud-DMZ', 'separate Subnetze, Routingtabellen, Security Groups, Cloud-Firewall und Load Balancer/WAF', 'logische Kontrollen müssen wie klassische Zonen dokumentiert und getestet werden'], ['Microsegmentation', 'Regeln nahe an einzelnen Workloads oder Identitäten', 'ergänzt Makrosegmente; ersetzt keine verständliche Gesamtarchitektur']] } },
      { heading: 'Heimrouter-„DMZ“ ist meist keine echte DMZ', paragraphs: [
        'Viele Heimrouter nennen eine Funktion „DMZ Host“ oder „Exposed Host“. Dabei wird eingehender Verkehr, für den keine andere Zuordnung besteht, an ein einzelnes internes Gerät weitergeleitet. Dieses Gerät befindet sich häufig weiterhin im normalen LAN und ist besonders stark exponiert.',
        'Eine echte DMZ besitzt dagegen ein getrenntes Netzsegment und eigene Regeln zwischen Internet, DMZ und internem Netz. Ein Exposed Host ist deshalb kein Ersatz für eine DMZ-Architektur und sollte nicht leichtfertig aktiviert werden.',
      ] },
      { heading: 'Regeln für eine DMZ ableiten', table: { headers: ['Verbindung', 'Grundsatz'], rows: [['Internet → DMZ', 'nur veröffentlichte Dienste an konkrete Systeme erlauben'], ['Internet → intern', 'grundsätzlich sperren; sichere Remote-Zugänge über vorgesehene Gateways führen'], ['DMZ → intern', 'nur zwingend benötigte Backendverbindungen zu konkreten Zielen erlauben'], ['Intern → DMZ', 'Administration nur aus kontrolliertem Managementnetz; Nutzung nach Bedarf'], ['DMZ → Internet', 'Updates, DNS, Zeit oder externe APIs zielgerichtet begrenzen'], ['DMZ → DMZ', 'laterale Kommunikation zwischen Diensten ebenfalls minimieren'], ['Management → Firewall', 'nur dedizierte Adminsysteme und sichere Protokolle; niemals frei aus dem Internet']] } },
      { heading: 'Betrieb, Pflege und Kontrolle', bullets: [
        'Regelwerk versionieren, Änderungen freigeben, testen und mit Rückfallplan umsetzen.',
        'Temporäre Freigaben mit Ablaufdatum versehen und regelmäßig rezertifizieren.',
        'Ungenutzte, verschattete und zu breite Regeln entfernen.',
        'Firewallsoftware, Signaturen und Betriebssystem zeitnah aktualisieren.',
        'Konfiguration verschlüsselt sichern und eine Wiederherstellung praktisch testen.',
        'Administration über ein separates Managementnetz und mit MFA absichern.',
        'Erlaubte und abgelehnte Ereignisse risikoorientiert protokollieren; Logfluten vermeiden.',
        'Kapazität, Zustandstabellen, CPU, Speicher, Schnittstellen und Hochverfügbarkeit überwachen.',
        'IPv4- und IPv6-Regeln gleichwertig pflegen; IPv6 darf keine unbeachtete Nebenroute bilden.',
      ] },
      { heading: 'Fehlersuche an der Firewall', table: { headers: ['Symptom', 'Prüfung'], rows: [['Regel sieht korrekt aus, trifft aber nicht', 'Zonen, Richtung, NAT-Reihenfolge, Regelpriorität und tatsächliche Adressen prüfen'], ['Verbindungsaufbau geht hinaus, Antwort fehlt', 'Rückroute, Zustandstabelle, asymmetrisches Routing und Upstream-Filter prüfen'], ['nur große Pakete scheitern', 'Path MTU, ICMP-Regeln, Fragmentierung und Tunnel-Overhead untersuchen'], ['Anwendung nutzt anderen Port', 'Protokollanalyse und dynamische Nebenverbindungen statt bloßer Portannahme prüfen'], ['IPv4 funktioniert, IPv6 nicht', 'separates IPv6-Regelwerk, Neighbor Discovery, Routing und DNS kontrollieren'], ['TLS-Fehler nach Inspektion', 'Clientvertrauen, Zertifikatsvalidierung, Pinning, mTLS, QUIC und Ausnahme prüfen'], ['Firewall wird langsam', 'aktive Sitzungen, DPI/IPS, Logging, CPU, Speicher und Durchsatzlizenz messen'], ['DMZ-Server erreicht zu viel', 'ausgehende DMZ-Regeln, interne Ziele und laterale Verbindungen minimieren']] } },
    ],
    notes: [
      'Firewallzweck, Default-Deny/Default-Allow, Richtung, Paketfilter, Stateful Inspection, Proxy, Contentfilter, DPI, Host-/Netzwerk-Firewall, Regelfelder und DMZ wurden vollständig übernommen.',
      'Die pauschalen Aussagen, Firewalls verhinderten Viren oder wehrten DoS automatisch ab, wurden fachlich korrigiert.',
      'TLS-Inspektion wurde um Zertifikatsvalidierung, Datenschutz, CA-Schutz, Pinning, mTLS und QUIC ergänzt.',
      'NGFW, IDS/IPS, WAF, virtuelle Firewalls, Cloud-Sicherheitskontrollen und Microsegmentation bilden heutige Umgebungen ab.',
      'DMZ wurde als Sicherheitszone mit mehrarmiger oder zweistufiger Firewall erklärt; der irreführende Heimrouter-Begriff „DMZ Host“ wurde abgegrenzt.',
      'Die Prüfungsaufgabe wurde nicht kopiert, ihre fachlichen Anforderungen sind als aktuelle Regelmatrix und systematische Ableitung enthalten.',
      'IPv6, ICMP, Regelpflege, Änderungsprozess, Hochverfügbarkeit und betriebliche Fehlersuche wurden ergänzt.',
    ],
    sources: [
      { label: 'BSI IT-Grundschutz: NET.3.2 Firewall', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2021/09_NET_Netze_und_Kommunikation/NET_3_2_Firewall_Edition_2021.pdf' },
      { label: 'BSI IT-Grundschutz: NET.1.1 Netzarchitektur und -design', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium_Einzel_PDFs_2023/09_NET_Netze_und_Kommunikation/NET_1_1_Netzarchitektur_und_design_Edition_2023.pdf' },
      { label: 'NIST SP 800-41 Revision 1: Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
      { label: 'CISA: Enhanced Visibility and Hardening Guidance for Communications Infrastructure', url: 'https://www.cisa.gov/resources-tools/resources/enhanced-visibility-and-hardening-guidance-communications-infrastructure' },
      { label: 'CISA: Layering Network Security Through Segmentation', url: 'https://www.cisa.gov/resources-tools/resources/layering-network-security-through-segmentation' },
    ],
  },
}
