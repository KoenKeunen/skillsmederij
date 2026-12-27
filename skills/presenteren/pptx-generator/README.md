---
name: pptx-generator
title: Pptx-generator
theme: presenteren
theme_title: Presenteren
short_description: Maakt een compacte presentatie met de belangrijkste data en hoofdlijnen. Geen volle slides of automatische afbeeldingen; wel Nederlandse beeldplaceholders.
---

# Pptx-generator

Deze skill maakt een overzichtelijke presentatie met de belangrijkste data en hoofdlijnen uit een tekstdocument of spreadsheet. De slides blijven compact en een eventuele lege PowerPoint-template bepaalt de opmaak en layout.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een tekstdocument (txt, docx, pdf of md) of een spreadsheet (xlsx of csv) met trends of data. Een bestaande pptx als inhoudsbron wordt geweigerd; een lege pptx is alleen toegestaan als opmaaktemplate. Bij een presentatie als bron vermeldt de skill welke bronformaten wel werken.

**Vooraf:** de skill vraagt naar ontbrekende context over doelgroep, toon en gewenste vorm. Zonder lege template vraagt zij of je alsnog een template wilt aanleveren en anders of de presentatie informeel of formeel moet zijn en voor welke doelgroep zij is. Bij onduidelijkheid vraagt zij ook of je in Google Slides of Gemini werkt. Zij start pas na deze antwoorden.

**Output:** standaard een .pptx-bestand; in een Google-omgeving een Google Slides-formaat of duidelijke instructies voor Google Slides. Slides bevatten steekwoorden en hooguit af en toe één kort zinnetje uitleg, nooit volle lappen tekst. Er worden geen afbeeldingen toegevoegd; logische beeldplekken krijgen een leeg vlak met een Nederlandse aanduiding zoals “[ruimte voor afbeelding: ...]”. De laatste slide bevat de AI-disclaimer.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/presenteren/pptx-generator).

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
npx -y skills add KoenKeunen/skillsmederij --skill pptx-generator --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill pptx-generator -y
```

