// Only the rings and flight guide read these positions. No steering,
// contact or animation code uses a route, even to line up the turns.
const canal=[5.03,8.8,271,.019,24]
const market=[-35.65,3.85,234,0,21]
const alley=[13.3,3.66,252,0,22]
const tree=[10.84,7.4,255,-.009,22]
// The free market line sights through the dyers' shop. The rooftop
// challenge needs a view of the entire rise, clear of its lintel.
// Aim past the tree trunk to leave the wing in the hanging net.
const rooftops=[-34.28,...market.slice(1)]
const linen=[9.66,...tree.slice(1)]
const potters=[-225.30808,3.61,-315.89698,-1.93405,19]
const flowers=[-210.18713,3.61,-305.03938,-1.1171,19]
const bowls=[-179.85466,3.66,-474.31477,1.5458,21]
const rolls=[-3.92338,3.66,231.51266,1.5458,21]
export const launches={canal,market,alley,tree,potters,flowers,bowls,rolls}

const {atan2,cos,sin,hypot,abs}=Math
const wrap=a=>atan2(sin(a),cos(a))
const direction=(x,z)=>atan2(x,-z)

// The gate plane bisects the two legs, even at a hairpin with unequal
// approach and exit lengths. Use that same plane for both art and time.
export function course(data){
  const gates=data.gates.map(([x,y,z,radius=data.radius],i,a)=>{
    const prev=a[i-1]||data.start
    const bearing=direction(x-prev[0],z-prev[2])
    const next=a[i+1]
    const change=next?wrap(direction(next[0]-x,next[2]-z)-bearing):0
    const heading=bearing+change/2
    return {x,y,z,radius,heading,nx:sin(heading),nz:-cos(heading)}
  })
  return {...data,gates}
}
const bow=[4.4,1.67,237,3.02]
const rapids=[-5.1,2.65,373,0,25]
// The fourth ring leaves its lower arc in the channel for the low
// line under the deck. Both courses share the opening six reversals.
const currents=[[3.93,1.48,341.5,3.64],[-5.82,2.36,317.1,3.94],[3.81,1.61,293.4,3.56],
  [-5.73,3.89,269.9,4.67],[3.74,1.36,246.7,3.77],[-5.34,2.24,223.75,4.13]]
const bend=[bow,[3.8,1.84,202,4.43],[22,1.66,181.3,4.79],[68,1.62,180,4.97],[125,1.62,180,4.58]]
export const courses=[
  {key:'bows',title:'카누 뛰어넘기',start:canal,plunge:true,par:6.25,
    gates:[bow,[3.8,1.85,205,3.27],[3,1,168,3.42],[2.5,.98,133,3.45]],
    skill:'완벽한 뛰어넘기',feat:'perfect',help:'뱃머리 신호가 금색이 되면 Space를 탭하세요.',touch:'뱃머리 신호가 금색이 되면 날갯짓을 탭하세요.',tip:'뱃머리까지 스킴'},
  {key:'quay',title:'부두',start:alley,plunge:true,par:5.93,
    gates:[[13.3,3,231,1.87],[13.4,2.8,195,2.01],[13.5,3.2,165,1.81],[13.6,3,129,2.12]],
    skill:'3번 터크로 통과',feat:'tucks',help:'틈을 지나는 동안 E를 유지하세요. Shift로 스킴하세요.',touch:'터크와 스킴을 유지하세요.',tip:'터크 유지'},
  {key:'canopy',title:'잎과 아마포',start:linen,plunge:true,par:3.93,
    gates:[[11,3.19,230,2.31],[11,3.2,201,2.2],[11,3.28,175,2.25]],
    skill:'잎과 그물 스치기',feat:'net',help:'잎 사이로 날개 끝이 펴지게 두세요.',tip:'날개 펴기'},
  {key:'corner',title:'오른쪽 둑',start:canal,plunge:true,par:11.3,
    gates:[...bend,[160,1.3,180,4.81]],turns:[[1,1]],
    skill:'100m 연속 스킴',feat:'hundred',help:'Shift를 유지하세요. 게이트 2에서 오른쪽으로 기울이세요. 운하가 곧아지면 놓으세요.',touch:'스킴을 유지하세요. 게이트 2에서 오른쪽으로 도세요.',tip:'게이트 2에서 우회전'},
  {key:'porter',title:'시장 지붕',start:rooftops,plunge:true,par:12.73,
    gates:[[-35.6,3.29,212,2.6],[-35.6,5.6,172,3.52],[-35.6,9.4,127,4.24],[-35.6,5.68,95,4.67],
      [-35.5,32.6,58,6.4],[-35.5,3.6,6,4.65]],
    skill:'저공 회복',feat:'pull',help:'짐꾼들 위를 지나세요. 신전 반대편을 스킴하며 내려가세요.',tip:'거리 위로'},
  {key:'reed',title:'뜬 정원',start:[-565,6,343,0,25],plunge:true,par:10.33,
    gates:[[-565,1.54,308,3.66],[-565,1.13,253,3.3],[-565,1.28,196,3.82],[-565,9.18,157,4.89],[-565,3.2,128,4.17]],
    skill:'다리 2개와 나뭇잎',feat:'garden',help:'두 교량 아래와 나무 사이를 스킴하세요.',tip:'낮게 스킴'},
  {key:'water',title:'수로',start:[0,12,471,0],plunge:true,par:15.27,radius:4.6,
    gates:[[0,3.75,422],[0,3.1,352],[0,2.5,287],[0,3,217],[0,2,158]],
    skill:'220m 연속 스킴',feat:'long',help:'다리 사이를 낮게 지나세요. 마지막 카누를 위해 뛰어넘기를 아끼세요.',tip:'낮게 유지'},
  {key:'twin',version:2,title:'신전 오르기',start:[0,10,137,0,24],plunge:true,par:18.76,
    gates:[[0,3.6,87,5.66],[0,4.8,40,6.1],[0,33,0,9],[0,66.5,-48,9],[0,61,-72,10],[0,7,-135,7.66],[-2,2,-220,6.32]],
    skill:'시속 120km로 급강하',feat:'speed',help:'게이트 2에서 S와 Space. 둘 다 놓고 게이트 4에서 Shift를 유지하세요.',touch:'게이트 2에서 날갯짓으로 상승. 게이트 4에서 스킴.',tip:'게이트 2에서 상승',climb:[1,3]},
  {key:'sky',title:'섬 가로질러',start:[43,27,475,0],par:44,radius:12,
    gates:[[40,22,414],[6,17,345],[-61,22,295],[-138,27,283],[-194,17,240],[-204,23,163],[-163,24,92],
      [-92,32,51],[0,42,40],[82,38,60],[141,27,136]],
    skill:'4m 이내 중심 5개',feat:'centres',help:'짧은 조향 탭을 쓰고 날갯짓 몇 번으로 고도를 유지하세요.',tip:'고도 유지'},
  {key:'loop',title:'네 모퉁이',start:canal,plunge:true,par:36.92,radius:4.93,
    gates:[...bend,[164,1.58,180],[180,2,206],[180,1.8,270],[180,1.6,311],[154,2,329],[88,1,329],[19,1.14,329],
      [0,1.4,301,6.4],[0,1.6,245,6.54],[0,1.7,190,6.46],[0,1.4,133,6.35]],
    turns:[[1,1],[5,2],[8,3],[11,4]],
    skill:'4,000점 연결',feat:'points',help:'오른쪽으로 네 번 도세요. 스킴을 유지해 라인을 이어가세요.',tip:'게이트 2에서 우회전'},

  // Short flights in the second part of the guide. The opening prompt
  // lets the pilot settle on the controls before the city clock starts.
  {key:'under',title:'용골 아래',start:canal,plunge:true,par:5.44,
    gates:[[4.64,4.55,251.7,2.87],[4.23,-2.79,227.5,2.08],[3.8,5.25,204.3,4.06],
      [3.29,8.38,174.3,4.13],[2.81,7.06,149.75,4.16]],
    skill:'카누 아래 완벽한 돌파',feat:'keel',
    opening:['F를 눌러 잠수','잠수를 눌러 시작'],
    help:'F를 유지하세요. 돌파 표시가 금색이 되면 F를 놓고 Space를 탭하세요. 높은 게이트를 활공해 지나세요.',
    touch:'잠수를 유지하세요. 돌파 표시가 금색이 되면 놓고 날갯짓을 탭하세요. 높은 게이트를 활공해 지나세요.'},
  {key:'loom',title:'섬세한 손길',start:potters,plunge:true,par:4.22,
    gates:[[-203.8,2.59,-307.7,1.6],[-190.48,3.07,-302.65,1.64],
      [-177.23,6.26,-297.4,3.19],[-164,12.46,-292.05,3.39]],
    skill:'꽃과 옷감, 깨진 항아리 없이',feat:'petals',
    opening:['Shift + W + E 유지','스킴 + 터크 + 하강'],
    help:'Shift, W, E를 유지하세요. 꽃이 날 때 W와 E를 놓으세요. 옷감을 지나는 동안 Shift를 유지하세요.',
    touch:'스킴과 터크로 아래로 드래그하세요. 꽃이 날 때 스틱을 놓고 터크를 해제하세요. 스킴은 유지하세요.'},
  {key:'baskets',title:'꽃 다이브',start:flowers,plunge:true,par:5.67,
    gates:[[-190.1,2.09,-314.89,1.68],[-181.25,2.29,-319.55,1.92],[-162.7,-2.12,-329.26,2.07],
      [-147.1,4.36,-337.39,3.41],[-128.8,5.72,-347.03,3.01]],
    skill:'항아리를 깨고 1.7m 잠수',feat:'clay',
    opening:['Shift + W 유지','스킴 + 하강'],
    help:'내내 Shift를 유지하세요. W로 게이트 1까지 하강하세요. 게이트 2에서 3까지 F를 유지한 뒤 떠오르세요.',
    touch:'내내 스킴을 유지하세요. 게이트 1까지 아래로 드래그하세요. 게이트 2에서 3까지 잠수를 유지한 뒤 떠오르세요.'},
  {key:'rapids',title:'운하 슬라롬',start:rapids,plunge:true,par:8.29,slalom:1,
    gates:currents,
    skill:'낮은 직조 3회',feat:'weave',
    opening:['Shift · D로 오른쪽으로','스킴 · 오른쪽으로 드래그'],
    help:'Shift를 유지하세요. D로 시작해 화살표마다 A와 D를 바꾸세요. 게이트 전에 기울이세요.',
    touch:'스킴을 유지하고 오른쪽 끝까지 드래그하세요. 화살표마다 게이트 전에 방향을 바꾸세요.'},
  {key:'lane',title:'직조공 골목',start:[-384.91,3.688,250.73,Math.PI/2,26],plunge:true,
    par:4.21,slalom:-1,axis:-Math.PI/2,fold:true,
    gates:[[-403.41,2.61,253.43,1.88],[-421.91,2.72,250.73,1.96],[-440.41,3.17,253.43,2.03],
      [-458.91,2.82,250.73,2.09],[-477.41,2.71,253.43,2.11]],
    skill:'터크 직조 3회',feat:'fold',
    opening:['Shift + E · A로 왼쪽 시작','스킴에서 위로 밀기 · 왼쪽으로 드래그'],
    help:'Shift와 E를 유지하세요. A로 시작해 화살표에서 D와 A를 바꾸세요. 각 게이트 전에요.',
    touch:'스킴을 유지하고 위로 밀어 터크하세요. 그대로 유지하고, 다른 엄지로 왼쪽 끝까지 드래그한 뒤 화살표마다 바꾸세요.'},
  {key:'wakes',title:'물살 가로지르기',start:rapids,plunge:true,par:13.26,slalom:1,crossing:currents.length,
    gates:[...currents,[-4.41,-2.16,196.8,2.49],[-4.43,-1.97,182.74,2.69],
      [-4.37,6.09,159.4,4.37],[-4.28,5.69,141.7,4.18],[-4.23,4.48,121.15,3.65]],
    skill:'직조 3회와 카누 아래 잠수',feat:'wakes',
    opening:['Shift · D로 오른쪽으로','스킴 · 오른쪽으로 드래그'],
    help:'스킴하며 화살표를 따르세요. 신호에 D를 놓으세요. Shift를 F로 바꾸고 Space를 탭하세요. 돌파 후 E로 터크하세요.',
    touch:'스킴하며 화살표를 따르세요. 신호에 스틱을 가운데로 놓으세요. 스킴을 잠수로 바꾸고 날갯짓을 탭하세요. 돌파 후 터크하세요.'},
  {key:'return',title:'뱃머리 돌기',start:canal,plunge:true,par:5.42,
    gates:[bow,[4.12,2.37,223,2.47],[4.48,1.43,210.08,3.24],[-7.83,3.66,210.32,3.59],
      [-5.53,3.46,223.9,4.03],[-4.91,1.97,236.8,3.93]],
    skill:'카누를 넘고 파워 턴',feat:'return',
    opening:['Shift 유지 · Q + Space + ← 준비','스킴 · 강한 왼쪽 준비'],
    help:'Shift를 유지하세요. 화살표에서 Q + Space + ←로 바꾸세요. 스킴 복귀 신호까지 셋 모두 유지하세요.',
    touch:'스킴을 유지하세요. 화살표에서 왼쪽으로 세게 드래그하고 제동에서 날갯짓으로 미세요. 신호에 두 엄지를 떼고 스킴을 유지하세요.'},
  {key:'sprint',title:'물수제비',start:[-650,3.72,329,-Math.PI/2,22.6],plunge:true,par:10.27,
    gates:[[-628,1.12,329,2.13],[-600,1.03,329,2.42],[-553,1.18,329,2.33],
      [-516,1.06,329,2.22],[-481,1.3,329,2.41],[-456,1.12,329,2.25],
      [-430.7,-1.58,329,1.47],[-406,7.17,329,3.3]],
    skill:'완벽한 건너뛰기 3회와 깨끗한 돌파',feat:'sprint',
    opening:['Shift 유지 · Space 준비','스킴 유지 · 날갯짓 준비'],
    help:'Shift를 유지하세요. 건너뛰기 신호마다 Space를 탭하고 마지막 다리에서 F로 바꾸세요. F를 놓고 Space를 탭해 솟아 나가세요.',
    touch:'스킴을 유지하세요. 건너뛰기 신호마다 날갯짓으로 밀었다 돌아오세요. 마지막 다리에서 잠수로 바꾸세요. 놓고 날갯짓을 탭하세요.'},
  {key:'curl',title:'용골 턴',start:[7.46,8.8,274.2,.019,24],plunge:true,par:5.47,
    gates:[[7.17,5.08,257.8,3.41],[.84,-2.57,237.82,2.84],[-4.47,-1.65,248,3.19],
      [-4.43,4.96,259.8,3.47],[-4.31,7.23,273.4,3.81],[-4.15,1.86,292.12,3.59],[-4.1,2.71,309,3.82]],
    skill:'카누 아래에서 역회전',feat:'curl',
    opening:['F 유지 · A 준비','잠수 유지 · 왼쪽 준비'],
    help:'F를 유지하세요. 화살표에서 A도 함께 누르세요. 둘 다 놓고 신호에 Space를 탭하세요. 물에서 빠져나올 때 Shift를 유지하세요.',
    touch:'잠수를 유지하세요. 화살표에서 왼쪽으로 세게 드래그하세요. 두 엄지를 떼고 신호에 날갯짓을 탭하세요. 물에서 빠져나올 때 스킴을 유지하세요.'}
].map(course)

// Score the body centre when the swept flight actually passes through
// the opening. A fast approach, reversal or parallel pass cannot skip it.
const side=(g,p)=>(p.x-g.x)*g.nx+(p.z-g.z)*g.nz
export function passage(g,a,b){
  const start=side(g,a),end=side(g,b)
  if(start>=0||end<0)return null
  const fraction=-start/(end-start)
  const x=a.x+(b.x-a.x)*fraction-g.x,y=a.y+(b.y-a.y)*fraction-g.y,z=a.z+(b.z-a.z)*fraction-g.z
  const radius=hypot(x,y,z)
  return {radius,fraction,hit:radius<=g.radius+1e-6}
}

function feat(s,r){
  const count=kind=>s.line.counts[kind]||0
  switch(r.course.feat){
    case 'perfect':return s.moments.some(e=>e.kind==='vault'&&e.precise)
    case 'tucks':return s.moments.filter(e=>e.kind==='thread'&&e.manual).length>=3
    case 'net':return s.moments.some(e=>e.kind==='leaves')&&s.moments.some(e=>e.net)
    case 'hundred':return s.bestSkim>=100
    case 'long':return s.bestSkim>=220
    case 'pull':return count('swoop')>0
    case 'garden':return count('span')>=2&&s.moments.some(e=>e.kind==='leaves')
    case 'speed':return r.dive*3.6>=120
    case 'centres':return r.centres>=5
    case 'points':return s.line.best>=4000
    case 'keel':return s.moments.some(e=>e.kind==='breach'&&e.craft!=null&&e.clean&&e.precise)
    case 'petals':return !s.shards&&s.moments.some(e=>e.kind==='pluck'&&e.site!=null)&&
      s.moments.some(e=>e.kind==='cloth'&&e.site!=null)
    case 'clay':return s.shards>0&&s.moments.some(e=>e.kind==='breach'&&e.clean&&e.deepest>=1.7)
    case 'weave':return count('weave')>=3
    case 'wakes':return count('weave')>=3&&count('keel')>0
    case 'fold':return s.moments.filter(e=>e.kind==='weave'&&e.manual).length>=3
    case 'return':return count('vault')>0&&count('hairpin')>0
    case 'curl':return s.moments.some(e=>e.kind==='breach'&&e.clean&&e.reverse&&e.craft!=null&&e.precise)
    case 'line':return 2*r.passes.filter(p=>p.radius<=.5*r.course.gates[p.index].radius).length>=r.course.gates.length
    case 'sprint':return s.moments.filter(e=>e.kind==='skip'&&e.precise).length>=3&&
      s.moments.some(e=>e.kind==='breach'&&e.clean&&e.deepest>=1.3)
    default:return false
  }
}

export function attempt(course,s){
  const time=s.raceTime??s.elapsed
  return {course,index:0,centres:0,dive:0,passes:[],source:s.line,
    at:time,from:{x:s.p.x,y:s.p.y,z:s.p.z},behind:false,started:s.elapsed,
    sample:s.elapsed,interval:0,pace:1}
}

export function advance(r,s){
  if(!r||r.finish||r.source!==s.line)return
  const gate=r.course.gates[r.index],time=s.raceTime??s.elapsed
  const cross=passage(gate,r.from,s.p)
  const prev=r.at
  // The guide needs both the player's time to act and the distance
  // travelled during it. They decouple while Focus is held.
  if(time>prev){
    const dt=time-prev
    r.interval=r.interval ? .8*r.interval+.2*dt : dt
    r.pace=Math.min(1,Math.max(.25,(s.elapsed-r.sample)/dt))
    r.sample=s.elapsed
  }
  r.at=time;r.from.x=s.p.x;r.from.y=s.p.y;r.from.z=s.p.z
  if(s.vy< -8)r.dive=Math.max(r.dive,s.speed)
  if(!cross?.hit){
    if(cross)r.behind=true
    if(r.behind&&side(gate,s.p)<-.1)r.behind=false
    return
  }
  const split=prev+cross.fraction*(time-prev)
  const pass={index:r.index,time:split,radius:cross.radius}
  r.passes.push(pass)
  if(cross.radius<=4)r.centres++
  r.behind=false
  if(++r.index===r.course.gates.length){
    const clean=!s.hitCount&&!s.touches&&!s.wingHits
    const skill=feat(s,r)
    // A race against a replay is judged on the hundredths the pilot
    // sees. Sub-frame differences in the restored wind or crowd must
    // not turn an identical displayed time into a missed feather.
    const par=r.course.par
    const matched=split<=par||(r.course.key==='line'&&(split-par<.0001||split.toFixed(2)===par.toFixed(2)))
    const medals=1|(matched?2:0)|(skill&&clean?4:0)
    r.finish={time:split,medals,clean,skill,splits:r.passes.map(p=>p.time),at:s.elapsed}
  }
  return pass
}

export function record(old,run){
  const faster=!old.time||run.time<old.time
  const best=faster?run:old
  const medals=(old.medals||0)|run.medals
  return {medals,time:best.time,splits:best.splits}
}
