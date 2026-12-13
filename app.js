'use strict'
const $ = selector => document.querySelector(selector)
const $$ = selector => Array.from(document.querySelectorAll(selector))
const main = $('#main'), modal = $('#modal')
const fullName = 'NeuroModulation and Applied Physiology Labs'
const officialLogo = 'atlas-arrowhead'
const asset = path => window.embedded?.[path] || 'assets/' + path
const mark = key => asset('brand/' + key + '.svg')
const art = key => asset('art/' + key + '.webp')
const icon = (name, size = 20) => `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`
const esc = s => String(s).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char])
const matchText = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()
const matches = (s,q) => matchText(q).split(' ').every(w => matchText(s).includes(w))
const pad = n => String(n).padStart(2,'0')
const personPath = p => p.lab ? 'labs/'+p.lab : 'people/'+p.name.toLowerCase().replaceAll(' ','-')
const labName = p => p.name.split(' ').at(-1) + ' Lab'
function labLogo(p, compact=false){
  const path = compact ? 'on-light/'+p.lab+'-symbol' : 'on-dark/'+p.lab
  const src = asset('logos/'+officialLogo+'/'+path+'.svg')
  return `<img class="lab-logo" src="${src}" alt="${compact?'':esc(labName(p))}">${compact?esc(labName(p)):''}`
}
const labs = people.filter(p=>p.lab)
const photo = p => asset('people/' + p.photo.split('.')[0] + '.webp')
const getLab = key => labs.find(p=>p.lab===key)
const getGroup = key => groups.find(g=>g.id===key) || groups.at(-1)
const groupTopics = g => g.id === 'neuroai' ? ['ai','neurotech'] : [g.id]
const publications = [...pubsA,...pubsB,...pubsC].sort((a,b)=> b.year-a.year || b.pmid-a.pmid)
const getPaper = id => publications.find(p=>p.pmid===id)
const articleSearch = p => [p.title,p.authors,p.journal,p.year,p.doi,p.pmid,...p.groups.map(g=>topics[g]),...bibliography[p.pmid].risAuthors, p.groups.includes('stimulation')?'neuromodulation':'', /responsive neurostimulation/i.test(p.title)?'RNS':'', /single pulse/i.test(p.title)?'SPES CCEP':'', /[Nn]europhysiology|electroencephalography/i.test(p.title)?'EEG':''].join(' ')
const external = (url,label,style='textlink') => `<a class="${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon('ArrowUpRight',18)}</a>`
const link = (to,label,style='textlink',arrow='ArrowRight') => `<a href="#${to}" class="${style}">${esc(label)} ${icon(arrow,19)}</a>`
const brand = () => `<a class="brand" href="#home" aria-label="NeuroMAP home"><img width="49" height="38" src="${asset('logos/'+officialLogo+'/on-dark/symbol.svg')}" alt="">NeuroMAP</a>`
const eyebrow = s => `<div class="eyebrow">${esc(s)}</div>`
const path = () => location.hash.slice(1).split('?')[0] || 'home'
const params = () => new URLSearchParams(location.hash.split('?')[1])
const giving = 'https://giving.massgeneral.org/donate?re_fund=208223&is_designation=1&designation=Cash%20Laboratory'
const cashSite = 'https://cashlab.mgh.harvard.edu/'
const training = cashSite+'opportunities-for-students-and-trainees/'
let activeSlide = 0, activeResults = [], previousPage = ''
let logoStyle = officialLogo, logoTone = 'dark'
const routes = {research:'Research',labs:'Labs',people:'People',publications:'Publications',resources:'Resources',contact:'Contact',identities:'Lab logos'}
function header() {
  const nav = Object.entries(routes).slice(0,5).map(([key,label])=>{
    let menu = ''
    if(key==='research') menu = `<a href="#research">All research groups ${icon('ArrowRight',16)}</a><a href="#teams">Collaborative teams</a>${groups.map(g=>`<a href="#research/${g.id}">${esc(g.name)}</a>`).join('')}`
    if(key==='labs') menu = `<a href="#labs">All five labs ${icon('ArrowRight',16)}</a>${labs.map(p=>`<a href="#labs/${p.lab}">${labName(p)}</a>`).join('')}`
    return `<div class="navitem"><a data-page="${key}" href="#${key}">${label}</a>${menu ? `<button class="drop-toggle" aria-label="${label} menu" aria-expanded="false" aria-controls="${key}-links">${icon('ChevronDown',15)}</button><div id="${key}-links" class="drop" hidden>${menu}</div>`:''}</div>`
  }).join('')
  $('#mast').innerHTML = `<div class="container mastInner">${brand()}<nav aria-label="Main navigation" id="navigation">${nav}<a href="#contact" data-page="contact" class="mobile-contact">Contact</a></nav><div class="actions"><button class="search-trigger icon-btn" aria-label="Search site" title="Search (⌘ K)" data-action="search">${icon('Search',21)}</button>${link('contact','Contact','btn outline contact','ArrowUpRight')}<button id="menu" class="icon-btn" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded="false">${icon('Menu',24)}</button></div></div>`
  $('#menu').onclick = e => {
    e.stopPropagation()
    const open = !$('#navigation').classList.contains('expanded')
    closeMenu()
    if(open){
      $('#navigation').classList.add('expanded')
      $('#menu').setAttribute('aria-expanded','true')
      $('#menu').innerHTML=icon('X',24)
    }
  }
  $$('.drop-toggle').forEach(btn=>btn.onclick=()=>{
    const open=btn.getAttribute('aria-expanded')==='false'
    collapse()
    btn.setAttribute('aria-expanded',open)
    btn.nextElementSibling.hidden=!open
  })
}
function collapse(){
  $$('.drop-toggle').forEach(b=>{ b.setAttribute('aria-expanded','false'); b.nextElementSibling.hidden=true })
}
function closeMenu(){
  collapse()
  $('#navigation').classList.remove('expanded')
  $('#menu').setAttribute('aria-expanded','false')
  $('#menu').innerHTML=icon('Menu',24)
}
function footer(){
  $('#footer').innerHTML=`<div class="container">
    <div class="foot-top"><div>${brand()}<p>${esc(fullName)}<br>Boston, Massachusetts</p></div>
    <div><h3>Research</h3><a href="#research">Research groups</a><a href="#teams">Collaborative teams</a><a href="#publications">Publications</a><a href="#resources">Data &amp; code</a></div>
    <div><h3>Our labs</h3>${labs.map(p=>`<a href="#labs/${p.lab}">${labName(p)}</a>`).join('')}</div>
    <div><h3>Connect</h3><a href="#people">Our people</a><a href="#contact">Contact us</a>${external(training,'Training opportunities') }${external(giving,'Support the Cash Lab')}</div></div>
    <div class="foot-bottom"><span>© 2026 NeuroMAP</span><a href="#identities">Lab logos</a><button data-action="top">Back to top ${icon('ArrowUp',16)}</button></div></div>`
}
const slides = [
  ['brain','Human brain networks','A luminous network of fibers tracing the folds of the human brain'],
  ['neuron','Single neurons','Fine branches extending from a cortical neuron'],
  ['probe','Neural interfaces','Illustration of a flexible neural electrode array']
]
function hero(){
  return `<section class="hero"><div class="container stage">
    <div class="hero-copy">
      <div class="eyebrow hero-kicker">${icon('Activity',23)} Human neuroscience <span></span> Boston, MA</div>
      <h1>NeuroModulation<br><i>and</i> Applied<br>Physiology <i>Labs</i></h1>
      <p>We record brain activity and use electrical stimulation to study how human neural networks shape sleep, cognition, and epilepsy.</p>
      <div class="hero-actions">${link('research','Explore research','btn primary')}${link('labs','Meet the labs','btn outline','ArrowUpRight')}</div>
    </div>
    <figure class="exhibit" aria-label="Neuroscience illustrations" aria-roledescription="carousel">
      <div class="artwork">${slides.map(([key,,alt],i)=>`<img alt="${alt}" src="${art(key)}" class="art-${key} ${i===activeSlide?'current':''}" aria-hidden="${i!==activeSlide}" fetchpriority="${i?'low':'high'}">`).join('')}</div>
      <figcaption><div class="fig-title" aria-live="polite"></div><div class="slide-controls"><button class="circle" aria-label="Previous illustration" data-step="-1">${icon('ArrowLeft',18)}</button><button class="circle" aria-label="Next illustration" data-step="1">${icon('ArrowRight',18)}</button></div></figcaption>
    </figure>
  </div></section>`
}
function setSlide(step=0){
  activeSlide=(activeSlide+slides.length+step)%slides.length
  $$('.artwork img').forEach((img,i)=>{img.classList.toggle('current',activeSlide===i);img.setAttribute('aria-hidden',activeSlide!==i)})
  $('.fig-title').innerHTML=`<span>Fig. ${pad(activeSlide+1)}</span><b></b>${slides[activeSlide][1]}`
}
function institutions(){
  return `<section aria-label="Affiliations" class="institutions"><div class="container partners">${[
    ['mgb','Mass General Brigham','https://www.massgeneralbrigham.org/'],
    ['mgh','Massachusetts General Hospital','https://www.massgeneral.org/'],
    ['bwh','Brigham and Women’s Hospital','https://www.brighamandwomens.org/'],
    ['hms','Harvard Medical School','https://hms.harvard.edu/']
  ].map(([code,name,url])=>`<a href="${url}" target="_blank" rel="noopener"><img width="225" height="36" alt="${name}" src="${mark(code+'_logo')}"></a>`).join('')}</div></section>`
}
function sectionHead(title,to,label){
  return `<div class="section-head"><h2>${esc(title)}</h2>${to?link(to,label):''}</div>`
}
function groupGrid(list=groups){
  return `<div class="groups">${list.map(g=>`<a href="#research/${g.id}" class="group-card" style="--tone:${g.color}">
    <div class="card-top"><div class="motif">${icon(g.icon,31)}</div>${icon('ArrowUpRight',23)}</div>
    <h3>${esc(g.name)}</h3><p>${esc(g.focus)}</p></a>`).join('')}</div>`
}
function portrait(p){
  return `<img src="${photo(p)}" loading="lazy" alt="${p.name}" class="portrait" data-person="${p.lab||p.name.split(' ')[0]}">`
}
function labGrid(list=labs){
  return `<div class="lab-grid">${list.map(p=>`<a href="#labs/${p.lab}" class="lab-item"><div class="photo">${portrait(p)}</div><h3>${labLogo(p,true)} ${icon('ArrowUpRight')}</h3><p>${p.name}, ${p.degree}</p></a>`).join('')}</div>`
}
function home(){
  return hero()+institutions()+`<section class="container section">
    ${sectionHead('Research groups','teams','Explore collaborative teams')}
    ${groupGrid()}
    </section><section class="tint"><div class="container section">
    ${sectionHead('Our labs','people','Meet all '+people.length+' people') }${labGrid()}</div></section>
    <section class="container section">${sectionHead('Selected publications','publications','Browse all publications')}
    ${paperList(['42310453','42358667','40404918','39143083'].map(getPaper))}</section>`
}
function intro(title,blurb,category='NeuroMAP',extra=''){
  return `<section class="page-intro"><div class="container">${eyebrow(category)}<h1>${esc(title)}</h1>${blurb?`<p>${esc(blurb)}</p>`:''}${extra}</div></section>`
}
function research(showTeams=false){
  return intro('Research','We work with people undergoing clinical monitoring and neurosurgery to study brain activity at the level of individual neurons, circuits and networks.')+`<div class="container section">
    <div class="switch" aria-label="Research view"><a href="#research" ${!showTeams?'aria-current="page"':''}>Research groups <small>06</small></a><a href="#teams" ${showTeams?'aria-current="page"':''}>Collaborative teams <small>05</small></a></div>
    ${showTeams?teamList(teams):groupGrid()}</div>`
}
function teamList(list){
  return `<div class="team-list">${list.map(t=>`<a href="#teams/${t.id}"><div><h3>${esc(t.name)}</h3><p>${t.labs.map(l=>labName(getLab(l))).join(' · ')}</p></div><p>${esc(t.focus)}</p>${icon('ArrowUpRight',25)}</a>`).join('')}</div>`
}
function tags(keys){
  return `<div class="tags">${keys.map(k=>`<a href="#research/${getGroup(k).id}">${topics[k]}</a>`).join('')}</div>`
}
function researchDetail(item,team){
  const keys=team?item.groups:groupTopics(item)
  const connected=teams.filter(t=>t.groups.some(k=>keys.includes(k)))
  const peopleHere=labs.filter(p=>team?item.labs.includes(p.lab):p.groups.some(g=>keys.includes(g)))
  return `<section class="page-intro detail-intro"><div class="container split"><div>
    ${link(team?'teams':'research',team?'Collaborative teams':'Research groups','back','ArrowLeft')}
    <h1>${esc(item.name)}</h1><p>${esc(item.question||item.focus)}</p></div><img src="${art(item.art)}" alt=""></div></section>
    <div class="container section"><div class="reading"><div><h2>Our approach</h2><p>${esc(item.intro)}</p></div>
    <div>${team?eyebrow('Related groups')+tags(keys):eyebrow('Methods')+'<p>'+esc(item.methods)+'</p>'}</div></div>
    ${sectionHead('Selected reading','publications?topic='+keys[0],'More on '+topics[keys[0]].toLowerCase())}
    ${paperList(item.papers.map(getPaper))}
    ${!team?sectionHead('Collaborative teams','teams','All teams')+teamList(connected):''}
    ${sectionHead(team?'Participating labs':'Related labs','labs','All labs') }${labGrid(peopleHere)}
    </div>`
}
function labsIndex(){
  return intro('Our labs','Five investigator-led labs in Boston bring together clinical neurology, engineering and computational neuroscience.')+
    `<section class="container section lab-directory">${labs.map(p=>`<a href="#labs/${p.lab}">${portrait(p)}<h2>${labLogo(p,true)}</h2><div><strong>${p.name}, ${p.degree}</strong><p>${labFocus[p.lab]}</p></div>${icon('ArrowUpRight',26)}</a>`).join('')}</section>`
}
function profile(p){
  const list=p.lab?publications.filter(paper=>paper.labs.includes(p.lab)):[]
  return `<section class="page-intro"><div class="container profile"><div>
    ${link(p.lab?'labs':'people',p.lab?'All labs':'All people','back','ArrowLeft')}
    <h1>${p.lab?labLogo(p):p.name}</h1>
    ${p.lab?`<h2>${p.name}, ${p.degree}</h2>`:''}
    <div class="role">${[p.lab?'':p.degree,p.role].filter(Boolean).join(' · ')}</div>
    <p>${esc(p.bio)}</p>${tags(p.groups)}</div>${portrait(p)}</div></section>
    <div class="container section">
      ${p.lab?sectionHead('Publications','publications?lab='+p.lab,'All '+list.length+' publications')+paperList(list.slice(0,4))+sectionHead('Collaborative teams','teams','All teams')+teamList(teams.filter(t=>t.labs.includes(p.lab))):''}
      ${!p.lab&&p.groups.length?sectionHead('Related research','research','All groups')+groupGrid(groups.filter(g=>p.groups.some(k=>groupTopics(g).includes(k)))):''}
      ${sectionHead(p.lab?'Other labs':'Principal investigators','people','All people')+labGrid(labs.filter(other=>p!==other))}
    </div>`
}
const searchBox = (id,placeholder) => `<label class="search-box">${icon('Search',20)}<input type="search" id="${id}" placeholder="${placeholder}" aria-label="${placeholder}"></label>`
const select = (id,all,items) => `<label class="pick"><select id="${id}" aria-label="${all}"><option value="">${all}</option>${(Array.isArray(items)?items:Object.entries(items)).map(([key,val])=>`<option value="${key}">${esc(val)}</option>`).join('')}</select>${icon('ChevronDown',17)}</label>`
function peoplePage(){
  return intro('People','Meet the researchers, clinicians, engineers and staff behind NeuroMAP.')+`<div class="container section">
    <div class="filters">${searchBox('people-search','Search by name, role or interest') }${select('interest','All research areas',topics)}${select('role','All roles',{labs:'Principal investigators',others:'Trainees & staff'})}</div>
    <div id="people-count" class="count" role="status"></div><div id="members"></div></div>`
}
function renderPeople(){
  const q=$('#people-search').value, topic=$('#interest').value, role=$('#role').value
  const list=people.filter(p=>matches([p.name,p.degree,p.bio,p.role,...p.groups.map(k=>topics[k])].join(' '),q)&&(!topic||p.groups.includes(topic))&&(!role||(role==='labs')===Boolean(p.lab)))
  $('#people-count').innerText=list.length+' of '+people.length+' people'
  $('#members').innerHTML=list.length?`<div class="members">${list.map(p=>`<a href="#${personPath(p)}"><div class="photo">${portrait(p)}</div><h3>${p.name} ${icon('ArrowUpRight',18)}</h3><p>${p.lab?labName(p)+' · '+p.degree:p.role}</p></a>`).join('')}</div>`:noResults('people')
}

function paperList(items){
  return `<div class="paper-list">${items.map(p=>`<article class="paper">
    <div class="year">${p.year}</div><div class="paper-body">
      <div class="journal">${esc(p.journal)}${p.background?'<span>Background reading</span>':''}</div>
      <h3><a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">${esc(p.title)} ${icon('ArrowUpRight',18)}</a></h3>
      <div class="byline">${esc(p.authors)} <span>·</span> <a href="https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/" target="_blank" rel="noopener">PubMed</a></div>
    </div><button class="cite" data-cite="${p.pmid}" aria-label="Cite ${esc(p.title)}">${icon('Copy',15)} Cite</button>
  </article>`).join('')}</div>`
}
function noResults(type){
  return `<div class="empty"><h3>No matches found</h3><p>Try another name or topic.</p><button class="textlink" data-reset="${type}">Clear filters ${icon('X',17)}</button></div>`
}
function publicationsPage(){
  const years=[...new Set(publications.map(p=>p.year))].map(y=>[String(y),y])
  return intro('Publications','Selected work by our investigators and related studies from other groups. Background reading is labeled separately.')+`<div class="container section library">
    <div class="filters">${searchBox('query','Search titles, authors, journals or DOI') }${select('topic','All research areas',topics)}
    ${select('lab','All investigators',Object.fromEntries(labs.map(p=>[p.lab,p.name])))}
    ${select('year','All years',years)}</div>
    <div class="lib-tools"><span role="status" id="results-count" class="count"></span><button data-reset="papers" class="reset" hidden>Clear filters ${icon('X',15)}</button><button class="textlink" id="export" data-action="export">${icon('Download',17)} Export RIS</button></div>
    <div id="results"></div></div>`
}
function filterPapers(update=true){
  const fields=['query','topic','lab','year'], values=fields.map(k=>$('#'+k).value)
  const [query,topic,lab,year] = values
  if(update){
    const q=new URLSearchParams()
    fields.forEach((k,i)=>{if(values[i])q.set(k,values[i])})
    const addr='#publications'+(q.size?'?'+q:'')
    try{history.replaceState(null,'',addr)}catch{}
  }
  activeResults=publications.filter(p=> (!topic||p.groups.includes(topic)) && (!lab||p.labs.includes(lab)) && (!year||p.year===Number(year)) && matches(articleSearch(p),query))
  $('#results-count').textContent=activeResults.length+' of '+publications.length+' papers'
  $('#export').disabled=!activeResults.length
  $('.reset').hidden=!values.some(Boolean)
  $('#results').innerHTML=activeResults.length?paperList(activeResults):noResults('papers')
}
function citation(p){
  const b=bibliography[p.pmid]
  const issue=b.issue?'('+b.issue+')':''
  return `${b.authors.join(', ')}. ${p.title}. ${p.journal}. ${p.year}${b.volume?';'+b.volume+issue:''}${b.pages?':'+b.pages:''}. doi: ${p.doi}`
}
function ris(list){
  return list.map(p=>{
    const b=bibliography[p.pmid]
    const parts=b.pages.split(/[-–]/,2)
    const pairs=[['TY','JOUR'],['TI',p.title],...b.risAuthors.map(a=>['AU',a]),['JO',p.journal],['PY',p.year],['VL',b.volume],['IS',b.issue],['SP',parts[0]],['EP',parts[1]],['DO',p.doi],['AN',p.pmid],['UR','https://doi.org/'+p.doi],['DB','PubMed']]
    return pairs.filter(([,v])=>v).map(([k,v])=>k+'  - '+v).join('\r\n')+'\r\nER  - \r\n'
  }).join('\r\n')
}
function saveRIS(list){
  const url=URL.createObjectURL(new Blob([ris(list)],{type:'application/x-research-info-systems;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url
  a.download=list.length===1?'NeuroMAP-'+list[0].pmid+'.ris':'NeuroMAP-'+list.length+'-papers.ris'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function dialog(contents,kind){
  closeMenu()
  modal.className=kind
  modal.innerHTML=`<button class="icon-btn close" aria-label="Close dialog" data-action="close">${icon('X',22)}</button>${contents}`
  modal.showModal()
}
function showCitation(p){
  dialog(`<h2 id="dialog-title">Cite this paper</h2>
    <div class="citation">${esc(citation(p))}</div>
    <div class="cite-links">${external('https://doi.org/'+p.doi,'Publisher')}${external('https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/','PubMed')}</div>
    <div class="hero-actions"><button class="btn primary" id="copy">${icon('Copy',17)} Copy citation</button><button class="btn outline" id="one">${icon('Download',17)} Download RIS</button></div>
    <p role="status" id="copy-state"></p>`,'citation-modal')
  $('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(citation(p))
      $('#copy').innerHTML=icon('Check',17)+' Copied'
    }catch{
      const range=document.createRange()
      range.selectNodeContents($('.citation'))
      const sel=window.getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      $('#copy-state').textContent='Citation selected. Press ⌘C or Ctrl+C to copy.'
    }
  }
  $('#one').onclick=()=>saveRIS([p])
}
const resources=[
  ['CLoSES-RT','Software for real-time closed-loop stimulation research in MATLAB and Simulink.','https://github.com/Center-For-Neurotechnology/CLoSES-RT','32882382'],
  ['Cortical Neuropixels','Processing tools for recordings from high-density probes in human cortex.','https://github.com/Center-For-Neurotechnology/CorticalNeuropixelProcessingPipeline','35102333'],
  ['SEEGAtlas','Tools for identifying depth electrodes in clinical imaging.','https://github.com/IbisNeuronav/IbisPluginsExtraSEEG','37201515'],
  ['ALIGNER','Electrode reconstruction and localization for intraoperative recordings.','https://github.com/Center-For-Neurotechnology/BrainInterface3D','42358667'],
  ['DABI stimulation data','Intracranial recordings from single-pulse and train stimulation studies.','https://dabi.loni.usc.edu/dsi/W4SNQ7HR49RL','33940142'],
  ['Cognitive control data','Recordings from a study of closed-loop stimulation during a cognitive task.','https://zenodo.org/records/5083120','34725508']
]
function resourcesPage(){
  return intro('Resources','Find analysis software, datasets and the papers behind them.')+`<div class="container section">
    <div class="resource-list">${resources.map(([title,blurb,url,id])=>`<article><h3>${external(url,title)}</h3><p>${blurb}</p>${external('https://pubmed.ncbi.nlm.nih.gov/'+id+'/','Related paper')}</article>`).join('')}</div>
    ${sectionHead('Research networks')}
    <div class="resources-links">
      ${external('https://www.cntr.mgh.harvard.edu/','Center for Neurotechnology and Neurorecovery')}
      ${external('https://cdac.mgh.harvard.edu/','Clinical Data Animation Center')}
      ${external('https://www.braingate.org/','BrainGate Consortium')}
      ${external(cashSite+'data-and-code/','Cash Lab data and code')}
    </div>
    ${sectionHead('Lab identities','identities','Explore all logos')}
    <a href="#identities" class="preview-logos" aria-label="Explore the NeuroMAP lab logo gallery">${Object.keys(directions).map(k=>`<img src="${mark(k)}" alt="">`).join('')}</a>
  </div>`
}
function contactPage(){
  return intro('Contact','Reach out about research collaborations, training or our published work.')+`<div class="container section contact-grid"><section><h2>Research inquiries</h2>
    <p>For questions about a particular lab, include the investigator’s name and the research topic in your message to Sydney Cash.</p>
    <a class="textlink" href="mailto:scash@mgh.harvard.edu">scash@mgh.harvard.edu ${icon('ArrowUpRight')}</a>
    <h3>Mailing address</h3>
    <address>Sydney S. Cash, MD, PhD<br>Wang Ambulatory Care Center 720<br>Massachusetts General Hospital<br>55 Fruit Street<br>Boston, MA 02114</address>
    ${external(cashSite+'contact/','Lab and mailing addresses')}</section>
    <section><h2>Students &amp; trainees</h2><p>Explore research programs, internships and the kinds of projects students can join at the Cash Lab.</p>${external(training,'Training opportunities')}
    <h3>Patients &amp; families</h3><p>Please keep health information out of research email. For appointments and care, contact the clinical team directly.</p>${external('https://www.massgeneral.org/neurology/treatments-and-services/epilepsy/treatment','Mass General Epilepsy Service')}
    <h3>Support our research</h3>${external(giving,'Give to the Cash Laboratory')}</section></div>`
}
const directions={
  [officialLogo]:'Atlas Arrowhead', 'atlas-arrowhead-custom':'Atlas Arrowhead Custom',
  signal:'Signal', cortex:'Cortex', facet:'Facets',
  bearing:'Bearing', atlas:'Atlas', route:'Route',
  'facets-arrowhead':'Facets Arrowhead'
}
function readLogoSelection(){
  const q=params()
  const design=q.get('design')
  logoStyle=Object.hasOwn(directions,design)?design:officialLogo
  logoTone=q.get('tone')==='light'?'light':'dark'
}
function identityPage(){
  return intro('Lab logos',directions[officialLogo]+' is our official logo. Choose a design and background to download the symbol, wordmark or a logo for an individual lab, group or team.')+
  `<div class="container section logo-gallery">
    <div class="directions" role="group" aria-label="Logo design">${Object.entries(directions).map(([id,label])=>`<button data-design="${id}" aria-pressed="${logoStyle===id}"><img src="${mark(id)}" alt=""><span>${label}</span></button>`).join('')}</div>
    <div class="switch" role="group" aria-label="Logo background">${['dark','light'].map(t=>`<button data-tone="${t}" aria-pressed="${logoTone===t}">On ${t}</button>`).join('')}</div>
    <div class="designs"></div></div>`
}
function showIdentities(){
  $$('[data-design]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.design===logoStyle))
  $$('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tone===logoTone))
  $('.designs').className='designs on-'+logoTone
  const investigators=['Investigator labs',labs.map(p=>[p.lab,labName(p)])]
  const researchGroups=['Research groups',groups.map(g=>[g.id,g.name+' Group'])]
  const families=[
    ['NeuroMAP · '+directions[logoStyle],[['neuromap','NeuroMAP'],['symbol',directions[logoStyle]+' symbol']]],
    ...(logoStyle==='atlas-arrowhead-custom'?[researchGroups,investigators]:[investigators,researchGroups]),
    ['Collaborative teams',teams.map(t=>['team-'+t.id,t.name+' Team'])]
  ]
  $('.designs').innerHTML=families.map(([heading,list],i)=>`<h2>${heading}</h2><div class="identity-grid${i===0?' parent-logos':''}">${list.map(([key,label])=>{
    const file=asset(`logos/${logoStyle}/on-${logoTone}/${key}.svg`)
    const description=key==='symbol'?'Symbol SVG':key==='neuromap'?'Logo SVG':'SVG'
    const prefix=key==='neuromap'?'NeuroMAP':'NeuroMAP-'+key
    return `<a download="${prefix}-${logoStyle}-on-${logoTone}.svg" href="${file}" aria-label="Download ${esc(label)} SVG"><img src="${file}" alt="${esc(label)}"><span>${icon('Download',17)} ${description}</span></a>`
  }).join('')}</div>`).join('')
}
function showSearch(){
  dialog(`<h2 id="dialog-title">Search NeuroMAP</h2>${searchBox('site-query','Search labs, people, topics and papers')}<div id="matches"></div>`,'search-modal')
  const input=$('#site-query')
  const index=[
    ...Object.entries(routes).map(([key,name])=>[name,'Page','#'+key,'']),
    ...groups.map(g=>[g.name,'Research group','#research/'+g.id,g.focus+' '+g.methods]),
    ...teams.map(t=>[t.name,'Team','#teams/'+t.id,t.focus]),
    ...people.map(p=>[p.name+(p.lab?' · '+labName(p):''),'People','#'+personPath(p),p.bio+' '+p.role]),
    ...resources.map(([title,desc,href])=>[title,'Resource',href,desc]),
    ...publications.map(p=>[p.title,p.journal+' · '+p.year,'https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/',articleSearch(p)])
  ]
  function search(){
    const q=input.value.trim()
    const result=q?index.filter(([name,category,,terms])=>matches(name+' '+category+' '+terms,q)):index.slice(0,7)
    $('#matches').innerHTML=`<div class="count" role="status">${q?result.length+' results':'Quick links'}</div>`+(result.length?result.map(([title,cat,url])=>`<a href="${url}" ${url.startsWith('http')?'target="_blank" rel="noopener"':''}><div><small>${esc(cat)}</small>${esc(title)}</div>${icon(url.startsWith('http')?'ArrowUpRight':'ArrowRight',17)}</a>`).join(''):'<p>Try a different name or research topic.</p>')
  }
  input.oninput=search
  input.onkeydown=e=>{ if(e.key==='Enter')$('#matches a')?.click() }
  search()
  input.focus()
}
function render(){
  if(modal.open)modal.close()
  closeMenu()
  const route=path()
  if(route==='main'){main.focus();return}
  const [key,id]=route.split('/')
  let result, title=routes[key]
  activeSlide=0
  if(key==='home')result=home()
  else if(key==='research'||key==='teams'){
    const team=key==='teams'
    const item=(team?teams:groups).find(g=>g.id===id)
    title=item?.name||(team?'Collaborative teams':'Research')
    result=item?researchDetail(item,team):research(team)
  }else if(key==='people'||key==='labs'){
    const p=people.find(person=>personPath(person)===route)
    if(p)title=p.lab?labName(p):p.name
    result=p?profile(p):key==='labs'?labsIndex():peoplePage()
  }else if(key==='publications')result=publicationsPage()
  else if(key==='resources')result=resourcesPage()
  else if(key==='contact')result=contactPage()
  else if(key==='identities'){ readLogoSelection(); result=identityPage() }
  else result=intro('Page not found','', 'NeuroMAP', link('home','Return home'))
  main.innerHTML=result
  document.title=title?title+' | NeuroMAP':'NeuroMAP — '+fullName
  $$('[data-page]').forEach(a=>{
    if(a.dataset.page===(key==='teams'?'research':key))a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  if(key==='home')setSlide()
  if(key==='identities')showIdentities()
  if($('#members')){
    $$('.filters input,.filters select').forEach(el=>el.oninput=renderPeople)
    renderPeople()
  }
  if(key==='publications'){
    $$('.filters input,.filters select').forEach(el=>{
      const initial=params().get(el.id)
      if(initial)el.value=initial
      el.oninput=()=>filterPapers()
    })
    filterPapers(false)
  }
  if(previousPage)main.focus({preventScroll:true})
  previousPage=route
  window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button'), a=e.target.closest('a')
  if(!e.target.closest('.navitem'))collapse()
  if(!e.target.closest('#mast'))closeMenu()
  if(a){
    if(a.hasAttribute('download'))return
    if(modal.open)modal.close()
    closeMenu()
    if(a.getAttribute('href')===location.hash){window.scrollTo(0,0);main.focus({preventScroll:true})}
    if(a.classList.contains('skip')){e.preventDefault();main.focus()}
    return
  }
  if(e.target===modal){
    const box=modal.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close()
  }
  if(!btn)return
  const d=btn.dataset
  if(d.step)setSlide(Number(d.step))
  if(d.cite)showCitation(getPaper(d.cite))
  if(d.action==='top')window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  if(d.action==='search')showSearch()
  if(d.action==='close')modal.close()
  if(d.action==='export')saveRIS(activeResults)
  if(d.reset){
    $$('.filters input,.filters select').forEach(el=>el.value='')
    if(d.reset==='papers')filterPapers()
    else renderPeople()
  }
  if(d.design||d.tone){
    logoStyle=d.design||logoStyle
    logoTone=d.tone||logoTone
    showIdentities()
    // The URL can be shared with the chosen design and background selected.
    const choice=new URLSearchParams({design:logoStyle})
    if(logoTone==='light')choice.set('tone',logoTone)
    try{ history.replaceState(null,'','#identities?'+choice) }catch{}
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    const trigger=$('.drop-toggle[aria-expanded=true]')
    if(trigger){ collapse(); trigger.focus() }
    else if($('#navigation').classList.contains('expanded')){closeMenu();$('#menu').focus()}
  }
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(modal.open)modal.close()
    showSearch()
  }
})
document.addEventListener('focusin',e=>{
  if(!e.target.closest('#mast'))closeMenu()
  else if(!e.target.closest('.navitem')?.querySelector('.drop-toggle[aria-expanded=true]'))collapse()
})
window.addEventListener('hashchange',render)
header()
footer()
render()
