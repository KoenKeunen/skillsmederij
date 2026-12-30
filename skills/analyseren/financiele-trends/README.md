---
name: financiele-trends
title: Financiële trends
theme: analyseren
theme_title: Analyseren
short_description: Analyseert financiële trends en opvallende afwijkingen in één of meer pdf-, pptx- en xlsx-bestanden. Elke trend krijgt een bronvermelding.
---

# Financiële trends

Deze skill analyseert financiële trends in één of meer databestanden en rapporteert ook alle gesignaleerde cijfers die afwijken van de trendlijn, zoals een eenmalig sterke kostenstijging of -daling. Elke gerapporteerde trend en afwijking krijgt een herleidbare bronvermelding.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** cijfermatige data uit één of meerdere pdf-, pptx- en xlsx-bestanden, ook tegelijk aan te leveren. Kale tekst zonder cijfers wordt niet geaccepteerd. Bij niet-ondersteunde invoer vermeldt de skill dat pdf, pptx en xlsx met cijfermatige data wel werken.

**Vooraf:** de skill vraagt naar ontbrekende context over doelgroep, toon en gewenste vorm, en naar het tijdvak of de vergelijkingen wanneer die niet duidelijk zijn. De analyse start pas na de antwoorden.

**Werkwijze:** de skill rapporteert de belangrijkste financiële trends en alle gesignaleerde afwijkingen van de trendlijn. Bij elke trend en afwijking vermeldt zij de bron: bestandsnaam plus alinea, tabel, bladzijdenummer, werkblad, tabblad of celbereik voor zover beschikbaar. Bronnen worden nooit verzonnen.

**Output:** goed leesbare Nederlandstalige tekst met de trends en afwijkingen, eventueel met een korte tabel.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/analyseren/financiele-trends).

## Installeren in je chatbot

| Chatapp | Installatie-instructie | Zo roep je de skill aan |
|---|---|---|
| Claude (claude.ai) | Ga naar **Customize > Skills**, klik op **+** en kies **Create skill > Upload a skill**. Upload de .zip of .skill van deze skill. | Noem de skill bij naam in je bericht, of laat Claude hem automatisch kiezen wanneer je vraag erbij past. |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. | Typ @ en kies de skill in de lijst, of laat ChatGPT hem automatisch kiezen bij een passende vraag. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. | Typ de skillnaam of een passende opdracht in de chat; Gemini start de skill dan automatisch. |
| Microsoft 365 Copilot | Ga in de Copilot-app naar **Home > Add > Upload skill** en upload de .zip of SKILL.md. Vereist Copilot Premium en rechten voor Agents and Skills. | Typ @ plus de skillnaam in je bericht, of kies de skill via Agents and Skills. |
| Mistral Vibe<br><img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg" alt="Europese vlag" width="64"> | Ga naar **Context > Skills** in de zijbalk en klik op **New Skill**. Upload daar de zip van deze skill (of plak de inhoud van SKILL.md en voeg eventueel extra bestanden toe) en klik op **Create Skill**. | Typ / plus de skillnaam in het chatvenster, noem de skill bij naam in je prompt, of laat Vibe hem automatisch kiezen. |
| Proton Lumo<br><img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg" alt="Europese vlag" width="64"> | Ga naar [lumo.proton.me](https://lumo.proton.me) > **Customize > Skills > Add > Upload a skill** en upload de .zip, .skill of SKILL.md (max. 25 MB per skill). Bevestig met **Add skill**. | Typ / plus de skillnaam in het chatvak (of kies **Tools > Skills**), of laat Lumo de skill automatisch kiezen. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill financiele-trends --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill financiele-trends -y
```

