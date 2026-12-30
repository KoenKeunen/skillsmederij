# Skillsmederij

Skillsmederij is een open verzameling Agent Skills in het universele `SKILL.md`-formaat van [agentskills.io](https://agentskills.io). De repository bevat skills in vier thema's: herschrijven, samenvatten, analyseren en presenteren. De skills zijn bedoeld voor chatbots zoals Claude, ChatGPT, Gemini, Microsoft Copilot, Mistral Vibe en Proton Lumo en voor coding-agents met CLI-ondersteuning.

AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.

## Thema's en skills

### Herschrijven

| Skill | Werking |
|---|---|
| [Formele brief](skills/herschrijven/formele-brief/README.md) | Herschrijft je tekst naar een formele brief in docx formaat. |
| [Informele brief](skills/herschrijven/informele-brief/README.md) | Herschrijft je tekst naar een informele docx brief voor jouw doelgroep. |
| [De professor](skills/herschrijven/de-professor/README.md) | Factcheckt je tekst en voorziet die van wetenschappelijke feiten. |
| [Andere doelgroep](skills/herschrijven/andere-doelgroep/README.md) | Past de schrijfstijl van je tekst aan voor een specifieke doelgroep. |
| [De notulist](skills/herschrijven/de-notulist/README.md) | Zet ruwe notulen om naar gestructureerde professionele notulen. |
| [Betalingsherinnering](skills/herschrijven/betalingsherinnering/README.md) | Herinnert in verschillende trappen (tot aan incasso) tot betaling. |

### Samenvatten

| Skill | Werking |
|---|---|
| [Korte samenvatting](skills/samenvatten/korte-samenvatting/README.md) | Vat een tekst samen in ongeveer 5% van het aantal woorden van de originele tekst, met een oplossing van maximaal één zin voor zeer korte teksten. |
| [Gedetailleerde samenvatting](skills/samenvatten/gedetailleerde-samenvatting/README.md) | Vat een tekst samen in ongeveer 20% van het aantal woorden van de originele tekst, met hoofdzaken en belangrijke details. |
| [Kinder-samenvatting](skills/samenvatten/kinder-samenvatting/README.md) | Stemt een samenvatting volledig af op de exacte leeftijd van het kind. |
| [Formele brief inkorten](skills/samenvatten/formele-brief-inkorten/README.md) | Kort een formele brief in zonder essentiële informatie te verliezen en vermeldt wat is weggelaten. |
| [Informele brief inkorten](skills/samenvatten/informele-brief-inkorten/README.md) | Maakt een informele brief korter en behoudt alle informatie die essentieel is voor de lezer. |

### Analyseren

| Skill | Werking |
|---|---|
| [Financiële trends](skills/analyseren/financiele-trends/README.md) | Analyseert financiële trends en opvallende afwijkingen in pdf-, pptx- en xlsx-bestanden, altijd met bronvermelding per trend. |
| [Tabel-generator](skills/analyseren/tabel-generator/README.md) | Maakt een overzichtelijke tabel met de belangrijkste cijfers, standaard als Excel-bestand. |

### Presenteren

| Skill | Werking |
|---|---|
| [Pptx-generator](skills/presenteren/pptx-generator/README.md) | Maakt een compacte PowerPoint of Google Slides-presentatie van de belangrijkste data en hoofdlijnen. |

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
│   ├── herschrijven.html
│   ├── samenvatten.html
│   ├── analyseren.html
│   └── presenteren.html
├── skills/
│   ├── herschrijven/
│   ├── samenvatten/
│   ├── analyseren/
│   └── presenteren/
└── .agents/
    └── README.md
```

## GitHub Pages

De site gebruikt eigen HTML en CSS, zonder Jekyll-thema, extern framework of CDN. Activeer Pages na het publiceren van deze bestanden zelf via **Settings > Pages > Deploy from a branch**, kies **Branch: main** en **/ (root)**, en klik op **Save**.

## Licentie

Dit project is beschikbaar onder de [MIT-licentie](LICENSE).
