---
name: gedetailleerde-samenvatting
title: Gedetailleerde samenvatting
theme: samenvatten
theme_title: Samenvatten
short_description: Vat een tekst samen in ongeveer 20% van het aantal woorden van de originele tekst. Hoofdzaken en belangrijke details blijven behouden.
---

# Gedetailleerde samenvatting

Deze skill maakt een gedetailleerde samenvatting van ongeveer 20% van het aantal woorden van de originele tekst. De hoofdzaken en belangrijkste details blijven behouden in een overzichtelijke structuur.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt vóór het samenvatten naar de beoogde lezer, de gewenste toon en de gewenste outputvorm. Zij start pas nadat alle ontbrekende antwoorden bekend zijn.

**Specifiek:** deze skill is geschikt wanneer je meer context en onderbouwing nodig hebt dan bij een korte samenvatting.

**Output:** Een gestructureerde Nederlandstalige samenvatting van ongeveer 20% van het originele woordenaantal, met hoofdzaken en belangrijke details.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/gedetailleerde-samenvatting).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai) | Download de zip van deze skill en upload hem via **Customize > Skills > Upload skill** (of **Settings > Features > Custom Skills**). |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. |
| Microsoft 365 Copilot | Ga in Copilot naar **Plugins > Add > Upload** en upload de .zip of SKILL.md. |
| Mistral Vibe (Le Chat) | Ga naar **Context > Skills > New Skill**, plak de inhoud van SKILL.md en klik op **Create Skill**. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill gedetailleerde-samenvatting --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill gedetailleerde-samenvatting -y
```

