# Skillsmederij

Skillsmederij is een open verzameling Agent Skills in het universele `SKILL.md`-formaat van [agentskills.io](https://agentskills.io). De repository bevat tien skills in drie thema's: herschrijven, samenvatten en analyseren. De skills zijn bedoeld voor chatbots zoals Claude, ChatGPT, Gemini en Microsoft Copilot en voor coding-agents met CLI-ondersteuning.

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
| [Pptx-generator](skills/analyseren/pptx-generator/README.md) | Maakt een compacte PowerPoint of Google Slides-presentatie van de belangrijkste data en hoofdlijnen. |
| [Tabel-generator](skills/analyseren/tabel-generator/README.md) | Maakt een overzichtelijke tabel met de belangrijkste cijfers, standaard als Excel-bestand. |

Elke skill-map bevat een Engelstalige `SKILL.md` met de werkinstructies en een Nederlandstalige `README.md` met invoergrenzen, contextvragen, installatie en een downloadlink voor een zip van alleen die skill.

## Installeren in je chatbot

Download eerst de zip van de gewenste skill via de skill-README of de [landingspagina](index.html). Gebruik daarna de instructie voor jouw chatapp. Je kunt de instructie ook door de chatapp laten voorlezen en uitvoeren.

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

Vervang `<skillnaam>` door de mapnaam van de gewenste skill en kies bij het eerste commando een ondersteunde agent.

```bash
npx -y skills add KoenKeunen/skillsmederij --skill <skillnaam> --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij <skillnaam>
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
│   └── analyseren.html
├── skills/
│   ├── herschrijven/ (4 skills)
│   ├── samenvatten/ (3 skills)
│   └── analyseren/ (3 skills)
└── .agents/
    └── README.md
```

## GitHub Pages

De site gebruikt eigen HTML en CSS, zonder Jekyll-thema, extern framework of CDN. Activeer Pages na het publiceren van deze bestanden zelf via **Settings > Pages > Deploy from a branch**, kies **Branch: main** en **/ (root)**, en klik op **Save**.

## Licentie

Dit project is beschikbaar onder de [MIT-licentie](LICENSE).
