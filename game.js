(function(){
'use strict';
var C=window.ENG_CONTENT, KEY='sentence-train_v1', HUB='https://emelmusekor.github.io/play/';
var Q=new URLSearchParams(location.search), AUTO=Q.has('auto'), AUTOLOSE=Q.get('auto')==='lose';
var app=document.getElementById('app');
function $(s,r){return (r||document).querySelector(s)}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
/* ---------- save ---------- */
var S={sound:true,g:0,u:0,prog:{},mast:{},eq:{e:0,p:0,f:0,s:0}};
try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in o)S[k]=o[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function units(g){return C['g'+g]}
function pk(g,u,s){return g+'-'+u+'-'+s}
function stars(g,u,s){return S.prog[pk(g,u,s)]||0}
function totalStars(){var t=0;for(var k in S.prog)t+=S.prog[k];return t}
/* ---------- stages ---------- */
var STAGES=[
 {k:'meaning',nm:'뜻 열차',sub:'뜻을 보고 만들어요',n:4,dec:0,tf:1,grp:1,ic:'👀'},
 {k:'listen',nm:'듣기 열차',sub:'듣고 만들어요',n:4,dec:0,tf:1,grp:1,ic:'👂'},
 {k:'fill',nm:'빈칸 열차',sub:'빠진 낱말을 채워요',n:5,dec:2,tf:1,grp:1,ic:'🧩'},
 {k:'dialog',nm:'대화 열차',sub:'질문에 답해요',n:5,dec:1,tf:1,grp:1,ic:'💬'},
 {k:'mix',nm:'급행 열차',sub:'섞어서 빠르게',n:5,dec:2,tf:.8,grp:2,ic:'⚡'},
 {k:'listen',nm:'듣기 급행',sub:'엉뚱한 칸을 피해서',n:5,dec:2,tf:.8,grp:2,ic:'🎧',hard:1},
 {k:'mix2',nm:'특급 열차',sub:'가장 빠르고 어려워요',n:6,dec:3,tf:.7,grp:2,ic:'🚀'}
];
var CH=[{nm:'섞어 타기 1',n:6,dec:1,tf:.95},{nm:'섞어 타기 2',n:8,dec:2,tf:.85},{nm:'섞어 타기 3',n:10,dec:3,tf:.75}];
function stageDef(g,u,s){if(u===0){var c=CH[s-1];return {k:'mix',nm:c.nm,n:c.n,dec:c.dec,tf:c.tf,ch:1}}return STAGES[s-1]}
/* ---------- parsing ---------- */
function parseEn(en){var m=en.match(/[.?!]+$/),mark=m?m[0]:'',body=mark?en.slice(0,en.length-mark.length):en;return{tokens:body.split(' '),mark:mark}}
function isI(k){return /^I($|')/.test(k)}
function disp(g,key,idx){if(g===6&&idx===0&&!isI(key))return key.charAt(0).toLowerCase()+key.slice(1);return key}
function uniq(g,u){var seen={},list=[];var U=units(g)[u-1];U.sentences.forEach(function(s){if(!seen[s.en]){seen[s.en]=1;list.push({en:s.en,ko:s.ko,u:u})}});U.qa.forEach(function(x){if(!seen[x.a]){seen[x.a]=1;list.push({en:x.a,ko:x.ko[1],u:u})}});return list}
function mkey(g,en){return g+'|'+en}
function masteredN(g,u){var l=uniq(g,u),n=0;l.forEach(function(x){if(S.mast[mkey(g,x.en)])n++});return [n,l.length]}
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
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.25,'triangle',.15,0,i*.12)})}
};
/* ---------- speech ---------- */
var voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
function ttsOK(){if(!('speechSynthesis' in window))return false;if(!voices.length)return true;return voices.some(function(v){return /^en/i.test(v.lang)})}
function speak(t,g,force){if(!(S.sound||force)||!('speechSynthesis' in window))return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=g===4?.78:.92;var v=voices.filter(function(v){return /^en[-_]US/i.test(v.lang)})[0]||voices.filter(function(v){return /^en/i.test(v.lang)})[0];if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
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
function engineSVG(){var q=eqv(),E=ENG[q.e],sm=SMK[q.s];
return '<svg viewBox="0 -28 160 140"><g>'+[0,1,2].map(function(){return '<circle class="puff" cx="46" cy="6" r="9" fill="'+sm.c+'"/>'}).join('')+'</g>'+
'<rect x="14" y="70" width="140" height="10" rx="4" fill="#3b4256"/>'+
'<path d="M14 72L2 92h26z" fill="#6b738a"/>'+
'<rect x="22" y="36" width="86" height="38" rx="16" fill="'+E.c+'"/><rect x="22" y="60" width="86" height="10" fill="'+E.d+'" opacity=".5"/>'+
'<rect x="36" y="14" width="20" height="26" rx="3" fill="'+E.d+'"/><rect x="31" y="8" width="30" height="9" rx="4" fill="#2b3440"/>'+
'<ellipse cx="80" cy="34" rx="11" ry="8" fill="'+E.d+'"/>'+
'<rect x="100" y="16" width="52" height="58" rx="8" fill="'+E.c+'"/><rect x="95" y="8" width="62" height="12" rx="6" fill="'+E.d+'"/>'+
'<rect x="112" y="28" width="28" height="22" rx="5" fill="#cfeeff" stroke="#fff" stroke-width="2"/>'+
'<circle cx="22" cy="54" r="8" fill="#ffe680" stroke="#fff" stroke-width="2"/>'+
'<g fill="#2b3440"><circle cx="42" cy="82" r="14"/><circle cx="78" cy="82" r="12"/><circle cx="128" cy="82" r="16"/></g><g fill="#d6dde8"><circle cx="42" cy="82" r="5"/><circle cx="78" cy="82" r="4"/><circle cx="128" cy="82" r="6"/></g>'+
'<path d="M42 82L128 82" stroke="#9aa3b8" stroke-width="4"/>'+FLAG[q.f].s+'</svg>'}
var CARCOL=['#ff8a3d','#4aa8ff','#37c77f','#b07cff','#ff6b9a','#f2c230'];
function carStyle(i){return '--cc:'+CARCOL[i%6]+';--pat:'+PAT[eqv().p].v}
/* ---------- nav ---------- */
var R=null, raf=0;
function stopRun(){if(R){R.dead=true;if(R.timer)clearTimeout(R.timer)}R=null;clearInterval(raf);try{speechSynthesis.cancel()}catch(e){}}
function go(scr,g,u){stopRun();if(g!=null){S.g=g;if(u!=null)S.u=u;save()}
 if(scr==='title')title();else if(scr==='map')map();else if(scr==='unit')unitScr();else if(scr==='garage')garage()}
function cls(){return 'screen g'+(S.g||4)}
function scenery(){return '<div class="sun"></div><div class="cloud" style="top:12%;animation-duration:70s"></div><div class="cloud" style="top:26%;animation-duration:95s;animation-delay:-40s;transform:scale(.7)"></div><div class="hills"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 22Q20 8 40 20T80 16T100 22V40H0z" fill="#8fd47a"/><path d="M0 30Q25 18 50 28T100 26V40H0z" fill="#5fbf62"/><path d="M0 36Q30 30 60 35T100 34V40H0z" fill="#3fa456"/></svg></div>'}
function soundBtn(){return '<button class="sm icon" id="snd" title="소리">'+(S.sound?'🔊':'🔇')+'</button>'}
function bindSnd(){var b=$('#snd');if(b)b.onclick=function(){S.sound=!S.sound;save();b.textContent=S.sound?'🔊':'🔇';if(S.sound)sfx.ok(0)}}
/* ---------- title ---------- */
function title(){
 var cg=0;try{cg=Q.get('g')?0:CL.grade()}catch(e){}if(cg&&S.g!==cg){S.g=cg;S.u=0;save()}
 var ug=S.g&&S.u?'<button class="big gr resume" id="rs">'+S.g+'학년 '+S.u+'단원 이어하기</button>':'';
 app.innerHTML='<div class="screen title g4">'+scenery()+'<h1 class="logo">문장 기차<small>SENTENCE TRAIN</small></h1><div class="trainrun"><div class="rail"></div><div class="tr"><div style="width:120px">'+engineSVG()+'</div>'+['시','출','발'].map(function(w,i){return '<div class="car" style="'+carStyle(i)+';margin-left:14px"><span>'+w+'</span></div>'}).join('')+'</div></div><div class="bigbtns">'+(cg===6?'':'<button class="big o" data-g="4">4학년 출발!</button>')+(cg===4?'':'<button class="big b" data-g="6">6학년 출발!</button>')+'</div>'+ug+
 '<div class="corner bl"><a class="sm" href="teacher.html">선생님</a><a class="sm" href="'+HUB+'">다른 게임</a></div><div class="corner br"><button class="sm" id="gar">내 기차</button>'+soundBtn()+'</div></div>';
 bindSnd();
 try{CL.mount($('.corner.bl'))}catch(e){}
 app.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){ac();go('map',+b.dataset.g)}});
 var r=$('#rs');if(r)r.onclick=function(){ac();go('unit',S.g,S.u)};
 $('#gar').onclick=function(){ac();go('garage')};
}
/* ---------- map ---------- */
function medal(g,u){var c1=0,c2=0,t=0;for(var s=1;s<=7;s++){var st=stars(g,u,s);t+=st;if(STAGES[s-1].grp===1&&st)c1++;if(st)c2++}
 if(c2===7&&t>=19)return 3;if(c2===7)return 2;if(c1===4)return 1;return 0}
function unitStars(g,u){var t=0;for(var s=1;s<=7;s++)t+=stars(g,u,s);return t}
function chStars(g){var t=0;for(var s=1;s<=3;s++)t+=stars(g,0,s);return t}
function map(){var g=S.g||4,port=window.innerWidth<window.innerHeight&&window.innerWidth<700;
 var cols=port?3:7,rowsN=port?5:2,pts=[],H=port?150:100,W=100,N=13;
 for(var i=0;i<N;i++){var r=Math.floor(i/cols),c=i%cols;if(r%2===1)c=cols-1-c;pts.push([(c+.5)/cols*W,(r+.5)/rowsN*H])}
 var doneIdx=-1;for(var u=1;u<=12;u++){if(medal(g,u)>=1)doneIdx=u-1}
 var here=Math.min(doneIdx+1,12);
 var segs='';for(var i=0;i<N-1;i++){var on=i<=doneIdx;segs+='<path d="M'+pts[i][0]+' '+pts[i][1]+' L'+pts[i+1][0]+' '+pts[i+1][1]+'" stroke="'+(on?'#ff8a3d':'#9aa3c0')+'" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke-dasharray="'+(on?'none':'6 6')+'" style="stroke-width:'+(on?'9px':'6px')+'"/>'}
 var sts='';for(var i=0;i<N;i++){var p=pts[i],uu=i+1,term=i===12,m=term?(chStars(g)>=9?3:chStars(g)>0?1:0):medal(g,uu),s=term?chStars(g):unitStars(g,uu),has=s>0;
  var tt=term?'종착역 도전':units(g)[i].title;
  sts+='<button class="st'+(has?' on':'')+(m?' m'+m:'')+(term?' term':'')+(i===here?' here':'')+'" style="left:'+p[0]+'%;top:'+(p[1]/H*100)+'%" data-u="'+(term?0:uu)+'"><span class="sign"><span class="no">'+(term?'★':uu)+'</span><span class="tt">'+esc(tt)+'</span><span class="stars">'+(has?'★ '+s:'')+'</span>'+(m?'<span class="md">'+['','🥉','🥈','🥇'][m]+'</span>':'')+'</span></button>'}
 var mt='<div class="maptrain" style="left:'+pts[here][0]+'%;top:calc('+(pts[here][1]/H*100)+'% - '+(port?'50':'62')+'px)">'+engineSVG()+'</div>';
 var tot=0,all=0;for(var u2=1;u2<=12;u2++){var mm=masteredN(g,u2);tot+=mm[0];all+=mm[1]}
 app.innerHTML='<div class="'+cls()+'">'+scenery()+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+g+'학년 노선도<small>익힌 표현 🌟 '+tot+'/'+all+'</small></h2><button class="roundbtn" id="gar">🚂</button></div><div class="mapwrap"><div class="map" style="aspect-ratio:'+(port?'100/165':'100/44')+'"><svg class="rails" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+segs+'</svg>'+mt+sts+'</div></div></div>';
 $('#bk').onclick=function(){go('title')};$('#gar').onclick=function(){go('garage')};
 app.querySelectorAll('.st').forEach(function(b){b.onclick=function(){ac();go('unit',g,+b.dataset.u)}});
}
window.addEventListener('resize',function(){if($('.mapwrap'))map()});
/* ---------- unit ---------- */
function starsHTML(n){return '★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>'}
function unitScr(){var g=S.g||4,u=S.u;if(!u&&u!==0)u=1;
 if(u===0){chScr(g);return}
 var U=units(g)[u-1],m=medal(g,u),ms=masteredN(g,u);
 function card(i){var d=STAGES[i],st=stars(g,u,i+1);return '<button class="stc'+(st?' done':'')+'" data-s="'+(i+1)+'"><span class="n">'+d.ic+' '+d.nm+'</span><span class="d">'+d.sub+'</span><span class="stars">'+starsHTML(st)+'</span></button>'}
 var g1=[0,1,2,3].map(card).join(''),g2=[4,5,6].map(card).join('');
 app.innerHTML='<div class="'+cls()+'">'+scenery()+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+g+'학년 '+u+'단원'+(m?' '+['','🥉','🥈','🥇'][m]:'')+'</h2><button class="roundbtn" id="nx" '+(u>=12?'style="visibility:hidden"':'')+'>▶</button></div>'+
 '<div class="unitbody"><div class="unithead"><b>'+esc(U.title)+'</b><span>'+esc(U.titleKo)+'</span></div><div class="mast">익힌 표현 🌟 '+ms[0]+'/'+ms[1]+'</div>'+
 '<div class="unithead" style="padding:8px 18px"><b style="font-size:20px">🚉 첫 번째 시간</b></div><div class="stcards">'+g1+'</div>'+
 '<div class="unithead" style="padding:8px 18px"><b style="font-size:20px">🔥 두 번째 시간 (도전)</b></div><div class="stcards">'+g2+'</div></div></div>';
 $('#bk').onclick=function(){go('map')};$('#nx').onclick=function(){S.u=u+1;save();unitScr()};
 app.querySelectorAll('.stc').forEach(function(b){b.onclick=function(){ac();play(g,u,+b.dataset.s)}});
}
function chScr(g){
 var c=CH.map(function(d,i){var st=stars(g,0,i+1);return '<button class="stc'+(st?' done':'')+'" data-s="'+(i+1)+'"><span class="n">🏁 '+d.nm+'</span><span class="d">모든 단원에서 '+d.n+'문장</span><span class="stars">'+starsHTML(st)+'</span></button>'}).join('');
 app.innerHTML='<div class="'+cls()+'">'+scenery()+'<div class="bar"><button class="roundbtn" id="bk">◀</button><h2>'+g+'학년 종착역 도전</h2><span style="width:46px"></span></div><div class="unitbody"><div class="unithead"><b>여러 단원 섞기</b></div><div class="stcards">'+c+'</div></div></div>';
 $('#bk').onclick=function(){go('map')};
 app.querySelectorAll('.stc').forEach(function(b){b.onclick=function(){ac();play(g,0,+b.dataset.s)}});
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
/* ---------- build item ---------- */
function decoyPool(g,u){var out=[],seen={},U=units(g)[u-1];U.sentences.concat(U.qa.map(function(x){return {en:x.a}})).forEach(function(s){parseEn(s.en).tokens.forEach(function(t,ti){var k=t.replace(/[.?!]+$/,'');if(!k||seen[k.toLowerCase()])return;seen[k.toLowerCase()]=1;out.push({key:k,disp:disp(g,k,ti)})})});return out}
function timeFor(g,item,def){var n=item.need.length,t;if(item.mode==='fill')t=(g===4?9+4*item.gaps.length:8+3.5*item.gaps.length)+(item.tokens.length>6?3:0);else t=g===4?10+3*n:9+2.4*n;if(item.mode==='listen')t+=4;if(item.mode==='dialog')t+=3;return Math.round(t*def.tf)}
var uid=0;
function buildItem(g,base,mode,def){
 var P=parseEn(base.en),tk=P.tokens,mark=P.mark,it={en:base.en,ko:base.ko,q:base.q,qko:base.qko,u:base.u,mode:mode,tokens:tk,mark:mark,retry:false,wrong:0,hint:false};
 var pool=[],needL=[],gaps=null;
 if(mode==='fill'){
  var idx=tk.map(function(_,i){return i}),good=idx.filter(function(i){return tk[i].replace(/[^A-Za-z]/g,'').length>=3&&!/\d/.test(tk[i])});if(good.length<1)good=idx;
  var ng=tk.length<=4?1:2;gaps=shuf(good).slice(0,Math.min(ng,good.length)).sort(function(a,b){return a-b});
  gaps.forEach(function(i){needL.push(tk[i]);pool.push({id:++uid,key:tk[i],disp:disp(g,tk[i],i)})});
 }else{
  tk.forEach(function(t,i){needL.push(t);pool.push({id:++uid,key:t,disp:disp(g,t,i)})});
  if(mark){needL.push(mark);pool.push({id:++uid,key:mark,disp:mark,mk:1})}
 }
 var nd=Math.min(def.dec,g===4?2:3);
 var low={};tk.forEach(function(t){low[t.toLowerCase().replace(/[.?!]+$/,'')]=1});
 var dp=shuf(decoyPool(g,base.u).filter(function(d){return !low[d.key.toLowerCase()]}));
 for(var i=0;i<nd&&i<dp.length;i++)pool.push({id:++uid,key:dp[i].key,disp:dp[i].disp,dec:1});
 if(mode!=='fill'&&mark&&def.dec>0&&(g===6||def.hard||def.ch||def.k==='mix'||def.k==='mix2')){var alt=mark==='?'?'.':mark==='.'?'?':'';if(alt)pool.push({id:++uid,key:alt,disp:alt,mk:1,dec:1})}
 var sp=shuf(pool),tries=0;while(tries++<6&&sp.length>2&&sp.filter(function(c){return !c.dec}).map(function(c){return c.key}).join('|')===needL.join('|'))sp=shuf(pool);
 it.need=needL;it.gaps=gaps;it.pool=sp;it.ptr=0;it.time=timeFor(g,it,def);return it;
}
function byMast(g,l){return shuf(l).sort(function(a,b){return (S.mast[mkey(g,a.en)]?1:0)-(S.mast[mkey(g,b.en)]?1:0)})}
function pickBases(g,u,n){var l=byMast(g,uniq(g,u)),out=l.slice(0,n);while(out.length<n)out.push(rnd(l));return shuf(out)}
function qaBases(g,u,n){var U=units(g)[u-1],l=byMast(g,U.qa.map(function(x){return {en:x.a,ko:x.ko[1],q:x.q,qko:x.ko[0],u:u}}));var out=l.slice(0,n);while(out.length<n)out.push(rnd(l));return shuf(out)}
function buildStage(g,u,s){
 var def=stageDef(g,u,s),items=[],modes=['meaning','listen','fill'];
 if(u===0){var us=shuf(units(g).map(function(_,i){return i+1}));for(var i=0;i<def.n;i++){var uu=us[i%12],b=pickBases(g,uu,1)[0];var m=s===1?(i%2?'listen':'meaning'):rnd(modes);if(s===3&&i%3===2)m='fill';items.push(buildItem(g,b,m,def))}return {def:def,items:items}}
 if(def.k==='dialog')items=qaBases(g,u,def.n).map(function(b){return buildItem(g,b,'dialog',def)});
 else if(def.k==='mix'||def.k==='mix2'){var bs=pickBases(g,u,def.n),ms=shuf(def.k==='mix2'?['meaning','listen','fill','dialog','listen','fill']:['meaning','fill','listen','meaning','fill']);bs.forEach(function(b,i){var m=ms[i%ms.length];if(m==='dialog')b=qaBases(g,u,1)[0];items.push(buildItem(g,b,m,def))})}
 else items=pickBases(g,u,def.n).map(function(b){return buildItem(g,b,def.k,def)});
 return {def:def,items:items};
}
/* ---------- play ---------- */
function heart(){return '<svg viewBox="0 0 24 24"><path d="M12 21C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 14z" fill="#ff4d6d" stroke="#fff" stroke-width="1.5"/></svg>'}
function play(g,u,s){
 stopRun();ac();S.g=g;if(u)S.u=u;save();try{CL.begin()}catch(e){}
 var B=buildStage(g,u,s),def=B.def;
 R={g:g,u:u,s:s,def:def,queue:B.items.slice(),total:B.items.length,done:0,hearts:3,wrong:0,newM:0,redo:0,fast:0,streak:0,missed:[],cur:null,lock:false,run:false,dead:false};
 var ttl=u===0?g+'학년 종착역 · '+def.nm:'Unit '+u+' · '+def.nm;
 app.innerHTML='<div class="'+cls()+' playscr">'+scenery()+
 '<div class="hud"><button class="roundbtn" id="bk">◀</button><div class="ttl">'+esc(ttl)+'<div class="dots" id="dots"></div></div><div class="hearts" id="hts"></div><div class="lamps" id="lamps"><i class="r"></i><i class="y"></i><i class="g"></i></div><div class="clock" id="clk"><span id="clkn">0</span></div>'+soundBtn()+'</div>'+
 '<div class="prompt" id="prompt"></div><div class="stage"><div class="trackwrap"><div class="track" id="track"></div></div></div><div class="msg" id="msg"></div><div class="yard" id="yard"></div></div>';
 bindSnd();$('#bk').onclick=function(){go(u===0?'map':'unit',g,u)};
 drawHearts();nextItem();loop();
}
function drawHearts(){$('#hts').innerHTML=[0,1,2].map(function(i){return '<span class="'+(i<R.hearts?'':'lost')+'">'+heart()+'</span>'}).join('')}
function drawDots(){var h='';for(var i=0;i<R.total;i++)h+='<i class="'+(i<R.done?'d':i===R.done?'c':'')+'"></i>';$('#dots').innerHTML=h}
function nextItem(){
 if(R.dead)return;
 if(!R.queue.length){endStage(true);return}
 var it=R.cur=R.queue.shift();
 R.lock=false;R.run=false;R.over=false;R.t=it.time;R.tmax=it.time;
 drawDots();$('#msg').innerHTML='';$('#msg').className='msg';
 var P=$('#prompt'),ko=esc(it.ko);
 if(it.mode==='meaning'||it.mode==='fill')P.innerHTML='<div class="bubble">'+ko+(it.mode==='fill'?'<small>빠진 칸을 채워요</small>':'')+'</div>';
 else if(it.mode==='dialog')P.innerHTML='<button class="spk" id="spk">🔊</button><div class="bubble"><span class="q">'+esc(it.q)+'</span><small>'+esc(it.qko)+'</small><small style="color:#e2603f">대답: '+ko+'</small></div>';
 else{var tts=ttsOK()&&S.sound;P.innerHTML='<button class="spk pulse" id="spk">🔊</button><div id="lt"></div>';if(!tts){it.hintAuto=1;$('#lt').innerHTML='<div class="bubble">'+esc(it.en)+'</div>'}else{$('#lt').innerHTML='<button class="peek" id="pk">글자 보기</button>';$('#pk').onclick=function(){it.hint=true;$('#lt').innerHTML='<div class="bubble">'+esc(it.en)+'</div>'}}}
 var sp=$('#spk');if(sp)sp.onclick=function(){ac();speak(it.mode==='dialog'?it.q:it.en,R.g,true)};
 renderTrack();renderYard();
 R.timer=setTimeout(function(){if(R.dead)return;R.run=true;R.last=performance.now();if(it.mode==='listen'||it.mode==='dialog')speak(it.mode==='dialog'?it.q:it.en,R.g)},850);
}
function carHTML(c,extra,i,n){var hd=(n!=null&&R&&R.cur&&R.cur.hide&&R.cur.hide[n])?';visibility:hidden':'';return '<div class="car '+(extra||'')+(c.mk?' mk':'')+'"'+(n!=null?' data-n="'+n+'"':'')+' style="'+carStyle(i||0)+hd+'"><span>'+esc(c.disp)+'</span></div>'}
function renderTrack(state){
 var it=R.cur,h='<div class="eng">'+engineSVG()+'</div>',showAll=state==='reveal';
 if(it.mode==='fill'){
  it.tokens.forEach(function(t,i){var k=it.gaps.indexOf(i),isGap=k>=0;
   if(!isGap||showAll||k<it.ptr)h+='<div class="slot">'+carHTML({disp:t},(isGap?(showAll&&k>=it.ptr?'sad':''):'fixed'),i,isGap?k:null)+'</div>';
   else h+='<div class="slot"><div class="car empty gap'+(k===it.ptr?' nx':'')+'"></div></div>'});
  if(it.mark)h+='<div class="slot">'+carHTML({disp:it.mark,mk:1},'fixed',it.tokens.length)+'</div>';
 }else{
  it.need.forEach(function(k,i){var mk=i>=it.tokens.length;
   if(i<it.ptr||showAll)h+='<div class="slot">'+carHTML({disp:k,mk:mk},(showAll&&i>=it.ptr?'sad':''),i,i)+'</div>';
   else h+='<div class="slot"><div class="car empty'+(mk?' mk':'')+(i===it.ptr?' nx':'')+'"></div></div>'});
 }
 var tr=$('#track');tr.className='track';tr.style.animation='none';tr.innerHTML=h;
 if(state!=='reveal'&&it.ptr===0){tr.style.animation=''}else tr.style.animation='none';
}
function renderYard(shakeId){var it=R.cur,h='';it.pool.forEach(function(c,i){h+='<button class="car'+(c.mk?' mk':'')+(c.used?' used':'')+(c.id===shakeId?' shake':'')+'" data-id="'+c.id+'" style="'+carStyle(i)+'"><span>'+esc(c.disp)+'</span></button>'});$('#yard').innerHTML=h;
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
function tap(id){
 if(!R||!R.run||R.over)return;var it=R.cur;
 var car=null;it.pool.forEach(function(c){if(c.id===id)car=c});if(!car||car.used)return;
 var btn=$('#yard .car[data-id="'+id+'"]');if(!btn)return;
 if(it.ptr>=it.need.length)return;
 if(car.key===it.need[it.ptr]){
  car.used=true;btn.style.visibility='hidden';
  var idx=it.ptr;it.ptr++;it.fly=(it.fly||0)+1;it.hide=it.hide||{};it.hide[idx]=1;
  renderTrack();
  var tgt=$('#track .car[data-n="'+idx+'"]');
  flyTo(btn,tgt,function(){it.fly--;if(it.hide)delete it.hide[idx];if(!R||R.dead||R.cur!==it||(R.over&&it.ptr<it.need.length))return;sfx.ok(idx+1);renderTrack();if(it.ptr>=it.need.length&&!it.fly&&!R.over)complete()});
 }else{
  var tgt2=$('#track .car.nx');
  it.wrong++;R.wrong++;R.t-=3;sfx.bad();btn.style.visibility='hidden';
  var pen=document.createElement('div');pen.className='pen';pen.textContent='-3초';var ck=$('#clk').getBoundingClientRect();pen.style.left=(ck.left-10)+'px';pen.style.top=ck.bottom+'px';document.body.appendChild(pen);setTimeout(function(){pen.remove()},1000);
  var mm=$('#msg');mm.className='msg bad';mm.innerHTML='<b>앗! 객차가 떨어졌어요</b>';
  flyTo(btn,tgt2,function(){if(!R||R.dead||R.cur!==it)return;renderYard(id);setTimeout(function(){if(R&&R.cur===it&&!R.over)mm.innerHTML=''},1400)},true);
 }
}
function complete(){
 var it=R.cur;R.run=false;R.over=true;sfx.whistle();
 var clean=it.wrong===0&&!it.hint,praise='',key=mkey(R.g,it.en),quick=clean&&!it.retry&&R.t>=R.tmax*.4;
 if(clean)R.streak++;else R.streak=0;
 if(it.retry){if(!S.mast[key]){S.mast[key]=1;R.newM++;R.redo++}praise='다시 맞혔어요! 이제 익혔어요 🌟'}
 else if(clean){if(!S.mast[key]){S.mast[key]=1;R.newM++;praise='익힌 표현 🌟'}else praise='멋져요!'}
 else{R.queue.push(retryOf(it));R.total++;praise='마지막에 한 번 더 나와요';R.missed.push(it)}
 if(quick){R.fast++;praise+=' · ⚡ 빠른 도착!'}else if(R.streak>=3&&!it.retry)praise+=' · 🔥 연속 '+R.streak;
 save();speak(it.en,R.g);
 $('#msg').className='msg good';$('#msg').innerHTML='<b>'+esc(it.en)+'</b><small>'+esc(it.ko)+' · '+praise+'</small>';
 confetti(14);R.done++;drawDots();
 R.timer=setTimeout(function(){if(!R||R.dead)return;var tk=$('#track');tk.style.animation='';tk.classList.add('go');R.timer=setTimeout(function(){if(R&&!R.dead)nextItem()},1500)},1700);
}
function retryOf(it){var n=buildItem(R.g,{en:it.en,ko:it.ko,q:it.q,qko:it.qko,u:it.u},it.mode,{dec:Math.min(R.def.dec,1),tf:1.1,k:'x'});n.retry=true;return n}
function timeout(){
 var it=R.cur;R.run=false;R.over=true;R.streak=0;R.missed.push(it);R.hearts--;drawHearts();sfx.miss();
 $('#msg').className='msg bad';$('#msg').innerHTML='<b>기차가 떠났어요! 😢</b><small>'+esc(it.en)+' · '+esc(it.ko)+'</small>';
 renderTrack('reveal');speak(it.en,R.g);
 if(!it.retry){R.queue.push(retryOf(it));R.total++}else{R.done++}
 R.timer=setTimeout(function(){if(!R||R.dead)return;var tk=$('#track');tk.style.animation='';tk.classList.add('leave');R.timer=setTimeout(function(){if(!R||R.dead)return;if(R.hearts<=0)endStage(false);else nextItem()},1400)},2400);
}
function loop(){
 clearInterval(raf);
 raf=setInterval(function(){var now=performance.now();
  if(!R||R.dead){clearInterval(raf);return}
  if(R.run){var dt=Math.min(.25,Math.max(0,(now-R.last)/1000));R.last=now;var before=Math.ceil(R.t);R.t-=dt;var p=Math.max(0,R.t/R.tmax);
   var c=$('#clk');if(c){c.style.setProperty('--p',p);c.style.setProperty('--cc',p>.5?'#37c77f':p>.2?'#ffc400':'#ff4d4d');c.classList.toggle('low',R.t<5)}
   $('#clkn').textContent=Math.max(0,Math.ceil(R.t));var l=$('#lamps').children;l[0].className='r'+(p<=.2?' on':'');l[1].className='y'+(p>.2&&p<=.5?' on':'');l[2].className='g'+(p>.5?' on':'');
   if(R.t<5&&Math.ceil(R.t)!==before&&R.t>0)sfx.tick();
   if(R.t<=0&&R.cur.ptr<R.cur.need.length)timeout();else if(AUTO)bot();
  }
  },60);
}
var botT=0;
function bot(){if(AUTOLOSE)return;var n=performance.now();if(n-botT<350)return;botT=n;if(R.lock)return;var it=R.cur;
 var want=it.need[it.ptr],pool=it.pool.filter(function(c){return !c.used}),c;
 if(Math.random()<.08)c=pool.filter(function(x){return x.key!==want})[0];if(!c)c=pool.filter(function(x){return x.key===want})[0];if(c)tap(c.id)}
function confetti(n){var cs=['#ff8a3d','#4aa8ff','#37c77f','#b07cff','#ff6b9a','#f2c230'];for(var i=0;i<n;i++){var d=document.createElement('i');d.className='confetti';d.style.left=Math.random()*100+'%';d.style.background=rnd(cs);d.style.animationDelay=Math.random()*.5+'s';d.style.animationDuration=(1.6+Math.random()*1.2)+'s';app.appendChild(d);(function(d){setTimeout(function(){d.remove()},3200)})(d)}}
function endStage(win){
 var g=R.g,u=R.u,s=R.s,st=0,newBest=false;R.run=false;var before=totalStars();
 if(win){st=R.hearts;if(st===3&&R.wrong>R.def.n)st=2;if(st<1)st=1;var k=pk(g,u,s);if(st>(S.prog[k]||0))S.prog[k]=st;S.fast=S.fast||{};if(u>0&&R.fast>(S.fast[k]||0)){newBest=(S.fast[k]||0)>0;S.fast[k]=R.fast}}
 save();var after=totalStars(),newItems=[];
 for(var i=Math.floor(before/6);i<Math.floor(after/6)&&i<ORDER.length;i++){var o=ORDER[i],c=o.charAt(0),n=+o.slice(1);newItems.push(CATS[c][n].n+(c==='e'?' 기관차':c==='p'?' 무늬':c==='f'?' 장식':''))}
 var info=masteredN(g,u||1),h='<div class="ovl"><div class="card">';
 if(win&&u>0){try{CL.round({grade:g,unit:u,round:s,stars:st,done:[1,2,3,4,5,6,7].filter(function(x){return stars(g,u,x)>0}).length,starSum:unitStars(g,u),learned:info[0],total:info[1],redo:R.redo})}catch(e){}}
 if(win){sfx.win();confetti(40);h+='<h3>도착! 🚉</h3><div class="bstars">'+[1,2,3].map(function(i){return '<span class="'+(i<=st?'':'off')+'" style="animation-delay:'+i*.2+'s">★</span>'}).join('')+'</div>';setTimeout(function(){for(var i=0;i<st;i++)sfx.star(i)},300)}
 else h+='<h3>기차를 놓쳤어요 😢</h3><p>괜찮아요, 바로 다시 도전해요!</p>';
 if(win&&R.fast)h+='<p>⚡ 빠른 도착 '+R.fast+(newBest?' · 새 기록!':'')+'</p>';
 var seen={},mi=[];R.missed.forEach(function(x){if(!seen[x.en]){seen[x.en]=1;mi.push(x)}});mi=mi.slice(0,3);
 if(mi.length)h+='<div class="rv"><small>다시 볼 문장</small>'+mi.map(function(x,i){return '<button class="rvb" data-i="'+i+'">🔊 '+esc(x.en)+'<i>'+esc(x.ko)+'</i></button>'}).join('')+'</div>';
 if(R.newM)h+='<p>새로 익힌 표현 🌟 +'+R.newM+(u?' (이 단원 '+info[0]+'/'+info[1]+')':'')+'</p>';
 if(newItems.length)h+='<div class="newitem">🎁 새 꾸미기: '+newItems.join(', ')+'<br><small>내 기차에서 바꿔요</small></div>';
 var more=u!==0&&s<7&&win;
 h+='<div class="acts"><button class="big o" id="again">'+(win?'다시 하기':'다시 도전!')+'</button>'+(more?'<button class="big gr" id="nxs">다음 판</button>':'')+'<button class="big b" id="back">'+(u===0?'노선도':'단원으로')+'</button></div></div></div>';
 var d=document.createElement('div');d.innerHTML=h;app.firstChild.appendChild(d.firstChild);
 app.querySelectorAll('.rvb').forEach(function(b){b.onclick=function(){ac();speak(mi[+b.dataset.i].en,g,true)}});
 $('#again').onclick=function(){play(g,u,s)};var nb=$('#nxs');if(nb)nb.onclick=function(){play(g,u,s+1)};
 $('#back').onclick=function(){go(u===0?'map':'unit',g,u)};
 if(AUTO)setTimeout(function(){if(!R||R.dead)return;if(win&&more)play(g,u,s+1);else if(win)go(u===0?'map':'unit',g,u)},700);
}
/* ---------- boot ---------- */
var qg=+Q.get('g'),qu=Q.get('u'),qs=+Q.get('s');
if(Q.has('garage')){if(qg===4||qg===6)S.g=qg;garage()}
else if(qg===4||qg===6){S.g=qg;if(qu!==null&&!isNaN(+qu)){S.u=+qu;save();if(qs)play(qg,+qu,qs);else unitScr()}else map()}
else title();
try{CL.ready(function(i){if(i.grade&&!Q.get('g')&&app.querySelector('.screen.title'))title()})}catch(e){}
})();
