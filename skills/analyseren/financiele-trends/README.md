# Financiële trends

Deze skill analyseert financiële trends in één of meer databestanden en rapporteert ook alle gesignaleerde cijfers die afwijken van de trendlijn, zoals een eenmalig sterke kostenstijging of -daling. Elke gerapporteerde trend en afwijking krijgt een herleidbare bronvermelding.

**Universele taalregel:** alle gegenereerde output van deze skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.

**Invoer:** cijfermatige data uit één of meerdere pdf-, pptx- en xlsx-bestanden, ook tegelijk aan te leveren. Kale tekst zonder cijfers wordt niet geaccepteerd. Bij niet-ondersteunde invoer vermeldt de skill dat pdf, pptx en xlsx met cijfermatige data wel werken.

**Vooraf:** de skill vraagt naar ontbrekende context over doelgroep, toon en gewenste vorm, en naar het tijdvak of de vergelijkingen wanneer die niet duidelijk zijn. De analyse start pas na de antwoorden.

**Werkwijze:** de skill rapporteert de belangrijkste financiële trends en alle gesignaleerde afwijkingen van de trendlijn. Bij elke trend en afwijking vermeldt zij de bron: bestandsnaam plus alinea, tabel, bladzijdenummer, werkblad, tabblad of celbereik voor zover beschikbaar. Bronnen worden nooit verzonnen.

**Output:** goed leesbare Nederlandstalige tekst met de trends en afwijkingen, eventueel met een korte tabel.

**Verplichte AI-disclaimer:** AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

**Download:** [download de zip van alleen deze skill-map](https://download-directory.github.io/?url=https://github.com/KoenKeunen/skillsmederij/tree/main/skills/analyseren/financiele-trends).

## Installeren in je chatbot

| Chatapp | Copy-paste-installatie-instructie |
|---|---|
| Claude (claude.ai, betaald plan) | Download de zip van deze skill en upload hem via Settings > Capabilities > Custom Skills > Upload. |
| ChatGPT (web/desktop, Work-tab, Business/Edu) | Ga naar Plugins > Skills > Toevoegen > Upload from your computer en upload de zip. Of deel de skill binnen je workspace via Skills > (•••) > Share. |
| Gemini (Enterprise, web) | Ga in de webchat naar Skills > + > Upload skill en upload de .zip of .md. |
| Microsoft 365 Copilot | Ga in Copilot naar Plugins > Add > Upload (of laat Copilot de skill aanmaken). Voor distributie in je organisatie: verpak de skill als plugin via Work IQ Dev Tools. |

## Gebruik je een coding-agent of CLI?

```bash
npx -y skills add KoenKeunen/skillsmederij --skill financiele-trends --agent <claude-code|codex|gemini-cli|github-copilot>
gemini skills install https://github.com/KoenKeunen/skillsmederij
gh skill install KoenKeunen/skillsmederij financiele-trends
```
