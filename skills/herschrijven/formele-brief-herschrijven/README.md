---
name: formele-brief-herschrijven
title: Formele brief herschrijven
theme: herschrijven
theme_title: Herschrijven
short_description: Herschrijft een formele brief voor de gekozen doelgroep en stijl. Aanhef, afsluiting, opmaak en structuur blijven behouden.
---

# Formele brief herschrijven

Deze skill herschrijft een formele brief voor de opgegeven doelgroep en stijl. De aanhef, afsluiting, opmaak, alinea-indeling en structuur van de originele brief blijven behouden.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt altijd naar de doelgroep, de gewenste stijl (bijvoorbeeld neutraal, vriendelijk of zakelijk) en de gewenste outputvorm. Een vraag wordt alleen overgeslagen als het antwoord expliciet in hetzelfde bericht staat. De skill start pas nadat de benodigde context bekend is.

**Werkwijze:** de skill analyseert eerst de aanhef, afsluiting, alinea-indeling, opmaak en toon van de brief en past de tekst daarna aan op de doelgroep en stijl.

**Output:** Een herschreven formele brief in het Nederlands, afgestemd op de gekozen doelgroep en stijl, met behoud van aanhef, afsluiting, opmaak en structuur.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/formele-brief-herschrijven).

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
npx -y skills add KoenKeunen/skillsmederij --skill formele-brief-herschrijven --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill formele-brief-herschrijven -y
```

