---
name: brief-formeel-herschrijven
title: Brief formeel herschrijven
theme: herschrijven
theme_title: Herschrijven
short_description: Herschrijft een aangeleverde brief of tekst naar een altijd formele Nederlandse brief, met briefhoofd en invul-templates voor ontbrekende gegevens.
---

# Brief formeel herschrijven

Deze skill herschrijft een aangeleverde brief of tekst naar een formele Nederlandse zakelijke brief. De output is altijd formeel en volgt de vaste Nederlandse briefopbouw. Ontbrekende gegevens zoals de aanhef, een adres of de datum verschijnen als invul-template in de brief, bijvoorbeeld "Beste <Naam>,".

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Bij docx en pdf neemt de skill briefhoofdegegevens over (afzender, geadresseerde, plaats en datum, onderwerp, aanhef, afsluiting en ondertekening). Excel en PowerPoint worden niet ondersteund; bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt gericht naar ontbrekende gegevens die nodig zijn om de brief compleet te maken, zoals de naam en het adres van de geadresseerde, de plaats en datum, het onderwerp en de naam en functie van de afzender. Alleen ontbrekende vragen worden gesteld; antwoorden die al in hetzelfde bericht staan, worden overgeslagen.

**Werkwijze:** de skill analyseert het briefhoofd en de brieftekst, neemt aanwezige gegevens over en herschrijft de inhoud altijd formeel volgens de Nederlandse standaard voor zakelijke brieven (u-vorm, "Geachte ...", duidelijke alinea's met witregels, "Met vriendelijke groet,"), gebaseerd op de richtlijnen van [taaladvies.net](https://taaladvies.net/opmaak-van-een-zakelijke-brief-in-nederland-algemeen/). Er wordt nooit naar een gewenste schrijfstijl gevraagd en er worden geen namen, adressen of data verzonnen.

**Output:** een complete formele Nederlandstalige brief met briefhoofd. Gegevens die na de vragen nog ontbreken, staan als invul-template tussen hoekhaken in de brief, bijvoorbeeld "Beste <Naam>,", "<Plaats>, <datum>" of "<Straat en huisnummer>". Onder de brief volgt een korte toelichting met de templates die je nog zelf moet invullen.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/brief-formeel-herschrijven).

## Installeren in je chatbot

| Chatapp | Installatie-instructie | Zo roep je de skill aan |
|---|---|---|
| Claude (claude.ai) | Download de zip van deze skill en upload hem via **Customize > Skills > Upload skill** (of **Settings > Features > Custom Skills**). | Noem de skill bij naam in je bericht, of laat Claude hem automatisch kiezen wanneer je vraag erbij past. |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. | Typ @ en kies de skill in de lijst, of laat ChatGPT hem automatisch kiezen bij een passende vraag. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. | Typ de skillnaam of een passende opdracht in de chat; Gemini start de skill dan automatisch. |
| Microsoft 365 Copilot | Ga in Copilot naar **Plugins > Add > Upload** en upload de .zip of SKILL.md. | Typ @ plus de skillnaam in je bericht, of kies de skill via Agents and Skills. |
| Mistral Vibe (Le Chat) | Ga naar **Context > Skills > New Skill**, plak de inhoud van SKILL.md en klik op **Create Skill**. | Typ / plus de skillnaam, of stel een vraag die past bij de skill. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill brief-formeel-herschrijven --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill brief-formeel-herschrijven -y
```
