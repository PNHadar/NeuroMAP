// Run with node scripts/check.cjs. Uses only Node's standard library.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')

process.chdir(path.join(__dirname, '..'))
const files = [...fs.readFileSync('index.html','utf8').matchAll(/<script src="(.*?)"/g)].map(m=>m[1].split('?')[0])
const gallery = {}
const context = vm.createContext({
  document: {
    querySelector: selector => selector==='.designs'?gallery:{},
    querySelectorAll: () => [],
    addEventListener() {}
  },
  location: {hash:''},
  addEventListener(){},
  console, URLSearchParams, assert, fs
})
context.window = context
for(const file of files){
  const code=fs.readFileSync(file,'utf8')
  new vm.Script(code,{filename:file})
  vm.runInContext(code.replace(/\nheader\(\)\nfooter\(\)\nrender\(\)\s*$/, ''),context)
}

function check(){
  assert.equal(new Set(publications.map(p=>p.pmid)).size,publications.length)
  assert.equal(new Set(publications.map(p=>p.doi.toLowerCase())).size,publications.length)
  assert.equal(Object.keys(bibliography).length,publications.length)
  for (const p of publications){
    const meta=bibliography[p.pmid]
    assert.match(p.pmid,/^\d+$/)
    assert.match(p.doi,/^10\.\d{4,9}\/\S+$/)
    assert(meta && meta.risAuthors.length===meta.authors.length && meta.authors.length>0)
    assert(p.groups.every(g=>topics[g]))
    assert.equal(!p.labs.length,Boolean(p.background))
    for(const key of p.labs){
      assert(getLab(key))
      assert(meta.risAuthors.some(name=>name.toLowerCase().startsWith(key+',')))
    }
    assert(!/undefined/.test(citation(p)))
  }
  const file=ris(publications)
  assert.equal(file.match(/^TY  - JOUR/gm).length,publications.length)
  assert.equal(file.match(/^ER  - /gm).length,publications.length)
  assert.equal(file.match(/^AU  - /gm).length,Object.values(bibliography).reduce((n,b)=>n+b.authors.length,0))
  assert(matches(articleSearch(getPaper('39540465')),'RNS Hadar'))
  const paths=new Map([
    ['home',home()],['research',research()],['teams',research(true)],['people',peoplePage()],['labs',labsIndex()],
    ['resources',resourcesPage()],['contact',contactPage()],['identities',identityPage()],['publications',publicationsPage()+paperList(publications)]
  ])
  for(const p of people){
    assert(p.groups.every(k=>topics[k]))
    assert(!paths.has(personPath(p)))
    paths.set(personPath(p),profile(p))
  }
  for(const list of [teams,groups])for(const g of list){
    assert(g.papers.every(getPaper))
    if(list===teams)assert(g.labs.every(getLab))
    paths.set((list===teams?'teams/':'research/')+g.id,researchDetail(g,list===teams))
  }
  assert(paths.get('teams/epilepsy-neuromodulation').includes('href="#labs/hadar"'), 'Missing Hadar Lab on the team page')
  assert(paths.get('labs/hadar').includes('href="#teams/epilepsy-neuromodulation"'), 'Missing Epilepsy & Neuromodulation on the Hadar Lab page')
  for(const [key,html] of paths){
    assert.equal((html.match(/<h1>/g)||[]).length,1,key)
    assert(!html.includes('undefined'),key)
    for(const [,to] of html.matchAll(/href="#([^"?]+)/g))assert(paths.has(to),to)
    for(const [,src] of html.matchAll(/src="([^"]+)"/g))assert(fs.existsSync(src),src)
  }
  const ids=['neuromap','symbol',...labs.map(p=>p.lab),...groups.map(g=>g.id),...teams.map(t=>'team-'+t.id)]
  assert.equal(officialLogo,'atlas-arrowhead')
  assert(brand().includes('assets/logos/atlas-arrowhead/on-dark/symbol.svg'))
  assert(fs.readFileSync('index.html','utf8').includes('rel="icon" href="assets/brand/atlas-arrowhead.svg"'))
  assert(paths.get('identities').includes('Atlas Arrowhead is our official logo.'))
  assert.equal(Object.keys(directions)[0],officialLogo)
  assert.equal(directions.signal,'Signal')
  const custom='atlas-arrowhead-custom'
  assert(directions[custom],'Missing custom Atlas Arrowhead family')
  assert.equal(ids.length,18)
  for(const p of labs){
    const light='<img class="lab-logo" src="assets/logos/'+officialLogo+'/on-light/'+p.lab+'-symbol.svg" alt="">'
    const dark='<img class="lab-logo" src="assets/logos/'+officialLogo+'/on-dark/'+p.lab+'.svg" alt="'+labName(p)+'">'
    for(const key of ['home','labs']){
      const card=paths.get(key).split('href="#labs/'+p.lab+'"')[1]?.split('</a>')[0]
      const title=card?.match(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/)?.[1]
      assert(title?.includes(light),'Missing decorative '+labName(p)+' symbol on '+key)
      assert(title.replace(/<[^>]*>/g,'').includes(labName(p)),'Missing visible '+labName(p)+' on '+key)
    }
    const heading=paths.get(personPath(p)).match(/<h1>([\s\S]*?)<\/h1>/)?.[1]
    assert(heading?.includes(dark),'Missing dark '+labName(p)+' logo in profile heading')
  }
  location.hash='#identities'
  readLogoSelection()
  assert.equal(logoStyle,officialLogo)
  assert.equal(logoTone,'dark')
  for(const name of Object.keys(directions)){
    assert(paths.get('identities').includes('data-design="'+name+'"'))
    assert(paths.get('resources').includes('assets/brand/'+name+'.svg'))
    location.hash='#identities?design='+name+'&tone=light'
    readLogoSelection()
    assert.equal(logoStyle,name)
    assert.equal(logoTone,'light')
  }
  location.hash='#identities?design=unknown'
  readLogoSelection()
  assert.equal(logoStyle,officialLogo)
  assert.equal(logoTone,'dark')
  for(const name of Object.keys(directions))for(const tone of ['dark','light'])for(const key of ids){
    const filename='assets/logos/'+name+'/on-'+tone+'/'+key+'.svg'
    assert(fs.readFileSync(filename,'utf8').includes('<title>NeuroMAP'),filename)
  }
  const bearing=fs.readFileSync('assets/brand/bearing.svg','utf8')
  const pointer=[...bearing.matchAll(/ d="([^"]+)"/g)].at(-1)[1]
  const arrowFill=svg=>svg.match(/id="bearing-arrow" fill="(#[0-9a-f]{6})"/i)?.[1].toLowerCase()
  const labColors={hadar:{light:'#003b82',dark:'#388cff'},salami:{light:'#c82677',dark:'#ff70b9'}}
  for(const name of ['facets-arrowhead','atlas-arrowhead']){
    for(const tone of ['dark','light']){
      const file='assets/logos/'+name+'/on-'+tone+'/symbol.svg'
      const symbol=fs.readFileSync(file,'utf8')
      assert(symbol.includes('d="'+pointer+'"'),file)
      if(name==='atlas-arrowhead') assert(symbol.includes(tone==='dark'?'#4aea93':'#00883f'))
    }
  }
  // Each lab has its own arrow color. The main symbol and all contours stay unchanged.
  for(const tone of ['dark','light']){
    const dir='assets/logos/atlas-arrowhead/on-'+tone+'/'
    const primary=fs.readFileSync(dir+'symbol.svg','utf8')
    const green=arrowFill(primary)
    const colors=new Set([green])
    for(const {lab} of labs){
      const file=dir+lab+'.svg'
      const svg=fs.readFileSync(file,'utf8')
      const color=arrowFill(svg)
      assert(color && !colors.has(color),'Expected a unique arrowhead color in '+file)
      if(labColors[lab])assert.equal(color,labColors[lab][tone],file)
      if(tone==='light'){
        const cardSymbol=fs.readFileSync(dir+lab+'-symbol.svg','utf8')
        assert.equal(arrowFill(cardSymbol),color,'Card color should match '+file)
      }
      colors.add(color)
      assert(svg.includes('d="'+pointer+'"'),file)
      assert(!svg.includes('a green northeast arrow'),file)
    }
  }
  // Compare symbol geometry only. Different names and colors alone must not count as new designs.
  for(const tone of ['dark','light']){
    location.hash='#identities?design='+custom+'&tone='+tone
    readLogoSelection()
    showIdentities()
    const html=document.querySelector('.designs').innerHTML
    const dir='assets/logos/'+custom+'/on-'+tone+'/'
    assert.equal(fs.readdirSync(dir).filter(f=>f.endsWith('.svg')).length,ids.length,dir)
    const marks=new Map()
    for(const key of ids){
      const file=dir+key+'.svg'
      assert(html.includes('href="'+file+'"') && html.includes('src="'+file+'"'),'Missing gallery link or preview for '+file)
      const svg=fs.readFileSync(file,'utf8').split('</svg>')[0]
      assert(arrowFill(svg),'Missing bearing-arrow in '+file)
      assert(svg.includes('d="'+pointer+'"'),file)
      if(labColors[key])assert.equal(arrowFill(svg),labColors[key][tone],file)
      const geometry=[...svg.matchAll(/ (?:d|points|cx|cy|r|rx|ry|x1|x2|y1|y2|transform)="[^"]+"/g)].map(m=>m[0]).join('')
      marks.set(key,geometry)
    }
    assert.equal(marks.get('symbol'),marks.get('neuromap'),dir)
    assert.equal(new Set(marks.values()).size,ids.length-1,'Expected a distinct motif for every lab, group and team in '+dir)
  }
  for(const f of fs.readdirSync('assets/people')){
    const bytes=fs.readFileSync('assets/people/'+f)
    assert(!bytes.includes('EXIF')&&!bytes.includes('XMP '),f)
  }
  console.log('Passed',paths.size,'page checks,',publications.length,'citations,',ids.length*2*Object.keys(directions).length,'logos, and portrait metadata checks.')
}
vm.runInContext('('+check.toString()+')()',context)
