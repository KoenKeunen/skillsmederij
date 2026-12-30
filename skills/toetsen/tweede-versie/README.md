---
name: tweede-versie
title: Tweede versie
theme: toetsen
theme_title: Toetsen
short_description: Herstructureert de vragen van een toets zonder iets te wijzigen.
---

# Tweede versie

Deze skill herstructureert de vragen van een toets zonder iets te wijzigen. De skill wisselt blokken en vragen van plek, houdt vragen over dezelfde bron bij elkaar en levert altijd een nieuwe toets als .docx. Met een aangeleverd nakijkmodel maakt zij ook een aangepast antwoordmodel als apart .docx-bestand.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

**Invoer:** een toets als .doc, .docx of .pdf, in het Nederlands of in de doeltaal van een taaltoets (MVT), zoals Engels, Frans, Duits of een andere taal. Woordjes en zinnen in de doeltaal blijven in die taal en worden niet naar het Nederlands vertaald. Een origineel nakijkmodel kan optioneel als aparte bijlage in .doc, .docx of .pdf worden aangeleverd. Andere formaten voor de toets worden niet ondersteund.

**Vooraf:** bevat de toets meerkeuzevragen en is niet expliciet aangegeven of de antwoordopties ook mogen worden geschud, dan vraagt de skill daarnaar vóór het genereren. Ontbreekt een nakijkmodel, dan vraagt de skill vóór het genereren of je er optioneel één wilt aanleveren. Zonder origineel nakijkmodel kan geen nieuw antwoordmodel worden geleverd; je kunt dan alleen de nieuwe toets ontvangen. Ontbrekende keuzes worden in één gecombineerde vraagronde gesteld.

**Werkwijze:** de skill wisselt de structurele blokken, zoals open vragen, meerkeuzevragen en juist/onjuistvragen, als gehele eenheden van plek en houdt vragen van dezelfde structuur bij elkaar. Binnen een blok mag de volgorde van de vragen wel veranderen. Vragen over dezelfde bron blijven altijd als één ondeelbaar geheel bij elkaar. Is dat niet te combineren met het scheiden van de structurele blokken, dan stopt de skill voor verduidelijking zonder één van beide regels te schenden. Worden de antwoordopties van meerkeuzevragen geschud, dan krijgen ze daarna opnieuw de opeenvolgende letters A, B, C en D; de skill houdt bij welke opties en juiste antwoorden daarbij horen. De toetsomschrijving blijft bovenaan staan en een aanwezige afsluiting zoals “Einde” of “Eind van de toets” blijft onderaan staan.

**Output:** altijd een .docx met de geherordende toets. Als één van de onderdelen van de toetsomschrijving, zoals naam, klas of toetsstof, ontbreekt of onduidelijk is, volgt een ⚠️-waarschuwing in de chat dat dit misschien nog moet worden aangepast. Ontbreekt “Einde” of “Eind van de toets” onderaan, dan volgt ook daarvoor een ⚠️-waarschuwing in de chat; deze waarschuwingen komen niet in het document. Is een origineel nakijkmodel aangeleverd, dan volgt het bijgewerkte antwoordmodel altijd als apart .docx-bestand. Zonder origineel model wordt geen antwoordmodel verzonnen of aangeleverd. Vooraf controleert de skill zin voor zin dat alle toetszinnen letterlijk identiek zijn gebleven en dat alleen de volgorde en eventueel de letters van geschudde antwoordopties zijn veranderd. Nieuw geschreven Nederlandse chattekst krijgt een grammaticale- en woordencheck; doeltaalinhoud blijft in de doeltaal.

**Verplichte AI-disclaimer:** ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/toetsen/tweede-versie).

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
npx -y skills add KoenKeunen/skillsmederij --skill tweede-versie --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct vanuit deze repository:

```bash
npx -y skills add KoenKeunen/skillsmederij --skill tweede-versie -y
```
