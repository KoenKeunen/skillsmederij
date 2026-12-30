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
    { name: 'formele-brief', path: 'skills/herschrijven/formele-brief/README.md', theme: 'herschrijven' },
    { name: 'brief-inkorten', path: 'skills/samenvatten/brief-inkorten/README.md', theme: 'samenvatten' },
    { name: 'informele-brief', path: 'skills/herschrijven/informele-brief/README.md', theme: 'herschrijven' },
    { name: 'de-professor', path: 'skills/herschrijven/de-professor/README.md', theme: 'herschrijven' },
    { name: 'andere-doelgroep', path: 'skills/herschrijven/andere-doelgroep/README.md', theme: 'herschrijven' },
    { name: 'de-notulist', path: 'skills/schrijven/de-notulist/README.md', theme: 'schrijven' },
    { name: 'betalingsherinnering', path: 'skills/schrijven/betalingsherinnering/README.md', theme: 'schrijven' },
    { name: 'tekst-samenvatten', path: 'skills/samenvatten/tekst-samenvatten/README.md', theme: 'samenvatten' },
    { name: 'jongeren-samenvatting', path: 'skills/samenvatten/jongeren-samenvatting/README.md', theme: 'samenvatten' },
    { name: 'financiele-trends', path: 'skills/analyseren/financiele-trends/README.md', theme: 'analyseren' },
    { name: 'tabel-generator', path: 'skills/analyseren/tabel-generator/README.md', theme: 'analyseren' },
    { name: 'powerpointmaker', path: 'skills/presenteren/powerpointmaker/README.md', theme: 'presenteren' },
    { name: 'de-opfleurder', path: 'skills/presenteren/de-opfleurder/README.md', theme: 'presenteren' },
    { name: 'tweede-versie', path: 'skills/toetsen/tweede-versie/README.md', theme: 'toetsen' },
    { name: 'de-nakijkmodelbouwer', path: 'skills/toetsen/de-nakijkmodelbouwer/README.md', theme: 'toetsen' },
    { name: 'de-toetsmaker', path: 'skills/toetsen/de-toetsmaker/README.md', theme: 'toetsen' },
    { name: 'tekstverklaring-maken', path: 'skills/toetsen/tekstverklaring-maken/README.md', theme: 'toetsen' },
    { name: 'de-toetsanalist', path: 'skills/toetsen/de-toetsanalist/README.md', theme: 'toetsen' }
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

  // === Slider card HTML voor subpagina's ===
  function renderSliderCard(skill) {
    return '<article class="skill-card slider-card">' +
      '<h3>' + escapeHtml(skill.title) + '</h3>' +
      '<p>' + escapeHtml(skill.shortDescription) + '</p>' +
      '<a class="button" href="#' + skill.name + '">Ga naar deze skill</a>' +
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
      '<p class="language-rule">AI maakt altijd fouten. Een skill helpt je om sneller 70-80% van het werk te doen met minder fouten dan met een normale prompt. Jij als expert bent zelf verantwoordelijk voor inhoudelijke redactie en feitencontrole van die overige 20%.</p>' +
      '</section>';
  }

  // === Slidebalk: pijlen, scrollen en state ===
  var sliderUpdate = null;

  function initSlider() {
    var slider = document.querySelector('.skill-slider');
    if (!slider) return;
    var track = slider.querySelector('.slider-track');
    var prev = slider.querySelector('.slider-prev');
    var next = slider.querySelector('.slider-next');
    if (!track || !prev || !next) return;

    function updateArrows() {
      var maxScroll = track.scrollWidth - track.clientWidth;
      var hasOverflow = maxScroll > 4;
      prev.disabled = !hasOverflow || track.scrollLeft <= 4;
      next.disabled = !hasOverflow || track.scrollLeft >= maxScroll - 4;
      prev.style.visibility = hasOverflow ? 'visible' : 'hidden';
      next.style.visibility = hasOverflow ? 'visible' : 'hidden';
    }
    sliderUpdate = updateArrows;

    function scrollAmount() {
      var card = track.querySelector('.slider-card');
      return card ? card.offsetWidth + 16 : track.clientWidth;
    }

    prev.addEventListener('click', function () {
      track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  // === Skill-switcher: toon één skill tegelijk ===
  function initSkillSwitcher() {
    var sections = document.querySelectorAll('.docs-skill');
    if (sections.length === 0) return;

    // Zonder JS blijft alles zichtbaar; met JS tonen we één skill tegelijk.
    document.documentElement.classList.add('js-active');

    function showSkill(name, updateHash) {
      // Verse lookup zodat dit ook na dynamisch verversen werkt
      var sections = document.querySelectorAll('.docs-skill');
      var found = false;
      sections.forEach(function (s) {
        var isActive = s.id === name;
        s.classList.toggle('active', isActive);
        if (isActive) found = true;
      });
      if (!found) return;

      // Markeer de bijbehorende slider-kaart
      document.querySelectorAll('.slider-card').forEach(function (card) {
        var link = card.querySelector('a[href^="#"]');
        card.classList.toggle('active', !!link && link.getAttribute('href') === '#' + name);
      });

      if (updateHash && window.location.hash !== '#' + name) {
        history.pushState(null, '', '#' + name);
      }
    }

    function skillFromHash() {
      var name = window.location.hash.replace('#', '');
      return document.getElementById(name) ? name : null;
    }

    // Klik op een slider-kaart → toon die skill
    var track = document.querySelector('.slider-track');
    if (track) {
      track.addEventListener('click', function (event) {
        var card = event.target.closest('.slider-card');
        if (!card) return;
        var link = card.querySelector('a[href^="#"]');
        if (!link) return;
        event.preventDefault();
        showSkill(link.getAttribute('href').substring(1), true);
      });
    }

    // Terug/vooruit en handmatige hash-wijzigingen
    window.addEventListener('popstate', function () {
      var name = skillFromHash();
      if (name) showSkill(name, false);
    });
    window.addEventListener('hashchange', function () {
      var name = skillFromHash();
      if (name) showSkill(name, false);
    });

    // Start: skill uit de URL, anders de eerste
    var initial = skillFromHash() || (sections[0] && sections[0].id);
    if (initial) showSkill(initial, false);

    // Beschikbaar maken voor verversing na dynamisch laden
    window.skillsmederijShowSkill = showSkill;
  }

  // === Docs pagina: ververs slidebalk en skill details ===
  function initDocsPage(theme) {
    initSlider();
    initSkillSwitcher();
    fetchSkillsByTheme(theme).then(function (skills) {
      if (skills.length === 0) return; // Fallback: statische HTML blijft

      // Ververs de slidebalk-kaarten
      var track = document.querySelector('.slider-track');
      if (track) {
        track.innerHTML = skills.map(renderSliderCard).join('');
      }

      // Vervang de detail-secties
      skills.forEach(function (skill) {
        var existing = document.getElementById(skill.name);
        if (existing) {
          var temp = document.createElement('div');
          temp.innerHTML = renderSkillDetail(skill);
          existing.replaceWith(temp.firstChild);
        }
      });

      if (sliderUpdate) sliderUpdate();

      // Toon na verversing opnieuw de juiste skill (hash of eerste)
      if (window.skillsmederijShowSkill) {
        var hashName = window.location.hash.replace('#', '');
        var target = (hashName && document.getElementById(hashName)) ? hashName : null;
        if (!target) {
          var firstSection = document.querySelector('.docs-skill');
          target = firstSection && firstSection.id;
        }
        if (target) window.skillsmederijShowSkill(target, false);
      }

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

    if (page === 'schrijven.html') {
      initDocsPage('schrijven');
    } else if (page === 'herschrijven.html') {
      initDocsPage('herschrijven');
    } else if (page === 'samenvatten.html') {
      initDocsPage('samenvatten');
    } else if (page === 'analyseren.html') {
      initDocsPage('analyseren');
    } else if (page === 'presenteren.html') {
      initDocsPage('presenteren');
    } else if (page === 'toetsen.html') {
      initDocsPage('toetsen');
    }
  }

  // Start na DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
