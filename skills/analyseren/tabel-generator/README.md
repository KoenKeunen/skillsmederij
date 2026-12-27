# Tabel-generator

Deze skill maakt een compacte tabel met de belangrijkste cijfers uit een inhoudelijk document. Kolommen, vergelijkingen en tijdvak worden vooraf expliciet afgestemd.

**Universele taalregel:** alle gegenereerde output van deze skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

**Invoer:** Word (docx), pdf, Excel (xlsx of csv) of een ander inhoudelijk document met cijfers dat de chatapp kan lezen. Bij niet-ondersteunde invoer of een document zonder bruikbare cijfers vermeldt de skill welke formaten wel werken.

**Vooraf:** bij aanroepen vraagt de skill altijd eerst expliciet en concreet wat je precies wilt, hoe de data moet worden vormgegeven (welke kolommen, vergelijkingen en welk tijdvak), en waar de data en tabel over gaan. Ook ontbrekende context over doelgroep, toon en outputvorm wordt gevraagd. De skill start pas na duidelijke antwoorden.

**Output:** standaard een Excel-bestand; op expliciet verzoek een Markdown- of docx-tabel. De tabel vat de belangrijkste cijfers op hoofdlijnen samen. Onder elke tabel staat altijd de verplichte AI-disclaimer.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/analyseren/tabel-generator).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill tabel-generator --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij tabel-generator
```
