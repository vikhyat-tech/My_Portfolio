(() => {
  const toggle = document.getElementById('hotspotToggle');
  if (!toggle || typeof insightCatalog === 'undefined') return;

  // Coordinates are percentages of each supplied image, measured from its top-left.
  // Each entry selects a visual and, optionally, one of its analysis lenses.
  const locations = dashboardHotspots;

  const dialog = document.createElement('dialog');
  dialog.className = 'hotspot-dialog';
  dialog.setAttribute('aria-labelledby', 'hotspotTitle');
  dialog.innerHTML = `
    <div class="hotspot-dialog-top">
      <span class="hotspot-dialog-kicker" id="hotspotProject"></span>
      <button type="button" class="hotspot-close" aria-label="Close insight">×</button>
    </div>
    <h2 id="hotspotTitle"></h2>
    <p id="hotspotCaption"></p>
    <div class="hotspot-layout">
    <a class="hotspot-visual-link" id="hotspotVisualLink" target="_blank" rel="noopener"><img id="hotspotVisualImage" alt=""></a>

    <div class="hotspot-insight-body">
    <div class="hotspot-metrics" id="hotspotMetrics"></div>
    <h3 id="hotspotHeadline"></h3>
    <p id="hotspotSummary"></p>
    <p class="hotspot-takeaway" id="hotspotTakeaway"></p>
    <div class="hotspot-question-heading">Two viewer questions</div><div id="hotspotQuestions"></div>
    </div></div>
  `;
  document.body.append(dialog);

  const find = id => dialog.querySelector('#' + id);
  let opener = null;

  function openInsight(project, visual, button, imagePath) {
    opener = button;
    const lens = visual.headline ? visual : (insightCuration.details[visual.id] || visual.lenses[0]);
    find('hotspotProject').textContent = project.name + ' · Visual insight';
    find('hotspotTitle').textContent = visual.name;
    find('hotspotVisualImage').src = imagePath;
    find('hotspotVisualImage').alt = visual.name + ' chart';
    find('hotspotVisualLink').href = imagePath;
    find('hotspotCaption').textContent = visual.caption || '';
    find('hotspotHeadline').textContent = lens.headline;
    find('hotspotSummary').textContent = lens.summary;
    find('hotspotTakeaway').textContent = lens.takeaway;
    find('hotspotMetrics').replaceChildren(...lens.metrics.map(([value,label])=>{
      const metric=document.createElement('div');metric.className='hotspot-metric';
      const number=document.createElement('b');number.textContent=value;
      const caption=document.createElement('span');caption.textContent=label;
      metric.append(number,caption);return metric;
    }));
    find('hotspotQuestions').replaceChildren(...visual.questions.map(([question,answer])=>{
      const item=document.createElement('p');
      const title=document.createElement('strong');title.textContent=question;
      item.append(title,document.createElement('br'),document.createTextNode(answer));return item;
    }));
    dialog.showModal();
    dialog.querySelector('.hotspot-close').focus();
  }
  dialog.querySelector('.hotspot-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    opener?.focus();
    opener = null;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  function setupStudioHotspots(projectId) {
    const root=document.getElementById('studioAllInsights');
    const link=root?.querySelector('.studio-image-link');
    const image=link?.querySelector('img');
    const project=insightCatalog.find(item=>item.id===projectId);
    const entries=locations[projectId];
    const available=Boolean(link && image && project && entries);
    toggle.disabled=!available;
    const help=document.getElementById('hotspotHelp');
    if(!available){help.textContent='Visual Analysis is available for dashboard projects.';return;}
    const stage=document.createElement('div');stage.className='hotspot-stage studio-hotspot-stage';
    const layer=document.createElement('div');layer.className='hotspot-layer';
    layer.hidden=toggle.getAttribute('aria-pressed')!=='true';
    link.before(stage);stage.append(link,layer);
    entries.forEach((entry,index)=>{
      const visual=entry.id ? project.visuals.find(v=>v.id===entry.id) : entry;
      if(!visual)return;
      const marker=document.createElement('button');marker.type='button';marker.className='hotspot-marker';
      marker.style.left=entry.x+'%';marker.style.top=entry.y+'%';
      marker.textContent=String(index+1);marker.title=visual.name;
      marker.setAttribute('aria-label','Open insight: '+visual.name);
      marker.addEventListener('click',()=>openInsight(project,visual,marker,''+projectId+'-'+index+'.png'));
      layer.append(marker);
    });
    help.textContent=layer.hidden?'Turn on Visual Analysis, then click a numbered marker to see its insights.':'Click a numbered marker to see the insight for that visual.';
  }
  document.addEventListener('studio:dashboard',event=>setupStudioHotspots(event.detail.projectId));
  setupStudioHotspots(document.getElementById('studioProject').value);
  toggle.addEventListener('click', () => {
    const enabled = toggle.getAttribute('aria-pressed') !== 'true';
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.querySelector('.hotspot-state').textContent = enabled ? 'On' : 'Off';
    document.querySelectorAll('.hotspot-layer').forEach(layer => { layer.hidden = !enabled; });
    document.getElementById('hotspotHelp').textContent = enabled
      ? 'Click a numbered marker to see the insight for that visual.'
      : 'Turn on Visual Analysis, then click a numbered marker to see its insights.';
  });
})();













