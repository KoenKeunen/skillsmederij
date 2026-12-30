---
name: tekstverklaring-maken
title: Tekstverklaring maken
theme: toetsen
theme_title: Toetsen
short_description: Maakt een tekstverklaring van jouw MVT teksten op niveau!
---

# Tekstverklaring maken

Deze skill maakt een tekstverklaring van jouw MVT-teksten op niveau. De docent levert een of meer teksten of online links aan. De skill vraagt naar de doeltaal, het leerjaar, het niveau en de beschikbare tijd, en maakt één toetsversie en één apart antwoordmodel.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** teksten in elke leesbare vorm en openbaar toegankelijke online links. De skill leest de aangeleverde inhoud en vermeldt de gebruikte bron-url's. Kan een tekst niet worden gelezen, dan vraagt zij om platte tekst of een andere toegankelijke link.

**Vooraf:** zijn de doeltaal, het leerjaar, het niveau van de leerlingen of de beschikbare tijd niet duidelijk, dan vraagt de skill daarnaar vóór zij begint. MVT betekent moderne vreemde taal, zoals Frans, Duits of Engels, maar ook andere talen zijn mogelijk. De skill schat het aantal vragen op basis van het leerjaar, het niveau en de tijd die leerlingen hebben.

**Werkwijze:** de skill beoordeelt of de tekst past bij het leerjaar en opleidingsniveau. Is de tekst te lastig, dan kan zij delen ervan in de doeltaal vereenvoudigen, met behoud van de betekenis; zij markeert welke delen zijn vereenvoudigd. Zij zoekt online naar andere passende teksten wanneer dat nodig of nuttig is, controleert de toegankelijkheid en vermeldt de bron-url's. De vragen en het antwoordmodel sluiten aan bij de teksten en het niveau.

**Output:** één toetsversie als .docx-bestand en één antwoordmodel als apart .docx-bestand. Nieuw geschreven Nederlandse begeleidende tekst krijgt een grammaticale- en woordencheck. Vragen, woordjes en antwoorden in de MVT blijven in de doeltaal en worden op dat taalniveau gecontroleerd. Na beide downloadlinks en bronvermeldingen eindigt de AI-reactie met de verplichte waarschuwing hieronder.

**Verplichte AI-disclaimer:** ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/toetsen/tekstverklaring-maken).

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
npx -y skills add KoenKeunen/skillsmederij --skill tekstverklaring-maken --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill tekstverklaring-maken -y
```
