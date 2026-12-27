---
name: tabel-generator
title: Tabel-generator
theme: analyseren
theme_title: Analyseren
short_description: Maakt een compacte tabel met de belangrijkste cijfers uit een document. Kolommen, vergelijkingen en tijdvak worden vooraf expliciet afgesproken.
---

# Tabel-generator

Deze skill maakt een compacte tabel met de belangrijkste cijfers uit een inhoudelijk document. Kolommen, vergelijkingen en tijdvak worden vooraf expliciet afgestemd.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** Word (docx), pdf, Excel (xlsx of csv) of een ander inhoudelijk document met cijfers dat de chatapp kan lezen. Bij niet-ondersteunde invoer of een document zonder bruikbare cijfers vermeldt de skill welke formaten wel werken.

**Vooraf:** bij aanroepen vraagt de skill altijd eerst expliciet en concreet wat je precies wilt, hoe de data moet worden vormgegeven (welke kolommen, vergelijkingen en welk tijdvak), en waar de data en tabel over gaan. Ook ontbrekende context over doelgroep, toon en outputvorm wordt gevraagd. De skill start pas na duidelijke antwoorden.

**Output:** standaard een Excel-bestand; op expliciet verzoek een Markdown- of docx-tabel. De tabel vat de belangrijkste cijfers op hoofdlijnen samen. Onder elke tabel staat altijd de verplichte AI-disclaimer.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/analyseren/tabel-generator).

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
npx -y skills add KoenKeunen/skillsmederij --skill tabel-generator --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill tabel-generator -y
```

