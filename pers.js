/* =====================================================================
   IN DE PERS – artikelen over All Xclusive
   ---------------------------------------------------------------------
   Nieuw artikel toevoegen: kopieer een blok { ... }, plak het direct
   onder "const PERS = [" en pas de tekst aan.
   Het nieuwste artikel (op datum) komt bovenaan.

   Velden:
     datum        VERPLICHT, "jaar-maand-dag", bv. "2026-11-30"
     titel        VERPLICHT, titel van het artikel
     bron         VERPLICHT, naam van de krant / website
     link         VERPLICHT, adres van het artikel
     samenvatting 1–2 zinnen in eigen woorden                    (mag weg)
     foto         foto in de map img, bv. "img/pers-vocalink.jpg" (mag weg)
                  (gebruik alleen eigen foto's of foto's met toestemming)
   ===================================================================== */

const PERS = [

  {
    datum:        "2026-11-30",
    titel:        "In de schijnwerpers: All Xclusive",
    bron:         "Vocalink",
    link:         "https://www.vocalink.org/nieuws/all-xclusive-in-de-schijnwerpers",
    samenvatting: "In de rubriek De Vocalage stelt Vocalink ons voor: zes vrouwen die a cappella en zonder dirigent zingen, op weg naar ons tienjarig jubileum.",
    foto:         "img/pers-vocalink.jpg",
  },

];
