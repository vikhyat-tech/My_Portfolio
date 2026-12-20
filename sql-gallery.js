(() => {
  const trigger = document.getElementById('openSqlGallery');
  if (!trigger || typeof sqlVisuals === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'sql-gallery-dialog';
  dialog.setAttribute('aria-labelledby', 'sqlGalleryTitle');
  dialog.innerHTML = `
    <div class="sql-gallery-header">
      <div><span class="sql-gallery-kicker">SQL · MariaDB</span><h2 id="sqlGalleryTitle">Project visuals</h2></div>
      <button type="button" class="sql-gallery-close" aria-label="Close visual gallery">×</button>
    </div>
    <div class="sql-gallery-layout">
      <div class="sql-gallery-preview">
        <a id="sqlGalleryImageLink" target="_blank" rel="noopener" aria-label="Open full-size visual">
          <img id="sqlGalleryImage" alt="">
        </a>
        <div class="sql-gallery-controls">
          <button type="button" id="sqlGalleryPrev">Previous</button>
          <span id="sqlGalleryCount" aria-live="polite"></span>
          <button type="button" id="sqlGalleryNext">Next</button>
        </div>
      </div>
      <aside class="sql-gallery-info">
        <h3 id="sqlGalleryName"></h3>
        <p id="sqlGalleryCaption"></p>
        <div id="sqlGalleryMetrics" class="sql-gallery-metrics"></div>
        <h4 id="sqlGalleryHeadline"></h4>
        <p id="sqlGallerySummary"></p>
        <p id="sqlGalleryTakeaway" class="sql-gallery-takeaway"></p><details class="sql-gallery-questions"><summary>Two viewer questions</summary><div id="sqlGalleryQuestions"></div></details>
        <button type="button" id="sqlGalleryAnalyze">Open in insight viewer</button>
      </aside>
    </div>
    <div class="sql-gallery-thumbs" aria-label="Choose a visual"></div>
  `;
  document.body.append(dialog);
  const find = id => dialog.querySelector('#' + id);
  const thumbs = dialog.querySelector('.sql-gallery-thumbs');
  let index = 0;
  let openStudio = false;

  const thumbButtons = sqlVisuals.map((visual, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sql-gallery-thumb';
    button.setAttribute('aria-label', 'Visual ' + visual.file + ': ' + visual.name);
    const image = document.createElement('img');
    image.src = visual.image;
    image.alt = '';
    image.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = String(visual.file).padStart(2, '0');
    button.append(image, caption);
    button.addEventListener('click', () => show(i));
    thumbs.append(button);
    return button;
  });

  function show(next) {
    index = (next + sqlVisuals.length) % sqlVisuals.length;
    const visual = sqlVisuals[index];
    find('sqlGalleryImage').src = visual.image;
    find('sqlGalleryImage').alt = visual.caption;
    find('sqlGalleryImageLink').href = visual.image;
    find('sqlGalleryCount').textContent = (index + 1) + ' / ' + sqlVisuals.length;
    find('sqlGalleryName').textContent = visual.name;
    find('sqlGalleryCaption').textContent = visual.caption;
    find('sqlGalleryHeadline').textContent = visual.headline;
    find('sqlGallerySummary').textContent = visual.summary;
    find('sqlGalleryTakeaway').textContent = visual.takeaway;
    find('sqlGalleryMetrics').replaceChildren(...visual.metrics.map(([value, label]) => {
      const item = document.createElement('span');
      const strong = document.createElement('b');
      strong.textContent = value;
      item.append(strong, document.createTextNode(' ' + label));
      return item;
    }));
    find('sqlGalleryQuestions').replaceChildren(...visual.questions.map(([question, answer]) => {
      const item = document.createElement('p');
      const title = document.createElement('strong');
      title.textContent = question;
      item.append(title, document.createElement('br'), document.createTextNode(answer));
      return item;
    }));
    dialog.querySelector('.sql-gallery-questions').open = false;
    thumbButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  trigger.addEventListener('click', () => {
    openStudio = false;
    show(0);
    dialog.showModal();
    dialog.querySelector('.sql-gallery-close').focus();
  });
  dialog.querySelector('.sql-gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (!openStudio) trigger.focus(); });
  find('sqlGalleryPrev').addEventListener('click', () => show(index - 1));
  find('sqlGalleryNext').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  find('sqlGalleryAnalyze').addEventListener('click', () => {
    openStudio = true;
    setProject('sql', sqlVisuals[index].id);
    dialog.close();
    document.getElementById('aiInsightStudio').scrollIntoView({behavior:'smooth', block:'start'});
  });
})();



