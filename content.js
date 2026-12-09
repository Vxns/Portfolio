

const SITE = {
  vorname: "Jean",
  nachname: "Kandler",
  rolle: "Student Elektrotechnik (B.Eng.)",
  schwerpunkt: "Automatisierungstechnik",
  hochschule: "Technische Hochschule Georg Agricola, Bochum",

 
  status: "Offen für Werkstudentenstellen",
  verfuegbar: "Zum nächstmöglichen Zeitpunkt (unter Berücksichtigung meiner aktuellen Kündigungsfrist)",

  pitch:
    "Mich interessiert, wie aus Code und Elektronik ein funktionierendes System wird. Im Elektrotechnikstudium bringe ich Sensoren zum Messen, programmiere Mikrocontroller und FPGAs und vernetze Gebäudetechnik. Jetzt möchte ich meine praktische Erfahrung in echte Projekte einbringen und als Werkstudent weiter ausbauen.",

  //foto: "images/portrait.jpg",        // optional, Hochformat oder quadratisch
  //lebenslauf: "images/lebenslauf.pdf",// optional: PDF in images/ legen, sonst Button leer lassen: ""

  ueberMich: [
    "Als ausgebildeter IT-Assistent und Elektrotechnikstudent verbinde ich Programmierung mit Elektronik und Gebäudeautomation. Mich reizt, Systeme zu verstehen, selbst umzusetzen und zum Laufen zu bringen. Als Werkstudent möchte ich diese Erfahrung einbringen und Neues dazulernen.",
    "Auch privat gebe ich Technik gern meinen eigenen Touch z.B. mit individuellen Themes, eigenen Funktionen, verspielten Webseiten oder kleinen Spaßprojekten. Ich probiere gern aus, was sich verändern, erweitern und selbst gestalten lässt..",
  ],

  sprachen: [
    ["Deutsch", "Muttersprache"], ["Englisch", "B2"]
  ],

  kontakt: {
    mail: "Jeankandler.bewerbungen@gmail.com",
    links: [
      { label: "GitHub",   text: "github.com/Vxns",      href: "https://github.com/Vxns" },
    ],
    standort: "Bochum, Deutschland",
  },
};

/* ---------------- WERDEGANG (Studium, Praktika, Jobs) ---------------- */
// typ: "Studium" | "Praktikum" | "Werkstudent" | "Job" | "Sonstiges"
const WERDEGANG = [
  {
    typ: "Studium",
    zeitraum: "Aktuell",             // z. B. "2022 – heute"
    titel: "B.Eng. Elektrotechnik",
    ort: "Technische Hochschule Georg Agricola",
    text: "Schwerpunkt Gebäudeautomation. Relevante Module: Elektrotechnik 1 & 2,Regelungstechnik, Digitaltechnik 1 & 2, Automatisierungstechnik, Programmierung, Mikroprozessortechnik, Gebäudeautomation.",
  },
  {
    typ: "Abgeschlossene Berufsausbildung",
    zeitraum: "2019-2022",             // z. B. "2022 – heute"
    titel: "Informationstechnischer Assistent (ITA)",
    ort: "Emschertal Berufskolleg, Herne",
    text: "Schwerpunkt Programmierung, Datenbanken und Betriebssysteme & Netzwerke.",
  },
  {
    typ: "Fachhochschulreife",
    zeitraum: "2019-2022",             // z. B. "2022 – heute"
    titel: "Informationstechnischer Assistent (ITA)",
    ort: "Emschertal Berufskolleg, Herne",
    text: "Schwerpunkt Programmierung, Datenbanken und Betriebssysteme & Netzwerke.",
  },
];

/* ---------------- PROJEKTE ---------------- */
const PROJEKTE = [
  {
  titel: "Mikrocontrollerprog. in C",
  bereich: "Embedded Systems / Mikroprozessortechnik",
  tags: ["C", "Mikrocontroller", "AD-Wandlung", "DA-Wandlung", "SPI"],
  kurz: "Fünf Laboraufgaben zur digitalen Ein- und Ausgabe, Messwerterfassung und Kommunikation mit einem Mikrocontroller.",
  text: "Im Praktikum Mikroprozessortechnik bearbeitete ich fünf Aufgaben zur hardwarenahen Programmierung in C. Die Versuche umfassten die Ansteuerung eines Lauflichts, die Zählung von Tastendrücken, die Erfassung analoger Messwerte, die Digital-Analog-Wandlung und die Kommunikation über den SPI-Bus. Dabei beschäftigte ich mich mit dem Zusammenspiel von Programmcode, Mikrocontroller und angeschlossener Hardware.",
  meineRolle: "",
  specs: [
    ["Umfang", "5 Laboraufgaben"],
    ["Programmiersprache", "C"],
    ["Schwerpunkte", "Ein-/Ausgabe, AD/DA-Wandlung, SPI"]
  ],
  bilder: [ { src: "images/mikroprozessortechnikundcode.jpg", caption: "Mikroprozessortechnik: Laboraufbau mit Mikrocontroller und Code." } ],
  link: null
},
{
  titel: "Digitale Schaltungsentwicklung mit VHDL",
  bereich: "Digitaltechnik / FPGA",
  tags: ["VHDL", "Quartus II", "FPGA", "Kombinatorische Logik", "Sequenzielle Logik"],
  kurz: "Entwurf und Umsetzung digitaler Vergleichs-, Rechen- und Zählschaltungen auf einem FPGA in drei erfolgreich abgeschlossenen Laborversuchen.",
  text: "Im Praktikum Digitaltechnik 2 entwickelte und erprobte ich digitale Schaltungen mit VHDL in Quartus II auf einem DE2-115-Board mit Cyclone-IV-E-FPGA. Im ersten Versuch entstand ein 4-Bit-Komparator, der aus selbst entworfenen 1-Bit-Komponenten aufgebaut wurde. Der zweite Versuch umfasste die Entwicklung eines Subtrahierwerks mit Gleichheitserkennung, die Darstellung vorzeichenbehafteter Ergebnisse und die Erweiterung auf eine parametrierbare Bitbreite. Im dritten Versuch wurden ein Johnsonzähler mit umschaltbarer Zählrichtung sowie rechts- und linksschiebende Verfahren zur binären Modulo-2-Polynommultiplikation umgesetzt. Eingaben erfolgten über Schalter, die Ergebnisse wurden über LEDs und 7-Segment-Anzeigen dargestellt. Die Versuche verbanden den logischen Entwurf anhand von Wahrheitstabellen und booleschen Gleichungen mit funktionaler und struktureller Hardwarebeschreibung. Alle drei Laborversuche wurden erfolgreich bestanden.",
  meineRolle: "",
  specs: [
    ["Umfang", "3 bestandene Laborversuche"],
    ["Hardware", "DE2-115 / Cyclone IV E"],
    ["Entwicklung", "VHDL / Quartus II"],
    ["Schaltungen", "Komparator, Subtrahierwerk, Johnsonzähler, Polynommultiplikator"]
  ],
  bilder: [
    { src: "images/dt2-fpga-board.png", caption: "DE2-115-FPGA-Board im Praktikum Digitaltechnik 2." }
  ],
  link: null
},
{
  titel: "Gebäudeautomation mit KNX, DALI und digitalSTROM",
  bereich: "Gebäudeautomation / Smart Building",
  tags: ["KNX", "ETS 5/6", "DALI", "digitalSTROM", "Lichtsteuerung", "Jalousiesteuerung"],
  kurz: "Konfiguration und Erprobung vernetzter Beleuchtungs- und Jalousiesteuerungen mit drei Systemen der Gebäudeautomation.",
  text: "Im Praktikum Gebäudeautomation bearbeitete ich gemeinsam mit meinem Laborpartner Aufgaben zur Inbetriebnahme und Parametrierung von KNX-, DALI- und digitalSTROM-Systemen. Mit digitalSTROM wurden Geräte einer Haus-Demowand logisch den Räumen zugeordnet, Lichtstimmungen eingerichtet und zentrale Funktionen wie Gehen, Kommen, Panik und Klingeln konfiguriert und getestet. Der KNX-Versuch umfasste die Projektierung einer Licht- und Jalousiesteuerung in ETS 5 Professional mit Gebäudestruktur, Gruppenadressen und Displaybedienung. Ergänzend wurden ein Fensterkontakt und eine Wetterstation für Sperr- und Windschutzfunktionen eingebunden. Mit DALI wurden Betriebsgeräte adressiert, Leuchtengruppen gebildet und Schalt-, Dimm- und RGB-Lichtszenen eingerichtet. Eine simulierte Morgendämmerung wurde über eine manuell weitergeschaltete Szenenfolge mit weichen Übergängen dargestellt. Im Mittelpunkt stand die Umsetzung von Bedien- und Automatisierungsfunktionen durch die gezielte Verknüpfung und Parametrierung von Sensoren und Aktoren.",
  meineRolle: "",
  specs: [
    ["Systeme", "KNX, DALI, digitalSTROM"],
    ["Projektierung", "ETS 5/6 Professional"],
    ["Funktionen", "Licht, Jalousie, Szenen, Windschutz"],
    ["Arbeitsform", "Laborarbeit im Zweierteam"]
  ],
  bilder: [
    { src: "images/dali-lichtszene.jpg", caption: "DALI: Gesamtaufbau mit aktivierter RGB-Lichtszene." },
    { src: "images/dali-rgb-aufbau.jpg", caption: "DALI: RGB-Leuchte zur Erprobung der Farbmischung." },
    { src: "images/dali-arbeitsplatz.jpg", caption: "DALI: Arbeitsplatzbeleuchtung mit blauem Stimmungslicht." },
    { src: "images/digitalstrom-demowand.jpg", caption: "digitalSTROM: Haus-Demowand mit Raumaufteilung und Bedienelementen." },
    { src: "images/digitalstrom-verteiler.jpg", caption: "digitalSTROM: Verteilerplatte des Laboraufbaus." },
    { src: "images/digitalstrom-panik.jpg", caption: "digitalSTROM: Funktionstest der zentralen Panikbeleuchtung." },
    { src: "images/gebaeudeautomation-labor-1.png", caption: "Im Gebäudeautomationslabor vor dem DALI-Versuchsaufbau." },
    { src: "images/gebaeudeautomation-labor-2.png", caption: "Einblick in meine Laborarbeit zur Gebäudeautomation." }

  ],
  link: null
},
{
  titel: "SPS und Automatisierungstechnik",
  bereich: "Automatisierungstechnik / SPS",
  tags: ["SPS", "Automatisierungstechnik", "Sensorik", "PROFIBUS", "HMI", "TIA Portal", "S7-1500", "FUP"],
  kurz: "Verbindung von Sensorik, Aktorik und pneumatischen sowie hydraulischen Systemen mit einer Siemens SIMATIC S7-1500 und dem TIA Portal.",
  text: "Im Modul Automatisierungstechnik beschäftigte ich mich mit dem Zusammenspiel von Sensorik, Aktorik sowie pneumatischen und hydraulischen Systemen. In praktischen Laborversuchen arbeitete ich mit der Siemens SIMATIC S7-1500 und dem TIA Portal. Zu den Aufgaben gehörten die Programmierung von Steuerungsfunktionen, die Anbindung eines Barcodescanners über PROFIBUS sowie die Visualisierung und Bedienung einer Förderbandstrecke über ein HMI-Panel. Darüber hinaus untersuchte ich unterschiedliche Sensortypen, darunter PT100-Temperatursensoren, und deren Einsatz in automatisierten Anlagen.",
  specs: [
    ["Messgrößen", "Blockade durch Objekt vor der Lichtschranke"],
    ["Hardware", "Siemens SIMATIC S7-1500"],
    ["Sensorik", "Lichtschranken"],
    ["Software", "TIA Portal"],
    ["Infrastruktur", "PROFIBUS, HMI-Panel"],
    ["Fernzugriff", "TIA Portal"]
  ],
  bilder: [
    { src: "images/automatisirung laufband.jpg", caption: "Förderbandstrecke mit Sensorik." },
    { src: "images/sps scanner.jpg", caption: "Programmierung von einem Scanner mittels TIA Portal." }
  ]
},
{
  titel: "Asynchronmaschinen, doppelt gespeiste Asynchronmaschinen",
  bereich: "Elektrische Maschinen",
  tags: ["Asynchronmaschine", "Frequenzumrichter", "Drehmoment", "Drehzahl", "Leistungsregelung"],
  kurz: "Untersuchung eines KEB-KOMBIVERT-Frequenzumrichters an einer Asynchronmaschine, Analyse von Drehzahl-Drehmoment-Kennlinien und Spannungs- und Stromverläufen.",
  text: "Im Modul Elektrische Maschinen lag ein Schwerpunkt auf der Untersuchung eines KEB-KOMBIVERT-Frequenzumrichters an einer Asynchronmaschine. Dabei parametrierte ich den Umrichter über die Geräteschnittstelle und einen PC, untersuchte Drehzahl-Drehmoment-Kennlinien sowie den Einfluss der Boost-Einstellung und analysierte Spannungs- und Stromverläufe mit dem Oszilloskop. Weitere Laborversuche behandelten die Wirkungsgradbestimmung nach dem Einzelverlustverfahren, doppelt gespeiste Asynchronmaschinen und verschiedene Schaltgruppen von Drehstromtransformatoren.",
  specs: [
    ["Messgrößen", "Drehzahl, Drehmoment, Spannung, Strom"],
    ["Hardware", "KEB-KOMBIVERT-Frequenzumrichter, Asynchronmaschine"],
    ["Sensorik", "Drehzahl- und Drehmomentsensoren"],
    ["Software", "Oszilloskop"],
    ["Infrastruktur", "Laboraufbau mit Transformator und Frequenzumrichter"],
    ["Fernzugriff", "Keine"]
  ],
  bilder: [
    { src: "images/drehstromtransformator ganz.jpg", caption: "Drehstromtransformator im Laborbetrieb." },
    { src: "images/drehstromtransformator.jpg", caption: "Drehstromtransformator im Laborbetrieb." },
    { src: "images/multimeter.jpg", caption: "Multimeter zur Messung von Spannung und Strom." },
    { src: "images/frequenzumrichter.jpg", caption: "KEB-KOMBIVERT-Frequenzumrichter." }
  ]
},
{
  titel: "Wetterstation mit Arduino und Raspberry Pi",
  jahr: "2022",
  bereich: "ITA-Abschlussprojekt",
  tags: ["Arduino Uno", "Raspberry Pi", "Sensorik", "Python", "Java", "Linux", "Datenbank", "Apache"],
  kurz: "Eine Wetterstation zur Erfassung von Temperatur, Luftfeuchtigkeit und Windgeschwindigkeit entwickeln und die Messdaten in einer Anwendung zugänglich machen.",
  text: "Im Team wurde ein Prototyp mit Arduino Uno, DHT11-Sensor und Windmesser aufgebaut und verdrahtet. Der Arduino übernahm die Messwerterfassung. Ein Raspberry Pi mit Linux diente zur Weiterverarbeitung über ein Python-Skript sowie zum Betrieb einer Datenbank und eines Apache-Webservers. Zur Anzeige der Stationsdaten entstand eine Java-Anwendung mit Login und mehreren Ansichten innerhalb eines gemeinsamen Fensters.",
  specs: [
    ["Messgrößen", "Temperatur, Luftfeuchtigkeit, Windgeschwindigkeit"],
    ["Hardware", "Arduino Uno / Raspberry Pi"],
    ["Sensorik", "DHT11 / Schalenanemometer"],
    ["Software", "Arduino-Programm, Python, Java"],
    ["Infrastruktur", "Linux, Apache, Datenbank"],
    ["Fernzugriff", "SSH im lokalen Netzwerk"]
  ],
  bilder: [
    { src: "images/wetterstation-gesamt.jpg", caption: "ITA-Abschlussprojekt: Gesamtaufbau der Wetterstation mit Arduino Uno, Raspberry Pi und Windmesser." },
    { src: "images/wetterstation-arduino.jpg", caption: "Detailansicht des Arduino Uno und der Sensorverdrahtung auf dem Steckbrett." },
    { src: "images/wetterstation-windmesser.jpg", caption: "Wetterstation im Laborbetrieb mit rotierendem Schalenanemometer." }
  ]
},
{
  titel: "Local Dashboard",
  jahr: "2026",
  bereich: "Privat",
  tags: ["Android", "Windows", "Node.js", "JavaScript", "HTML", "CSS", "Libre Hardware Monitor"],
  kurz: "Ein altes Android-Handy als Zweitdisplay nutzen, um Temperaturen, Auslastung und Lüfterwerte eines Windows-PCs live anzuzeigen.",
  text: "Für das Projekt entstand ein browserbasiertes Dashboard, das auf einem alten Android-Handy im Vollbild läuft. Libre Hardware Monitor liest die Sensoren des Windows-PCs aus. Ein Node.js-Server bereitet die Werte auf und stellt sie dem Handy im lokalen Netzwerk bereit. Die Oberfläche zeigt CPU- und GPU-Temperatur, Auslastung und RAM-Belegung als Live-Werte mit Verlaufskurven. Animierte Balken zeigen Auslastung und Lüfteransteuerung. Pro Lüfter werden Drehzahl und Ansteuerung gemeinsam angezeigt, sofern beide Messwerte verfügbar sind. Ein Demo-Modus ermöglicht die Vorschau mit simulierten Werten.",
  specs: [
    ["Messgrößen", "CPU- und GPU-Temperatur, CPU- und GPU-Auslastung, RAM-Belegung"],
    ["Lüfterwerte", "Drehzahl in RPM und Ansteuerung in Prozent"],
    ["Hardware", "Windows-PC / Android-Handy"],
    ["Datenquelle", "Libre Hardware Monitor"],
    ["Software", "Node.js, JavaScript, HTML, CSS"],
    ["Verbindung", "HTTP im lokalen Netzwerk"]
  ],
  bilder: [
    { src: "images/local-dashboard-live-pc.jpg", caption: "Live-Ansicht mit Temperaturkurven, animierten Auslastungsbalken und Lüfterwerten am PC." },
    { src: "images/local-dashboard-live-phone.jpg", caption: "Live-Ansicht mit Temperaturkurven, animierten Auslastungsbalken und Lüfterwerten am Handy." }
  ]
},
{
  titel: "MiniCam – Android als Webcam",
  jahr: "2026",
  bereich: "Privat",
  tags: ["Android", "Kotlin", "CameraX", "MJPEG", "HTTP", "OBS Studio"],
  kurz: "Eine Android-App entwickeln, die das Handy als Webcam für den PC nutzbar macht und Livebild und Kamerasteuerung im lokalen Netzwerk bereitstellt.",
  text: "MiniCam erfasst das Kamerabild mit CameraX und überträgt es als MJPEG-Stream über einen HTTP-Server auf dem Handy. Am PC lässt sich das Livebild im Browser öffnen oder als Quelle in OBS Studio einbinden. Über die virtuelle Kamera von OBS kann das Bild anschließend in Anwendungen wie Discord verwendet werden. Zoom, Auflösung, Bildrate und Kamerawechsel lassen sich während des Betriebs in der App oder über eine Browseroberfläche steuern. Bei einem Ausfall des Bildsignals versucht die App, die Kamera automatisch neu einzubinden.",
  specs: [
    ["Plattform", "Android ab Version 7.0"],
    ["Kamera", "CameraX / Front- und Rückkamera"],
    ["Übertragung", "MJPEG über HTTP im lokalen Netzwerk"],
    ["Auflösung", "640 × 480, 720p oder 1080p"],
    ["Steuerung", "Android-App und Browseroberfläche mit Livebild"],
    ["PC-Integration", "OBS Studio / OBS Virtual Camera"]
  ],
  bilder: [
    {
      src: "images/MiniCam-OBS.png",
      caption: "Das Livebild der Android-Kamera als Quelle in OBS Studio."
    },
    {
      src: "images/MiniCam-Dashboard.png",
      caption: "Browseroberfläche mit Livebild und Einstellungen für Zoom, Auflösung und Bildrate."
    },
    {
      src: "images/MiniCam-Dashboard.phone.jpg",
      caption: "MiniCam auf Android mit Kameraeinstellungen und lokaler Stream-Adresse."
    }
  ]
},
{
  titel: "PocketNAS – Android als Dateiserver",
  jahr: "2026",
  bereich: "Privat",
  tags: ["Android", "Kotlin", "HTTPS", "Android Keystore", "HTML", "CSS", "JavaScript"],
  kurz: "Ein Android-Handy als Dateiserver im Heimnetz nutzen und Dateien vom PC oder Tablet aus im Browser verwalten.",
  text: "PocketNAS betreibt einen HTTPS-Server direkt auf dem Android-Gerät. Nach der Anmeldung können Dateien per Drag-and-drop hochgeladen, heruntergeladen, umbenannt oder verschoben werden. Die Browseroberfläche bietet eine Mehrfachauswahl, eine Bildergalerie und Vorschauen für Medien und Dokumente. Die App verwaltet ihren eigenen NAS-Speicher. Ein zusätzlich freigegebener Handyordner, etwa für Fotos oder Downloads, bleibt schreibgeschützt. Für HTTPS erzeugt die App ihren Schlüssel im Android Keystore und verwendet ein selbstsigniertes Zertifikat.",
  specs: [
    ["Plattform", "Android ab Version 8.0"],
    ["Zugriff", "HTTPS im Heimnetz mit Admin-Anmeldung"],
    ["Speicher", "App-eigene Dateiablage und ein optionaler schreibgeschützter Handyordner"],
    ["Dateiverwaltung", "Drag-and-drop-Upload, Download, Mehrfachauswahl, Umbenennen und Verschieben"],
    ["Vorschau", "Bildergalerie, Video, Audio, PDF und Text"],
    ["Technik", "Kotlin, Android Keystore, Storage Access Framework, HTML, CSS und JavaScript"]
  ],
  bilder: [
    {
      src: "images/PocketNas-Liste.png",
      caption: "Listenansicht mit Bildvorschau für gespeicherte Dateien."
    },
    {
      src: "images/PocketNas-Galarie.png",
      caption: "Galerieansicht mit Bildvorschau für gespeicherte Dateien."
    },
    {
      src: "images/PocketNas-PhoneView.jpg",
      caption: "Oberfläche der Android-App zum Verwalten des Dateiservers."
    },
    {
      src: "images/PocketNas-Dashboard.jpg",
      caption: "Android-App zum Starten des Dateiservers und Freigeben eines Handyordners."
    }
  ]
},
  
];

/* ---------------- LABORVERSUCHE ---------------- */
const LABOR = [
  {
  titel: "Modularer 4-Bit-Komparator auf einem FPGA",
  fach: "Digitaltechnik 2",
  ziel: "Einen 1-Bit-Komparator mit Freigabeeingang entwerfen und daraus einen strukturell beschriebenen 4-Bit-Komparator in VHDL aufbauen.",
  ergebnis: "Die Vergleichsfunktionen größer, gleich und kleiner wurden auf dem FPGA umgesetzt und über LEDs angezeigt. Der Versuch wurde erfolgreich bestanden.",
  messwerte: [
    ["Verglichene Bitbreite", "4 Bit"],
    ["Entwurf", "Funktionales 1-Bit-Modul, strukturelle Zusammenschaltung"],
    ["Entwicklungsumgebung", "VHDL / Quartus II"]
  ],
  bilder: []
},
{
  titel: "Parametrierbares Subtrahierwerk mit Ergebnisanzeige",
  fach: "Digitaltechnik 2",
  ziel: "Aus 1-Bit-Vollsubtrahierern ein mehrstelliges Rechenwerk mit Gleichheitserkennung aufbauen und anschließend auf eine parametrierbare Bitbreite erweitern.",
  ergebnis: "Ein 4-Bit-Subtrahierwerk mit dezimaler Anzeige der Operanden und der vorzeichenbehafteten Differenz wurde umgesetzt. Die anschließende n-Bit-Variante nutzte LEDs zur Ausgabe. Der Versuch wurde erfolgreich bestanden.",
  messwerte: [
    ["4-Bit-Variante", "Dezimale Ausgabe über 7-Segment-Anzeigen"],
    ["Parametrierbare Variante", "Bis zu 7 Bit je Operand"],
    ["Zusatzfunktionen", "Gleichheits- und Vorzeichenerkennung"]
  ],
  bilder: []
},
{
  titel: "Johnsonzähler und binärer Polynommultiplikator",
  fach: "Digitaltechnik 2",
  ziel: "Einen Johnsonzähler mit umschaltbarer Zählrichtung entwickeln und mit einer rechts- beziehungsweise linksschiebenden Modulo-2-Polynommultiplikation kombinieren.",
  ergebnis: "Zähler und Polynommultiplikation wurden in VHDL umgesetzt. Der Zähler begrenzte den Berechnungsablauf auf 15 Takte; das Ergebnis blieb anschließend bis zum Reset auf den LEDs erhalten. Der Versuch wurde erfolgreich bestanden.",
  messwerte: [
    ["Zählerzustände", "16"],
    ["Systemtakt", "1 Hz"],
    ["Berechnungsdauer", "15 Taktzyklen"],
    ["Ergebnisanzeige", "15 Bit über LEDs"]
  ],
  bilder: []
},
{
  titel: "Tastendruckzähler mit serieller Ausgabe",
  fach: "Mikroprozessortechnik",
  ziel: "Tasterbetätigungen über einen digitalen Eingang erfassen, zählen und den aktuellen Zählerstand seriell ausgeben.",
  ergebnis: "Ein Tastendruckzähler wurde in C umgesetzt. Das Programm erkennt den aktiv-low geschalteten Taster, wartet auf dessen Loslassen und erhöht anschließend den Zählerstand. Die Ausgabe erfolgt über printf an ein serielles Terminal. Der Laborversuch wurde erfolgreich bestanden.",
  messwerte: [
    ["Tastereingang", "P3.3 / aktiv-low"],
    ["Wartezeit nach Loslassen", "20 ms"],
    ["Zählerausgabe", "Seriell über printf"]
  ],
  bilder: []
},
{
  titel: "Spannungsmessung mit digitaler Grenzwertüberwachung",
  fach: "Mikroprozessortechnik",
  ziel: "Eine analoge Eingangsspannung erfassen, den ADC-Rohwert in einen Spannungswert umrechnen und bei Überschreiten eines Grenzwerts einen Summer ansteuern.",
  ergebnis: "Der AD-Wandler wurde durch direkte Registerzugriffe konfiguriert und ausgelesen. Das Programm setzt das 10-Bit-Ergebnis aus zwei Registern zusammen und gibt Rohwert, Hexadezimalwert und Spannung seriell aus. Oberhalb eines ADC-Werts von 819 wird der aktiv-low angesteuerte Summer eingeschaltet. Der Laborversuch wurde erfolgreich bestanden.",
  messwerte: [
    ["ADC-Auflösung", "10 Bit / 0–1023"],
    ["Eingangskanal", "AN0"],
    ["Spannungsskalierung im Code", "0–2,5 V"],
    ["Alarmschwelle", "ADC > 819 / ca. 2,0 V"],
    ["Wartezeit je Schleifendurchlauf", "50 ms"]
  ],
  bilder: []
},
{
  titel: "Sägezahn- und Dreiecksignale mit DA-Wandler",
  fach: "Mikroprozessortechnik",
  ziel: "Periodische analoge Signalverläufe durch die zyklische Ausgabe digitaler Werte an einen DA-Wandler erzeugen.",
  ergebnis: "Ein C-Programm erzeugt wahlweise einen Sägezahn- oder Dreieckverlauf. Die Auswahl erfolgt beim Start über ein serielles Textmenü. Der DA-Wandler wird über eine feste Adresse im externen Datenadressraum angesprochen. Nach der Auswahl wird die jeweilige Signalform kontinuierlich ausgegeben. Der Laborversuch wurde erfolgreich bestanden.",
  messwerte: [
    ["Ausgabewerte", "8 Bit / 0–255"],
    ["Signalformen", "Sägezahn und Dreieck"],
    ["DAC-Adresse", "0xFE40"],
    ["Bedienung", "Serielles Auswahlmenü"]
  ],
  bilder: []
},
];

/* ---------------- KENNTNISSE ---------------- */
const KENNTNISSE = [
  {
    gruppe: "Programmierung & Web",
    items: ["C / Embedded C", "C++", "Java", "Kotlin", "Python", "JavaScript", "HTML / CSS", "Node.js", "SQL", "LuaU"]
  },
  {
    gruppe: "Android-Entwicklung",
    items: ["Android Studio", "Gradle", "CameraX", "Android Keystore", "Storage Access Framework"]
  },
  {
    gruppe: "Netzwerke & Server",
    items: ["Lokale HTTP- und HTTPS-Server", "TLS-Zertifikate", "Anmeldung und Sitzungsverwaltung", "Datenkommunikation", "Datenbanken"]
  },
  {
    gruppe: "Monitoring & Medien",
    items: ["Live-Dashboards", "Libre Hardware Monitor", "MJPEG-Streaming", "OBS Studio / OBS Virtual Camera"]
  },
  {
    gruppe: "Embedded Systems & Digitaltechnik",
    items: ["8051-Mikrocontroller", "Arduino Uno", "ESP32", "Raspberry Pi", "FPGA / DE2-115", "VHDL", "Quartus II", "µC51 IDE"]
  },
  {
    gruppe: "Simulation & Regelungstechnik",
    items: ["LTspice", "MATLAB", "Simulink", "Regelungstechnik", "Automatisierungstechnik"]
  },
  {
    gruppe: "Gebäudeautomation & Schnittstellen",
    items: ["KNX / ETS", "DALI", "digitalSTROM", "SPI", "Serielle Kommunikation"]
  },
  {
    gruppe: "Elektronik & Messtechnik",
    items: ["Schaltungsaufbau", "Messwerterfassung", "A/D- und D/A-Wandlung", "Oszilloskop", "Multimeter", "Labornetzteil", "Elektrische Maschinen"]
  },
  {
    gruppe: "Betriebssysteme & PC-Technik",
    items: ["Linux", "Windows", "PC-Aufbau & Fehlersuche", "Grundlagen der IT-Sicherheit"]
  },
  {
    gruppe: "Office & Kreativtools",
    items: ["Microsoft Office", "LibreOffice", "Krita", "Blender", "FL Studio", "Teams", "Zoom"]
  }
];
