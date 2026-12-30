---
name: powerpointmaker
title: PowerPointmaker
theme: presenteren
theme_title: Presenteren
short_description: Maak een PowerPoint op basis van bronnen.
---

# PowerPointmaker

Deze skill maakt een PowerPoint op basis van bronnen. Je kiest zelf of je een lege PowerPoint als layouttemplate aanlevert, hoeveel slides de presentatie krijgt en of de slides alleen steekwoorden bevatten of ook beknopte uitleg. Waar mogelijk voegt de skill open source afbeeldingen als gecomprimeerde WebP-bestanden toe, met de bron-url in de opmerkingen.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een tekstdocument (txt, docx, pdf of md) of een spreadsheet (xlsx of csv) met trends of data. Een bestaande pptx als inhoudsbron wordt geweigerd; een lege pptx is alleen toegestaan als opmaaktemplate. Bij een presentatie als bron vermeldt de skill welke bronformaten wel werken.

**Vooraf:** zonder lege template vraagt de skill of je alsnog een template wilt aanleveren en legt zij uit dat dit de vorm en layout van de presentatie verbetert. Je mag ook expliciet kiezen dat de skill de layout zelf zonder template genereert. Daarnaast moet je zelf het exacte aantal slides kiezen en aangeven of de slides alleen bullet points met de belangrijkste begrippen bevatten of ook beknopte uitleg van die begrippen. Ontbrekende context over doelgroep, toon, outputvorm en een Google-omgeving wordt in dezelfde vraagronde gevraagd. De skill start pas na deze antwoorden en kiest nooit zelf het slideaantal of de tekstvorm.

**Werkwijze:** de skill selecteert de belangrijkste data en hoofdlijnen uit de bronnen en gebruikt een aangeleverde lege template voor de opmaak, of genereert zelf een passende layout. Waar de inhoud een afbeelding verduidelijkt, zoekt zij een relevante open source of vrij gelicenseerde afbeelding en controleert zij de gebruikslicentie. Elke afbeelding wordt vóór plaatsing gecomprimeerd of geconverteerd naar WebP. De exacte bron-url komt in de opmerkingen van de slide; waar beschikbaar worden ook de directe afbeeldings-url, maker en licentie vermeld. Zonder geschikte gecontroleerde afbeelding gebruikt de skill een Nederlandse placeholder.

**Output:** standaard een .pptx-bestand; in een Google-omgeving een Google Slides-formaat of duidelijke instructies voor Google Slides. De presentatie heeft het door jou gekozen aantal slides en de gekozen tekstvorm: alleen steekwoorden of steekwoorden met beknopte uitleg. Op de eerste slide staat onder de titel en subtitel de verplichte AI-disclaimer, niet op de laatste slide. Vóór oplevering controleert de skill het slideaantal, de tekstvorm, de WebP-afbeeldingen, de bron-url's in de opmerkingen en of het bestand correct opent.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI maakt fouten; je bent als maker als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/presenteren/powerpointmaker).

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
npx -y skills add KoenKeunen/skillsmederij --skill powerpointmaker --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill powerpointmaker -y
```
