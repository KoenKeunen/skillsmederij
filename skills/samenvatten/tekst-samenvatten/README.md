---
name: tekst-samenvatten
title: Tekst samenvatten
theme: samenvatten
theme_title: Samenvatten
short_description: Vat een tekst samen in de gewenste lengte, schrijfstijl en vorm.
---

# Tekst samenvatten

Deze skill vat een tekst samen in de gewenste lengte, schrijfstijl en vorm. Standaard is de samenvatting 20% van de originele tekst, maar als dat niet duidelijk is vraagt de skill ernaar. Je kiest ook zelf of je de samenvatting als tekst in de chatbot wilt, of direct als doc- of pdf-bestand.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een aangeleverde tekst als platte tekst in de chat of als bijlage in een leesbaar tekstformaat, bijvoorbeeld txt, doc, docx, pdf, md of rtf. Excel en PowerPoint worden niet ondersteund; bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** is de gewenste lengte niet duidelijk, dan vraagt de skill of je de standaard van 20% van de originele tekst wilt of een andere lengte (bijvoorbeeld 5% voor een zeer korte samenvatting of 50% voor een gedetailleerde). Ook naar de gewenste schrijfstijl en outputvorm (tekst in de chat, doc of pdf) wordt in dezelfde vraagronde gevraagd als die niet duidelijk zijn, en de skill wacht op het antwoord. Bij geen voorkeur kiest de skill 20%, behoud van de schrijfstijl van het origineel en platte tekst in de chat, en vermeldt die keuzes.

**Werkwijze:** de skill vat de tekst samen met behoud van de hoofdzaken en essentiële informatie en voegt nooit nieuwe feitelijke claims toe. De samenvatting krijgt de gekozen lengte en schrijfstijl; zonder voorkeur blijft de schrijfstijl van het origineel behouden.

**Output:** de samenvatting in exact de gekozen vorm: platte tekst in de chat, een .docx-bestand of een .pdf-bestand. Bestanden worden bij voorkeur gemaakt via de ingebouwde document-/canvasfunctie van de app (zoals Mistral Vibe, Lumo Creations, Copilot Pages of Claude Docs) of met codetools, en als downloadbare bijlage aangeleverd. Kan de app de gekozen vorm technisch niet maken, dan meldt de skill dat expliciet en levert zij de samenvatting als tekst aan. Voorafgaand aan oplevering vindt een grammaticale- en taalcheck plaats op de exacte tekst die wordt aangeleverd.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/tekst-samenvatten).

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
npx -y skills add KoenKeunen/skillsmederij --skill tekst-samenvatten --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill tekst-samenvatten -y
```
