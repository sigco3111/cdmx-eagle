import {moves,places,practice,exploration} from './flight-lessons.js'
const $=id=>document.getElementById(id)
const put=(el,value)=>{if(el.textContent!==value)el.textContent=value}
const tabs=['moves','places','classic','skill','controls']
const touchLabel={E:'터크',W:'밀기',S:'당기기',Z:'포커스',Shift:'스킴',J:'낚아채기',B:'뒤보기',R:'재시도',Space:'날갯짓','←':'왼쪽','→':'오른쪽'}
const inputKey={E:'tuck',Z:'focus',Shift:'stoop',J:'snatch',Space:'soar'}
function firstKeys(m){
  if(m.ridge)return 'E W'
  if(m.fishing)return 'Shift J'
  if(m.flock)return 'Shift'
  if(m.boat!=null||m.homeward)return 'J'
  if(m.side)return (m.dry?'E':'Shift')+(m.side>0?' →':' ←')
  return m.rooms||m.cliff||m.arcade||m.threads?'E':''
}

export function flightGuide(nav,city,coarse,pads){
  let touch=coarse
  let storage
  try{storage=localStorage}catch{}
  const log=exploration(storage,city)
  const pages=[moves,places],root=$('pauseScreen'),list=$('destinations')
  const buttons=tabs.map($),overlays=$('hud')
  const panel=$('lesson'),badges=$('lessonKeys'),name=$('lessonName'),note=$('lessonNote'),position=$('lessonCount')
  const routeButtons=[...document.querySelectorAll('[data-route]')]
  const timed=[buttons[2].onclick,buttons[3].onclick]
  const memory=[0,0]
  let page=0,keyString='',active=null,shown=false
  const entries=pages.map((group,section)=>group.map((m,i)=>{
    const b=document.createElement('button')
    b.dataset.start=m.id
    b.className='destination'
    b.innerHTML='<i></i><b></b><small></small><span aria-hidden="true"></span>'
    b.children[0].textContent=String(i+1).padStart(2,'0')
    b.children[1].textContent=m.name
    b.children[2].textContent=m.action
    b.setAttribute('aria-describedby','placeTip')
    list.append(b)
    b.onpointerenter=e=>{if(e.pointerType!=='touch')select(section,i)}
    b.onfocus=()=>select(section,i)
    return b
  }))
  function select(section,i){
    if(section!==page)return
    const m=pages[section][i]
    memory[page]=i
    for(const [k,b] of entries[section].entries())b.classList.toggle('selected',k===i)
    put($('placeName'),m.name)
    put($('placeTip'),touch&&m.reverse?'첫 방 안에서 터크에서 포커스로 미세요. 창턱 바로 바깥에서 기울이세요. 170°에서 스틱을 가운데로 두고 터크로 다시 미세요.':m.tip)
    const keys=firstKeys(m)
    put($('startKeys'),keys?'길게 '+keys.split(' ').map(x=>pads?.keys?.[x]||(touch?touchLabel[x]:x)).join(' + '):'자유 비행')
    nav.preview(m.id,m.rooms)
  }
  function open(i){
    page=i
    root.dataset.list=tabs[i]
    for(const [j,b] of buttons.entries())b.setAttribute('aria-pressed',String(j===i))
    const free=i<2
    $('guide').hidden=i===4
    $('flightControls').hidden=i!==4
    list.hidden=$('placeInfo').hidden=!free
    $('routeList').hidden=$('preview').hidden=$('legend').hidden=free||i===4
    $('tally').hidden=free||i===4
    $('placeRecord').hidden=!free
    if(free){
      for(const [k,group] of entries.entries())for(const [j,b] of group.entries()){
        b.hidden=k!==i
        const a=pages[k][j]
        const won=log.won.has(a.id)
        b.classList.toggle('won',won)
        b.lastElementChild.textContent=won?'✓':'›'
      }
      select(i,memory[i])
      put($('placeScore'),i===0?moves.filter(q=>log.won.has(q.id)).length+' / '+moves.length+' complete':log.visited.size+' / '+log.count+' houses')
    }else if(i<4)timed[i-2]()
    list.scrollTop=$('routeList').scrollTop=0
    const selected=(free?list:$('routeList')).querySelector('.selected:not([hidden])')
    if(selected&&i!==4)reveal(selected)
  }
  function reveal(b){
    const parent=b.parentElement,dy=b.getBoundingClientRect().top-parent.getBoundingClientRect().top
    if(dy<1)parent.scrollTop+=dy-3
    else if(dy+b.offsetHeight>=parent.clientHeight)parent.scrollTop+=dy+b.offsetHeight-parent.clientHeight+3
  }
  function highlight(row){
    row?.focus({preventScroll:true})
    if(row)reveal(row)
  }
  for(const [i,b] of buttons.entries())b.onclick=()=>open(i)
  function arrows(code){
    if(code==='ArrowRight'||code==='ArrowLeft'){
      open((page+(code==='ArrowLeft'?-1:1)+tabs.length)%tabs.length)
      highlightCurrent()
      return
    }
    if(page===4){$('flightControls').scrollTop+=code==='ArrowUp'?-92:92;return}
    if(page>=2){nav.trials.select(code);return}
    const a=entries[page],at=a.indexOf(document.activeElement)
    const i=at<0?memory[page]:(at+(code==='ArrowUp'?-1:1)+a.length)%a.length
    highlight(a[i])
  }
  function start(id){
    if(id>=0){
      const m=moves.findIndex(q=>q.id===id),p=places.findIndex(q=>q.id===id)
      if(m>=0){page=0;memory[0]=m}
      if(p>=0){page=1;memory[1]=p}
    }
    active=log.start(id)
    visible(false)
    return active
  }
  function visible(v){
    if(shown===v)return
    shown=v
    panel.hidden=!v
    overlays.classList.toggle('learning',v)
  }
  function keys(labels,input){
    if(keyString!==labels){
      keyString=labels
      badges.replaceChildren()
      for(const k of labels.split(' '))if(k){
        const badge=document.createElement('kbd')
        badge.textContent=pads?.keys?.[k]||(touch?touchLabel[k]||k:k)
        badge.dataset.key=k
        badges.append(badge)
      }
    }
    for(const badge of badges.children){
      const k=badge.dataset.key
      badge.classList.toggle('down',!!(k==='→'?input.steer>.5:k==='←'?input.steer<-.5:k==='S'?input.vertical>.3:k==='W'?input.vertical<-.3:input[inputKey[k]]))
    }
  }
  function update(s,input,live,ready,look){
    if(!live){visible(false);return}
    const q=log.step(s,input,ready)
    visible(!!q&&!look)
    if(!q||look)return
    const extra=q.done&&(active.boat!=null||active.relay||active.lake&&s.snatches)
    const boat=q.done&&active.lake&&!extra&&(s.target||s.prospect||s.elapsed-q.at>.63)
    const end=extra||q.done
    const title=end?(extra&&active.lake?'호수 출구  ·  배 낚아채기':active.name+'  ·  완료'):active.name
    put(name,title)
    put(position,q.done?'✓':q.miss?'':q.n+' / '+q.total)
    let help=q.miss?q.action:extra?'길게 눌러 뒤 보기':boat?'지나가는 배에서 낚아채기':q.done?touch?'가이드를 열어 다른 비행':'다음 비행을 해 보세요':q.action
    if(touch&&(active.reverse||active.cross||active.flock&&q.key?.startsWith('E'))){
      if(q.key==='E Z'&&!input.focus)help='터크에서 포커스로 미세요'
      if(q.action==='턴과 포커스를 놓으세요')help='가운데로 두고 터크로 다시 미세요'
    }
    if(touch&&(active.burst||active.relay)&&q.key?.includes('Space'))help='속도를 위해 날갯짓으로 미세요'
    if(touch&&active.homeward&&q.key==='Shift Space')help='스킴에서 날갯짓으로 미세요'
    if(touch&&(active.homeward||active.low||active.flock)&&q.key==='E Space')help='터크에서 날갯짓으로 미세요'
    if(touch&&(active.turn||active.flock&&q.key?.startsWith('Shift'))){
      if(q.key==='Shift Z →'&&!input.focus)help='스킴에서 포커스로 미세요'
      if(q.key==='Shift Z ←'&&!input.focus)help='포커스로 밀고 왼쪽으로 기울이세요'
      if(q.action==='턴과 포커스를 놓으세요')help='가운데로 두고 스킴으로 다시 미세요'
    }
    if(touch&&active.side&&q.key?.includes('Space'))help='날갯짓으로 밀고 '+(q.key.endsWith('←')?'왼쪽':'오른쪽')+'으로 기울이세요'
    put(note,help)
    keys(q.miss?'R':extra?'B':boat?'J':q.done?touch?'':'N':touch&&q.key?.includes('Space')?'Space':touch&&q.key?.startsWith('E Z ')?q.key.slice(-1):q.key||'',input)
    const mode=q.miss?'miss':q.done?'done':ready?'ready':q.tone||'run'
    if(panel.dataset.mode!==mode)panel.dataset.mode=mode
    const i=q.done?1:q.miss?0:(q.n+.12)/q.total
    const bar='scaleX('+i+')'
    if($('lessonBar').style.transform!==bar)$('lessonBar').style.transform=bar
  }
  function highlightCurrent(){
    if(page===4)buttons[4].focus()
    else highlight(page<2?entries[page][memory[page]]:routeButtons.find(q=>q.classList.contains('selected')&&!q.hidden))
  }
  function selectCurrent(){
    if(page<2)entries[page][memory[page]].click()
    else if(page===4)$('resume').click()
    else routeButtons.find(q=>q.classList.contains('selected')&&!q.hidden)?.click()
  }
  function inputDevice(){
    touch=!pads?.keys&&coarse
    keyString=null
    if(!root.hidden)open(page)
  }
  return {menu(){open(page)},arrows,start,update,log,inputDevice,selectCurrent,highlightCurrent,
    get timed(){return page===2||page===3},
    get next(){if(!log.complete)return -1;return practice[(practice.indexOf(active)+1)%practice.length].id}}
}
