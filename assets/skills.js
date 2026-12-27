/**
 * Skillsmederij — dynamic content loader
 *
 * Haalt skill-informatie live op uit de GitHub repository.
 * Valt terug op de statische HTML als de fetch faalt (progressieve enhancement).
 */

(function () {
  'use strict';

  // === Configuratie ===
  var REPO_OWNER = 'KoenKeunen';
  var REPO_NAME = 'skillsmederij';
  var BRANCH = 'main';
  var RAW_BASE = 'https://raw.githubusercontent.com/' + REPO_OWNER + '/' + REPO_NAME + '/' + BRANCH + '/';
  var GITHUB_BASE = 'https://github.com/' + REPO_OWNER + '/' + REPO_NAME + '/';
  var ZIP_BASE = 'https://download-directory.github.io/?url=' + GITHUB_BASE + 'tree/' + BRANCH + '/';

  // Alle skills met hun pad in de repository
  var SKILLS = [
    { name: 'formele-brief-herschrijven', path: 'skills/herschrijven/formele-brief-herschrijven/README.md', theme: 'herschrijven' },
    { name: 'formele-brief-inkorten', path: 'skills/herschrijven/formele-brief-inkorten/README.md', theme: 'herschrijven' },
    { name: 'informele-brief-herschrijven', path: 'skills/herschrijven/informele-brief-herschrijven/README.md', theme: 'herschrijven' },
    { name: 'informele-brief-inkorten', path: 'skills/herschrijven/informele-brief-inkorten/README.md', theme: 'herschrijven' },
    { name: 'korte-samenvatting', path: 'skills/samenvatten/korte-samenvatting/README.md', theme: 'samenvatten' },
    { name: 'gedetailleerde-samenvatting', path: 'skills/samenvatten/gedetailleerde-samenvatting/README.md', theme: 'samenvatten' },
    { name: 'kinder-samenvatting', path: 'skills/samenvatten/kinder-samenvatting/README.md', theme: 'samenvatten' },
    { name: 'financiele-trends', path: 'skills/analyseren/financiele-trends/README.md', theme: 'analyseren' },
    { name: 'tabel-generator', path: 'skills/analyseren/tabel-generator/README.md', theme: 'analyseren' },
    { name: 'pptx-generator', path: 'skills/presenteren/pptx-generator/README.md', theme: 'presenteren' }
  ];

  // === YAML frontmatter parser (simpel, voor key: value paren) ===
  function parseFrontmatter(text) {
    var result = { data: {}, body: text };
    if (text.indexOf('---') !== 0) return result;

    var endIndex = text.indexOf('\n---', 3);
    if (endIndex === -1) return result;

    var frontmatter = text.substring(4, endIndex);
    result.body = text.substring(endIndex + 4).replace(/^\s+/, '');

    var lines = frontmatter.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var colonIndex = line.indexOf(':');
      if (colonIndex > 0) {
        var key = line.substring(0, colonIndex).trim();
        var value = line.substring(colonIndex + 1).trim();
        result.data[key] = value;
      }
    }
    return result;
  }

  // === Markdown veld extractie uit body ===
  // Haalt velden op zoals **Invoer:** tekst...
  function extractField(body, fieldName) {
    var regex = new RegExp('\\*\\*' + fieldName + ':\\*\\*\\s*([^\\n]+)', 'i');
    var match = body.match(regex);
    return match ? match[1].trim() : null;
  }

  // Haalt de eerste alinea op (beschrijving)
  function extractFirstParagraph(body) {
    // Verwijder eerst de H1 titel
    var withoutTitle = body.replace(/^# [^\n]+\n/, '');
    var match = withoutTitle.match(/^([^\n]+)/);
    return match ? match[1].trim() : null;
  }

  // === README ophalen en parsen ===
  function fetchSkill(skill) {
    var url = RAW_BASE + skill.path;
    return fetch(url)
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      })
      .then(function (text) {
        var parsed = parseFrontmatter(text);
        var body = parsed.body;
        var data = parsed.data;

        return {
          name: skill.name,
          theme: skill.theme,
          title: data.title || skill.name,
          themeTitle: data.theme_title || skill.theme,
          shortDescription: data.short_description || '',
          description: extractFirstParagraph(body) || '',
          input: extractField(body, 'Invoer') || '',
          context: extractField(body, 'Vooraf') || '',
          output: extractField(body, 'Output') || '',
          werkwijze: extractField(body, 'Werkwijze') || '',
          specifiek: extractField(body, 'Specifiek') || '',
          altijdVragen: extractField(body, 'Altijd vragen') || '',
          disclaimer: extractField(body, 'Verplichte AI-disclaimer') || '',
          skillMdUrl: GITHUB_BASE + 'blob/' + BRANCH + '/skills/' + skill.theme + '/' + skill.name + '/SKILL.md',
          readmeUrl: GITHUB_BASE + 'blob/' + BRANCH + '/' + skill.path,
          zipUrl: ZIP_BASE + 'skills/' + skill.theme + '/' + skill.name,
          cliCommand: 'npx -y skills add ' + REPO_OWNER + '/' + REPO_NAME + ' --skill ' + skill.name + ' --agent <claude-code|codex|gemini-cli|github-copilot|mistral-vibe>'
        };
      });
  }

  // Alle skills ophalen
  function fetchAllSkills() {
    return Promise.all(SKILLS.map(function (skill) {
      return fetchSkill(skill).catch(function (err) {
        console.warn('Kon skill niet laden: ' + skill.name, err);
        return null;
      });
    })).then(function (results) {
      return results.filter(function (r) { return r !== null; });
    });
  }

  // Specifieke skills ophalen (voor docs pagina's)
  function fetchSkillsByTheme(theme) {
    var themeSkills = SKILLS.filter(function (s) { return s.theme === theme; });
    return Promise.all(themeSkills.map(function (skill) {
      return fetchSkill(skill).catch(function (err) {
        console.warn('Kon skill niet laden: ' + skill.name, err);
        return null;
      });
    })).then(function (results) {
      return results.filter(function (r) { return r !== null; });
    });
  }

  // === HTML escaping ===
  function escapeHtml(text) {
    if (!text) return '';
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // === Installatie-tabel HTML (gedeeld) ===
  function getInstallTableHtml() {
    return '<div class="table-wrap"><table><thead><tr><th>Chatapp</th><th>Copy-paste-installatie-instructie</th></tr></thead><tbody>' +
      '<tr><td>Claude (claude.ai)</td><td>Download de zip van deze skill en upload hem via <strong>Customize &gt; Skills &gt; Upload skill</strong> (of <strong>Settings &gt; Features &gt; Custom Skills</strong>).</td></tr>' +
      '<tr><td>ChatGPT (Business/Enterprise/Edu)</td><td>Ga naar <strong>Plugins &gt; Skills &gt; Add &gt; Upload from your computer</strong> en upload de zip. Voor Free/Plus/Pro: plak de inhoud van SKILL.md in een Project of via Custom Instructions.</td></tr>' +
      '<tr><td>Gemini (web)</td><td>Ga naar <a href="https://gemini.google.com">gemini.google.com</a> &gt; <strong>Customize &gt; Skills &gt; Create &gt; Upload</strong> en upload de .zip of SKILL.md.</td></tr>' +
      '<tr><td>Microsoft 365 Copilot</td><td>Ga in Copilot naar <strong>Plugins &gt; Add &gt; Upload</strong> en upload de .zip of SKILL.md.</td></tr>' +
      '<tr><td>Mistral Vibe (Le Chat)</td><td>Ga naar <strong>Context &gt; Skills &gt; New Skill</strong>, plak de inhoud van SKILL.md en klik op <strong>Create Skill</strong>.</td></tr>' +
      '</tbody></table></div>';
  }

  // === Skill card HTML voor hoofdpagina ===
  function renderSkillCard(skill) {
    return '<article class="skill-card">' +
      '<h3>' + escapeHtml(skill.title) + '</h3>' +
      '<p>' + escapeHtml(skill.shortDescription) + '</p>' +
      '<a class="button" href="docs/' + skill.theme + '.html#' + skill.name + '">Installeer deze skill</a>' +
      '</article>';
  }

  // === Skill detail HTML voor subpagina ===
  function renderSkillDetail(skill) {
    var detailsHtml = '';
    if (skill.input) detailsHtml += '<li><strong>Invoer:</strong> ' + escapeHtml(skill.input) + '</li>';
    if (skill.context) detailsHtml += '<li><strong>Context vooraf:</strong> ' + escapeHtml(skill.context) + '</li>';
    if (skill.werkwijze) detailsHtml += '<li><strong>Werkwijze:</strong> ' + escapeHtml(skill.werkwijze) + '</li>';
    if (skill.specifiek) detailsHtml += '<li><strong>Specifiek:</strong> ' + escapeHtml(skill.specifiek) + '</li>';
    if (skill.altijdVragen) detailsHtml += '<li><strong>Altijd vragen:</strong> ' + escapeHtml(skill.altijdVragen) + '</li>';
    if (skill.output) detailsHtml += '<li><strong>Output:</strong> ' + escapeHtml(skill.output) + '</li>';
    if (skill.disclaimer) detailsHtml += '<li><strong>Verplichte AI-disclaimer:</strong> ' + escapeHtml(skill.disclaimer) + '</li>';

    return '<section class="docs-skill" id="' + skill.name + '">' +
      '<header>' +
      '<p class="eyebrow">Skill</p>' +
      '<h2>' + escapeHtml(skill.title) + '</h2>' +
      '<p>' + escapeHtml(skill.description) + '</p>' +
      '<div class="card-actions">' +
      '<a class="button" href="' + skill.skillMdUrl + '">Bekijk SKILL.md</a>' +
      '<a class="button secondary" href="' + skill.readmeUrl + '">Nederlandse README</a>' +
      '<a class="button secondary" href="' + skill.zipUrl + '">Download zip</a>' +
      '</div>' +
      '</header>' +
      '<ul class="detail-list">' + detailsHtml + '</ul>' +
      '<p class="language-rule"><strong>Universele taalregel:</strong> Alle gegenereerde output van elke skill is ALTIJD in het NEDERLANDS, ongeacht de taal van de input. Franse, Engelse of andersstalige input levert dus altijd een Nederlandstalig resultaat op.</p>' +
      '<section class="install-block">' +
      '<h3>Installeren in je chatbot</h3>' +
      getInstallTableHtml() +
      '<h4>Gebruik je een coding-agent of CLI?</h4>' +
      '<pre><code>' + escapeHtml(skill.cliCommand) + '</code></pre>' +
      '</section>' +
      '</section>';
  }

  // === Hoofdpagina: ververs skill cards ===
  function initIndexPage() {
    fetchAllSkills().then(function (skills) {
      if (skills.length === 0) return; // Fallback: statische HTML blijft

      // Groepeer per thema
      var byTheme = {};
      skills.forEach(function (skill) {
        if (!byTheme[skill.theme]) byTheme[skill.theme] = [];
        byTheme[skill.theme].push(skill);
      });

      // Vervang elke card-grid inhoud
      Object.keys(byTheme).forEach(function (theme) {
        var section = document.getElementById(theme);
        if (!section) return;
        var grid = section.querySelector('.card-grid');
        if (!grid) return;

        // Maximaal 8 skills per thema op de hoofdpagina (2 rijen van 4);
        // de rest is te zien via de "Alle skills" knop naar de themapagina.
        var html = byTheme[theme].slice(0, 8).map(renderSkillCard).join('');
        grid.innerHTML = html;
      });

      console.log('Skillsmederij: ' + skills.length + ' skills geladen van GitHub');
    }).catch(function (err) {
      console.warn('Skillsmederij: dynamisch laden mislukt, statische fallback actief', err);
    });
  }

  // === Docs pagina: ververs skill details ===
  function initDocsPage(theme) {
    fetchSkillsByTheme(theme).then(function (skills) {
      if (skills.length === 0) return; // Fallback: statische HTML blijft

      var main = document.querySelector('main');
      if (!main) return;

      // Vind alle bestaande docs-skill secties en vervang ze
      // Strategie: bouw nieuwe HTML en vervang de sectie voor sectie
      skills.forEach(function (skill) {
        var existing = document.getElementById(skill.name);
        if (existing) {
          var temp = document.createElement('div');
          temp.innerHTML = renderSkillDetail(skill);
          existing.replaceWith(temp.firstChild);
        }
      });

      console.log('Skillsmederij: ' + skills.length + ' skills geladen van GitHub');
    }).catch(function (err) {
      console.warn('Skillsmederij: dynamisch laden mislukt, statische fallback actief', err);
    });
  }

  // === Initialisatie ===
  function init() {
    // Bepaal welke pagina we zijn
    var path = window.location.pathname;
    var page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    if (page === 'index.html' || page === '') {
      initIndexPage();
    } else if (page.indexOf('herschrijven') !== -1) {
      initDocsPage('herschrijven');
    } else if (page.indexOf('samenvatten') !== -1) {
      initDocsPage('samenvatten');
    } else if (page.indexOf('analyseren') !== -1) {
      initDocsPage('analyseren');
    } else if (page.indexOf('presenteren') !== -1) {
      initDocsPage('presenteren');
    }
  }

  // Start na DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
