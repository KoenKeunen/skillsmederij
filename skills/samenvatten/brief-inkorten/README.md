---
name: brief-inkorten
title: Brief inkorten
theme: samenvatten
theme_title: Samenvatten
short_description: Vat een aangeleverde brief samen in een docx met behoud van schrijfstijl.
---

# Brief inkorten

Deze skill vat een aangeleverde brief samen in een .docx-bestand, met behoud van de schrijfstijl van het origineel: een formele brief blijft formeel en een informele brief blijft informeel. De gewenste lengte wordt gevraagd als die niet duidelijk is (bijvoorbeeld 75% of 50%); de aanhef en afsluiting tellen nooit mee in dat percentage.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een aangeleverde brief als platte tekst in de chat of als bijlage in een leesbaar tekstformaat, bijvoorbeeld txt, doc, docx, pdf, md of rtf. Excel en PowerPoint worden niet ondersteund; bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** is de gewenste lengte niet duidelijk, dan vraagt de skill daarnaar (bijvoorbeeld 75% of 50% van het origineel) en wacht op het antwoord. Het percentage geldt alleen voor de brieftekst; de aanhef en afsluiting blijven ongewijzigd en tellen nooit mee in het percentage. Bij geen voorkeur kiest de skill 50% van de brieftekst en vermeldt die keuze.

**Werkwijze:** de skill behoudt altijd de schrijfstijl van het origineel en kort alleen niet-essentiële inhoud, herhaling en langdradige formuleringen in; essentiële informatie voor de lezer blijft behouden. Persoonsgegevens (namen, adressen, e-mailadressen, bankrekeningnummers en bsn-nummers) worden in de output vervangen door templates zoals <naam>, <adres>, <postcode>, <emailadres>, <bankrekeningnummer> en <bsn>.

**Output:** altijd een .docx-bestand met de ingekorte brief, gemaakt via de ingebouwde document-/canvasfunctie van de app (zoals Mistral Vibe, Lumo Creations, Copilot Pages of Claude Docs). In het docx staat een korte sectie "Toelichting op de inkorting" waarin kort staat op welke punten de belangrijkste samenvatting is gedaan en waarom daarvoor is gekozen. Stonden er persoonsgegevens in de originele brief, dan eindigt de output met een waarschuwing: ⚠️ *In de originele brief stonden persoonsgegevens. Het is nooit handig om deze met een chatbot te delen.* Voorafgaand aan oplevering vindt een grammaticale- en woordcheck plaats op de exacte tekst die wordt aangeleverd. Kan de app technisch geen docx maken, dan meldt de skill dat expliciet en levert zij de ingekorte brief als tekst aan.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/brief-inkorten).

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
npx -y skills add KoenKeunen/skillsmederij --skill brief-inkorten --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill brief-inkorten -y
```
