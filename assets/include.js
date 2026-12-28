// Laadt centrale HTML-fragmenten in elementen met een data-include-attribuut.
// Gebruik: <div data-include="assets/installatie-tabel.html"></div>
// Bij mislukken (bijv. openen via file://) verschijnt een fallback met een GitHub-link.
document.querySelectorAll('[data-include]').forEach(async (el) => {
  try {
    const res = await fetch(el.dataset.include);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    el.innerHTML = await res.text();
  } catch (err) {
    el.innerHTML = '<p><em>De installatietabel kon niet worden geladen. Bekijk de instructies op <a href="https://github.com/KoenKeunen/skillsmederij">GitHub</a>.</em></p>';
  }
});
