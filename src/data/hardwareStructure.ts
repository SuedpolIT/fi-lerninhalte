export type HardwareLesson = {
  slug: string
  title: string
  sourcePath: string
  sourceType: string
  group: string | null
}

export type HardwareChapter = {
  slug: string
  title: string
  order: number
  lessons: HardwareLesson[]
}

export const hardwareChapters: HardwareChapter[] = [
  {
    "slug": "1-grundlagen-rechentechnik-datenverarbeitung",
    "title": "Grundlagen Rechentechnik Datenverarbeitung",
    "order": 1,
    "lessons": [
      {
        "slug": "1-grundlagen-rechentechnik-datenverarbeitung-1-1-rechentechnik-geschichte-pdf",
        "title": "1.1 Rechentechnik Geschichte",
        "sourcePath": "1. Grundlagen Rechentechnik Datenverarbeitung/1.1 Rechentechnik_Geschichte.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "1-grundlagen-rechentechnik-datenverarbeitung-1-2-pc-eva-zusammenfassung-pdf",
        "title": "1.2 PC EVA Zusammenfassung",
        "sourcePath": "1. Grundlagen Rechentechnik Datenverarbeitung/1.2 PC_EVA_Zusammenfassung.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "2-periepherie-eingabegerate",
    "title": "Periepherie - Eingabegeräte",
    "order": 2,
    "lessons": [
      {
        "slug": "2-periepherie-eingabegerate-2-1-tastatur-maus-pdf",
        "title": "2.1 Tastatur Maus",
        "sourcePath": "2. Periepherie - Eingabegeräte/2.1 Tastatur_Maus.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "2-periepherie-eingabegerate-2-2-scanner-barcode-pdf",
        "title": "2.2 Scanner Barcode",
        "sourcePath": "2. Periepherie - Eingabegeräte/2.2 Scanner_Barcode.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "2-periepherie-eingabegerate-2-3-rfid-pdf",
        "title": "2.3 RFID",
        "sourcePath": "2. Periepherie - Eingabegeräte/2.3 RFID.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "2-periepherie-eingabegerate-2-4-vergleich-rfid-barcode-pdf",
        "title": "2.4 Vergleich RFID Barcode",
        "sourcePath": "2. Periepherie - Eingabegeräte/2.4 Vergleich RFID Barcode.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "2-periepherie-eingabegerate-2-5-touchpad-touchscreen-pdf",
        "title": "2.5 Touchpad Touchscreen",
        "sourcePath": "2. Periepherie - Eingabegeräte/2.5 Touchpad_Touchscreen.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "3-periepherie-ausgabegerate",
    "title": "Periepherie - Ausgabegeräte",
    "order": 3,
    "lessons": [
      {
        "slug": "3-periepherie-ausgabegerate-3-1-drucker-pdf",
        "title": "3.1 Drucker",
        "sourcePath": "3. Periepherie - Ausgabegeräte/3.1 Drucker.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "3-periepherie-ausgabegerate-3-2-bildschirme-neu-pdf",
        "title": "3.2 Bildschirme Neu",
        "sourcePath": "3. Periepherie - Ausgabegeräte/3.2 Bildschirme_Neu.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "4-peripherie-schnittstellen",
    "title": "Peripherie - Schnittstellen",
    "order": 4,
    "lessons": [
      {
        "slug": "4-peripherie-schnittstellen-4-1-aufbau-architektur-pc-systeme-pdf",
        "title": "4.1 Aufbau Architektur PC-Systeme",
        "sourcePath": "4. Peripherie - Schnittstellen/4.1 Aufbau Architektur PC-Systeme.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-2-schnittstellen-allgemein-pdf",
        "title": "4.2 Schnittstellen allgemein",
        "sourcePath": "4. Peripherie - Schnittstellen/4.2 Schnittstellen allgemein.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-2-1-schnittstellenubersicht-pdf",
        "title": "4.2.1 Schnittstellenübersicht",
        "sourcePath": "4. Peripherie - Schnittstellen/4.2.1 Schnittstellenübersicht.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-2-2-usb-firewire-thunderbolt-pdf",
        "title": "4.2.2 USB Firewire Thunderbolt",
        "sourcePath": "4. Peripherie - Schnittstellen/4.2.2 USB_Firewire_Thunderbolt.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-3-signale-pdf",
        "title": "4.3 Signale",
        "sourcePath": "4. Peripherie - Schnittstellen/4.3 Signale.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-3-1-signalarten-pdf",
        "title": "4.3.1 Signalarten",
        "sourcePath": "4. Peripherie - Schnittstellen/4.3.1 Signalarten.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-4-schnittstelle-grafikkarte-pdf",
        "title": "4.4 Schnittstelle Grafikkarte",
        "sourcePath": "4. Peripherie - Schnittstellen/4.4 Schnittstelle Grafikkarte.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-5-schnittstelle-soundkarte-pdf",
        "title": "4.5 Schnittstelle Soundkarte",
        "sourcePath": "4. Peripherie - Schnittstellen/4.5 Schnittstelle Soundkarte.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-4-6-formelsammlung-berechnungen-pdf",
        "title": "4.6 Formelsammlung Berechnungen",
        "sourcePath": "4. Peripherie - Schnittstellen/4.6 Formelsammlung Berechnungen.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-prafixe-bit-byte-odt",
        "title": "Präfixe Bit Byte",
        "sourcePath": "4. Peripherie - Schnittstellen/Präfixe_Bit_Byte.odt",
        "sourceType": "ODT",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-usb-neu-1-png",
        "title": "USB-Neu 1",
        "sourcePath": "4. Peripherie - Schnittstellen/USB-Neu_1.png",
        "sourceType": "PNG",
        "group": null
      },
      {
        "slug": "4-peripherie-schnittstellen-usb-neu-2-png",
        "title": "USB-Neu 2",
        "sourcePath": "4. Peripherie - Schnittstellen/USB-Neu_2.png",
        "sourceType": "PNG",
        "group": null
      }
    ]
  },
  {
    "slug": "5-hardware-mainboard",
    "title": "Hardware - Mainboard",
    "order": 5,
    "lessons": [
      {
        "slug": "5-hardware-mainboard-5-1-schulung-mainboard-aufbau-pdf",
        "title": "5.1 Schulung Mainboard Aufbau",
        "sourcePath": "5. Hardware - Mainboard/5.1 Schulung_Mainboard_Aufbau.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "5-hardware-mainboard-5-2-schulung-mainboard-chipsatz-pdf",
        "title": "5.2 Schulung Mainboard Chipsatz",
        "sourcePath": "5. Hardware - Mainboard/5.2 Schulung_Mainboard_Chipsatz.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "6-hardware-prozessoren",
    "title": "Hardware - Prozessoren",
    "order": 6,
    "lessons": [
      {
        "slug": "6-hardware-prozessoren-6-1-schulung-prozessor-pdf",
        "title": "6.1 Schulung Prozessor",
        "sourcePath": "6. Hardware - Prozessoren/6.1 Schulung_Prozessor.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "6-hardware-prozessoren-6-2-prozessorarchitekturen-neu-odt",
        "title": "6.2 Prozessorarchitekturen neu",
        "sourcePath": "6. Hardware - Prozessoren/6.2 Prozessorarchitekturen_neu.odt",
        "sourceType": "ODT",
        "group": null
      }
    ]
  },
  {
    "slug": "7-hardware-speicher",
    "title": "Hardware - Speicher",
    "order": 7,
    "lessons": [
      {
        "slug": "7-hardware-speicher-7-1-schulung-speicher-pdf",
        "title": "7.1 Schulung Speicher",
        "sourcePath": "7. Hardware - Speicher/7.1 Schulung_Speicher.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-7-1-1-aufbau-festplatte-pdf",
        "title": "7.1.1 Aufbau Festplatte",
        "sourcePath": "7. Hardware - Speicher/7.1.1 Aufbau_Festplatte.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-7-2-schulung-speichermedien-pdf",
        "title": "7.2 Schulung Speichermedien",
        "sourcePath": "7. Hardware - Speicher/7.2 Schulung_Speichermedien.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-7-3-partitionierung-bios-uefi-pdf",
        "title": "7.3 Partitionierung BIOS UEFI",
        "sourcePath": "7. Hardware - Speicher/7.3 Partitionierung BIOS UEFI.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-aufgabe-nutzwertanalyse-ram-losung-docx",
        "title": "Aufgabe Nutzwertanalyse RAM Lösung",
        "sourcePath": "7. Hardware - Speicher/Aufgabe_Nutzwertanalyse_RAM_Lösung.docx",
        "sourceType": "DOCX",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-aufgabe-nutzwertanalyse-ram-docx",
        "title": "Aufgabe Nutzwertanalyse RAM",
        "sourcePath": "7. Hardware - Speicher/Aufgabe_Nutzwertanalyse_RAM.docx",
        "sourceType": "DOCX",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-beispiele-ramberechnung-docx",
        "title": "Beispiele ramberechnung",
        "sourcePath": "7. Hardware - Speicher/Beispiele_ramberechnung.docx",
        "sourceType": "DOCX",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-nutzwertanalyse-beispiel-xlsx",
        "title": "Nutzwertanalyse Beispiel",
        "sourcePath": "7. Hardware - Speicher/Nutzwertanalyse_Beispiel.xlsx",
        "sourceType": "XLSX",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-paritatsbespiel-odt",
        "title": "Paritätsbespiel",
        "sourcePath": "7. Hardware - Speicher/Paritätsbespiel.odt",
        "sourceType": "ODT",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-ram-berechnungen-beispiele-odt",
        "title": "RAM-Berechnungen Beispiele",
        "sourcePath": "7. Hardware - Speicher/RAM-Berechnungen_Beispiele.odt",
        "sourceType": "ODT",
        "group": null
      },
      {
        "slug": "7-hardware-speicher-recherche-speichermedien-docx",
        "title": "Recherche Speichermedien",
        "sourcePath": "7. Hardware - Speicher/Recherche_Speichermedien.docx",
        "sourceType": "DOCX",
        "group": null
      }
    ]
  },
  {
    "slug": "8-hardware-raid",
    "title": "Hardware - RAID",
    "order": 8,
    "lessons": [
      {
        "slug": "8-hardware-raid-8-1-schulung-raid-pdf",
        "title": "8.1 Schulung RAID",
        "sourcePath": "8. Hardware - RAID/8.1 Schulung_RAID.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "9-bios-uefi",
    "title": "BIOS UEFI",
    "order": 9,
    "lessons": [
      {
        "slug": "9-bios-uefi-9-1-schulung-bios-uefi-pdf",
        "title": "9.1 Schulung BIOS UEFI",
        "sourcePath": "9. BIOS UEFI/9.1 Schulung_BIOS_UEFI.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "10-backup-systeme",
    "title": "Backup-Systeme",
    "order": 10,
    "lessons": [
      {
        "slug": "10-backup-systeme-10-1-datensicherungskonzept-neu-pdf",
        "title": "10.1 Datensicherungskonzept neu",
        "sourcePath": "10. Backup-Systeme/10.1 Datensicherungskonzept_neu.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "10-backup-systeme-10-2-schulung-datensicherung-pdf",
        "title": "10.2 Schulung Datensicherung",
        "sourcePath": "10. Backup-Systeme/10.2 Schulung_Datensicherung.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "10-backup-systeme-10-3-pseudocode-pdf",
        "title": "10.3 Pseudocode",
        "sourcePath": "10. Backup-Systeme/10.3 Pseudocode.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "11-stromversorgung",
    "title": "Stromversorgung",
    "order": 11,
    "lessons": [
      {
        "slug": "11-stromversorgung-11-1-schulung-netzteil-pdf",
        "title": "11.1 Schulung Netzteil",
        "sourcePath": "11. Stromversorgung/11.1 Schulung_Netzteil.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "12-usv",
    "title": "USV",
    "order": 12,
    "lessons": [
      {
        "slug": "12-usv-12-1-unterbrechungsfreie-stromversorgung-pdf",
        "title": "12.1 Unterbrechungsfreie Stromversorgung",
        "sourcePath": "12. USV/12.1 Unterbrechungsfreie Stromversorgung.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "13-software",
    "title": "Software",
    "order": 13,
    "lessons": [
      {
        "slug": "13-software-10-3-pseudocode-pdf",
        "title": "10.3 Pseudocode",
        "sourcePath": "13. Software/10.3 Pseudocode.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "13-software-15-1-software-pdf",
        "title": "15.1 Software",
        "sourcePath": "13. Software/15.1 Software.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "13-software-15-2-schulung-betriebssysteme-pdf",
        "title": "15.2 Schulung Betriebssysteme",
        "sourcePath": "13. Software/15.2 Schulung_Betriebssysteme.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "13-software-15-3-schulung-virtualisierung-pdf",
        "title": "15.3 Schulung Virtualisierung",
        "sourcePath": "13. Software/15.3 Schulung_Virtualisierung.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "13-software-15-4-schadsoftware-pdf",
        "title": "15.4 Schadsoftware",
        "sourcePath": "13. Software/15.4 Schadsoftware.pdf",
        "sourceType": "PDF",
        "group": null
      },
      {
        "slug": "13-software-15-5-pseudocode-pdf",
        "title": "15.5 Pseudocode",
        "sourcePath": "13. Software/15.5 Pseudocode.pdf",
        "sourceType": "PDF",
        "group": null
      }
    ]
  },
  {
    "slug": "14-ubungsaufgaben",
    "title": "Übungsaufgaben",
    "order": 14,
    "lessons": [
      {
        "slug": "14-ubungsaufgaben-10-prufungsaufgaben-sammlung-prufungsaufgaben-allgemein-pdf",
        "title": "Prüfungsaufgaben allgemein",
        "sourcePath": "14. Übungsaufgaben/10. Prüfungsaufgaben(Sammlung)/Prüfungsaufgaben_allgemein.pdf",
        "sourceType": "PDF",
        "group": "10. Prüfungsaufgaben(Sammlung)"
      },
      {
        "slug": "14-ubungsaufgaben-10-prufungsaufgaben-sammlung-prufungsaufgaben-hardware-pdf",
        "title": "Prüfungsaufgaben Hardware",
        "sourcePath": "14. Übungsaufgaben/10. Prüfungsaufgaben(Sammlung)/Prüfungsaufgaben_Hardware.pdf",
        "sourceType": "PDF",
        "group": "10. Prüfungsaufgaben(Sammlung)"
      },
      {
        "slug": "14-ubungsaufgaben-13-lek-berechnungen-ubungsaufgaben-lek-vorbereitung-at-odt",
        "title": "Berechnungen Übungsaufgaben LEK Vorbereitung AT",
        "sourcePath": "14. Übungsaufgaben/13. LEK/Berechnungen_Übungsaufgaben_LEK_Vorbereitung_AT.odt",
        "sourceType": "ODT",
        "group": "13. LEK"
      },
      {
        "slug": "14-ubungsaufgaben-13-lek-berechnungen-ubungsaufgaben-lek-vorbereitung-lt-odt",
        "title": "Berechnungen Übungsaufgaben LEK Vorbereitung LT",
        "sourcePath": "14. Übungsaufgaben/13. LEK/Berechnungen_Übungsaufgaben_LEK_Vorbereitung_LT.odt",
        "sourceType": "ODT",
        "group": "13. LEK"
      },
      {
        "slug": "14-ubungsaufgaben-berechnungen-aufgaben-bandbreiten-at-pdf",
        "title": "Aufgaben Bandbreiten AT",
        "sourcePath": "14. Übungsaufgaben/Berechnungen/Aufgaben_Bandbreiten_AT.pdf",
        "sourceType": "PDF",
        "group": "Berechnungen"
      },
      {
        "slug": "14-ubungsaufgaben-berechnungen-berechnungen-ubungsaufgaben-1-at-odt",
        "title": "Berechnungen Übungsaufgaben 1 AT",
        "sourcePath": "14. Übungsaufgaben/Berechnungen/Berechnungen_Übungsaufgaben_1_AT.odt",
        "sourceType": "ODT",
        "group": "Berechnungen"
      },
      {
        "slug": "14-ubungsaufgaben-berechnungen-berechnungen-ubungsaufgaben-2-at-odt",
        "title": "Berechnungen Übungsaufgaben 2 AT",
        "sourcePath": "14. Übungsaufgaben/Berechnungen/Berechnungen_Übungsaufgaben_2_AT.odt",
        "sourceType": "ODT",
        "group": "Berechnungen"
      },
      {
        "slug": "14-ubungsaufgaben-bildschirme-aufgabe-bildschirme-odt",
        "title": "Aufgabe Bildschirme",
        "sourcePath": "14. Übungsaufgaben/Bildschirme/Aufgabe_Bildschirme.odt",
        "sourceType": "ODT",
        "group": "Bildschirme"
      },
      {
        "slug": "14-ubungsaufgaben-mainboard-aufgabe-chipsatzbussysteme-odt",
        "title": "Aufgabe ChipsatzBussysteme",
        "sourcePath": "14. Übungsaufgaben/Mainboard/Aufgabe_ChipsatzBussysteme.odt",
        "sourceType": "ODT",
        "group": "Mainboard"
      },
      {
        "slug": "14-ubungsaufgaben-mainboard-aufgabe-mb-zuordnung-pdf",
        "title": "aufgabe MB-Zuordnung",
        "sourcePath": "14. Übungsaufgaben/Mainboard/aufgabe_MB-Zuordnung.pdf",
        "sourceType": "PDF",
        "group": "Mainboard"
      },
      {
        "slug": "14-ubungsaufgaben-netzteil-netzteil-berechnung-at-pdf",
        "title": "Netzteil Berechnung AT",
        "sourcePath": "14. Übungsaufgaben/Netzteil/Netzteil_Berechnung_AT.pdf",
        "sourceType": "PDF",
        "group": "Netzteil"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-aufgabe-pseudocode-backup-odt",
        "title": "Aufgabe Pseudocode Backup",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Aufgabe_Pseudocode_Backup.odt",
        "sourceType": "ODT",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-prufungsaufgabe-pseudoscode-struktogram-t1-1-pdf",
        "title": "Prüfungsaufgabe pseudoscode struktogram T1 1",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Prüfungsaufgabe_pseudoscode_struktogram_T1_1.pdf",
        "sourceType": "PDF",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-prufungsaufgabe-pseudoscode-struktogram-t1-2-pdf",
        "title": "Prüfungsaufgabe pseudoscode struktogram T1 2",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Prüfungsaufgabe_pseudoscode_struktogram_T1_2.pdf",
        "sourceType": "PDF",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-prufungsaufgabe-pseudoscode-struktogram-t1-3-pdf",
        "title": "Prüfungsaufgabe pseudoscode struktogram T1 3",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Prüfungsaufgabe_pseudoscode_struktogram_T1_3.pdf",
        "sourceType": "PDF",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-prufungsaufgabe-scripting-fisi-pdf",
        "title": "Prüfungsaufgabe scripting FISI",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Prüfungsaufgabe_scripting_FISI.pdf",
        "sourceType": "PDF",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-pv-t2-fragen-itsicherheit-at-docx",
        "title": "PV-T2 Fragen ITSicherheit AT",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/PV-T2_Fragen_ITSicherheit_AT.docx",
        "sourceType": "DOCX",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-struktogramm-schreibtischtest-pdf",
        "title": "Struktogramm Schreibtischtest",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Struktogramm_Schreibtischtest.pdf",
        "sourceType": "PDF",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-ubung-pseudocode-1-at-odt",
        "title": "Übung Pseudocode 1 AT",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Übung_Pseudocode_1_AT.odt",
        "sourceType": "ODT",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-programmieraufgaben-ubung-pseudocode-2-at-odt",
        "title": "Übung Pseudocode 2 AT",
        "sourcePath": "14. Übungsaufgaben/Programmieraufgaben/Übung_Pseudocode_2_AT.odt",
        "sourceType": "ODT",
        "group": "Programmieraufgaben"
      },
      {
        "slug": "14-ubungsaufgaben-prozessor-aufgabe-prozessor-at-odt",
        "title": "Aufgabe Prozessor AT",
        "sourcePath": "14. Übungsaufgaben/Prozessor/Aufgabe_Prozessor_AT.odt",
        "sourceType": "ODT",
        "group": "Prozessor"
      },
      {
        "slug": "14-ubungsaufgaben-raid-raid-prufungaufgaben-2023-at-odt",
        "title": "RAID-Prüfungaufgaben 2023 AT",
        "sourcePath": "14. Übungsaufgaben/RAID/RAID-Prüfungaufgaben_2023_AT.odt",
        "sourceType": "ODT",
        "group": "RAID"
      },
      {
        "slug": "14-ubungsaufgaben-raid-raid-ubersicht-handout-at-xlsx",
        "title": "RAID-Übersicht Handout AT",
        "sourcePath": "14. Übungsaufgaben/RAID/RAID-Übersicht_Handout_AT.xlsx",
        "sourceType": "XLSX",
        "group": "RAID"
      },
      {
        "slug": "14-ubungsaufgaben-usv-12-2-aufgaben-usv-at-odt",
        "title": "12.2 Aufgaben USV AT",
        "sourcePath": "14. Übungsaufgaben/USV/12.2 Aufgaben_USV_AT.odt",
        "sourceType": "ODT",
        "group": "USV"
      },
      {
        "slug": "14-ubungsaufgaben-usv-12-3-aufgaben-usv-lt-pdf",
        "title": "12.3 Aufgaben USV LT",
        "sourcePath": "14. Übungsaufgaben/USV/12.3 Aufgaben_USV_LT.pdf",
        "sourceType": "PDF",
        "group": "USV"
      },
      {
        "slug": "14-ubungsaufgaben-usv-aufgabe-usv-netzteil-scheinleistungen-at-odt",
        "title": "Aufgabe USV Netzteil Scheinleistungen AT",
        "sourcePath": "14. Übungsaufgaben/USV/Aufgabe_USV_Netzteil_Scheinleistungen_AT.odt",
        "sourceType": "ODT",
        "group": "USV"
      }
    ]
  }
]

export const hardwareLessons = hardwareChapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ ...lesson, chapter })),
)
