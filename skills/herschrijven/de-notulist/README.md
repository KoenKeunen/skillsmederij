---
name: de-notulist
title: De notulist
theme: herschrijven
theme_title: Herschrijven
short_description: Zet ruwe notulen om naar gestructureerde professionele notulen.
---

# De notulist

Deze skill zet ruwe aantekeningen van een meeting om naar gestructureerde professionele notulen als .docx-bestand in een tabel, met aanwezigheden, datum en tijd, bespreekpunten, actiepunten met eigenaar en wvttk. In de chat volgt uitleg over de belangrijkste inkortingen en uitbreidingen.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** ruwe aantekeningen als platte tekst in de chat of als bijlage in een leesbaar tekstformaat, bijvoorbeeld txt, md, docx, pdf of rtf.

**Vooraf:** de skill analyseert de aangeleverde tekst en vraagt vervolgens in één ronde naar wat nog onduidelijk is voor strakke notulen, zoals ontbrekende namen, de datum en tijd, eigenaren van actiepunten of genomen besluiten. Wat onbekend blijft, komt als invul-template tussen hoekhaken in de notulen.

**Werkwijze:** langdradige of dubbele bewoordingen worden efficiënt verwoord; heel steekwoordsgewijze aantekeningen worden juist iets verduidelijkt tot volledige zinnen. Actiepunten en to-do's krijgen altijd een heldere omschrijving en de eigenaar die het oppakt.

**Output:** altijd een .docx-bestand waarin de notulen als gestructureerde tabel staan: meetinggegevens (datum en tijd), aanwezigheden (aanwezig, afwezig met kennisgeving, afwezig zonder kennisgeving), korte bespreekpunten, langere bespreekpunten, actiepunten en to-do's met eigenaar, en wvttk. De skill gebruikt daarvoor bij voorkeur de ingebouwde document-/canvasfunctie van de app (zoals Mistral Vibe, Lumo Creations, Copilot Pages of Claude Docs). Als begeleidende tekst volgt in de chat uitleg van de belangrijkste ingekorte of juist uitgebreide stukken, zodat je goed ziet wat je zelf nog moet aanscherpen. Kan de app technisch geen docx maken, dan meldt de skill dat expliciet en levert zij de gestructureerde notulen als tekst aan.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/de-notulist).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-notulist --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-notulist -y
```
