# Konsumentkollen — koncept

**Mål (en sak):** barnet ska kunna avgöra vad en vara kostar per liter, per kilo eller per rulle — och se vilken text på förpackningen som är fakta och vilken som är reklam.

**Målgrupp:** hem- och konsumentkunskap åk 4–6 (10–12 år). Katalogens åldersband 3–6.

**Kärnmekanik (touch först):** tre kort med förpackningar ligger på bordet. Ett tryck på det kort barnet tror är billigast per enhet. Kortet blir grönt och en förklaring räknar upp priset per liter/kilo för alla tre. Fel kostar ingenting: en ledtråd, och efter två fel pulserar rätt kort. Ingen klocka, inget som tar slut.

**5-minuterssession:** 15 uppgifter i tre nivåer — pris per liter/kilo, erbjudanden ("2 för 30 kr"), fakta eller reklam. Stjärna för den som svarar rätt direkt.

**Belöning barnet kan berätta om:** "Mjölken i mellanstorleken kostade 11 kr litern, den stora 12,50." Plus 15 stjärnor och en slutrad om vad man kan.

**Vad barnet lär:** att räkna om pris till samma enhet (jämförpris), att ett erbjudande måste räknas per styck innan det går att jämföra, och att skilja saklig konsumentinformation (innehållsförteckning, jämförpris, bäst före-datum, en siffra som går att kontrollera) från reklam och säljande omdömen.

**Lgr22, hem- och konsumentkunskap åk 1–6:**
- HKK.1-6.2.3 "Jämförelser av några vanliga varor utifrån jämförpris."
- HKK.1-6.2.2 "Skillnaden mellan saklig konsumentinformation och annan påverkan på konsumtionsval. Reklam i olika former, även dolda reklambudskap."

**Varför det funkar på iPad:** allt är tre stora kort (≥ 150 × 124 px) som ryms på en skärm i både liggande och stående; inget att dra, inget att läsa långt, allt talas också upp som förinspelad mp3 (omni).

**Källor:** Konsumentverkets och Livsmedelsverkets vägledningar om prisinformation och livsmedelsmärkning; kursplanen för hem- och konsumentkunskap (Lgr22). Alla priser i uppgifterna är påhittade men räknas ut i klartext i förklaringen, och `verify.cjs` kontrollerar att rätt kort har det lägsta priset per enhet.

**Namn:** appen hette först Jämförpriset, men den titeln är tagen av en godkänd matteapp för åk 8 (MA.7-9.5.*). Konsumentkollen är samma räkning sedd från hem- och konsumentkunskap, med konsumentfrågorna i nivå tre.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela sessionen 15/15 med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` vid 1024×768, 768×1024, 390×844, 1440×900.
3. Rätt svar är alltid det billigaste per enhet: `verify.cjs` räknar pris/mängd för alla 10 räkneuppgifter.
4. Varje replik har en mp3, `grep -c speechSynthesis` = 0.
5. Ingen inloggning, inga länkar ut, ingen klocka; fel svar ger ny chans.
6. Kortbild 1200×900 från ett spelmoment i nivå 3.
