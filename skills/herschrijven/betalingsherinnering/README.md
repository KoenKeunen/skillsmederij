---
name: betalingsherinnering
title: Betalingsherinnering
theme: herschrijven
theme_title: Herschrijven
short_description: Herinnert in verschillende trappen (tot aan incasso) tot betaling.
---

# Betalingsherinnering

Deze skill herschrijft aangeleverde betalingsgegevens (zoals het te innen bedrag, de factuurdatum, de geleverde dienst en de uiterste betaaldatum) naar een herinnering in de juiste trap: eerste herinnering, tweede herinnering of incassobureau. De toon is per trap vriendelijk-dringend, maar blijft altijd professioneel en vriendelijk.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** aangeleverde betalingsinformatie als platte tekst in de chat of als bijlage: denk aan naam, te innen bedrag, datum van de factuur, factuurnummer, geleverde dienst en wanneer het geld echt binnen moet zijn.

**Vooraf:** de skill vraagt altijd eerst welke trap van toepassing is (eerste herinnering, tweede herinnering of incassobureau) en vraagt in één ronde naar ontbrekende essentiële details. De herinnering wordt pas geschreven als de trap duidelijk is.

**Werkwijze:** de toon wordt per trap vriendelijk-dringender, maar blijft altijd professioneel en vriendelijk. Persoonsgegevens (namen, adressen, e-mailadressen en bankrekeningnummers) worden nooit in de output gebruikt. Als ze toch zijn aangeleverd, waarschuwt de skill dat dit persoonsgegevens zijn die je beter niet in een chatbot deelt.

**Output:** platte tekst in de chatbot zelf. Persoonsgegevens worden vervangen door templates zoals <bankrekeningnummer>, <adres>, <postcode>, <naam> en <emailadres>; niet-persoonlijke gegevens zoals het bedrag, de factuurdatum en de betaaldatum mogen wel worden gebruikt. Onder de herinnering staat een korte toelichting met de templates die je zelf moet invullen.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/betalingsherinnering).

## Installeren in je chatbot

| Chatapp | Installatie-instructie | Zo roep je de skill aan |
|---|---|---|
| Claude (claude.ai) | Ga naar **Customize > Skills**, klik op **+** en kies **Create skill > Upload a skill**. Upload de .zip of .skill van deze skill. | Noem de skill bij naam in je bericht, of laat Claude hem automatisch kiezen wanneer je vraag erbij past. |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. | Typ @ en kies de skill in de lijst, of laat ChatGPT hem automatisch kiezen bij een passende vraag. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. | Typ de skillnaam of een passende opdracht in de chat; Gemini start de skill dan automatisch. |
| Microsoft 365 Copilot | Ga in de Copilot-app naar **Home > Add > Upload skill** en upload de .zip of SKILL.md. Vereist Copilot Premium en rechten voor Agents and Skills. | Typ @ plus de skillnaam in je bericht, of kies de skill via Agents and Skills. |
| Mistral Vibe 🇪🇺 | Ga naar **Context > Skills** in de zijbalk en klik op **New Skill**. Upload daar de zip van deze skill (of plak de inhoud van SKILL.md en voeg eventueel extra bestanden toe) en klik op **Create Skill**. | Typ / plus de skillnaam in het chatvenster, noem de skill bij naam in je prompt, of laat Vibe hem automatisch kiezen. |
| Proton Lumo 🇪🇺 | Ga naar [lumo.proton.me](https://lumo.proton.me) > **Customize > Skills > Add > Upload a skill** en upload de .zip, .skill of SKILL.md (max. 25 MB per skill). Bevestig met **Add skill**. | Typ / plus de skillnaam in het chatvak (of kies **Tools > Skills**), of laat Lumo de skill automatisch kiezen. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill betalingsherinnering --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill betalingsherinnering -y
```
