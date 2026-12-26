(function(){
'use strict';
var C=window.ENG_CONTENT, KEY='sentence-train_v1', HUB='https://emelmusekor.github.io/play/';
var Q=new URLSearchParams(location.search), AUTO=Q.has('auto'), AM=Q.get('auto')||'', FF=Math.max(1,+Q.get('ff')||1), STOP=Q.has('stop');
var app=document.getElementById('app');
function T(ms){return AUTO?ms/FF:ms}
function $(s,r){return (r||document).querySelector(s)}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
/* ---------- 세계(학년별) ---------- */
var NS=18, ZONES=[[1,5],[6,10],[11,15],[16,18]];
var W={
4:{nm:'숲 마을',ic:'🌲',tr:'도토리 꼬마 기차',zn:['🌲 숲길','🍃 시냇가 바람','🚇 깜깜 터널','🌅 숲 끝 마을'],
 stn:[['🌰','도토리역'],['🍄','버섯마을역'],['💧','시냇물역'],['🌉','나무다리역'],['🌲','솔방울역'],['🦆','호숫가역'],['🍁','단풍역'],['❄️','눈꽃역'],['🐝','꿀벌역'],['✨','별빛역'],['🌈','무지개역'],['🏡','숲끝 마을역']],
 rk:['꼬마 차장','견습 기관사','숲 기관사','도토리 기관사','숲 마을 기관장','숲의 별 기관사','숲의 전설 기관사'],
 ps:[['🐿️','다람쥐'],['🦊','여우'],['🐰','토끼'],['🐻','곰'],['🦔','고슴도치'],['🦌','사슴'],['🦉','부엉이'],['🐸','개구리'],['🐝','꿀벌'],['🦋','나비'],['🐌','달팽이'],['🐢','거북'],['🐦','파랑새'],['🦆','오리'],['🐭','생쥐'],['🐗','멧돼지'],['🦫','비버'],['🐺','늑대']],
 rare:[['🦄','유니콘',5],['🐉','용',15],['🧚','숲 요정',30]],boss:['🐻','안개 곰'],bonus:'🌰',goods:'도토리'},
6:{nm:'우주 정거장',ic:'🪐',tr:'은하 특급',zn:['🛰️ 궤도 진입','☄️ 소행성대','🕳️ 블랙홀 터널','🌌 은하 관문'],
 stn:[['🌙','달 기지역'],['🔴','화성 정거장'],['🟠','목성 환승역'],['🪐','토성 고리역'],['☄️','혜성 기착지'],['⭐','별무리역'],['🌌','성운 부두'],['🕳️','블랙홀 관문'],['🌠','은하수역'],['🛒','우주 시장역'],['🛸','UFO 정류장'],['🌀','안드로메다역']],
 rk:['견습 정비사','우주 승무원','궤도 기관사','은하 항해사','성운 선장','은하 특급 지휘관','우주 전설 제독'],
 ps:[['👽','외계인'],['🤖','정비 로봇'],['🧑‍🚀','우주비행사'],['👾','게임 외계인'],['🐙','문어 박사'],['🛸','꼬마 UFO'],['🦑','오징어 사령관'],['🐶','우주견'],['🐱','우주냥이'],['🦖','공룡 승객'],['🧙','별 마법사'],['🐧','펭귄 연구원'],['🐼','판다 대원'],['🦊','여우 조종사'],['🐰','토끼 기술자'],['🐸','개구리 탐사원'],['🐨','코알라 승객'],['🧑‍🔬','과학자']],
 rare:[['🌠','별똥별 요정',5],['🐲','은하 용',15],['👑','우주 황제',30]],boss:['🕳️','블랙홀'],bonus:'🌠',goods:'별똥별'}
};
var RKS=[0,10,30,70,130,220,350];
var ST={4:[
 {k:'meaning',nm:'뜻 열차',sub:'뜻을 보고 만들어요',ic:'👀',n:7,dec:0,tf:1.6,old:1},
 {k:'listen',nm:'듣기 열차',sub:'듣고 만들어요',ic:'👂',n:7,dec:0,tf:1.35,old:2},
 {k:'cargo',nm:'그림 화물',sub:'그림에 맞는 낱말을 실어요',ic:'📦',n:8,dec:2,tf:1.35,cnt:3},
 {k:'spell',nm:'글자 객차',sub:'글자를 이어 낱말을 만들어요',ic:'🔤',n:10,dec:2,tf:2.8},
 {k:'fill',nm:'빈칸 열차',sub:'빠진 낱말을 채워요',ic:'🧩',n:9,dec:2,tf:1,old:3},
 {k:'hear',nm:'듣고 싣기',sub:'들은 순서대로 실어요',ic:'📻',n:8,dec:2,tf:1.2,cnt:3},
 {k:'dialog',nm:'대화 열차',sub:'질문에 답해요',ic:'💬',n:7,dec:1,tf:1.4,old:4},
 {k:'miss',nm:'빠진 글자',sub:'빠진 글자를 채워요',ic:'🔠',n:9,dec:2,tf:1.35,wind:1},
 {k:'first',nm:'첫 글자 화물',sub:'첫 글자를 맞춰요',ic:'🅰️',n:8,dec:1,tf:1.9,cnt:4},
 {k:'mix',nm:'숲 급행',sub:'섞어서 빠르게',ic:'⚡',n:8,dec:2,tf:1.35,old:5,wind:1},
 {k:'tunnel',nm:'터널 열차',sub:'터널에서는 뜻이 사라져요',ic:'🚇',n:8,dec:1,tf:1.35},
 {k:'spellL',nm:'듣고 글자',sub:'듣고 글자를 이어요',ic:'🎧',n:10,dec:2,tf:2.6},
 {k:'listen',nm:'듣기 급행',sub:'엉뚱한 칸을 피해서',ic:'🎶',n:7,dec:2,tf:1.35,hard:1,old:6},
 {k:'wmatch',nm:'짝꿍 화물',sub:'뜻에 맞는 낱말을 실어요',ic:'🤝',n:8,dec:2,tf:1.45,cnt:3},
 {k:'rush',nm:'도토리 보너스',sub:'1분 안에 많이 실어요',ic:'🌰',gt:60,bonus:1},
 {k:'mix2',nm:'숲 특급',sub:'가장 빠르고 어려워요',ic:'🚀',n:9,dec:3,tf:1.3,old:7},
 {k:'boss',nm:'안개 곰 보스',sub:'보스를 물리쳐요',ic:'🐻',n:12,dec:2,tf:1.8,boss:1,wind:1},
 {k:'rush',nm:'황금 열차',sub:'황금 객차가 가득해요',ic:'🏆',gt:60,bonus:1,goldAll:1}
],6:[
 {k:'meaning',nm:'뜻 점검',sub:'뜻을 보고 만들어요',ic:'🔭',n:7,dec:1,tf:2,old:1},
 {k:'listen',nm:'교신 듣기',sub:'듣고 만들어요',ic:'📡',n:7,dec:1,tf:1.75,old:2},
 {k:'fake',nm:'가짜 부품',sub:'가짜 객차를 찾아요',ic:'🔧',n:7,dec:0,tf:1},
 {k:'fill',nm:'빈칸 열차',sub:'빠진 낱말을 채워요',ic:'🧩',n:8,dec:2,tf:1.1,old:3},
 {k:'qmatch',nm:'질문 응답 연결',sub:'질문에 맞는 대답을 연결해요',ic:'🔗',n:6,dec:1,tf:1,cnt:3},
 {k:'fork',nm:'갈림길 선로',sub:'맞는 선로를 골라요',ic:'🔀',n:5,dec:1,tf:1,cnt:3},
 {k:'dialog',nm:'대화 열차',sub:'질문에 답해요',ic:'💬',n:7,dec:2,tf:1.9,old:4},
 {k:'chunk',nm:'긴 낱말 조각',sub:'조각을 이어 낱말을 만들어요',ic:'🧱',n:8,dec:2,tf:1.35},
 {k:'mix',nm:'어순 급행',sub:'섞어서 빠르게',ic:'⚡',n:8,dec:2,tf:1.75,old:5,wind:1},
 {k:'listen',nm:'듣기 급행',sub:'엉뚱한 칸을 피해서',ic:'🎧',n:7,dec:2,tf:1.75,hard:1,old:6,wind:1},
 {k:'tunnel',nm:'블랙홀 터널',sub:'터널에서는 뜻이 사라져요',ic:'🕳️',n:8,dec:2,tf:1.8},
 {k:'reverse',nm:'후진 열차',sub:'끝낱말부터 거꾸로 이어요',ic:'⏪',n:7,dec:1,tf:1.75},
 {k:'chunkL',nm:'교신 철자',sub:'듣고 조각을 이어요',ic:'🛰️',n:8,dec:2,tf:1.5},
 {k:'fake',nm:'가짜 부품 2',sub:'가짜가 둘이에요',ic:'🛠️',n:7,dec:0,tf:.9,two:1},
 {k:'rush',nm:'별똥별 보너스',sub:'1분 안에 많이 실어요',ic:'🌠',gt:60,bonus:1},
 {k:'mix2',nm:'은하 특급',sub:'가장 빠르고 어려워요',ic:'🚀',n:9,dec:3,tf:1.7,old:7},
 {k:'boss',nm:'블랙홀 보스',sub:'보스를 물리쳐요',ic:'🕳️',n:12,dec:2,tf:1.8,boss:1,wind:1},
 {k:'rush',nm:'황금 정거장',sub:'황금 객차가 가득해요',ic:'🏆',gt:60,bonus:1,goldAll:1}
]};
var ENDD={nm:'끝없는 도전',k:'endless',endless:1},MIRD={nm:'거꾸로 도전',k:'endless',mir:1,endless:1};
[4,6].forEach(function(g){ST[g].forEach(function(d){if(d.k==='rush')d.rush=1})});
var BOSSK={4:['cargo','spell','hear','fill','dialog','miss','meaning','listen','wmatch','first'],6:['fake','fork','qmatch','chunk','fill','dialog','tunnel','reverse','meaning','listen']};
var RUSHK={4:['spell','miss','cargo','hear','wmatch'],6:['fill','fork','qmatch','fake','chunk']};
var ENDK={4:['meaning','listen','fill','dialog','spell','spellL','miss','cargo','hear','wmatch','first','tunnel'],6:['meaning','listen','fill','dialog','fake','fork','qmatch','chunk','chunkL','tunnel','reverse']};
var CH=[{nm:'섞어 타기 1',n:6,dec:1,tf:.95},{nm:'섞어 타기 2',n:8,dec:2,tf:.85},{nm:'섞어 타기 3',n:10,dec:3,tf:.75}];
function stageDef(g,u,s){if(u===0){var c=CH[s-1];return {k:'ch',nm:c.nm,n:c.n,dec:c.dec,tf:c.tf,ch:1}}if(s===19)return ENDD;if(s===20)return MIRD;return ST[g][s-1]}
function zoneOf(s){for(var i=0;i<4;i++)if(s>=ZONES[i][0]&&s<=ZONES[i][1])return i+1;return 4}
/* ---------- save ---------- */
var S={sound:true,g:0,u:0,prog:{},mast:{},eq:{e:0,p:0,f:0,s:0},v:1,col:{},gold:0,wm:{},end:{},fast:{}};
try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in o)S[k]=o[k]}catch(e){}
['prog','mast','eq','col','wm','end','fast'].forEach(function(k){if(!S[k]||typeof S[k]!=='object')S[k]={}});
if(typeof S.gold!=='number')S.gold=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function migrate(){
 if(S.v>=2)return;
 var map={4:{},6:{}};[4,6].forEach(function(g){ST[g].forEach(function(d,i){if(d.old)map[g][d.old]=i+1})});
 function mv(src){var out={};for(var key in src){var p=key.split('-'),g=+p[0],u=+p[1],s=+p[2];if(u>0&&map[g]&&s>=1&&s<=7){var ns=map[g][s],nk=g+'-'+u+'-'+ns;out[nk]=Math.max(out[nk]||0,src[key])}else if(u===0){out[key]=Math.max(out[key]||0,src[key])}}return out}
 S.prog=mv(S.prog||{});S.fast=mv(S.fast||{});S.v=2;save();
}
try{migrate()}catch(e){S.prog={};S.fast={};S.v=2}
function stitle(t){return t.split(' ').map(function(w,i){return i===0||/^(I|I'm|Kaya|Yakgwa)$/.test(w)?w:w.toLowerCase()}).join(' ')}
function units(g){return C['g'+g]}
function pk(g,u,s){return g+'-'+u+'-'+s}
function stars(g,u,s){return S.prog[pk(g,u,s)]||0}
function totalStars(){var t=0;for(var k in S.prog)t+=S.prog[k];return t}
function gstars(g){var t=0,p=g+'-';for(var k in S.prog)if(k.indexOf(p)===0)t+=S.prog[k];return t}
function rankIdx(g){var s=gstars(g),r=0;RKS.forEach(function(v,i){if(s>=v)r=i});return r}
function colOf(g){return S.col[g]||(S.col[g]={})}
function unc(g){var c=colOf(g),o=[];W[g].ps.forEach(function(p,i){if(!c[i])o.push(i)});return o}
function colN(g){return W[g].ps.length-unc(g).length+W[g].rare.filter(function(r){return S.gold>=r[2]}).length}
/* ---------- parsing ---------- */
function parseEn(en){var m=en.match(/[.?!]+$/),mark=m?m[0]:'',body=mark?en.slice(0,en.length-mark.length):en;return{tokens:body.split(' '),mark:mark}}
function isI(k){return /^I($|')/.test(k)}
function disp(g,key,idx){if(idx===0&&!isI(key)&&key.length>1&&/^[A-Z][a-z']/.test(key)&&!KEEPCAP[key])return key.charAt(0).toLowerCase()+key.slice(1);return key}
var KEEPCAP={};
(function(){[4,6].forEach(function(g){units(g).forEach(function(U){U.words.forEach(function(w){if(/^[A-Z]/.test(w.en))KEEPCAP[w.en]=1})})})})();
function uniq(g,u){var seen={},list=[];var U=units(g)[u-1];U.sentences.forEach(function(s){if(!seen[s.en]){seen[s.en]=1;list.push({en:s.en,ko:s.ko,u:u})}});U.qa.forEach(function(x){if(!seen[x.a]){seen[x.a]=1;list.push({en:x.a,ko:x.ko[1],u:u})}});return list}
function mkey(g,en){return g+'|'+en}
function masteredN(g,u){var l=uniq(g,u),n=0;l.forEach(function(x){if(S.mast[mkey(g,x.en)])n++});return [n,l.length]}
function wordsN(g,u){var l=units(g)[u-1].words,n=0;l.forEach(function(x){if(S.wm[mkey(g,x.en)])n++});return [n,l.length]}
/* ---------- sound ---------- */
var AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type,v,to,delay){if(!S.sound)return;var a=ac();if(!a)return;var t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v,delay){if(!S.sound)return;var a=ac();if(!a)return;var n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(var i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);var s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=900;s.buffer=b;g.gain.value=v||.12;s.connect(f);f.connect(g);g.connect(a.destination);s.start(a.currentTime+(delay||0))}
var sfx={
 ok:function(i){tone(520+i*60,.14,'triangle',.16);tone(780+i*60,.12,'triangle',.1,0,.06)},
 bad:function(){tone(200,.3,'sawtooth',.13,90)},
 whistle:function(){tone(660,.5,'sine',.13,620);tone(830,.5,'sine',.1,780);for(var i=0;i<6;i++)noise(.08,.1,.6+i*.2)},
 tick:function(){tone(1000,.05,'square',.06)},
 miss:function(){tone(400,.5,'sawtooth',.12,120)},
 star:function(i){tone(660+i*220,.25,'triangle',.15,0,i*.18)},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.25,'triangle',.15,0,i*.12)})},
 gold:function(){[880,1175,1568].forEach(function(f,i){tone(f,.18,'triangle',.14,0,i*.07)})},
 psg:function(){tone(700,.12,'sine',.14);tone(940,.16,'sine',.14,0,.1)},
 combo:function(n){var b=600+Math.min(n,15)*30;[b,b*1.25,b*1.5,b*2].forEach(function(f,i){tone(f,.16,'triangle',.13,0,i*.06)})},
 land:function(){tone(180,.08,'sine',.12,90)}
};
/* ---------- speech ---------- */
var voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){}}
if(window.speechSynthesis){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
var ttsFail=0,ttsTried=false,ttsStarted=false,curU=null;
function ttsOK(){if(ttsFail>=2)return false;if(!window.speechSynthesis)return false;if(!voices.length)return true;return voices.some(function(v){return /^en/i.test(v.lang)})}
function speak(t,g,force){if(!(S.sound||force)||!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=g===4?.78:.92;var v=voices.filter(function(v){return /^en[-_]US/i.test(v.lang)})[0]||voices.filter(function(v){return /^en/i.test(v.lang)})[0];if(v)u.voice=v;ttsTried=true;curU=u;u.onstart=function(){ttsStarted=true;ttsFail=0};u.onerror=function(e){if(curU!==u||(e&&(e.error==='canceled'||e.error==='interrupted')))return;ttsFail++;ttsNoText()};speechSynthesis.speak(u);setTimeout(function(){if(curU===u&&!ttsStarted){ttsFail++;ttsNoText()}},2500)}catch(e){}}
function revealText(it,ph){var lt=$('#lt');if(!lt)return;lt.innerHTML=ph;clearTimeout(it.pkT);if(it.peekLbl)return;it.pkT=setTimeout(function(){if(!R||R.dead||R.cur!==it||R.over)return;var l=$('#lt');if(!l)return;l.innerHTML='<button class="peek" id="pk2">👀 다시 보기 -2초</button>';$('#pk2').onclick=function(){if(!R||R.cur!==it||R.over)return;if(R.run)R.t-=2;revealText(it,ph)}},T(R.g===4?5000:4000))}
function ttsNoText(){try{if(ttsFail<1||!R||R.dead||!R.cur||!R.cur.listen||R.cur.hint||R.cur.hintAuto||R.over)return;var it=R.cur;if(!$('#lt'))return;it.hintAuto=1;revealText(it,it.peekHTML||'<div class="bubble">'+esc(it.en)+'</div>')}catch(e){}}
/* ---------- cosmetics ---------- */
var ENG=[{n:'빨강',c:'#e5484d',d:'#a32a30'},{n:'파랑',c:'#3b82f6',d:'#1e56b8'},{n:'초록',c:'#22a06b',d:'#146b45'},{n:'주황',c:'#f59e0b',d:'#b26f00'},{n:'보라',c:'#8b5cf6',d:'#5b34c4'},{n:'분홍',c:'#ec4899',d:'#a8226a'},{n:'청록',c:'#14b8a6',d:'#0b7d71'},{n:'황금',c:'#f6c026',d:'#b8860b'}];
var STAR="url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2722%27%20height=%2722%27%3E%3Cpath%20d=%27M11%203l2.3%205%205.4.6-4%203.7%201.1%205.4L11%2015l-4.8%202.7%201.1-5.4-4-3.7%205.4-.6z%27%20fill=%27white%27%20fill-opacity=%27.4%27/%3E%3C/svg%3E)";
var PAT=[{n:'기본',v:'linear-gradient(transparent,transparent)'},{n:'줄무늬',v:'repeating-linear-gradient(90deg,rgba(255,255,255,.25) 0 8px,transparent 8px 16px)'},{n:'물방울',v:'radial-gradient(rgba(255,255,255,.35) 3px,transparent 4px) 0 0/14px 14px'},{n:'체크',v:'conic-gradient(rgba(255,255,255,.22) 25%,transparent 0 50%,rgba(255,255,255,.22) 0 75%,transparent 0) 0 0/18px 18px'},{n:'사선',v:'repeating-linear-gradient(45deg,rgba(255,255,255,.25) 0 6px,transparent 6px 14px)'},{n:'별무늬',v:STAR+' 0 0/22px 22px'}];
var FLAG=[{n:'없음',s:''},{n:'별',s:'<path d="M48 -20l3 7 8 .8-6 5 2 8-7-4-7 4 2-8-6-5 8-.8z" fill="#ffd23f" stroke="#c98d00"/>'},{n:'하트',s:'<path d="M48 -2c-14-10-14-22-4-22 3 0 4 2 4 4 0 -2 1-4 4-4 10 0 10 12 -4 22z" fill="#ff5c8a"/>'},{n:'꽃',s:'<g fill="#ff9ec0"><circle cx="48" cy="-22" r="5"/><circle cx="48" cy="-8" r="5"/><circle cx="41" cy="-15" r="5"/><circle cx="55" cy="-15" r="5"/></g><circle cx="48" cy="-15" r="4" fill="#ffd23f"/>'},{n:'풍선',s:'<ellipse cx="48" cy="-18" rx="9" ry="11" fill="#4aa8ff"/><path d="M48 -7 q-4 6 0 12" stroke="#555" fill="none"/>'},{n:'왕관',s:'<path d="M38 -4l2-16 7 8 4-10 4 10 7-8 2 16z" fill="#ffd23f" stroke="#c98d00"/>'},{n:'무지개',s:'<path d="M36 0a12 12 0 0 1 24 0" stroke="#ff4d4d" stroke-width="3" fill="none"/><path d="M39 0a9 9 0 0 1 18 0" stroke="#ffd23f" stroke-width="3" fill="none"/><path d="M42 0a6 6 0 0 1 12 0" stroke="#37c77f" stroke-width="3" fill="none"/>'}];
var SMK=[{n:'흰 연기',c:'#ffffff'},{n:'분홍 연기',c:'#ffb3d1'},{n:'하늘 연기',c:'#a6dcff'},{n:'노랑 연기',c:'#ffe680'}];
var CATS={e:ENG,p:PAT,f:FLAG,s:SMK};
var ORDER='e1 f1 p1 s1 e2 f2 p2 e3 f3 p3 s2 e4 f4 p4 e5 f5 p5 s3 e6 f6 e7'.split(' ');
function need(cat,i){if(i===0)return 0;return (ORDER.indexOf(cat+i)+1)*6}
function unlocked(cat,i){return totalStars()>=need(cat,i)}
function eqv(){var e=S.eq;return {e:unlocked('e',e.e)?e.e:0,p:unlocked('p',e.p)?e.p:0,f:unlocked('f',e.f)?e.f:0,s:unlocked('s',e.s)?e.s:0}}
function engineSVG(g){var q=eqv(),E=ENG[q.e],sm=SMK[q.s];g=g||S.g||4;
var puff='<g>'+[0,1,2].map(function(){return '<circle class="puff" cx="46" cy="6" r="9" fill="'+sm.c+'"/>'}).join('')+'</g>';
var wheels='<g fill="#2b3440"><circle cx="42" cy="82" r="14"/><circle cx="78" cy="82" r="12"/><circle cx="128" cy="82" r="16"/></g><g fill="#d6dde8"><circle cx="42" cy="82" r="5"/><circle cx="78" cy="82" r="4"/><circle cx="128" cy="82" r="6"/></g><path d="M42 82L128 82" stroke="#9aa3b8" stroke-width="4"/>';
var rail='<rect x="14" y="70" width="140" height="10" rx="4" fill="#3b4256"/>';
if(g===6)return '<svg viewBox="0 -28 160 140">'+puff+rail+
 '<path d="M2 74Q-2 44 30 38L130 30Q156 32 156 56V74z" fill="'+E.c+'"/><path d="M2 62h154v12H2z" fill="'+E.d+'" opacity=".5"/>'+
 '<path d="M28 40Q50 22 74 36z" fill="#cfeeff" stroke="#fff" stroke-width="2"/><rect x="86" y="40" width="16" height="14" rx="5" fill="#cfeeff" stroke="#fff" stroke-width="2"/><rect x="110" y="40" width="16" height="14" rx="5" fill="#cfeeff" stroke="#fff" stroke-width="2"/><rect x="134" y="40" width="14" height="14" rx="5" fill="#cfeeff" stroke="#fff" stroke-width="2"/>'+
 '<circle cx="12" cy="56" r="6" fill="#ffe680" stroke="#fff" stroke-width="2"/><path d="M60 14l6-12 6 12z" fill="'+E.d+'"/>'+wheels+FLAG[q.f].s+'</svg>';
return '<svg viewBox="0 -28 160 140">'+puff+rail+
'<path d="M14 72L2 92h26z" fill="#6b738a"/>'+
'<rect x="22" y="36" width="86" height="38" rx="16" fill="'+E.c+'"/><rect x="22" y="60" width="86" height="10" fill="'+E.d+'" opacity=".5"/>'+
'<rect x="36" y="14" width="20" height="26" rx="3" fill="'+E.d+'"/><rect x="31" y="8" width="30" height="9" rx="4" fill="#2b3440"/>'+
'<ellipse cx="80" cy="34" rx="11" ry="8" fill="'+E.d+'"/>'+
'<rect x="100" y="16" width="52" height="58" rx="8" fill="'+E.c+'"/><rect x="95" y="8" width="62" height="12" rx="6" fill="'+E.d+'"/>'+
'<rect x="112" y="28" width="28" height="22" rx="5" fill="#cfeeff" stroke="#fff" stroke-width="2"/>'+
'<circle cx="22" cy="54" r="8" fill="#ffe680" stroke="#fff" stroke-width="2"/>'+wheels+FLAG[q.f].s+'</svg>'}
var CARCOL=['#ff8a3d','#4aa8ff','#37c77f','#b07cff','#ff6b9a','#f2c230'];
function carStyle(i){return '--cc:'+CARCOL[i%6]+';--pat:'+PAT[eqv().p].v}
/* ---------- nav ---------- */
var R=null, raf=0, LOSS={};
function stopRun(){if(R){R.dead=true;['timer','tunT','psgT','psgX','fxT'].forEach(function(k){if(R[k])clearTimeout(R[k])})}R=null;clearInterval(raf);try{speechSynthesis.cancel()}catch(e){}var p=document.querySelector('.psg');if(p)p.remove()}
function go(scr,g,u){stopRun();if(g!=null){S.g=g;if(u!=null)S.u=u;save()}
 if(scr==='title')title();else if(scr==='map')map();else if(scr==='unit')unitScr();else if(scr==='garage')garage();else if(scr==='dex')dex()}
function cls(){return 'screen g'+(S.g||4)}
function scenery(g){g=g||S.g||4;
 if(g===6)return '<div class="starfield"></div><div class="sun"></div><div class="planet"></div><div class="hills"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 24Q20 12 40 22T80 18T100 24V40H0z" fill="#5b4a9a"/><path d="M0 31Q25 22 50 30T100 28V40H0z" fill="#46387f"/><path d="M0 36Q30 32 60 36T100 35V40H0z" fill="#33295f"/></svg></div>';
 return '<div class="sun"></div><div class="cloud" style="top:12%;animation-duration:70s"></div><div class="cloud" style="top:26%;animation-duration:95s;animation-delay:-40s;transform:scale(.7)"></div><div class="hills"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 22Q20 8 40 20T80 16T100 22V40H0z" fill="#8fd47a"/><path d="M0 30Q25 18 50 28T100 26V40H0z" fill="#5fbf62"/><path d="M0 36Q30 30 60 35T100 34V40H0z" fill="#3fa456"/></svg><span class="tree" style="left:6%">🌲</span><span class="tree" style="left:15%;font-size:30px">🌳</span><span class="tree" style="left:78%">🌲</span><span class="tree" style="left:90%;font-size:30px">🌳</span></div>'}
function soundBtn(){return '<button class="sm icon" id="snd" title="소리">'+(S.sound?'🔊':'🔇')+'</button>'}
function bindSnd(){var b=$('#snd');if(b)b.onclick=function(){S.sound=!S.sound;save();b.textContent=S.sound?'🔊':'🔇';if(S.sound)sfx.ok(0)}}
/* ---------- title ---------- */
function title(){
 var cg=0;try{cg=Q.get('g')?0:CL.grade()}catch(e){}if(cg&&S.g!==cg){S.g=cg;S.u=0;save()}
 var ug=S.g&&S.u?'<button class="big gr resume" id="rs">'+W[S.g].ic+' '+S.g+'학년 '+S.u+'단원 이어하기</button>':'';
 app.innerHTML='<div class="screen title g4">'+scenery(4)+'<h1 class="logo">문장 기차<small>SENTENCE TRAIN</small></h1><div class="trainrun"><div class="rail"></div><div class="tr"><div style="width:120px">'+engineSVG(4)+'</div>'+['시','출','발'].map(function(w,i){return '<div class="car" style="'+carStyle(i)+';margin-left:14px"><span>'+w+'</span></div>'}).join('')+'</div></div><div class="bigbtns">'+(cg===6?'':'<button class="big o" data-g="4">🌲 4학년 출발!</button>')+(cg===4?'':'<button class="big b" data-g="6">🪐 6학년 출발!</button>')+'</div>'+ug+
 '<div class="corner bl"><a class="sm" href="teacher.html">선생님</a><a class="sm" href="'+HUB+'">다른 게임</a></div><div class="corner br"><button class="sm" id="gar">내 기차</button>'+soundBtn()+'</div></div>';
 bindSnd();
 try{CL.mount($('.corner.bl'))}catch(e){}
 app.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){ac();go('map',+b.dataset.g)}});
 var r=$('#rs');if(r)r.onclick=function(){ac();go('unit',S.g,S.u)};
 $('#gar').onclick=function(){ac();go('garage')};
}
/* ---------- map ---------- */
function medal(g,u){var c=0,t=0;for(var s=1;s<=NS;s++){var st=stars(g,u,s);t+=st;if(st)c++}
 if(c===NS&&t>=48)return 3;if(c===NS)return 2;if(c>=6)return 1;return 0}
function unitStars(g,u){var t=0;for(var s=1;s<=NS;s++)t+=stars(g,u,s);return t}
function clearN(g,u){var c=0;for(var s=1;s<=NS;s++)if(stars(g,u,s))c++;return c}
function allClear(g,u){return clearN(g,u)===NS}
function chStars(g){var t=0;for(var s=1;s<=3;s++)t+=stars(g,0,s);return t}
function map(){var g=S.g||4,port=window.innerWidth<window.innerHeight&&window.innerWidth<700;
 var cols=port?3:7,rowsN=port?5:2,pts=[],H=port?150:100,W_=100,N=13;
 for(var i=0;i<N;i++){var r=Math.floor(i/cols),c=i%cols;if(r%2===1)c=cols-1-c;pts.push([(c+.5)/cols*W_,(r+.5)/rowsN*H])}
 var doneIdx=-1;for(var u=1;u<=12;u++){if(medal(g,u)>=1)doneIdx=u-1}
 var here=Math.min(doneIdx+1,12);
 var segs='';for(var i=0;i<N-1;i++){var on=i<=doneIdx;segs+='<path d="M'+pts[i][0]+' '+pts[i][1]+' L'+pts[i+1][0]+' '+pts[i+1][1]+'" stroke="'+(on?'#ff8a3d':'#9aa3c0')+'" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke-dasharray="'+(on?'none':'6 6')+'" style="stroke-width:'+(on?'9px':'6px')+'"/>'}
 var sts='';for(var i=0;i<N;i++){var p=pts[i],uu=i+1,term=i===12,m=term?(chStars(g)>=9?3:chStars(g)>0?1:0):medal(g,uu),s=term?chStars(g):unitStars(g,uu),has=s>0;
  var tt=term?'종착역 도전':stitle(units(g)[i].title),sn=term?['🏁','']:W[g].stn[i];
  sts+='<button class="st'+(has?' on':'')+(m?' m'+m:'')+(term?' term':'')+(i===here?' here':'')+'" style="left:'+p[0]+'%;top:'+(p[1]/H*100)+'%" data-u="'+(term?0:uu)+'"><span class="sign"><span class="no">'+(term?'★':sn[0]+' '+uu)+'</span><span class="tt">'+esc(tt)+'</span><span class="stars">'+(has?'★ '+s:'')+'</span>'+(m?'<span class="md">'+['','🥉','🥈','🥇'][m]+'</span>':'')+'</span></button>'}
 var mt='<div class="maptrain" style="left:'+pts[here][0]+'%;top:calc('+(pts[here][1]/H*100)+'% - '+(port?'50':'62')+'px)">'+engineSVG(g)+'</div>';
 var tot=0,all=0;for(var u2=1;u2<=12;u2++){var mm=masteredN(g,u2);tot+=mm[0];all+=mm[1]}
 app.innerHTML='<div class="'+cls()+'">'+scenery(g)+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+W[g].ic+' '+g+'학년 '+W[g].nm+'<small>🎖 '+W[g].rk[rankIdx(g)]+' · 익힌 표현 🌟 '+tot+'/'+all+'</small></h2><button class="roundbtn" id="dx" title="도감">🎒</button><button class="roundbtn" id="gar">🚂</button></div><div class="mapwrap"><div class="map" style="aspect-ratio:'+(port?'100/165':'100/44')+'"><svg class="rails" viewBox="0 0 '+W_+' '+H+'" preserveAspectRatio="none">'+segs+'</svg>'+mt+sts+'</div></div></div>';
 $('#bk').onclick=function(){go('title')};$('#gar').onclick=function(){go('garage')};$('#dx').onclick=function(){go('dex')};
 app.querySelectorAll('.st').forEach(function(b){b.onclick=function(){ac();go('unit',g,+b.dataset.u)}});
}
window.addEventListener('resize',function(){if($('.mapwrap'))map()});
/* ---------- unit ---------- */
function starsHTML(n){return '★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>'}
function unitScr(){var g=S.g||4,u=S.u;if(!u&&u!==0)u=1;
 if(u===0){chScr(g);return}
 var U=units(g)[u-1],m=medal(g,u),ms=masteredN(g,u),wn=wordsN(g,u),sd=ST[g];
 function card(s){var d=sd[s-1],st=stars(g,u,s);return '<button class="stc'+(st?' done':'')+(d.boss?' boss':'')+(d.bonus?' bonus':'')+'" data-s="'+s+'"><span class="n">'+d.ic+' '+d.nm+'</span><span class="d">'+d.sub+'</span><span class="stars">'+starsHTML(st)+'</span></button>'}
 var body='';ZONES.forEach(function(z,zi){var h='';for(var s=z[0];s<=z[1];s++)h+=card(s);body+='<div class="unithead zh z'+(zi+1)+'"><b>'+W[g].zn[zi]+'</b></div><div class="stcards">'+h+'</div>'});
 var ac_=allClear(g,u);
 function ecard(s,d,ic,sub){var st=stars(g,u,s),bs=S.end[pk(g,u,s)]||0;return '<button class="stc end'+(ac_?'':' lock')+(st?' done':'')+'" data-s="'+s+'"><span class="n">'+ic+' '+d.nm+'</span><span class="d">'+(ac_?sub+(bs?' · 최고 '+bs:''):'🔒 18판을 모두 깨요')+'</span><span class="stars">'+starsHTML(st)+'</span></button>'}
 body+='<div class="unithead zh z5"><b>'+(g===4?'🌟 숲의 끝없는 길':'🌟 은하의 끝없는 길')+'</b></div><div class="stcards">'+ecard(19,ENDD,'♾️','하트가 다할 때까지')+ecard(20,MIRD,'🪞','거꾸로 이어요')+'</div>';
 app.innerHTML='<div class="'+cls()+'">'+scenery(g)+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+W[g].stn[u-1][0]+' '+g+'학년 '+u+'단원'+(m?' '+['','🥉','🥈','🥇'][m]:'')+'</h2><button class="roundbtn" id="nx" '+(u>=12?'style="visibility:hidden"':'')+'>▶</button></div>'+
 '<div class="unitbody"><div class="unithead"><b>'+esc(stitle(U.title))+'</b><span>'+esc(U.titleKo)+' · '+W[g].stn[u-1][1]+'</span></div><div class="mast">익힌 표현 🌟 '+ms[0]+'/'+ms[1]+' · 낱말 🌟 '+wn[0]+'/'+wn[1]+' · '+clearN(g,u)+'/'+NS+'판</div>'+body+'</div></div>';
 $('#bk').onclick=function(){go('map')};$('#nx').onclick=function(){S.u=u+1;save();unitScr()};
 app.querySelectorAll('.stc').forEach(function(b){b.onclick=function(){var s=+b.dataset.s;if(s>NS&&!ac_){sfx.bad();return}ac();play(g,u,s)}});
}
function chScr(g){
 var c=CH.map(function(d,i){var st=stars(g,0,i+1);return '<button class="stc'+(st?' done':'')+'" data-s="'+(i+1)+'"><span class="n">🏁 '+d.nm+'</span><span class="d">모든 단원에서 '+d.n+'문장</span><span class="stars">'+starsHTML(st)+'</span></button>'}).join('');
 app.innerHTML='<div class="'+cls()+'">'+scenery(g)+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+g+'학년 종착역 도전</h2><span style="width:46px"></span></div><div class="unitbody"><div class="unithead"><b>여러 단원 섞기</b></div><div class="stcards">'+c+'</div></div></div>';
 $('#bk').onclick=function(){go('map')};
 app.querySelectorAll('.stc').forEach(function(b){b.onclick=function(){ac();play(g,0,+b.dataset.s)}});
}
/* ---------- dex ---------- */
function dex(){var g=S.g||4,c=colOf(g),w=W[g];
 var h=w.ps.map(function(p,i){return c[i]?'<div class="dc on"><span>'+p[0]+'</span><b>'+p[1]+'</b></div>':'<div class="dc"><span>❔</span><b>?</b></div>'}).join('')+w.rare.map(function(r){var ok=S.gold>=r[2];return ok?'<div class="dc on rare"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>':'<div class="dc rare"><span>🔒</span><b>황금 객차 '+r[2]+'개</b></div>'}).join('');
 app.innerHTML='<div class="'+cls()+'">'+scenery(g)+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+w.ic+' 손님 도감<small>'+colN(g)+'/'+(w.ps.length+w.rare.length)+' · 황금 객차 '+S.gold+'개 · 🎖 '+w.rk[rankIdx(g)]+'</small></h2><span style="width:46px"></span></div><div class="unitbody"><div class="dcs">'+h+'</div></div></div>';
 $('#bk').onclick=function(){go(S.g?'map':'title')};
}
/* ---------- garage ---------- */
function garage(){var q=eqv();
 function row(cat,ttl,draw){var L=CATS[cat];return '<div class="row"><b>'+ttl+'</b><div class="opts">'+L.map(function(it,i){var ok=unlocked(cat,i);return '<button class="opt'+(q[cat]===i?' sel':'')+(ok?'':' lock')+'" data-c="'+cat+'" data-i="'+i+'">'+draw(it,i)+'<span class="lk">'+(ok?it.n:'🔒 ★'+need(cat,i))+'</span></button>'}).join('')+'</div></div>'}
 app.innerHTML='<div class="'+cls()+' garage">'+scenery()+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>내 기차<small>별 ★ '+totalStars()+'개</small></h2><span style="width:46px"></span></div><div class="preview"><div style="width:130px">'+engineSVG()+'</div>'+[0,1,2].map(function(i){return '<div class="car" style="'+carStyle(i)+';margin-left:14px"><span>'+['Go','!','OK'][i]+'</span></div>'}).join('')+'</div><div class="unitbody" style="padding-top:0">'+
 row('e','기관차 색',function(it){return '<i style="width:28px;height:28px;border-radius:50%;background:'+it.c+';display:block;margin-bottom:14px"></i>'})+
 row('p','객차 무늬',function(it){return '<i style="width:36px;height:24px;border-radius:6px;background:'+it.v+',#ff8a3d;display:block;margin-bottom:14px"></i>'})+
 row('f','장식',function(it){return it.s?'<svg viewBox="30 -30 36 40" width="34" height="34" style="margin-bottom:12px">'+it.s+'</svg>':'<i style="margin-bottom:14px;display:block">-</i>'})+
 row('s','연기',function(it){return '<i style="width:26px;height:26px;border-radius:50%;background:'+it.c+';box-shadow:0 0 0 2px #cdd;display:block;margin-bottom:14px"></i>'})+'</div></div>';
 $('#bk').onclick=function(){go(S.g?'map':'title')};
 app.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var c=b.dataset.c,i=+b.dataset.i;if(!unlocked(c,i)){sfx.bad();return}S.eq[c]=i;save();sfx.ok(2);garage()}});
}
/* ---------- build items ---------- */
var uid=0, USED={};
var FUNC={a:1,an:1,the:1,i:1,you:1,it:1,is:1,are:1,am:1,to:1,of:1,in:1,on:1,do:1,does:1,your:1,my:1,his:1,her:1,he:1,she:1,we:1,they:1,this:1,that:1,at:1,and:1,or:1,can:1,what:1,how:1,where:1,when:1,why:1,who:1,not:1,so:1,"it's":1,"i'm":1,"let's":1,"what's":1,"that's":1,"don't":1,"isn't":1};
function pc(key,dec,mk,dsp){return {id:++uid,key:key,disp:dsp==null?key:dsp,dec:dec?1:0,mk:mk?1:0}}
var PROPER={};
(function(){[4,6].forEach(function(g){units(g).forEach(function(U){U.sentences.map(function(x){return x.en}).concat(U.qa.map(function(x){return x.a}),U.qa.map(function(x){return x.q})).forEach(function(en){var pv='';en.replace(/[.?!]+$/,'').split(' ').forEach(function(t,i){var c=t.replace(/[.?!,]+$/,'');if(i>0&&!/[.?!]$/.test(pv)&&/^[A-Z]/.test(c)&&!isI(c)&&c.length>1)PROPER[c]=1;pv=t})});U.words.forEach(function(w){if(/^[A-Z]/.test(w.en))PROPER[w.en]=1})})})})();
function caseFor(k,idx){if(isI(k))return k;if(idx===0)return k.charAt(0).toUpperCase()+k.slice(1);if(PROPER[k])return k;return k.charAt(0).toLowerCase()+k.slice(1)}
function decoyPool(g,u){var out=[],seen={},U=units(g)[u-1];U.sentences.concat(U.qa.map(function(x){return {en:x.a}})).forEach(function(s){parseEn(s.en).tokens.forEach(function(t,ti){var k=t.replace(/[.?!]+$/,'');if(!k||seen[k.toLowerCase()])return;seen[k.toLowerCase()]=1;var kk=caseFor(k,1);out.push({key:kk,disp:kk})})});return out}
function wordsOf(g,u){return units(g)[u-1].words}
function plainW(w,lo,hi){return /^[A-Za-z]+$/.test(w.en)&&w.en.length>=lo&&w.en.length<=(hi||99)}
function clearUsed(pre){for(var k in USED)if(k.indexOf(pre)===0)delete USED[k]}
function byM(l,mm,g,f){return shuf(l).sort(function(a,b){return (mm[mkey(g,f(a))]?1:0)-(mm[mkey(g,f(b))]?1:0)})}
function pickW(g,u,n,f){var all=wordsOf(g,u),pre='w:'+g+'|'+u+'|',l=all.filter(function(w){return (!f||f(w))&&!USED[pre+w.en]});
 if(l.length<n){clearUsed(pre);l=all.filter(function(w){return !f||f(w)})}
 l=byM(l,S.wm,g,function(w){return w.en});var out=l.slice(0,n);out.forEach(function(w){USED[pre+w.en]=1});return out}
function sentPool(g,u,min){var l=uniq(g,u);if(min){var f=l.filter(function(x){return parseEn(x.en).tokens.length>=min});if(f.length>=3)l=f}return l}
function pickS(g,u,n,min){var pre='s:'+g+'|'+u+'|',all=sentPool(g,u,min),l=all.filter(function(x){return !USED[pre+x.en]});
 if(l.length<n){clearUsed(pre);l=all}
 l=byM(l,S.mast,g,function(x){return x.en});var out=l.slice(0,n);while(out.length<n)out.push(rnd(l));out.forEach(function(x){USED[pre+x.en]=1});return shuf(out)}
function qaBases(g,u,n){var U=units(g)[u-1],pre='q:'+g+'|'+u+'|',all=U.qa.map(function(x){return {en:x.a,ko:x.ko[1],q:x.q,qko:x.ko[0],u:u}}),l=all.filter(function(x){return !USED[pre+x.en]});
 if(l.length<n){clearUsed(pre);l=all}
 l=byM(l,S.mast,g,function(x){return x.en});var out=l.slice(0,n);while(out.length<n)out.push(rnd(l));out.forEach(function(x){USED[pre+x.en]=1});return shuf(out)}
function lett(excl,n,up){var ex={};excl.forEach(function(c){ex[c.toLowerCase()]=1});var out=shuf('abcdefghijklmnopqrstuvwxyz'.split('')).filter(function(c){return !ex[c]}).slice(0,n);return up?out.map(function(c){return c.toUpperCase()}):out}
function emj(w){return w.emoji?'<span class="em">'+w.emoji+'</span>':''}
function timeFor(g,it,def){var n=it.need.length,t,m=it.mode;
 if(m==='fill')t=(g===4?9+4*it.gaps.length:8+3.5*it.gaps.length)+(it.tokens.length>6?3:0);
 else if(m==='spell'||m==='spellL')t=(g===4?7:6)+1.9*n;
 else if(m==='miss')t=7+3.2*it.gaps.length;
 else if(m==='first')t=6+3.4*n;
 else if(m==='cargo'||m==='wmatch')t=8+3.6*n;
 else if(m==='hear')t=12+3.6*n;
 else if(m==='qmatch'||m==='fork')t=(m==='fork'?12+4*n:10+3*n)+ENGR.extra(it.pool.map(function(c){return c.key}).concat(m==='qmatch'?it.src.map(function(x){return x.q}):[]),8,40); // 문장을 여럿 읽는 판은 글자 수만큼 더
 else if(m==='fake')t=9+2.2*it.tokens.length+(n>1?6:0);
 else if(m==='chunk'||m==='chunkL')t=8+3*n;
 else t=g===4?10+3*n:9+2.4*n;
 if(it.tun)t+=3;if(m==='listen')t+=4;if(m==='dialog')t+=3;if(it.rev)t+=4;
 return Math.max(8,Math.round(t*(def.tf||1)))}
/* 문장 단위: 뜻·듣기·빈칸·대화·터널·후진 */
function bSent(g,u,def,src,mode,opt){
 opt=opt||{};var base=src||(mode==='dialog'?qaBases(g,u,1)[0]:pickS(g,u,1)[0]);
 var P=parseEn(base.en),tk=P.tokens,mark=P.mark,it={mode:mode,en:base.en,ko:base.ko,q:base.q,qko:base.qko,u:base.u,src:base,tokens:tk,mark:mark,view:'seq',tun:!!opt.tun,rev:!!opt.rev,mastL:[{t:'s',en:base.en}],d1:base.en,d2:base.ko};
 var pool=[],needL=[],gaps=null;
 if(mode==='fill'){
  var idx=tk.map(function(_,i){return i}),good=idx.filter(function(i){return tk[i].replace(/[^A-Za-z]/g,'').length>=3&&!/\d/.test(tk[i])});if(good.length<1)good=idx;
  var ng=tk.length<=4?1:2;gaps=shuf(good).slice(0,Math.min(ng,good.length)).sort(function(a,b){return a-b});
  gaps.forEach(function(i){needL.push(tk[i]);pool.push(pc(tk[i],0,0,disp(g,tk[i],i)))});
 }else{
  tk.forEach(function(t,i){needL.push(t);pool.push(pc(t,0,0,disp(g,t,i)))});
  if(mark){needL.push(mark);pool.push(pc(mark,0,1))}
 }
 var nd=Math.min(def.dec||0,g===4?2:3);
 var low={};tk.forEach(function(t){low[t.toLowerCase().replace(/[.?!]+$/,'')]=1});
 var dp=shuf(decoyPool(g,base.u||u).filter(function(d){return !low[d.key.toLowerCase()]}));
 for(var i=0;i<nd&&i<dp.length;i++)pool.push(pc(dp[i].key,1,0,dp[i].disp));
 if(mode!=='fill'&&mark){var alt=mark==='?'?'.':mark==='.'?'?':'';if(alt)pool.push(pc(alt,1,1))}
 it.mkIdx=(mode==='fill'||!mark)?-1:(opt.rev?0:needL.length-1);
 if(opt.rev)needL.reverse();
 var sp=shuf(pool),tries=0;while(tries++<6&&sp.length>2&&sp.filter(function(c){return !c.dec}).map(function(c){return c.key}).join('|')===needL.join('|'))sp=shuf(pool);
 it.need=needL;it.gaps=gaps;it.pool=sp;
 if((mode==='meaning'||mode==='dialog')&&!opt.rev)it.paths=ENGR.orders(tk).length>1?ENGR.orders(tk):null; // 뜻이 같은 다른 어순도 받아요
 var ko=esc(it.ko);
 if(mode==='meaning')it.prompt='<div class="bubble">'+ko+(opt.rev?'<small>⏪ 끝낱말부터 이어요</small>':'')+'</div>';
 else if(mode==='fill')it.prompt='<div class="bubble">'+ko+'<small>빠진 칸을 채워요</small></div>';
 else if(mode==='dialog'){it.say=it.q;it.autoSay=1;it.prompt='<button class="spk" id="spk">🔊</button><div class="bubble"><span class="q">'+esc(it.q)+'</span><small>'+esc(it.qko)+'</small><small style="color:#b83f1f">대답: '+ko+'</small></div>'}
 else if(mode==='listen'){it.listen=it.en;it.autoSay=1}
 it.time=timeFor(g,it,def);return it}
/* 낱말 단위: 글자 */
function bSpell(g,u,def,src,listen){
 var w=src||pickW(g,u,1,function(x){return plainW(x,3,g===4?7:12)})[0]||pickW(g,u,1,function(x){return plainW(x,2)})[0];
 var L=w.en.split(''),pool=L.map(function(c,i){return pc(c,0,0,i===0?c.toLowerCase():c)});lett(L,def.rush?1:2,/^[A-Z]/.test(w.en)&&false).forEach(function(c){pool.push(pc(c,1))});
 var it={mode:listen?'spellL':'spell',en:w.en,ko:w.ko,src:w,view:'seq',lt:1,need:L.slice(),pool:shuf(pool),mastL:[{t:'w',en:w.en}],d1:w.en,d2:w.ko};
 var pr='<div class="bubble">'+emj(w)+esc(w.ko)+'</div>';
 if(listen){it.listen=w.en;it.autoSay=1;it.peekHTML=pr;it.peekLbl='뜻 보기'}else it.prompt=pr;
 it.time=timeFor(g,it,def);return it}
function bMiss(g,u,def,src){
 var w=src||pickW(g,u,1,function(x){return plainW(x,3,8)})[0]||pickW(g,u,1,function(x){return plainW(x,2)})[0];
 var L=w.en.split(''),ng=L.length<=4?1:2,gaps=shuf(L.map(function(_,i){return i})).slice(0,ng).sort(function(a,b){return a-b}),nd=[],pool=[];
 gaps.forEach(function(i){nd.push(L[i]);pool.push(pc(L[i],0,0,i===0?L[i].toLowerCase():L[i]))});lett(L,def.rush?1:2).forEach(function(c){pool.push(pc(c,1))});
 var it={mode:'miss',en:w.en,ko:w.ko,src:w,view:'seq',lt:1,tokens:L,mark:'',gaps:gaps,need:nd,pool:shuf(pool),mastL:[{t:'w',en:w.en}],d1:w.en,d2:w.ko};
 it.prompt='<div class="bubble">'+emj(w)+esc(w.ko)+'<small>빠진 글자를 채워요</small></div>';it.time=timeFor(g,it,def);return it}
function chunksOf(w){var L=w.length,parts=Math.max(2,Math.round(L/3)),b=Math.floor(L/parts),r=L%parts,out=[],p=0;for(var i=0;i<parts;i++){var sz=b+(i<r?1:0);out.push(w.substr(p,sz));p+=sz}return out}
function bChunk(g,u,def,src,listen){
 var w=src;if(!w){var all=wordsOf(g,u).filter(function(x){return plainW(x,3)}),lo=6;while(lo>3&&all.filter(function(x){return x.en.length>=lo}).length<4)lo--;w=pickW(g,u,1,function(x){return plainW(x,lo)})[0]}
 var ch=chunksOf(w.en),ex={};ch.forEach(function(c){ex[c.toLowerCase()]=1});
 var cand=[];wordsOf(g,u).forEach(function(x){if(!/^[A-Za-z]+$/.test(x.en)||x.en===w.en)return;for(var i=0;i+3<=x.en.length;i++)cand.push(x.en.substr(i,3))});
 cand=shuf(cand).filter(function(c){return !ex[c.toLowerCase()]});var dec=[];cand.forEach(function(c){if(dec.length<(def.rush?1:2)&&dec.indexOf(c)<0&&dec.every(function(d){return d.toLowerCase()!==c.toLowerCase()}))dec.push(c)});
 ['ing','ver','est','tio'].forEach(function(c){if(dec.length<(def.rush?1:2)&&!ex[c]&&dec.indexOf(c)<0)dec.push(c)});
 var pool=ch.map(function(c,i){return pc(c,0,0,i===0?c.charAt(0).toLowerCase()+c.slice(1):c)});dec.forEach(function(c){pool.push(pc(c,1,0,c.toLowerCase()))});
 var it={mode:listen?'chunkL':'chunk',en:w.en,ko:w.ko,src:w,view:'seq',lt:1,need:ch,pool:shuf(pool),mastL:[{t:'w',en:w.en}],d1:w.en,d2:w.ko};
 var pr='<div class="bubble">'+emj(w)+esc(w.ko)+'<small>조각을 이어요</small></div>';
 if(listen){it.listen=w.en;it.autoSay=1;it.peekHTML=pr;it.peekLbl='뜻 보기'}else it.prompt=pr;
 it.time=timeFor(g,it,def);return it}
function koOverlap(a,b){return a.indexOf(b)>=0||b.indexOf(a)>=0}
function bCargo(g,u,def,src,mode){
 var cnt=def.cnt||3,ws=src;
 if(!ws){var f=mode==='cargo'?function(w){return !!w.emoji}:null,tries=0;do{ws=pickW(g,u,cnt,f);var okd=true;for(var i=0;i<ws.length;i++)for(var j=i+1;j<ws.length;j++){if(mode==='cargo'?ws[i].emoji===ws[j].emoji||ENGR.near(ws[i].en,ws[j].en):koOverlap(ws[i].ko,ws[j].ko))okd=false}}while(!okd&&++tries<40)}
 var ents=ws.map(function(w){return w.en}),ex={};
 var dp=shuf(wordsOf(g,u)).filter(function(w){if(ents.indexOf(w.en)>=0)return false;if(mode==='cargo')return !!w.emoji&&!ws.some(function(x){return x.emoji===w.emoji||ENGR.near(x.en,w.en)});return !ws.some(function(x){return koOverlap(x.ko,w.ko)})});
 var nd=Math.min(def.rush?1:(def.dec||2),dp.length),pool=ws.map(function(w){return pc(w.en)});for(var i=0;i<nd;i++)pool.push(pc(dp[i].en,1));
 var it={mode:mode,en:ents.join(' '),ko:'',src:ws,view:'seq',need:ents,pool:shuf(pool),mastL:ws.map(function(w){return {t:'w',en:w.en}}),d1:ents.join(' · '),d2:ws.map(function(w){return w.ko}).join(' · '),sp:ents.join('. ')};
 it.lblc=mode==='cargo'?'em':'tx';it.lbl=ws.map(function(w){return mode==='cargo'?w.emoji+(ENGR.vague(w.en)?'<i class="kl">'+esc(w.ko.replace(/\(.*?\)/g,'').split(',')[0])+'</i>':''):esc(w.ko)});
 it.prompt='<div class="bubble sm">'+(mode==='cargo'?'📦 그림에 맞는 낱말을 실어요':'🤝 뜻에 맞는 낱말을 실어요')+'</div>';
 it.time=timeFor(g,it,def);return it}
function bFirst(g,u,def,src){
 var cnt=def.cnt||4,ws=src||pickW(g,u,cnt,function(w){return !!w.emoji&&plainW(w,3,9)});
 var nd=ws.map(function(w){return w.en.charAt(0)}),pool=nd.map(function(c){return pc(c)});
 lett(nd,def.rush?1:(def.dec||1),false).forEach(function(c){pool.push(pc(c,1))});pool.forEach(function(c){c.disp=c.key.toLowerCase()});
 var it={mode:'first',en:ws.map(function(w){return w.en}).join(' '),ko:'',src:ws,view:'seq',lt:1,need:nd,pool:shuf(pool),mastL:ws.map(function(w){return {t:'w',en:w.en}}),d1:ws.map(function(w){return w.en}).join(' · '),d2:ws.map(function(w){return w.ko}).join(' · '),sp:ws.map(function(w){return w.en}).join('. ')};
 it.lblc='em em2';it.lbl=ws.map(function(w){return w.emoji+'<b class="blank">_'+esc(w.en.slice(1))+'</b>'});
 it.prompt='<div class="bubble sm">🅰️ 첫 글자를 맞춰요</div>';it.time=timeFor(g,it,def);return it}
function bHear(g,u,def,src){
 var cnt=def.cnt||3,ws=src||pickW(g,u,cnt),ents=ws.map(function(w){return w.en});
 var dp=shuf(wordsOf(g,u)).filter(function(w){return ents.indexOf(w.en)<0}),nd=Math.min(def.rush?1:(def.dec||2),dp.length),pool=ents.map(function(e){return pc(e)});for(var i=0;i<nd;i++)pool.push(pc(dp[i].en,1));
 var it={mode:'hear',en:ents.join(' '),ko:'',src:ws,view:'seq',need:ents,pool:shuf(pool),mastL:ws.map(function(w){return {t:'w',en:w.en}}),d1:ents.join(' · '),d2:ws.map(function(w){return w.ko}).join(' · '),sp:ents.join('. ')};
 it.lblc='nm';it.lbl=ents.map(function(_,i){return '①②③④⑤'.charAt(i)});
 it.listen=ents.join('. ');it.autoSay=1;it.peekHTML='<div class="bubble">'+ents.join(' · ')+'</div>';
 it.time=timeFor(g,it,def);return it}
function bQm(g,u,def,src){
 var U=units(g)[u-1],cnt=def.cnt||3,ents=src;
 if(!ents){var seenA={},list=[];shuf(U.qa).forEach(function(x){if(!seenA[x.a]){seenA[x.a]=1;list.push(x)}});
  // 대답을 서로 바꿔도 말이 되는 짝은 함께 내지 않아요. 단원 안에서 모자라면 다른 단원에서 데려와요
  var out=[],add=function(x){if(out.length<cnt&&out.indexOf(x)<0&&!out.some(function(y){return y.a===x.a||ENGR.fits(y.q,x.a)||ENGR.fits(x.q,y.a)}))out.push(x)};list.forEach(add);
  if(out.length<cnt)shuf(units(g).slice(0,Math.max(u,3))).forEach(function(V){shuf(V.qa).forEach(add)});ents=out.slice(0,cnt)}
 var ans=ents.map(function(x){return x.a}),acc=ents.map(function(x){return [x.a]});
 var free=function(x){return ans.indexOf(x.a)<0&&!ents.some(function(e){return ENGR.fits(e.q,x.a)})};
 var dpool=U.qa.filter(free).map(function(x){return x.a});
 if(!dpool.length)units(g).forEach(function(V,i){if(Math.abs(i+1-u)<=2)V.qa.forEach(function(x){if(free(x))dpool.push(x.a)})});
 var pool=ans.map(function(a){return pc(a,0,0,a)});if(dpool.length&&!def.rush||(def.rush&&dpool.length&&Math.random()<.5))pool.push(pc(rnd(dpool),1));
 var it={mode:'qmatch',en:ans.join(' '),ko:'',src:ents,view:'seq',wide:1,need:ans.slice(),acc:acc.map(function(a){return a.slice()}),pool:shuf(pool),mastL:ans.map(function(a){return {t:'s',en:a}}),d1:'🔗 연결 완료!',d2:ents.map(function(x){return x.ko[1]}).join(' · '),sp:ans[ans.length-1]};
 it.lblc='tx';it.lbl=ents.map(function(x){return '<span class="q">'+esc(x.q)+'</span>'});
 it.prompt='<div class="bubble sm">🔗 질문에 맞는 대답을 연결해요</div>';it.time=timeFor(g,it,def);return it}
function sstart(tk,i){return i===0||/[.?!]$/.test(tk[i-1])}
var FUNC2={which:1,because:1,these:1,those:1,there:1,here:1,some:1,any:1,then:1,now:1,just:1,very:1,too:1,also:1,yes:1,no:1,please:1,with:1,for:1,from:1,by:1,as:1,if:1,but:1,than:1,be:1,was:1,were:1,have:1,has:1,will:1,would:1,should:1,could:1,may:1,must:1,know:1,been:1,twice:1,once:1,times:1,time:1,take:1,get:1,go:1,make:1,like:1,want:1,see:1,look:1,eat:1,play:1,wash:1,use:1};
function fakeWords(g,u,tk){var low={};tk.forEach(function(t){low[t.toLowerCase().replace(/[.?!,]+$/,'')]=1});var out=[],seen={};
 for(var uu=u;uu>=1&&out.length<8;uu--)wordsOf(g,uu).forEach(function(w){var e=w.en;if(!/^[a-z]{3,9}$/.test(e)||low[e]||seen[e]||FUNC[e]||FUNC2[e]||PROPER[e])return;seen[e]=1;out.push(e)});
 return out}
function corrupt(g,u,tk,k){
 var uw={};wordsOf(g,u).forEach(function(w){uw[w.en.toLowerCase()]=1});
 var A=[],B=[],Z=[];
 tk.forEach(function(t,i){if(i>0&&sstart(tk,i))return;var c=t.replace(/[.?!,]+$/,''),lw=c.toLowerCase();
  var ok=!FUNC[lw]&&!FUNC2[lw]&&/^[A-Za-z]{3,}$/.test(c)&&!PROPER[c];
  if(!ok){if(!FUNC[lw]&&c.replace(/[^A-Za-z]/g,'').length>=3&&!/\d/.test(c))Z.push(i);return}
  if(i===0)Z.unshift(i);else if(uw[lw])A.push(i);else B.push(i)});
 var main=shuf(A).concat(shuf(B)),pick=(main.length?main:Z).slice(0,k),show=tk.slice(),used={};
 var dp=shuf(fakeWords(g,u,tk));
 if(dp.length<3)dp=dp.concat(shuf(decoyPool(g,u).filter(function(d){return !tk.some(function(t){return t.toLowerCase().replace(/[.?!,]+$/,'')===d.key.toLowerCase()})&&!/\d/.test(d.key)&&d.key.length>=3&&!FUNC[d.key]&&!FUNC2[d.key]&&!/'/.test(d.key)}).map(function(d){return d.key})));
 pick.forEach(function(i){var d=null;for(var j=0;j<dp.length;j++){if(!used[dp[j]]){d=dp[j];break}}if(!d)d='window';used[d]=1;var tr=(tk[i].match(/[.?!,]+$/)||[''])[0];show[i]=caseFor(d,i)+tr});
 return {show:show,idx:pick.sort(function(a,b){return a-b})}}
function bFake(g,u,def,src){
 var sp=src||(function(){var b,P,c,t=0;do{b=pickS(g,u,1,4)[0];P=parseEn(b.en);c=corrupt(g,u,P.tokens,def.two&&P.tokens.length>=5?2:1)}while(!c.idx.length&&++t<12);return {base:b,show:c.show,idx:c.idx}})();
 var base=sp.base,P=parseEn(base.en);
 var it={mode:'fake',en:base.en,ko:base.ko,u:base.u,src:sp,view:'fake',tokens:P.tokens,mark:P.mark,show:sp.show,fakeIdx:sp.idx,found:{},bad:{},need:sp.idx.map(function(i){return P.tokens[i]}),pool:[],mastL:[{t:'s',en:base.en}],d1:base.en,d2:base.ko};
 it.prompt='<div class="bubble">'+esc(base.ko)+'<small>🔧 가짜 객차를 '+(sp.idx.length>1?'모두 ':'')+'눌러요</small></div>';it.time=timeFor(g,it,def);return it}
function swapFake(tk,mark){var n=tk.length,j,out=tk.slice();if(n>=3){var js=[];for(var i=1;i<n-1;i++)if(tk[i]!==tk[i+1]&&!sstart(tk,i)&&!sstart(tk,i+1)&&!/[.?!,]$/.test(tk[i])&&!/[.?!,]$/.test(tk[i+1]))js.push(i);if(js.length){j=rnd(js);var t=out[j];out[j]=out[j+1];out[j+1]=t;var s=out.join(' ')+mark;return ENGR.alsoOK(tk.join(' ')+mark,s)?null:s}}
 return null}
function bFork(g,u,def,src){
 var cnt=def.cnt||3,uset={};uniq(g,u).forEach(function(x){uset[x.en]=1});
 var ents=src;
 if(!ents){var bs=pickS(g,u,cnt,3),kos={};bs=bs.filter(function(b){if(kos[b.ko])return false;kos[b.ko]=1;return true});ents=[];bs.forEach(function(b){var P=parseEn(b.en),f=null,tries=0;while(!f&&tries++<12){var s=(Math.random()<.4)?swapFake(P.tokens,P.mark):null;if(!s){var c=corrupt(g,u,P.tokens,1);s=c.show.join(' ')+P.mark}if(s!==b.en&&!uset[s])f=s}if(f)ents.push({en:b.en,ko:b.ko,f:f})});
  var seen={};ents=ents.filter(function(e){if(seen[e.f])return false;seen[e.f]=1;return true});
  if(ents.length<2&&!def.retryF){def.retryF=1;var r=bFork(g,u,def,null);def.retryF=0;return r}}
 var pool=[];ents.forEach(function(e){pool.push(pc(e.en,0,0,e.en));pool.push(pc(e.f,1,0,e.f))});
 var it={mode:'fork',en:ents.map(function(e){return e.en}).join(' '),ko:'',src:ents,view:'seq',wide:1,need:ents.map(function(e){return e.en}),pool:shuf(pool),mastL:ents.map(function(e){return {t:'s',en:e.en}}),d1:'🔀 선로 연결!',d2:ents.map(function(e){return e.ko}).join(' · '),sp:ents[ents.length-1].en};
 it.lblc='tx';it.lbl=ents.map(function(e){return esc(e.ko)});
 it.prompt='<div class="bubble sm">🔀 뜻에 맞는 선로를 골라요</div>';it.time=timeFor(g,it,def);return it}
var B={
 meaning:function(g,u,d,s){return bSent(g,u,d,s,'meaning')},listen:function(g,u,d,s){return bSent(g,u,d,s,'listen')},fill:function(g,u,d,s){return bSent(g,u,d,s,'fill')},dialog:function(g,u,d,s){return bSent(g,u,d,s,'dialog')},
 tunnel:function(g,u,d,s){return bSent(g,u,d,s,'meaning',{tun:1})},reverse:function(g,u,d,s){return bSent(g,u,d,s,'meaning',{rev:1})},
 spell:function(g,u,d,s){return bSpell(g,u,d,s,0)},spellL:function(g,u,d,s){return bSpell(g,u,d,s,1)},miss:bMiss,first:bFirst,
 cargo:function(g,u,d,s){return bCargo(g,u,d,s,'cargo')},wmatch:function(g,u,d,s){return bCargo(g,u,d,s,'wmatch')},hear:bHear,
 chunk:function(g,u,d,s){return bChunk(g,u,d,s,0)},chunkL:function(g,u,d,s){return bChunk(g,u,d,s,1)},qmatch:bQm,fork:bFork,fake:bFake};
function mk(g,u,kind,def,src){var it=B[kind](g,u,def,src);it.kind=kind;it.uu=u;it.def=def;it.ptr=0;it.retry=false;it.wrong=0;it.hint=false;return it}
function ru(g,u,pr){if(u>1&&Math.random()<pr)return 1+Math.floor(Math.random()*(u-1));return u}
function stageKinds(def){return def.k==='mix'?['meaning','fill','listen','meaning','fill']:def.k==='mix2'?['meaning','listen','fill','dialog','listen','fill']:null}
function buildStage(g,u,s){
 USED={};var def=stageDef(g,u,s),items=[],gen=null,modes=['meaning','listen','fill'];
 if(u===0){var us=shuf(units(g).map(function(_,i){return i+1}));for(var i=0;i<def.n;i++){var uu=us[i%12];var m=s===1?(i%2?'listen':'meaning'):rnd(modes);if(s===3&&i%3===2)m='fill';items.push(mk(g,uu,m,def))}return {def:def,items:items}}
 if(def.k==='rush'){var rk=RUSHK[g];gen=function(){return mk(g,u,rnd(rk),{dec:1,tf:1,cnt:2,rush:1,k:'x'})};items=[gen()]}
 else if(def.k==='endless'){var ek=def.mir?['reverse']:ENDK[g];gen=function(){var n=R?R.done:0,d={dec:n>8?2:1,tf:Math.max(.6,1-.02*n),k:'x',cnt:3,hard:n>8,two:n>12};return mk(g,ru(g,u,.2),rnd(ek),d)};items=[gen()]}
 else if(def.k==='mix'||def.k==='mix2'||def.k==='boss'){var ks=def.boss?shuf(BOSSK[g]):shuf(stageKinds(def));for(var j=0;j<def.n;j++){var kd=ks[j%ks.length],un=def.boss&&j%4===3?ru(g,u,1):u;items.push(mk(g,un,kd,def))}}
 else for(var q=0;q<def.n;q++)items.push(mk(g,u,def.k,def));
 return {def:def,items:items,gen:gen}}
/* ---------- play ---------- */
function heart(){return '<svg viewBox="0 0 24 24"><path d="M12 21C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 14z" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/></svg>'}
function play(g,u,s){
 stopRun();ac();S.g=g;if(u)S.u=u;save();try{CL.begin()}catch(e){}
 var B_=buildStage(g,u,s),def=B_.def;
 var lv=LOSS[pk(g,u,s)]||0;R={mult:lv>=3?1.5:lv>=2?1.25:1,g:g,u:u,s:s,def:def,queue:B_.items.slice(),gen:B_.gen,total:B_.items.length,done:0,hearts:3,wrong:0,newM:0,newW:0,redo:0,fast:0,streak:0,missed:[],gold:0,psgN:0,taps:0,items:0,cur:null,lock:false,run:false,dead:false,lastWind:0,t0:performance.now()};
 if(def.rush){R.t=AUTO?def.gt/FF:def.gt;R.tmax=R.t}
 var ttl=u===0?g+'학년 종착역 · '+def.nm:'Unit '+u+' · '+def.nm;
 app.innerHTML='<div class="'+cls()+' playscr z'+(u===0?1:zoneOf(s))+(def.boss?' bossz':'')+'">'+scenery(g)+
 '<div class="hud"><button class="roundbtn" id="bk">◀</button><div class="ttl">'+esc(ttl)+'<div class="dots" id="dots"></div></div><div class="hearts" id="hts"></div><div class="lamps" id="lamps"><i class="r"></i><i class="y"></i><i class="g"></i></div><div class="clock" id="clk"><span id="clkn">0</span></div>'+soundBtn()+'</div>'+
 '<div class="prompt" id="prompt"></div><div class="stage"><div class="trackwrap"><div class="track" id="track"></div></div></div><div class="msg" id="msg"></div><div class="yard" id="yard"></div><div class="cmb" id="cmb"></div></div>';
 bindSnd();$('#bk').onclick=function(){go(u===0?'map':'unit',g,u)};
 drawHearts();nextItem();loop();
}
function drawHearts(){if(R.def.rush){$('#hts').innerHTML='<span class="gift">'+W[R.g].bonus+' <b id="gn">'+R.done+'</b></span>';return}$('#hts').innerHTML=[0,1,2].map(function(i){return '<span class="'+(i<R.hearts?'':'lost')+'">'+heart()+'</span>'}).join('')}
function modTag(){var k=R.cur&&R.cur.modK,m=R.mod&&R.mod.n>0?R.mod.k:k;var t=(R.cur&&R.cur.modK?R.cur.modK:null);return (t?'<span class="mt '+t+'">'+(t==='fast'?'🚄':'🐢')+'</span>':'')+(R.shield?'<span class="mt sh">🛡️</span>':'')}
function drawDots(){var d=R.def,h='';
 if(d.rush){var g=$('#gn');if(g)g.textContent=R.done;$('#dots').innerHTML='';return}
 if(d.endless){$('#dots').innerHTML='<span class="cnt">🚂 '+R.done+'칸</span>'+modTag();return}
 if(d.boss){var hp=Math.max(0,1-R.done/R.total);$('#dots').innerHTML='<span class="bs">'+W[R.g].boss[0]+'</span><div class="hpbar"><em style="width:'+Math.round(hp*100)+'%"></em></div>'+modTag();return}
 for(var i=0;i<R.total;i++)h+='<i class="'+(i<R.done?'d':i===R.done?'c':'')+'"></i>';$('#dots').innerHTML=h+modTag()}
function clearPsg(){if(R&&R.psgX){clearTimeout(R.psgX);R.psgX=0}var p=document.querySelector('.psg');if(p)p.remove()}
function fxAt(x,y,txt,cls){var d=document.createElement('div');d.className='fxt '+(cls||'');d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);setTimeout(function(){d.remove()},900)}
function burst(el,n,col){if(!el||AUTO&&FF>3)return;var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(var i=0;i<n;i++){var d=document.createElement('i');d.className='spk2';d.style.left=x+'px';d.style.top=y+'px';d.style.background=col||'#ffe680';document.body.appendChild(d);var a=Math.random()*6.283,l=26+Math.random()*34;d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*l+'px,'+(Math.sin(a)*l-14)+'px) scale(.2)',opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'});(function(d){setTimeout(function(){d.remove()},560)})(d)}}
function comboUp(){R.combo=(R.combo||0)+1;var n=R.combo,b=$('#cmb');if(!b)return;if(n<3){b.className='cmb';return}
 var P=$('#prompt'),pr=P?P.getBoundingClientRect():null;if(pr)b.style.top=Math.round(pr.bottom+6)+'px';
 b.textContent='🔥 '+n+'연속';b.className='cmb on'+(n>=10?' hot':n>=5?' warm':'');void b.offsetWidth;b.classList.add('pop');
 if(n%5===0){var add=n>=10?2:1;R.t+=add;if(R.def.rush)R.t=Math.min(R.t,R.tmax);else R.tmax=Math.max(R.tmax,R.t);sfx.combo(n);var ck=$('#clk');if(ck){var cr=ck.getBoundingClientRect();fxAt(cr.left+cr.width/2,cr.bottom+8,'+'+add+'초','gd')}if(pr)fxAt(window.innerWidth/2,pr.bottom+70,n>=15?'최고예요!':n>=10?'굉장해요!':'좋아요!','big');if(!AUTO||FF<=3){var e=$('.eng');burst(e,10,'#fff')}}}
function comboBreak(){if((R.combo||0)>=3){var b=$('#cmb');if(b){b.className='cmb off'}}R.combo=0}
function toast(txt,cls){var d=document.createElement('div'),ck=$('#clk'),r=ck?ck.getBoundingClientRect():{left:20,bottom:60};d.className='pen '+(cls||'');d.textContent=txt;d.style.left=Math.max(6,r.left-90)+'px';d.style.top=(r.bottom+2)+'px';document.body.appendChild(d);setTimeout(function(){d.remove()},1300)}
function maybePsg(it){if(!R||R.def.rush||it.retry||Math.random()>.22)return;var g=R.g,un=unc(g);if(!un.length)return;var idx=rnd(un);R.psgT=setTimeout(function(){showPsg(it,idx)},T(1500))}
function showPsg(it,idx){if(!R||R.dead||R.over||R.cur!==it)return;clearPsg();var p=W[R.g].ps[idx],d=document.createElement('button');d.className='psg';d.innerHTML='<span>'+p[0]+'</span><small>손님!</small>';d.style.top=(27+Math.random()*8)+'%';d.style.right=(3+Math.random()*8)+'%';
 d.onclick=function(){if(!R||R.dead)return;var c=colOf(R.g);if(!c[idx]){c[idx]=1;R.psgN++;save()}d.remove();sfx.psg();R.t=Math.min(R.tmax+4,R.t+2);toast(p[0]+' '+p[1]+' 손님이 탔어요! +2초','gd')};
 app.firstChild.appendChild(d);R.psgX=setTimeout(clearPsg,T(5500))}
function tunOn(it,delay){R.tunT=setTimeout(function(){if(!R||R.dead||R.cur!==it||R.over)return;var P=$('#prompt');P.innerHTML='<button class="lamp" id="lp">🌑 터널이에요! <span>🔦 다시 보기 -'+(R.g===4?1:2)+'초</span></button>';$('#lp').onclick=function(){if(!R||!R.run||R.over)return;R.t-=(R.g===4?1:2);P.innerHTML=it.prompt;tunOn(it,R.g===4?3800:2800)}},delay)}
function nextItem(){
 if(R.dead)return;
 if(!R.queue.length){if(R.gen)R.queue.push(R.gen());else{endStage(true);return}}
 var it=R.cur=R.queue.shift();R.items++;
 R.lock=false;R.run=false;R.over=false;if(!R.def.rush){R.t=it.time*R.mult;if(R.mod&&R.mod.n>0){R.mod.n--;it.modK=R.mod.k;R.t*=R.mod.k==='fast'?.75:1.3;if(R.mod.k==='fast')it.fastMod=1;if(R.mod.n<=0)R.mod=null}
  it.at=performance.now();R.full=0;if(R.idleN){R.full=R.t;R.t=Math.min(R.t,6)}R.tmax=R.t} // 한 문제를 손도 안 대고 보내면 다음 기차는 곧 떠나요
 clearPsg();drawDots();$('#msg').innerHTML='';$('#msg').className='msg';
 var P=$('#prompt');
 if(it.listen){var tts=ttsOK()&&S.sound;it.say=it.listen;P.innerHTML='<button class="spk pulse" id="spk">🔊</button><div id="lt"></div>';var ph=it.peekHTML||'<div class="bubble">'+esc(it.en)+'</div>';if(!tts){it.hintAuto=1;revealText(it,ph)}else{$('#lt').innerHTML='<button class="peek" id="pk">🔇 소리가 안 나요</button>';$('#pk').onclick=function(){if(ttsTried&&!ttsStarted){ttsFail=2}else it.hint=true;it.hintAuto=1;revealText(it,ph)}}}
 else P.innerHTML=it.prompt;
 var sp=$('#spk');if(sp)sp.onclick=function(){ac();speak(it.say,R.g,true)};
 setGold(it);renderTrack();renderYard();
 var st0=function(){R.timer=setTimeout(function(){if(R.dead)return;R.run=true;R.last=performance.now();R.lastWind=R.last;if(it.autoSay)speak(it.say,R.g);if(it.tun)tunOn(it,R.g===4?5500:3800);maybePsg(it)},T(500))};
 if(pickDue(it))showPick(st0);else st0();
}
var PICKOK=(!AUTO||Q.has('pick'))&&!Q.has('nopick');
function pickDue(it){var d=R.def;if(!PICKOK||d.rush||it.retry)return false;var at=d.endless?[6,16]:[Math.max(3,Math.ceil((d.n||6)/2)+1)];return R.items>=at[R.picks||0]}
function showPick(go_){
 R.picks=(R.picks||0)+1;R.pickOn=true;clearPsg();
 var hurt=R.hearts<3,o=[{k:'slow',ic:'🐢',nm:'느긋하게',ds:'시간이 넉넉해요'},{k:'fast',ic:'🚄',nm:'급행',ds:'시간은 적게 · 맞히면 ✨'},hurt?{k:'heal',ic:'❤️',nm:'정비소',ds:'하트 +1'}:{k:'shield',ic:'🛡️',nm:'방패',ds:'놓쳐도 하트 안 잃어요'}];
 var d=document.createElement('div');d.className='pick';d.innerHTML='<div class="pk"><h4>갈림길! 어느 쪽으로 갈까요?</h4><div class="pks">'+o.map(function(x,i){return '<button class="pkb '+x.k+'" data-i="'+i+'"><span>'+x.ic+'</span><b>'+x.nm+'</b><small>'+x.ds+'</small></button>'}).join('')+'</div></div>';
 app.firstChild.appendChild(d);
 d.querySelectorAll('.pkb').forEach(function(b){b.onclick=function(){if(!R||R.dead||!R.pickOn)return;R.pickOn=false;var x=o[+b.dataset.i];d.remove();sfx.psg();
  if(x.k==='heal'){R.hearts=Math.min(3,R.hearts+1);drawHearts();toast('하트 +1','gd')}
  else if(x.k==='shield'){R.shield=1;toast('🛡️ 방패!','gd')}
  else{R.mod={k:x.k,n:2};var it=R.cur;R.t=it.time*R.mult*(x.k==='fast'?.75:1.3);R.mod.n--;it.modK=x.k;if(x.k==='fast')it.fastMod=1;R.tmax=R.t;toast(x.k==='fast'?'🚄 급행!':'🐢 느긋하게','gd')}
  drawDots();go_()}});
 var R0=R;setTimeout(function(){if(R===R0&&R.pickOn&&d.isConnected){var f=d.querySelector('.pkb');if(f)f.click()}},T(8000));
}
var GOLDOK=['meaning','listen','fill','dialog','spell','spellL','miss','chunk','chunkL'];
function setGold(it){var d=R.def,p=d.goldAll?1:(R.s>=6||R.def.endless?.25:0);if(GOLDOK.indexOf(it.mode)<0||it.need.length<2||it.retry||Math.random()>p)return;
 var cs=[];for(var i=1;i<it.need.length;i++){var k=it.need[i],same=it.pool.filter(function(c){return c.key===k});if(same.length===1&&!it.acc)cs.push(same[0])}
 if(cs.length)rnd(cs).gold=1}
function carHTML(c,extra,i,n){var R_=R&&R.cur,hd=(n!=null&&R_&&R_.hide&&R_.hide[n])?';visibility:hidden':'';return '<div class="car '+(extra||'')+(c.mk?' mk':'')+(R_&&R_.lt?' lt':'')+(R_&&R_.wide?' wd':'')+'"'+(n!=null?' data-n="'+n+'"':'')+' style="'+carStyle(i||0)+hd+'"><span>'+esc(c.disp)+'</span></div>'}
function renderTrack(state){
 var it=R.cur,h='<div class="eng">'+engineSVG(R.g)+'</div>',showAll=state==='reveal';
 if(it.view==='fake'){
  it.show.forEach(function(t,i){var isF=it.fakeIdx.indexOf(i)>=0,f=it.found[i],bd=it.bad[i],tx=(showAll||f)?it.tokens[i]:t,c=(f?' ok':'')+(bd?' sad':'')+(showAll&&isF&&!f?' sad':'');
   h+='<div class="slot"><button class="car pkc'+c+'" data-fi="'+i+'" style="'+carStyle(i)+'"><span>'+esc(tx)+'</span></button></div>'});
  if(it.mark)h+='<div class="slot">'+carHTML({disp:it.mark,mk:1},'fixed',it.tokens.length)+'</div>';
 }else if(it.gaps){
  it.tokens.forEach(function(t,i){var k=it.gaps.indexOf(i),isGap=k>=0;
   if(!isGap||showAll||k<it.ptr)h+='<div class="slot">'+carHTML({disp:t},(isGap?(showAll&&k>=it.ptr?'sad':''):'fixed'),i,isGap?k:null)+'</div>';
   else h+='<div class="slot"><div class="car empty gap'+(it.lt?' lt':'')+(k===it.ptr?' nx':'')+'"></div></div>'});
  if(it.mark)h+='<div class="slot">'+carHTML({disp:it.mark,mk:1},'fixed',it.tokens.length)+'</div>';
 }else{
  it.need.forEach(function(k,i){var mk=i===it.mkIdx,lb=it.lbl?'<div class="lbl '+(it.lblc||'')+'">'+it.lbl[i]+'</div>':'';
   if(i<it.ptr||showAll)h+='<div class="slot'+(lb?' lb':'')+'">'+lb+carHTML({disp:k,mk:mk},(showAll&&i>=it.ptr?'sad':''),i,i)+'</div>';
   else h+='<div class="slot'+(lb?' lb':'')+'">'+lb+'<div class="car empty'+(mk?' mk':'')+(it.lt?' lt':'')+(it.wide?' wd':'')+(i===it.ptr?' nx':'')+'"></div></div>'});
 }
 var tr=$('#track');tr.className='track'+(it.rev?' rev':'');tr.style.animation='none';tr.innerHTML=h;
 if(state!=='reveal'&&it.ptr===0){tr.style.animation=''}else tr.style.animation='none';
 if(it.view==='fake')tr.querySelectorAll('.pkc').forEach(function(b){b.onclick=function(){tapFake(+b.dataset.fi)}});
}
function renderYard(shakeId){var it=R.cur,h='';it.pool.forEach(function(c,i){h+='<button class="car'+(c.mk?' mk':'')+(it.lt?' lt':'')+(it.wide?' wd':'')+(c.gold?' gold':'')+(c.id===it.ansId?' ans':'')+(c.used?' used':'')+(c.id===shakeId?' shake':'')+'" data-id="'+c.id+'" style="'+carStyle(i)+'"><span>'+esc(c.disp)+'</span></button>'});$('#yard').innerHTML=h;$('#yard').classList.toggle('empty',!it.pool.length);
 $('#yard').querySelectorAll('.car').forEach(function(b){b.onclick=function(){tap(+b.dataset.id)}})}
function flyTo(btn,target,cb,fall){
 var a=btn.getBoundingClientRect(),b=target?target.getBoundingClientRect():a,cl=btn.cloneNode(true);
 cl.className=btn.className+' flyer';cl.style.cssText=btn.style.cssText+';visibility:visible;left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px';document.body.appendChild(cl);
 var dx=b.left+(b.width-a.width)/2-a.left,dy=b.top+(b.height-a.height)/2-a.top;
 cl.animate([{transform:'translate(0,0) scale(1)'},{transform:'translate('+dx*.4+'px,'+(dy*.4-30)+'px) scale(1.1)',offset:.4},{transform:'translate('+dx+'px,'+dy+'px) scale(1)'}],{duration:240,easing:'ease-out',fill:'forwards'});
 setTimeout(function(){
  if(fall){var f=cl.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate(0)',opacity:1},{transform:'translate('+(dx+30)+'px,'+(dy+160)+'px) rotate(40deg)',opacity:0}],{duration:650,easing:'ease-in',fill:'forwards'});setTimeout(function(){cl.remove()},700)}
  else cl.remove();
  if(cb)cb()},250);
}
function penalty(){var pen=document.createElement('div');pen.className='pen';pen.textContent='-3초';var ck=$('#clk').getBoundingClientRect();pen.style.left=(ck.left-10)+'px';pen.style.top=ck.bottom+'px';document.body.appendChild(pen);setTimeout(function(){pen.remove()},1000)}
/* 지금 칸에 놓아도 되는 객차인가. The 와 the 처럼 같아 보이는 객차는 아무거나 맞아요 */
function same(a,b){return a===b||a.toLowerCase()===b.toLowerCase()}
function okPaths(it,k){return it.paths&&it.ptr<it.tokens.length?it.paths.filter(function(p){return same(p.t[it.ptr],k)}):[]}
function okCar(it,k){return it.acc?it.acc[it.ptr].indexOf(k)>=0:it.paths&&it.ptr<it.tokens.length?okPaths(it,k).length>0:same(k,it.need[it.ptr])}
function tap(id){
 if(!R||!R.run||R.over)return;var it=R.cur;
 var car=null;it.pool.forEach(function(c){if(c.id===id)car=c});if(!car||car.used)return;
 var btn=$('#yard .car[data-id="'+id+'"]');if(!btn)return;
 if(it.ptr>=it.need.length)return;
 R.taps++;R.lastTap=performance.now();
 var ok=okCar(it,car.key);
 if(ok){
  if(it.paths&&it.ptr<it.tokens.length){it.paths=okPaths(it,car.key);it.need=it.paths[0].d.concat(it.mark?[it.mark]:[])}
  if(it.acc){it.need[it.ptr]=car.key;for(var j=it.ptr+1;j<it.acc.length;j++){var x=it.acc[j].indexOf(car.key);if(x>=0)it.acc[j].splice(x,1)}}
  car.used=true;it.ansId=0;btn.style.visibility='hidden';
  if(car.gold){car.gold=0;R.gold++;R.t+=3;if(R.def.rush)R.t=Math.min(R.t,R.tmax);else R.tmax=Math.max(R.tmax,R.t);sfx.gold();toast('✨ 황금 객차 +3초','gd')}
  var idx=it.ptr;it.ptr++;it.fly=(it.fly||0)+1;it.hide=it.hide||{};it.hide[idx]=1;comboUp();
  renderTrack();
  var tgt=$('#track .car[data-n="'+idx+'"]');
  flyTo(btn,tgt,function(){it.fly--;if(it.hide)delete it.hide[idx];if(!R||R.dead||R.cur!==it||(R.over&&it.ptr<it.need.length))return;sfx.ok(idx+1);renderTrack();var ld=$('#track .car[data-n="'+idx+'"]');if(ld){ld.classList.add('land');burst(ld,7,R.combo>=5?'#ffb347':'#ffe680')}if(it.ptr>=it.need.length&&!it.fly&&!R.over)complete()});
 }else{
  var tgt2=$('#track .car.nx');
  it.wrong++;R.wrong++;R.t-=3;R.streak=0;sfx.bad();btn.style.visibility='hidden';penalty();comboBreak();hitFx();
  var wa=null;it.pool.forEach(function(c){if(!wa&&!c.used&&c.id!==id&&okCar(it,c.key))wa=c});if(wa){it.ansId=wa.id;var ab=$('#yard .car[data-id="'+wa.id+'"]');if(ab)ab.classList.add('ans')}
  var mm=$('#msg');mm.className='msg bad';mm.innerHTML='<b>앗! 객차가 떨어졌어요</b>';
  flyTo(btn,tgt2,function(){if(!R||R.dead||R.cur!==it)return;renderYard(id);setTimeout(function(){if(R&&R.cur===it&&!R.over)mm.innerHTML=''},1400)},true);
 }
}
function hitFx(){var a=app.firstChild;if(!a)return;a.classList.remove('hit');void a.offsetWidth;a.classList.add('hit');setTimeout(function(){if(a)a.classList.remove('hit')},420)}
function tapFake(i){
 if(!R||!R.run||R.over)return;var it=R.cur;if(it.found[i]||it.bad[i])return;R.taps++;R.lastTap=performance.now();
 if(it.fakeIdx.indexOf(i)>=0){it.found[i]=1;it.ptr++;sfx.ok(it.ptr);comboUp();renderTrack();var fb=$('#track .pkc[data-fi="'+i+'"]');if(fb){fb.classList.add('land');burst(fb,7)}if(it.ptr>=it.need.length)complete()}
 else{it.bad[i]=1;it.wrong++;R.wrong++;R.t-=3;R.streak=0;sfx.bad();penalty();comboBreak();hitFx();var mm=$('#msg');mm.className='msg bad';mm.innerHTML='<b>이 객차는 진짜예요!</b>';renderTrack();setTimeout(function(){if(R&&R.cur===it&&!R.over)mm.innerHTML=''},1400)}
}
function complete(){
 var it=R.cur,rush=R.def.rush;R.run=false;R.over=true;clearTimeout(R.tunT);if(it.tun)$('#prompt').innerHTML=it.prompt;clearPsg();if(!rush)sfx.whistle();else sfx.ok(3);
 var clean=it.wrong===0&&!it.hint,praise='',quick=clean&&!it.retry&&!rush&&R.t>=R.tmax*.4,nw=0,nl=0;
 if(clean)R.streak++;else R.streak=0;
 if(it.fastMod&&clean&&!it.retry){R.gold++;var mg=$('#msg').getBoundingClientRect();fxAt(window.innerWidth/2,mg.top-10,'🚄 ✨ 황금 +1','gd')}
 if(clean||it.retry)(it.mastL||[]).forEach(function(m){var o=m.t==='s'?S.mast:S.wm,k=mkey(R.g,m.en);if(!o[k]){o[k]=1;if(m.t==='s')nw++;else nl++}});
 R.newM+=nw;R.newW+=nl;
 if(it.retry){if(nw+nl)R.redo++;praise='다시 맞혔어요! 이제 익혔어요 🌟'}
 else if(clean){praise=nw?'익힌 표현 🌟':nl?'익힌 낱말 🌟':'멋져요!'}
 else if(!rush){R.queue.push(retryOf(it));R.total++;praise='한 번 더 나와요';R.missed.push(it)}
 else praise='';
 if(quick){R.fast++;praise+=' · ⚡ 빠른 도착!'}else if(R.streak>=3&&!it.retry)praise+=' · 🔥 연속 '+R.streak;
 save();speak(it.sp||it.en,R.g);
 var big=(it.d1||'').length>34?' style="font-size:.62em"':'';
 $('#msg').className='msg good';$('#msg').innerHTML='<b'+big+'>'+esc(it.d1)+'</b><small>'+esc(it.d2)+(praise?' · '+praise.replace(/^ · /,''):'')+'</small>';
 confetti(rush?6:14);R.done++;drawDots();if(!rush){var en=$('#track .eng');if(en){en.classList.add('cheer');burst(en,9,'#fff')}}
 if(AUTO&&R.def.endless&&R.done>=12){R.timer=setTimeout(function(){if(R&&!R.dead)endStage(true)},T(500));return}
 R.timer=setTimeout(function(){if(!R||R.dead)return;var tk=$('#track');tk.style.animation='';tk.classList.add('go');if(rush)tk.classList.add('q');R.timer=setTimeout(function(){if(R&&!R.dead)nextItem()},T(rush?500:600))},T(rush?500:750));
}
function retryOf(it){var n=mk(R.g,it.uu,it.kind,{dec:Math.min(it.def.dec||0,1),tf:Math.max(1.1,it.def.tf||1),k:'x',cnt:it.def.cnt,two:it.def.two,hard:0},it.src);n.retry=true;return n}
/* 다시 만지면 제 시간을 돌려줘요 */
function awake(){if(!R||R.dead)return;R.lastTap=performance.now();if(R.idleN){R.idleN=0;if(R.full&&R.run&&!R.over)R.t=R.tmax=R.full;R.full=0}}
document.addEventListener('pointerdown',awake,true);document.addEventListener('keydown',awake,true);
function timeout(){
 if((R.lastTap||0)<(R.cur.at||0))R.idleN=(R.idleN||0)+1;
 var it=R.cur;R.run=false;R.over=true;R.streak=0;comboBreak();clearTimeout(R.tunT);clearPsg();R.missed.push(it);if(R.shield){R.shield=0;toast('🛡️ 방패로 막았어요','gd')}else R.hearts--;drawHearts();drawDots();sfx.miss();
 $('#msg').className='msg bad';$('#msg').innerHTML='<b>기차가 떠났어요! 😢</b><small>'+esc(it.d1)+' · '+esc(it.d2)+'</small>';
 renderTrack('reveal');speak(it.sp||it.en,R.g);
 if(!it.retry&&!R.def.endless){R.queue.push(retryOf(it));R.total++}else if(it.retry){R.done++}
 R.timer=setTimeout(function(){if(!R||R.dead)return;var tk=$('#track');tk.style.animation='';tk.classList.add('leave');R.timer=setTimeout(function(){if(!R||R.dead)return;if(R.hearts<=0)endStage(false);else nextItem()},T(600))},T(1700));
}
function endRush(){if(!R||R.over&&R.rushEnd)return;R.rushEnd=1;R.run=false;R.over=true;clearTimeout(R.timer);clearTimeout(R.tunT);clearPsg();endStage(true)}
function loop(){
 clearInterval(raf);
 raf=setInterval(function(){var now=performance.now(),sc=AM==='mid'?FF:1;
  if(!R||R.dead){clearInterval(raf);return}
  if(R.run){var dt=sc*Math.min(.25,Math.max(0,(now-R.last)/1000));if(now-Math.max(R.lastTap||0,R.cur.at||now)>1000*Math.max(18,Math.min(30,R.tmax*.65)))dt*=4;R.last=now;var before=Math.ceil(R.t);R.t-=dt;var p=Math.max(0,Math.min(1,R.t/R.tmax));
   var c=$('#clk');if(c){c.style.setProperty('--p',p);c.style.setProperty('--cc',p>.5?'#37c77f':p>.2?'#ffc400':'#ff4d4d');c.classList.toggle('low',R.t<5)}
   $('#clkn').textContent=Math.max(0,Math.ceil(R.t));var l=$('#lamps').children;l[0].className='r'+(p<=.2?' on':'');l[1].className='y'+(p>.2&&p<=.5?' on':'');l[2].className='g'+(p>.5?' on':'');
   if(R.t<5&&Math.ceil(R.t)!==before&&R.t>0)sfx.tick();
   if(R.t<=0){if(R.def.rush)endRush();else if(R.cur.ptr<R.cur.need.length)timeout()}
   else{
    if(R.def.wind&&now-R.lastWind>(R.g===4?11000:8000)/sc&&now-(R.lastTap||0)>1500&&R.cur.pool.length>2&&!R.over){R.lastWind=now;R.cur.pool=shuf(R.cur.pool);renderYard();var f=document.createElement('div');f.className='windfx';f.textContent=R.g===4?'🍃':'☄️';app.firstChild.appendChild(f);setTimeout(function(){f.remove()},1500)}
    if(AUTO)bot()}
  }else if(AUTO&&R.pickOn)bot();
  },60);
}
var botT=0,midIt=null,botGap=0,MID=AM==='mid';
function bot(){if(AM==='lose'||AM==='idle')return;if(R.pickOn){var pb=document.querySelectorAll('.pkb');if(pb.length&&Math.random()<.3)pb[Math.floor(Math.random()*pb.length)].click();return}var n=performance.now();if(MID&&R.cur!==midIt){midIt=R.cur;botT=n;botGap=(2500+Math.random()*1500)/FF;return}if(n-botT<(MID?botGap:350/FF))return;botT=n;if(MID)botGap=(1400+Math.random()*1800)/FF;if(R.lock)return;var it=R.cur;
 var ps=document.querySelector('.psg');if(ps&&Math.random()<(MID?.3:.6)){ps.click();return}
 if(AM==='bad'&&it.view!=='fake'&&it.ptr>=it.need.length)return;
 if(AM==='bad'){if(it.view==='fake'){var bi=it.show.map(function(_,i){return i}).filter(function(i){return it.fakeIdx.indexOf(i)<0&&!it.bad[i]})[0];if(bi!=null)tapFake(bi)}else{var bc=it.pool.filter(function(x){return !x.used&&!okCar(it,x.key)})[0];if(bc)tap(bc.id)}return}
 if(it.view==='fake'){var fi=it.fakeIdx.filter(function(i){return !it.found[i]})[0];if(fi!=null){if(Math.random()<(MID?.25:.06)){var wi=it.show.map(function(_,i){return i}).filter(function(i){return it.fakeIdx.indexOf(i)<0&&!it.bad[i]})[0];if(wi!=null){tapFake(wi);return}}tapFake(fi)}return}
 if(it.ptr>=it.need.length)return;
 var pool=it.pool.filter(function(c){return !c.used}),c;
 if(Math.random()<(MID?.25:.08))c=pool.filter(function(x){return !okCar(it,x.key)})[0];
 if(!c)c=pool.filter(function(x){return okCar(it,x.key)})[0];if(c)tap(c.id)}
function confetti(n){var cs=['#ff8a3d','#4aa8ff','#37c77f','#b07cff','#ff6b9a','#f2c230'];for(var i=0;i<n;i++){var d=document.createElement('i');d.className='confetti';d.style.left=Math.random()*100+'%';d.style.background=rnd(cs);d.style.animationDelay=Math.random()*.5+'s';d.style.animationDuration=(1.6+Math.random()*1.2)+'s';app.appendChild(d);(function(d){setTimeout(function(){d.remove()},3200)})(d)}}
function endStage(win){
 if(R.ended)return;R.ended=true;
 var g=R.g,u=R.u,s=R.s,st=0,newBest=false,d=R.def;R.run=false;clearTimeout(R.timer);clearTimeout(R.tunT);clearPsg();var cmb0=$('#cmb');if(cmb0)cmb0.className='cmb';var before=totalStars(),rk0=rankIdx(g),k=pk(g,u,s),prevSt=S.prog[k]||0,newPsg=null,newRare=[];
 if(d.rush){st=R.done>=8?3:R.done>=5?2:R.done>=3?1:0;win=st>0}
 else if(d.endless){st=R.done>=20?3:R.done>=12?2:R.done>=6?1:0;win=st>0;if(u>0&&R.done>(S.end[k]||0)){newBest=(S.end[k]||0)>0;S.end[k]=R.done}}
 else if(win){st=R.hearts;if(st===3&&R.wrong>(d.n||5))st=2;if(st<1)st=1}
 if(win){if(st>prevSt)S.prog[k]=st;S.fast=S.fast||{};if(u>0&&R.fast>(S.fast[k]||0)){newBest=newBest||(S.fast[k]||0)>0;S.fast[k]=R.fast}}
 var g0=S.gold;if(R.gold){S.gold+=R.gold}if(d.boss&&win)S.gold+=2;
 W[g].rare.forEach(function(r){if(g0<r[2]&&S.gold>=r[2])newRare.push(r[0]+' '+r[1])});
 if(win&&prevSt===0&&u>0&&!d.endless){var uc=unc(g);if(uc.length){var pi=rnd(uc);colOf(g)[pi]=1;newPsg=W[g].ps[pi]}}
 LOSS[k]=win?0:(LOSS[k]||0)+1;save();var after=totalStars(),newItems=[];
 for(var i=Math.floor(before/6);i<Math.floor(after/6)&&i<ORDER.length;i++){var o=ORDER[i],c=o.charAt(0),n=+o.slice(1);newItems.push(CATS[c][n].n+(c==='e'?' 기관차':c==='p'?' 무늬':c==='f'?' 장식':''))}
 var rk1=rankIdx(g),info=masteredN(g,u||1),h='<div class="ovl"><div class="card">';
 if(u>0){try{CL.round({grade:g,unit:u,round:Math.min(20,s),stars:win?st:0,done:clearN(g,u),starSum:unitStars(g,u),learned:info[0],total:info[1],redo:R.redo})}catch(e){}}
 if(win){sfx.win();confetti(40);
  h+='<h3>'+(d.rush?W[g].bonus+' '+R.done+'개 실었어요!':d.endless?'🚂 '+R.done+'칸 달렸어요!':d.boss?W[g].boss[0]+' 보스를 물리쳤어요!':'도착! 🚉')+'</h3><div class="bstars">'+[1,2,3].map(function(i){return '<span class="'+(i<=st?'':'off')+'" style="animation-delay:'+i*.2+'s">★</span>'}).join('')+'</div>';setTimeout(function(){for(var i=0;i<st;i++)sfx.star(i)},300)}
 else if(d.rush)h+='<h3>시간이 끝났어요 ⏰</h3><p>'+R.done+'개 실었어요. 3개 이상이면 별을 받아요!</p>';
 else if(d.endless)h+='<h3>🚂 '+R.done+'칸 달렸어요</h3><p>6칸을 넘으면 별을 받아요!</p>';
 else h+='<h3>기차를 놓쳤어요 😢</h3><p>괜찮아요, 바로 다시 도전해요!</p>';
 if(d.endless&&u>0)h+='<p>'+(newBest?'🏅 새 기록! ':'')+'최고 '+(S.end[k]||0)+'칸</p>';
 if(win&&R.fast&&!d.rush)h+='<p>⚡ 빠른 도착 '+R.fast+(newBest&&!d.endless?' · 새 기록!':'')+'</p>';
 if(R.gold)h+='<p>✨ 황금 객차 '+R.gold+'개 (모두 '+S.gold+'개)</p>';
 if(R.psgN)h+='<p>🎒 길에서 손님 '+R.psgN+'명을 태웠어요</p>';
 if(newPsg)h+='<div class="newitem">🎒 새 손님: '+newPsg[0]+' '+newPsg[1]+'<br><small>손님 도감에 들어갔어요</small></div>';
 if(newRare.length)h+='<div class="newitem">🌟 귀한 손님: '+newRare.join(', ')+'</div>';
 if(rk1>rk0)h+='<div class="newitem">🎖 승급! '+W[g].rk[rk1]+'</div>';
 var seen={},mi=[];R.missed.forEach(function(x){if(!seen[x.d1]){seen[x.d1]=1;mi.push(x)}});mi=mi.slice(0,3);
 if(mi.length)h+='<div class="rv"><small>다시 볼 것</small>'+mi.map(function(x,i){return '<button class="rvb" data-i="'+i+'">🔊 '+esc(x.d1)+'<i>'+esc(x.d2)+'</i></button>'}).join('')+'</div>';
 if(R.newM||R.newW)h+='<p>새로 익힌 '+(R.newM?'표현 🌟 +'+R.newM:'')+(R.newM&&R.newW?' · ':'')+(R.newW?'낱말 🌟 +'+R.newW:'')+'</p>';
 if(newItems.length)h+='<div class="newitem">🎁 새 꾸미기: '+newItems.join(', ')+'<br><small>내 기차에서 바꿔요</small></div>';
 var nxt=0;if(u!==0&&win){if(s<NS)nxt=s+1;else if(s===NS&&allClear(g,u))nxt=19;else if(s===19)nxt=20}
 h+='<div class="acts"><button class="big o" id="again">'+(win?'다시 하기':'다시 도전!')+'</button>'+(nxt?'<button class="big gr" id="nxs">다음 판</button>':'')+'<button class="big b" id="back">'+(u===0?'노선도':'단원으로')+'</button></div></div></div>';
 var dd=document.createElement('div');dd.innerHTML=h;app.firstChild.appendChild(dd.firstChild);
 app.querySelectorAll('.rvb').forEach(function(b){b.onclick=function(){ac();speak(mi[+b.dataset.i].sp||mi[+b.dataset.i].en,g,true)}});
 $('#again').onclick=function(){play(g,u,s)};var nb=$('#nxs');if(nb)nb.onclick=function(){play(g,u,nxt)};
 $('#back').onclick=function(){go(u===0?'map':'unit',g,u)};
 var secs=Math.round((performance.now()-R.t0)/100)/10;
 if(AUTO)document.title='END '+(win?'win':'lose')+' g'+g+' u'+u+' s'+s+' '+d.k+' st'+st+' items'+R.items+' taps'+R.taps+' gold'+R.gold+' t'+secs;
 if(AUTO&&!STOP)setTimeout(function(){if(!R||R.dead)return;if(win&&nxt)play(g,u,nxt);else if(win)go(u===0?'map':'unit',g,u)},T(700));
}
window.__st={caseFor:caseFor,PROPER:PROPER,C:C,ST:ST,W:W,buildStage:buildStage,mk:mk,B:B,units:units,uniq:uniq,corrupt:corrupt,chunksOf:chunksOf,NS:NS,S:S,getR:function(){return R},play:play,migrate:migrate,go:go};
/* ---------- boot ---------- */
var qg=+Q.get('g'),qu=Q.get('u'),qs=+Q.get('s');
if(Q.has('garage')){if(qg===4||qg===6)S.g=qg;garage()}
else if(Q.has('dex')){if(qg===4||qg===6)S.g=qg;dex()}
else if(qg===4||qg===6){S.g=qg;if(qu!==null&&!isNaN(+qu)){S.u=+qu;save();if(qs)play(qg,+qu,qs);else unitScr()}else map()}
else title();
try{CL.ready(function(i){if(i.grade&&!Q.get('g')&&app.querySelector('.screen.title'))title()});
 CL.back(function(){var b=$('#bk');if(!b||app.querySelector('.screen.title'))return false;b.click();return true})}catch(e){} // 태블릿의 뒤로 가기는 한 화면씩
})();
