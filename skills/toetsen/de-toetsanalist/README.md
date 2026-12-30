---
name: de-toetsanalist
title: De Toetsanalist
theme: toetsen
theme_title: Toetsen
short_description: Is de meest kritische leerling voor jouw toets!
---

# De Toetsanalist

Deze skill beoordeelt jouw toets als een kritische leerling. Zij controleert de duidelijkheid van alle vragen en opdrachten, doet verbetersuggesties en beoordeelt de punten per vraag. De analyse eindigt altijd met vijf proefleerlingen die de toets vanuit verschillende perspectieven maken.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een toets in een willekeurig leesbaar tekstformaat, waaronder platte tekst, txt, md, rtf, doc, docx en pdf. Kan de toets niet betrouwbaar worden uitgelezen, dan vraagt de skill om platte tekst of een leesbaar document.

**Vooraf:** de skill leest alle vragen, opdrachten en puntenaanduidingen. Bij een onduidelijke vraag of opdracht vraagt zij gericht door, bijvoorbeeld of zij de bedoeling goed begrijpt en of een andere formulering handiger is. Informatie die ontbreekt om de duidelijkheid of punten goed te beoordelen, wordt waar mogelijk in één vraagronde opgevraagd.

**Werkwijze:** elke onduidelijke vraag wordt benoemd met een concrete verbetersuggestie of verduidelijkingsvraag. Ontbreekt een puntenaantal bij een vraag, dan doet de skill een onderbouwd voorstel. Zijn de genoemde punten duidelijk te laag of te hoog, dan stelt zij een gerichte vraag of doet zij een onderbouwd alternatief. De brontekst wordt niet stilletjes aangepast.

**Output:** een analyse als platte tekst in de chat. Deze eindigt altijd met vijf fictieve proefleerlingen die alle vragen beantwoorden: een Nederlandstalige jongen, een meisje met niet-Nederlandse achtergrond, een jongen met dyslexie, een meisje met autisme en een meisje met hoogbegaafdheid. De namen zijn bij elke nieuwe analyse anders en het profiel staat erachter tussen haakjes. Nieuw geschreven Nederlandse tekst krijgt een grammaticale- en woordencheck; antwoorden in een MVT blijven in de doeltaal. Na de vijfde leerling eindigt de AI-reactie met de verplichte waarschuwing hieronder.

**Verplichte AI-disclaimer:** ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/toetsen/de-toetsanalist).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-toetsanalist --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-toetsanalist -y
```
