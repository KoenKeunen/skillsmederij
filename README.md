# Skillsmederij

Skillsmederij is een open verzameling Agent Skills in het universele `SKILL.md`-formaat van [agentskills.io](https://agentskills.io). De repository bevat tien skills in vier thema's: herschrijven, samenvatten, analyseren en presenteren. De skills zijn bedoeld voor chatbots zoals Claude, ChatGPT, Gemini, Microsoft Copilot en Mistral Vibe (Le Chat) en voor coding-agents met CLI-ondersteuning.

**Universele taalregel:** alle gegenereerde output van elke skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

## Thema's en skills

### Herschrijven

| Skill | Werking |
|---|---|
| [Formele brief herschrijven](skills/herschrijven/formele-brief-herschrijven/README.md) | Herschrijft een formele brief voor de gekozen doelgroep en stijl, met behoud van aanhef, afsluiting, opmaak en structuur. |
| [Formele brief inkorten](skills/herschrijven/formele-brief-inkorten/README.md) | Kort een formele brief in zonder essentiële informatie te verliezen en vermeldt wat is weggelaten. |
| [Informele brief herschrijven](skills/herschrijven/informele-brief-herschrijven/README.md) | Herschrijft een informele brief met behoud van de herkenbare briefstructuur en stemt de tekst af op lezer en stijl. |
| [Informele brief inkorten](skills/herschrijven/informele-brief-inkorten/README.md) | Maakt een informele brief korter en behoudt alle informatie die essentieel is voor de lezer. |

### Samenvatten

| Skill | Werking |
|---|---|
| [Korte samenvatting](skills/samenvatten/korte-samenvatting/README.md) | Vat een tekst samen in ongeveer 5% van het aantal woorden van de originele tekst, met een oplossing van maximaal één zin voor zeer korte teksten. |
| [Gedetailleerde samenvatting](skills/samenvatten/gedetailleerde-samenvatting/README.md) | Vat een tekst samen in ongeveer 20% van het aantal woorden van de originele tekst, met hoofdzaken en belangrijke details. |
| [Kinder-samenvatting](skills/samenvatten/kinder-samenvatting/README.md) | Stemt een samenvatting volledig af op de exacte leeftijd van het kind. |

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

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai) | Download de zip van deze skill en upload hem via **Customize > Skills > Upload skill** (of **Settings > Features > Custom Skills**). |
| ChatGPT (Business/Enterprise/Edu) | Ga naar **Plugins > Skills > Add > Upload from your computer** en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions. |
| Gemini (web) | Ga naar [gemini.google.com](https://gemini.google.com) > **Customize > Skills > Create > Upload** en upload de .zip of SKILL.md. |
| Microsoft 365 Copilot | Ga in Copilot naar **Plugins > Add > Upload** en upload de .zip of SKILL.md. |
| Mistral Vibe (Le Chat) | Ga naar **Context > Skills > New Skill**, plak de inhoud van SKILL.md en klik op **Create Skill**. |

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
│   ├── herschrijven/ (4 skills)
│   ├── samenvatten/ (3 skills)
│   ├── analyseren/ (2 skills)
│   └── presenteren/ (1 skill)
└── .agents/
    └── README.md
```

## GitHub Pages

De site gebruikt eigen HTML en CSS, zonder Jekyll-thema, extern framework of CDN. Activeer Pages na het publiceren van deze bestanden zelf via **Settings > Pages > Deploy from a branch**, kies **Branch: main** en **/ (root)**, en klik op **Save**.

## Licentie

Dit project is beschikbaar onder de [MIT-licentie](LICENSE).
