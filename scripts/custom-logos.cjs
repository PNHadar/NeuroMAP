// Regenerate the Atlas Arrowhead Custom gallery and compact lab symbols.
// Uses only Node.js and the approved Atlas Arrowhead SVGs in this repository.
const fs = require('node:fs')
const path = require('node:path')
const assets = path.join(__dirname, '..', 'assets')
const family = 'atlas-arrowhead-custom'
const read = file => fs.readFileSync(path.join(assets,file), 'utf8')
const write = (file,svg) => fs.writeFileSync(path.join(assets,file),svg.trim()+'\n')
const line = (d,width=2.35) => `<path stroke-width="${width}" d="${d}"/>`
const solid = d => `<path fill="currentColor" stroke="none" fill-rule="evenodd" d="${d}"/>`
const dot = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`
const ring = (x,y,r,w=2) => `<circle cx="${x}" cy="${y}" r="${r}" stroke-width="${w}"/>`
const nodes = (points,r) => points.map(([x,y])=>dot(x,y,r)).join('')
const wave = y => `M-10 ${y} q2.5 -3.8 5 0 t5 0 t5 0 t5 0`
const chip = '<rect x="-7" y="-7" width="14" height="14" rx="3" stroke-width="2.3"/>'
const moon = solid('M2 -10 A10 10 0 1 0 10 3 A8.4 8.4 0 0 1 2 -10Z')
const bolt = solid('M4.4 -11.6 -9 1.9Q-9.8 3.3 -8 3.3H-1.8L-4.3 11Q-4.5 12.7 -3 11.3L9 -1.7Q10.4 -3.4 8.6 -3.4H2L5.7 -11Q6.2 -13 4.4 -11.6Z')
const cell = (x,y,r) => ring(x,y,r,1.9)+dot(x,y,r*.41)
// Each motif is centered on a 24-unit field. The pointer and contours stay fixed.
const designs = {
  neuromap: ['a location pin',solid('M0 11.5C-2 10 -8.6 2 -8.6 -3A8.6 8.6 0 1 1 8.6 -3C8.6 2 2 10 0 11.5ZM-3.6 -3A3.6 3.6 0 1 0 3.6 -3A3.6 3.6 0 1 0 -3.6 -3Z')],
  stimulation: ['a stimulation pulse',bolt,'#b799ff','#7040cf'],
  epilepsy: ['a spike and slow wave',line('M-11 1H-8L-6 -2L-4 3L-1 -10L1 9C3 -5 6 -5 8 1H11',2.15),'#6ebfff','#005db1'],
  cancer: ['a cluster of cells',cell(-4.6,2.2,5.3)+cell(2.5,-6,3.6)+cell(6.3,5.6,3.9),'#ff9076','#c34829'],
  sleep: ['a crescent moon',moon+dot(5.5,-4.2,1.9),'#5addcc','#00776b'],
  cognition: ['a network of connected nodes',line('M-8 -3L0 -8L8 -1L3 8L-6 6ZM-8 -3L3 8M-6 6L8 -1',1.75)+nodes([[-8,-3],[0,-8],[8,-1],[3,8],[-6,6]],2.6),'#ffc165','#a96600'],
  neuroai: ['a microchip',chip+line('M-3 -7V-10M3 -7V-10M-3 7V10M3 7V10M-7 -3H-10M-7 3H-10M7 -3H10M7 3H10')+solid('M-3 -3H3V3H-3Z'),'#e8a0ff','#9b35af'],
  cash: ['brain rhythms',line(wave(-6)+wave(0)+wave(6),2.4)],
  paulk: ['a multichannel electrode array',nodes([-7,0,7].flatMap(x=>[-7,0,7].map(y=>[x,y])),2.5)],
  salami: ['a propagating signal',dot(-7,4,3)+line('M-6 -3A8 8 0 0 1 1 5M-6 -9A14 14 0 0 1 7 5',2.7)],
  zelmann: ['a feedback loop',line('M7 -5A9 9 0 1 0 8.7 2M7 -10V-4H1',2.5)+dot(0,0,3.1)],
  hadar: ['a targeted stimulation pulse',ring(0,0,10,2.2)+'<g transform="scale(.56)">'+bolt+'</g>'],
  'team-epilepsy-neuromodulation': ['a biphasic stimulation waveform',line('M-11 0H-6V-8H0V8H6V0H11',2.6),'#6ebfff','#005db1'],
  'team-cognition-sleep': ['a moon over a sleep rhythm','<g transform="translate(-1 -4) scale(.69)">'+moon+'</g>'+line(wave(7),2.4),'#5addcc','#00776b'],
  'team-neurotechnology': ['electrode contacts and circuit traces',line('M-8 -6V0L-3 5V9M0 -1V1L3 4V9M8 -7V9',2)+nodes([[-8,-7],[0,-3],[8,-7]],2.8),'#88d8ff','#00799a'],
  'team-cancer-neuroscience': ['a cell at the margin of a tumor',cell(-3,-1,7.4)+line('M1 -10Q9 -9 9 -2T3 9',2.2)+dot(4,-1,2.6),'#ff9076','#c34829'],
  'team-ai-neurology': ['a layered neural network',line('M-9 -5L0 -8L8 0L0 8L-9 5L0 0L-9 -5M0 0H8',1.8)+nodes([[-9,-5],[-9,5],[0,-8],[0,0],[0,8],[8,0]],2.4),'#e8a0ff','#9b35af']
}
const labs = ['cash','paulk','salami','zelmann','hadar']
function makeMark(template,key,tone){
  const [description,shape,dark,light] = designs[key]
  const color = template.match(/id="bearing-arrow" fill="(#[0-9a-f]+)"/)[1]
  const ink = (tone==='dark'?dark:light) || color
  const outline = template.match(/<path fill="[^"]+" fill-rule="evenodd" mask="url\(#atlas-clearance\)" d="[^"]+"\/>/)[0]
  const pointer = template.match(/<path transform="[^"]+" d="([^"]+)" id="bearing-arrow"/)[1]
  const arrow = `<path transform="translate(498 -110) scale(.605)" d="${pointer}"`
  const label='Atlas Arrowhead Custom — topographic brain with '+description+' and a northeast arrow'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1236 1074" role="img" aria-label="${label}">`+
    '<title>NeuroMAP '+label+'</title>'+
    '<defs><mask id="atlas-clearance" maskUnits="userSpaceOnUse" x="0" y="0" width="1236" height="1074">'+
    '<rect width="1236" height="1074" fill="white"/><ellipse cx="457" cy="448" rx="265" ry="247" fill="black"/>'+
    '<path d="M590 286H800L813 374H590Z" fill="black"/>'+
    arrow+' stroke="black" stroke-width="105" stroke-linejoin="round" fill="black"/></mask></defs>'+
    outline+`<g transform="translate(457 448) scale(18)" color="${ink}" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">${shape}</g>`+
    arrow+` id="bearing-arrow" fill="${color}"/></svg>`
}
write('brand/'+family+'.svg',makeMark(read('brand/atlas-arrowhead.svg'),'neuromap','display'))
for(const tone of ['light','dark']){
  const base='logos/atlas-arrowhead/on-'+tone+'/'
  const dest='logos/'+family+'/on-'+tone+'/'
  fs.mkdirSync(path.join(assets,dest),{recursive:true})
  for(const key of Object.keys(designs)){
    const template=read(base+key+'.svg')
    const mark=makeMark(template,key,tone)
    const insert=mark.replace('<svg ','<svg x="16" y="20" width="120" height="110" ')
    const logo=template.replace(/<\/title><svg [\s\S]*?<\/svg>/,()=>'</title>'+insert)
    if(logo===template)throw Error('Missing mark in '+key)
    write(dest+key+'.svg',logo)
    if(key==='neuromap')write(dest+'symbol.svg',mark)
    if(tone==='light' && labs.includes(key)){
      const symbol=template.match(/<\/title>(<svg .*?<\/svg>)/s)[1].replace(/^<svg .*?xmlns=/,'<svg xmlns=')
      const title=template.match(/<title>.*?<\/title>/)[0].replace('</title>',' Atlas Arrowhead symbol</title>')
      write(base+key+'-symbol.svg',symbol.replace('<defs>',title+'<defs>'))
    }
  }
}
