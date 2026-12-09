/* Jämförpriset – uppgifterna. Hem- och konsumentkunskap åk 4–6, HKK.1-6.2.3 + HKK.1-6.2.2. */
window.JAMFOR = {
  RATT: "Rätt!",
  FEL1: "Nästan. Räkna om båda till samma mängd och jämför igen.",
  FEL2: "Titta på priset per liter eller kilo. Det kortet pulserar nu.",
  NIVÅ_KLAR: "Snyggt! Nu kan du jämföra priser.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du kan räkna ut vad en liter eller ett kilo kostar – och du vet vilken text på förpackningen som är fakta.",
  NIVÅER: [
    { namn: "Pris per liter", intro: "Nivå ett. Pris per liter och kilo. Tryck på det paket som är billigast per liter eller kilo." },
    { namn: "Erbjudanden", intro: "Nivå två. Erbjudanden. Räkna ut vad varan kostar per liter eller kilo, även när det står två för ett pris." },
    { namn: "Fakta eller reklam", intro: "Nivå tre. Fakta eller reklam. Tryck på den ruta som är saklig information som går att kontrollera." }
  ],
  UPPGIFTER: [
    /* ---------- nivå 1: pris per liter och kilo ---------- */
    {
      niva: 0, system: "Mjölk",
      fraga: "Tre mjölkpaket. Vilket är billigast per liter?",
      noder: [
        { namn: "1 liter", detalj: "12 kr", ikon: "kartong", pris: 12, mangd: 1 },
        { namn: "1,5 liter", detalj: "16,50 kr", ikon: "kartong", pris: 16.5, mangd: 1.5 },
        { namn: "2 liter", detalj: "25 kr", ikon: "kartong", pris: 25, mangd: 2 }
      ],
      ratt: 1,
      forklaring: "1,5-literspaketet kostar 16,50 delat med 1,5, alltså 11 kr per liter. Ettliterspaketet kostar 12 kr per liter och tvåliterspaketet 12,50 kr per liter. Samma mjölk, men olika pris per liter – det är därför jämförpriset finns på hyllkanten."
    },
    {
      niva: 0, system: "Ris",
      fraga: "Tre påsar ris. Vilken är billigast per kilo?",
      noder: [
        { namn: "1 kg", detalj: "28 kr", ikon: "pase", pris: 28, mangd: 1 },
        { namn: "2 kg", detalj: "50 kr", ikon: "pase", pris: 50, mangd: 2 },
        { namn: "5 kg", detalj: "135 kr", ikon: "pase", pris: 135, mangd: 5 }
      ],
      ratt: 1,
      forklaring: "2-kilos pase kostar 50 delat med 2, alltså 25 kr per kilo. 1 kg kostar 28 kr per kilo och 5 kg kostar 135 delat med 5, alltså 27 kr per kilo. Den stora påsen är inte alltid billigast per kilo."
    },
    {
      niva: 0, system: "Juice",
      fraga: "Tre flaskor juice. Vilken är billigast per liter?",
      noder: [
        { namn: "1 liter", detalj: "22 kr", ikon: "flaska", pris: 22, mangd: 1 },
        { namn: "1,5 liter", detalj: "30 kr", ikon: "flaska", pris: 30, mangd: 1.5 },
        { namn: "2 liter", detalj: "42 kr", ikon: "flaska", pris: 42, mangd: 2 }
      ],
      ratt: 1,
      forklaring: "30 kr delat med 1,5 liter är 20 kr per liter. Ettlitersflaskan kostar 22 kr per liter och tvålitersflaskan 21 kr per liter. Mellanstorleken är billigast den här gången."
    },
    {
      niva: 0, system: "Tvättmedel",
      fraga: "Tre paket tvättmedel. Vilket är billigast per kilo?",
      noder: [
        { namn: "1,5 kg", detalj: "45 kr", ikon: "pase", pris: 45, mangd: 1.5 },
        { namn: "3 kg", detalj: "84 kr", ikon: "pase", pris: 84, mangd: 3 },
        { namn: "6 kg", detalj: "180 kr", ikon: "pase", pris: 180, mangd: 6 }
      ],
      ratt: 1,
      forklaring: "84 kr delat med 3 kg är 28 kr per kilo. Det lilla paketet kostar 30 kr per kilo och det stora 30 kr per kilo. Att köpa dubbelt så mycket är billigast per kilo, men bara om man hinner använda allt."
    },
    {
      niva: 0, system: "Ost",
      fraga: "Tre bitar ost. Vilken är billigast per kilo?",
      noder: [
        { namn: "400 g", detalj: "52 kr", ikon: "block", pris: 52, mangd: 0.4 },
        { namn: "800 g", detalj: "96 kr", ikon: "block", pris: 96, mangd: 0.8 },
        { namn: "1 kg", detalj: "125 kr", ikon: "block", pris: 125, mangd: 1 }
      ],
      ratt: 1,
      forklaring: "96 kr delat med 0,8 kg är 120 kr per kilo. 400 gram kostar 130 kr per kilo och kilostycket 125 kr per kilo. Jämförpriset står ofta med kr/kg på hyllkanten, just för att man ska slippa räkna själv."
    },

    /* ---------- nivå 2: erbjudanden ---------- */
    {
      niva: 1, system: "Yoghurt",
      fraga: "Yoghurten kostar 17 kr styck. Vilket köp blir billigast per burk?",
      noder: [
        { namn: "1 burk", detalj: "17 kr", ikon: "burk", pris: 17, mangd: 1 },
        { namn: "2 för 30 kr", detalj: "15 kr per burk", ikon: "burk", pris: 30, mangd: 2 },
        { namn: "3 för 48 kr", detalj: "16 kr per burk", ikon: "burk", pris: 48, mangd: 3 }
      ],
      ratt: 1,
      forklaring: "2 för 30 kr betyder 30 delat med 2, alltså 15 kr per burk. 3 för 48 kr är 16 kr per burk och en lös burk kostar 17 kr. Erbjudandet med två är billigast – man behöver inte köpa flest för att få bäst pris."
    },
    {
      niva: 1, system: "Kaffe",
      fraga: "Kaffet väger 500 g per paket. Vilket blir billigast per kilo?",
      noder: [
        { namn: "1 paket", detalj: "49 kr", ikon: "pase", pris: 49, mangd: 0.5 },
        { namn: "2 för 85 kr", detalj: "42,50 kr per paket", ikon: "pase", pris: 85, mangd: 1 },
        { namn: "1 kg", detalj: "92 kr", ikon: "pase", pris: 92, mangd: 1 }
      ],
      ratt: 1,
      forklaring: "2 för 85 kr ger 42,50 kr per halvkilo, alltså 85 kr per kilo. Ett paket kostar 98 kr per kilo och kilopaketet 92 kr per kilo. Två paket på erbjudande slår både lös förpackning och kilopaketet."
    },
    {
      niva: 1, system: "Pasta",
      fraga: "Pastan väger 500 g per paket. Vilket blir billigast per kilo?",
      noder: [
        { namn: "1 paket", detalj: "12 kr", ikon: "kartong", pris: 12, mangd: 0.5 },
        { namn: "2 för 20 kr", detalj: "10 kr per paket", ikon: "kartong", pris: 20, mangd: 1 },
        { namn: "1 kg", detalj: "22 kr", ikon: "kartong", pris: 22, mangd: 1 }
      ],
      ratt: 1,
      forklaring: "2 för 20 kr är 20 kr för ett kilo, alltså 20 kr per kilo. Ett paket kostar 24 kr per kilo och kilopaketet 22 kr per kilo. Här är erbjudandet billigast per kilo."
    },
    {
      niva: 1, system: "Toalettpapper",
      fraga: "Toalettpapper i olika förpackningar. Vilken blir billigast per rulle?",
      noder: [
        { namn: "8 rullar", detalj: "45 kr", ikon: "rulle", pris: 45, mangd: 8 },
        { namn: "16 rullar", detalj: "84 kr", ikon: "rulle", pris: 84, mangd: 16 },
        { namn: "24 rullar", detalj: "132 kr", ikon: "rulle", pris: 132, mangd: 24 }
      ],
      ratt: 1,
      forklaring: "84 kr delat med 16 rullar är 5,25 kr per rulle. 8 rullar kostar 5,63 kr per rulle och 24 rullar 5,50 kr per rulle. Den största förpackningen är inte automatiskt billigast – räkna per rulle."
    },
    {
      niva: 1, system: "Smör",
      fraga: "Smöret väger 500 g per paket i erbjudandet. Vilket blir billigast per kilo?",
      noder: [
        { namn: "250 g", detalj: "32 kr", ikon: "block", pris: 32, mangd: 0.25 },
        { namn: "500 g", detalj: "58 kr", ikon: "block", pris: 58, mangd: 0.5 },
        { namn: "2 för 110 kr", detalj: "55 kr per paket", ikon: "block", pris: 110, mangd: 1 }
      ],
      ratt: 2,
      forklaring: "2 för 110 kr ger 55 kr per halvkilo, alltså 110 kr per kilo. Ett halvkilos paket kostar 116 kr per kilo och det lilla 128 kr per kilo. Erbjudandet är billigast per kilo, men bara om man gör av med båda paketen."
    },

    /* ---------- nivå 3: fakta eller reklam ---------- */
    {
      niva: 2, system: "Fakta eller reklam",
      fraga: "Tre texter står på en flingförpackning. Vilken är saklig information som går att kontrollera?",
      noder: [
        { namn: "Sveriges godaste flingor!", detalj: "stor text på framsidan", ikon: "reklam" },
        { namn: "Innehåll: havregryn, socker, salt", detalj: "innehållsförteckning", ikon: "etikett" },
        { namn: "Alla barns favorit", detalj: "text med en tecknad figur", ikon: "reklam" }
      ],
      ratt: 1,
      forklaring: "Innehållsförteckningen är saklig information: den talar om exakt vad förpackningen innehåller och går att kontrollera. ”Sveriges godaste” och ”alla barns favorit” är reklam – de säger något om tycke och smak som inte går att mäta."
    },
    {
      niva: 2, system: "Fakta eller reklam",
      fraga: "Vilken uppgift på hyllkanten hjälper dig att jämföra två förpackningar av samma vara?",
      noder: [
        { namn: "Jämförpris 25 kr/kg", detalj: "samma enhet för båda", ikon: "pris" },
        { namn: "Nyhet!", detalj: "gul lapp", ikon: "reklam" },
        { namn: "Spara 10 kr", detalj: "röd lapp", ikon: "reklam" }
      ],
      ratt: 0,
      forklaring: "Jämförpriset räknar om priset till samma enhet, till exempel kr per kilo, så att två olika stora förpackningar går att jämföra. ”Nyhet” och ”spara 10 kr” säger inget om vad varan kostar per kilo – spara 10 kr mot vadå?"
    },
    {
      niva: 2, system: "Fakta eller reklam",
      fraga: "Vilken text på förpackningen är fakta som butiken och tillverkaren måste kunna stå för?",
      noder: [
        { namn: "Bäst före 2026-12-20", detalj: "datum stämplat på paketet", ikon: "datum" },
        { namn: "Gjord med kärlek", detalj: "text i kursiv stil", ikon: "reklam" },
        { namn: "Årets julklapp", detalj: "text med glitter", ikon: "reklam" }
      ],
      ratt: 0,
      forklaring: "Bäst före-datumet är saklig information med ett bestämt värde. ”Gjord med kärlek” och ”årets julklapp” är säljande text: det ena går inte att kontrollera alls, och det andra är en titel någon har delat ut, inte en uppgift om varan."
    },
    {
      niva: 2, system: "Fakta eller reklam",
      fraga: "Vilken mening försöker få dig att skynda på – utan att ge dig någon fakta?",
      noder: [
        { namn: "Pris 39 kr, jämförpris 39 kr/kg", detalj: "hyllkantens uppgift", ikon: "pris" },
        { namn: "Bara i dag – passa på!", detalj: "stor röd skylt", ikon: "reklam" },
        { namn: "Bäst före 2026-11-30", detalj: "datum på paketet", ikon: "datum" }
      ],
      ratt: 1,
      forklaring: "”Bara i dag – passa på!” är en säljande uppmaning: den skapar brådska men säger varken vad varan kostar eller vad den innehåller. Pris, jämförpris och bäst före-datum är uppgifter du kan läsa och kontrollera."
    },
    {
      niva: 2, system: "Fakta eller reklam",
      fraga: "Vilket påstående om en vara går att kontrollera mot förpackningen?",
      noder: [
        { namn: "Smakar bäst", detalj: "stor text", ikon: "reklam" },
        { namn: "10 % mindre socker", detalj: "siffra i texten", ikon: "etikett" },
        { namn: "Barnens favorit", detalj: "text med stjärnor", ikon: "reklam" }
      ],
      ratt: 1,
      forklaring: "”10 % mindre socker” innehåller en siffra som går att jämföra med näringsdeklarationen på förpackningen, alltså en uppgift som går att kontrollera. ”Smakar bäst” och ”barnens favorit” är omdömen om tycke och smak."
    }
  ]
};
