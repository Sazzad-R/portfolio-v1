(() => {
  const D = window.PROFILE;
  const app = document.getElementById('app');
  const sections = [['home','Home'],['cv','CV'],['research','Research and Projects'],['experience','Experience'],['writing','Writing'],['gis-lab','GIS Skills'],['activities','Activities'],['contact','Contact']];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let page = 'home', projectSlug = '';

  function readRoute() {
    if(!location.hash.startsWith('#/')) return;
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    page = parts[0] || 'home';
    projectSlug = page === 'project' ? (parts[1] || '') : '';
  }
  const route = name => `#${name === 'home' ? '/home' : `/${name}`}`;
  function nav() {
    return `<nav class="main-nav" aria-label="Main navigation">${sections.map(([id,label]) => `<a href="${route(id)}"${page===id?' class="active" aria-current="page"':''}>${label}</a>`).join('')}</nav>`;
  }
  function header() {
    return `<header class="site-header"><a class="wordmark" href="#/home" aria-label="${esc(D.name)} home"><span class="wordmark-mark">SH</span><span>${esc(D.name)}<small>Geography · Research · Place · People</small></span></a>${nav()}</header>`;
  }
  function footer() {
    return `<footer class="site-footer"><a href="#/home">↑ Back to home</a></footer>`;
  }
  function block(title, body, kicker='') {
    return `<section class="content-section">${kicker?`<p class="eyebrow">${kicker}</p>`:''}<h1>${title}</h1>${body}</section>`;
  }
  function projectList() {
    const filters = ['All', ...D.projectCategories];
    return `<section class="research-directory" aria-label="Research project gallery"><div class="research-filters" role="group" aria-label="Filter projects by category">${filters.map((filter,i)=>`<button type="button" class="research-filter${i===0?' selected':''}" data-filter="${esc(filter)}" aria-pressed="${i===0?'true':'false'}">${esc(filter)}</button>`).join('')}</div><p class="research-filter-status" aria-live="polite">Showing all ${D.projects.length} projects</p><div class="research-gallery">${D.projects.map((p,projectIndex)=>{const href=p.destination||`#/project/${p.slug}`;const action=p.destinationLabel||'View project';const loading=projectIndex<3?'eager':'lazy';const preview=p.preview?.type==='pdf'?`<iframe class="research-card-pdf" src="${esc(p.preview.src)}#toolbar=0&navpanes=0&view=FitH" title="${esc(p.preview.alt)}" loading="${loading}" tabindex="-1" aria-hidden="true"></iframe>`:p.preview?`<img src="${esc(p.preview.src)}" alt="${esc(p.preview.alt)}" loading="${loading}" decoding="async">`:'<span class="research-card-placeholder">Research preview<br>to be added</span>';return `<article class="research-card" data-category="${esc(p.category)}"><a class="research-card-cover" href="${esc(href)}" aria-label="${esc(action)}: ${esc(p.title)}">${preview}<span class="research-view">${esc(action)} <span aria-hidden="true">↗</span></span></a><div class="research-card-body"><p class="research-card-category">${esc(p.category)}</p><h2><a href="${esc(href)}">${esc(p.title)}</a></h2></div></article>`}).join('')}</div></section>`;
  }
  function home() {
    return `<section class="scholar-home"><aside class="profile-rail"><img class="profile-photo" src="${esc(D.profileImage)}" alt="${esc(D.name)}" width="155" height="155"><p class="eyebrow">GEOGRAPHY · BUFFALO</p><h1>${esc(D.name)}</h1><p class="hero-role">${esc(D.affiliation)}</p><a class="rail-link" href="#/cv">Curriculum Vitae <span>↗</span></a><a class="rail-link" href="#/research">Research and Projects <span>↗</span></a><a class="rail-link" href="mailto:${esc(D.emails[0])}">Email <span>↗</span></a><a class="rail-link" href="${esc(D.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a></aside><div class="scholar-intro"><p class="eyebrow">ABOUT</p><p class="lead">${esc(D.bio)}</p><h2>Research interests</h2><ul>${D.interests.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`;
  }
  function cv() {
    return `<div class="cv-layout"><div class="cv-main"><section class="cv-panel"><p class="eyebrow">ACADEMIC BACKGROUND</p>${D.education.map(e=>`<article class="education"><strong>${esc(e.school)}</strong><span>${esc(e.degree)}</span><small>${esc(e.date)}</small></article>`).join('')}</section><section class="cv-panel cv-subsection"><p class="eyebrow">SELECTED RESEARCH PROJECTS</p>${D.projects.filter(p=>p.slug!=='padma-land-change').map(p=>`<p class="cv-project">${esc(p.title)}</p>`).join('')}</section><section class="cv-panel cv-subsection"><p class="eyebrow">WORK EXPERIENCE</p>${D.experience.map(e=>`<article class="cv-experience"><strong>${esc(e.title)}</strong><span>${esc(e.org)}</span><small>${esc(e.date)}</small></article>`).join('')}</section><section class="cv-panel cv-subsection"><p class="eyebrow">METHODS, SOFTWARE & TRAINING</p>${D.skills.map(s=>`<p class="cv-skill"><strong>${esc(s.label)}:</strong> ${esc(s.items)}</p>`).join('')}</section><section class="cv-panel cv-subsection"><p class="eyebrow">SELECTED CERTIFICATES</p><ul class="certificate-list">${D.certificates.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></section><section class="cv-panel cv-subsection"><p class="eyebrow">CONTACT</p><p>${D.emails.map(email=>`<a href="mailto:${esc(email)}">${esc(email)}</a>`).join(' · ')}</p></section></div><aside class="cv-actions"><h2>Curriculum Vitae</h2>${D.cvPdf?`<a class="button" href="${esc(D.cvPdf)}" download>Download CV (PDF)</a>`:`<button class="button" type="button" disabled aria-disabled="true">Download CV (PDF)</button><p class="cv-format-note">The CV PDF file is not available in the project yet.</p>`}</aside></div>`;
  }
  function experience() {
    return `<div class="experience-list">${D.experience.map((e,i)=>{
      const d=e.projectDetails, s=e.studyDetails, f=e.fieldProjectDetails;
      const project=d?`<details class="experience-project"><summary>View project details, maps, and findings</summary><div class="experience-project-content"><header><p class="eyebrow">APPLIED GIS · URBAN PLANNING · BUFFALO</p><h3>${esc(d.title)}</h3><p>${esc(d.intro)}</p><p>${esc(d.context)}</p></header><div class="experience-contributions">${d.contributions.map(c=>`<article><h4>${esc(c.title)}</h4><p>${esc(c.body)}</p></article>`).join('')}</div><p style="display:flex;flex-wrap:wrap;column-gap:.75rem"><a class="button experience-map-link" href="${esc(d.htmlMap)}" target="_blank" rel="noopener noreferrer">Open Urban Planning Map <span aria-hidden="true">↗</span></a> <a class="button experience-map-link" href="${esc(d.publicMap)}" target="_blank" rel="noopener noreferrer">Open public ArcGIS map <span aria-hidden="true">↗</span></a></p></div></details>`:'';
      const study=s?`<details class="experience-project"><summary>${esc(s.heading)}</summary><div class="experience-project-content study-overview">
        <p class="eyebrow">Study area · ${esc(s.title)}, ${esc(s.country)}</p>
        <h3>${esc(s.title)}</h3>
        ${s.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}
        <section class="experience-maps"><h4>Previous studies</h4><div class="experience-paper-list">${s.papers.map(p=>`<a class="experience-paper-link" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer"><strong>${esc(p.label)}</strong><span>Open paper in a new tab <span aria-hidden="true">↗</span></span></a>`).join('')}</div></section></div></details>`:'';
      const field=f?`<details class="experience-project"><summary>Project Details</summary><div class="experience-project-content"><header><p class="eyebrow">COMMUNITY-DRIVEN DEVELOPMENT · BANGLADESH</p><h3>${esc(f.title)}</h3><p><strong>${esc(f.tagline)}</strong></p></header><div class="experience-project-facts"><p><strong>Location</strong><span>${esc(f.location)}</span></p><p><strong>Original project period</strong><span>${esc(f.period)}</span></p><p><strong>Implementing agency</strong><span>${esc(f.agency)}</span></p><p><strong>Funding</strong><span>${esc(f.funding)}</span></p></div><p>${esc(f.overview)}</p><p>${esc(f.context)}</p><p>${esc(f.conclusion)}</p><p><a class="button experience-map-link" href="${esc(f.sourceUrl)}" target="_blank" rel="noopener noreferrer">World Bank <span aria-hidden="true">↗</span></a></p></div></details>`:'';
      return `<article class="experience-item${d||s||f?' has-project-details':''}"><span class="index">${String(i+1).padStart(2,'0')}</span><div><h2>${esc(e.title)}</h2><p class="org">${esc(e.org)}</p><p class="date">${esc(e.date)}</p><p class="description">${esc(e.description)}</p>${e.linksLabel?`<p class="note">${esc(e.linksLabel)}</p>`:''}${project}${study}${field}</div></article>`;
    }).join('')}</div>`;
  }
  function writing() {
    return `<div class="experience-paper-list">
      <a class="experience-paper-link" href="public/docs/writing/GEO559.pdf" target="_blank" rel="noopener noreferrer"><strong>Identifying Spatial and Socio-Economic Drivers and Impact of Gentrification in Buffalo (2016–2024)</strong><span>Open PDF in a new tab <span aria-hidden="true">↗</span></span></a>
      <a class="experience-paper-link" href="public/docs/writing/Final%20Report.pdf" target="_blank" rel="noopener noreferrer"><strong>Spatial Analysis of Air Pollution Disparities Across Three Major Cities in New York State</strong><span>Open PDF in a new tab <span aria-hidden="true">↗</span></span></a>
    </div>`;
  }
  function labs() {
    return `<div class="gis-skills-page"><div class="gis-skills-gallery">${D.gisLabs.map(l=>`<article class="gis-skill-card"><button type="button" class="gis-skill-jump" data-skill-target="skill-${esc(l.slug)}"><span class="gis-skill-image"><img src="${esc(l.image)}" alt="${esc(l.alt)}" loading="lazy" decoding="async"></span><span class="gis-skill-card-content"><strong>${esc(l.title)}</strong><span>${esc(l.teaser)}</span><em>${esc(l.tools.split(' · ')[0])} ↘</em></span></button></article>`).join('')}</div><section class="gis-skill-details"><p class="eyebrow">TOOLS & APPLICATIONS</p><h2>How these tools are used</h2><p class="gis-skills-intro">Each topic connects a set of ArcGIS tools to a spatial-analysis task. These are method summaries, not claims of validated research findings.</p>${D.gisLabs.map(l=>`<article class="gis-skill-detail" id="skill-${esc(l.slug)}"><h3>${esc(l.title)}</h3><p class="gis-skill-tools">${esc(l.tools)}</p><p><strong>Why it matters:</strong> ${esc(l.why)}</p><div class="gis-skill-application"><p><strong>Lab Application:</strong> ${esc(l.application)}</p></div><ul>${l.skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>${l.appUrl?`<p><a class="text-link" href="${esc(l.appUrl)}" target="_blank" rel="noopener noreferrer">Open my Tonawanda Experience Builder application ↗</a></p><p class="gis-app-caveat">The source materials do not confirm whether the application is still operational.</p>`:''}</article>`).join('')}</section><section class="skills"><h2>Methods and tools</h2>${D.skills.map(s=>`<p><strong>${esc(s.label)}:</strong> ${esc(s.items)}</p>`).join('')}</section></div>`;
  }
  function activities() {
    const a=D.activity;
    return `<article class="nongar-page"><section class="nongar-hero"><div class="nongar-hero-copy"><p class="nongar-kicker">${esc(a.affiliation)}</p><h2 class="nongar-wordmark-heading"><span class="visually-hidden">${esc(a.name)}</span><img src="${esc(a.logo)}" alt="${esc(a.name)}" width="144" height="144"></h2><p class="nongar-motto">“${esc(a.motto)}”</p><div class="nongar-role"><span>MY ORGANIZATIONAL ROLE</span><strong>${a.roles.map(esc).join(' <b aria-hidden="true">→</b> ')}</strong></div></div><figure class="nongar-hero-photo"><a href="${esc(a.photos[0].src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(a.photos[0].src)}" alt="${esc(a.photos[0].alt)}" loading="eager" decoding="async"></a><figcaption>${esc(a.photos[0].caption)}</figcaption></figure></section><div class="nongar-stats"><div><strong>${esc(a.established)}</strong><span>Organization founded</span></div><div><strong>Three roles</strong><span>General Member → Executive Committee Member → Assistant General Secretary</span></div><div><strong>${esc(a.charity.amount)}</strong><span>Reported NONGAR charitable contribution</span></div></div><section class="nongar-section nongar-about"><p class="nongar-section-kicker">01 / ORGANIZATION & PURPOSE</p><h3>A Cultural Space Beyond the Classroom</h3><p>${esc(a.purpose)}</p><h4>My Organizational Role</h4><p>${esc(a.roleDescription)}</p></section><section class="nongar-charity"><div><p class="nongar-section-kicker">02 / COMMUNITY ENGAGEMENT</p><h3>${esc(a.charity.name)}</h3><p class="nongar-date">${esc(a.charity.date)}</p><p>${esc(a.charity.description)}</p><a href="${esc(a.charity.url)}" target="_blank" rel="noopener noreferrer">Read the news report ↗</a></div><aside><span>ORGANIZATION-WIDE REPORTED CONTRIBUTION</span><strong>${esc(a.charity.amount)}</strong><small>Collective proceeds raised through tickets and community contributions.</small></aside></section><section class="nongar-section nongar-reflection"><p class="nongar-section-kicker">03 / PERSONAL REFLECTION</p><h3>Collective Culture and Community</h3><p>${esc(a.reflection)}</p></section><section class="nongar-section nongar-gallery-section"><details class="nongar-gallery-disclosure"><summary><span class="nongar-section-kicker">04 / NONGAR PHOTO ARCHIVE</span><span class="nongar-summary-title">Music, members, and shared spaces.</span><span class="nongar-photo-count">${a.photos.length-1} PHOTOS</span></summary><p class="nongar-archive-intro">Selected archive photographs from NONGAR activities and campus life.</p><div class="nongar-gallery">${a.photos.slice(1).map(photo=>`<figure><a href="${esc(photo.src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(photo.caption)}</figcaption></figure>`).join('')}</div></details></section></article>`;
  }
  function contact() {
    return `<div class="contact-card"><p>${esc(D.location)} · ${esc(D.affiliation)}</p><div>${D.emails.map(email=>`<a href="mailto:${esc(email)}">${esc(email)}</a>`).join('')}</div></div>`;
  }
  function projectPage() {
    const p = D.projects.find(x=>x.slug===projectSlug);
    if(!p) return block('Project not found', '<a class="text-link" href="#/research">Back to Research and Projects</a>');
    if(p.details) return detailedProject(p);
    const related=p.destination?`<p class="detail-prose">This project is presented with my related research experience.</p><a class="button" href="${esc(p.destination)}">${esc(p.destinationLabel||'View related experience')}</a>`:'<p class="detail-placeholder">Project details are not available on this site.</p>';
    return `<article class="project-detail"><p class="eyebrow">RESEARCH PROJECT</p><a class="back-link" href="#/research">← Research and Projects</a><h1>${esc(p.title)}</h1>${related}</article>`;
  }
  function detailedProject(p) {
    const d=p.details;
    if(d.padmaShowcase) return `<article class="project-detail research-detail padma-showcase"><p class="eyebrow">REMOTE SENSING · LAND-COVER CHANGE · SPATIAL ANALYSIS</p><a class="back-link" href="#/research">← Research and Projects</a><h1>${esc(p.title)}</h1><p class="showcase-context">${esc(d.academicContext)}</p><p class="project-deck">${esc(d.overview)}</p><section class="showcase-section"><h2>Methods</h2><ul class="showcase-methods">${d.methods.map(method=>{const [label,...rest]=method.split(': ');return `<li><strong>${esc(label)}:</strong> ${esc(rest.join(': '))}</li>`}).join('')}</ul></section><section class="showcase-section"><h2>Key Findings</h2><div class="showcase-findings">${d.findings.map(f=>`<article><strong>${esc(f.value)}</strong><p>${esc(f.text)}</p></article>`).join('')}</div></section><section class="showcase-section padma-map-groups" id="research-maps"><h2>Research Maps and Visualizations</h2>${d.mapGroups.map((group,groupIndex)=>`<section class="padma-map-group"><h3>${esc(group.title)}</h3><div class="showcase-map-grid">${group.maps.map((m,mapIndex)=>{const figureNumber=d.mapGroups.slice(0,groupIndex).reduce((n,g)=>n+g.maps.length,0)+mapIndex+1;return `<figure><a href="${esc(m.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open Figure ${figureNumber}: ${esc(m.title)} at full resolution"><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></a><figcaption><strong>Figure ${figureNumber}.</strong> ${esc(m.title)}</figcaption></figure>`}).join('')}</div></section>`).join('')}</section><p class="showcase-caution">${esc(d.caution)}</p></article>`;
    if(d.vacancyShowcase) return `<article class="project-detail research-detail vacancy-showcase"><p class="eyebrow">BUFFALO URBAN GEOGRAPHY</p><a class="back-link" href="#/research">← Research and Projects</a><h1>${esc(p.title)}</h1><p class="vacancy-subtitle">${esc(d.subtitle)}</p><section class="vacancy-section vacancy-about"><h2>About the Project</h2><p class="vacancy-question">${esc(d.question)}</p><p class="project-deck">${esc(d.overview)}</p></section><section class="vacancy-section vacancy-findings-section"><h2>Key Findings</h2><div class="vacancy-findings">${d.findings.map((f,i)=>`<article${i===0?' class="vacancy-primary-finding"':''}>${f.value?`<strong>${esc(f.value)}</strong>`:''}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`).join('')}</div></section><section class="vacancy-section vacancy-gis"><h2>Exploring Buffalo Through Maps</h2><div class="vacancy-map-grid">${d.maps.map((m,i)=>`<figure><h3>${esc(m.prompt)}</h3><a href="${esc(m.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open Figure ${i+1}: ${esc(m.title)} at full resolution"><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></a><figcaption><strong>${i+1}. ${esc(m.title)}</strong><span>${esc(m.caption)}</span></figcaption></figure>`).join('')}<figure class="vacancy-scatter-figure"><h3>${esc(d.scatter.prompt)}</h3><a href="${esc(d.scatter.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open Figure 4: ${esc(d.scatter.title)} at full resolution"><img src="${esc(d.scatter.src)}" alt="${esc(d.scatter.alt)}" loading="lazy" decoding="async"></a><figcaption><strong>4. ${esc(d.scatter.title)}</strong><span>${esc(d.scatter.caption)}</span></figcaption></figure></div></section><section class="vacancy-section vacancy-conclusion"><h2>What This Study Shows</h2><p>${esc(d.conclusion)}</p><p class="vacancy-caveat">${esc(d.caveat)}</p></section></article>`;
    if(d.showcase) return `<article class="project-detail research-detail gentrification-showcase"><p class="eyebrow">URBAN & SOCIAL GEOGRAPHY · GIS ANALYSIS</p><a class="back-link" href="#/research">← Research and Projects</a><h1>${esc(p.title)}</h1><p class="showcase-context">${esc(d.academicContext)} <span aria-hidden="true">·</span> Buffalo, New York <span aria-hidden="true">·</span> 2016–2024</p><p class="project-deck">${esc(d.overview)}</p><section class="showcase-section"><h2>Methods</h2><ul class="showcase-methods">${d.methods.map(method=>{const [label,...rest]=method.split(': ');return `<li><strong>${esc(label)}:</strong> ${esc(rest.join(': '))}</li>`}).join('')}</ul></section><section class="showcase-section"><h2>Key Findings</h2><div class="showcase-findings">${d.findings.map(f=>`<article><strong>${esc(f.value)}</strong><p>${esc(f.text)}</p></article>`).join('')}</div></section><section class="showcase-section showcase-maps" id="research-maps"><h2>Research Maps</h2><div class="showcase-map-grid">${d.maps.map((m,i)=>`<figure><a href="${esc(m.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open Figure ${i+1}: ${esc(m.title)} at full resolution"><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></a><figcaption><strong>Figure ${i+1}.</strong> ${esc(m.title)}</figcaption></figure>`).join('')}</div></section><p class="showcase-caution">${esc(d.caution)}</p></article>`;
    const modelSummary=d.model?`<div class="model-summary"><span><strong>${esc(d.model.eligibleTracts)}</strong> eligible tracts</span><span><strong>${esc(d.model.predictors)}</strong> regression predictors</span><span><strong>${esc(d.model.rSquared)}</strong> R²</span><span><strong>${esc(d.model.adjustedRSquared)}</strong> adjusted R²</span></div>`:'';
    const resultsTables=d.resultsTables?d.resultsTables.map(t=>`<div class="change-table-wrap"><h3>${esc(t.title)}</h3><p class="table-caption">${esc(t.caption)}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${esc(t.title)} table"><table><thead><tr>${t.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="source-note">${esc(t.footnote)}</p></div>`).join(''):(d.groupedChanges?`<div class="change-table-wrap"><h3>Grouped changes by intensity category</h3><div class="table-scroll" tabindex="0" role="region" aria-label="Grouped changes by intensity category table"><table><thead><tr><th scope="col">Intensity group</th><th scope="col">Home-value change</th><th scope="col">Household-income change</th></tr></thead><tbody>${d.groupedChanges.map(r=>`<tr><th scope="row">${esc(r.group)}</th><td>${esc(r.homeValue)}</td><td>${esc(r.householdIncome)}</td></tr>`).join('')}</tbody></table></div></div>`:'');
    const summaryMetrics=d.summaryMetrics?`<div class="pm-summary-metrics">${d.summaryMetrics.map(m=>`<div><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span>${m.note?`<small>${esc(m.note)}</small>`:''}</div>`).join('')}</div>`:'';
    const modelFigure=d.modelFigure?`<figure class="pm-model-figure"><a href="${esc(d.modelFigure.src)}" target="_blank" rel="noopener"><img src="${esc(d.modelFigure.src)}" alt="${esc(d.modelFigure.alt)}" loading="lazy"></a><figcaption>${esc(d.modelFigure.caption)}</figcaption></figure>`:'';
    const mapExplorer=d.cityMaps?`<div class="pm-map-explorer">
      <div class="pm-map-toolbar" role="group" aria-label="Choose a census tract indicator">
        ${d.cityMaps.indicators.map(([key,label],i)=>`<button type="button" class="pm-map-button${i===0?' is-active':''}" data-indicator="${esc(key)}" aria-pressed="${i===0}">${esc(label)}</button>`).join('')}
      </div>
      <p class="map-intro">Each city has its own legend. The same shade can represent different values across cities.</p>
      ${d.cityMaps.indicators.map(([key,label],i)=>`<div class="city-maps" data-indicator="${esc(key)}" ${i?'hidden':''}>
        ${d.cityMaps.cities.map(([city,name])=>{
          const src=`public/assets/research/ny-air/${city}-${key}.jpg`;
          return `<figure><figcaption>${esc(name)}</figcaption><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(label)} by census tract in ${esc(name)}" loading="lazy"></a></figure>`;
        }).join('')}
      </div>`).join('')}
    </div>`:'';
    const localPatterns=d.localPatterns?`<section class="detail-section muted-panel" id="clusters"><p class="eyebrow">04 · LOCAL SPATIAL PATTERNS</p><h2>${esc(d.localPatterns.title)}</h2><p class="detail-prose">${esc(d.localPatterns.intro)}</p><div class="pm-cluster-metrics">${d.localPatterns.metrics.map(m=>`<div><small>${esc(m.label)}</small><strong>${esc(m.value)}</strong><span>${esc(m.note)}</span></div>`).join('')}</div><div class="pm-lisa-grid">${d.localPatterns.maps.map(m=>`<figure><a href="${esc(m.src)}" target="_blank" rel="noopener"><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy"></a><figcaption><strong>${esc(m.title)}.</strong> ${esc(m.caption)}</figcaption></figure>`).join('')}</div><div class="pm-local-footnote"><strong>Two methodological distinctions</strong><p>${esc(d.localPatterns.interpretation)}</p><p>${esc(d.localPatterns.isolateNote)}</p></div><div class="pm-county-explorer"><div><span class="eyebrow">A CLOSER LOOK</span><h3>${esc(d.localPatterns.countyLabel)}</h3><p>${esc(d.localPatterns.countyIntro)}</p><div class="pm-county-controls" role="group" aria-label="Select a county">${d.localPatterns.counties.map((c,i)=>`<button class="pm-county-button${i===0?' is-active':''}" type="button" data-county="${esc(c.name)}" data-count="${c.count}" data-base="${c.base}" aria-pressed="${i===0?'true':'false'}">${esc(c.buttonLabel||c.name)}</button>`).join('')}</div></div><div class="pm-county-value" aria-live="polite"><small>DUAL-CRITERIA TRACTS · <span class="pm-county-name">${esc(d.localPatterns.counties[0].name)}</span></small><strong class="pm-county-count">${d.localPatterns.counties[0].count}</strong><span>of <b class="pm-county-base">${d.localPatterns.counties[0].base}</b> retained county tracts</span><div class="pm-progress-track" aria-hidden="true"><div class="pm-progress-fill" style="width:${((d.localPatterns.counties[0].count/d.localPatterns.counties[0].base)*100).toFixed(2)}%"></div></div><small>This denominator counts retained study tracts; the bar does not represent population exposure.</small></div></div></section>`:'';
    const nextSteps=d.nextSteps?`<div class="pm-next-steps"><h3>Recommended next analyses</h3><ol>${d.nextSteps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div>`:'';
    const storyNav=d.storyNavigation?d.storyNavigation.map(item=>`<button type="button" data-target="${esc(item.target)}">${esc(item.label)}</button>`).join(''):'';
    const heroFigure=d.heroFigure?`<figure class="project-hero-figure"><img src="${esc(d.heroFigure.src)}" alt="${esc(d.heroFigure.alt)}" loading="lazy" decoding="async"><figcaption>${esc(d.heroFigure.caption)}</figcaption></figure>`:'';
    const storySections=d.storySections?d.storySections.map(section=>`<section class="detail-section" id="${esc(section.id)}"><p class="eyebrow">${esc(section.label)}</p><h2>${esc(section.title)}</h2>${(section.paragraphs||[]).map(paragraph=>`<p class="detail-prose">${esc(paragraph)}</p>`).join('')}${section.figure?`<figure class="story-figure"><img src="${esc(section.figure.src)}" alt="${esc(section.figure.alt)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${esc(section.figure.fallbackSrc)}'"><figcaption>${esc(section.figure.attribution)} <a href="${esc(section.figure.attributionHref)}" target="_blank" rel="noopener noreferrer">Source ↗</a> · <a href="${esc(section.figure.licenseHref)}" target="_blank" rel="noopener noreferrer">License</a>. Documentary context only; not a fieldwork image.</figcaption></figure>`:''}${section.cards?`<div class="story-card-grid">${section.cards.map(card=>`<article class="story-card"><h3>${esc(card.title)}</h3><p>${esc(card.body)}</p>${card.source?`<small>${esc(card.source)}</small>`:''}${card.href?`<a href="${esc(card.href)}" target="_blank" rel="noopener noreferrer">${esc(card.linkLabel||'Read source ↗')}</a>`:''}</article>`).join('')}</div>`:''}${section.links?`<ul class="story-source-links">${section.links.map(link=>`<li><a href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a></li>`).join('')}</ul>`:''}</section>`).join(''):'';
    const discussionSection=d.hideDiscussion?'':`<section class="detail-section" id="limitations"><p class="eyebrow">${d.localPatterns?'06':'05'} · DISCUSSION</p><h2>${esc(d.discussionTitle||'What the findings do — and do not — establish')}</h2><p class="detail-prose">${esc(d.discussion||'The project describes spatial differences in neighborhood conditions and reports associations without establishing causal mechanisms or demonstrating involuntary displacement.')}</p><ul class="limitation-list">${d.limitations.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${nextSteps}${d.conclusion?`<p class="detail-prose"><strong>Conclusion.</strong> ${esc(d.conclusion)}</p>`:''}</section>`;
    return `<article class="project-detail research-detail"><p class="eyebrow">${esc(d.kicker||'URBAN GEOGRAPHY · SPATIAL STATISTICS · RESEARCH')}</p><a class="back-link" href="#/research">← Research and Projects</a><h1>${esc(p.title)}</h1><p class="project-deck">${esc(d.overview)}</p><div class="project-facts"><span><strong>Study period</strong>${esc(d.studyPeriod)}</span><span><strong>Study area</strong>${esc(d.studyArea)}</span><span><strong>Academic context</strong>${esc(d.academicContext)}</span></div>
      ${d.report?`<a class="button" href="${esc(d.report)}" target="_blank" rel="noopener">Read the final paper (PDF) ↗</a>`:''}
      ${heroFigure}${summaryMetrics}<nav class="detail-nav" aria-label="On this project page">${d.storyNavigation?storyNav:`<button type="button" data-target="overview">Overview</button><button type="button" data-target="methods">Methods</button><button type="button" data-target="findings">Findings</button>${d.localPatterns?'<button type="button" data-target="clusters">Local clusters</button>':''}<button type="button" data-target="maps">Maps</button><button type="button" data-target="limitations">Discussion</button>`}</nav>
      <section class="detail-section" id="overview"><p class="eyebrow">01 · OVERVIEW</p><h2>Background</h2><p class="detail-prose">${esc(d.background)}</p><h2>Research questions</h2><ol class="question-list">${d.questions.map(q=>`<li>${esc(q)}</li>`).join('')}</ol><h3>Data sources</h3><ul class="source-list">${d.data.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
      <section class="detail-section muted-panel" id="methods"><p class="eyebrow">02 · METHODS</p><h2>${esc(d.methodsHeading||'From tract-level data to an intensity index')}</h2>${d.equation?`<div class="equation-card"><div class="equation">${esc(d.equation)}</div><p>${esc(d.equationNote)}</p></div>`:''}<div class="method-list">${d.methods.map((m,i)=>`<article><span class="index">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(m.title)}</h3><p>${esc(m.body)}</p></div></article>`).join('')}</div>${modelSummary}${d.tools?`<p class="tools-note"><strong>Tools:</strong> ${esc(d.tools)}</p>`:''}</section>
      <section class="detail-section" id="findings"><div class="findings-heading"><p class="eyebrow">03 · RESULTS</p><h2>${esc(d.findingsHeading||'Selected findings')}<span>.</span></h2></div><div class="finding-grid">${d.findings.map((f,i)=>`<article class="finding-card"><span>${esc(f.label||String(i+1).padStart(2,'0'))}</span><h3>${esc(f.title)}</h3><p>${esc(f.note)}</p></article>`).join('')}</div>${modelFigure}${resultsTables}</section>
      ${localPatterns}
      ${storySections}${d.hideMaps?'':`<section class="detail-section muted-panel" id="maps"><p class="eyebrow">${d.localPatterns?'05':'04'} · CARTOGRAPHY</p><h2>${esc(d.mapsHeading||'Original research maps')}</h2><p class="map-intro">${esc(d.mapsIntro||'Select a map to open the full-size figure. Captions identify the measure or classification shown.')}</p>${mapExplorer}<div class="map-gallery">${(d.maps||[]).map((m,i)=>`<figure><a href="${esc(m.src)}" target="_blank" rel="noopener"><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy"></a><figcaption><strong>Figure ${i+1}. ${esc(m.title)}.</strong>${m.caption?` ${esc(m.caption)}`:''}</figcaption></figure>`).join('')}</div></section>`}
      ${discussionSection}
    </article>`;
  }
  function content() {
    if(page==='home') return home();
    if(page==='project') return projectPage();
    const pages={
      cv:()=>block('Curriculum Vitae',cv(),'ACADEMIC PROFILE'),
      research:()=>block('Research and Projects',projectList(),'SELECTED RESEARCH'),
      experience:()=>block('Work and research experience',experience(),'ACADEMIC & PROFESSIONAL'),
      writing:()=>block('Writing samples',writing(),'DOCUMENTS'),
      'gis-lab':()=>block('GIS Skills',labs(),'CARTOGRAPHY · METHODS · TOOLS'),
      activities:()=>block('Organizational Activities',activities(),'BEYOND THE CLASSROOM'),
      contact:()=>block('Contact',contact(),'GET IN TOUCH')
    };
    return pages[page] ? pages[page]() : home();
  }
  function render() {
    readRoute();
    const title = page==='project' ? (D.projects.find(p=>p.slug===projectSlug)?.title || 'Research project') : (sections.find(s=>s[0]===page)?.[1] || 'Home');
    document.title = `${title} | ${D.name}`;
    const socialTitle=document.querySelector('meta[property="og:title"]');
    if(socialTitle) socialTitle.content=document.title;
    const socialDescription=document.querySelector('meta[property="og:description"]');
    if(socialDescription) socialDescription.content=page==='home'?D.bio:`${title} — ${D.name}, researching human geography, urban change, spatial inequality, and GIS.`;
    app.innerHTML = `<div class="site scholar"><a class="skip-link" href="#main-content">Skip to content</a>${header()}<main class="site-main" id="main-content">${content()}</main>${footer()}</div>`;
    app.querySelectorAll('.gis-skill-jump').forEach(button=>button.addEventListener('click',()=>{
      app.querySelector(`#${button.dataset.skillTarget}`)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    }));
    const cards=[...app.querySelectorAll('.research-card')];
    app.querySelectorAll('.research-filter').forEach(button=>button.addEventListener('click',()=>{
      const category=button.dataset.filter;
      app.querySelectorAll('.research-filter').forEach(filter=>{
        const selected=filter===button;
        filter.classList.toggle('selected',selected);
        filter.setAttribute('aria-pressed',String(selected));
      });
      let count=0;
      cards.forEach(card=>{
        const show=category==='All'||card.dataset.category===category;
        card.hidden=!show;
        if(show)count++;
      });
      const status=app.querySelector('.research-filter-status');
      if(status)status.textContent=category==='All'?`Showing all ${count} projects`:`Showing ${count} ${count===1?'project':'projects'} in ${category}`;
    }));
    app.querySelectorAll('.detail-nav [data-target]').forEach(control=>control.addEventListener('click',()=>{
      app.querySelector(`#${control.dataset.target}`)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    }));
    app.querySelectorAll('.pm-map-button').forEach(button=>button.addEventListener('click',()=>{
      const explorer=button.closest('.pm-map-explorer');
      explorer.querySelectorAll('.pm-map-button').forEach(item=>{
        const active=item===button;
        item.classList.toggle('is-active',active);
        item.setAttribute('aria-pressed',String(active));
      });
      explorer.querySelectorAll('.city-maps').forEach(group=>{
        group.hidden=group.dataset.indicator!==button.dataset.indicator;
      });
    }));
    app.querySelectorAll('.pm-county-button').forEach(button=>button.addEventListener('click',()=>{
      const explorer=button.closest('.pm-county-explorer');
      explorer.querySelectorAll('.pm-county-button').forEach(item=>{
        const active=item===button;
        item.classList.toggle('is-active',active);
        item.setAttribute('aria-pressed',String(active));
      });
      const count=Number(button.dataset.count),base=Number(button.dataset.base);
      explorer.querySelector('.pm-county-name').textContent=button.dataset.county;
      explorer.querySelector('.pm-county-count').textContent=String(count);
      explorer.querySelector('.pm-county-base').textContent=String(base);
      explorer.querySelector('.pm-progress-fill').style.width=`${((count/base)*100).toFixed(2)}%`;
    }));
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#/'))render();});
  render();
})();
