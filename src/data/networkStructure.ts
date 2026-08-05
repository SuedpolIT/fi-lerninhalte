export type NetworkLesson = { slug: string; title: string; sourcePath: string; sourceType: 'PDF' | 'Test'; group: string | null }
export type NetworkChapter = { slug: string; title: string; order: number; lessons: NetworkLesson[] }
const lesson = (slug: string, title: string, sourcePath: string): NetworkLesson => ({ slug, title, sourcePath, sourceType: 'PDF', group: null })

export const networkChapters: NetworkChapter[] = [
  { slug: '1-grundlagen', title: 'Grundlagen', order: 1, lessons: [
    lesson('1-1-grundlagen-ausdehnung', '1.1 Grundlagen und Ausdehnung', '1. Grundlagen/1.1 Grundlagen Ausdehnung.pdf'),
    lesson('1-2-grundlagen-topologien', '1.2 Netzwerktopologien', '1. Grundlagen/1.2 Grundlagen Topologien.pdf'),
    lesson('1-3-grundlagen-osi', '1.3 OSI-Modell', '1. Grundlagen/1.3 Grundlagen OSI.pdf'),
    lesson('1-4-netzwerkgrundlagen', '1.4 Netzwerkgrundlagen', '1. Grundlagen/1.5 Netzwerkgrundlagen.pdf'),
  ]},
  { slug: '2-osi-layer-1', title: 'OSI Layer 1 – Bitübertragungsschicht', order: 2, lessons: [
    lesson('2-1-uebersicht-physical-layer', '2.1 Übersicht Physical Layer', '2. OSI Layer 1/2.1 Übersicht Physical_Layer.pdf'),
    lesson('2-2-netzwerkarchitekturen', '2.2 Netzwerkarchitekturen', '2. OSI Layer 1/2.2 Netzwerkarchitekturen.pdf'),
    lesson('2-3-netzwerkmedien', '2.3 Netzwerkmedien', '2. OSI Layer 1/2.3 Netzwerkmedien.pdf'),
    lesson('2-4-kabelfehler', '2.4 Kabelfehler', '2. OSI Layer 1/2.4 Kabelfehler.pdf'),
    lesson('2-5-csma-cd-ca', '2.5 CSMA/CD und CSMA/CA', '2. OSI Layer 1/2.5 CSMA CD-CA lang.pdf'),
    lesson('2-6-wlan', '2.6 WLAN', '2. OSI Layer 1/2.7 WLAN.pdf'),
    lesson('2-7-strukturierte-verkabelung', '2.7 Strukturierte Verkabelung', '2. OSI Layer 1/2.8 Strukturierte Verkabelung.pdf'),
  ]},
  { slug: '3-osi-layer-2', title: 'OSI Layer 2 – Sicherungsschicht', order: 3, lessons: [
    lesson('3-1-uebersicht-data-link-layer', '3.1 Übersicht Data Link Layer', '3. OSI Layer 2/3.1 Übersicht DataLink_layer.pdf'),
    lesson('3-2-ethernet-frame', '3.2 Ethernet-Frame', '3. OSI Layer 2/3.2 EthernetFrame.pdf'),
    lesson('3-3-ethernetgrundlagen', '3.3 Ethernetgrundlagen', '3. OSI Layer 2/3.3 Ethernetgrundlagen.pdf'),
    lesson('3-4-ethernet-technologien', '3.4 Ethernet-Technologien', '3. OSI Layer 2/3.4 Ethernet-Technologien.pdf'),
    lesson('3-5-switching', '3.5 Switching', '3. OSI Layer 2/3.5 Switching.pdf'),
    lesson('3-6-spanning-tree-protocol', '3.6 Spanning Tree Protocol', '3. OSI Layer 2/3.6 Spanning Tree Protocol.pdf'),
    lesson('3-7-arp-anfrage-reply', '3.7 ARP - Anfrage und Reply', '4. OSI Layer 3/4.5 ARP_Anfrage_Reply.pdf'),
  ]},
  { slug: '4-osi-layer-3', title: 'OSI Layer 3 – Vermittlungsschicht', order: 4, lessons: [
    lesson('4-1-uebersicht-network-layer', '4.1 Übersicht Network Layer', '4. OSI Layer 3/4.1 Übersicht Network_Layer.pdf'),
    lesson('4-2-ipv4-aufbau-subnetting', '4.2 IPv4 – Aufbau und Subnetting', '4. OSI Layer 3/4.2 IPv4_Aufbau_Subnetting.pdf'),
    lesson('4-3-ipv6-aufbau-subnetting', '4.3 IPv6 – Aufbau und Subnetting', '4. OSI Layer 3/4.3 IPv6_Aufbau_Subnetting.pdf'),
    lesson('4-4-multicast-flag-scope', '4.4 Multicast – Flag, Scope und Beispiel', '4. OSI Layer 3/4.4 Multicast_Flag_Scope_Beispiel.pdf'),
    lesson('4-5-ip-header-ipv4-ipv6', '4.5 IP-Header IPv4 und IPv6', '4. OSI Layer 3/4.6 IP_Header_v4_v6.pdf'),
    lesson('4-6-routing', '4.6 Routing', '4. OSI Layer 3/4.7 Routing.pdf'),
    lesson('4-7-nat-pat', '4.7 NAT und PAT', '4. OSI Layer 3/4.8 NAT_PAT.pdf'),
  ]},
  { slug: '5-osi-layer-4', title: 'OSI Layer 4 – Transportschicht', order: 5, lessons: [
    lesson('5-1-uebersicht-transport-layer', '5.1 Übersicht Transport Layer', '5. OSI Layer 4/5.1 Übersicht Transport_layer.pdf'),
    lesson('5-2-tcp-udp', '5.2 TCP und UDP', '5. OSI Layer 4/5.2 TCP_UDP.pdf'),
    lesson('5-3-paketvermittlungsverfahren', '5.3 Paketvermittlungsverfahren', '5. OSI Layer 4/5.3 Paketvermittlungsverfahren.pdf'),
  ]},
  { slug: '6-osi-layer-5-bis-7', title: 'OSI Layer 5 bis 7', order: 6, lessons: [
    lesson('6-1-session-layer', '6.1 Session Layer', '6. OSI Layer 5-7/6.1 Session_Layer.pdf'),
    lesson('6-2-presentation-layer', '6.2 Presentation Layer', '6. OSI Layer 5-7/6.2 Presentation_layer.pdf'),
    lesson('6-3-application-layer', '6.3 Application Layer', '6. OSI Layer 5-7/6.3 Application_layer.pdf'),
    lesson('6-4-dns', '6.4 DNS', '6. OSI Layer 5-7/6.4 DNS.pdf'),
    lesson('6-5-dhcp-nat-pat', '6.5 DHCP, NAT und PAT', '6. OSI Layer 5-7/6.5 DHCP_NAT_PAT.pdf'),
  ]},
  { slug: '7-netzwerkdienste', title: 'Netzwerkdienste', order: 7, lessons: [
    lesson('7-1-vlan', '7.1 VLAN', '7. Netzwerkdienste/7.1 VLAN.pdf'),
    lesson('7-2-vpn', '7.2 VPN', '7. Netzwerkdienste/7.2 VPN.pdf'),
    lesson('7-3-firewall-dmz', '7.3 Firewall und DMZ', '7. Netzwerkdienste/7.3 Firewall_DMZ.pdf'),
  ]},
  { slug: '8-lernerfolgskontrolle', title: 'Lernerfolgskontrolle', order: 8, lessons: [
    { slug: 'lernerfolgskontrolle', title: '8.1 Lernerfolgskontrolle Netzwerkgrundlagen', sourcePath: 'Interaktive Lernerfolgskontrolle', sourceType: 'Test', group: null },
  ]},
]

export const networkLessons = networkChapters.flatMap((chapter) => chapter.lessons.map((item) => ({ ...item, chapter })))
