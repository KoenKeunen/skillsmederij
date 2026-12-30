---
name: kinder-samenvatting
title: Kinder-samenvatting
theme: samenvatten
theme_title: Samenvatten
short_description: Maakt een samenvatting die volledig is afgestemd op de exacte leeftijd van het kind. Woordkeuze, zinslengte en uitleg veranderen met de leeftijd.
---

# Kinder-samenvatting

Deze skill maakt een samenvatting die volledig is afgestemd op de exacte leeftijd van het kind. Taalgebruik, zinslengte, woordkeuze en uitleg worden daarop aangepast.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt vóór het samenvatten naar de beoogde lezer, de gewenste toon en de gewenste outputvorm. Zij start pas nadat alle ontbrekende antwoorden bekend zijn.

**Specifiek:** de skill vraagt altijd naar de exacte leeftijd. Een tekst voor een kind van 10 jaar verschilt sterk van een tekst voor een kind van 15 jaar; oudere kinderen krijgen geen kinderachtige taal en jongere kinderen geen te complexe zinnen.

**Altijd vragen:** de exacte leeftijd van het kind wordt altijd gevraagd, ook als al bekend is dat de samenvatting voor een kind is.

**Output:** Een Nederlandstalige samenvatting waarvan taalgebruik, zinslengte, woordkeuze en uitleg passen bij de opgegeven leeftijd van het kind.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/kinder-samenvatting).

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
npx -y skills add KoenKeunen/skillsmederij --skill kinder-samenvatting --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill kinder-samenvatting -y
```

