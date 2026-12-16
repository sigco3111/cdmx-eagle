// A change of solar elevation loads a different solution for light
// transport in the streets. Preserve this paused flight in its own tab.
import {sunlight} from './surface-light.js'
const high=sunlight(location.search)[1]>.6
const button=document.getElementById('sunlightShift')
const choice=new URLSearchParams(location.search).get('sun')??(high?'high':'low')
const bar=document.createElement('div')
bar.id='sunStations'
bar.setAttribute('role','group')
bar.setAttribute('aria-label','다른 빛에서 새 비행')
const note=document.createElement('span')
note.textContent='새로운 빛 ↗'
bar.append(note)
for(const [key,title] of [['low','일출'],['high','시장'],['court','광장'],['copal','코팔'],['comal','코말'],['lake','운하'],['bridge','다리']]){
  const target=new URL(location.href)
  target.search=''
  target.hash=''
  target.searchParams.set('sun',key)
  const b=key===(high?'low':'high')?button:document.createElement('button')
  b.type='button'
  b.textContent=title
  b.title=b.textContent+'의 빛에서 새 비행, 새 탭에서 열기'
  b.setAttribute('aria-label',b.title)
  b.setAttribute('aria-pressed',String(choice===key))
  b.onclick=()=>window.open(target.href,'_blank','noopener')
  bar.append(b)
}
document.getElementById('resumeBar').before(bar)
