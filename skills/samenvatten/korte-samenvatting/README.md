# Korte samenvatting

Deze skill maakt een bondige samenvatting van ongeveer 5% van het aantal woorden van de originele tekst. Bij een tekst van minder dan ongeveer 200 woorden legt de skill uit dat 5% niet zinvol is en geeft zij een samenvatting van maximaal één zin.

**Universele taalregel:** alle gegenereerde output van deze skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

**Invoer:** alleen tekstbestanden in de formaten txt, doc, docx, pdf, md en rtf. Excel en PowerPoint worden niet ondersteund. Bij een ander bestandsformaat meldt de skill welke formaten wel werken.

**Vooraf:** de skill vraagt vóór het samenvatten naar de beoogde lezer, de gewenste toon en de gewenste outputvorm. Zij start pas nadat alle ontbrekende antwoorden bekend zijn.

**Specifiek:** de samenvatting bevat alleen de kern van de tekst.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/samenvatten/korte-samenvatting).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill korte-samenvatting --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij korte-samenvatting
```
