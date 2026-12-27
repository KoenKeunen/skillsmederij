---
name: korte-samenvatting
title: Korte samenvatting
theme: samenvatten
theme_title: Samenvatten
short_description: Vat een tekst samen in ongeveer 5% van het aantal woorden van de originele tekst. Voor teksten onder ongeveer 200 woorden geldt een oplossing van maximaal één zin.
---

# Korte samenvatting

Deze skill maakt een bondige samenvatting van ongeveer 5% van het aantal woorden van de originele tekst. Bij een tekst van minder dan ongeveer 200 woorden legt de skill uit dat 5% niet zinvol is en geeft zij een samenvatting van maximaal één zin.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt vóór het samenvatten naar de beoogde lezer, de gewenste toon en de gewenste outputvorm. Zij start pas nadat alle ontbrekende antwoorden bekend zijn.

**Specifiek:** de samenvatting bevat alleen de kern van de tekst.

**Output:** Een bondige Nederlandstalige samenvatting van ongeveer 5% van het originele woordenaantal, of maximaal één zin bij een zeer korte bron.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/korte-samenvatting).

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
npx -y skills add KoenKeunen/skillsmederij --skill korte-samenvatting --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill korte-samenvatting -y
```

