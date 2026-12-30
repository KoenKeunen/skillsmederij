---
name: jongeren-samenvatting
title: Jongeren samenvatting
theme: samenvatten
theme_title: Samenvatten
short_description: Vat ingewikkelde teksten voor elke leeftijd samen.
---

# Jongeren samenvatting

Deze skill vat ingewikkelde teksten voor elke leeftijd samen. De leeftijdsgroep moet vóór het samenvatten duidelijk zijn; woordkeuze, abstractieniveau, zinslengte, uitleg en toon worden daarop afgestemd. Je kiest ook zelf in welke vorm je de samenvatting wilt ontvangen, bijvoorbeeld als tekst in de chat, doc of pdf.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill start pas als de leeftijdsgroep van de beoogde lezer duidelijk is. Is alleen sprake van een “kind”, “jongere” of “tiener”, dan vraagt de skill naar een exacte leeftijd of duidelijke leeftijdsgroep, zoals 8-10, 12-14 of 15-17 jaar. Ontbreekt de gewenste toon of outputvorm, dan vraagt de skill daarnaar in dezelfde gecombineerde vraagronde en wacht op de antwoorden.

**Werkwijze:** de skill behoudt de hoofdzaken en essentiële informatie en voegt geen nieuwe feiten toe. Het abstractieniveau van de woorden wordt aangepast aan de leeftijdscategorie: kinderen van 10 of 11 jaar krijgen veel concretere en alledaagsere woorden dan een jongere van 17 jaar. Moeilijke termen worden waar nodig op leeftijdsniveau uitgelegd. De toon sluit altijd aan bij de leeftijdsgroep en bij het onderwerp en de gelegenheid van de tekst; oudere jongeren krijgen geen kinderachtige taal en jongere kinderen geen te complexe zinnen.

**Output:** een Nederlandstalige samenvatting in exact de gekozen vorm: platte tekst in de chat, een .docx-bestand, een .pdf-bestand of een ander expliciet gevraagd formaat dat de app kan maken. Bestanden worden bij voorkeur gemaakt via de ingebouwde document-, canvas- of exportfunctie van de app en als downloadbare bijlage aangeleverd. Kan de app de gekozen vorm technisch niet maken, dan meldt de skill dat expliciet en levert zij de samenvatting als tekst aan. Voorafgaand aan oplevering vindt een grammaticale- en taalcheck plaats, inclusief een controle of de samenvatting nog bij de beoogde leeftijdsgroep past.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/jongeren-samenvatting).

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
npx -y skills add KoenKeunen/skillsmederij --skill jongeren-samenvatting --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill jongeren-samenvatting -y
```
