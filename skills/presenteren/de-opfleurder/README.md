---
name: de-opfleurder
title: De opfleurder
theme: presenteren
theme_title: Presenteren
short_description: Zet bij elke slide in je powerpoint online leuke, orginele pakkende voorbeelden!
---

# De opfleurder

Deze skill voegt aan elke slide van een PowerPoint of Google Slides-presentatie drie grappige, opvallende of opmerkelijke voorbeelden toe in de opmerkingen. De voorbeelden komen uit het nieuws of de geschiedenis en passen bij de stof en doelgroep van de slide. De dia’s zelf blijven ongewijzigd.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een PowerPoint als .pptx-bestand of een Google Slides-presentatie als bestand of toegankelijke link. Andere formaten worden pas verwerkt nadat ze naar een ondersteund formaat zijn omgezet.

**Vooraf:** de skill bepaalt de doelgroep uit je aanroep en de inhoud van de presentatie. Is de doelgroep niet genoemd of lastig te bepalen, dan vraagt zij vóór het genereren naar de doelgroep, leeftijdsgroep en context. Zij start pas als die duidelijk is. Is de stof van een slide niet betrouwbaar te bepalen, dan stelt zij een gerichte verduidelijkingsvraag.

**Werkwijze:** per slide leest de skill de titel, tekst en eventuele bestaande opmerkingen. Zij zoekt online naar precies drie grappige, opvallende of opmerkelijke voorbeelden uit betrouwbare nieuws- of historische bronnen. Elk voorbeeld krijgt een korte verteltip en een bron-url in de opmerkingen. Voor kinderen worden geen gewelddadige, enge of anderszins ongeschikte voorbeelden gebruikt. Zijn er geen drie geschikte gecontroleerde voorbeelden, dan stopt de skill met een toelichting in plaats van de lijst op te vullen.

**Output:** dezelfde presentatie in het oorspronkelijke formaat, met uitsluitend gewijzigde opmerkingen. Alle dia’s, de volgorde, teksten, afbeeldingen en opmaak blijven behouden. Bestaande opmerkingen blijven behouden; een eerder Opfleurer-blok wordt vervangen door de nieuwe drie voorbeelden. De skill levert een bewerkte kopie en controleert dat elke slide exact drie voorbeelden heeft, dat alle bron-url's aanwezig zijn en dat het bestand correct opent.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/presenteren/de-opfleurder).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-opfleurder --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-opfleurder -y
```
