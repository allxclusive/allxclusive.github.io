/* =====================================================================
   AGENDA ALL XCLUSIVE
   ---------------------------------------------------------------------
   Nieuw optreden toevoegen:
     1. Kopieer het voorbeeld hieronder (van { tot en met },)
     2. Plak het direct onder de regel "const AGENDA = ["
     3. Pas de tekst tussen de aanhalingstekens aan
     4. Klaar! (op github.com: knop "Commit changes")

   Je hoeft NIETS anders te doen:
     - de volgorde maakt niet uit, de website sorteert op datum
     - de dag (bv. "Zaterdag") en maand worden automatisch geschreven
     - na de datum wordt het optreden vanzelf grijs ("Eerdere optredens")

   Velden:
     datum      VERPLICHT, altijd zo: "jaar-maand-dag", bv. "2026-12-12"
     titel      VERPLICHT, naam van het optreden
     plaats     plaats / adres                          (mag weg)
     tijd       bv. "15:00 – 16:15"                     (mag weg)
     info       extra tekst. Meerdere regels? Gebruik   (mag weg)
                info: ["regel 1", "regel 2"],
     link       website voor meer informatie            (mag weg)
     tot        laatste dag, als het meerdere dagen is  (mag weg)
     datumTekst eigen tekst voor de datum, bv. "20 en 23 december" (mag weg)

   Let op: elke regel eindigt met een komma, en elk blok met },

   VOORBEELD (kopieer dit):

  {
    datum:  "2026-12-12",
    titel:  "Gouda bij Kaarslicht",
    plaats: "Wallenbergplantsoen, Gouda",
    tijd:   "15:00 – 16:15",
    info:   "Gratis toegankelijk",
    link:   "https://goudabijkaarslicht.nl/",
  },

   ===================================================================== */

const AGENDA = [

  // ---------- 2027 ----------
  {
    datum:  "2027-01-31",
    titel:  "Gluren bij de Buren",
    plaats: "Nieuwegein",
    info:   "Tijd en adres volgen.",
  },

  // ---------- 2026 ----------
  {
    datum:  "2026-12-17",
    titel:  "Kerstborrel",
    plaats: "Delft",
    info:   "Besloten bijeenkomst",
  },
  {
    datum:  "2026-12-16",
    titel:  "Kaarslicht in Vreeswijk",
    plaats: "Dorpstraat, Vreeswijk",
    tijd:   "19:00 – 21:00",
    info:   "De exacte locatie volgt via sociale media.",
    link:   "https://lichtfestivals.nl/kaarslicht-in-vreeswijk",
  },
  {
    datum:  "2026-12-12",
    titel:  "Kerstmarkt IJsselstein",
    plaats: "Centrum IJsselstein",
    tijd:   "13:00 – 16:00",
    info:   "De exacte locatie volgt via sociale media.",
  },
  {
    datum:  "2026-12-11",
    titel:  "Gouda bij Kaarslicht (71ste editie)",
    plaats: "Wallenbergplantsoen, Gouda",
    tijd:   "15:30 – 16:15",
    link:   "https://goudabijkaarslicht.nl/",
  },
  {
    datum:  "2026-12-04",
    titel:  "Royal Christmas Fair",
    plaats: "Lange Voorhout, Den Haag",
    tijd:   "15:00 – 16:30",
    link:   "https://royalchristmasfair.nl/",
  },

  // ---------- 2025 ----------
  {
    datum:  "2025-12-24",
    titel:  "Kerst in het Openluchtmuseum",
    plaats: "Zeeuws kerkje, Openluchtmuseum Arnhem",
    tijd:   "12:00 – 16:00",
    info:   "Met een speciaal programma!",
    link:   "https://www.openluchtmuseum.nl/nl/winter",
  },
  {
    datum:  "2025-12-20",
    tot:    "2025-12-23",
    datumTekst: "20 en 23 december 2025",
    titel:  "Royal Christmas Fair",
    plaats: "Lange Voorhout, Den Haag",
    tijd:   "15:00 – 18:00",
    link:   "https://royalchristmasfair.nl/",
  },
  {
    datum:  "2025-12-17",
    titel:  "Kaarslicht in Vreeswijk",
    plaats: "Rondom de Dorpstraat, Vreeswijk",
    tijd:   "19:00 – 21:30",
    link:   "https://lichtfestivals.nl/kaarslicht-in-vreeswijk",
  },
  {
    datum:  "2025-12-13",
    titel:  "Dickens Fair",
    plaats: "Bennekom",
    link:   "https://dickensfairbennekom.nl/",
  },
  {
    datum:  "2025-12-12",
    titel:  "Gouda bij Kaarslicht",
    plaats: "Gouda",
    info:   ["15:00 – 16:15 Wallenbergplantsoen",
             "16:30 – 17:00 Peperstraat",
             "18:00 – 21:00 rondlopend in de Peperstraat"],
    link:   "https://goudabijkaarslicht.nl/",
  },
  {
    datum:  "2025-11-21",
    titel:  "Winter Wonderland",
    plaats: "Centrum Zeist",
    tijd:   "18:00 – 22:00",
    info:   "Moonlight Shopping Market met live muziek.",
    link:   "https://site.winterwonderlandzeist.nl/",
  },
  {
    datum:  "2025-03-29",
    titel:  "Korenfestival Vocaal Centraal (stichting Balk)",
    plaats: "ICOON theater, Amersfoort",
    tijd:   "13:30",
    link:   "https://www.vocaalcentraal.nl/",
  },
  {
    datum:  "2025-03-22",
    titel:  "Meezingconcert in Theater Pantalone",
    plaats: "Theater Pantalone, IJsselstein",
    tijd:   "13:30",
    info:   ["De opbrengst gaat naar de kankerbestrijding.",
             "All Xclusive levert een bijdrage aan deze voorstelling."],
    link:   "https://www.theaterpantalone.nl/voorstellingen/lekker-zingen/",
  },
  {
    datum:  "2025-01-26",
    titel:  "Soep en Cultuur",
    plaats: "Fort Vreeswijk 1A, Nieuwegein",
    tijd:   "16:00",
    info:   ["Kosten: € 2,00 en evt. een kop huisgemaakte soep € 2,50.",
             "Aanmelden is niet nodig."],
    link:   "https://www.fortvreeswijk.nl/activiteiten/soep-cultuur-met-all-xclusive/",
  },

  // ---------- 2024 ----------
  {
    datum:  "2024-12-22",
    titel:  "Royal Christmas Fair",
    plaats: "Podium Lange Voorhout, Den Haag",
    tijd:   "14:00 – 16:00",
    info:   "Gratis toegankelijk",
    link:   "https://royalchristmasfair.nl/",
  },
  {
    datum:  "2024-12-18",
    titel:  "Kaarslicht in Vreeswijk",
    plaats: "Dorpstraat 40, Nieuwegein",
    tijd:   "19:30 – 20:30 (2 keer 30 min.)",
    info:   "Gratis toegankelijk",
    link:   "https://www.uitzinnig.nl/evenement/10563-kaarslicht-in-vreeswijk.aspx",
  },
  {
    datum:  "2024-12-14",
    titel:  "Mevrouw Klein Sprokkelhorst presenteert La Vie en Rose",
    plaats: "KiNDiY, Utrechtstraat 36, IJsselstein",
    tijd:   "18:30 – 22:30",
    info:   "Programma van 20 min. met 10 minuten pauze.",
    link:   "https://sprokkelhorstpresenteert.nl/programma/",
  },
  {
    datum:  "2024-12-13",
    titel:  "Gouda bij Kaarslicht (69ste editie)",
    plaats: "Gouda",
    info:   ["Gratis toegankelijk",
             "15:00 – 16:00 Stationshal stadszijde",
             "17:00 – 18:00 Keizerstraat",
             "19:45 – 20:15 Hofje Willem Vroesenhuys",
             "o.v.b. 20:30 – 21:00 Peperstraat en/of Markt"],
    link:   "https://goudabijkaarslicht.nl/programma/",
  },
  {
    datum:  "2024-09-28",
    titel:  "Cultitijd",
    plaats: "IJsselstein",
    info:   "Gratis toegankelijk",
  },
  {
    datum:  "2024-09-14",
    titel:  "Korenlint",
    plaats: "Haarlem",
    info:   ["Gratis toegankelijk",
             "14:00 Verwey Museum",
             "16:00 PHIL (Van Beinum Zaal)"],
    link:   "https://www.korenlint.nl/profiel/all-xclusive",
  },
  {
    datum:  "2024-09-08",
    titel:  "RooiVolKoren",
    plaats: "Sint-Oedenrode",
    tijd:   "11:30, 14:00 en 16:00",
    info:   ["Gratis toegankelijk",
             "In de video zie je ons heel even op 1:36."],
    link:   "https://www.youtube.com/watch?v=imJ9ZqWgBhg",
  },

  // ---------- 2023 ----------
  {
    datum:  "2023-12-16",
    titel:  "Royal Christmas Fair",
    plaats: "Den Haag",
    tijd:   "16:30 – 18:30",
    info:   "Gratis toegankelijk",
    link:   "https://royalchristmasfair.nl/",
  },
  {
    datum:  "2023-12-15",
    titel:  "Gouda bij Kaarslicht (68ste editie)",
    plaats: "Gouda",
    info:   ["16:00 – 16:20 Wallenberg",
             "17:15 – 17:40 Museumtuin",
             "18:00 – 18:20 Vroesehof",
             "20:00 – 20:20 Voor de Waag"],
    link:   "https://goudabijkaarslicht.nl/",
  },
  {
    datum:  "2023-12-13",
    titel:  "Kaarslicht in Vreeswijk (34ste editie)",
    plaats: "Dorpstraat 40, Nieuwegein",
    tijd:   "vanaf 19:30",
    info:   "Gratis toegankelijk",
    link:   "https://www.kerstmarkten.net/kaarslicht-in-vreeswijk-vreeswijk-nieuwegein/",
  },
  {
    datum:  "2023-12-09",
    titel:  "Dickens Fair",
    plaats: "Bij de Plus-tent, Bennekom",
    tijd:   "11:30 – 12:30",
    link:   "https://dickensfairbennekom.nl/",
  },
  {
    datum:  "2023-12-03",
    titel:  "Winter Wonderland",
    plaats: "Centrum Zeist",
    tijd:   "14:30 en 15:30",
    info:   "Gratis toegankelijk",
    link:   "https://winterwonderlandzeist.nl/",
  },
  {
    datum:  "2023-09-03",
    titel:  "Open IJsselateliers",
    plaats: "IJsselstein",
    tijd:   "11:00 – 17:00",
    info:   ["Gratis toegankelijk", "Wij zingen tot uiterlijk 16:00 uur."],
    link:   "https://inijsselstein.nl/post/open-ijsselateliers",
  },
  {
    datum:  "2023-07-01",
    titel:  "Hofjesconcerten – The Big Sing / Koorbiënnale",
    plaats: "Haarlem",
    info:   ["Gratis toegankelijk",
             "14:00 – 14:45 Hofje van Noblet, samen met VoxNL ensemble",
             "16:30 – 17:00 Luthers Hofje"],
    link:   "https://www.facebook.com/koorbiennale",
  },
  {
    datum:  "2023-03-12",
    titel:  "High Tea concert ‘Hoge Thee & Zoete Noten’",
    plaats: "Fort Vreeswijk 1A, Nieuwegein",
    tijd:   "15:00",
  },
  {
    datum:  "2023-03-05",
    titel:  "Zie je Zondag",
    plaats: "De Partner, Nedereindseweg 401A, Nieuwegein",
    tijd:   "14:00",
    info:   "€ 2 toegang",
  },
  {
    datum:  "2023-02-05",
    titel:  "Gluren bij de Buren",
    plaats: "Galecopperdijk 24, Nieuwegein",
    tijd:   "12:45, 14:15 en 15:45",
    info:   "Gratis toegankelijk",
  },

  // ---------- 2022 ----------
  {
    datum:  "2022-12-22",
    titel:  "CNV Utrecht",
    plaats: "Utrecht",
    info:   "Besloten",
  },
  {
    datum:  "2022-12-21",
    titel:  "De KerstFabriek, Cityplaza",
    plaats: "Nieuwegein",
    info:   "Besloten",
  },
  {
    datum:  "2022-12-20",
    titel:  "WoonZorgcentra Haaglanden",
    plaats: "Den Haag",
    info:   "Besloten",
  },
  {
    datum:  "2022-12-14",
    titel:  "Kaarslicht in Vreeswijk",
    plaats: "Nieuwegein-Vreeswijk",
    tijd:   "19:00 – 21:00",
    info:   "Gratis toegankelijk",
  },
  {
    datum:  "2022-12-11",
    titel:  "Royal Christmas Fair",
    plaats: "Den Haag",
    tijd:   "18:00 – 20:00",
    info:   "Gratis toegankelijk",
  },
  {
    datum:  "2022-12-10",
    titel:  "Openluchtmuseum, het Zeeuwse kerkje",
    plaats: "Arnhem",
    tijd:   "12:30, 13:30 en 14:10",
    info:   "Gratis toegankelijk voor bezoekers van het Openluchtmuseum.",
  },
  {
    datum:  "2022-12-09",
    titel:  "De KerstFabriek, Cityplaza",
    plaats: "Nieuwegein",
    info:   "Besloten",
  },
  {
    datum:  "2022-07-09",
    titel:  "Fietshub – Open Singing",
    plaats: "Leidsche Rijn, Utrecht",
    tijd:   "14:00 – 15:00",
    info:   "Ondersteuning bij Open Singing en uitvoering van het Vuelta-lied ‘Vertrek’ bij het rondreizende minifestival ‘Fietshub’.",
    link:   "https://vueltafietshub.nl/",
  },
  {
    datum:  "2022-07-03",
    titel:  "Gluren bij de Buren / Struinen door de tuinen",
    plaats: "Fort Vreeswijk, Nieuwegein",
    info:   "Gratis toegankelijk",
  },
  {
    datum:  "2022-07-02",
    titel:  "Fietshub – Open Singing",
    plaats: "ZIMIHC Theater Stefanus, Overvecht, Utrecht",
    tijd:   "14:00 – 15:00",
    info:   "Ondersteuning bij Open Singing en uitvoering van het Vuelta-lied ‘Vertrek’ bij het rondreizende minifestival ‘Fietshub’.",
    link:   "https://vueltafietshub.nl/",
  },
  {
    datum:  "2022-04-04",
    titel:  "Startbijeenkomst La Vuelta Holanda",
    plaats: "Utrecht",
    tijd:   "19:00",
    info:   ["Uitvoering van het Vuelta-lied voor ondernemers en gemeenten in de provincie Utrecht.",
             "Voor genodigden"],
  },

  // ---------- 2020 ----------
  {
    datum:  "2020-02-09",
    titel:  "Gluren bij de Buren",
    plaats: "Nieuwegein",
    tijd:   "12:00 – 17:00",
    info:   ["We zingen 3 keer een blokje van 20 minuten.", "Gratis toegankelijk"],
  },

  // ---------- 2019 ----------
  {
    datum:  "2019-12-18",
    titel:  "Kaarslicht in Vreeswijk",
    plaats: "Dorpstraat, Vreeswijk (Nieuwegein)",
    tijd:   "19:00 – 21:00",
    info:   "We zingen blokjes van 20 minuten.",
    link:   "https://www.invreeswijk.nl/agenda/kaarslicht-in-vreeswijk-2019/",
  },
  {
    datum:  "2019-12-10",
    titel:  "WoonZorgcentra Haaglanden",
    plaats: "Den Haag",
    tijd:   "16:00 – 20:00",
    info:   "Besloten",
  },
  {
    datum:  "2019-11-30",
    titel:  "Besloten optreden",
    plaats: "Lage Mierde",
    tijd:   "18:30",
  },
  {
    datum:  "2019-11-24",
    titel:  "Country Christmas Fair",
    plaats: "Kasteellaan 1, Haarzuilens",
    tijd:   "10:00 – 15:00",
    info:   "Wij zingen deze dag op diverse plaatsen.",
    link:   "https://www.kasteeldehaar.nl/country-christmas-fair",
  },
  {
    datum:  "2019-10-06",
    titel:  "Zie je Zondag",
    plaats: "De Partner, Nedereindseweg 401A, Nieuwegein",
    tijd:   "14:30",
    info:   "Gratis toegang",
  },
  {
    datum:  "2019-07-07",
    titel:  "Struinen in de tuinen",
    plaats: "Woerden",
    tijd:   "12:00 – 17:00",
    info:   ["De tuinen zijn gratis toegankelijk.", "We zingen 3 keer een blokje van 20 minuten."],
  },

];
