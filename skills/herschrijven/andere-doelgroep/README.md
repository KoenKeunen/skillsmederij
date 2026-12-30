---
name: andere-doelgroep
title: Andere doelgroep
theme: herschrijven
theme_title: Herschrijven
short_description: Past de schrijfstijl van je tekst aan voor een specifieke doelgroep.
---

# Andere doelgroep

Deze skill past de schrijfstijl van een aangeleverde tekst aan voor een specifieke doelgroep. Voor kinderen is de leeftijd bepalend, voor volwassenen ook het taalniveau. Als de context ontbreekt, stelt de skill in één keer alle relevante vervolgvragen.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een aangeleverde tekst in elk formaat; het formaat maakt niet uit. Plak de tekst in de chat of lever een bestand aan.

**Vooraf:** is de doelgroep nog niet duidelijk genoeg, dan vraagt de skill in één gecombineerde vraagronde alle relevante extra informatie: de doelgroep, bij kinderen de exacte leeftijd of leeftijdsgroep, bij volwassenen het taalniveau (bijvoorbeeld laaggeletterd, gemiddeld of hoogopgeleid) en het beoogde gebruik van de tekst. Er volgt geen reeks van afzonderlijke doorvragen. Antwoorden die al in hetzelfde bericht staan, worden overgeslagen.

**Werkwijze:** de skill past woordkeuze, zinslengte, toon, voorbeelden en detailniveau aan op de doelgroep, met behoud van de feitelijke inhoud en betekenis. Er worden geen nieuwe feitelijke claims toegevoegd. Bij kinderen wordt ook het abstractieniveau van de woorden afgestemd op de leeftijd: voor een kind van 10 of 11 veel concretere, alledaagse woorden dan voor een kind van 17. De toon wordt bovendien afgestemd op het onderwerp en de gelegenheid: een tekst over een uitje van een voetbalclub mag informeler en humoristischer zijn dan een tekst over een bedrijfsuitje. De lengte blijft ongeveer gelijk aan de aangeleverde tekst: tussen 90% en 110% van het oorspronkelijke aantal woorden.

**Output:** altijd platte tekst in het Nederlands, met een lengte die ongeveer gelijk is aan de aangeleverde tekst (een marge van 10% meer of 10% minder woorden). Na het schrijven vindt nog één laatste grammaticale- en taalcheck plaats op correctheid én volledigheid van de tekst; pas daarna wordt de tekst opgeleverd.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/andere-doelgroep).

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
npx -y skills add KoenKeunen/skillsmederij --skill andere-doelgroep --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill andere-doelgroep -y
```
