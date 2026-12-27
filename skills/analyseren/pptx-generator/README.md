# Pptx-generator

Deze skill maakt een overzichtelijke presentatie met de belangrijkste data en hoofdlijnen uit een tekstdocument of spreadsheet. De slides blijven compact en een eventuele lege PowerPoint-template bepaalt de opmaak en layout.

**Universele taalregel:** alle gegenereerde output van deze skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

**Invoer:** een tekstdocument (txt, docx, pdf of md) of een spreadsheet (xlsx of csv) met trends of data. Een bestaande pptx als inhoudsbron wordt geweigerd; een lege pptx is alleen toegestaan als opmaaktemplate. Bij een presentatie als bron vermeldt de skill welke bronformaten wel werken.

**Vooraf:** de skill vraagt naar ontbrekende context over doelgroep, toon en gewenste vorm. Zonder lege template vraagt zij of je alsnog een template wilt aanleveren en anders of de presentatie informeel of formeel moet zijn en voor welke doelgroep zij is. Bij onduidelijkheid vraagt zij ook of je in Google Slides of Gemini werkt. Zij start pas na deze antwoorden.

**Output:** standaard een .pptx-bestand; in een Google-omgeving een Google Slides-formaat of duidelijke instructies voor Google Slides. Slides bevatten steekwoorden en hooguit af en toe één kort zinnetje uitleg, nooit volle lappen tekst. Er worden geen afbeeldingen toegevoegd; logische beeldplekken krijgen een leeg vlak met een Nederlandse aanduiding zoals “[ruimte voor afbeelding: ...]”. De laatste slide bevat de AI-disclaimer.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/analyseren/pptx-generator).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill pptx-generator --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij pptx-generator
```
