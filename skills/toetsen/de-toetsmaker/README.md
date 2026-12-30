---
name: de-toetsmaker
title: De Toetsmaker
theme: toetsen
theme_title: Toetsen
short_description: Maakt een toets van elk onderwerp op elk gewenst niveau
---

# De Toetsmaker

Deze skill maakt een toets van elk onderwerp op elk gewenst niveau op basis van aangeleverde lesstof. De skill stemt de vragen af op het vak, het leerjaar en het onderwijsniveau en schat het aantal vragen aan de hand van de beschikbare tijd. De toets en het antwoordmodel worden als twee aparte docx-bestanden aangeleverd.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** lesstof in elke leesbare vorm, zoals platte tekst, documenten, spreadsheets of online links, zolang de inhoud betrouwbaar kan worden uitgelezen. Ook links naar eindtermen of andere relevante online informatie zijn mogelijk. Kan de inhoud niet worden gelezen, dan vraagt de skill om platte tekst of een toegankelijke link.

**Vooraf:** moeten het schoolvak, lesniveau, leerjaar en de beschikbare tijd voor de toets duidelijk zijn. Ontbreekt iets, dan vraagt de skill daarnaar vóór het genereren. Ook vraagt zij naar een goed kader als dat ontbreekt: hoeveel open vragen en meerkeuzevragen, zijn er bronnenvragen, mogen die actueel nieuws gebruiken en zijn er juist/onjuistvragen? Alle ontbrekende vragen worden in één ronde gesteld. Bij links naar eindtermen zoekt de skill online naar de exacte eindtermen voor het vak en onderwerp en vermeldt zij de geraadpleegde url's.

**Werkwijze:** de skill schat het aantal vragen op basis van de beschikbare tijd, het leerjaar en het leerlingniveau. De vraagstelling en het vereiste denkniveau worden afgestemd op de leerlingen: brugklasleerlingen krijgen concretere taal en minder abstractie dan leerlingen in 4 mavo. Actueel nieuws wordt alleen voor bronnenvragen gebruikt als de docent dat expliciet toestaat; de bron en datum worden dan vermeld. Aan elke vraag is een aantal te verdienen punten verbonden. Het antwoordmodel is per vraag opgesplitst in de onderdelen waarmee die punten worden verdiend, met aanvaardbare alternatieven waar dat past.

**Output:** één toets als .docx-bestand en één corresponderend antwoordmodel als apart .docx-bestand. Nieuw geschreven Nederlandse tekst krijgt een grammaticale- en woordencheck; bij taaltoetsen worden vragen, woordjes en antwoorden in de doeltaal gecontroleerd en blijft die doeltaal behouden. Vóór oplevering controleert de skill ook het geschatte aantal vragen, het gekozen kader, de beschikbare tijd, de puntentoekenning en de aansluiting tussen vragen en antwoordmodel. Na beide downloadlinks en eventuele bronvermeldingen eindigt de AI-reactie met de verplichte waarschuwing hieronder.

**Verplichte AI-disclaimer:** ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/toetsen/de-toetsmaker).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-toetsmaker --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-toetsmaker -y
```
