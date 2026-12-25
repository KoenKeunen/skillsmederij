# Skillsmederij

Een verzameling werkgerelateerde skills, georganiseerd per taak.

## 📁 Structuur

```
skillsmederij/
├── index.md              # Homepage voor GitHub Pages
├── _config.yml           # GitHub Pages configuratie
├── README.md             # Dit bestand
└── <taaknaam>/           # Eén map per taak
    ├── SKILL.md          # Skill binnen die taak
    └── ...
```

## ➕ Nieuwe taak toevoegen

1. Maak een nieuwe map in de root, bijvoorbeeld `document-analyse/`
2. Zet daar de skills in als `.md` bestanden (bijv. `SKILL.md`)
3. Werk `index.md` bij met een link naar de nieuwe taakmap
4. Commit en push

## ➕ Nieuwe skill toevoegen aan bestaande taak

1. Ga naar de taakmap, bijvoorbeeld `document-analyse/`
2. Voeg een nieuw `.md` bestand toe (bijv. `samenvatten.SKILL.md`)
3. Commit en push

## 🌐 GitHub Pages

De homepage is zichtbaar via GitHub Pages na activatie:
1. Ga naar **Settings** → **Pages**
2. Bij **Source** kies je **Deploy from a branch**
3. Selecteer de `main` branch en `/ (root)` folder
4. Klik **Save**

De site is daarna beschikbaar op:
`https://koenkeunen.github.io/skillsmederij/`
