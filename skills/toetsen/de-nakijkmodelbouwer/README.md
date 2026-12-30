---
name: de-nakijkmodelbouwer
title: De Nakijkmodelbouwer
theme: toetsen
theme_title: Toetsen
short_description: Maak een nakijkmodel voor een aangeleverde toets
---

# De Nakijkmodelbouwer

Deze skill maakt een nakijkmodel voor een aangeleverde toets, afgestemd op het lesniveau, schoolvak, leerjaar en de gebruikte lesmethode. De vereiste antwoorddiepte neemt toe met het niveau en leerjaar. Bij bovenbouwklassen raadpleegt de skill examenblad.nl om te zien wat in het eindexamenjaar van leerlingen wordt gevraagd.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een toets als platte tekst of als leesbaar document, waaronder txt, md, rtf, doc, docx en pdf. Andere leesbare formaten mogen als de tekst betrouwbaar kan worden uitgelezen. Kan dat niet, dan vraagt de skill om de toets als platte tekst te plakken of als ondersteund document aan te leveren.

**Vooraf:** staan het lesniveau en/of leerjaar niet in het brondocument, dan vraagt de skill hier expliciet naar vóór zij aan het werk gaat. Ook naar het schoolvak en de lesmethode wordt gevraagd als die niet duidelijk zijn. De skill wacht op de antwoorden en stelt ontbrekende vragen in één gecombineerde ronde.

**Werkwijze:** de kern van een goed antwoord wordt veeleisender naar mate het leerjaar en onderwijsniveau stijgen: een antwoord voor de mavo-brugklas mag veel basaler zijn dan voor 5 vwo. Voor bovenbouwklassen zoekt de skill naar antwoordmodellen en proefexamens op examenblad.nl voor het betreffende schoolvak en niveau, om te zien wat in het eindexamenjaar wordt gevraagd. Geraadpleegde url's worden in de chat vermeld. De antwoorden worden afgestemd op de lesmethode. Een aanwezige puntenverdeling wordt gebruikt om antwoordcomponenten te formuleren: bij een twee-puntsvraag bestaan twee verschillende componenten en wordt aangegeven welke essentiële zaken elk één punt opleveren. Meerdere juiste antwoorden of formuleringen worden waar mogelijk opgenomen. Ontbreekt een puntenverdeling, dan vermeldt de skill dat en presenteert zij geen verzonnen verdeling als bronverdeling.

**Output:** altijd een apart .docx-bestand met het nakijkmodel, zonder de aangeleverde toets te overschrijven. Per vraag staan het verwachte antwoord en, als de bron een puntenverdeling bevat, de afzonderlijke puntcomponenten en aanvaardbare alternatieven. Nieuw geschreven Nederlandse tekst krijgt een grammaticale- en woordencheck; bij taaltoetsen worden woordjes en antwoorden in de doeltaal gecontroleerd en blijft die doeltaal behouden. Na de downloadlink en eventuele bronvermeldingen eindigt de AI-reactie met de verplichte waarschuwing hieronder.

**Verplichte AI-disclaimer:** ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/toetsen/de-nakijkmodelbouwer).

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
npx -y skills add KoenKeunen/skillsmederij --skill de-nakijkmodelbouwer --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill de-nakijkmodelbouwer -y
```
