# Skillsmederij

Skillsmederij is een open verzameling Agent Skills in het universele `SKILL.md`-formaat van [agentskills.io](https://agentskills.io). De repository bevat skills in zes thema's: schrijven, herschrijven, samenvatten, analyseren, presenteren en toetsen. De skills zijn bedoeld voor chatbots zoals Claude, ChatGPT, Gemini, Microsoft Copilot, Mistral Vibe en Proton Lumo en voor coding-agents met CLI-ondersteuning.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

## Thema's en skills

### Schrijven

| Skill | Werking |
|---|---|
| [De notulist](skills/schrijven/de-notulist/README.md) | Zet ruwe notulen om naar gestructureerde professionele notulen. |
| [Betalingsherinnering](skills/schrijven/betalingsherinnering/README.md) | Herinnert in verschillende trappen (tot aan incasso) tot betaling. |

### Herschrijven

| Skill | Werking |
|---|---|
| [Formele brief](skills/herschrijven/formele-brief/README.md) | Herschrijft je tekst naar een formele brief in docx formaat. |
| [Informele brief](skills/herschrijven/informele-brief/README.md) | Herschrijft je tekst naar een informele docx brief voor jouw doelgroep. |
| [De professor](skills/herschrijven/de-professor/README.md) | Factcheckt je tekst en voorziet die van wetenschappelijke feiten. |
| [Andere doelgroep](skills/herschrijven/andere-doelgroep/README.md) | Past de schrijfstijl van je tekst aan voor een specifieke doelgroep. |

### Samenvatten

| Skill | Werking |
|---|---|
| [Tekst samenvatten](skills/samenvatten/tekst-samenvatten/README.md) | Vat een tekst samen in de gewenste lengte, schrijfstijl en vorm. |
| [Jongeren samenvatting](skills/samenvatten/jongeren-samenvatting/README.md) | Vat ingewikkelde teksten voor elke leeftijd samen. |
| [Brief inkorten](skills/samenvatten/brief-inkorten/README.md) | Vat een aangeleverde brief samen in een docx met behoud van schrijfstijl. |

### Analyseren

| Skill | Werking |
|---|---|
| [Financiële trends](skills/analyseren/financiele-trends/README.md) | Analyseert financiële trends en opvallende afwijkingen in pdf-, pptx- en xlsx-bestanden, altijd met bronvermelding per trend. |
| [Tabel-generator](skills/analyseren/tabel-generator/README.md) | Maakt een overzichtelijke tabel met de belangrijkste cijfers, standaard als Excel-bestand. |

### Presenteren

| Skill | Werking |
|---|---|
| [PowerPointmaker](skills/presenteren/powerpointmaker/README.md) | Maak een PowerPoint op basis van bronnen. |
| [De opfleurder](skills/presenteren/de-opfleurder/README.md) | Zet bij elke slide in je powerpoint online leuke, orginele pakkende voorbeelden! |

### Toetsen

| Skill | Werking |
|---|---|
| [Tweede versie](skills/toetsen/tweede-versie/README.md) | Herstructureert de vragen van een toets zonder iets te wijzigen. |
| [De Nakijkmodelbouwer](skills/toetsen/de-nakijkmodelbouwer/README.md) | Maak een nakijkmodel voor een aangeleverde toets |
| [De Toetsmaker](skills/toetsen/de-toetsmaker/README.md) | Maakt een toets van elk onderwerp op elk gewenst niveau |
| [Tekstverklaring maken](skills/toetsen/tekstverklaring-maken/README.md) | Maakt een tekstverklaring van jouw MVT teksten op niveau! |
| [De Toetsanalist](skills/toetsen/de-toetsanalist/README.md) | Is de meest kritische leerling voor jouw toets! |

Elke skill-map bevat een Engelstalige `SKILL.md` met de werkinstructies en een Nederlandstalige `README.md` met invoergrenzen, contextvragen, installatie en een downloadlink voor een zip van alleen die skill.

## Installeren in je chatbot

Download eerst de zip van de gewenste skill via de skill-README of de [landingspagina](index.html). Gebruik daarna de instructie voor jouw chatapp. Je kunt de instructie ook door de chatapp laten voorlezen en uitvoeren.

| Chatapp | Installatie-instructie | Zo roep je de skill aan |
|---|---|---|
| Claude (claude.ai) | Ga naar **Customize > Skills**, klik op **+** en kies **Create skill > Upload a skill**. Upload de .zip of .skill van deze skill. | Noem de skill bij naam in je bericht, of laat Claude hem automatisch kiezen wanneer je vraag erbij past. |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. | Typ @ en kies de skill in de lijst, of laat ChatGPT hem automatisch kiezen bij een passende vraag. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. | Typ de skillnaam of een passende opdracht in de chat; Gemini start de skill dan automatisch. |
| Microsoft 365 Copilot | Ga in de Copilot-app naar **Home > Add > Upload skill** en upload de .zip of SKILL.md. Vereist Copilot Premium en rechten voor Agents and Skills. | Typ @ plus de skillnaam in je bericht, of kies de skill via Agents and Skills. |
| Mistral Vibe 🇪🇺 | Ga naar **Context > Skills** in de zijbalk en klik op **New Skill**. Upload daar de zip van deze skill (of plak de inhoud van SKILL.md en voeg eventueel extra bestanden toe) en klik op **Create Skill**. | Typ / plus de skillnaam in het chatvenster, noem de skill bij naam in je prompt, of laat Vibe hem automatisch kiezen. |
| Proton Lumo 🇪🇺 | Ga naar [lumo.proton.me](https://lumo.proton.me) > **Customize > Skills > Add > Upload a skill** en upload de .zip, .skill of SKILL.md (max. 25 MB per skill). Bevestig met **Add skill**. | Typ / plus de skillnaam in het chatvak (of kies **Tools > Skills**), of laat Lumo de skill automatisch kiezen. |

## Gebruik je een coding-agent of CLI?

Vervang `<skillnaam>` door de mapnaam van de gewenste skill.

```bash
npx -y skills add KoenKeunen/skillsmederij --skill <skillnaam> --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>
```

Of installeer direct zonder agent-specificatie (detecteert automatisch):

```bash
npx -y skills add KoenKeunen/skillsmederij --skill <skillnaam> -y
```

Voor lokale CLI-agents kun je een skill-map ook kopiëren volgens de instructies in [.agents/README.md](.agents/README.md).

## Repositorystructuur

```text
skillsmederij/
├── README.md
├── LICENSE
├── .gitignore
├── index.html
├── assets/
│   ├── style.css
│   └── skillsmederij-logo.svg
├── docs/
│   ├── schrijven.html
│   ├── herschrijven.html
│   ├── samenvatten.html
│   ├── analyseren.html
│   ├── presenteren.html
│   └── toetsen.html
├── skills/
│   ├── schrijven/
│   ├── herschrijven/
│   ├── samenvatten/
│   ├── analyseren/
│   ├── presenteren/
│   └── toetsen/
└── .agents/
    └── README.md
```

## GitHub Pages

De site gebruikt eigen HTML en CSS, zonder Jekyll-thema, extern framework of CDN. Activeer Pages na het publiceren van deze bestanden zelf via **Settings > Pages > Deploy from a branch**, kies **Branch: main** en **/ (root)**, en klik op **Save**.

## Licentie

Dit project is beschikbaar onder de [MIT-licentie](LICENSE).
