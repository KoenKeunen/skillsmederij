---
name: de-professor
title: De professor
theme: herschrijven
theme_title: Herschrijven
short_description: Factcheckt je tekst en voorziet die van wetenschappelijke feiten.
---

# De professor

Deze skill factcheckt een aangeleverde tekst op basis van wetenschappelijke kennis en betrouwbare bronnen, en vult die waar nodig aan met correcte bronvermelding. Bij vermoedelijke feitelijke fouten krijg je eerst een wedervraag met verwijzing naar de beste bron.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een aangeleverde tekst in elk formaat; het formaat maakt niet uit. Plak de tekst in de chat of lever een bestand aan.

**Vooraf:** bij vermoedelijke feitelijke fouten stelt de skill eerst een wedervraag met verwijzing naar de beste bron en de vraag of de tekst daarop moet worden aangescherpt. Pas na jouw antwoord volgt de definitieve versie.

**Werkwijze:** de skill analyseert de tekst op feitelijke juistheid met wetenschappelijke kennis en betrouwbare bronnen (peer-reviewed publicaties, academische instellingen, officiële statistieken en erkende kennisinstituten). Wikipedia mag worden geraadpleegd, maar een feit daarvan wordt alleen gebruikt als minimaal 3 andere betrouwbare, onafhankelijke sites dezelfde informatie bevestigen. Reddit, blogs, forums en sociale media worden nooit gebruikt om te controleren of aan te vullen. Onzekere claims worden expliciet als zodanig gemarkeerd in plaats van gegokt.

**Output:** altijd platte tekst, maximaal 50% langer dan de oorspronkelijke tekst, aangevuld en/of verbeterd op basis van betrouwbare feitelijke informatie met een correcte bronvermelding per toegevoegd of gecorrigeerd feit. Onderaan staat altijd als nieuwe regel de schuingedrukte waarschuwing: ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/de-professor).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-professor --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-professor -y
```
