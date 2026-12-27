# Informele brief inkorten

Deze skill kort een informele brief in voor de opgegeven doelgroep en stijl. De aanhef, afsluiting, opmaak, alinea-indeling en structuur van de originele brief blijven behouden. Essentiële informatie voor de lezer blijft behouden; de output vermeldt kort wat eventueel is weggelaten.

**Universele taalregel:** alle gegenereerde output van deze skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt altijd naar de doelgroep, de gewenste stijl (bijvoorbeeld neutraal, vriendelijk of zakelijk) en de gewenste outputvorm. Een vraag wordt alleen overgeslagen als het antwoord expliciet in hetzelfde bericht staat. De skill start pas nadat de benodigde context bekend is.

**Werkwijze:** de skill analyseert eerst de aanhef, afsluiting, alinea-indeling, opmaak en toon van de brief en past de tekst daarna aan op de doelgroep en stijl.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/herschrijven/informele-brief-inkorten).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill informele-brief-inkorten --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij informele-brief-inkorten
```
