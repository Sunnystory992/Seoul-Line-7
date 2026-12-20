(()=>{
const label=document.getElementById('loadMsg');
function fail(msg){if(!document.body.dataset.ready)label.textContent='시작 오류 · '+msg}
window.addEventListener('error',e=>{if(e.message)fail(e.message)});
window.addEventListener('unhandledrejection',e=>fail(String(e.reason)));
label.textContent='7호선 운전 준비 중';
})();(()=>{
const names=["\ub3c4\ubd09\uc0b0", "\uc218\ub77d\uc0b0", "\ub9c8\ub4e4", "\ub178\uc6d0", "\uc911\uacc4", "\ud558\uacc4", "\uacf5\ub989", "\ud0dc\ub989\uc785\uad6c", "\uba39\uace8", "\uc911\ud654", "\uc0c1\ubd09", "\uba74\ubaa9", "\uc0ac\uac00\uc815", "\uc6a9\ub9c8\uc0b0", "\uc911\uace1", "\uad70\uc790", "\uc5b4\ub9b0\uc774\ub300\uacf5\uc6d0", "\uac74\ub300\uc785\uad6c", "\uc790\uc591", "\uccad\ub2f4", "\uac15\ub0a8\uad6c\uccad", "\ud559\ub3d9", "\ub17c\ud604", "\ubc18\ud3ec", "\uace0\uc18d\ud130\ubbf8\ub110", "\ub0b4\ubc29", "\uc774\uc218", "\ub0a8\uc131", "\uc22d\uc2e4\ub300\uc785\uad6c", "\uc0c1\ub3c4", "\uc7a5\uc2b9\ubc30\uae30", "\uc2e0\ub300\ubc29\uc0bc\uac70\ub9ac", "\ubcf4\ub77c\ub9e4", "\uc2e0\ud48d", "\ub300\ub9bc", "\ub0a8\uad6c\ub85c", "\uac00\uc0b0\ub514\uc9c0\ud138\ub2e8\uc9c0", "\ucca0\uc0b0", "\uad11\uba85\uc0ac\uac70\ub9ac", "\ucc9c\uc655", "\uc628\uc218", "\uae4c\uce58\uc6b8", "\ubd80\ucc9c\uc885\ud569\uc6b4\ub3d9\uc7a5", "\ucd98\uc758", "\uc2e0\uc911\ub3d9", "\ubd80\ucc9c\uc2dc\uccad", "\uc0c1\ub3d9", "\uc0bc\uc0b0\uccb4\uc721\uad00", "\uad74\ud3ec\ucc9c"],voices=["1/710", "-1/710", "1/719", "-1/719", "1/720", "-1/720", "1/721", "-1/721", "1/722", "-1/722", "1/723", "-1/723", "1/724", "-1/724", "1/725", "-1/725", "1/726", "-1/726", "1/727", "-1/727", "1/728", "-1/728", "1/711", "-1/711", "1/729", "-1/729", "1/730", "-1/730", "1/731", "-1/731", "1/732", "-1/732", "1/733", "-1/733", "1/734", "-1/734", "1/735", "-1/735", "1/736", "-1/736", "1/737", "-1/737", "1/738", "-1/738", "1/712", "-1/712", "1/739", "-1/739", "1/740", "-1/740", "1/741", "-1/741", "1/742", "-1/742", "1/743", "-1/743", "1/744", "-1/744", "1/745", "-1/745", "1/746", "-1/746", "1/747", "-1/747", "1/748", "-1/748", "1/755", "-1/755", "1/758", "-1/758", "1/714", "-1/714", "1/715", "-1/715", "1/717", "-1/717", "1/713", "-1/713", "1/749", "-1/749", "1/750", "-1/750", "1/751", "-1/751", "1/752", "-1/752", "1/753", "-1/753", "1/754", "-1/754", "1/756", "-1/756", "1/757", "-1/757", "1/716", "-1/716", "1/718", "-1/718"];
const url=new URL(location.href),d=url.searchParams.get('d')==='-1'?-1:1;
let i=Number(url.searchParams.get('s')??(d===1?0:48));
if(!Number.isInteger(i)||!names[i+d]||!names[i])i=d===1?0:48;
window.sevenStart=d===1?i:48-i;
const legs=document.getElementById('legs'),menu=document.getElementById('seven');
legs.value=i+','+d;
const dest=names[d===1?48:0];
menu.querySelector('summary').textContent='⑦ '+names[i]+' → '+dest+' · 구간 변경';
let count=0,total=0;
for(let j=i+d;names[j];j+=d){total++;if(voices.includes(d+'/'+(710+j)))count++}
menu.querySelector('p').textContent='모의 선형 · 방송 후보 '+count+'/'+total;
document.getElementById('switch7').onclick=()=>{let [s,d]=legs.value.split(',');url.search='?s='+s+'&d='+d;url.hash='';location.assign(url.href)};
document.addEventListener('keydown',e=>{if(['KeyL','KeyJ'].includes(e.code)){e.stopImmediatePropagation();menu.open=true}},true);
const map=document.getElementById('sevenMap'),list=map.querySelector('main'),rev=document.getElementById('reverseLine');
let dir=d;
function render(){
 list.replaceChildren();rev.textContent=(dir===1?'굴포천':'도봉산')+'행 ⇄';
 for(let j=dir===1?0:48;names[j];j+=dir){
 let row=document.createElement('button'),num=document.createElement('i'),hint=document.createElement('small');
 num.textContent=j+710;let active=j===window.sevenHere;
 row.className=active?'here':'';
 hint.textContent=active?'현재 역':names[j+dir]?'여기서 출발':'종점 · 반대 방향';
 row.append(num,names[j],hint);
 row.onclick=()=>{location.search='?s='+j+'&d='+(names[j+dir]?dir:-dir)};
 list.append(row)}
}
rev.onclick=()=>{dir=-dir;render()};
window.lineMap=()=>{if(map.open){map.close();return}dir=d;render();map.showModal();list.querySelector('.here')?.scrollIntoView({block:'center'})};
document.getElementById('closeLine').onclick=()=>map.close();
document.getElementById('showLine').onclick=window.lineMap;
window.addEventListener('keydown',e=>{if(e.code==='KeyN'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)window.lineMap()}else if(map.open){e.stopImmediatePropagation();if(e.code==='Escape')map.close()}},true);
window.sevenHere=i;
window.line7Say=id=>{if(!window.speechSynthesis)return;let station=names[Number(id)-710];if(!station&&id!=='close')return;
let u=new SpeechSynthesisUtterance(station?'이번 역은 '+station+', '+station+'역입니다.':'출입문 닫습니다.');u.lang='ko-KR';speechSynthesis.cancel();speechSynthesis.speak(u);};
const script=document.createElement('script');script.src='./drive'+d+'.js';script.onerror=()=>document.getElementById('loadMsg').textContent='운행 코드 로드 실패';document.body.append(script)
})();