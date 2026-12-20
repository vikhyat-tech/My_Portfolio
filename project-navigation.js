(() => {
  document.querySelectorAll('.project-card').forEach(card => {
    const insightLink = card.querySelector('.project-insight-link');
    if (!insightLink) return;
    card.classList.add('is-navigable');
    card.addEventListener('click', event => {
      if (event.target.closest('.project-insight-link, .screenshot-visual a, button, input, select, textarea, details')) return;
      if (window.getSelection()?.toString()) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      insightLink.click();
    });
  });
})();
