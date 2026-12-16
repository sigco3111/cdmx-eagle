// Read the actual approach and contacts. These goals never drive the
// pilot, run a timer against the player, or change the flight solver.
import {exitCue,liftCue} from './window-stroke.js'
import {skipCall} from './skipping.js'
const {max,min,round,PI}=Math
const branch=(id,name,action,tip,other={})=>({id,name,action,tip,...other})
const house=(id,name,rooms,tip,extra)=>branch(id,name,
  rooms.length===1?'창문 비행':rooms.length+'채 통과',tip,{rooms,...extra})
const quay=(id,name,dry,side,count,tip)=>branch(id,name,
  dry?'파사드 스킴':count>2?'리바운드 연속':'운하 리바운드',tip,{dry,side,count})
const turn='첫 창문은 터크로 통과하세요. 안에서 포커스를 유지하고, 창턱을 지나며 기울이다가 180° 직전에 턴과 포커스를 놓으세요. 계속 웅크린 상태를 유지하세요.'
const strait='터크를 유지하고 먼 출구를 바라보다가 빠져나가며 날개를 펴세요.'
const cloth='시장의 운하 쪽 옆면을 따라 미끄러지듯 가세요. 스치면 차양과 짐이 움직입니다.'
export const moves=[
  house(21,'호수 출구',['maize','hearth','netmakers'],'세 개의 작업장을 터크로 통과하세요. 마지막 창턱을 지나면 날개를 펴고 호수를 스킴하세요.',{lake:true,action:'집에서 물로'}),
  branch(31,'갈대 지붕','3연속 발차기','터크를 유지하고 아래로 향하세요. 발이 닿으면 수평을 잡고 끝부분에서 날갯짓을 탭하세요. 다음 지붕에서 아래로 향하며 차고, 세 번째에서 수평을 잡고 날아오르세요.',{ridge:true}),
  branch(29,'돌 턴','발톱 미끄러지기','터크를 유지하고 틈을 지나세요. 느린 시간 속에서 기울여 벽을 타거나 올라가 계단 위로 솟으세요. 날갯짓을 탭해 밀고 나오세요.',{cliff:true}),
  branch(11,'꽃배','배에서 낚아채기','움직이는 꽃다발에 낚아채기를 유지하세요. 뱃머리를 시야에 두고, 배가 흔들릴 때 뒤를 돌아보세요.',{boat:true}),
  quay(13,'벽 달리기',false,1,2,'스킴하며 오른쪽으로 기울여 부두로 들어가세요. 닿는 순간 날갯짓을 탭하고 왼쪽으로 함께 기울이세요. 반대쪽에서 반복하세요.'),
  {...quay(26,'서쪽 굽이',false,-1,1,'왼쪽 벽을 차고 나오세요. 오른쪽으로 코너를 돌며 포커스를 더하고, 90° 직전에 놓아 다음 운하로 스킴하세요.'),turn:true,action:'리바운드에서 포커스로'},
  house(17,'쌍둥이 창',['shell','jade'],turn,{reverse:1,action:'오른쪽 컷백'}),
  house(12,'갈대 집',['reed-house'],'집 안에서 계속 웅크리세요. 반대편 창턱을 지날 때 날갯짓을 탭해 탁 트인 공중으로 길게 날아가세요.',{burst:true,action:'창문 폭발'}),
  branch(30,'은빛 물결','물고기 잡기','낚아채기를 유지하고 호수를 스킴하세요. 뛰어오르는 물고기를 닿을 거리에 두세요. 발톱이 오므라들면 날갯짓을 탭해 튀어 오르고, 낚아채기를 놓아 보내주세요.',{fishing:true}),
  branch(7,'꽃 부두','시장 낚아채기','낚아채기를 유지해 지나가는 짐에서 꽃을 들어 올리세요. 뒤를 돌아 반응을 보세요.',{boat:false}),
  quay(15,'신전 벽',true,-1,2,'터크하고 돌을 따라 왼쪽으로 기울이세요. 날갯짓을 탭하고 동시에 오른쪽으로 기울여 골목을 가로지르세요.'),
  branch(4,'부두 골목','좁은 틈','처음 두 틈을 터크로 지나세요. 차양 아래로 돌아가거나 지붕 위로 올라가세요.',{threads:2}),
  quay(14,'좁은 수로',false,-1,4,'스킴하며 왼쪽으로 기울이세요. 계속 스킴하세요. 날갯짓을 탭하고 각 벽에서 함께 방향을 바꿔 네 번 튕기세요.'),
  house(25,'귀가',['netmakers','hearth','maize'],'카누에서 꽃을 낚아채세요. 호수를 낮게 건너뛰며 지나고, 터크하며 날갯짓을 탭해 첫 창문으로 올라가세요.',{homeward:true,action:'꽃 물수제비'}),
  house(1,'시장 창문',['dyers','spinners'],'두 작업장을 터크로 통과하세요. 두 번째 집을 지나 운하를 따라 포커스로 왼쪽 턴을 해 보세요.'),
  house(22,'옥 뜰',['jade','shell'],turn,{reverse:-1,action:'왼쪽 컷백'}),
  house(27,'염색공 수로',['dyers','spinners'],'웅크린 채 포커스를 두 번 쓰세요. 두 집을 오른쪽으로 돌고, 먼 창턱에서 왼쪽으로 꺾어 다음 운하를 스킴하세요.',{cross:true,action:'두 개의 운하'}),
  house(28,'서쪽 호수',['netmakers','hearth','maize'],'물새 뒤로 스킴하며 올라가세요. 포커스로 물가를 따라 왼쪽으로 돌고, 터크하고 오른쪽으로 도세요. 날갯짓을 탭해 창문에 닿으세요.',{flock:true,action:'호수 슬라롬'}),
  house(23,'꽃 질주',['maize','hearth','netmakers'],'각 먼 창문으로 날갯짓을 몰아넣으세요. 세 개 모두 웅크리고 지나고, 호수를 스킴하고, 한 번의 깨끗한 질주로 배에서 꽃을 낚아채세요.',{relay:true,action:'전체 연속'})
]
export const places=[
  branch(33,'북쪽 운하','지나가는 카누','수면 높이에서 뱃사공을 스쳐 지나세요. 부드럽게 왼쪽으로 기울여 부두의 돌 가장자리를 따라가세요.'),
  branch(32,'갈대 배','뱃머리 파도','짐 실은 카누와 정면으로 마주치세요. 난간 위로 올라가거나 낮게 스킴해 선체를 가르세요.'),
  branch(34,'어망','선착가','왼쪽 둑에 붙어 마른 그물 옆 버드나무 가지 아래로 스킴하세요.'),
  branch(35,'대광장','공중에서','쌍둥이 신전을 향해 날다가 중앙 계단으로 급강하하세요.'),
  branch(36,'행렬','군중 속','깃발을 따라 대로를 지나세요. 계단 아래에서 왼쪽이나 오른쪽으로 도세요.'),
  branch(37,'신전 계단','계단 위로','신전을 나와 급강하하세요. 군중 위에서 수평을 잡고 둥근 신전을 돌아나가세요.'),
  house(16,'세 개의 작업장',['netmakers','hearth','maize'],'호수 위로 터크하세요. 날갯짓을 한 번 탭해 첫 창턱까지 올라가세요. 세 작업장 모두 웅크리고 지나세요.',{low:true}),
  house(18,'카카오 집',['gardens','cacao'],'정원에서 일직선의 두 집을 터크로 통과하세요.'),
  house(19,'바구니 장인',['baskets'],strait),
  house(20,'종이 장인',['paper'],'운하 위로 진입해 가장 낮은 천장 아래를 빠져나가세요. 천을 지나는 동안 웅크리세요.'),
  branch(24,'채색 기둥','열주랑','기둥과 채색 문 사이를 터크로 지나세요. 아케이드 끝까지 날아 광장 위로 빠져나오세요.',{arcade:'rainwalk',bays:12}),
  branch(0,'대운하','배 충돌','출발부터 스킴을 유지해 카누를 가르세요. 재시도에서는 뱃머리 직전에 날갯짓을 탭해 넘어가세요.'),
  branch(2,'신전','고공 비행','피라미드 위로 고도를 올리세요. 시장을 향해 급강하해 속도를 호수까지 이어가세요.'),
  branch(3,'치남파','탁 트인 물','정원 사이를 날아가세요. 물에 자국이 남을 만큼 가까이요.'),
  branch(5,'나뭇가지 위','수관','운하 위로 드리운 잎을 스치고 다리 아래로 급강하하세요.'),
  branch(6,'도공 거리','거리 비행','움직이는 짐 위로 낮게 나세요. 날개로 바구니를 스치고 뒤를 보세요.'),
  branch(8,'그릇 나르는 사람들','거리 비행','짐꾼들의 어깨 바로 위를 지나며 길을 비키는 모습을 보세요.'),
  branch(9,'옷감 나르는 사람들','거리 비행',cloth),
  branch(10,'서쪽 지붕','고공 비행','지붕에서 좁은 거리로 뛰어들거나 뜰 위를 활공하세요.')
]
export const directory=[...moves,...places]
export const practice=directory.filter(q=>q.ridge||q.rooms||q.cliff||q.fishing||q.side||q.arcade||q.threads||q.boat!=null)
const cue=(key,action,n,total=1,tone='')=>({key,action,n,total,tone})
const finished=action=>({done:true,action})
const missed=reason=>({miss:true,action:reason})
export function readMove(m,s,input={},ready=false){
  if(!m)return
  const n=s.windowCount||0
  const now=s.elapsed
  if(m.cliff){
    if(s.pushCount)return finished('돌 턴')
    if(!ready&&(s.hitCount||s.wingHits))return missed('계단이 시야를 채울 때 기울이세요')
    if(ready||s.p?.x< -55.6)return cue('E','계단을 향해 터크',0,3)
    if(s.wallChoice)return s.wallChoice.up?cue('S','계단 위로',2,3,'live'):
      cue('← →','방향을 고르거나 올라가세요',1,3,'live')
    if(s.wall||s.lastPress)return cue('E Space','돌을 차고 나가세요',2,3,'live')
    if(now>2.96)return missed('돌을 잡은 채 날갯짓을 탭하세요')
    return cue('E ←','왼쪽으로 기울여 벽면을 잡으세요',1,3,'live')
  }
  if(!ready&&(s.wingHits||s.hitCount||s.touches))return missed('깨끗하게 통과해 보세요')
  if(m.ridge){
    const jumps=(s.moments||[]).filter(e=>e.kind==='push'&&e.feet&&e.roof)
    const n=jumps.length
    if(n>=3)return finished('3연속 지붕 발차기')
    const rail=s.slide?.roof&&s.slide
    if(!n){
      if(!rail)return now>1.41?missed('첫 지붕으로 내려가세요'):cue('E W','짚 위로 발을 내리세요',0,3)
      if(input.vertical<-.3)return cue('E','첫 점프를 위해 수평을 잡으세요',0,3,'live')
      return cue('E Space','지붕 끝에서 앞으로 차세요',0,3,'live')
    }
    const age=now-jumps[n-1].at
    if(age>1.69&&!rail)return missed(n===1?'두 번째 지붕과 일직선이 되세요':'낮은 지붕으로 뛰어내리세요')
    if(n===1){
      if(!rail&&age<.43)return cue('E','거리를 가로질러 터크',1,3)
      return cue('E W Space',rail?'낮은 지붕으로 차고 내려가세요':'발을 내리고 닿으면 차세요',1,3,'live')
    }
    if(!rail)return cue('E','수평을 잡고 짚을 기다리세요',2,3)
    return cue('E Space','지붕에서 벗어나 날아오르세요',2,3,'live')
  }
  if(m.fishing){
    if(s.lastFish){
      if(s.releasedFish)return finished('은빛 물고기')
      if(now-s.lastFish.at<.43)return cue('Shift J Space','탭해 물 밖으로 튀어 오르세요',1,2,'live')
      return cue('Shift','물고기를 놓아주세요',1,2,'live')
    }
    if(now>8)return missed('물 위의 반짝임을 따라가세요')
    return cue('Shift J','발톱을 펴고 스킴하세요',0,2)
  }
  if(m.boat!=null){
    if(s.lastSnatch?.boat===m.boat)return finished(m.boat?'배 낚아채기':'시장 낚아채기')
    if(s.elapsed>5||s.lastMiss&&now-s.lastMiss.at>.23)return missed('접근을 다시 해 보세요')
    if(s.swoopSpent)return cue('','놓고 다시 시도하세요',0)
    if(s.target)return cue('J','발톱이 오므라들 때까지 유지',0,1,'live')
    return cue('J',m.boat?'길게 눌러 배에서 낚아채기':'길게 눌러 꽃 낚아채기',0)
  }
  if(m.arcade){
    if(s.lastArcade?.hall===m.arcade)return finished('열주랑')
    if(now>7||!s.arcade&&now>1.25)return missed('기둥 안에서 웅크린 상태를 유지하세요')
    return cue('E',s.arcade?'마지막 기둥까지 경로 유지':'채색 지붕 아래로 터크',s.arcade?.bays||0,m.bays)
  }
  if(m.threads){
    const count=s.line?.counts.thread||0
    if(count>=m.threads)return finished('틈 통과')
    if(now>7)return missed('두 틈 모두 웅크리고 지나세요')
    return cue('E',count?'날개를 접은 채 유지':'길게 눌러 틈을 터크로 지나기',count,m.threads)
  }
  if(m.side){
    const n=s.rebounds||0
    const total=m.count+Number(!!m.turn)
    if(m.turn&&n>=m.count){
      if(s.lastCorner?.side===-1&&!s.lastCorner.reverse&&s.lastCorner.start>s.lastPush.at){
        if(s.p.x<-195&&s.p.z>110&&s.p.z<123&&s.p.y<2.3)return finished(m.name)
        if(now-s.lastCorner.at>.96)return missed('탁 트인 물로 꺾으세요')
        return cue('Shift','다음 운하로 스킴',n,total)
      }
      if(now>6||s.p.z>122||s.focusSweep>2.1)return missed('90° 직전에 놓으세요')
      const angle=round((s.focusSweep||0)*180/PI)
      if(angle>=67)return cue('Shift','턴과 포커스를 놓으세요',n,total,'live')
      if(s.p.z>=102.1||s.corner)return cue('Shift Z →',angle>3?'82°까지 유지   ·   '+angle+'°':input.focus?'오른쪽으로 코너를 도세요':'포커스를 더하고 오른쪽으로',n,total,'live')
      return cue('Shift →','오른쪽으로 코너까지',n,total)
    }
    if(n>=m.count)return finished('리바운드 연속')
    if(now>12||s.lastPush&&now-s.lastPush.at>3.46)return missed('차고 난 뒤 방향을 바꾸세요')
    const direction=s.lastPush?-s.lastPush.side:m.side
    const lean=direction>0?'오른쪽':'왼쪽'
    const key=m.dry?'E':'Shift'
    // Let the wrist settle before asking for a change of bank.
    // A glancing contact with the side of a landing is too brief.
    if(s.wall&&s.wall.side===direction&&s.wall.metres>=min(1.17,s.speed*.052))return cue(key+' Space '+(direction>0?'←':'→'),
      direction>0?'차고 왼쪽으로 기울이기':'차고 오른쪽으로 기울이기',n,total,'live')
    return cue(key+(direction>0?' →':' ←'),n?'다음 벽까지 '+lean+'으로 기울이기':(m.dry?'터크':'스킴')+'하며 '+lean+'으로 기울이기',n,total)
  }
  if(!m.rooms)return
  const count=m.rooms.length
  if(n&&s.lastWindow?.room!==m.rooms[min(n,count)-1])return missed('표시된 창으로 가 보세요')
  if(m.flock){
    const i=Number(s.bestSkim>=15)
    const a=round(180*max(s.focusSweep||0,0)/PI),turn=s.lastCorner
    if(ready)return cue('Shift','새 떼를 향해 스킴',0,6)
    if(now>16.5||turn?.reverse||a>111)return missed('물가를 따라 작업장으로 가세요')
    if(!turn){
      if(s.p.x> -620)return missed('물가 전에 도세요')
      if(s.p.x< -641.6&&!s.corner)return cue('Shift',i?'새들을 지나 스킴':'새 떼를 향해 스킴',i,6)
      const lead=max(-6,min(6,(-637-(s.corner?.x??-637))*2.55))
      if(a>=67+lead||a>53&&!input.steer)return cue('Shift','턴과 포커스를 놓으세요',i,6,'live')
      return cue('Shift Z ←',a>7?'왼쪽으로 회전   ·   '+a+'°':'포커스하고 왼쪽으로 기울이기',i,6,'live')
    }
    if(!i)return missed('긴 스킴으로 시작하세요')
    if(s.focusCount===1){
      if(turn.side!==1||s.p.z<9.3)return missed('물가를 따라 둑길로 가세요')
      if(s.p.z>32.1)return cue('E','둑길을 향해 터크',2,6)
      if(s.p.z>19.16&&!s.corner)return cue('E Z',input.focus?'오른쪽 턴을 기다리세요':'창문을 위해 포커스를 더하세요',2,6)
      const heading=Math.atan2(s.vx,-s.vz)*180/PI
      // The pier is solid. Lead the *cue* by the observed start of
      // the bank so the player can roll out on the light in the door.
      const lead=max(-7,min(8,((s.corner?.z??18.24)-18.24)*15+4.6))
      if(heading>=69+lead||a>54&&!input.steer)return cue('E','턴과 포커스를 놓으세요',2,6,'live')
      return cue('E Z →',a>7?'오른쪽으로 회전   ·   '+a+'°':'지금 오른쪽으로 기울이기',2,6,'live')
    }
    if(turn.side!==-1||s.p.x> -533&&n<3)return missed('세 개의 창을 노리세요')
    if(n>=3)return finished(m.name)
    if(!n&&liftCue(s))return cue('E Space','탭해 첫 창턱을 넘으세요',3,6,'live')
    return cue('E',n?'작업장을 지나는 동안 웅크리기':'첫 창문을 위해 터크 유지',3+n,6,'live')
  }
  if(m.cross){
    // Two perpendicular waterways. Only the calls depend on position.
    // Both actual turns, both windows and a new skim must be earned.
    const a=round(180*max(s.focusSweep||0,0)/PI),turn=s.lastCorner
    const release=i=>cue('E','턴과 포커스를 놓으세요',i,5,'live')
    if(ready)return cue('E','시장을 향해 터크',0,5)
    if(now>11||a>114||turn?.reverse)return missed('모퉁이에서 도세요')
    if(!turn){
      const left=s.p.x+35.65
      if(left< -1.6||s.p.z<170)return missed('오른쪽으로 돌아 창으로 들어가세요')
      // Lead the release a little more if the bank began late. The
      // player still chooses how hard and how long to roll.
      const lead=max(-5,min(4,((s.corner?.x??-30.65)+30.65)*4.8))
      if(a>=72+lead||a>51&&!input.steer)return release(0)
      if(left<=6.27||a>2)return cue('E Z →',a>7?'오른쪽으로 회전   ·   '+a+'°':'지금 오른쪽으로 기울이기',0,5,'live')
      if(left<20.22)return cue('E Z',input.focus?'오른쪽 턴을 기다리세요':'턴을 위해 포커스를 더하세요',0,5)
      return cue('E','시장을 향해 터크',0,5)
    }
    if(n<2){
      if(turn.side!==-1||s.p.z<125)return missed('두 집 모두 웅크리고 지나세요')
      if(n&&s.windowPass?.r.id==='spinners'&&s.windowPass.left<9.25)
        return cue('E Z',input.focus?'창턱을 기다리세요':'출구를 위해 포커스를 더하세요',2,5)
      return cue('E',n?'두 번째 작업장으로':'창을 지나는 동안 웅크리기',n+1,5,'live')
    }
    if(turn.side===1&&s.focusCount>1){
      if(s.p.z>110&&s.p.z<123&&s.skimLength>=6.3)return finished(m.name)
      return cue('Shift','두 번째 운하를 스킴',4,5,'live')
    }
    if(s.p.z<110)return missed('두 번째 출구에서 왼쪽으로 도세요')
    const lead=max(-6,min(5,((s.corner?.z??124.74)-124.74)*8.6))
    if(a>=65+lead||a>50&&!input.steer)return release(3)
    if(s.p.z>125.85)return cue('E Z','창턱을 기다리세요',3,5)
    return cue('E Z ←',a>7?'왼쪽으로 회전   ·   '+a+'°':'지금 왼쪽으로 기울이기',3,5,'live')
  }
  if(m.homeward){
    const total=count+2
    if(!s.lastSnatch?.boat){
      if(now>2.71||s.lastMiss)return missed('꽃을 시야에 두세요')
      return cue('J',s.target?'발톱이 오므라들 때까지 유지':'배에서 꽃을 낚아채세요',0,total)
    }
    if(!(s.moments||[]).some(e=>e.kind==='skip'&&e.blossom===s.lastSnatch.id)){
      if(s.waterDrive)return cue('Shift','하강 기류를 타세요',1,total)
      if(!s.carry||now>5)return missed('꽃이 젖은 사이 건너뛰세요')
      if(skipCall(s))return cue('Shift Space','탭해 꽃을 흩뿌리세요',1,total,'live')
      return cue('Shift','꽃잎이 닿을 때까지 스킴',1,total)
    }
    if(n===count)return finished('귀가')
    if(now>20)return missed('작업장 창문을 찾으세요')
    if(!n&&!s.threshold&&s.p?.x< -649){
      if(s.p.x< -695&&skipCall(s))return cue('Shift Space','한 번 탭해 빠르게 건너뛰세요',2,total,'live')
      return cue('Shift','작업장을 향해 스킴',2,total)
    }
    if(!n&&liftCue(s))return cue('E Space','한 번 탭해 창턱까지 올라가세요',2,total,'live')
    return cue('E',n?'작업장을 지나는 동안 웅크리기':'첫 작업장을 위해 터크',n+2,total,'live')
  }
  if(m.relay){
    const b=s.bursts||0
    const skim=s.bestSkim>=12
    const i=n+b+Number(skim)
    const total=count*2+2
    if(n+b===count*2&&skim&&s.lastSnatch?.boat)return finished('꽃 질주')
    if(now>13||s.lastMiss)return missed('배를 시야에 두세요')
    if(exitCue(s))return cue('E Space','반대편 창턱에서 한 번 탭',i,total,'live')
    if(n>b&&!s.exitDrive)return missed('각 출구에서 한 번씩 탭하세요')
    if(n<count)return cue('E',n?'다음 창턱까지 웅크리기':'첫 창문을 터크로 통과',i,total)
    if(s.target||skim&&s.prospect?.boat)return cue('Shift J',s.target?'길게 눌러 꽃 낚아채기':'배에서 낚아채기',i,total,'live')
    return cue('Shift',skim?'배를 향해 스킴':'날개를 펴고 스킴',i,total,'live')
  }
  const total=count+(m.lake||m.reverse||m.burst?1:0)
  if(m.burst){
    if(s.lastBurst?.room===m.rooms.at(-1))return finished('창문 폭발')
    if(s.exitDrive)return cue('E','하강 기류를 타세요',n,total,'live')
    if(exitCue(s))return cue('E Space','탭해 솟아 나가세요',n,total,'live')
    if(n>=count)return missed('반대편 창턱에서 날갯짓을 탭하세요')
  }
  if(n>=count){
    if(m.reverse&&!s.lastCorner?.reverse)return missed('다음 집을 지나 뒤로 도세요')
    if(m.lake&&(s.skimLength||0)<7){
      if(now>11)return missed('빠져나가며 물을 향해 내려가세요')
      return cue('Shift','날개를 펴고 스킴',n,total,'live')
    }
    return finished(m.lake?'호수 스킴':m.reverse?'쌍둥이 창':count===1?'창문 비행':count+'채 통과')
  }
  if(now>11)return missed('반대편의 빛을 찾으세요')
  if(m.reverse){
    const a=round(180*max(s.focusSweep||0,0)/PI)
    if(s.lastCorner?.reverse||n&&s.windowPass?.r.id===m.rooms[1]&&!input.focus&&!input.steer)
      return cue('E','출구까지 웅크린 상태 유지',2,total,'live')
    if(s.lastCorner||a>194)return missed('180° 직전에 놓으세요')
    if(!n){
      if(s.threshold||s.windowPass&&s.windowPass.eta<.34)
        return cue('E Z',input.focus?'창턱을 기다리세요':'웅크린 채 포커스를 유지하세요',0,total)
    }else{
      const key=m.reverse>0?'→':'←'
      if(!input.focus&&a<5)return cue('E Z','턴을 위해 포커스를 유지하세요',1,total,'live')
      if(a>=155||a>126&&!input.steer)return cue('E','턴과 포커스를 놓으세요',1,total,'live')
      if(a>13)return cue('E Z '+key,'170°까지 유지   ·   '+a+'°',1,total)
      return cue('E Z '+key,m.reverse>0?'지금 오른쪽으로 기울이기':'지금 왼쪽으로 기울이기',1,total,'live')
    }
  }
  if(m.low&&!n){
    if(liftCue(s))return cue('E Space','한 번 탭해 창턱까지 올라가세요',n,total,'live')
    if(!s.windowPass?.inside)return cue('E','첫 창문을 향해 터크',n,total)
  }
  if(s.windowPass?.inside)return cue('E','반대편 창까지 웅크리기',n,total)
  return cue('E',n?'다음 창까지 웅크리기':'길게 눌러 창문을 터크로 통과',n,total)
}

const name='eagle1519-discovery-1'
export function exploration(storage,city){
  const available=new Set((city.flyThroughs||[]).map(a=>a.id))
  const won=new Set(),visited=new Set()
  try{
    const store=JSON.parse(storage?.getItem(name))
    for(const id of store?.moves||[])if(practice.some(q=>q.id===id))won.add(id)
    for(const id of store?.rooms||[])if(available.has(id))visited.add(id)
  }catch{}
  function save(){
    try{storage?.setItem(name,JSON.stringify({moves:[...won],rooms:[...visited]}))}catch{}
  }
  let goal=null,end=null,last=null
  const start=id=>{
    goal=practice.find(q=>q.id===id)??null
    end=last=null
    return goal
  }
  function step(s,input,ready){
    if(!ready&&s.lastWindow&&!s.lastWindow.inherited&&s.lastWindow!==last){
      last=s.lastWindow
      if(available.has(last.room)&&!visited.has(last.room)){
        visited.add(last.room)
        save()
      }
    }
    if(end)return s.elapsed-end.at<(end.done?2.55:2.14)?end:null
    const q=readMove(goal,s,input,ready)
    if(q&&(q.done||q.miss)){
      end={...q,at:s.elapsed}
      if(q.done&&!won.has(goal.id)){won.add(goal.id);save()}
      return end
    }
    return q
  }
  return {start,step,won,visited,count:available.size,get goal(){return goal},get complete(){return !!end?.done}}
}
