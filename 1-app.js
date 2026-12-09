/* نُور | NOOR */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function znum(n){return n>0?arNum(n):'ابدأ'}
function arEsc(s){return esc(arNum(s==null?'':s))}
function preMin(){return (S.preMin==null)?(S.pre5===false?0:5):(S.preMin|0)}
var APPVER='209';
function ayahLabel(n){
  if(n===1)return 'آية واحدة';
  if(n===2)return 'آيتان';
  if(n>=3&&n<=10)return arNum(n)+' آيات';
  return arNum(n)+' آية';
}
var store={get:function(k,d){try{var v=localStorage.getItem('noor:'+k);return v?JSON.parse(v):d}catch(e){return d}},
           set:function(k,v){try{localStorage.setItem('noor:'+k,JSON.stringify(v))}catch(e){}}};

var S=Object.assign({theme:'blue',fs:1,city:'الجيزة',lat:30.0131,lon:31.2089,autoLoc:false,
  method:'egypt',madhab:'shafi',notify:true,adhan:true,pre5:true,preMin:5,sysNotif:false,silent:false,notifAm:true,notifPm:true,notifFast:true,notifNight:true,notifSalawat:true,suhoor:true,suhoorMin:30,cannon:true,iftarDua:true,imsakMin:10,takbir:true,takbirEve:false,takbirRepeat:1,takbirVol:90,startFatiha:true,wardOn:true,wardUnit:'p4',wardRemOn:true,wardRemMin:null,tafsirOn:false,splashSeen:false,reciter:'sobhi',
  adhanReciter:'alafasy',adhanSound:'alafasy',adhanVol:90,soundsPerPrayer:false,sounds:{},mute:{},iqama:{fajr:20,dhuhr:15,asr:15,maghrib:5,isha:15}},store.get('settings',{}));
if(!S.iqama||typeof S.iqama!=='object')S.iqama={fajr:20,dhuhr:15,asr:15,maghrib:5,isha:15};
if(S.ui!==2){S.ui=2;S.theme='light';try{saveS()}catch(e){}}
function saveS(){store.set('settings',S)}
/* يبعت الإعدادات للمسار الأصلي فورًا، من غير ما نستنى المزامنة الدورية */
function pushNative(){
  try{
    if(!(window.NoorNative&&NoorNative.sync))return false;
    var t=JSON.parse(JSON.stringify(S));
    try{
      var _w=store.get('ward',null),_k=wKey();
      if(_w&&_w.days&&_w.days[_k]&&_w.days[_k].done)t.wardDoneAt=_w.days[_k].at||Date.now();
      if(S.wardRemMin==null){t.wardRemMin=wRemMin()}
    }catch(e){}
    try{if(typeof UMQ!=='undefined')t.umq=JSON.stringify(UMQ)}catch(e){}
    NoorNative.sync(JSON.stringify(t));
    return true;
  }catch(e){return false}
}
function nativeTest(kind){
  try{if(window.NoorNative&&NoorNative.testRamadan){NoorNative.testRamadan(kind);return true}}catch(e){}
  return false;
}
/* «ابدأ من الفاتحة مع أول رمضان»: أول مرة يتفتح فيها التطبيق في رمضان، الموضع يرجع لأول المصحف */
function applyFatiha(){
  try{
    if(!S.startFatiha)return;
    var hh=hijri(new Date());
    if(!hh||hh.m!==9)return;
    if(store.get('fatihaYear',0)===hh.y)return;
    store.set('quranMark',{n:1,i:1,ts:Date.now()});
    store.set('fatihaYear',hh.y);
    toast('بدأت ختمة رمضان من الفاتحة');
  }catch(e){}
}
function applyTheme(){document.body.setAttribute('data-theme',S.theme);document.documentElement.style.setProperty('--fs',S.fs);
  try{var m=document.querySelector('meta[name=theme-color]');if(m){var bg=getComputedStyle(document.body).backgroundColor;if(bg)m.setAttribute('content',bg)}}catch(e){}}

/* ---------- icons ---------- */
var ICONS={
home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.2 1-1.2 1.9"/><circle cx="12" cy="17" r="1.05"/>',
book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 3v18"/>',
beads:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="4.5" r="1.4"/><circle cx="12" cy="19.5" r="1.4"/><circle cx="4.5" cy="12" r="1.4"/><circle cx="19.5" cy="12" r="1.4"/>',
stories:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
cal:'<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.4-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0A1.7 1.7 0 0 0 16.9 6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4Z"/>',
star:'<path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 16.8 6.6 19.6l1.2-6L3.3 9.4l6.1-.8z"/>',
moon:'<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
pray:'<path d="M4 20h16"/><path d="M7 20V9a3 3 0 0 1 6 0v11"/><path d="M13 20v-6a3 3 0 0 1 6 0v6"/>',
mosque:'<path d="M12 3c3 3 5 4.5 5 7.5V21H7V10.5C7 7.5 9 6 12 3Z"/><path d="M4 21V13M20 21V13"/>',
card:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6.2 16c.6-1.4 1.6-2 2.8-2s2.2.6 2.8 2"/><path d="M15 10.5h4M15 14h3"/>',
dua:'<path d="M7 21V10a2 2 0 0 1 4 0v6"/><path d="M11 16V8a2 2 0 0 1 4 0v8"/><path d="M15 16v-4a2 2 0 0 1 4 0v6a5 5 0 0 1-5 5h-2"/>',
download:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
play:'<path d="M8 5.5v13l11-6.5z"/>',
pause:'<path d="M9 5v14M15 5v14"/>',
next:'<path d="M6 5.5v13l9-6.5z"/><path d="M18 5v14"/>',
prev:'<path d="M18 5.5v13l-9-6.5z"/><path d="M6 5v14"/>',
chev:'<path d="m14 6-6 6 6 6"/>',
chevL:'<path d="m10 6 6 6-6 6"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
close:'<path d="M6 6l12 12M18 6 6 18"/>',
heart:'<path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.6 12 20 12 20Z"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/>',
drop:'<path d="M12 3.2s5.6 5.4 5.6 9.6a5.6 5.6 0 1 1-11.2 0C6.4 8.6 12 3.2 12 3.2Z"/>'
};
ICONS.prayer='<path d="M6 21V11a6 6 0 0 1 12 0v10"/><path d="M3.5 21h17"/><circle cx="12" cy="10.2" r="1.3"/>';
ICONS.dhikr='<path d="M4 6h8a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M18 9.6a4.6 4.6 0 0 1 0 6"/><path d="M20.6 7.4a7.4 7.4 0 0 1 0 10.4"/>';

function ic(n,c){return '<svg viewBox="0 0 24 24" class="'+(c||'')+'">'+(ICONS[n]||'')+'</svg>'}

/* ---------- prayer times ---------- */
var METHODS={
 egypt:{n:'الهيئة المصرية العامة للمساحة',f:19.5,i:17.5},
 mwl:{n:'رابطة العالم الإسلامي',f:18,i:17},
 umm:{n:'أم القرى',f:18.5,iMin:90},
 isna:{n:'أمريكا الشمالية (ISNA)',f:15,i:15},
 karachi:{n:'جامعة العلوم الإسلامية كراتشي',f:18,i:18},
 dubai:{n:'الإمارات',f:18.2,i:18.2},
 kuwait:{n:'الكويت',f:18,i:17.5},
 qatar:{n:'قطر',f:18,iMin:90},
 turkey:{n:'تركيا (ديانت)',f:18,i:17}
};
var dtr=function(d){return d*Math.PI/180}, rtd=function(r){return r*180/Math.PI};
var sn=function(d){return Math.sin(dtr(d))}, cs=function(d){return Math.cos(dtr(d))}, tn=function(d){return Math.tan(dtr(d))};
var asn=function(x){return rtd(Math.asin(x))}, acs=function(x){return rtd(Math.acos(x))}, atn2=function(y,x){return rtd(Math.atan2(y,x))};
var acot=function(x){return rtd(Math.atan(1/x))};
function fixA(a){a=a-360*Math.floor(a/360);return a<0?a+360:a}
function fixH(a){a=a-24*Math.floor(a/24);return a<0?a+24:a}
function julian(y,m,d){if(m<=2){y-=1;m+=12}var a=Math.floor(y/100),b=2-a+Math.floor(a/4);
  return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+b-1524.5}
function sunPos(jd){var D=jd-2451545.0,g=fixA(357.529+0.98560028*D),q=fixA(280.459+0.98564736*D),
  L=fixA(q+1.915*sn(g)+0.020*sn(2*g)),e=23.439-0.00000036*D,
  RA=fixH(atn2(cs(e)*sn(L),cs(L))/15),decl=asn(sn(e)*sn(L));
  return {decl:decl,eqt:fixH(q/15-RA)}}
function midDay(jd,t){return fixH(12-sunPos(jd+t).eqt)}
function angleTime(jd,lat,angle,t,dir){var d=sunPos(jd+t).decl,noon=midDay(jd,t),
  v=(-sn(angle)-sn(d)*sn(lat))/(cs(d)*cs(lat));
  if(v>1||v<-1)return NaN;
  var tt=acs(v)/15;return noon+(dir==='ccw'?-tt:tt)}
function asrTime(jd,lat,f,t){var d=sunPos(jd+t).decl,ang=-acot(f+tn(Math.abs(lat-d)));return angleTime(jd,lat,ang,t,'cw')}
function prayerTimes(date,lat,lon,tz,method,madhab){
  var m=METHODS[method]||METHODS.egypt;
  var jd=julian(date.getFullYear(),date.getMonth()+1,date.getDate())-lon/(15*24);
  var fajr=angleTime(jd,lat,m.f,5/24,'ccw'),sunrise=angleTime(jd,lat,0.833,6/24,'ccw'),
      dhuhr=midDay(jd,12/24),asr=asrTime(jd,lat,madhab==='hanafi'?2:1,13/24),
      maghrib=angleTime(jd,lat,0.833,18/24,'cw');
  var isha=m.iMin?maghrib+m.iMin/60:angleTime(jd,lat,m.i,18/24,'cw');
  var adj=function(x){return fixH(x+tz-lon/15)};
  return {fajr:adj(fajr),sunrise:adj(sunrise),dhuhr:adj(dhuhr),asr:adj(asr),maghrib:adj(maghrib),isha:adj(isha)};
}
function tzOffset(date){return -date.getTimezoneOffset()/60}
function hm(h){if(isNaN(h))return '--:--';var t=Math.round(h*60);t=((t%1440)+1440)%1440;
  var H=Math.floor(t/60),M=t%60;return (H<10?'0':'')+H+':'+(M<10?'0':'')+M}
function fmt12(h){if(isNaN(h))return '--:--';var t=Math.round(h*60);t=((t%1440)+1440)%1440;
  var H=Math.floor(t/60),M=t%60,ap=H<12?'ص':'م';var h12=H%12;if(h12===0)h12=12;return h12+':'+(M<10?'0':'')+M+' '+ap}
var PNAMES=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
var PRAYERS=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
function todayTimes(off){var d=new Date();if(off)d.setDate(d.getDate()+off);
  return prayerTimes(d,S.lat,S.lon,tzOffset(new Date()),S.method,S.madhab)}
function nextPrayer(){
  var now=new Date(),cur=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  var t=todayTimes(0),list=PRAYERS.map(function(p){return {k:p[0],n:p[1],h:t[p[0]]}});
  for(var i=0;i<list.length;i++){if(list[i].h>cur)return {name:list[i].n,time:list[i].h,left:list[i].h-cur,tomorrow:false}}
  var tm=todayTimes(1);return {name:'الفجر',time:tm.fajr,left:(24-cur)+tm.fajr,tomorrow:true};
}

/* ---------- hijri ---------- */
var HIJRI_CACHE={};
var HMONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var UMQ={"1446":["2024-07-07","2024-08-05","2024-09-04","2024-10-04","2024-11-03","2024-12-02","2025-01-01","2025-01-31","2025-03-01","2025-03-30","2025-04-29","2025-05-28"],"1447":["2025-06-26","2025-07-26","2025-08-24","2025-09-23","2025-10-23","2025-11-22","2025-12-21","2026-01-20","2026-02-18","2026-03-20","2026-04-18","2026-05-18"],"1448":["2026-06-16","2026-07-15","2026-08-14","2026-09-12","2026-10-12","2026-11-11","2026-12-10","2027-01-09","2027-02-08","2027-03-09","2027-04-08","2027-05-07"],"1449":["2027-06-06","2027-07-05","2027-08-03","2027-09-02","2027-10-01","2027-10-31","2027-11-29","2027-12-29","2028-01-28","2028-02-26","2028-03-27","2028-04-26"],"1450":["2028-05-25","2028-06-24","2028-07-23","2028-08-22","2028-09-20","2028-10-19","2028-11-18","2028-12-17","2029-01-16","2029-02-14","2029-03-16","2029-04-15"]};
/* Umm al-Qura month starts, source: api.aladhan.com */
function umqStart(y,m){var r=(UMQ[y]||[])[m-1];if(!r)return null;var p=r.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function umqDate(y,m,d){var s=umqStart(y,m);if(!s)return null;if(d>1)s=new Date(s.getFullYear(),s.getMonth(),s.getDate()+d-1);return s}
function todayMid(){var t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())}
function daysUntil(dt){if(!dt)return -1;return Math.round((dt-todayMid())/86400000)}
function nextHijriDate(m,d){var t=todayMid();for(var y=1446;y<=1450;y++){var dt=umqDate(y,m,d);if(dt&&dt.getTime()>=t.getTime())return dt}return null}
function hijriFromTable(date){
  var t=new Date(date.getFullYear(),date.getMonth(),date.getDate());
  for(var y=1450;y>=1446;y--){
    var s=umqStart(y,1); if(!s||t<s)continue;
    var mo=0;
    for(var m=1;m<=12;m++){var ms=umqStart(y,m); if(ms&&ms<=t)mo=m}
    if(!mo)continue;
    var st=umqStart(y,mo);
    return {d:Math.round((t-st)/86400000)+1,m:mo,y:y};
  }
  return null;
}
function hijri(date){
  var key=date.getFullYear()+'-'+date.getMonth()+'-'+date.getDate();
  if(HIJRI_CACHE[key])return HIJRI_CACHE[key];
  var d=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12,0,0);
  var out=hijriFromTable(date)||{d:0,m:1,y:0};
  if(out.d){ out.name=HMONTHS[(out.m-1+12)%12]; HIJRI_CACHE[key]=out; return out; }
  try{
    var f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
    var parts=f.formatToParts(d),o={};
    parts.forEach(function(p){o[p.type]=p.value});
    out={d:parseInt(o.day,10),m:parseInt(o.month,10),y:parseInt(o.year,10)};
  }catch(e){}
  out.name=HMONTHS[(out.m-1+12)%12];
  HIJRI_CACHE[key]=out;return out;
}
function hijriText(date){var h=hijri(date);return arNum(h.d)+' '+h.name+' '+arNum(h.y)+' هـ'}
var GDAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var GMONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function gregText(date){return GDAYS[date.getDay()]+'، '+arNum(date.getDate())+' '+GMONTHS[date.getMonth()]+' '+arNum(date.getFullYear())}
var DAYNAMES=GDAYS;
function clock12(d){
  var h=d.getHours(),m=d.getMinutes(),s2=d.getSeconds();
  var ap=h<12?'ص':'م';var hh=h%12;if(hh===0)hh=12;
  return (hh<10?'0':'')+hh+':'+(m<10?'0':'')+m+':'+(s2<10?'0':'')+s2+' '+ap;
}
function say(txt,vi){
  try{
    if(!window.speechSynthesis)return;
    var u=new SpeechSynthesisUtterance(txt);u.lang='ar-SA';u.rate=.92;
    var vs=(window.speechSynthesis.getVoices()||[]).filter(function(x){return /^ar/i.test(x.lang)});
    if(!vs.length)vs=(window.speechSynthesis.getVoices()||[]);
    var v=(typeof vi==='number'&&vs.length)?vs[vi%vs.length]:vs[0];
    if(v)u.voice=v;
    window.speechSynthesis.cancel();window.speechSynthesis.speak(u);
  }catch(e){}
}
var sayIdx=0;
function adhanUrl(){
  var a=ADHANS.filter(function(x){return x[0]===S.adhanReciter})[0];
  return a&&a[2]?a[2]:'adhan.mp3';
}
function stopAdhan(){
  try{if(window.__ad){window.__ad.onended=null;window.__ad.pause();window.__ad.currentTime=0;window.__ad=null}}catch(e){}
  try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}
  var sc=document.getElementById('adhanScr');if(sc)sc.classList.add('hidden');
  revealAdhanDua();
}
function pickFromPhone(){
  if(window.NoorNative&&NoorNative.pickAdhan){try{NoorNative.pickAdhan();return}catch(e){}}
  toast('اختيار ملف أذان من الهاتف متاح في نسخة الأندرويد');
}
function playAdhan(name,timeStr){
  showAdhan(name,timeStr);
  /* نسخة الأندرويد: الخدمة الأصلية بتشغّل الصوت المختار بمستواه — الصفحة ما بتشغّلش حاجة */
  if(window.NoorNative&&NoorNative.playAdhanNow){try{NoorNative.playAdhanNow(name||'',timeStr||'');return}catch(e){}}
  if(window.NoorNative&&document.visibilityState!=='visible')return;
  try{
    window.__ad=new Audio(adhanUrl());window.__ad.volume=(S.adhanVol||90)/100;
    window.__ad.onended=function(){revealAdhanDua()};
    window.__ad.play().catch(function(){toast('تعذر تشغيل صوت الأذان');revealAdhanDua()});
  }catch(e){revealAdhanDua()}
}
function showTakbar(on,blocked){
  var el=document.getElementById('takbar');
  if(!on){if(el)el.remove();return}
  if(!el){
    el=document.createElement('div');el.id='takbar';
    document.body.appendChild(el);
  }
  if(blocked){
    el.innerHTML='<span>تكبيرات العيد جاهزة — المتصفح منع التشغيل التلقائي</span><button id="takbarStop">تشغيل</button>';
    document.getElementById('takbarStop').onclick=function(){
      try{if(window.__tak){window.__tak.play().then(function(){showTakbar(true,false)},function(){toast('تعذر تشغيل التكبيرات')})}}catch(e){}
    };
    return;
  }
  el.innerHTML='<span>تكبيرات العيد تعمل الآن</span><button id="takbarStop">إيقاف</button>';
  document.getElementById('takbarStop').onclick=function(){stopTakbir(true)};
}
function playTakbir(){
  if(window.__tak)return;
  try{
    var a=new Audio('takbir-eid.mp3');
    a.loop=false;
    a.volume=(S.takbirVol==null?90:S.takbirVol)/100;
    window.__tak=a;window.__takPlays=0;
    a.onended=function(){
      window.__takPlays=(window.__takPlays||0)+1;
      if(window.__takPlays<(S.takbirRepeat||1)){try{a.play()}catch(e){}}
      else{stopTakbir(false)}
    };
    var pr=a.play();
    if(pr&&pr.catch)pr.catch(function(){showTakbar(true,true)});
    showTakbar(true,false);
  }catch(e){showTakbar(true,true)}
}
function stopTakbir(user){
  try{if(window.__tak){window.__tak.pause();window.__tak=null}}catch(e){}
  if(user){
    try{if(window.NoorNative&&NoorNative.stopTakbir)NoorNative.stopTakbir()}catch(e){}
    store.set('takbirStop',new Date().toDateString());
    toast('تم إيقاف تكبيرات العيد');
  }
  showTakbar(false);
}
function playSound(url,vol,onend){
  try{var a=new Audio(url);a.volume=vol||.95;a.onended=onend||null;
    a.play().catch(function(){toast('تعذر تشغيل الصوت')});return a}catch(e){return null}
}
function revealAdhanDua(){
  var d=document.querySelector('#adhanScr .ad-dua');
  if(d)d.classList.remove('off');
}
function showAdhan(name,timeStr){
  var sc=document.getElementById('adhanScr');if(!sc)return;
  var n=document.getElementById('adName'),t=document.getElementById('adTime');
  if(n)n.textContent=name||'الصلاة';if(t)t.textContent=timeStr||'';
  var dd=sc.querySelector('.ad-dua');if(dd)dd.classList.add('off');
  sc.classList.remove('hidden');
  var b=document.getElementById('adStop');if(b)b.onclick=function(){stopAdhan();toast('تم إيقاف الأذان')};
}

/* ---------- data ---------- */
var DATA={quran:null,adhkar:null,stories:null,duas:null,names:null,hadith:null,occ:null,prophet:null,ayah:null,quiz:null,quizShard:null,quizTries:0,sunnah:null,academy:null,zakat:null,kids:null,kidsTried:0};
/* قسم الفقه: fiqh.json لو موجود، وإلا المصفوفة المكتوبة جوه التطبيق */
var FIQH=null,fiqhTried=false;
function loadFiqh(cb){
  if(FIQH||fiqhTried){cb&&cb();return}
  fiqhTried=true;
  fetch('fiqh.json?v=192').then(function(r){if(!r||r.status===404)throw 0;return r.json()}).then(function(j){
    var secs=(j&&(j.sections||j.SECT))||(Array.isArray(j)?j:null);
    if(secs&&secs.length){FIQH=secs;try{render()}catch(e){}}
  }).catch(function(){}).then(function(){cb&&cb()});
}
function loadOne(n){
  return fetch((n==='occ'?'occasions':(n==='sunnah'?'sunnahs':n))+'.json?v=147').then(function(r){return r.json()}).then(function(j){DATA[n]=j;if(n==='quiz'&&j&&j.n){try{store.set('quizTotal',j.n)}catch(e){}}}).catch(function(){});
}
function loadShard(cb){
  var sh=(DATA.quiz&&DATA.quiz.shards)||[];
  if(!sh.length){cb&&cb();return}
  var pick=sh[Math.floor(Math.random()*sh.length)];
  fetch(pick+'?v=147').then(function(r){return r.json()}).then(function(j){DATA.quizShard={name:pick,q:j.q||[]}})
    .catch(function(){DATA.quizShard={name:pick,q:[]}}).then(function(){cb&&cb()});
}
function ensure(n){
  if(DATA[n])return Promise.resolve(DATA[n]);
  return loadOne(n).then(function(){
    if(n==='quiz'&&!DATA.quizShard){return new Promise(function(res){loadShard(function(){res()})})}
  }).then(function(){try{render()}catch(e){}return DATA[n]});
}
function loadData(){
  return Promise.all([loadOne('occ'),loadOne('ayah')]).then(function(){try{render()}catch(e){}});
}

/* ---------- ui helpers ---------- */
var toastT;
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);
  toastT=setTimeout(function(){t.classList.remove('on')},2200)}
function sheet(html){var s=$('#sheet');s.innerHTML='<div class="inner">'+html+'</div>';s.classList.remove('hidden');
  s.onclick=function(e){if(e.target===s)closeSheet()}}
function closeSheet(){$('#sheet').classList.add('hidden')}
function vibrate(ms){try{navigator.vibrate&&navigator.vibrate(ms||12)}catch(e){}}
function sysNotify(title,body){
  try{
    if(!S.sysNotif)return;
    if(typeof Notification==='undefined'||Notification.permission!=='granted')return;
    new Notification(title,{body:body,icon:'icon-192.png',badge:'icon-192.png',tag:'noor-prayer'});
  }catch(e){}
}

/* ---------- ورد القرآن اليومي ---------- */
var QM=null,qmCbs=[];
function wardMeta(cb){
  if(QM){cb(QM);return}
  qmCbs.push(cb);
  if(qmCbs.length>1)return;
  fetch('quranmeta.json').then(function(r){return r.json()}).then(function(j){
    var off=[],s=0,i;
    for(i=0;i<j.counts.length;i++){off.push(s);s+=j.counts[i]}
    j.off=off;j.total=s;QM=j;
    var c=qmCbs.slice();qmCbs=[];
    for(i=0;i<c.length;i++){try{c[i](QM)}catch(e){}}
  }).catch(function(){qmCbs=[]});
}
function wG(n,i){if(!QM)return 0;var o=QM.off[n-1];if(o==null)return 0;return o+(i-1)}
function wS(g){
  if(!QM)return {n:1,i:1};
  if(g<0)g=0;if(g>=QM.total)g=QM.total-1;
  var lo=0,hi=QM.off.length-1;
  while(lo<hi){var mid=(lo+hi+1)>>1;if(QM.off[mid]<=g)lo=mid;else hi=mid-1}
  return {n:lo+1,i:g-QM.off[lo]+1};
}
function wKey(d){var t=d||new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function wWard(){
  var w=store.get('ward',null);
  if(!w||typeof w!=='object')w={};
  if(!w.pos)w.pos={n:1,i:1};
  if(!w.days)w.days={};
  if(w.streak==null)w.streak=0;
  if(w.best==null)w.best=0;
  return w;
}
function wSave(w){store.set('ward',w)}
var WUNITS=[['p1','صفحة'],['p2','صفحتان'],['p4','٤ صفحات'],['p8','٨ صفحات'],['juz','جزء'],['rub','ربع جزء']];
function wUnitLabel(u){for(var i=0;i<WUNITS.length;i++){if(WUNITS[i][0]===u)return WUNITS[i][1]}return '٤ صفحات'}
function wEnd(startG,unit){
  var key=(unit==='juz')?'juz':(unit==='rub')?'rub':'pages';
  var n=(unit==='juz'||unit==='rub')?1:(parseInt(unit.slice(1),10)||4);
  var arr=QM[key].map(function(p){return wG(p[0],p[1])});
  var k=0,i;
  for(i=0;i<arr.length;i++){if(arr[i]<=startG)k=i;else break}
  var e=(k+n<arr.length)?(arr[k+n]-1):(QM.total-1);
  return e<startG?(QM.total-1):e;
}
function wDesc(a,b){
  var A=wS(a),B=wS(b),nm=function(n){return (QM&&QM.names&&QM.names[n-1])||('سورة '+arNum(n))};
  if(A.n===B.n)return 'سورة '+nm(A.n)+' — من الآية '+arNum(A.i)+' إلى '+arNum(B.i);
  return 'من سورة '+nm(A.n)+' آية '+arNum(A.i)+' إلى سورة '+nm(B.n)+' آية '+arNum(B.i);
}
function wToday(w){
  var k=wKey(),d=w.days[k];
  if(d)return d;
  var kk;
  for(kk in w.days){if(kk<k&&!w.days[kk].done&&!w.days[kk].absorbed)w.days[kk].missed=true}
  var a=wG(w.pos.n||1,w.pos.i||1);
  var b=wEnd(a,S.wardUnit||'p4');
  d={a:a,b:b,seen:{},done:false};
  w.days[k]=d;
  if(b>=QM.total-1)d.final=true;
  var nx=b+1;
  if(nx>=QM.total)w.pos={n:1,i:1};else{var p=wS(nx);w.pos={n:p.n,i:p.i}}
  var keys=Object.keys(w.days).sort();
  while(keys.length>90)delete w.days[keys.shift()];
  wSave(w);
  return d;
}
function wProg(d){var t=d.b-d.a+1,c=0,g;for(g=d.a;g<=d.b;g++){if(d.seen[g])c++}return {c:c,t:t,p:t?(c/t):0}}
function wMarkSeen(g){
  var w=wWard(),k=wKey(),d=w.days[k];
  if(!d||d.done||g<d.a||g>d.b)return;
  if(d.seen[g])return;
  d.seen[g]=1;wSave(w);
  var p=wProg(d),bar=$('#wBar'),lab=$('#wBarT');
  if(bar)bar.style.width=Math.round(p.p*100)+'%';
  if(lab)lab.textContent=p.c?('قرأت '+arNum(p.c)+' من '+arNum(p.t)+' آية'):('لسه ما قريتش — ورد النهارده '+arNum(p.t)+' آية');
  if(p.c>=p.t)wFinish(false);
}
function wFinish(manual){
  wardMeta(function(){
    var w=wWard(),k=wKey(),d=wToday(w);
    if(d.done){toast('ورد النهارده مكتمل ✓');return}
    d.done=true;d.manual=!!manual;d.at=Date.now();
    var y=new Date();y.setDate(y.getDate()-1);
    w.streak=(w.lastDone===wKey(y))?((w.streak||0)+1):1;
    if(w.streak>(w.best||0))w.best=w.streak;
    w.lastDone=k;
    var msg='تم ورد النهارده ✓ سلسلتك: '+arNum(w.streak)+' يوم';
    if(d.final||d.b>=QM.total-1||w.khatmaPending){
      var kh=store.get('khatmat',{total:0,y:{}}),hh=hijri(new Date());
      kh.total=(kh.total||0)+1;kh.y=kh.y||{};kh.y[hh.y]=(kh.y[hh.y]||0)+1;store.set('khatmat',kh);
      w.khatmaPending=false;w.pos={n:1,i:1};
      msg='ختمة جديدة! إجمالي ختماتك: '+arNum(kh.total);
    }
    wSave(w);
    try{vibrate(40)}catch(e){}
    toast(msg);
    if(window.__wardRefresh)window.__wardRefresh();
  });
}
function wMissedDays(w){
  var k=wKey(),out=[];
  Object.keys(w.days).sort().forEach(function(kk){
    if(kk<k&&!w.days[kk].done&&!w.days[kk].absorbed)out.push(kk);
  });
  return out;
}
function wMakeup(){
  wardMeta(function(){
    var w=wWard(),d=wToday(w),miss=wMissedDays(w);
    if(!miss.length){toast('مفيش أيام فايتة');return}
    var start=d.a;
    miss.forEach(function(kk){var x=w.days[kk];if(x.a<start)start=x.a;x.absorbed=true});
    d.a=start;
    wSave(w);
    toast('ضفت الأيام الفايتة على ورد النهارده');
    if(window.__wardRefresh)window.__wardRefresh();
  });
}
function wRemMin(){
  if(S.wardRemMin!=null)return S.wardRemMin|0;
  var t=todayTimes(0),f=isNaN(t.fajr)?5:t.fajr;
  return Math.round((f+1)*60)%1440;
}
function wRemind(){
  try{
    if(S.wardOn===false||S.wardRemOn===false)return;
    wardMeta(function(){
      var w=wWard(),d=w.days[wKey()];
      if(d&&d.done)return;
      var n=new Date(),mins=n.getHours()*60+n.getMinutes();
      if(mins<wRemMin())return;
      if(store.get('wardRemDay','')===wKey())return;
      store.set('wardRemDay',wKey());
      if(S.sysNotif){try{new Notification('ورد القرآن','لسه مفتحتش ورد النهارده — '+wUnitLabel(S.wardUnit),{icon:'icon-192.png',tag:'noor-ward'})}catch(e){}}
      toast('تذكير: ورد النهارده لسه');
    });
  }catch(e){}
}
function wObserve(n){
  try{
    if(S.wardOn===false)return;
    var el0=$('#ayat');
    if(!el0)return;
    wardMeta(function(){
      var w=wWard(),d=w.days[wKey()];
      if(!d)d=wToday(w);
      if(!d||d.done)return;
      var since={},iv=0;
      var tick=function(){
        var el=$('#ayat');
        if(!el||!document.body.contains(el)){if(iv)clearInterval(iv);return}
        var vh=window.innerHeight||800;
        $$('#ayat .ayah').forEach(function(a){
          var i=parseInt(a.getAttribute('data-i'),10),g=wG(n,i);
          if(g<d.a||g>d.b)return;
          var r=a.getBoundingClientRect();
          var vis=Math.min(r.bottom,vh)-Math.max(r.top,0);
          var ratio=r.height>0?(vis/r.height):0;
          if(ratio>=0.5){
            if(!since[g])since[g]=Date.now();
            else if(Date.now()-since[g]>=1500)wMarkSeen(g);
          }else since[g]=0;
        });
      };
      tick();
      iv=setInterval(tick,500);
    });
  }catch(e){}
}
function wSettings(){
  wardMeta(function(){
    var t=wRemMin(),hh=('0'+Math.floor(t/60)).slice(-2),mm=('0'+(t%60)).slice(-2);
    sheet('<h3>ورد القرآن</h3>'+
      '<div class="small muted" style="margin-bottom:8px">المقدار اليومي</div>'+
      '<div class="chips" id="wU">'+WUNITS.map(function(u){return '<button class="chip'+((S.wardUnit||'p4')===u[0]?' on':'')+'" data-u="'+u[0]+'">'+u[1]+'</button>'}).join('')+'</div>'+
      '<div class="small muted" style="margin:14px 0 6px">وقت التذكير اليومي</div>'+
      '<input type="time" id="wT" value="'+hh+':'+mm+'" style="width:100%;padding:10px;border-radius:12px;border:1px solid rgba(0,0,0,.15)">'+
      '<div class="small muted" id="wTLab" style="margin-top:8px;line-height:1.8">'+wRemLabel()+'</div>'+
      '<div class="row" style="margin-top:10px;gap:8px"><button class="btn" id="wOff" style="flex:1">'+(S.wardRemOn===false?'تشغيل التذكير':'إيقاف التذكير')+'</button>'+
      '<button class="btn" id="wFatiha" style="flex:1">ابدأ من الفاتحة</button></div>'+
      '<button class="btn primary" id="wSave" style="width:100%;margin-top:12px">حفظ</button>'+
      (wNative()?'<button class="btn" id="wBat2" style="width:100%;margin-top:8px">استثناء من تحسين البطارية</button>':'')+
      '<div class="small muted" style="margin-top:10px;line-height:1.7;opacity:.85">التنبيه بيوصل من النظام حتى لو التطبيق مقفول (نسخة الأندرويد)، مرة واحدة في اليوم، ومش بيطلع لو خلصت وردك.</div>');
    $$('#wU .chip').forEach(function(c){c.onclick=function(){
      S.wardUnit=c.getAttribute('data-u');saveS();
      $$('#wU .chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');
      toast('المقدار الجديد بيسري من بكرة');
    }});
    $('#wOff').onclick=function(){S.wardRemOn=(S.wardRemOn===false);saveS();try{pushNative()}catch(e){};wSettings();toast(S.wardRemOn===false?'اتوقف التذكير':'اتشغل التذكير')};
    $('#wFatiha').onclick=function(){
      var w=wWard();w.pos={n:1,i:1};delete w.days[wKey()];wSave(w);
      closeSheet();toast('ورد بكرة ه يبدأ من الفاتحة');
      if(window.__wardRefresh)window.__wardRefresh();
    };
    var _ti=$('#wT');
    if(_ti)_ti.oninput=_ti.onchange=function(){
      var v=_ti.value||'';
      if(/^\d{1,2}:\d{2}$/.test(v)){
        var q=v.split(':'),lab=$('#wTLab');
        if(lab)lab.textContent='هيوصلك التنبيه الساعة '+wFmtMin((+q[0])*60+(+q[1]));
      }
    };
    var _wb=$('#wBat2');
    if(_wb)_wb.onclick=function(){try{NoorNative.requestBattery()}catch(e){}};
    $('#wSave').onclick=function(){
      var v=($('#wT')||{}).value||'';
      if(/^\d{1,2}:\d{2}$/.test(v)){var p=v.split(':');S.wardRemMin=(+p[0])*60+(+p[1])}
      saveS();try{pushNative()}catch(e){}closeSheet();toast('اتحفظ');
      if(window.__wardRefresh)window.__wardRefresh();
    };
  });
}
function wFmtMin(t){
  t=(((t|0)%1440)+1440)%1440;
  var h=Math.floor(t/60),m=t%60,h12=h%12;
  if(h12===0)h12=12;
  return h12+':'+('0'+m).slice(-2)+' '+(h<12?'ص':'م');
}
function wRemLabel(){
  if(S.wardOn===false||S.wardRemOn===false)return 'التذكير مقفول';
  return 'التنبيه اليومي '+wFmtMin(wRemMin());
}
var WDN=['ح','ن','ث','ر','خ','ج','س'];
function wWeekStrip(w){
  var cells='',done=0,i;
  for(i=0;i<=6;i++){
    var d=new Date();d.setDate(d.getDate()-i);
    var key=wKey(d),x=w.days[key];
    var st=(x&&x.done)?'done':((i===0)?((x&&x.seen&&Object.keys(x.seen).length)?'part':'none'):'miss');
    if(st==='done')done++;
    var bg=st==='done'?'var(--accent)':(st==='part'?'rgba(201,162,94,.45)':(st==='miss'?'rgba(0,0,0,.12)':'rgba(0,0,0,.04)'));
    cells+='<div style="flex:1;text-align:center">'+
      '<div class="small muted" style="font-size:13px;font-weight:700;opacity:.95">'+WDN[d.getDay()]+'</div>'+
      '<div style="height:26px;border-radius:6px;background:'+bg+';margin-top:3px'+(st==='none'?';border:1px dashed rgba(0,0,0,.18)':'')+'"></div>'+
      '</div>';
  }
  var lab=(done===0)?'ولا يوم':'خلصت '+arNum(done)+' من ٧';
  return '<div style="margin-top:12px"><div class="small muted" style="margin-bottom:5px">آخر ٧ أيام — '+lab+'</div>'+
    '<div class="row" style="gap:5px;align-items:flex-end">'+cells+'</div></div>';
}

/* ---------- التفسير الميسر ---------- */
var TF=null,tfCb=[];
function tafsirMeta(cb){
  if(TF){cb(TF);return}
  tfCb.push(cb);
  if(tfCb.length>1)return;
  fetch('tafsir.json').then(function(r){return r.json()}).then(function(j){
    var off=[],sum=0,i;
    for(i=0;i<j.c.length;i++){off.push(sum);sum+=j.c[i]}
    j.off=off;j.n=sum;TF=j;
    var q=tfCb.slice();tfCb=[];
    for(i=0;i<q.length;i++){try{q[i](TF)}catch(e){}}
  }).catch(function(){tfCb=[]});
}
function tfAt(n,i){
  if(!TF)return '';
  var o=TF.off[n-1];if(o==null)return '';
  return TF.a[o+(i-1)]||'';
}
var TF_SRC='التفسير الميسر — إنتاج مجمع الملك فهد لطباعة المصحف الشريف، مأخوذ من QuranEnc.com ويُعرض بدون تعديل.';
function tfWrap(g,text,maxW){
  var w=String(text).split(/\s+/),lines=[],cur='',i,t;
  for(i=0;i<w.length;i++){
    if(!w[i])continue;
    t=cur?cur+' '+w[i]:w[i];
    if(g.measureText(t).width>maxW&&cur){lines.push(cur);cur=w[i]}
    else cur=t;
  }
  if(cur)lines.push(cur);
  return lines;
}
function tfDraw(n,i,sq,cb){
  var s=DATA.quran.surahs[n-1],ay=s.ayat[i-1]||'';
  var W=1080,H=sq?1080:1920;
  var cv=document.createElement('canvas');cv.width=W;cv.height=H;
  var g=cv.getContext('2d');
  var grd=g.createLinearGradient(0,0,0,H);
  grd.addColorStop(0,'#fbf6e8');grd.addColorStop(1,'#f1e6cd');
  g.fillStyle=grd;g.fillRect(0,0,W,H);
  g.strokeStyle='#d9c6a0';g.lineWidth=6;g.strokeRect(34,34,W-68,H-68);
  g.strokeStyle='rgba(184,134,47,.4)';g.lineWidth=2;g.strokeRect(56,56,W-112,H-112);
  var size=sq?52:62,maxW=W-250;
  g.font=size+'px AmiriQuran, serif';
  var lines=tfWrap(g,ay,maxW),lh=Math.round(size*1.8);
  var total=lines.length*lh,top=Math.round(H/2-total/2-(sq?30:70));
  g.fillStyle='#132a56';g.textAlign='center';g.textBaseline='top';
  for(var k=0;k<lines.length;k++)g.fillText(lines[k],W/2,top+k*lh);
  var yb=top+total+(sq?64:104);
  g.fillStyle='#b8862f';g.font='600 38px Cairo, sans-serif';
  g.fillText('سورة '+s.name+' · آية '+arNum(i),W/2,yb);
  var lY=H-(sq?200:250);
  g.strokeStyle='rgba(184,134,47,.55)';g.lineWidth=3;
  g.beginPath();g.moveTo(W/2-46,lY-36);g.lineTo(W/2+46,lY-36);g.stroke();
  g.fillStyle='#132a56';g.font='800 64px Cairo, sans-serif';
  g.fillText('نُور',W/2,lY);
  g.fillStyle='#8a7550';g.font='700 '+(sq?36:32)+'px Cairo, sans-serif';
  g.fillText('N O O R',W/2,lY+(sq?96:94));
  cb(cv);
}
function tfDlUrl(url,n,i){
  if(!url)return;
  var a=document.createElement('a');a.href=url;a.download='noor-ayah-'+n+'-'+i+'.png';
  document.body.appendChild(a);a.click();a.remove();toast('اتنزلت الصورة في جهازك');
}
function tfShareSheet(n,i){
  var fmt=0;
  function draw(){
    return new Promise(function(res){
      var run=function(){tfDraw(n,i,fmt===1,function(cv){res(cv)})};
      try{
        if(document.fonts&&document.fonts.load){
          Promise.all([document.fonts.load('56px AmiriQuran'),document.fonts.load('800 62px Cairo')]).then(run,run);
        }else run();
      }catch(e){run()}
    });
  }
  function render(){
    draw().then(function(cv){
      var url=cv.toDataURL('image/png');
      var img=$('#tfPrev'),btn=$('#tfGo');
      if(img){img.src=url}
      if(btn)btn.setAttribute('data-url',url);
    });
  }
  sheet('<h3>مشاركة الآية كصورة</h3>'+
    '<div class="chips" id="tfFmt"><button class="chip on" data-f="0">ستوري ٩:١٦</button><button class="chip" data-f="1">مربع</button></div>'+
    '<div style="margin-top:12px;text-align:center"><img id="tfPrev" alt="معاينة الصورة" style="max-width:100%;max-height:50vh;border-radius:14px;box-shadow:var(--shadow)"></div>'+
    '<div class="row" style="gap:8px;margin-top:12px"><button class="btn primary" id="tfGo" style="flex:1">مشاركة</button><button class="btn" id="tfDl">تنزيل</button></div>'+
    '<div class="small muted" style="margin-top:8px;line-height:1.7;opacity:.85">الصورة بتتولد على جهازك، ومحتاجة إنترنت صفر.</div>');
  $$('#tfFmt .chip').forEach(function(c){c.onclick=function(){
    fmt=parseInt(c.getAttribute('data-f'),10);
    $$('#tfFmt .chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');
    render();
  }});
  $('#tfGo').onclick=function(){
    var url=this.getAttribute('data-url');
    if(!url)return;
    try{
      if(navigator.canShare&&window.File){
        var bin=atob(url.split(',')[1]),arr=new Uint8Array(bin.length),k;
        for(k=0;k<bin.length;k++)arr[k]=bin.charCodeAt(k);
        var f=new File([arr],'noor-ayah.png',{type:'image/png'});
        if(navigator.canShare({files:[f]})){
          navigator.share({files:[f]}).catch(function(){tfDlUrl(url,n,i)});
          return;
        }
      }
    }catch(e){}
    tfDlUrl(url,n,i);
  };
  $('#tfDl').onclick=function(){tfDlUrl($('#tfGo').getAttribute('data-url'),n,i)};
  render();
}
function tafsirSheet(n,i){
  tafsirMeta(function(){
    var s=DATA.quran.surahs[n-1],ay=s.ayat[i-1]||'';
    sheet('<h3 style="margin:0 0 8px">سورة '+esc(s.name)+' · آية '+arNum(i)+'</h3>'+
      '<div style="font-family:AmiriQuran,serif;font-size:21px;line-height:2.1;text-align:center;padding:12px 10px;background:var(--card2);border-radius:14px">'+esc(ay)+'</div>'+
      '<div class="small muted" style="margin:14px 0 6px;font-weight:700">التفسير الميسر</div>'+
      '<div style="line-height:2.1;font-size:15px;text-align:right;direction:rtl">'+esc(tfAt(n,i)||'التفسير غير متوفر لهذه الآية.')+'</div>'+
      '<div class="small muted" style="margin-top:12px;line-height:1.7;opacity:.8;text-align:right;direction:rtl">'+esc(TF_SRC)+'</div>'+
      '<div class="row" style="gap:8px;margin-top:12px"><button class="btn primary" id="tfSh" style="flex:1">مشاركة كصورة</button>'+
      '<button class="btn" id="tfCp" style="flex:1">نسخ الآية</button></div>'+
      '<button class="btn" id="tfMk" style="width:100%;margin-top:8px">احفظ موضعي هنا</button>'+
      '<div style="margin-top:8px;text-align:center">'+libBtn('ayah',n+':'+i,'سورة '+s.name+' · آية '+i,ay,'#/quran/'+n)+'</div>');
    $('#tfSh').onclick=function(){tfShareSheet(n,i)};
    $('#tfCp').onclick=function(){
      var full='"'+ay+'"\n(سورة '+s.name+' · آية '+i+')';
      try{
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(full).then(function(){toast('تم نسخ الآية')},function(){toast('تعذر النسخ')})}
        else{var ta=document.createElement('textarea');ta.value=full;document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);toast('تم نسخ الآية')}
      }catch(err){toast('تعذر النسخ')}
    };
    $('#tfMk').onclick=function(){
      store.set('quranMark',{n:n,i:i,ts:Date.now()});
      closeSheet();toast('حُفظ موضعك: سورة '+s.name+' · آية '+i);
    };
  });
}
function tfInline(n){
  tafsirMeta(function(){
    $$('#ayat .ayah').forEach(function(el){
      var i=parseInt(el.getAttribute('data-i'),10);
      var box=el.querySelector('.tfbox');
      if(!box){box=document.createElement('div');box.className='tfbox';el.appendChild(box)}
      box.textContent=tfAt(n,i);
    });
  });
}
function wStreakText(n){
  n=n||0;
  if(n<=0)return 'لسه ما بدأتش';
  if(n===1)return 'يوم واحد';
  if(n===2)return 'يومين';
  if(n<=10)return arNum(n)+' أيام';
  return arNum(n)+' يومًا';
}
function wKhatText(n){return (n|0)?arNum(n):'ولا واحدة'}
function wNative(){try{return !!(window.NoorNative&&NoorNative.requestBattery)}catch(e){return false}}
function wBatteryInto(v){
  try{
    if(!v||!wNative())return;
    var info={};
    try{if(NoorNative.batteryInfo)info=JSON.parse(NoorNative.batteryInfo()||'{}')}catch(e){}
    var d=document.createElement('div');
    d.className='card';
    d.style.cssText='margin-top:12px';
    d.innerHTML='<div style="font-weight:800;margin-bottom:6px">تنبيهات في الخلفية</div>'+
      '<div class="small muted" style="line-height:1.8">'+(info.ignoring?'التطبيق مستثنى من تحسين البطارية ✓ — التنبيهات توصل في وقتها.':'التطبيق لسه تحت تحسين البطارية. لازم تستثنيه، وإلا النظام ممكن يقتل تنبيهات الأذان والورد.' )+'</div>'+
      '<button class="btn primary" id="wBat" style="width:100%;margin-top:10px">'+(info.ignoring?'مراجعة الاستثناء':'استثناء من تحسين البطارية')+'</button>'+
      '<div class="small muted" style="margin-top:8px;line-height:1.75;opacity:.85">على Oppo وColorOS: بعد الموافقة افتح الإعدادات ← البطارية ← استهلاك التطبيقات في الخلفية ← نور ← اسمح بالعمل في الخلفية.</div>';
    v.appendChild(d);
    var b=d.querySelector('#wBat');
    if(b)b.onclick=function(){try{NoorNative.requestBattery()}catch(e){}};
  }catch(e){}
}
function wCard(box){
  if(!box)return;
  wardMeta(function(){
    var w=wWard(),k=wKey(),d=wToday(w),p=wProg(d),A=wS(d.a);
    var pct=Math.round(p.p*100),miss=wMissedDays(w),kh=store.get('khatmat',{total:0});
    box.innerHTML='<div class="card" style="margin-top:12px">'+
      '<div class="row" style="align-items:center"><div style="font-weight:800;font-size:16px">ورد اليوم</div>'+
      '<span class="badge" style="margin-inline-start:auto">'+esc(wUnitLabel(S.wardUnit||'p4'))+'</span></div>'+
      '<div class="small muted" style="margin-top:6px;line-height:1.7">'+esc(wDesc(d.a,d.b))+'</div>'+
      '<div style="height:8px;background:rgba(0,0,0,.08);border-radius:6px;margin:10px 0 6px;overflow:hidden"><div id="wBar" style="height:100%;width:'+pct+'%;background:var(--accent);border-radius:6px;transition:width .3s"></div></div>'+
      '<div class="small muted" id="wBarT">'+(d.done?'خلصت ورد النهارده ✓':p.c?('قرأت '+arNum(p.c)+' من '+arNum(p.t)+' آية'):('لسه ما قريتش — ورد النهارده '+arNum(p.t)+' آية'))+'</div>'+
      '<div class="small muted" style="margin-top:6px">السلسلة: '+wStreakText(w.streak)+' · الختمات: '+wKhatText(kh.total)+'</div>'+
      '<div class="small muted" style="margin-top:4px">'+wRemLabel()+'</div>'+
      wWeekStrip(w)+
      (miss.length?'<div class="small muted" style="margin-top:8px;line-height:1.8">فايتك '+arNum(miss.length)+' يوم — تقدر تعوّضهم براحتك.</div><button class="btn" id="wMake" style="width:100%;margin-top:8px">اعوّض الأيام الفايتة</button>':'')+
      '<div class="row" style="gap:8px;margin-top:10px">'+
      '<a class="btn primary" href="#/quran/'+A.n+'" style="flex:1;text-align:center">افتح الورد</a>'+
      '<button class="btn" id="wDone" style="flex:1">'+(d.done?'تم ✓':'خلصت وردي')+'</button></div>'+
      '<button class="btn" id="wSet" style="width:100%;margin-top:8px">إعدادات الورد والتذكير</button>'+
      '<div class="small muted" style="margin-top:8px;line-height:1.7;opacity:.85">التقدم بيتحسب من قراءتك جوّه التطبيق: الآية بتتحسب لما تفضل على الشاشة ١.٥ ثانية.</div>'+
      '</div>';
    var b=$('#wDone',box);if(b)b.onclick=function(){wFinish(true)};
    var m=$('#wMake',box);if(m)m.onclick=function(){wMakeup()};
    var s=$('#wSet',box);if(s)s.onclick=function(){wSettings()};
  });
}

/* ---------- router ---------- */
var ROUTES=[];
function route(re,fn){ROUTES.push({re:re,fn:fn})}
function go(h){location.hash=h}
function render(){
  var h=location.hash||'#/';
  var path=h.replace(/^#\/?/,'').split('/').filter(Boolean);
  var view=$('#view');
  var _need=(path[0]==='academy')?'academy':(path[0]==='zakat')?'zakat':(path[0]==='library')?'library':(path[0]==='sunnah')?'sunnah':(path[0]==='quran')?'quran':(path[0]==='adhkar')?'adhkar':(path[0]==='duas')?'duas':(path[0]==='names')?'names':(path[0]==='hadith')?'hadith':(path[0]==='prophet')?'prophet':(path[0]==='stories')?'stories':(path[0]==='quiz')?'quiz':null;
  if(_need&&!DATA[_need]){ensure(_need)}
  var found=false;
  for(var i=0;i<ROUTES.length;i++){
    var m=ROUTES[i].re.exec(path.join('/'));
    if(m){found=true;view.innerHTML='';ROUTES[i].fn(view,m);break}
  }
  if(!found){view.innerHTML='<div class="empty">الصفحة غير موجودة</div>'}
  var cur=path[0]||'home';
  $$('#nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-id')===(cur===''?'home':cur))});
  window.scrollTo(0,0);
  renderPlayer();
}
function buildNav(){
  var items=[['','home','الرئيسية','home'],['noor','noor','نور','moon'],['quran','quran','القرآن','book'],['sunnah','sunnah','السنن','sun'],['adhkar','adhkar','الأذكار','beads'],['stories','stories','القصص','stories'],['calendar','calendar','التقويم','cal']];
  $('#nav').innerHTML=items.map(function(it){
    return '<a href="#/'+it[0]+'" data-id="'+(it[1])+'">'+ic(it[3])+'<span>'+it[2]+'</span></a>';
  }).join('');
}

/* ---------- occasions ---------- */
function occFor(date){
  var h=hijri(date),out=[];
  if(DATA.occ){
    (DATA.occ.events||[]).forEach(function(e){if(e.m===h.m&&e.d===h.d)out.push({t:e.t,x:e.x})});
    (DATA.occ.weekly||[]).forEach(function(e){if(e.dow===date.getDay())out.push({t:e.t,x:e.x})});
    if((DATA.occ.white||[]).indexOf(h.d)>=0)out.push({t:'يوم أبيض ('+arNum(h.d)+' '+h.name+')',x:'من الأيام البيض التي يُستحب صيامها: الثالث عشر والرابع عشر والخامس عشر من الشهر الهجري.'});
  }
  return out;
}
function occDot(date){return occFor(date).length>0}

/* ---------- player ---------- */
var RECITERS={
 sobhi:{n:'إسلام صبحي',s:'https://cdn.mp3quran.net/audio/islam-sobhi/r1/',miss:[37,39,40,45,65]},
 maher:{n:'ماهر المعيقلي',s:'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',miss:[]},
 basit:{n:'عبد الباسط عبد الصمد',s:'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/',miss:[]},
 yasser:{n:'ياسر الدوسري',s:'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',miss:[]},
 afasy:{n:'مشاري راشد العفاسي',s:'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',miss:[]},
 ajmi:{n:'أحمد بن علي العجمي',s:'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/',miss:[]},
 ghamdi:{n:'سعد الغامدي',s:'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/',miss:[]},
 shuraim:{n:'سعود الشريم',s:'https://cdn.mp3quran.net/audio/saud-shuraim/r1/',miss:[]},
 jalil:{n:'خالد الجليل',s:'https://cdn.mp3quran.net/audio/khalid-jalil/r1/',miss:[]},
 ayyub:{n:'محمد أيوب',s:'https://cdn.mp3quran.net/audio/muhammad-ayyub/r2/',miss:[]},
 abkar:{n:'إدريس أبكر',s:'https://cdn.mp3quran.net/audio/idrees-abkar/r1/',miss:[]}
};
var FB_REC='maher';
var PLAY={surah:0,playing:false,audio:null};
function pad3(n){return ('00'+n).slice(-3)}
function surahSrc(n,k){
  k=k||S.reciter||'sobhi';var r=RECITERS[k]||RECITERS.sobhi;
  if(r.miss&&r.miss.indexOf(n)>=0){var f=RECITERS[FB_REC];return {url:f.s+pad3(n)+'.mp3',rec:f.n,fb:true,owner:r.n}}
  return {url:r.s+pad3(n)+'.mp3',rec:r.n,fb:false,owner:r.n};
}
function audioUrl(n){return surahSrc(n).url}
function renderPlayer(){
  var p=$('#player');
  if(!PLAY.surah){p.classList.add('hidden');p.innerHTML='';return}
  p.classList.remove('hidden');
  var su=DATA.quran?DATA.quran.surahs[PLAY.surah-1]:{name:''};
  var src=surahSrc(PLAY.surah);
  p.innerHTML='<button class="ic" id="pPlay">'+ic(PLAY.playing?'pause':'play')+'</button>'+
    '<div class="pinfo"><b>سورة '+esc(su.name)+'</b><span>'+esc(src.rec)+(src.fb?' · صوت بديل':'')+'</span></div>'+
    '<button class="ic" id="pDl" aria-label="تحميل">'+ic('download')+'</button>'+
    '<button class="ic" id="pClose">'+ic('close')+'</button>';
  $('#pPlay').onclick=function(){togglePlay()};
  $('#pDl').onclick=function(){downloadSurah(PLAY.surah)};
  $('#pClose').onclick=function(){stopAudio();PLAY.surah=0;renderPlayer()};
}
function stopAudio(){if(PLAY.audio){PLAY.audio.pause();PLAY.audio=null}PLAY.playing=false}
function togglePlay(){
  if(!PLAY.surah)return;
  if(PLAY.audio&&PLAY.playing){PLAY.audio.pause();PLAY.playing=false;renderPlayer();return}
  if(!PLAY.audio)makeAudio(audioUrl(PLAY.surah));
  PLAY.audio.play().then(function(){PLAY.playing=true;renderPlayer()}).catch(function(){
    toast('اضغط مرة أخرى للتشغيل');PLAY.playing=false;renderPlayer()});
}
function makeAudio(url,onfail){
  PLAY.audio=new Audio(url);
  PLAY.audio.onended=function(){PLAY.playing=false;renderPlayer()};
  PLAY.audio.onerror=function(){
    if(!PLAY.fb&&PLAY.surah){
      PLAY.fb=true;
      var f=surahSrc(PLAY.surah,FB_REC);
      toast('هذه السورة غير متوفرة لهذا القارئ، نشغّلها بصوت '+f.rec);
      makeAudio(f.url);renderPlayer();
      PLAY.audio.play().then(function(){PLAY.playing=true;renderPlayer()}).catch(function(){});
      return;
    }
    toast('تعذر تشغيل التلاوة، تأكد من الاتصال أو حمّلها أولاً');PLAY.playing=false;renderPlayer();
  };
}
function putAudio(url){
  return caches.open('noor-audio-v1').then(function(c){
    return c.match(url).then(function(hit){
      if(hit)return 'cached';
      return fetch(url,{mode:'cors'}).then(function(r){
        if(!r.ok)throw new Error('bad');
        return c.put(url,r).then(function(){return 'saved'});
      });
    });
  });
}
function downloadSurah(n){
  if(!('caches' in window)){toast('المتصفح لا يدعم الحفظ');return}
  var nm=DATA.quran?DATA.quran.surahs[n-1].name:'';
  var src=surahSrc(n);
  toast('جارٍ تحميل سورة '+nm+'…');
  putAudio(src.url).then(function(st){
    if(st==='cached'){toast('سورة '+nm+' محفوظة بالفعل ✓');return}
    toast('تم الحفظ، تعمل بدون نت ✓');markDl();
  }).catch(function(){
    if(!src.fb){
      var f=surahSrc(n,FB_REC);
      return putAudio(f.url).then(function(){markDl();toast('تم الحفظ بصوت '+f.rec+' ✓')});
    }
    toast('تعذر التحميل، جرب مرة أخرى');
  });
}
function dlBar(show,txt,pct){
  var b=document.getElementById('dlbar');
  if(!show){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='dlbar';b.className='dlbar';document.body.appendChild(b);
    b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(70px + env(safe-area-inset-bottom));z-index:80;background:#0d1424;border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:12px 14px;box-shadow:0 12px 30px rgba(0,0,0,.5);font-family:inherit;color:#e8eefc';}
  b.innerHTML='<div class="dlrow"><span>'+esc(txt)+'</span><button class="ic" id="dlstop">'+ic('close')+'</button></div>'+
    '<div class="prog"><i style="width:'+(pct||0)+'%"></i></div>';
  var st=document.getElementById('dlstop');
  if(st)st.onclick=function(){DL.stop=true};
}
var DL={on:false,stop:false,ok:0,skip:0,total:114};
function bulkStart(){
  if(DL.on)return;
  DL.on=true;DL.stop=false;DL.ok=0;DL.skip=0;
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  var n=1;
  function step(){
    if(DL.stop){DL.on=false;dlBar(false);toast('تم إيقاف التحميل · '+DL.ok+' سورة');render();return}
    if(n>DL.total){DL.on=false;dlBar(false);toast('تم تحميل القرآن كامل ✓');markDl();render();return}
    var src=surahSrc(n);
    var done=function(st){
      if(st==='cached')DL.skip++;else DL.ok++;
      dlBar(true,'تحميل سورة '+n+' من 114 · '+DL.ok+' محفوظة',Math.round(n/114*100));
      n++;setTimeout(step,50);
    };
    putAudio(src.url).then(done).catch(function(){
      if(!src.fb){var f=surahSrc(n,FB_REC);putAudio(f.url).then(done).catch(function(){n++;setTimeout(step,50)})}
      else{n++;setTimeout(step,50)}
    });
  }
  step();
}
function markDl(){
  var t=document.getElementById('dlStat');if(!t)return;
  countSaved().then(function(c){
    var e=document.getElementById('dlStat');
    if(e)e.textContent=arNum(c)+' سورة محفوظة على جهازك';
  });
}
function countSaved(){
  if(!('caches' in window))return Promise.resolve(0);
  return caches.open('noor-audio-v1').then(function(c){
    var arr=[];for(var i=1;i<=114;i++)arr.push(c.match(surahSrc(i).url));
    return Promise.all(arr).then(function(r){return r.filter(function(x){return !!x}).length});
  }).catch(function(){return 0});
}
function clearAudio(){
  return caches.delete('noor-audio-v1').then(function(){toast('تم حذف التلاوات المحفوظة');countSaved().then(function(c){var e=document.getElementById('dlStat');if(e)e.textContent=arNum(c)+' سورة محفوظة على جهازك'})});
}

/* ---------- screens ---------- */
function greeting(){var h=new Date().getHours();
  if(h<5)return 'سهرة مباركة';if(h<12)return 'صباح الخير';if(h<17)return 'نهارك طيب';if(h<20)return 'مساء الخير';return 'مساء النور'}
var AYAT=[ [2,255],[3,26],[13,28],[39,53],[2,286],[65,3],[94,5],[2,152],[3,139],[24,35] ];
function ayahOfDay(){
  if(!DATA.ayah||!DATA.ayah.length)return null;
  var list=DATA.ayah.filter(function(x){return x.t.split(/\s+/).length>=6});
  if(!list.length)list=DATA.ayah;
  var d=new Date(),idx=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%list.length;
  var a=list[idx];
  return {t:a.t,r:a.r};
}

route(/^$/,function(v){
  var t=todayTimes(0),np=nextPrayer(),today=new Date(),ay=ayahOfDay();
  setTimeout(fillPermBanner,0);
  var tgt=new Date(today);tgt.setHours(Math.floor(np.time),Math.round((np.time-Math.floor(np.time))*60),0,0);
  if(np.tomorrow)tgt.setDate(tgt.getDate()+1);
  if(!np.tomorrow&&tgt.getTime()<Date.now())tgt.setDate(tgt.getDate()+1);
  var cd=function(){var l=Math.max(0,(tgt.getTime()-Date.now())/1000);var hh=Math.floor(l/3600),mm=Math.floor((l-hh*3600)/60),ss=Math.floor(l-hh*3600-mm*60);
    return (hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss};
  v.innerHTML=
  '<div id="permBanner"></div>'+
  '<div class="nowbar"><div class="nb-clock" id="liveclock">'+clock12(today)+'</div>'+
   '<div class="nb-dates"><div>'+esc(gregText(today))+'</div>'+
   '<div class="nb-h">'+arNum(hijri(today).d)+' '+esc(hijri(today).name)+' '+arNum(hijri(today).y)+' هـ</div></div></div>'+
  '<div class="row" style="margin:8px 2px 12px"><div style="font-size:19px;font-weight:800">'+esc(greeting())+'</div></div>'+
  '<div class="card hero grad"><div class="top"><div><div class="lbl">الصلاة القادمة</div>'+
   '<div class="next">'+np.name+'</div><div class="at">'+fmt12(np.time)+(np.tomorrow?' · غداً':'')+'</div></div>'+
   '<div class="cd" id="cd">'+cd()+'</div></div>'+
   '</div>'+
  '<div id="snHome">'+snDayCard()+'</div>'+
  '<div class="sec-t">آية اليوم<span>آية اليوم</span></div>'+
  (ay?'<div class="card aycard"><div class="aytext">'+esc(ay.t)+'</div>'+
     '<div class="aysrc">'+arEsc(ay.r)+' · المصحف العثماني (التنزيل)</div></div>':'')+
  '<div class="sec-t">مواقيت اليوم والإقامة<span>'+esc(S.city)+'</span></div>'+
  '<div class="card ptmini">'+PNAMES.map(function(p){
     var on=(np.name===p[1]);
     var iq=(p[0]==='sunrise')?'':('<i>الإقامة بعد '+arNum(S.iqama[p[0]]||0)+' د</i>');
     return '<div class="pm'+(on?' on':'')+'"><b>'+p[1]+'</b><span>'+hm(t[p[0]])+'</span>'+iq+'</div>'}).join('')+'</div>'+
  '<div style="height:14px"></div>';
  wRemind();
  var _snH=$('#snHome');if(_snH)bindSn(_snH);
  if(!DATA.sunnah){loadOne('sunnah').then(function(){var h=$('#snHome');if(h){h.innerHTML=snDayCard();bindSn(h)}})}
  var iv=setInterval(function(){var e=$('#cd');if(!e){clearInterval(iv);return}e.textContent=cd();
    var lc=$('#liveclock');if(lc)lc.textContent=clock12(new Date())},1000);
});

route(/^noor$/,function(v){
  var today=new Date(),occ=occFor(today);
  var g1=[['prayer','clock','المواقيت'],['adhan','mosque','الأذان'],['qibla','compass','القبلة'],['calendar','cal','التقويم']];
  var g2=[['tasbih','beads','السبحة'],['adhkar','star','الأذكار'],['duas','dua','الأدعية'],['salawat','heart','الصلاة على النبي']];
  var g3=[['stories/seerah','book','السيرة'],['stories','stories','القصص'],['prophet','card','النبي ﷺ'],['friday','sun','الجمعة']];
  var g4=[['names','moon','أسماء الله'],['hadith','star','الأحاديث'],['fiqh','book','الفقه'],['ramadan','sun','رمضان والعيد']];
  var tg=function(a){return '<div class="tiles">'+a.map(function(x){return '<a class="tile" href="#/'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'</div>'};
  v.innerHTML=
  '<div id="wHome"></div>'+
  (occ.length?occ.map(function(o){
     return '<div class="card" style="margin-bottom:10px"><div style="font-weight:800">'+esc(o.t)+'</div><div class="small muted" style="margin-top:4px">'+esc(o.x)+'</div></div>'}).join('')+
     '<div class="small muted" style="margin:-2px 2px 6px;line-height:1.8;opacity:.8">المصدر: صحيح البخاري وصحيح مسلم في فضل الأيام، ولطائف المعارف لابن رجب</div>':'')+
  '<div id="acHome">'+acHomeCard()+'</div>'+
  '<div id="libHome">'+libHomeCard()+'</div>'+
  '<div id="kidHome">'+kidHomeCard()+'</div>'+
  '<a class="pfban" href="#/prophet"><div class="pfban-t">بطاقة النبي ﷺ</div><div class="pfban-s">النسب والمولد والزوجات والأبناء والغزوات — بمراجعها</div></a>'+
  '<div class="sec-t">الوقت والعبادة<span>مواقيت وأذان وقبلة وتقويم</span></div>'+tg(g1)+
  '<div class="sec-t">الذكر والدعاء<span>سبحة وأذكار وأدعية وصلاة على النبي</span></div>'+tg(g2)+
  '<div class="sec-t">السيرة والقصص<span>سيرة النبي ﷺ وأصحابه والأنبياء</span></div>'+tg(g3)+
  '<div class="sec-t">الأسماء والفقه<span>أسماء الله وأحاديث صحيحة وأحكام</span></div>'+tg(g4)+
  '<a class="pfban" href="#/quiz" style="margin-top:12px"><div class="pfban-t">فكر وجاوب</div><div class="pfban-s">بنك أسئلة دينية يزيد على '+arNum(114)+' ألف سؤال بمراجعها</div></a>'+
  '<div style="height:14px"></div>';
  window.__wardRefresh=function(){wCard($('#wHome'))};wCard($('#wHome'));
  if(!DATA.academy){loadOne('academy').then(function(){var h=$('#acHome');if(h)h.innerHTML=acHomeCard()})}
});

route(/^prayer$/,function(v){
  var t=todayTimes(0),today=new Date(),np=nextPrayer(),cur=new Date().getHours()+new Date().getMinutes()/60;
  v.innerHTML='<div class="sec-t">مواقيت الصلاة<span>'+esc(S.city)+'</span></div>'+
   '<div class="card pt">'+PNAMES.map(function(p){
     var on=(np.name===p[1]);
     return '<div class="r'+(on?' on':'')+'"><span class="nm">'+p[1]+'</span>'+
       (on?'<span class="badge" style="margin-inline-start:8px">القادمة</span>':'')+
       '<span class="tm">'+hm(t[p[0]])+'</span>'+
       (p[0]==='sunrise'?'':'<span class="iq">الإقامة بعد <b>'+arNum(S.iqama[p[0]]||0)+' د</b></span>')+'</div>'}).join('')+'</div>'+
   '<div class="small muted" style="margin:10px 4px 0;line-height:1.8">فاصل الإقامة هنا مدة تحدّدها أنت بعد الأذان، وليس مواقيت إقامة مسجد بعينه. تُضبط من الإعدادات.</div>'+'<div class="card" style="margin-top:12px"><div class="row"><div style="flex:1"><div style="font-weight:700">'+esc((METHODS[S.method]||{}).n||'')+'</div>'+
   '<div class="small muted">طريقة الحساب · '+esc(S.madhab==='hanafi'?'مذهب الحنفي':'الجمهور')+'</div></div>'+
   '<a class="btn" href="#/settings">تعديل</a></div></div>'+
   '<div class="sec-t">ملاحظات</div><div class="card small muted" style="line-height:1.9">'+
   'المواقيت محسوبة على جهازك بدون إنترنت حسب إحداثيات مدينتك. إذا لم تفتح التطبيق وتغيّر المدينة، يستخدم إحداثيات '+esc(S.city)+'.<br>'+
   'يُستحب تقديم الصلاة في أول وقتها، ووقت الفجر يبدأ من أذان الفجر.</div>';
});

route(/^adhan$/,function(v){
  var t=todayTimes(0),np=nextPrayer();
  var rows=PRAYERS.map(function(p){
    var on=(np.name===p[1]);
    return '<div class="r'+(on?' on':'')+'"><span class="nm">'+p[1]+'</span>'+
      '<span class="tm">'+hm(t[p[0]])+'</span>'+
      (p[0]==='sunrise'?'':'<span class="iq">الإقامة بعد <b>'+arNum(S.iqama[p[0]]||0)+' د</b></span>')+
      '<button class="ic" data-play="'+p[0]+'" data-nm="'+esc(p[1])+'" aria-label="تجربة الأذان" style="margin-inline-start:auto">'+ic('play')+'</button></div>'}).join('');
  v.innerHTML='<div class="sec-t">الأذان والإقامة<span>'+esc(S.city)+'</span></div>'+
   '<div class="card pt">'+rows+'</div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:8px">صوت المؤذن</div>'+
     '<div class="chips" id="adCh">'+ADHANS.map(function(x){
       return '<button class="chip'+(S.adhanReciter===x[0]?' on':'')+'" data-a="'+x[0]+'"'+(x[2]?'':' disabled style="opacity:.45"')+'>'+x[1]+(x[2]?'':' · قريبًا')+'</button>'}).join('')+'</div>'+
     '<div class="small muted" style="margin-top:10px">عبد الباسط عبد الصمد: يُضاف عند التأكد من تسجيله.</div></div>'+
   '<div class="card" style="margin-top:12px">'+
     '<div class="row"><div style="flex:1"><div style="font-weight:800">تنبيه قبل الأذان</div>'+
       '<div class="small muted">'+(preMin()>0?('قبل الوقت بـ'+arNum(preMin())+' دقائق: «اقتربت صلاة الظهر»'):'متوقف — فعّله من الإعدادات')+'</div></div><div class="switch'+(preMin()>0?' on':'')+'" id="adPre"></div></div>'+
     '<div class="row" style="margin-top:12px"><div style="flex:1"><div style="font-weight:800">تنبيه دخول الوقت</div>'+
       '<div class="small muted">تنبيه في اللحظة التي يدخل فيها وقت الصلاة</div></div><div class="switch'+(S.notify?' on':'')+'" id="adNotif"></div></div>'+
     '<div class="row" style="margin-top:12px"><div style="flex:1"><div style="font-weight:800">تشغيل الأذان كاملًا</div>'+
       '<div class="small muted">عند دخول الوقت، والتطبيق مفتوح أو في الخلفية</div></div><div class="switch'+(S.adhan?' on':'')+'" id="adSw"></div></div>'+
   '</div>'+
   '<button class="btn primary" id="adNow" style="width:100%;margin-top:12px">'+ic('play')+' تشغيل الأذان الآن</button>'+
   '<div class="sec-t">دعاء بعد الأذان<span>رواه البخاري</span></div>'+
   '<div class="card"><div style="font-family:AmiriQuran,serif;font-size:20px;line-height:2.1;text-align:center">'+
     'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ</div>'+
     '<div class="small muted" style="margin-top:10px;text-align:center">رواه البخاري في كتاب الأذان</div></div>'+
   '<div class="card small muted" style="margin-top:12px;line-height:1.9">الأذان والتنبيهات تعمل والتطبيق مفتوح أو في الخلفية. أما أذان والتطبيق مغلق تمامًا فهو من تطبيق أندرويد بإشعارات، وليس من الموقع.</div>';
  $$('[data-play]',v).forEach(function(b){b.onclick=function(){playAdhan(b.getAttribute('data-nm'),'')}});
  $$('#adCh .chip',v).forEach(function(b){b.onclick=function(){
    var id=b.getAttribute('data-a');var x=ADHANS.filter(function(y){return y[0]===id})[0];
    if(!x||!x[2]){toast('صوت هذا المؤذن يُضاف قريبًا');return}
    S.adhanReciter=id;saveS();render();toast('صوت الأذان: '+x[1])}});
  $('#adPre').onclick=function(){var on=preMin()>0;S.preMin=on?0:(S.preLast||5);S.pre5=(S.preMin>0);saveS();render();toast(S.preMin?('سيُنبّهك قبل الأذان بـ'+arNum(S.preMin)+' دقائق'):'تم إيقاف تنبيه ما قبل الأذان')};
  $('#adNotif').onclick=function(){S.notify=!S.notify;saveS();render()};
  $('#adSw').onclick=function(){S.adhan=!S.adhan;saveS();render();toast(S.adhan?'سيُشغّل الأذان عند دخول الوقت':'تم إيقاف صوت الأذان')};
  $('#adNow').onclick=function(){playAdhan(np.name,fmt12(np.time))};
});

route(/^calendar$/,function(v){
  var state=window.__cal||(window.__cal={y:new Date().getFullYear(),m:new Date().getMonth()});
  var first=new Date(state.y,state.m,1),start=first.getDay();
  var days=new Date(state.y,state.m+1,0).getDate(),prevDays=new Date(state.y,state.m,0).getDate();
  var cells=[];
  for(var i=0;i<start;i++){cells.push({g:prevDays-start+i+1,date:new Date(state.y,state.m-1,prevDays-start+i+1),mut:true})}
  for(var d=1;d<=days;d++){cells.push({g:d,date:new Date(state.y,state.m,d),mut:false})}
  while(cells.length%7)cells.push(null);
  var today=new Date(),isToday=function(d){return d&&d.toDateString()===today.toDateString()};
  var hMonth=hijri(new Date(state.y,state.m,15));
  var monthOcc=(DATA.occ&&DATA.occ.events||[]).filter(function(e){return e.m===hMonth.m});
  var todayOcc=occFor(today);
  v.innerHTML='<div class="sec-t">التقويم<span>'+hMonth.name+' '+arNum(hMonth.y)+' هـ</span></div>'+
   '<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:12px">'+
     '<button class="ic" id="cPrev">'+ic('chevL')+'</button>'+
     '<div style="text-align:center"><div style="font-weight:800">'+GMONTHS[state.m]+' '+arNum(state.y)+'</div>'+
     '<div class="small muted">'+hMonth.name+' '+arNum(hMonth.y)+' هـ</div></div>'+
     '<button class="ic" id="cNext">'+ic('chev')+'</button></div>'+
   '<div class="cal">'+['أحد','إثن','ثلا','أرب','خمي','جمع','سبت'].map(function(d){return '<div class="dow">'+d+'</div>'}).join('')+
     cells.map(function(c){
       if(!c)return '<div></div>';
       var h=hijri(c.date),cl='d'+(c.mut?' mut':'')+(isToday(c.date)?' today':'')+(occDot(c.date)?' occ':'');
       return '<div class="'+cl+'"><b>'+arNum(c.g)+'</b><i>'+arNum(h.d)+'</i></div>'}).join('')+
   '</div></div>'+
   '<div class="sec-t">النهارده</div>'+
   '<div class="card"><div style="font-weight:800">'+esc(gregText(today))+'</div>'+
   '<div class="small muted" style="margin-top:2px">'+esc(hijriText(today))+'</div>'+
   (todayOcc.length?'<div style="margin-top:10px">'+todayOcc.map(function(o){return '<div style="margin-top:8px"><b>'+esc(o.t)+'</b><div class="small muted">'+esc(o.x)+'</div></div>'}).join('')+'</div>':'<div class="small muted" style="margin-top:8px">لا مناسبات خاصة اليوم.</div>')+'</div>'+
   '<div class="sec-t">مناسبات '+hMonth.name+'</div>'+
   (monthOcc.length?'<div class="list">'+monthOcc.map(function(e){
      return '<div class="item"><div class="badge">'+arNum(e.d)+' '+hMonth.name+'</div><div><div class="ttl">'+esc(e.t)+'</div><div class="sub">'+esc(e.x)+'</div></div></div>'}).join('')+'</div>'
     :'<div class="empty">لا مناسبات مسجلة في هذا الشهر.</div>')+
   '<div class="sec-t">المناسبات الأسبوعية</div><div class="list">'+
   (DATA.occ&&DATA.occ.weekly||[]).map(function(e){return '<div class="item"><div><div class="ttl">'+esc(e.t)+'</div><div class="sub">'+esc(e.x)+'</div></div></div>'}).join('')+'</div>';
  $('#cPrev').onclick=function(){state.m--;if(state.m<0){state.m=11;state.y--}render()};
  $('#cNext').onclick=function(){state.m++;if(state.m>11){state.m=0;state.y++}render()};
});

route(/^qibla$/,function(v){
  var bearing=qiblaBearing(S.lat,S.lon),dist=kaabaDistance(S.lat,S.lon);
  v.innerHTML='<div class="sec-t">اتجاه القبلة<span>'+esc(S.city)+'</span></div>'+
   '<div class="card" style="text-align:center;padding:20px 16px">'+
   '<div class="dial"><div class="ring"></div><div class="n">ش</div>'+
     '<div class="needle" id="needle">'+
     '<svg viewBox="0 0 100 100"><polygon points="50,12 58,50 50,88 42,50" fill="url(#g1)"/>'+
     '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c07a"/><stop offset="1" stop-color="#b8862f"/></linearGradient></defs></svg>'+
     '</div><div class="deg" id="degTxt">'+arNum(Math.round(bearing))+'°</div></div>'+
   '<div style="font-size:22px;font-weight:800;margin-top:6px">'+arNum(Math.round(bearing))+'° من الشمال</div>'+
   '<div class="small muted">المسافة إلى الكعبة: '+dist.toLocaleString('ar-EG')+' كم</div>'+
   '<button class="btn primary" id="btnCompass" style="margin-top:16px">'+ic('compass')+' تشغيل البوصلة</button>'+
   '<div class="small muted" id="compassHint" style="margin-top:10px">وجّه أعلى الشاشة ناحية الشمال، ثم اتجه حيث يشير السهم.</div>'+
   '</div>'+
   '<div class="card small muted" style="margin-top:12px;line-height:1.9">القبلة محسوبة من موقعك الحالي إلى الكعبة المشرفة، والدرجة المعروضة من الشمال الحقيقي. بوصلة الهاتف تعتمد غالبًا على الشمال المغناطيسي، والفرق بينهما في مصر نحو أربع إلى خمس درجات، فقد يظهر انحراف بسيط. الأدق أن تتحقق من مسجد قريب أو من اتجاه الشمس.</div>';
  var needle=$('#needle');
  needle.style.transform='rotate('+bearing+'deg)';
  $('#btnCompass').onclick=function(){
    if(!window.DeviceOrientationEvent){toast('جهازك لا يدعم البوصلة');return}
    var start=function(){
      window.addEventListener('deviceorientationabsolute',onOrient,true);
      window.addEventListener('deviceorientation',onOrient,true);
      toast('البوصلة تعمل');
      $('#compassHint').textContent='حرّك الهاتف على شكل ٨ لمعايرة البوصلة، والسهم يشير إلى القبلة.';
    };
    if(typeof DeviceOrientationEvent.requestPermission==='function'){
      DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')start();else toast('لم يتم السماح بالبوصلة')}).catch(function(){toast('لم يتم السماح بالبوصلة')});
    } else start();
  };
  function onOrient(e){
    var heading=e.webkitCompassHeading;
    if(heading==null){if(e.alpha==null)return;heading=360-e.alpha}
    needle.style.transform='rotate('+(bearing-heading)+'deg)';
    $('#degTxt').textContent=arNum(Math.round((bearing-heading+360)%360))+'°';
  }
});
function qiblaBearing(lat,lon){
  var kLat=21.4225,kLon=39.8262;
  var dLon=dtr(kLon-lon);
  var y=Math.sin(dLon),x=Math.cos(dtr(lat))*Math.tan(dtr(kLat))-Math.sin(dtr(lat))*Math.cos(dLon);
  return (rtd(Math.atan2(y,x))+360)%360;
}
function kaabaDistance(lat,lon){
  var R=6371,kLat=21.4225,kLon=39.8262;
  var dLat=dtr(kLat-lat),dLon=dtr(kLon-lon);
  var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(dtr(lat))*Math.cos(dtr(kLat))*Math.sin(dLon/2)*Math.sin(dLon/2);
  return Math.round(2*R*Math.asin(Math.sqrt(a)));
}

route(/^tasbih$/,function(v){
  var st=store.get('tasbih',{n:0,total:0,preset:33,d:0});
  var DH=[['سبحان الله','سُبْحَانَ اللَّهِ'],['الحمد لله','الْحَمْدُ لِلَّهِ'],['الله أكبر','اللَّهُ أَكْبَرُ'],
          ['لا إله إلا الله','لَا إِلَهَ إِلَّا اللَّهُ'],['أستغفر الله','أَسْتَغْفِرُ اللَّهَ'],
          ['لا حول ولا قوة إلا بالله','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ']];
  if(typeof st.d!=='number'||!DH[st.d])st.d=0;
  function draw(){
    v.innerHTML='<div class="sec-t">السبحة الإلكترونية<span>الإجمالي: '+arNum(st.total)+'</span></div>'+
     '<div class="card" style="padding:12px"><div class="chips" id="dhCh">'+DH.map(function(x,i){
        return '<button class="chip'+(st.d===i?' on':'')+'" data-d="'+i+'">'+x[0]+'</button>'}).join('')+'</div></div>'+
     '<div class="counter-wrap"><button class="tap" id="tapBtn"><span class="dh">'+DH[st.d][1]+'</span>'+
       '<span class="num">'+znum(st.n)+'</span><span class="hint">اضغط للتسبيح</span></button>'+
     '<div class="chips">'+[33,99,100,1000,0].map(function(p){
        var lbl=p===0?'غير محدد':arNum(p)+' مرة';
        return '<button class="chip'+(st.preset===p?' on':'')+'" data-p="'+p+'">'+lbl+'</button>'}).join('')+'</div>'+
     '<div class="row" style="gap:10px"><button class="btn" id="reset">'+ic('refresh')+' تصفير</button>'+
     '<button class="btn primary" id="save">'+ic('check')+' تم</button></div>'+
     '<div class="small muted" style="text-align:center">'+DH[st.d][0]+' · العدد محفوظ على جهازك</div></div>'+
     '<div class="sec-t">فضل الذكر<span>من الصحيحين</span></div>'+
     '<div class="card small muted" style="line-height:1.95">'+
       '«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم» · رواه البخاري ومسلم<br><br>'+
       '«من قال سبحان الله وبحمده في يوم مئة مرة حُطّت خطاياه وإن كانت مثل زبد البحر» · رواه البخاري ومسلم<br><br>'+
       '«أحب الكلام إلى الله أربع: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر» · رواه مسلم'+
     '</div>';
    $('#tapBtn').onclick=function(){
      st.n++;st.total++;
      if(st.preset&&st.n>=st.preset){vibrate(60);toast('تم '+arNum(st.preset)+' '+DH[st.d][0]+' ✓');st.n=0}else{vibrate(12)}
      store.set('tasbih',st);draw();
    };
    $$('#dhCh .chip',v).forEach(function(c){c.onclick=function(){st.d=parseInt(c.getAttribute('data-d'),10);store.set('tasbih',st);draw()}});
    $$('.chip[data-p]',v).forEach(function(c){c.onclick=function(){st.preset=parseInt(c.getAttribute('data-p'),10);store.set('tasbih',st);draw()}});
    $('#reset').onclick=function(){st.n=0;store.set('tasbih',st);draw()};
    $('#save').onclick=function(){toast('تم حفظ العدد: '+st.total);go('#/')};
  }
  draw();
});

route(/^salawat$/,function(v){
  var st=store.get('salawat',{n:0,total:0,target:100});
  function draw(){
    var left=Math.max(0,st.target-st.n),pct=Math.min(100,Math.round(st.n/st.target*100));
    v.innerHTML='<div class="sec-t">الصلاة على النبي<span>الإجمالي: '+arNum(st.total)+'</span></div>'+
     '<div class="card" style="text-align:center"><div style="font-family:AmiriQuran,serif;font-size:21px;line-height:2.2">'+
       'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ</div>'+
       '<div class="small muted" style="margin-top:10px">الصيغة الإبراهيمية · رواه البخاري ومسلم</div></div>'+
     '<div class="card" style="margin-top:12px;text-align:center"><div style="font-family:AmiriQuran,serif;font-size:22px;line-height:2">اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ</div>'+
       '<div class="small muted" style="margin-top:8px">صيغة مختصرة تُقال في أي وقت</div></div>'+
     '<div class="prog" style="margin-top:16px"><i style="width:'+pct+'%"></i></div>'+
     '<div class="small muted" style="text-align:center;margin-top:6px">'+znum(st.n)+' من '+arNum(st.target)+' · باقي '+arNum(left)+'</div>'+
     '<div class="counter-wrap"><button class="tap" id="tapBtn"><span class="num">'+znum(st.n)+'</span><span class="hint">اضغط للصلاة على النبي</span></button>'+
     '<div class="chips">'+[10,100,1000].map(function(t){
        return '<button class="chip'+(st.target===t?' on':'')+'" data-t="'+t+'">'+arNum(t)+' مرة</button>'}).join('')+'</div>'+
     '<div class="row" style="gap:10px"><button class="btn" id="reset">'+ic('refresh')+' تصفير</button>'+
     '<button class="btn primary" id="done">'+ic('check')+' تم</button></div></div>'+
     '<div class="sec-t">فضلها<span>بدرجاتها</span></div>'+
     '<div class="card small muted" style="line-height:1.95">'+
       '«من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا» · رواه مسلم<br><br>'+
       '«أولى الناس بي يوم القيامة أكثرهم عليّ صلاةً» · رواه الترمذي وقال: حسن<br><br>'+
       '«أكثروا من الصلاة عليّ يوم الجمعة، فإن صلاتكم معروضة عليّ» · رواه أبو داود، وحسّنه بعض أهل العلم'+
     '</div>';
    $('#tapBtn').onclick=function(){
      st.n++;st.total++;
      if(st.n>=st.target){vibrate(60);toast('تمّت '+arNum(st.target)+' ✓');st.n=0}else{vibrate(12)}
      store.set('salawat',st);draw();
    };
    $$('.chip[data-t]',v).forEach(function(c){c.onclick=function(){st.target=parseInt(c.getAttribute('data-t'),10);st.n=0;store.set('salawat',st);draw()}});
    $('#reset').onclick=function(){st.n=0;store.set('salawat',st);draw()};
    $('#done').onclick=function(){toast('الإجمالي: '+arNum(st.total));go('#/')};
  }
  draw();
});

/* ---------- adhkar ---------- */
route(/^adhkar$/,function(v){
  if(!DATA.adhkar){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  v.innerHTML='<div class="sec-t">أذكار المسلم<span>'+arNum(DATA.adhkar.groups.reduce(function(a,g){return a+g.cats.length},0))+' باباً</span></div>'+
   DATA.adhkar.groups.map(function(g){
     return '<div class="sec-t" style="margin-top:18px">'+esc(g.title)+'</div><div class="list">'+
       g.cats.map(function(c){
         var p=adhkarProg(c.id);
         var done=p.i>=c.items.length;
         return '<a class="item" href="#/adhkar/'+c.id+'"><div style="flex:1"><div class="ttl">'+esc(c.title)+'</div>'+
           '<div class="sub">'+arNum(c.items.length)+' ذكراً'+(done?' · تم ✓':'')+'</div></div>'+
           '<div class="end">'+ic('chev')+'</div></a>'}).join('')+'</div>';
   }).join('')+
   '<div class="card small muted" style="margin-top:18px;line-height:1.9">الأذكار من كتاب «حصن المسلم» للشيخ سعيد بن علي بن وهف القحطاني، ومخرجاته إلى الصحيحين وغيرهما.</div>';
});
function adhkarProg(id){
  var all=store.get('adhkarProg',{});
  var p=all[id]||{i:0,n:0,d:''};
  var today=new Date().toDateString();
  if(p.d!==today){p={i:0,n:0,d:today}}
  return p;
}
function setAdhkarProg(id,p){var all=store.get('adhkarProg',{});all[id]=p;store.set('adhkarProg',all)}
function findCat(id){
  if(!DATA.adhkar)return null;
  for(var i=0;i<DATA.adhkar.groups.length;i++){
    var g=DATA.adhkar.groups[i];
    for(var j=0;j<g.cats.length;j++)if(g.cats[j].id===id)return g.cats[j];
  }
  return null;
}
route(/^adhkar\/(.+)$/,function(v,m){
  var cat=findCat(m[1]);
  if(!cat){v.innerHTML='<div class="empty">الباب غير موجود</div>';return}
  var p=adhkarProg(cat.id);
  function draw(){
    if(p.i>=cat.items.length){
      v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' رجوع للأذكار</a>'+
        '<div class="card" style="text-align:center;padding:34px 18px"><div style="font-size:40px">🤍</div>'+
        '<div style="font-weight:800;font-size:19px;margin-top:10px">تمّت أذكار '+esc(cat.title)+'</div>'+
        '<div class="small muted" style="margin-top:6px">تقبّل الله منك</div>'+
        '<button class="btn primary" id="again" style="margin-top:18px">إعادة من البداية</button></div>';
      $('#again').onclick=function(){p={i:0,n:0,d:new Date().toDateString()};setAdhkarProg(cat.id,p);draw()};
      return;
    }
    var it=cat.items[p.i],target=it.c||1,left=Math.max(0,target-p.n);
    v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' '+esc(cat.title)+'</a>'+
     '<div class="prog"><i style="width:'+Math.round(p.i/cat.items.length*100)+'%"></i></div>'+
     '<div class="small muted" style="text-align:center">'+arNum(p.i+1)+' من '+arNum(cat.items.length)+' · التكرار: '+arNum(target)+'</div>'+
     '<div class="card" style="margin-top:12px"><div class="dhikr">'+esc(it.t)+'</div>'+(it.r?'<div class="dhikr-src">'+arEsc(it.r)+'</div>':'')+'</div>'+
     '<div class="dhikr-count"><button class="big-count'+(left===0?' done':'')+'" id="cnt">'+arNum(left)+'</button>'+
     '<div class="small muted">اضغط للعدّ</div></div>'+
     '<div class="row" style="gap:10px;margin-top:16px;justify-content:center">'+
       '<button class="btn" id="skip">تخطّي</button><button class="btn" id="prev">'+ic('prev')+' السابق</button></div>';
    $('#cnt').onclick=function(){
      p.n++;
      if(p.n>=target){vibrate(50);p.i++;p.n=0;setAdhkarProg(cat.id,p);
        if(p.i<cat.items.length)toast('الذكر التالي');draw();return}
      setAdhkarProg(cat.id,p);draw();
    };
    $('#skip').onclick=function(){p.i++;p.n=0;setAdhkarProg(cat.id,p);draw()};
    $('#prev').onclick=function(){if(p.i>0){p.i--;p.n=0;setAdhkarProg(cat.id,p);draw()}};
  }
  draw();
});

/* ---------- quran ---------- */
route(/^quran$/,function(v){
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var q=window.__qsearch||'';
  function list(){
    var arr=DATA.quran.surahs.filter(function(s){
      if(!q)return true;
      return s.name.indexOf(q)>=0||String(s.n)===q||String(s.n)===q.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)});
    });
    return arr.map(function(s){
      return '<a class="item" href="#/quran/'+s.n+'"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(s.n)+'</div>'+
        '<div style="flex:1"><div class="ttl">سورة '+esc(s.name)+'</div><div class="sub">'+s.type+' · '+ayahLabel(s.count)+'</div></div>'+
        '<div class="end">'+ic('chev')+'</div></a>'}).join('')||('<div class="empty">لا توجد سورة بهذا الاسم'+(q?'<div style="margin-top:14px"><button class="btn primary" id="qs2">ابحث في نص القرآن عن «'+esc(q)+'»</button></div>':'')+'</div>');
  }
  v.innerHTML='<div id="wQ"></div><div class="sec-t">القرآن الكريم<span>'+arNum(114)+' سورة</span></div>'+
   '<input class="search" id="qsearch" placeholder="ابحث باسم السورة أو رقمها" value="'+esc(q)+'">'+
   '<div class="chips" style="margin-top:12px"><button class="chip" id="btnQText">'+ic('search')+' بحث في الآيات</button>'+
   '<button class="chip" id="btnReciter">'+ic('play')+' '+esc((RECITERS[S.reciter]||{}).n||'')+'</button>'+
   '<button class="chip" id="btnBulk">'+ic('download')+' تحميل القرآن كامل</button>'+
   '<button class="chip" id="btnLast">متابعة القراءة</button></div>'+
   '<div class="small muted" id="dlStat" style="margin-top:8px;text-align:center">جارٍ حساب المحفوظ…</div>'+
   '<div class="small muted" style="margin-top:10px;line-height:1.8;text-align:center;opacity:.8">النص بالرسم العثماني (رواية حفص عن عاصم) من مشروع تنزيل، مع تبسيط علامات الوقف للقراءة المتصلة.</div>'+
   '<div class="list" id="qlist" style="margin-top:14px">'+list()+'</div>';
  window.__wardRefresh=function(){wCard($('#wQ'))};wCard($('#wQ'));
  $('#qsearch').oninput=function(e){q=e.target.value;window.__qsearch=q;$('#qlist').innerHTML=list()};
  $('#btnQText').onclick=function(){window.__qtextq='';go('#/quran/search')};
  $('#qlist').onclick=function(e){var t=e.target.closest?e.target.closest('#qs2'):null;
    if(t){window.__qtextq=$('#qsearch').value.replace(/^\s+|\s+$/g,'');go('#/quran/search')}};
  $('#btnReciter').onclick=function(){
    sheet('<h3>اختر القارئ</h3><div class="list">'+Object.keys(RECITERS).map(function(k){
      return '<button class="item" data-r="'+k+'" style="width:100%;text-align:right"><div style="flex:1"><div class="ttl">'+esc(RECITERS[k].n)+'</div>'+
        '<div class="sub">'+(k==='sobhi'?'بعض السور غير متوفرة لهذا القارئ':'تلاوة كاملة')+'</div></div>'+
        (S.reciter===k?'<span class="badge">مختار</span>':'')+'</button>'}).join('')+'</div>');
    $$('#sheet .item').forEach(function(b){b.onclick=function(){S.reciter=b.getAttribute('data-r');saveS();closeSheet();render();toast('تم اختيار '+RECITERS[S.reciter].n)}});
  };
  $('#btnBulk').onclick=function(){
    sheet('<h3>تحميل القرآن كامل</h3><div class="small muted" style="line-height:1.9">سيتم حفظ ١١٤ سورة بصوت '+esc((RECITERS[S.reciter]||{}).n||'')+' على جهازك لتعمل بدون إنترنت. المساحة المطلوبة قد تصل إلى ٣٠٠ ميجابايت، حسب القارئ. يمكنك إيقاف التحميل في أي وقت وإكماله لاحقاً.</div>'+
     '<button class="btn primary" id="bulkGo" style="width:100%;margin-top:14px">ابدأ التحميل</button>');
    $('#bulkGo').onclick=function(){closeSheet();bulkStart()};
  };
  countSaved().then(function(c){var e=document.getElementById('dlStat');if(e)e.textContent=arNum(c)+' سورة محفوظة على جهازك'});
  $('#btnLast').onclick=function(){
    var mk=store.get('quranMark',null);
    if(mk&&mk.n)go('#/quran/'+mk.n);else go('#/quran/'+store.get('lastSurah',1));
  };
  (function(){
    var mk=store.get('quranMark',null);
    if(!mk||!mk.n||!DATA.quran)return;
    var su=DATA.quran.surahs[mk.n-1];
    if(!su)return;
    var card=document.createElement('a');
    card.className='card';card.href='#/quran/'+mk.n;card.style.cssText='display:flex;align-items:center;gap:12px;margin-top:12px;padding:14px 16px';
    card.innerHTML='<div style="flex:1"><div style="font-weight:800">متابعة القراءة</div>'+
      '<div class="small muted">سورة '+esc(su.name)+' · الآية '+mk.i+'</div></div><div class="end">'+ic('chev')+'</div>';
    var anchor=document.getElementById('dlStat');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(card,anchor.nextSibling);
  })();
});
route(/^quran\/(\d+)(?:\/(\d+))?$/,function(v,m){
  var n=parseInt(m[1],10);
  var ai=m[2]?parseInt(m[2],10):0;
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var s=DATA.quran.surahs[n-1];
  if(!s){v.innerHTML='<div class="empty">السورة غير موجودة</div>';return}
  store.set('lastSurah',n);
  PLAY.surah=n;
  v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' فهرس السور</a>'+
   '<div class="card" style="text-align:center;margin-bottom:10px"><div style="font-size:19px;font-weight:800">سورة '+esc(s.name)+'</div>'+
   '<div class="small muted">'+s.type+' · '+ayahLabel(s.count)+'</div></div>'+
   '<div class="row" style="gap:8px;margin-bottom:14px"><button class="btn" id="tfTog" style="flex:1">'+(S.tafsirOn?'إخفاء التفسير':'إظهار التفسير')+'</button></div>'+
   (n!==1&&n!==9?'<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>':'')+
   '<div id="ayat">'+s.ayat.map(function(a,i){
     return '<div class="ayah" data-i="'+(i+1)+'">'+esc(a)+'<span class="no">'+arNum(i+1)+'</span>'+
       '<button class="ay-cp" data-i="'+(i+1)+'" aria-label="نسخ الآية">'+ic('share')+'</button></div>'}).join('')+'</div>'+
   (n===114?'<div class="sec-t">دعاء ختم القرآن<span>عند إتمام المصحف</span></div>'+
     '<div class="card"><div class="dhikr">اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ.</div>'+
     '<div class="dhikr-src">دعاء متداول في ختم القرآن، وليس حديثًا مرفوعًا إلى النبي ﷺ بلفظه. واقرأ بعده: «سبحان ربك رب العزة عما يصفون، وسلام على المرسلين، والحمد لله رب العالمين» (الصافات: ١٨٠-١٨٢).</div></div>':'')+
   (surahSrc(n).fb?'<div class="card small muted" style="margin-top:0;margin-bottom:14px">تلاوة هذه السورة غير متوفرة بصوت '+esc(surahSrc(n).owner)+'، وتُشغّل تلقائياً بصوت '+esc(surahSrc(n).rec)+'.</div>':'')+
   '<div class="card small muted" style="margin-top:14px;line-height:1.9">اضغط على أي آية يظهر تفسيرها الميسر، ومن هناك تقدر تحفظ موضعك أو تشارك الآية كصورة. وزر المشاركة الصغير ينسخ الآية مع اسمها ورقمها. النص برواية حفص عن عاصم (الرسم العثماني) من مشروع تنزيل، والتلاوة من mp3quran وتُحفظ على جهازك عند التحميل لتعمل بدون إنترنت.</div>';
  renderPlayer();
  var mk=store.get('quranMark',null);
  $$('#ayat .ayah').forEach(function(el){
    var i=parseInt(el.getAttribute('data-i'),10);
    if(mk&&mk.n===n&&mk.i===i)el.classList.add('mk');
    el.onclick=function(e){
      if(e.target.closest&&(e.target.closest('.ay-cp')||e.target.closest('.tfbox')))return;
      tafsirSheet(n,i);
    };
  });
  $$('#ayat .ay-cp').forEach(function(b){
    b.onclick=function(e){
      e.stopPropagation();
      var i=parseInt(b.getAttribute('data-i'),10),txt=s.ayat[i-1]||'';
      var full='"'+txt+'"\n(سورة '+s.name+' · آية '+i+')';
      try{
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(full).then(function(){toast('تم نسخ الآية')},function(){toast('تعذر النسخ')})}
        else{var ta=document.createElement('textarea');ta.value=full;document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);toast('تم نسخ الآية')}
      }catch(err){toast('تعذر النسخ')}
    };
  });
  var tt=$('#tfTog');
  if(tt)tt.onclick=function(){
    S.tafsirOn=!S.tafsirOn;saveS();
    tt.textContent=S.tafsirOn?'إخفاء التفسير':'إظهار التفسير';
    if(S.tafsirOn)tfInline(n);
    else $$('#ayat .tfbox').forEach(function(x){x.parentNode.removeChild(x)});
  };
  if(S.tafsirOn)tfInline(n);
  wObserve(n);
  if(ai){
    var hit=document.querySelector('#ayat .ayah[data-i="'+ai+'"]');
    if(hit){hit.classList.add('hit');
      setTimeout(function(){try{hit.scrollIntoView({block:'center',behavior:'smooth'})}catch(e3){}},150);
      setTimeout(function(){hit.classList.remove('hit')},2800)}
  }else if(mk&&mk.n===n){
    var tgt=document.querySelector('#ayat .ayah[data-i="'+mk.i+'"]');
    if(tgt)setTimeout(function(){try{tgt.scrollIntoView({block:'center',behavior:'smooth'})}catch(e2){}},120);
  }
});

/* ---------- بحث في نص القرآن ---------- */
var QTEXT=null,qtCbs=[],qtTried=false;
var QMAP={'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ٲ':'ا','ٳ':'ا','ى':'ي','ة':'ه','ؤ':'و','ئ':'ي','ء':'','ک':'ك','ی':'ي'};
function qSkip(code){
  return code===0xfeff||code===0x640||
    (code>=0x610&&code<=0x61a)||(code>=0x64b&&code<=0x65f)||(code>=0x6d6&&code<=0x6ed)||
    (code>=0x8d3&&code<=0x8ff)||code===0x6dd||code===0x6e5||code===0x6e6;
}
function qNorm(s){
  var out='',i,c,code;s=String(s||'');
  for(i=0;i<s.length;i++){
    code=s.charCodeAt(i);
    if(qSkip(code))continue;
    c=s.charAt(i);
    out+=(QMAP[c]!==undefined?QMAP[c]:c);
  }
  return out.replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');
}
function qNormMap(s,sup){
  var out='',m=[],i,c,code,rep;
  for(i=0;i<s.length;i++){
    code=s.charCodeAt(i);
    if(code===0x670){if(sup){out+='ا';m.push(i)}continue}
    if(qSkip(code))continue;
    c=s.charAt(i);
    rep=(QMAP[c]!==undefined?QMAP[c]:c);
    if(!rep)continue;
    out+=rep;m.push(i);
  }
  return {t:out,m:m};
}
function qLoad(cb){
  if(QTEXT){if(cb)cb(QTEXT);return}
  if(cb)qtCbs.push(cb);
  if(qtTried)return;
  qtTried=true;
  function done(arr){
    QTEXT=arr;
    var c=qtCbs.slice(),i;qtCbs=[];
    for(i=0;i<c.length;i++){try{c[i](arr)}catch(e){}}
  }
  fetch('qtext.json?v='+APPVER).then(function(r){if(!r||!r.ok)throw 0;return r.json()}).then(function(j){
    if(!j||!j.a||j.a.length!==6236)throw 0;
    done(j.a);
  }).catch(function(){
    if(!DATA.quran){done(null);return}
    var out=[],i,k,s,t;
    for(i=0;i<DATA.quran.surahs.length;i++){
      s=DATA.quran.surahs[i];
      for(k=0;k<s.ayat.length;k++){t=qNorm(s.ayat[k]);out.push(t+' | '+t.replace(/وة(?=\s|$)/g,'اة'))}
    }
    done(out);
  });
}
function qFind(q){
  var nq=qNorm(q),res=[],i,h,k,ok,ws;
  if(!nq||!QTEXT)return res;
  for(i=0;i<QTEXT.length;i++){h=QTEXT[i];if(h&&h.indexOf(nq)>=0){res.push(i);if(res.length>=400)break}}
  if(!res.length&&nq.indexOf(' ')>0){
    ws=nq.split(' ');
    for(i=0;i<QTEXT.length;i++){
      h=QTEXT[i];if(!h)continue;ok=true;
      for(k=0;k<ws.length;k++){if(h.indexOf(ws[k])<0){ok=false;break}}
      if(ok){res.push(i);if(res.length>=400)break}
    }
  }
  return res;
}
function qCoord(g){
  var i,s,n=0;
  if(!DATA.quran)return {n:1,i:1};
  for(i=0;i<DATA.quran.surahs.length;i++){
    s=DATA.quran.surahs[i];
    if(g<n+s.ayat.length)return {n:s.n||(i+1),i:g-n+1};
    n+=s.ayat.length;
  }
  return {n:1,i:1};
}
function qHi(txt,nq){
  if(!nq)return esc(txt);
  var ranges=[],i,s0,s1,out='',from=0;
  function collect(str,map){
    var p=0,j,a,b;
    while((j=str.indexOf(nq,p))>=0){
      a=map[j];b=map[j+nq.length-1];
      if(a==null||b==null)break;
      ranges.push([a,b]);p=j+nq.length;
    }
  }
  for(i=0;i<2&&!ranges.length;i++){
    var nm=qNormMap(txt,i===1);
    collect(nm.t,nm.m);
    if(!ranges.length)collect(nm.t.replace(/وه(?=\s|$)/g,'اه'),nm.m);
  }
  if(!ranges.length)return esc(txt);
  for(i=0;i<ranges.length;i++){
    s0=ranges[i][0];s1=ranges[i][1];
    if(s0<from)continue;
    out+=esc(txt.slice(from,s0))+'<mark>'+esc(txt.slice(s0,s1+1))+'</mark>';
    from=s1+1;
  }
  return out+esc(txt.slice(from));
}
route(/^quran\/search$/,function(v){
  var startQ=window.__qtextq||'';
  v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a>'+
   '<div class="sec-t">بحث في نص القرآن<span>'+arNum(6236)+' آية</span></div>'+
   '<input class="search" id="qts" placeholder="اكتب كلمة أو جزء آية…" value="'+esc(startQ)+'" autocomplete="off" autocorrect="off" spellcheck="false">'+
   '<div class="chips" style="margin-top:10px"><button class="chip" id="qtc1">الصلاة</button><button class="chip" id="qtc2">قل هو الله أحد</button><button class="chip" id="qtc3">الرحمن</button></div>'+
   '<div class="small muted" id="qtsStat" style="text-align:center;margin-top:14px"></div>'+
   '<div class="list" id="qtsList" style="margin-top:10px"></div>';
  var inp=$('#qts'),stat=$('#qtsStat'),list=$('#qtsList'),tmr=null;
  function note(t){stat.textContent=t;list.innerHTML=''}
  function run(){
    var qv=inp.value.replace(/^\s+|\s+$/g,'');
    window.__qtextq=qv;
    if(!QTEXT){note('جارٍ تحضير الفهرس…');return}
    if(!qNorm(qv)){note('اكتب كلمة أو جزء آية للبحث في '+arNum(6236)+' آية');return}
    var hits=qFind(qv),nq=qNorm(qv),html='',i,c,s,txt,lim;
    if(!hits.length){note('مفيش آية فيها «'+qv+'»');return}
    lim=Math.min(hits.length,120);
    stat.textContent=arNum(hits.length)+(hits.length>=400?'+':'')+' آية فيها «'+qv+'»';
    for(i=0;i<lim;i++){
      c=qCoord(hits[i]);
      s=DATA.quran?DATA.quran.surahs[c.n-1]:null;
      txt=s?(s.ayat[c.i-1]||''):'';
      html+='<a class="item qres" href="#/quran/'+c.n+'/'+c.i+'"><div style="flex:1;min-width:0">'+
        '<div class="qres-h">سورة '+esc(s?s.name:'')+' · آية '+arNum(c.i)+'</div>'+
        '<div class="qres-t">'+qHi(txt,nq)+'</div></div></a>';
    }
    if(hits.length>lim)html+='<div class="small muted" style="text-align:center;margin-top:10px">بتظهر أول '+arNum(lim)+' نتيجة — قرّب بحثك أكتر.</div>';
    list.innerHTML=html;
  }
  inp.oninput=function(){clearTimeout(tmr);tmr=setTimeout(run,220)};
  inp.onkeydown=function(e){if(e.key==='Enter'){clearTimeout(tmr);run();try{inp.blur()}catch(e2){}}};
  function chip(id,val){var b=$(id);if(b)b.onclick=function(){inp.value=val;run()}}
  chip('#qtc1','الصلاة');chip('#qtc2','قل هو الله أحد');chip('#qtc3','الرحمن');
  if(!QTEXT){note('جارٍ تحضير الفهرس…');qLoad(function(){if(document.getElementById('qts'))run()})}
  else run();
});

/* ---------- stories ---------- */
var CATIMG={prophets:'prophets.jpg',miracles:'miracles.jpg',sahaba:'sahaba.jpg',sahabiyat:'sahabiyat.jpg',
  mothers:'mothers.jpg',quranic:'quranic.jpg',stories:'stories.jpg'};
route(/^prophet$/,function(v){
  var P=DATA.prophet;
  if(!P){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var _se=DATA.stories?(DATA.stories.cats.filter(function(c){return c.id==='seerah'})[0]||{items:[]}):{items:[]};
  v.innerHTML='<a class="pfban" href="#/stories/seerah" style="margin-bottom:12px"><div class="pfban-t">السيرة النبوية كاملة</div>'+
   '<div class="pfban-s">'+arNum(_se.items.length)+' فصلًا مرتبة على سني البعثة والهجرة — من المولد إلى الوفاة، بأجزاء مرقّمة</div></a>'+
   '<div class="card hero grad" style="margin-bottom:12px"><div class="lbl">تعريف بالنبي ﷺ</div>'+
   '<div class="next" style="font-size:27px">محمد ﷺ</div>'+
   '<div class="at">رسول الله إلى الناس كافة</div>'+
   '<div class="chips" style="margin-top:14px">'+P.chips.map(function(c){return '<span class="chip on" style="pointer-events:none">'+esc(c)+'</span>'}).join('')+'</div></div>'+
   '<div class="small muted" style="margin:0 2px 12px;line-height:1.85">'+esc(P.s)+'</div>'+
   P.secs.map(function(sec){
     return '<div class="sec-t">'+esc(sec.t)+'</div>'+
      '<div class="card" style="margin-bottom:10px">'+sec.f.map(function(f){
        return '<div class="pf"><div class="pfk">'+esc(f.k)+'</div><div class="pfv">'+esc(f.v)+'</div>'+
        (f.n?'<div class="pfn">'+esc(f.n)+'</div>':'')+'</div>'}).join('')+
        (sec.src?'<div class="small muted" style="margin-top:12px;opacity:.75;line-height:1.8">المصدر: '+arEsc(sec.src)+'</div>':'')+
      '</div>'}).join('')+
   '<div class="card" style="text-align:center;font-weight:800;margin-top:4px">اللهم صلِّ وسلِّم على نبينا محمد ﷺ</div>'+
   '<div class="own">© علي خلف — جميع الحقوق محفوظة</div><div style="height:96px"></div>';
});

route(/^stories$/,function(v){
  if(!DATA.stories){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  v.innerHTML=
   '<div class="sec-t">الأقسام<span>'+arNum(DATA.stories.cats.reduce(function(a,c){return a+c.items.length},0))+' قصة</span></div>'+
   '<div class="list">'+DATA.stories.cats.map(function(c){
     return '<a class="item" href="#/stories/'+c.id+'"><img class="thumb" loading="lazy" decoding="async" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
       '<div style="flex:1"><div class="ttl">'+esc(c.t)+'</div><div class="sub">'+esc(c.d)+'</div></div>'+
       '<div class="end"><span class="badge">'+arNum(c.items.length)+'</span></div></a>'}).join('')+'</div>'+
   '<div class="card small muted" style="margin-top:16px;line-height:1.9">القصص مجموعة من القرآن الكريم وكتب الحديث والسيرة المعتمدة، والصورة رمزية تعبيرية لا تُظهر الأنبياء ولا الصحابة.</div>';
});
function findStoryCat(id){return (DATA.stories?DATA.stories.cats:[]).filter(function(c){return c.id===id})[0]}
route(/^stories\/([a-z]+)$/,function(v,m){
  var c=findStoryCat(m[1]);
  if(!c){v.innerHTML=nf('القسم غير موجود');return}
  v.innerHTML='<a class="back" href="#/stories">'+ic('chevL')+' كل الأقسام</a>'+
   '<div class="card" style="padding:0;overflow:hidden;margin-bottom:14px"><img class="hero-img" loading="lazy" decoding="async" style="height:130px;border:0;border-radius:0;margin:0" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
   '<div style="padding:14px 16px"><div style="font-weight:800;font-size:17px">'+esc(c.t)+'</div><div class="small muted">'+esc(c.d)+'</div></div></div>'+
   '<div class="list">'+c.items.map(function(it){
     return '<a class="item" href="#/stories/'+c.id+'/'+it.id+'"><div style="flex:1"><div class="ttl">'+esc(it.t)+'</div>'+
       '<div class="sub">'+esc(it.s||'')+'</div></div><div class="end">'+((it.ch&&it.ch.length)?'<span class="badge">'+arNum(it.ch.length)+' أجزاء</span>':ic('chevL'))+'</div></a>'}).join('')+'</div>';
});
function nf(m){return '<div class="empty">'+(DATA.stories?m:'جارٍ التحميل…')+'</div>'}
function wc(a){var t=Array.isArray(a)?a.join(' '):(a||'');return t.split(/\s+/).filter(function(x){return x}).length}
function wnote(it){return (it&&it.w)?'<div class="wbox">'+esc(it.w)+'</div>':''}
function storyProgAll(){return store.get('storyProg',{})}
function storyProg(key){var all=storyProgAll();return all[key]||{c:0}}
function setStoryProg(key,i){var all=storyProgAll();all[key]={c:i,ts:Date.now()};store.set('storyProg',all)}
function findStory(cat,id){var c=findStoryCat(cat);if(!c)return null;return c.items.filter(function(x){return x.id===id})[0]||null}

route(/^stories\/([a-z]+)\/([^\/]+)\/(\d+)$/,function(v,m){
  var c=findStoryCat(m[1]),it=findStory(m[1],m[2]);
  if(!c||!it||!it.ch){v.innerHTML=nf('غير موجود');return}
  var i=parseInt(m[3],10);
  if(i<0)i=0; if(i>=it.ch.length)i=it.ch.length-1;
  setStoryProg(c.id+'/'+it.id,i);
  var ch=it.ch[i];
  v.innerHTML='<a class="back" href="#/stories/'+c.id+'/'+it.id+'">'+ic('chevL')+' '+esc(it.t)+'</a>'+
   '<div class="small muted" style="display:flex;justify-content:space-between;margin-bottom:6px"><span>الجزء '+arNum(i+1)+' من '+arNum(it.ch.length)+'</span><span>'+esc(ch.t)+'</span></div>'+
   '<div class="prog"><i style="width:'+Math.round((i+1)/it.ch.length*100)+'%"></i></div>'+(i===0?wnote(it):'')+
   '<h2 style="font-size:22px;margin:16px 0 4px;line-height:1.5">'+esc(ch.t)+'</h2>'+
   (ch.p||[]).map(function(p){return '<p class="para">'+esc(p)+'</p>'}).join('')+
   (ch.v||[]).map(function(x){return '<div class="vblock"><div class="vt">'+esc(x.t)+'</div><div class="vr">'+arEsc(x.r)+'</div></div>'}).join('')+
   '<div class="sec-t">أجزاء القصة</div><div class="chips">'+it.ch.map(function(x,k){return '<a class="chip'+(k===i?' on':'')+'" href="#/stories/'+c.id+'/'+it.id+'/'+k+'">'+arNum(k+1)+'</a>'}).join('')+'</div>'+
   '<div class="row" style="gap:10px;margin-top:18px">'+
     (i>0?'<button class="btn" id="chPrev" style="flex:1">'+ic('prev')+' السابق</button>':'')+
     (i<it.ch.length-1?'<button class="btn primary" id="chNext" style="flex:1">الجزء التالي '+ic('chevL')+'</button>':'<button class="btn primary" id="chEnd" style="flex:1">تمّت القصة</button>')+
   '</div>'+
   '<div class="small muted" style="margin-top:18px;line-height:1.8">المصدر: '+arEsc(it.src||'')+'</div>'+
   '<div style="height:96px"></div>';
  if($('#chPrev'))$('#chPrev').onclick=function(){go('#/stories/'+c.id+'/'+it.id+'/'+(i-1))};
  if($('#chNext'))$('#chNext').onclick=function(){go('#/stories/'+c.id+'/'+it.id+'/'+(i+1))};
  if($('#chEnd'))$('#chEnd').onclick=function(){toast('تمّت القصة كاملة');go('#/stories/'+c.id+'/'+it.id)};
});

function seeMore(it){
  if(!it||!it.see||!it.see.length)return '';
  var links=it.see.map(function(k){
    var p=k.split('/'),c=findStoryCat(p[0]); if(!c)return '';
    var x=c.items.filter(function(y){return y.id===p[1]})[0]; if(!x)return '';
    return '<a class="item" href="#/stories/'+c.id+'/'+x.id+'"><div style="flex:1"><div class="ttl">'+esc(x.t)+'</div><div class="sub">'+esc(c.t)+'</div></div><div class="end">'+ic('chev')+'</div></a>';
  }).join('');
  if(!links)return '';
  return '<div class="sec-t">شوف كمان</div><div class="list">'+links+'</div>';
}

route(/^stories\/([a-z]+)\/(.+)$/,function(v,m){
  var c=findStoryCat(m[1]);if(!c){v.innerHTML=nf('غير موجود');return}
  var it=c.items.filter(function(x){return x.id===m[2]})[0];
  if(!it){v.innerHTML=nf('غير موجود');return}
  if(it.ch&&it.ch.length){
    var key=c.id+'/'+it.id,p=storyProg(key),done=p.c>0;
    v.innerHTML='<a class="back" href="#/stories/'+c.id+'">'+ic('chevL')+' '+esc(c.t)+'</a>'+
     '<img class="hero-img" loading="lazy" decoding="async" style="height:110px" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
     '<div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><h2 style="font-size:22px;margin:2px 0 2px">'+esc(it.t)+'</h2>'+libBtn('story',c.id+'/'+it.id,it.t,it.s||'','#/stories/'+c.id+'/'+it.id)+'</div>'+
     (it.s?'<div class="small muted" style="margin-bottom:10px">'+arEsc(it.s)+'</div>':'')+wnote(it)+
     (it.m?'<div class="card" style="margin-bottom:12px"><div class="small muted" style="font-weight:700">المعجزة</div><div style="margin-top:4px">'+esc(it.m)+'</div></div>':'')+
     '<div class="sec-t">أجزاء القصة<span>'+arNum(it.ch.length)+' أجزاء</span></div>'+
     '<div class="list">'+it.ch.map(function(ch,i){
       var cur=(i===p.c);
       return '<a class="item" href="#/stories/'+c.id+'/'+it.id+'/'+i+'"><div class="badge" style="width:32px;height:32px;display:grid;place-items:center;border-radius:10px'+(cur?';background:var(--accent);color:#fff':'')+'">'+arNum(i+1)+'</div>'+
         '<div style="flex:1"><div class="ttl">'+esc(ch.t)+'</div><div class="sub">'+arNum(wc(ch.p))+' كلمة'+(cur?' · أنت هنا':'')+'</div></div>'+
         '<div class="end">'+ic('chev')+'</div></a>'}).join('')+'</div>'+
     '<a class="btn primary" href="#/stories/'+c.id+'/'+it.id+'/'+p.c+'" style="display:block;text-align:center;margin:14px 0 16px">'+(done?'متابعة القراءة من الجزء '+arNum(p.c+1):'ابدأ القراءة من الجزء الأول')+'</a>'+
     ((it.v||[]).length?'<div class="sec-t">آيات القصة</div>':'')+
     (it.v||[]).map(function(x){return '<div class="vblock"><div class="vt">'+esc(x.t)+'</div><div class="vr">'+arEsc(x.r)+'</div></div>'}).join('')+
     seeMore(it)+'<div class="small muted" style="margin-top:14px">المصدر: '+arEsc(it.src||'')+'</div>'+
     '<div style="height:96px"></div>';
    return;
  }
  v.innerHTML='<a class="back" href="#/stories/'+c.id+'">'+ic('chevL')+' '+esc(c.t)+'</a>'+
   '<img class="hero-img" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
   '<div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><h2 style="font-size:21px;margin:2px 0 2px">'+esc(it.t)+'</h2>'+libBtn('story',c.id+'/'+it.id,it.t,it.s||'','#/stories/'+c.id+'/'+it.id)+'</div>'+
   (it.s?'<div class="small muted" style="margin-bottom:12px">'+arEsc(it.s)+'</div>':'')+
   (it.b||[]).map(function(p){return '<p class="para">'+esc(p)+'</p>'}).join('')+
   (it.m?'<div class="card" style="margin-top:6px"><div class="small muted" style="font-weight:700">المعجزة</div><div style="margin-top:4px">'+esc(it.m)+'</div></div>':'')+
   (it.v||[]).map(function(x){return '<div class="vblock"><div class="vt">'+esc(x.t)+'</div><div class="vr">'+arEsc(x.r)+'</div></div>'}).join('')+
   seeMore(it)+(it.src?'<div class="small muted" style="margin-top:14px">المصدر: '+arEsc(it.src)+'</div>':'')+
   '<div style="height:96px"></div>';
});

/* ---------- duas ---------- */
route(/^duas$/,function(v){
  if(!DATA.duas){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  v.innerHTML='<div class="sec-t">أدعية الأنبياء<span>من القرآن الكريم</span></div>'+
   '<div class="list">'+DATA.duas.duas.map(function(d){
     return '<div class="card"><div class="row" style="justify-content:space-between"><div style="font-weight:800">'+esc(d.t)+'</div>'+
       '<span class="badge">'+esc(d.s||'')+'</span></div>'+
       '<div style="font-family:AmiriQuran,serif;font-size:21px;line-height:2;margin-top:10px">'+d.b.map(esc).join(' ')+'</div>'+
       '<div class="row" style="justify-content:space-between;align-items:center;margin-top:8px"><div class="small muted" style="font-weight:700">'+arEsc(d.r)+'</div>'+libBtn('dua',d.t,d.t,d.b.join(' '),'#/duas')+'</div></div>'}).join('')+'</div>';
});

route(/^names$/,function(v){
  if(!DATA.names){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var q=window.__nmq||'';
  function list(){
    var arr=DATA.names.names.filter(function(x){return !q||x.n.indexOf(q)>=0||x.m.indexOf(q)>=0});
    return arr.map(function(x,i){
      return '<div class="card nm"><div class="nm-n">'+esc(x.n)+'</div><div class="nm-m">'+esc(x.m)+'</div></div>'}).join('')||'<div class="empty">لا نتائج</div>';
  }
  v.innerHTML='<div class="sec-t">أسماء الله الحسنى<span>'+arNum(DATA.names.names.length)+' اسمًا</span></div>'+
   '<input class="search" id="nmSearch" placeholder="ابحث في الأسماء أو المعاني" value="'+esc(q)+'">'+
   '<div class="list" id="nmList" style="margin-top:14px">'+list()+'</div>'+
   '<div class="sec-t">المصدر<span>تنبيه أمين</span></div>'+
   '<div class="card small muted" style="line-height:1.95">'+arEsc(DATA.names.src)+'</div>';
  $('#nmSearch').oninput=function(e){q=e.target.value;window.__nmq=q;$('#nmList').innerHTML=list()};
});

/* ---------- hadith library ---------- */
var HC='noor-hadith-v1';
var HD={idx:null,books:{},q:'',g:'all',shown:24,cur:null};
var HSCH={'Al-Albani':'الألباني','Zubair Ali Zai':'زبير علي زئي','Shuaib Al Arnaut':'شعيب الأرنؤوط','Abu Ghuddah':'أبو غدة','Muhammad Muhyi Al-Din Abdul Hamid':'محمد محيي الدين عبد الحميد','Muhammad Fouad Abd al-Baqi':'محمد فؤاد عبد الباقي','Ahmad Muhammad Shakir':'أحمد محمد شاكر','Bashar Awad Maarouf':'بشار عواد معروف','Salim al-Hilali':'سليم الهلالي'};
var HGR={'Sahih':'صحيح','Daif':'ضعيف','Hasan':'حسن','Hasan Sahih':'حسن صحيح','Sahih - Agreed Upon':'صحيح متفق عليه','Isnaad Hasan':'إسناد حسن','Isnaad Sahih':'إسناد صحيح','Sahih Muslim':'صحيح مسلم','Sahih Lighairihi':'صحيح لغيره','Sahih Isnaad':'إسناد صحيح','Daif Isnaad':'إسناد ضعيف','Sahih Bukhari':'صحيح البخاري','Very Daif':'ضعيف جدًا','Sahih - Bukhari And Muslim':'صحيح، أخرجه البخاري ومسلم','Shadh':'شاذ','Munkar':'منكر','Hasan Lighairihi':'حسن لغيره','Mawdu':'موضوع','Sahih Hadith':'حديث صحيح','Sahih Mutawatir':'صحيح متواتر','Batil':'باطل','Mursal':'مرسل','Mauquf':'موقوف','Maqtu':'مقطوع','-':'غير مذكورة'};
var HWEAK=/da'?if|daif|weak|munkar|shadh|batil|mawdu|matruk|malool|mudtarib|munqati/i;
var HNOT=/mauquf|mawquf|maqtu|mursal/i;
var HSMALL=['nawawi','qudsi','dehlawi'];
var HNAME={qudsi:'أربعون حديثًا قدسيًا'};
function hgAr(g){
  if(HGR[g])return HGR[g];
  var t=String(g||'');
  [['Very Daif','ضعيف جدًا'],["Da'if",'ضعيف'],['Daif','ضعيف'],['Sahih','صحيح'],['Hasan','حسن'],['Isnaad','إسناد'],['Sanad','سند'],['Lighairihi','لغيره'],['Agreed Upon','متفق عليه'],['Mauquf','موقوف'],['Maqtu','مقطوع'],['Mursal','مرسل'],['Shadh','شاذ'],['Munkar','منكر'],['Mawdu','موضوع'],['Batil','باطل'],['Malool','معلول'],['Mutawatir','متواتر'],['Bukhari','البخاري'],['Muslim','مسلم']].forEach(function(p){t=t.split(p[0]).join(p[1])});
  return t;
}
function hgCls(g){
  g=String(g||'');
  if(HNOT.test(g))return 'x';
  if(HWEAK.test(g))return 'daif';
  if(/sahih/i.test(g))return 'sahih';
  if(/hasan/i.test(g))return 'hasan';
  return 'x';
}
function hNorm(s){return String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\s+/g,' ').trim()}
function hPrep(id,d){
  var out={id:id,name:d.name||id,items:[]};
  (d.hadiths||[]).forEach(function(h){
    var gs=h.g||[],lines=[],best=null,bad=false,i,c;
    for(i=0;i<gs.length;i++){
      c=hgCls(gs[i][1]);
      if(c==='x'){bad=true;continue}
      lines.push({s:HSCH[gs[i][0]]||gs[i][0],g:hgAr(gs[i][1])});
      if(!best)best=c;else if(best==='hasan'&&c==='sahih')best='sahih';
    }
    if(!gs.length){
      if(id==='bukhari'){best='sahih';lines=[{s:'',g:'صحيح — أخرجه البخاري'}]}
      else if(id==='muslim'){best='sahih';lines=[{s:'',g:'صحيح — أخرجه مسلم'}]}
      else if(HSMALL.indexOf(id)>=0){best='cur';lines=[]}
    }
    if(bad||!best)return;
    out.items.push({n:h.n,t:h.t,c:best,l:lines,z:hNorm(h.t)});
  });
  return out;
}
function hFetch(url){
  var pre=(window.caches&&caches.match)?caches.match(url,{ignoreSearch:true}).catch(function(){return null}):Promise.resolve(null);
  return pre.then(function(hit){
    if(hit)return hit.json();
    return fetch(url).then(function(r){if(!r.ok)throw new Error('http');return r.json()});
  });
}
function hLoad(id){
  if(HD.books[id])return Promise.resolve(HD.books[id]);
  return hFetch('hadith-'+id+'.json').then(function(d){HD.books[id]=hPrep(id,d);return HD.books[id]});
}
function hIdx(){
  if(HD.idx)return Promise.resolve(HD.idx);
  return hFetch('hadith-index.json').then(function(d){HD.idx=d;return d}).catch(function(){HD.idx={books:[],total:0};return HD.idx});
}
function hSaved(id){
  if(!(window.caches&&caches.open))return Promise.resolve(false);
  return caches.open(HC).then(function(c){return c.match('hadith-'+id+'.json')}).then(function(m){return !!m}).catch(function(){return false});
}
function hSave(id,btn){
  if(!(window.caches&&caches.open)){toast('المتصفح لا يدعم الحفظ');return}
  if(navigator.storage&&navigator.storage.persist){try{navigator.storage.persist().catch(function(){})}catch(e){}}
  btn.disabled=true;btn.textContent='جارٍ الحفظ…';
  caches.open(HC).then(function(c){return c.add('hadith-'+id+'.json')}).then(function(){
    btn.textContent='محفوظ للاستخدام دون إنترنت ✓';toast('تم حفظ الكتاب');
  }).catch(function(){btn.disabled=false;btn.textContent='حفظ للاستخدام دون إنترنت';toast('تعذّر الحفظ')});
}
function hCard(it,bk){
  var g=it.l.map(function(x){return (x.s?esc(x.s)+': ':'')+esc(arNum(x.g))}).join(' · ');
  var badge=(it.c==='cur')?'':('<span class="hd-g '+it.c+'">'+(it.c==='sahih'?'صحيح':it.c==='hasan'?'حسن':'ضعيف')+'</span>');
  return '<div class="card hd-c"><div class="hd-t">'+esc(it.t)+'</div>'+
    '<div class="hd-m"><span class="hd-b">'+esc(bk.name)+' · '+arNum(it.n)+'</span>'+badge+
      libBtn('hadith',bk.id+':'+it.n,it.t,it.t,'#/hadith/'+bk.id)+'</div>'+
    (g?'<div class="hd-s">'+g+'</div>':'')+'</div>';
}
function hCurBody(){
  if(!DATA.hadith)return '';
  var out='';
  DATA.hadith.groups.forEach(function(g){
    out+='<div class="hd-grp">'+esc(g.n)+'</div>';
    out+=g.items.map(function(x){
      return '<div class="hd-cur"><div class="hd-t2">'+esc(x.t)+'</div><div class="hd-s">'+arEsc(x.s)+'</div></div>'}).join('');
  });
  return out;
}
route(/^hadith$/,function(v){
  v.innerHTML='<div class="empty">جارٍ التحميل…</div>';
  hIdx().then(function(ix){
    var books=(ix.books||[]);
    function row(b){
      var nm=HNAME[b.id]||b.name;
      var tag=(b.id==='bukhari'||b.id==='muslim')?' · صحيح':'';
      return '<a class="card hd-bk" href="#/hadith/'+b.id+'"><div><div class="hd-bn">'+esc(nm)+'</div>'+
        '<div class="hd-bs">'+((b.shown!=null&&b.shown<b.count)?arNum(b.shown)+' من '+arNum(b.count):arNum(b.shown!=null?b.shown:b.count))+' حديثًا'+tag+'</div></div><span class="hd-ar">›</span></a>';
    }
    var big=books.filter(function(b){return HSMALL.indexOf(b.id)<0}).map(row).join('');
    var small=books.filter(function(b){return HSMALL.indexOf(b.id)>=0}).map(row).join('');
    v.innerHTML='<div class="sec-t">مكتبة الأحاديث<span>'+arNum(ix.shown_total||ix.total||0)+' حديثًا</span></div>'+
      '<div class="card small muted" style="line-height:1.95;margin-bottom:14px">كل حديث يظهر باسم كتابه ورقمه ودرجته ومن حكم بها. الكتب تُحمَّل عند فتحها، ويمكنك حفظ أي كتاب لقراءته دون إنترنت.</div>'+
      big+
      '<div class="sec-t">مجموعات صغيرة</div>'+
      '<div class="card small muted" style="line-height:1.95;margin-bottom:12px">مجموعة منتقاة، والدرجة مذكورة حيث وردت في أصل الكتاب.</div>'+
      small+
      '<div class="sec-t">مختارات</div>'+
      '<div class="card"><div class="hd-bn">مختارات سريعة</div><div class="hd-bs">'+arNum((DATA.hadith&&DATA.hadith.count)||0)+' حديثًا</div>'+
      '<button class="btn" id="hdCurBtn" style="margin-top:12px">عرض المختارات</button><div id="hdCur" class="hidden" style="margin-top:12px">'+hCurBody()+'</div></div>'+
      '<div class="sec-t">المصدر</div>'+
      '<div class="card small muted" style="line-height:1.95">'+arEsc((DATA.hadith&&DATA.hadith.src)||'')+'</div>';
    var cb=$('#hdCurBtn');
    if(cb)cb.onclick=function(){var el=$('#hdCur');el.classList.toggle('hidden');cb.textContent=el.classList.contains('hidden')?'عرض المختارات':'إخفاء'};
  });
});
route(/^hadith\/([a-z]+)$/,function(v,m){
  var id=m[1];
  HD.cur=id;HD.q='';HD.g='all';HD.shown=24;
  v.innerHTML='<div class="empty">جارٍ تحميل الكتاب…</div>';
  hLoad(id).then(function(bk){
    if(HD.cur!==id)return;
    drawBook(v,bk);
  }).catch(function(){
    if(HD.cur!==id)return;
    v.innerHTML='<div class="empty">تعذّر تحميل الكتاب. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</div>';
  });
});
function hList(bk){
  var q=hNorm(HD.q),out=[],i,it;
  for(i=0;i<bk.items.length;i++){
    it=bk.items[i];
    if(HD.g!=='all'&&it.c!==HD.g)continue;
    if(q&&it.z.indexOf(q)<0)continue;
    out.push(it);
  }
  return out;
}
function drawBook(v,bk){
  var chips=[['all','الكل'],['sahih','صحيح'],['hasan','حسن'],['daif','ضعيف']];
  v.innerHTML='<div class="row" style="gap:10px;margin-bottom:6px"><a class="btn" href="#/hadith" style="padding:8px 14px">‹ المكتبة</a></div>'+
    '<div class="sec-t">'+esc(bk.name)+'<span>'+arNum(bk.items.length)+' حديثًا</span></div>'+
    '<input class="search" id="hdQ" placeholder="ابحث في نص الحديث">'+
    '<div class="chips" id="hdChips" style="margin-top:10px">'+chips.map(function(c){
      return '<button class="chip'+(HD.g===c[0]?' on':'')+'" data-g="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div>'+
    '<div class="small muted" id="hdCount" style="margin:12px 2px 8px;font-weight:700"></div>'+
    '<div id="hdList"></div>'+
    '<div id="hdMore"></div>'+
    '<div style="margin-top:16px"><button class="btn" id="hdSave">حفظ للاستخدام دون إنترنت</button></div>';
  var list=$('#hdList'),more=$('#hdMore'),cnt=$('#hdCount'),saveBtn=$('#hdSave');
  var cur=[];
  function paint(reset){
    cur=hList(bk);
    if(reset)list.innerHTML='';
    var end=Math.min(HD.shown,cur.length);
    var start=reset?0:list.children.length;
    var html='';
    for(var i=start;i<end;i++)html+=hCard(cur[i],bk);
    if(html)list.insertAdjacentHTML('beforeend',html);
    cnt.textContent='عرض '+arNum(end)+' من '+arNum(cur.length)+' حديثًا';
    more.innerHTML=(end<cur.length)?'<button class="btn" id="hdMoreBtn" style="width:100%;margin-top:6px">المزيد</button>':'';
    var mb=$('#hdMoreBtn');
    if(mb)mb.onclick=function(){HD.shown+=24;paint(false)};
  }
  paint(true);
  $('#hdQ').oninput=function(e){HD.q=e.target.value;HD.shown=24;paint(true)};
  $$('#hdChips .chip').forEach(function(b){
    b.onclick=function(){
      HD.g=b.getAttribute('data-g');HD.shown=24;
      $$('#hdChips .chip').forEach(function(x){x.classList.toggle('on',x===b)});
      paint(true);
    };
  });
  hSaved(bk.id).then(function(y){if(y&&saveBtn){saveBtn.textContent='محفوظ للاستخدام دون إنترنت ✓';saveBtn.disabled=true}});
  if(saveBtn)saveBtn.onclick=function(){hSave(bk.id,saveBtn)};
}

route(/^ramadan$/,function(v){
  var today=new Date(),h=hijri(today),t=todayTimes(0);
  var kh=store.get('khatmat',{total:0,y:{}});
  if(!kh||typeof kh!=='object')kh={total:0,y:{}};
  if(!kh.y)kh.y={};
  var rk=store.get('khatmatRam',{y:0,n:0,target:1});
  if(!rk||typeof rk!=='object')rk={y:0,n:0,target:1};
  if(rk.y!==h.y){rk={y:h.y,n:0,target:rk.target||1};store.set('khatmatRam',rk)}
  function daysToRamadan(){
    if(h.m===9)return 0;
    var dt=nextHijriDate(9,1);
    return dt?Math.max(1,daysUntil(dt)):-1;
  }
  var left=daysToRamadan();
  var countLine = h.m===9 ? ('اليوم ' + arNum(h.d) + ' من رمضان ' + arNum(h.y) + ' هـ') : (left>0? ('باقي ' + arNum(left) + ' يومًا على رمضان ' + arNum(h.m>9? (h.y+1) : h.y) + ' هـ') : '');
  v.innerHTML='<div class="sec-t">رمضان والعيد<span>'+esc(countLine)+'</span></div>'+
   '<div class="card hero grad"><div class="lbl">'+(h.m===9?'الشهر الكريم':'العد التنازلي')+'</div>'+
     '<div class="next" style="font-size:'+(h.m===9?'30px':'27px')+'">'+(h.m===9?('رمضان '+arNum(h.y)+' هـ'):(left>0?arNum(left)+' يومًا':'—'))+'</div>'+
     '<div class="at">'+(h.m===9?'تقبّل الله صيامك':'حتى أول يوم من رمضان')+'</div></div>'+
   '<div class="sec-t">العد التنازلي<span>أم القرى</span></div>'+
   '<div class="card">'+[
     ['رمضان ١٤٤٨',nextHijriDate(9,1),'١ رمضان'],
     ['عيد الفطر',nextHijriDate(10,1),'١ شوال'],
     ['عيد الأضحى',nextHijriDate(12,10),'١٠ ذو الحجة'],
     ['رأس السنة الهجرية',nextHijriDate(1,1),'١ محرم']
   ].map(function(x){
     var n=daysUntil(x[1]);
     return '<div class="row" style="justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line)"><div><div style="font-weight:700">'+x[0]+'</div>'+
       '<div class="small muted">'+x[2]+(x[1]?(' · '+arNum(x[1].getDate())+' '+GMONTHS[x[1].getMonth()]+' '+arNum(x[1].getFullYear())):'')+'</div></div>'+
       '<div style="font-weight:800;color:var(--accent2)">'+(n===0?'اليوم':(n>0?arNum(n)+' يومًا':'—'))+'</div></div>'}).join('')+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">التواريخ من تقويم أم القرى (١ رمضان ١٤٤٨ = ٨ فبراير ٢٠٢٧).</div></div>'+
   '<div class="sec-t">صيام اليوم<span>'+esc(S.city)+'</span></div>'+
   '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="small muted">الإمساك</div>'+
     '<div style="font-size:22px;font-weight:800">'+hm(t.fajr-(S.imsakMin||0)/60)+'</div>'+
     '<div class="small muted">قبل الفجر بـ'+arNum(S.imsakMin||0)+' د</div></div>'+
     '<div style="text-align:center"><div class="small muted">الفجر</div>'+
     '<div style="font-size:20px;font-weight:800">'+hm(t.fajr)+'</div></div>'+
     '<div style="text-align:left"><div class="small muted">الإفطار</div>'+
     '<div style="font-size:22px;font-weight:800;color:var(--accent2)">'+hm(t.maghrib)+'</div>'+
     '<div class="small muted">المغرب</div></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:12px;border-top:1px solid var(--line);padding-top:12px">'+
       '<div style="flex:1"><div style="font-weight:800">هامش الإمساك</div><div class="small muted">دقايق قبل الفجر</div></div>'+
       '<div class="chips">'+[0,5,10,15].map(function(m){return '<button class="chip'+((S.imsakMin||0)===m?' on':'')+'" data-im="'+m+'">'+(m?arNum(m):'بدون')+'</button>'}).join('')+'</div></div>'+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">مواقيت محسوبة على جهازك بنفس طريقة المواقيت، وتُحدَّث تلقائيًا كل يوم.</div></div>'+
   '<div class="sec-t">السحور والإفطار<span>تنبيهاتك</span></div>'+
   '<div class="card">'+
     '<div class="row" style="justify-content:space-between"><div style="flex:1"><div style="font-weight:800">منبه السحور</div>'+
       '<div class="small muted">تنبيه قبل الفجر بـ'+arNum(S.suhoorMin||30)+' دقيقة · '+hm(t.fajr-(S.suhoorMin||30)/60)+'</div></div>'+
       '<div class="switch'+(S.suhoor?' on':'')+'" id="suhoorSw"></div></div>'+
     '<div style="margin-top:10px"><div class="small muted">مدة التنبيه قبل الفجر (دقايق)</div>'+
       '<div class="chips" style="margin-top:6px">'+[10,20,30,45,60].map(function(m){return '<button class="chip'+((S.suhoorMin||30)===m?' on':'')+'" data-sm="'+m+'">'+arNum(m)+'</button>'}).join('')+'</div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">مدفع الإفطار</div>'+
       '<div class="small muted">صوت المدفع قبل المغرب بدقيقة · '+hm(t.maghrib-1/60)+'</div></div>'+
       '<div class="switch'+(S.cannon?' on':'')+'" id="cannonSw"></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">دعاء الإفطار بعد المغرب</div>'+
       '<div class="small muted">تنبيه بالدعاء بعد المغرب بدقيقتين · '+hm(t.maghrib+2/60)+'</div></div>'+
       '<div class="switch'+(S.iftarDua?' on':'')+'" id="iftarDuaSw"></div></div>'+
     '<div class="row" style="gap:8px;margin-top:12px">'+
       '<button class="btn" id="suhoorTest" style="flex:1">'+ic('play')+' تجربة السحور</button>'+
       '<button class="btn" id="cannonTest" style="flex:1">'+ic('play')+' تجربة المدفع</button></div>'+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">التنبيهات دي بتشتغل والتطبيق مقفول، بمسار النظام زي الأذان، وفي رمضان بس. صوت المدفع: «Cannon fire» لـThimras من OpenGameArt، بترخيص CC0 1.0.</div></div>'+
   '<div class="sec-t">ختمات رمضان<span>هدفك</span></div>'+
   '<div class="card" style="text-align:center"><div style="font-size:34px;font-weight:800;color:var(--accent2)" id="khN">'+(rk.n>0?arNum(rk.n):'لسه')+'</div>'+
     '<div class="small muted">من هدف '+arNum(rk.target||1)+' ختمة · رمضان '+arNum(h.y)+' هـ</div>'+
     '<div class="prog" style="margin-top:12px"><i style="width:'+Math.min(100,Math.round((rk.n||0)/(rk.target||1)*100))+'%"></i></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:12px"><div class="small muted">الهدف</div>'+
       '<div class="chips">'+[1,2,3,5].map(function(m){return '<button class="chip'+((rk.target||1)===m?' on':'')+'" data-kt="'+m+'">'+arNum(m)+'</button>'}).join('')+'</div></div>'+
     '<div class="row" style="gap:8px;margin-top:12px">'+
       '<button class="btn" id="khMinus" style="flex:1">'+ic('refresh')+' تراجع</button>'+
       '<button class="btn primary" id="khAdd" style="flex:1">'+ic('check')+' أتممت ختمة</button></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px;border-top:1px solid var(--line);padding-top:12px">'+
       '<div style="flex:1"><div style="font-weight:800">ابدأ من الفاتحة مع أول رمضان</div>'+
       '<div class="small muted">أول ما يبدأ رمضان، موضع القراءة يرجع لأول المصحف</div></div>'+
       '<div class="switch'+(S.startFatiha?' on':'')+'" id="fatihaSw"></div></div>'+
     '<div class="small muted" style="margin-top:10px">إجمالي ختماتك كلها: '+arNum(kh.total||0)+' · هذا العام الهجري: '+arNum((kh.y&&kh.y[h.y])||0)+'</div></div>'+
   '<div class="sec-t">تكبيرات العيد<span>عيد الفطر والأضحى</span></div>'+
   '<div class="card"><div class="row" style="justify-content:space-between"><div style="flex:1"><div style="font-weight:800">تكبيرات العيد بصوت</div>'+
     '<div class="small muted">من أذان العيد حتى تنتهي التكبيرات</div></div><div class="switch'+(S.takbir?' on':'')+'" id="takbirSw"></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">التكبير من مغرب ليلة العيد</div>'+
       '<div class="small muted">لو مقفول: يبدأ من فجر يوم العيد</div></div><div class="switch'+(S.takbirEve?' on':'')+'" id="takbirEveSw"></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">التكرار</div>'+
       '<div class="small muted">عدد مرات التشغيل · بينتهي عند صلاة العيد</div></div>'+
       '<div class="chips">'+[1,2,3,5].map(function(n){return '<button class="chip'+((S.takbirRepeat||1)===n?' on':'')+'" data-tr="'+n+'">'+arNum(n)+'×</button>'}).join('')+'</div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">مستوى الصوت</div>'+
       '<div class="small muted">'+arNum(S.takbirVol==null?90:S.takbirVol)+'%</div></div>'+
       '<input type="range" id="takbirVol" min="0" max="100" step="5" value="'+(S.takbirVol==null?90:S.takbirVol)+'" style="width:150px;accent-color:var(--accent2)"></div>'+
     '<button class="btn" id="takbirTest" style="width:100%;margin-top:12px">'+ic('play')+' تشغيل التكبيرات</button>'+
     '<div class="small muted" style="margin-top:10px;line-height:1.8" id="takbirNote">التكبير بيبدأ من مغرب ليلة العيد (أو من فجر يوم العيد لو الخيار مقفول)، وبيقف عند صلاة العيد أو لما تدوس «إيقاف»، وبيكرر بعدد المرات المختارة. صيغة التكبير مروية عن الصحابة وليست حديثًا مرفوعًا بلفظها.<br>الصوت: «تكبيرات العيد» من أرشيف الإنترنت (archive.org/details/Takbeers_Eid) — رفعه مستخدم هناك بترخيص CC0 1.0 بتاريخ ١١ سبتمبر ٢٠١٦، والترخيص حسب بيانات الرافع.</div></div>'+
   '<div class="sec-t">فضل رمضان<span>من الصحيحين</span></div>'+
   '<div class="list">'+[
     ['الصيام','«من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم'],
     ['قيامه','«من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم'],
     ['الصيام جُنّة','«الصيام جُنّة، فإذا كان يوم صوم أحدكم فلا يرفث ولا يصخب» · رواه البخاري ومسلم'],
     ['باب الريان','«إن في الجنة بابًا يُقال له الريان، يدخل منه الصائمون يوم القيامة» · رواه البخاري ومسلم'],
     ['ليلة القدر','«من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم']
   ].map(function(x){return '<div class="item" style="align-items:flex-start"><div style="flex:1"><div class="ttl">'+esc(x[0])+'</div>'+
     '<div class="sub" style="margin-top:3px;line-height:1.85">'+esc(x[1])+'</div></div></div>'}).join('')+'</div>'+
   '<div class="sec-t">أحكام الصيام<span>بمراجعها</span></div>'+
   '<div class="card small muted" style="line-height:1.95">'+
     'الصيام من طلوع الفجر الثاني إلى غروب الشمس: «وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ» (البقرة: ١٨٧).<br><br>'+
     'من رخص الإفطار: المرض والسفر مع القضاء؛ قال تعالى: «فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ» (البقرة: ١٨٤). والحائض تقضي الصيام لا الصلاة، وهو متفق عليه بين أهل العلم.<br><br>'+
     'المفطرات: الأكل والشرب والجماع عمدًا في نهار رمضان. ومن أكل أو شرب ناسيًا أتمّ صومه، لحديث: «من نسي وهو صائم فأكل أو شرب فليتم صومه، فإنما أطعمه الله وسقاه» · رواه البخاري ومسلم.'+
   '</div>'+
   '<div class="sec-t">دعاء الإفطار<span>روايات وأسانيد</span></div>'+
   '<div class="card"><div style="font-size:16px;line-height:2;font-weight:600">ذهب الظمأ وابتلّت العروق وثبت الأجر إن شاء الله</div>'+
     '<div class="small muted" style="margin-top:8px;line-height:1.85">رواه أبو داود، وحسّنه بعض أهل العلم وضعّفه آخرون. ومن الثابت عند الفطر: «اللهم إني لك صمت وعلى رزقك أفطرت» · رواه أبو داود، وحسّنه بعض أهل العلم.</div></div>'+
   '<div class="sec-t">ليلة القدر<span>العشر الأواخر</span></div>'+
   '<div class="card small muted" style="line-height:1.95">'+
     'قال تعالى: «إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ» (القدر: ١). وقال النبي ﷺ: «تحرّوا ليلة القدر في العشر الأواخر من رمضان» · رواه البخاري ومسلم.<br><br>'+
     'وقال ﷺ: «من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم. ودعاؤها: «اللهم إنك عفو تحب العفو فاعف عني» · رواه الترمذي وقال: حسن صحيح.'+
   '</div>'+
   '<div class="sec-t">تكبيرات العيد<span>عن الصحابة</span></div>'+
   '<div class="card"><div style="font-family:AmiriQuran,serif;font-size:21px;line-height:2.2;text-align:center">'+
     'الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر، ولله الحمد</div>'+
     '<div class="small muted" style="margin-top:10px;line-height:1.85">صيغة التكبير مروية عن الصحابة، ومنها ما رُوي عن ابن مسعود وابن عباس رضي الله عنهم. ليست حديثًا مرفوعًا إلى النبي ﷺ بلفظها.</div></div>'+
   '<div class="card small muted" style="margin-top:12px;line-height:1.9">صلاة العيد ركعتان تُصلّى بعد ارتفاع الشمس، ويُسنّ التكبير من غروب ليلة العيد إلى الصلاة. وهذا القدر متفق عليه بين أهل العلم.</div>';
  $('#suhoorSw').onclick=function(){S.suhoor=!S.suhoor;saveS();pushNative();render();toast(S.suhoor?'منبه السحور: مفعّل':'منبه السحور: متوقف')};
  $$('.chip[data-sm]').forEach(function(b){b.onclick=function(){S.suhoorMin=parseInt(b.getAttribute('data-sm'),10);saveS();pushNative();render();toast('منبه السحور قبل الفجر بـ'+arNum(S.suhoorMin)+' دقيقة')}});
  $$('.chip[data-im]').forEach(function(b){b.onclick=function(){S.imsakMin=parseInt(b.getAttribute('data-im'),10);saveS();pushNative();render();toast('هامش الإمساك: '+arNum(S.imsakMin)+' دقيقة قبل الفجر')}});
  $('#cannonSw').onclick=function(){S.cannon=!S.cannon;saveS();pushNative();render();toast(S.cannon?'مدفع الإفطار: مفعّل':'مدفع الإفطار: متوقف')};
  $('#iftarDuaSw').onclick=function(){S.iftarDua=!S.iftarDua;saveS();pushNative();render();toast(S.iftarDua?'دعاء الإفطار: مفعّل':'دعاء الإفطار: متوقف')};
  $('#suhoorTest').onclick=function(){if(!nativeTest('suhoor'))toast('التجربة دي في نسخة الأندرويد')};
  $('#cannonTest').onclick=function(){if(!nativeTest('cannon'))playSound('iftar-cannon.mp3',.95,function(){toast('انتهى صوت المدفع')})};
  $$('.chip[data-kt]').forEach(function(b){b.onclick=function(){rk.target=parseInt(b.getAttribute('data-kt'),10);store.set('khatmatRam',rk);render();toast('هدف رمضان: '+arNum(rk.target)+' ختمة')}});
  $('#khAdd').onclick=function(){
    rk.n=(rk.n||0)+1;store.set('khatmatRam',rk);
    kh.total=(kh.total||0)+1;kh.y[h.y]=(kh.y[h.y]||0)+1;store.set('khatmat',kh);
    vibrate(40);toast('تم تسجيل ختمة — رمضان: '+arNum(rk.n)+' من '+arNum(rk.target||1));render();
  };
  $('#khMinus').onclick=function(){
    if(!rk.n){toast('مفيش ختمة تتشال');return}
    rk.n--;store.set('khatmatRam',rk);
    if(kh.total>0)kh.total--;if((kh.y[h.y]||0)>0)kh.y[h.y]--;
    store.set('khatmat',kh);vibrate(20);toast('اتشالت ختمة — رمضان: '+arNum(rk.n));render();
  };
  $('#fatihaSw').onclick=function(){S.startFatiha=!S.startFatiha;saveS();render();toast(S.startFatiha?'أول رمضان هيبدأ من الفاتحة':'مش هيبدأ من الفاتحة')};
  $('#takbirSw').onclick=function(){S.takbir=!S.takbir;saveS();pushNative();render();toast(S.takbir?'تكبيرات العيد: مفعّلة':'تكبيرات العيد: متوقفة')};
  $('#takbirEveSw').onclick=function(){S.takbirEve=!S.takbirEve;saveS();pushNative();render();toast(S.takbirEve?'التكبير من مغرب ليلة العيد':'التكبير من فجر يوم العيد')};
  $$('.chip[data-tr]').forEach(function(b){b.onclick=function(){S.takbirRepeat=parseInt(b.getAttribute('data-tr'),10);saveS();pushNative();render();toast('التكرار: '+arNum(S.takbirRepeat)+' مرة')}});
  var tv=$('#takbirVol');
  if(tv){
    tv.oninput=function(){S.takbirVol=parseInt(tv.value,10);var e=tv.parentNode.querySelector('.small.muted');if(e)e.textContent=arNum(S.takbirVol)+'%'};
    tv.onchange=function(){saveS();pushNative()};
  }
  $('#takbirTest').onclick=function(){
    store.set('takbirStop','');
    if(window.NoorNative&&NoorNative.startTakbir){try{NoorNative.startTakbir();showTakbar(true,false);return}catch(e){}}
    playTakbir();
  };

});

route(/^fiqh$/,function(v){
  loadFiqh();
  var SECT=[
    ['الطهارة',[
      ['الوضوء','فرائضه أربع: غسل الوجه، وغسل اليدين إلى المرفقين، ومسح الرأس، وغسل الرجلين إلى الكعبين؛ لقوله تعالى: «يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُوا۟ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ وَٱمْسَحُوا۟ بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى ٱلْكَعْبَيْنِ وَإِن كُنتُمْ جُنُبًا فَٱطَّهَّرُوا۟ وَإِن كُنتُم مَّرْضَىٰٓ أَوْ عَلَىٰ سَفَرٍ أَوْ جَآءَ أَحَدٌ مِّنكُم مِّنَ ٱلْغَآئِطِ أَوْ لَٰمَسْتُمُ ٱلنِّسَآءَ فَلَمْ تَجِدُوا۟ مَآءً فَتَيَمَّمُوا۟ صَعِيدًا طَيِّبًا فَٱمْسَحُوا۟ بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ مَا يُرِيدُ ٱللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ وَلَٰكِن يُرِيدُ لِيُطَهِّرَكُمْ وَلِيُتِمَّ نِعْمَتَهُۥ عَلَيْكُمْ لَعَلَّكُمْ تَشْكُرُونَ (المائدة: 6)». والترتيب والموالاة عند الجمهور.'],
      ['نواقض الوضوء','متفق عليه: الخارج من السبيلين، وزوال العقل بنوم أو غيره. ومما اختلف فيه: لمس المرأة والفرج بلا حائل (ناقض عند الشافعية، غير ناقض عند الحنفية والمالكية)، وأكل لحم الإبل (ناقض عند الحنابلة).'],
      ['الغسل','موجبه الجنابة والحيض والنفاس. وأقلّه تعميم البدن بالماء، وأكمله غسل له كغسل النبي ﷺ: يغسل يديه ثم فرجه ثم يتوضأ ثم يفيض الماء على رأسه وسائر جسده.'],
      ['التيمم','بديل عن الماء عند العجز عنه أو الضرر بسببه: «يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُوا۟ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ وَٱمْسَحُوا۟ بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى ٱلْكَعْبَيْنِ وَإِن كُنتُمْ جُنُبًا فَٱطَّهَّرُوا۟ وَإِن كُنتُم مَّرْضَىٰٓ أَوْ عَلَىٰ سَفَرٍ أَوْ جَآءَ أَحَدٌ مِّنكُم مِّنَ ٱلْغَآئِطِ أَوْ لَٰمَسْتُمُ ٱلنِّسَآءَ فَلَمْ تَجِدُوا۟ مَآءً فَتَيَمَّمُوا۟ صَعِيدًا طَيِّبًا فَٱمْسَحُوا۟ بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ مَا يُرِيدُ ٱللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ وَلَٰكِن يُرِيدُ لِيُطَهِّرَكُمْ وَلِيُتِمَّ نِعْمَتَهُۥ عَلَيْكُمْ لَعَلَّكُمْ تَشْكُرُونَ (المائدة: 6)». ضربة للوجه وضربة لليدين إلى الرسغين عند الجمهور.'],
      ['المياه','الماء الطهور ما بقي على أصل خلقته، وينجس بتغير أحد أوصافه بالنجاسة. وما تغير بطاهرٍ كالملح أو الصابون فمختلف فيه، والأرجح أنه باقٍ على طهوريته ما لم يُنسب إلى نجاسة.'],
      ['المسح على الخفين','ثابت في السنة، وقال به جمهور أهل العلم: للمقيم يوم وليلة، وللمسافر ثلاثة أيام بلياليها، من أول مسحٍ بعد الحدث. والمسح على الجوربين إذا كانا ساترين عند الحنابلة والشافعية في الأصح.'],
      ['آداب الخلاء','الاستنجاء بالماء أو الاستجمار بالأحجار وما يقوم مقامها، والنهي عن استقبال القبلة واستدبارها في الفضاء، وعن الاستنجاء بالروث والعظم؛ وقد ثبت في ذلك حديث أبي أيوب عند مسلم.'],
      ['الحيض والنفاس','الحائض والنفساء لا تصليان ولا تصومان، وتقضيان الصوم دون الصلاة؛ لحديث عائشة في الصحيحين. ولا يصح الوطء في الحيض لقوله: «وَيَسْـَٔلُونَكَ عَنِ ٱلْمَحِيضِ قُلْ هُوَ أَذًى فَٱعْتَزِلُوا۟ ٱلنِّسَآءَ فِى ٱلْمَحِيضِ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ ٱللَّهُ إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ وَيُحِبُّ ٱلْمُتَطَهِّرِينَ (البقرة: 222)».']
    ]],
    ['الصلاة',[
      ['أركان الصلاة','تكبيرة الإحرام، والقيام لها، وقراءة الفاتحة، والركوع، والرفع منه، والسجود على الأعضاء السبعة، والجلوس بين السجدتين، والتشهد الأخير، والتسليم، والطمأنينة في كل ذلك. والخلاف في التفاصيل بين المذاهب معروف، وهذا ما عليه الجمهور.'],
      ['عدد الركعات','الظهر والعصر والعشاء أربع، والمغرب ثلاث، والفجر ركعتان. وهو متفق عليه بين المسلمين.'],
      ['سجود السهو','مشروع عند الزيادة أو النقص أو الشك. واختلفوا في محله: سجدتان قبل السلام أو بعده، والأمر فيه سعة، وكلاهما ثابت في السنة.'],
      ['الجماعة','صلاة الجماعة أفضل من صلاة الفذ بسبع وعشرين درجة · رواه البخاري (٦٤٥) ومسلم (٦٥٠). وهي واجبة عند الحنابلة، وسنة مؤكدة عند الجمهور.'],
      ['شروط الصلاة','الطهارة من الحدث والنجس، وستر العورة، واستقبال القبلة، ودخول الوقت، والعقل. ومعنى استقبال القبلة قوله: «قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِى ٱلسَّمَآءِ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَىٰهَا فَوَلِّ وَجْهَكَ شَطْرَ ٱلْمَسْجِدِ ٱلْحَرَامِ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا۟ وُجُوهَكُمْ شَطْرَهُۥ وَإِنَّ ٱلَّذِينَ أُوتُوا۟ ٱلْكِتَٰبَ لَيَعْلَمُونَ أَنَّهُ ٱلْحَقُّ مِن رَّبِّهِمْ وَمَا ٱللَّهُ بِغَٰفِلٍ عَمَّا يَعْمَلُونَ (البقرة: 144)».'],
      ['صلاة المسافر','يقصر الرباعية ركعتين إذا سافر مسافةً يُطلق عليها السفر عرفًا، والخلاف في تقديرها معروف. والقصر رخصةٌ عند الجمهور، والجمع بين الظهر والعصر وبين المغرب والعشاء جائزٌ للمسافر عند أكثر أهل العلم.'],
      ['الوتر','سنةٌ مؤكدة، وأقلّه ركعة، وأكمله إحدى عشرة، وأدنى الكمال ثلاث. ووقته بعد العشاء إلى الفجر، وقد قال النبي ﷺ: «إن الله وترٌ يحب الوتر» · رواه البخاري ومسلم.'],
      ['الخشوع','مقصود الصلاة وروحها، وهو حضور القلب مع الله. وقد مدح الله المصلين بقوله: «ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَٰشِعُونَ (المؤمنون: 2)».']
    ]],
    ['الزكاة',[
      ['مقدارها','ربع العشر، أي ٢٫٥٪ من المال الذي بلغ النصاب وحال عليه الحول، وعليه الجمهور.'],
      ['النصاب','نصاب الذهب نحو ٨٥ جرامًا، والفضة نحو ٥٩٥ جرامًا، وعليه الجمهور. ونصاب النقود تابع لقيمة النصاب من الذهب أو الفضة، وفيه خلاف بين المعاصرين.'],
      ['مصارفها','ثمانية أصناف في قوله تعالى: «إِنَّمَا ٱلصَّدَقَٰتُ لِلْفُقَرَآءِ وَٱلْمَسَٰكِينِ وَٱلْعَٰمِلِينَ عَلَيْهَا وَٱلْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِى ٱلرِّقَابِ وَٱلْغَٰرِمِينَ وَفِى سَبِيلِ ٱللَّهِ وَٱبْنِ ٱلسَّبِيلِ فَرِيضَةً مِّنَ ٱللَّهِ وَٱللَّهُ عَلِيمٌ حَكِيمٌ (التوبة: 60)».'],
      ['زكاة الفطر','صاع من طعام عن كل فرد، تُخرج قبل صلاة العيد، ولها خلاف في جواز إخراجها نقدًا: الجمهور على الطعام، والحنفية على القيمة.'],
      ['عروض التجارة','تُقوّم بثمنها عند تمام الحول، ويُخرج ربع العشر من قيمتها لا من أعيانها، وعليه جمهور الفقهاء. والعقار المُعدّ للبيع كذلك، وأما المُعدّ للإجارة ففيه زكاة الأجرة عند حولان الحول.'],
      ['زكاة الزروع والثمار','فيما يُكال ويُدّخر من الحبوب والثمار: العشر إن سُقي بغير كلفة، ونصف العشر إن سُقي بكلفة، والنصاب خمسة أوسق، كما في حديث أبي سعيد عند البخاري.'],
      ['من لا تجب عليه','لا زكاة على من لا يبلغ ماله النصاب، ولا على من عليه دينٌ يستغرق ماله عند جمهور الفقهاء، وتجب على الصغير والمجنون في مالهما عند الجمهور.']
    ]],
    ['الصيام',[
      ['أركان الصيام','الإمساك عن المفطرات من طلوع الفجر إلى غروب الشمس مع النية. وقال الله: «أُحِلَّ لَكُمْ لَيْلَةَ ٱلصِّيَامِ ٱلرَّفَثُ إِلَىٰ نِسَآئِكُمْ هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ عَلِمَ ٱللَّهُ أَنَّكُمْ كُنتُمْ تَخْتَانُونَ أَنفُسَكُمْ فَتَابَ عَلَيْكُمْ وَعَفَا عَنكُمْ فَٱلْـَٰٔنَ بَٰشِرُوهُنَّ وَٱبْتَغُوا۟ مَا كَتَبَ ٱللَّهُ لَكُمْ وَكُلُوا۟ وَٱشْرَبُوا۟ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ مِنَ ٱلْفَجْرِ ثُمَّ أَتِمُّوا۟ ٱلصِّيَامَ إِلَى ٱلَّيْلِ وَلَا تُبَٰشِرُوهُنَّ وَأَنتُمْ عَٰكِفُونَ فِى ٱلْمَسَٰجِدِ تِلْكَ حُدُودُ ٱللَّهِ فَلَا تَقْرَبُوهَا كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ ءَايَٰتِهِۦ لِلنَّاسِ لَعَلَّهُمْ يَتَّقُونَ (البقرة: 187)».'],
      ['مفسداته','الأكل والشرب والجماع عمدًا، والحيض والنفاس، والتقيؤ عمدًا. ومن أكل ناسيًا فليتمّ صومه؛ لحديث أبي هريرة عند البخاري ومسلم.'],
      ['من يُباح له الفطر','المريض والمسافر، والحامل والمرضع إن خافتا، والشيخ الكبير والمرض المزمن. قال الله: «أَيَّامًا مَّعْدُودَٰتٍ فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ وَعَلَى ٱلَّذِينَ يُطِيقُونَهُۥ فِدْيَةٌ طَعَامُ مِسْكِينٍ فَمَن تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَّهُۥ وَأَن تَصُومُوا۟ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ (البقرة: 184)».'],
      ['القضاء والكفارة','من أفطر بعذرٍ قضى عدد الأيام. ومن جامع في نهار رمضان فعليه القضاء والكفارة، وهي عتق رقبة أو صيام شهرين أو إطعام ستين مسكينًا، كما في حديث الأعرابي عند البخاري ومسلم.'],
      ['صيام التطوع','الاثنين والخميس، وثلاثة أيام من كل شهر، ويوم عرفة لغير الحاج، وعاشوراء، وأكثر شعبان. وكان النبي ﷺ يصوم حتى يقال لا يفطر، ويفطر حتى يقال لا يصوم، كما في الصحيحين.'],
      ['ليلة القدر','في العشر الأواخر من رمضان، وأرجى ليلة سبعٍ وعشرين، وقد أخفى الله علمها ليجتهد الناس في العشر كلها. وقال تعالى: «بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ وَمَآ أَدْرَىٰكَ مَا لَيْلَةُ ٱلْقَدْرِ لَيْلَةُ ٱلْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ (القدر: 1)».'],
      ['الاعتكاف','سنةٌ في المسجد في العشر الأواخر، وكان النبي ﷺ يعتكف العشر الأواخر من رمضان حتى توفاه الله، كما في الصحيحين.']
    ]],
    ['الحج',[
      ['أركانه','الإحرام، والوقوف بعرفة، وطواف الإفاضة، والسعي بين الصفا والمروة. وهي التي لا يُجزئ الحج بدونها عند الجمهور.'],
      ['واجباته','الإحرام من الميقات، والوقوف بعرفة إلى الغروب، والمبيت بمنى وليالي التشريق، ورمي الجمار، والحلق أو التقصير، وطواف الوداع عند من أوجبه.'],
      ['مناسك مختصرة','التمتع والإفراد والقران: ثلاث صور للحج، والتمتع هو الإحرام بالعمرة ثم التحلل ثم الإحرام بالحج، وعليه الهدي لمن قدر.'],
      ['محظورات الإحرام','لبس المخيط للرجل، وتغطية الرأس، والطيب، وحلق الشعر، وتقليم الأظافر، وقتل الصيد، وعقد النكاح، والجماع. قال الله: «ٱلْحَجُّ أَشْهُرٌ مَّعْلُومَٰتٌ فَمَن فَرَضَ فِيهِنَّ ٱلْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِى ٱلْحَجِّ وَمَا تَفْعَلُوا۟ مِنْ خَيْرٍ يَعْلَمْهُ ٱللَّهُ وَتَزَوَّدُوا۟ فَإِنَّ خَيْرَ ٱلزَّادِ ٱلتَّقْوَىٰ وَٱتَّقُونِ يَٰٓأُو۟لِى ٱلْأَلْبَٰبِ (البقرة: 197)».'],
      ['الهدي والأضحية','الهدي في الحج ما يُذبح في الحرم تقربًا إلى الله، والأضحية سنةٌ مؤكدة في عيد الأضحى عن كل أهل بيت، ووقتها بعد صلاة العيد إلى آخر أيام التشريق.'],
      ['العمرة','سنةٌ مؤكدة عند الجمهور، وواجبةٌ عند الحنفية مرةً في العمر. ومواقيتها الزمانية: كل العام إلا أيام الحج عند الجمهور.']
    ]],
    ['المعاملات',[
      ['الربا','محرم بالكتاب والسنة: «ٱلَّذِينَ يَأْكُلُونَ ٱلرِّبَوٰا۟ لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ ٱلَّذِى يَتَخَبَّطُهُ ٱلشَّيْطَٰنُ مِنَ ٱلْمَسِّ ذَٰلِكَ بِأَنَّهُمْ قَالُوٓا۟ إِنَّمَا ٱلْبَيْعُ مِثْلُ ٱلرِّبَوٰا۟ وَأَحَلَّ ٱللَّهُ ٱلْبَيْعَ وَحَرَّمَ ٱلرِّبَوٰا۟ فَمَن جَآءَهُۥ مَوْعِظَةٌ مِّن رَّبِّهِۦ فَٱنتَهَىٰ فَلَهُۥ مَا سَلَفَ وَأَمْرُهُۥٓ إِلَى ٱللَّهِ وَمَنْ عَادَ فَأُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلنَّارِ هُمْ فِيهَا خَٰلِدُونَ (البقرة: 275)». ومنه ربا الفضل في بيع الأموال الربوية، وربا النسيئة في القروض.'],
      ['الغرر','نهى النبي ﷺ عن بيع الغرر · رواه مسلم (١٥١٣). وضابطه: البيع الذي لا يُقدر على تسليمه أو لا يُعلم مقداره.'],
      ['الوفاء بالعقود','«يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَوْفُوا۟ بِٱلْعُقُودِ أُحِلَّتْ لَكُم بَهِيمَةُ ٱلْأَنْعَٰمِ إِلَّا مَا يُتْلَىٰ عَلَيْكُمْ غَيْرَ مُحِلِّى ٱلصَّيْدِ وَأَنتُمْ حُرُمٌ إِنَّ ٱللَّهَ يَحْكُمُ مَا يُرِيدُ (المائدة: 1)». والشرط الذي لا يخالف الشرع ملزم.'],
      ['الغش','«من غشّنا فليس منا» · رواه مسلم (١٠١). ويشمل غش البائع في السلعة والمشتري في الثمن.'],
      ['شروط البيع','التراضي، وأهلية المتعاقدين، وملك المبيع أو الإذن فيه، والقدرة على التسليم، والعلم بالمبيع والثمن. وقد قال ﷺ: «البيعان بالخيار ما لم يتفرقا» · رواه البخاري ومسلم.'],
      ['البيع المؤجل والتقسيط','الأصل جواز البيع إلى أجلٍ معلوم بثمنٍ معلوم، ولو زاد الثمن على ثمن الحال عند الجمهور، ما دام العقد واحدًا ولم تكن الزيادة مقابل الأجل في القرض.'],
      ['الدَّين','الدَّين حقٌّ يجب أداؤه، وقال ﷺ في حديث أبي قتادة: «فمن أخذ أموال الناس يريد أداءها أدّى الله عنه» · رواه البخاري. ومن مات وعليه دينٌ يُقضى من ماله قبل الوصية عند الجمهور.'],
      ['الشركة والإجارة','الشركة جائزة بالمال والعمل على ما يتفقان عليه، والإجارة جائزة بمنفعةٍ معلومة وأجرةٍ معلومة. وقد قال ﷺ: «أعطوا الأجير أجره قبل أن يجف عرقه» · رواه ابن ماجه.']
    ]]
  ];
  v.innerHTML='<div class="sec-t">الفقه<span>أحكام مختصرة بمراجعها</span></div>'+
    ((FIQH&&FIQH.length)?FIQH:SECT).map(function(sec){
      return '<div class="sec-t">'+esc(sec[0])+'</div>'+sec[1].map(function(x){
        return '<div class="card"><div style="font-weight:800;margin-bottom:6px">'+esc(x[0])+'</div>'+
          '<div class="small muted" style="line-height:1.95">'+esc(x[1])+'</div></div>'}).join('');
    }).join('')+
    '<div class="sec-t">منهج الصفحة<span>تنبيه</span></div>'+
    '<div class="card small muted" style="line-height:1.95">هذه أحكام مختصرة على ما عليه الجمهور، مع بيان الخلاف عند وجوده. ولا تُغني عن سؤال أهل العلم، ويُرجع في المسألة الخاصة إلى من تثق بعلمه في بلدك.</div>';
});

/* ---------- friday ---------- */
route(/^friday$/,function(v){
  var t=todayTimes(0);
  v.innerHTML='<div class="sec-t">يوم الجمعة<span>عيد المسلمين الأسبوعي</span></div>'+
   '<div class="card grad"><div class="lbl small muted">موعد صلاة الجمعة</div>'+
   '<div style="font-size:30px;font-weight:800;color:var(--accent2)">'+hm(t.dhuhr)+'</div>'+
   '<div class="small muted">وقت صلاة الظهر هو وقت الجمعة، ويُسنّ التبكير إلى المسجد.</div></div>'+
   '<div class="sec-t">سنن يوم الجمعة</div>'+
   '<div class="list">'+[
     ['الغسل والتطيّب','قال النبي صلى الله عليه وسلم: من اغتسل يوم الجمعة ومسّ من طيب أهله ولبس أحسن ثيابه ثم خرج إلى المسجد لم يفرّق بين اثنين غُفر له.','رواه أبو داود وأحمد، وحسّن الألباني إسناده (هداية الرواة)'],
     ['التبكير إلى الصلاة','قال: من راح في الساعة الأولى فكأنما قرّب بدنة، ومن راح في الساعة الثانية فكأنما قرّب بقرة.','رواه البخاري (٨٨١) ومسلم (٨٥٠)'],
     ['قراءة سورة الكهف','قال: من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين.','رواه الحاكم (٢/٣٩٩) والبيهقي، وحسّنه الألباني في صحيح الترغيب'],
     ['الإكثار من الصلاة عليه','قال: أكثروا من الصلاة عليّ يوم الجمعة فإن صلاتكم معروضة عليّ.','رواه أبو داود (١٠٤٧) عن أوس بن أوس، وصححه الألباني'],
     ['الإنصات للخطبة','قال: إذا قلت لصاحبك يوم الجمعة أنصت والإمام يخطب فقد لغوت.','رواه البخاري (٩٣٤) ومسلم (٨٥١)'],
     ['الدعاء في آخر ساعة','قال: فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئاً إلا أعطاه.','رواه البخاري (٩٣٥) ومسلم (٨٥٢)']
   ].map(function(x){return '<div class="item" style="align-items:flex-start"><div style="flex:1"><div class="ttl">'+esc(x[0])+'</div><div class="sub" style="margin-top:3px;line-height:1.8">'+esc(x[1])+'</div>'+(x[2]?'<div class="small muted" style="margin-top:4px;font-weight:700">'+esc(x[2])+'</div>':'')+'</div></div>'}).join('')+'</div>'+
   '<div class="card grad" style="margin-top:16px"><div class="lbl small muted">الصلاة على النبي اليوم</div>'+
   '<div style="font-size:34px;font-weight:800;color:var(--accent2)" id="slwN">ابدأ</div>'+
   '<div class="small muted">اجعلها عادة كل جمعة</div>'+
   '<button class="btn primary" id="slwBtn" style="width:100%;margin-top:12px">صلّ على النبي</button></div>'+
   '<div class="sec-t">سورة الكهف<span>اقرأها أو استمع إليها</span></div>'+
   '<div class="list"><a class="item" href="#/quran/18"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(18)+'</div>'+
   '<div style="flex:1"><div class="ttl">سورة الكهف</div><div class="sub">'+arNum(110)+' آيات · مكية</div></div><div class="end">'+ic('chev')+'</div></a>'+
   '<button class="item" id="khfPlay" style="width:100%;text-align:right"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+ic('play')+'</div>'+
   '<div style="flex:1"><div class="ttl">استمع لسورة الكهف</div><div class="sub">بصوت '+esc((RECITERS[S.reciter]||{}).n||'')+'</div></div></button></div>'+
   '<div class="sec-t">أحكام وآداب</div>'+
   '<div class="list">'+[
     ['الغسل والطيب والسواك','من آداب الجمعة أن يغتسل ويتطيب ويسوّك، ويلبس أحسن ثيابه، ويقصّ أظفاره.'],
     ['التبكير والمشي إلى المسجد','يُسنّ التبكير والمشي بسكينة، وعدم التخطي بين صفوف الناس.'],
     ['الإنصات للخطبة','يجب الإنصات للخطبة وترك الكلام والحركة والهاتف، وقال النبي: من تكلم يوم الجمعة والإمام يخطب فقد لغوت.','رواه البخاري (٩٣٤) ومسلم (٨٥١)'],
     ['تحية المسجد','إذا دخلت المسجد يوم الجمعة فلا تجلس حتى تصلي ركعتين، ولا تتخطّ الناس.'],
     ['ما يُقرأ في صلاة الجمعة','كان النبي يقرأ في صلاة الجمعة بسورة الجمعة والمنافقين، وربما قرأ بسبح والغاشية.'],
     ['الدعاء والذكر','يُكثر من الدعاء والذكر والصلاة على النبي في يوم الجمعة، ويرجو ساعة الإجابة في آخر النهار.']
   ].map(function(x){return '<div class="item" style="align-items:flex-start"><div style="flex:1"><div class="ttl">'+esc(x[0])+'</div><div class="sub" style="margin-top:3px;line-height:1.8">'+esc(x[1])+'</div></div></div>'}).join('')+'</div>'+
   '<div class="sec-t">أدعية يوم الجمعة</div>'+
   '<div class="card"><div style="font-family:AmiriQuran,serif;font-size:20px;line-height:2.1">اللَّهُمَّ إِنِّي أَسْأَلُكَ فِي هَذَا الْيَوْمِ الطَّيِّبِ الْمُبَارَكِ أَنْ تَغْفِرَ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، وَأَنْ تُصَلِّيَ وَتُسَلِّمَ عَلَى نَبِيِّنَا مُحَمَّدٍ.</div></div>'+
   '<div class="card" style="margin-top:10px"><div style="font-family:AmiriQuran,serif;font-size:20px;line-height:2.1">اللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدَيْنَا، وَارْحَمْنَا وَارْحَمْهُمْ، وَعَافِنَا وَعَافِهِمْ فِي الدُّنْيَا وَالْآخِرَةِ.</div></div>';
  var slw=store.get('salawat',{});var td=new Date().toDateString();if(slw.d!==td)slw={d:td,n:0};
  function drawSlw(){var e=$('#slwN');if(e)e.textContent=znum(slw.n)}
  drawSlw();
  $('#slwBtn').onclick=function(){slw.n++;store.set('salawat',slw);drawSlw();vibrate(18);toast('اللهم صلّ وسلم على نبينا محمد')};
  $('#khfPlay').onclick=function(){PLAY.surah=18;PLAY.audio=null;PLAY.fb=false;renderPlayer();togglePlay()};
});

/* ---------- settings ---------- */
var THEMES=[['blue','أسود وأزرق'],['rose','أسود وروز'],['gray','أسود ورمادي'],['white','أسود وأبيض'],['sand','أسود وبيج'],['light','فاتح'],['dark','غامق'],['multi','ألوان متعددة']];
var ADHANS=[['alafasy','مشاري راشد العفاسي','adhan-alafasy.mp3'],
 ['abdulbasit','عبد الباسط عبد الصمد','adhan-abdulbasit.mp3'],
 ['beautiful','أذان (١) · تسجيل حر CC0','2-1-adhan-beautiful.mp3'],
 ['aaqib','أذان (٢) · تسجيل حر CC0','1-adhan-aaqib.mp3'],
 ['ejaz','أذان (٣) · CC BY 3.0','3-1-adhan-ejaz.mp3'],
 ['custom','من هاتفي','']];
function adhanOk(a){return !!(a&&(a[2]||window.NoorNative))}
function adhanName(id){var a=ADHANS.filter(function(x){return x[0]===id})[0];return a?a[1]:'العفاسي'}
route(/^quiz$/,function(v){
  if(!DATA.quiz){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var Q=DATA.quiz.q||[],seen=store.get('quizSeen',[]);
  if(!Array.isArray(seen))seen=[];
  var bank=Q.concat(DATA.quizShard?DATA.quizShard.q:[]);
  var pool=bank.filter(function(x){return seen.indexOf(x.id)<0});
  if(!pool.length){
    if(DATA.quizTries<4){DATA.quizTries++;loadShard(function(){render()});v.innerHTML='<div class="empty">جارٍ تحضير أسئلة…</div>';return}
    seen=[];store.set('quizSeen',[]);DATA.quizTries=0;pool=bank.slice();
  }
  DATA.quizTries=0;
  var item=pool[Math.floor(Math.random()*pool.length)];
  var tp=(DATA.quiz.topics.filter(function(t){return t.id===item.t})[0]||{t:''}).t;
  var right=store.get('quizRight',0),wrong=store.get('quizWrong',0);
  v.innerHTML='<div class="sec-t">فكر وجاوب ⁉️<span>'+esc(tp)+'</span></div>'+
   '<div class="card quizcard"><div class="qq">'+arEsc(item.q)+'</div>'+
   '<div class="qopts" id="qopts">'+item.o.map(function(o,i){return '<button class="qopt" data-i="'+i+'">'+arEsc(o)+'</button>'}).join('')+'</div>'+
   '<div id="qres"></div></div>'+
   '<div class="small muted" style="margin:10px 2px;display:flex;justify-content:space-between"><span>'+arNum(DATA.quiz.n||bank.length)+' سؤال في البنك</span><span id="qstats">صح: '+arNum(right)+' · غلط: '+arNum(wrong)+'</span></div>'+
   '<div style="height:96px"></div>';
  var done=false;
  function answer(i){
    if(done)return; done=true;
    var ok=(i===item.a);
    $$('#qopts .qopt').forEach(function(b,k){
      b.disabled=true;
      if(k===item.a)b.classList.add('ok');
      if(k===i&&!ok)b.classList.add('no');
    });
    if(ok){right++;store.set('quizRight',right)}else{wrong++;store.set('quizWrong',wrong)}
    var s2=seen.slice(); s2.push(item.id); store.set('quizSeen',s2);
    vibrate(ok?15:30);
    document.getElementById('qres').innerHTML='<div class="qexp '+(ok?'ok':'no')+'">'+
      '<div class="qh">'+(ok?'إجابة صحيحة ✓':'إجابة غير صحيحة ✗')+'</div>'+
      (ok?'':'<div class="qright">الجواب الصح: '+arEsc(item.o[item.a])+'</div>')+
      '<div class="qe">'+arEsc(item.e)+'</div>'+
      (item.s?'<div class="qs">المصدر: '+arEsc(item.s)+'</div>':'')+
      '<button class="btn primary" id="qnext" style="margin-top:12px">سؤال جديد '+ic('chevL')+'</button></div>';
    document.getElementById('qnext').onclick=function(){render();window.scrollTo(0,0)};
    var st=document.getElementById('qstats'); if(st)st.textContent='صح: '+arNum(right)+' · غلط: '+arNum(wrong);
  }
  $$('#qopts .qopt').forEach(function(b){b.onclick=function(){answer(parseInt(b.getAttribute('data-i'),10))}});
});

function fmtClock(ms){try{return new Date(ms).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
function alarmTestMsg(r){
  if(!r)return 'تم إرسال طلب المنبه، والنسخة دي مش بترجّع تفاصيل — بص على شاشة الحالة تحت';
  if(r.indexOf('err:')===0)return 'تعذر ضبط المنبه ('+r.slice(4)+') — افتح «شغّل نور صح»';
  var q=r.split(':'),exact=q[1]==='exact',notif=q[2]==='notif';
  var m=exact?'اتظبط منبه دقيق بعد دقيقتين':'اتظبط منبه غير دقيق (النظام مش مدّي صلاحية المنبهات الدقيقة) وممكن يتأخر';
  if(!notif)m+=' · الإشعارات مقفولة فمش هتظهر شاشة أذان — افتح «شغّل نور صح»';
  return m;
}
function selfHealAlarms(){
  if(!window.NoorNative||!NoorNative.diag||!NoorNative.reschedule)return;
  try{
    var d=JSON.parse(NoorNative.diag());
    if(d.expect===false)return;
    if(d.nextClock)return;
    var r=NoorNative.reschedule();
    if(String(r).indexOf('ok')!==0)return;
    var today=new Date().toDateString();
    if(store.get('healWarn','')===today)return;
    store.set('healWarn',today);
    toast('المنبهات كانت اتلغت من النظام، وأعدت جدولتها');
  }catch(e){}
}
function checkNativePerms(){
  if(!window.NoorNative||!NoorNative.diag)return;
  try{
    var d=JSON.parse(NoorNative.diag()),bad=[];
    if(d.notif===false)bad.push('الإشعارات');
    if(d.full===false)bad.push('شاشة الأذان فوق القفل');
    if(d.exact===false)bad.push('المنبهات الدقيقة');
    if(d.battery===false)bad.push('تشغيل في الخلفية');
    if(d.overlay===false)bad.push('الظهور فوق التطبيقات');
    if(!bad.length)return;
    var today=new Date().toDateString();
    if(store.get('permWarn','')===today)return;
    store.set('permWarn',today);
    toast('عشان الأذان يشتغل صح ناقص: '+bad.join('، ')+' — افتح «شغّل نور صح»');
  }catch(e){}
}
function renderNativeDiag(el){
  var d=null;
  try{d=NoorNative.diag?JSON.parse(NoorNative.diag()):null}catch(e){d=null}
  if(!d){try{var i=JSON.parse(NoorNative.info());d={exact:i.exact,battery:i.batteryOk,nextName:i.nextName,nextClock:0,scheduledAt:i.scheduledAt,notif:true,full:true,lastFiredAt:0,lastFiredName:''}}catch(e2){el.innerHTML='';return}}
  var bad=[];
  if(d.notif===false)bad.push('الإشعارات');
  if(d.full===false)bad.push('شاشة الأذان فوق القفل');
  if(d.exact===false)bad.push('المنبهات الدقيقة');
  if(d.battery===false)bad.push('تشغيل في الخلفية');
  if(d.overlay===false)bad.push('الظهور فوق التطبيقات');
  var h='حالة المنبهات من النظام:<br>';
  h+='• الإشعارات: '+(d.notif===false?'مقفولة':'مسموحة')+'<br>';
  h+='• شاشة الأذان فوق القفل: '+(d.full===false?'مقفولة':'مسموحة')+'<br>';
  h+='• المنبهات الدقيقة: '+(d.exact===false?'مقفولة':'مسموحة')+'<br>';
  h+='• البطارية: '+(d.battery===false?'مقيّدة':'مستثناة من التقييد')+'<br>';
  if(d.overlay!==undefined)h+='• الظهور فوق التطبيقات: '+(d.overlay?'مسموح':'مقفول')+'<br>';
  h+='• المنبه القادم في النظام: '+(d.nextClock?esc(fmtClock(d.nextClock)):'لا يوجد منبه مجدول')+'<br>';
  h+='• آخر جدولة من التطبيق: '+(d.scheduledAt?esc(fmtClock(d.scheduledAt)+(d.nextName?' — '+d.nextName:'')):'—')+'<br>';
  h+='• آخر مرة وصل تنبيه: '+(d.lastFiredAt?esc(fmtClock(d.lastFiredAt)+(d.lastFiredName?' — '+d.lastFiredName:'')):'ولا مرة');
  if(d.lastScreenAt!==undefined)h+='<br>• آخر مرة فتحت شاشة الأذان: '+(d.lastScreenAt?esc(fmtClock(d.lastScreenAt)):'ولا مرة');
  if(d.lastScreenAt&&d.lastScreenPath==='fallback')h+=' (اتفتحت بالمسار الاحتياطي «الظهور فوق التطبيقات» بعد ما النظام رفض الشاشة الكاملة)';
  if(d.lastScreenAt&&d.lastScreenPath==='overlay')h+=' (بشاشة فوق التطبيقات من الخدمة نفسها)';
  if(d.fbOverlay!==undefined)h+='<br>• الظهور فوق التطبيقات وقت الأذان: '+(d.fbOverlay?'كان مسموح':'كان مقفول');
  if(d.fbAttempted)h+='<br>• حاولنا نفتح الشاشة بالمسار الاحتياطي ('+(d.fbVia==='alarmclock'?'منبه من النظام':'أمر مباشر')+')';
  if(d.preScreenAt!==undefined)h+='<br>• آخر مرة ظهر تنبيه اقتراب الصلاة: '+(d.preScreenAt?esc(fmtClock(d.preScreenAt))+(d.preScreenPath==='overlay'?' (شاشة صغيرة فوق التطبيقات)':''):'ولا مرة');
  if(d.nextRamadanAt!==undefined)h+='<br>• أقرب تنبيه رمضان/عيد مجدول: '+(d.nextRamadanAt?esc(fmtClock(d.nextRamadanAt)+(d.nextRamadanKind?' — '+d.nextRamadanKind:'')):'مفيش — إما مش رمضان، أو التنبيهات مقفولة');
  if(d.lastRamadanAt)h+='<br>• آخر تنبيه رمضان وصل: '+esc(fmtClock(d.lastRamadanAt)+(d.lastRamadanKind?' — '+d.lastRamadanKind:''));
  if(d.lastScreenErr)h+=' · خطأ: '+esc(d.lastScreenErr);
  h+='<br>• التشغيل التلقائي: مش بنقدر نتأكد منه من جوه التطبيق — أهم واحدة، من «شغّل نور صح»';
  if(bad.length)h+='<div style="margin-top:8px;color:var(--accent2);font-weight:700">ناقص: '+bad.join('، ')+' — افتح «شغّل نور صح»</div>';
  var _now=new Date();
  h+='<br><span style="opacity:.6">آخر تحديث: '+arNum(('0'+_now.getHours()).slice(-2))+':'+arNum(('0'+_now.getMinutes()).slice(-2))+'</span>';
  el.innerHTML=h;
}
function verLine(){var n=(DATA.quiz&&DATA.quiz.n)||store.get('quizTotal',0);return 'الإصدار '+arNum(APPVER)+' · بنك الأسئلة '+(n?arNum(n):'…')+' سؤالًا'}
route(/^settings$/,function(v){
  setTimeout(function(){try{wBatteryInto(v)}catch(e){}},0);
  v.innerHTML='<div class="sec-t">الإعدادات</div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:10px">المظهر</div><div class="chips" id="themes">'+
     THEMES.map(function(t){return '<button class="chip'+(S.theme===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><div class="row"><div style="flex:1"><div style="font-weight:800">حجم الخط</div>'+
     '<div class="small muted">يؤثر على النصوص والأذكار</div></div><button class="ic" id="fsDown">−</button><button class="ic" id="fsUp">+</button></div></div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:8px">الموقع</div>'+
     '<div class="row" style="gap:8px"><input class="search" id="city" value="'+esc(S.city)+'" placeholder="المدينة">'+
     '<button class="btn" id="geo">'+ic('compass')+'</button></div>'+
     '<div class="small muted" style="margin-top:8px">الإحداثيات: <span dir="ltr" style="display:inline-block">'+S.lat.toFixed(3)+', '+S.lon.toFixed(3)+'</span></div></div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:8px">طريقة حساب المواقيت</div>'+
     '<div class="chips" id="methods">'+Object.keys(METHODS).map(function(k){
       return '<button class="chip'+(S.method===k?' on':'')+'" data-m="'+k+'">'+esc(METHODS[k].n)+'</button>'}).join('')+'</div>'+
     '<div style="font-weight:800;margin:14px 0 8px">مذهب العصر</div><div class="chips" id="madhab">'+
     [['shafi','الجمهور'],['hanafi','الحنفي']].map(function(m){return '<button class="chip'+(S.madhab===m[0]?' on':'')+'" data-mad="'+m[0]+'">'+m[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;font-size:17px;margin-bottom:10px">مركز التنبيهات</div>'+
     '<div class="row"><div style="flex:1"><div style="font-weight:800">تنبيه الأذان</div>'+
     '<div class="small muted">المفتاح الرئيسي لمنبهات الصلاة. إذا أُغلق فلن يصلك أذان ولا تنبيه.</div></div><div class="switch'+(S.notify?' on':'')+'" id="notif"></div></div>'+
     '<div class="row" style="margin-top:12px"><div style="flex:1"><div style="font-weight:800">صامت أثناء الصلاة</div>'+
     '<div class="small muted">يكتم الأذان والتنبيهات من الأذان حتى الإقامة + ١٠ دقائق، دون تغيير رنين الهاتف.</div></div><div class="switch'+(S.silent?' on':'')+'" id="silentSw"></div></div>'+
     '<div style="margin-top:12px"><div style="font-weight:800">تنبيه قبل الأذان</div>'+
     '<div class="small muted">إشعار وشاشة باسم الصلاة قبل الوقت بالمدة التي تختارها.</div>'+
     '<div class="chips" id="preMinChips" style="margin-top:10px">'+[5,10,15,20].map(function(m){
        return '<button class="chip'+(preMin()===m?' on':'')+'" data-pm="'+m+'">'+arNum(m)+' دقائق</button>'}).join('')+
        '<button class="chip'+(preMin()===0?' on':'')+'" data-pm="0">إيقاف</button></div></div>'+
     '<div class="row" style="margin-top:12px"><div style="flex:1"><div style="font-weight:800">صوت الأذان</div>'+
     '<div class="small muted">يشغّل صوت الأذان، وتبقى الشاشة والإشعار عاملين.</div></div><div class="switch'+(S.adhan?' on':'')+'" id="adhanSw"></div></div>'+
     '<div class="small muted" style="margin:14px 0 4px;line-height:1.8">تنبيهات الذكر والصيام — بتشتغل حتى والتطبيق مقفول.</div>'+
     [['notifAm','أذكار الصباح','«أصبحنا وأصبح الملك لله» بعد الفجر بساعة'],
      ['notifPm','أذكار المساء','«أمسينا وأمسى الملك لله» بعد المغرب بعشرين دقيقة'],
      ['notifFast','صيام الاثنين والخميس','تذكير مساء اليوم الذي قبله: «تذكير غدًا صيام الاثنين»'],
      ['notifNight','قيام الليل','الساعة ١١ مساءً: «ومن الليل فتهجد به»'],
      ['notifSalawat','الصلاة على النبي','كل نصف ساعة من ٨ صباحًا إلى ١٠ مساءً']
     ].map(function(x){
       return '<div class="row" style="margin-top:10px"><div style="flex:1"><div style="font-weight:700">'+x[1]+'</div>'+
         '<div class="small muted">'+x[2]+'</div></div><div class="switch'+(S[x[0]]?' on':'')+'" data-nk="'+x[0]+'"></div></div>'}).join('')+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">أصوات التنبيه من أصوات الجهاز نفسه (تحويل النص إلى كلام)، فقد تختلف من هاتف لآخر.</div>'+
     '<button class="btn" id="adhanTest" style="width:100%;margin-top:12px">'+ic('play')+' تجربة صوت الأذان</button>'+
     (window.NoorNative?'<button class="btn" id="alarmTest" style="width:100%;margin-top:10px">'+ic('bell')+' اختبر المنبه بعد دقيقتين — أغلق التطبيق وانتظر</button>'+
     '<button class="btn" id="preTest" style="width:100%;margin-top:8px">'+ic('bell')+' اختبر تنبيه «اقترب وقت الصلاة» بعد دقيقتين</button>'+
     '<div class="small muted" style="margin-top:6px">جرّبها وأنت فاتح تطبيق تاني أو الشاشة مقفولة — ده أصعب اختبار، ولو الشاشة فتحت يبقى الإعداد سليم.</div><div class="small muted" id="nativeStatus" style="margin-top:10px;line-height:1.9"></div>':'')+
     (window.NoorNative
       ?'<button class="btn" id="setupBtn" style="width:100%;margin-top:14px">'+ic('bell')+' تشغيل نور صح — الإذونات والتشغيل التلقائي</button>'
       :'<div class="row" style="margin-top:14px"><div style="flex:1"><div style="font-weight:800">إشعارات النظام</div>'+
       '<div class="small muted">إشعار يظهر خارج التطبيق عند دخول الوقت، والتطبيق مفتوح أو في الخلفية</div></div>'+
       '<button class="btn" id="sysNotifBtn">'+((typeof Notification!=='undefined'&&Notification.permission==='granted')?'مفعّلة':'تشغيل')+'</button></div>')+
     '<div style="font-weight:800;margin:16px 0 8px">صوت المؤذن</div><div class="chips" id="adhans">'+
       ADHANS.map(function(a){var ok=adhanOk(a);return '<button class="chip'+((S.adhanSound||S.adhanReciter)===a[0]?' on':'')+'" data-a="'+a[0]+'"'+(ok?'':' disabled style="opacity:.45"')+'>'+a[1]+(ok?'':' · قريبًا')+'</button>'}).join('')+'</div>'+
     (window.NoorNative
       ?'<button class="btn" id="pickAdhan" style="width:100%;margin-top:10px">'+ic('play')+' اختيار ملف أذان من الهاتف</button>'
       :'<div class="small muted" style="margin-top:10px;line-height:1.8">اختيار ملف أذان من ذاكرة الهاتف متاح في تطبيق الأندرويد.</div>')+
     '<div class="row" style="margin-top:14px"><div style="flex:1"><div style="font-weight:800">صوت مختلف لكل صلاة</div>'+
       '<div class="small muted">تختار لكل صلاة أذانها على حدة</div></div><div class="switch'+(S.soundsPerPrayer?' on':'')+'" id="perPrayerSw"></div></div>'+
     (S.soundsPerPrayer?PRAYERS.map(function(p){
        var cur=(S.sounds&&S.sounds[p[0]])||'';
        return '<div class="row" style="margin-top:8px"><div style="flex:1;font-weight:700">'+p[1]+'</div>'+
          '<select class="sel" data-snd="'+p[0]+'" style="max-width:190px;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:inherit">'+
          '<option value=""'+(cur===''?' selected':'')+'>الافتراضي</option>'+
          ADHANS.filter(adhanOk).map(function(a){return '<option value="'+a[0]+'"'+(cur===a[0]?' selected':'')+'>'+a[1]+'</option>'}).join('')+
          '</select></div>'}).join(''):'')+
     '<div class="row" style="margin-top:14px"><div style="flex:1"><div style="font-weight:800">مستوى صوت الأذان</div>'+
       '<div class="small muted">صوت الأذان نفسه، لا صوت الإشعارات</div></div><span id="volLbl" style="font-weight:800">'+arNum(S.adhanVol||90)+'٪</span></div>'+
     '<input type="range" id="volRange" min="10" max="100" step="5" value="'+(S.adhanVol||90)+'" style="width:100%;margin-top:8px">'+
     '<div class="small muted" style="margin-top:8px;line-height:1.8">الأصوات (١) و(٢) تسجيلان برخصة CC0، و(٣) برخصة CC BY 3.0 من ويكيميديا كومنز — التفاصيل في «المصادر» أسفل الصفحة.</div></div>'+
   
   '<div class="card" style="margin-top:12px"><div style="font-weight:800;margin-bottom:6px">مواقيت الإقامة</div>'+
     '<div class="small muted" style="margin-bottom:10px">فاصل الإقامة بعد الأذان بالدقائق، إعداد شخصي لك وليس مواقيت إقامة مسجد بعينه</div>'+
     PRAYERS.map(function(p){
       var v=S.iqama[p[0]]||0;
       return '<div class="row" style="padding:6px 0"><div style="flex:1;font-weight:700">'+p[1]+'</div>'+
         '<button class="ic" data-iq="'+p[0]+'" data-d="-1">−</button>'+
         '<span style="min-width:56px;text-align:center;font-weight:800">'+arNum(v)+' د</span>'+
         '<button class="ic" data-iq="'+p[0]+'" data-d="1">+</button>'+
         '<div class="switch'+((S.mute&&S.mute[p[0]])?' on':'')+'" data-mt="'+p[0]+'" style="margin-inline-start:12px" title="كتم أذان هذه الصلاة"></div></div>'}).join('')+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">المفتاح الأخير يكتم صوت أذان هذه الصلاة وحدها (ويبقى الإشعار يصلك).</div></div>'+
   '<div class="card" style="margin-top:12px"><div style="font-weight:800">التلاوات المحفوظة</div>'+
     '<div class="small muted" id="dlStat2">جارٍ الحساب…</div>'+
     '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="dlAll" style="flex:1">تحميل القرآن كامل</button>'+
     '<button class="btn" id="dlClear">حذف</button></div></div>'+
   '<div class="sec-t">عن التطبيق</div>'+
   '<div class="sec-t">المصادر والمراجع<span>لكل قسم</span></div>'+
   '<div class="card small muted" style="line-height:2.05">'+[
     ['القرآن الكريم','رسم عثماني (حفص عن عاصم) من مشروع تنزيل، مع تبسيط علامات الوقف؛ والتلاوات من mp3quran.net'],
     ['الأحاديث','البخاري ومسلم والترمذي وأبو داود، ودرجة كل حديث مذكورة تحته كما قالها أهل العلم'],
     ['الأذكار والأدعية','حصن المسلم للشيخ سعيد بن وهف القحطاني، ومرجع كل ذكر مذكور تحته'],
     ['السيرة','سيرة ابن هشام، والطبقات لابن سعد، وزاد المعاد لابن القيم'],
     ['الفقه','أحكام مختصرة على ما عليه الجمهور، مع بيان الخلاف عند وجوده'],
     ['التقويم الهجري','تقويم أم القرى (١ رمضان ١٤٤٨ = ٨ فبراير ٢٠٢٧)'],
     ['مواقيت الصلاة','حساب فلكي على جهازك، والطريقة قابلة للتغيير: الهيئة المصرية العامة للمساحة، رابطة العالم الإسلامي، أم القرى، ISNA، كراتشي'],
     ['الأذان','بصوت الشيخ مشاري راشد العفاسي وعبد الباسط عبد الصمد (ملفات داخل التطبيق)، مع ثلاثة تسجيلات حرة: «Beautiful adhan» و«The Adhan — Aaqib Azeez» برخصة CC0، و«Call to prayer — ejaz215» برخصة CC BY 3.0 من ويكيميديا كومنز (commons.wikimedia.org).'],
     ['التفسير','التفسير الميسر — إنتاج مجمع الملك فهد لطباعة المصحف الشريف، مأخوذ من QuranEnc.com (نسخة ٨ ديسمبر ٢٠٢٦) ويُعرض بدون تعديل'],
     ['الخطوط','Cairo و Amiri Quran — خطوط مفتوحة المصدر']
   ].map(function(x){return '<div style="padding:7px 0;border-bottom:1px solid var(--line)"><b style="color:var(--accent2)">'+x[0]+'</b><div style="margin-top:2px">'+x[1]+'</div></div>'}).join('')+'</div>'+
   '<div class="card small muted" style="line-height:1.95">نُور | NOOR — رفيقك في طريق الطاعة والهداية.<br>'+
   'القرآن: نص عثماني من مشروع تنزيل، والتلاوات من mp3quran.net.<br>'+
   'الأذكار: حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني.<br>'+
   'القصص والأدعية: من القرآن الكريم والصحيحين وكتب السيرة المعتمدة.<br>'+
   'المواقيت تُحسب على جهازك، والتطبيق يعمل بدون إنترنت بعد التثبيت.<br><br>'+
   'نُور تطبيق إسلامي شامل: مواقيت الصلاة والإقامة والأذان، القرآن الكريم كاملًا، الأذكار والأدعية، السيرة والقصص، '+
   'وبنك أسئلة دينية يزيد على مئة ألف سؤال — يعمل بدون إنترنت بعد التثبيت.<br><br>'+
   'صاحب التطبيق: علي خلف — مسلم يحب أن ينفع الناس بما تعلّم.<br>'+
   'إن انتفعت بنُور فادعُ لصاحبه ولوالديه، وللمسلمين أجمعين.<br><br>'+
   '© ٢٠٢٦ علي خلف — جميع الحقوق محفوظة ali<br>'+
   '<span id="verLine" style="opacity:.7">'+verLine()+'</span></div>'+

   '<div class="card" style="margin-top:12px"><button class="btn" id="resetAll" style="width:100%">'+ic('refresh')+' تصفير كل البيانات</button></div>';
  $$('#methods .chip').forEach(function(b){b.onclick=function(){S.method=b.getAttribute('data-m');saveS();render()}});
  $$('#madhab .chip').forEach(function(b){b.onclick=function(){S.madhab=b.getAttribute('data-mad');saveS();render()}});
  $$('#themes .chip').forEach(function(b){b.onclick=function(){S.theme=b.getAttribute('data-t');saveS();applyTheme();render()}});
  $('#fsUp').onclick=function(){S.fs=Math.min(1.35,(S.fs||1)+0.08);saveS();applyFont()};
  $('#fsDown').onclick=function(){S.fs=Math.max(0.85,(S.fs||1)-0.08);saveS();applyFont()};
  $('#geo').onclick=function(){
    if(!navigator.geolocation){toast('لا يدعم تحديد الموقع');return}
    toast('جارٍ تحديد موقعك…');
    navigator.geolocation.getCurrentPosition(function(p){
      S.lat=p.coords.latitude;S.lon=p.coords.longitude;S.city='موقعي';saveS();toast('تم تحديد موقعك ✓');render();
    },function(){toast('تعذر تحديد الموقع، اكتب اسم مدينتك')},{timeout:8000});
  };
  $('#city').onchange=function(e){
    var name=e.target.value.trim();
    if(!name)return;
    S.city=name;saveS();
    geocodeCity(name).then(function(r){
      if(r){S.lat=r.lat;S.lon=r.lon;saveS();toast('تم ضبط إحداثيات '+name);render()}
      else toast('لم أجد المدينة، استخدم زر تحديد الموقع')
    });
  };
  $('#notif').onclick=function(){S.notify=!S.notify;saveS();render()};
  $$('#preMinChips .chip').forEach(function(b){b.onclick=function(){
    var m=+b.getAttribute('data-pm');S.preMin=m;S.pre5=(m>0);if(m>0)S.preLast=m;saveS();render();
    toast(m?('سيُرسل تنبيه قبل الأذان بـ'+arNum(m)+' دقائق'):'تم إيقاف تنبيه ما قبل الأذان')}});
  $('#silentSw').onclick=function(){S.silent=!S.silent;saveS();render();toast(S.silent?'صامت أثناء الصلاة: مفعّل':'صامت أثناء الصلاة: متوقف')};
  $$('.switch[data-nk]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-nk');S[k]=!S[k];saveS();render();toast(S[k]?'تم التشغيل':'تم الإيقاف')}});
  $('#adhanSw').onclick=function(){S.adhan=!S.adhan;saveS();render();toast(S.adhan?'سيُشغّل الأذان عند دخول الوقت':'تم إيقاف صوت الأذان')};
  $('#adhanTest').onclick=function(){if(window.NoorNative&&window.NoorNative.testAdhan){NoorNative.testAdhan();return}playAdhan('', '')};
  var _atb=$('#alarmTest'); if(_atb)_atb.onclick=function(){
    var r=null;try{r=NoorNative.testAlarm(2)}catch(e){toast('تعذر ضبط المنبه');return}
    toast(alarmTestMsg(r));
  };
  var _ptb=$('#preTest'); if(_ptb)_ptb.onclick=function(){
    var r=null;try{r=NoorNative.testPre(2)}catch(e){toast('تعذر ضبط التنبيه');return}
    if(r&&r.indexOf('ok:')===0)toast('اتظبط تنبيه اقتراب الصلاة بعد دقيقتين — سيب التطبيق وانتظر');
    else toast('تعذر ضبط التنبيه ('+String(r||'').replace('err:','')+')');
  };
  var _ns=$('#nativeStatus'); if(_ns&&window.NoorNative){renderNativeDiag(_ns);_ns.onclick=function(){renderNativeDiag(_ns)};}
  var _stb=$('#setupBtn'); if(_stb)_stb.onclick=function(){try{NoorNative.setup()}catch(e){}};
  var _snb=$('#sysNotifBtn'); if(_snb)_snb.onclick=function(){
    if(typeof Notification==='undefined'){toast('جهازك لا يدعم إشعارات النظام');return}
    var done=function(){S.sysNotif=(Notification.permission==='granted');saveS();
      if(S.sysNotif){toast('تم تشغيل إشعارات النظام');try{new Notification('نُور',{body:'الإشعارات تعمل ✓'})}catch(e){}}
      else toast('لم يتم السماح بالإشعارات');render()};
    if(Notification.permission==='granted'){S.sysNotif=true;saveS();toast('إشعارات النظام مفعّلة');render();return}
    Notification.requestPermission().then(done).catch(done);
  };
  $$('#adhans .chip').forEach(function(b){b.onclick=function(){
    var id=b.getAttribute('data-a');var a=ADHANS.filter(function(x){return x[0]===id})[0];
    if(!adhanOk(a)){toast('صوت هذا المؤذن متاح في نسخة الأندرويد بس');return}
    if(id==='custom'){pickFromPhone();return}
    S.adhanSound=id;S.adhanReciter=(id==='alafasy'||id==='abdulbasit')?id:S.adhanReciter;saveS();render();toast('صوت الأذان: '+a[1])}});
  var _pk=$('#pickAdhan'); if(_pk)_pk.onclick=function(){pickFromPhone()};
  var _pp=$('#perPrayerSw'); if(_pp)_pp.onclick=function(){S.soundsPerPrayer=!S.soundsPerPrayer;saveS();render()};
  $$('select[data-snd]').forEach(function(sel){sel.onchange=function(){
    if(!S.sounds)S.sounds={};S.sounds[sel.getAttribute('data-snd')]=sel.value;saveS();
    toast(sel.value?('صوت '+adhanName(sel.value)+' لهذه الصلاة'):'رجعت للصوت الافتراضي')}});
  var _vr=$('#volRange'); if(_vr){_vr.oninput=function(){S.adhanVol=+_vr.value;var l=$('#volLbl');if(l)l.textContent=arNum(S.adhanVol)+'٪'};
    _vr.onchange=function(){saveS();toast('مستوى صوت الأذان: '+arNum(S.adhanVol)+'٪')};}
  $$('[data-iq]').forEach(function(b){b.onclick=function(){
    var k=b.getAttribute('data-iq'),d=parseInt(b.getAttribute('data-d'),10);
    S.iqama[k]=Math.max(0,Math.min(60,(S.iqama[k]||0)+d));saveS();render()}});
  $$('.switch[data-mt]').forEach(function(b){b.onclick=function(){
    var k=b.getAttribute('data-mt');if(!S.mute)S.mute={};S.mute[k]=!S.mute[k];saveS();render();
    toast(S.mute[k]?('تم كتم أذان '+k):'تم تشغيل أذان الصلاة')}});
  $('#dlAll').onclick=function(){bulkStart();go('#/quran')};
  $('#dlClear').onclick=function(){if(confirm('حذف كل التلاوات المحفوظة؟'))clearAudio()};
  countSaved().then(function(c){var e=document.getElementById('dlStat2');if(e)e.textContent=arNum(c)+' سورة محفوظة (تعمل بدون إنترنت)'});
  if(navigator.storage&&navigator.storage.estimate){navigator.storage.estimate().then(function(est){
    var mb=(est.usage/1048576).toFixed(0);var t=$('#dlStat2');
    if(t)t.textContent=t.textContent+' · '+arNum(mb)+' ميجابايت على جهازك';
  }).catch(function(){})}
  var _vl=$('#verLine');
  if(_vl&&!((DATA.quiz&&DATA.quiz.n)||store.get('quizTotal',0))){
    loadOne('quiz').then(function(){var el=$('#verLine');if(el)el.innerHTML=verLine()}).catch(function(){});
  }
  $('#resetAll').onclick=function(){
    if(confirm('تصفير كل البيانات والإعدادات؟')){try{localStorage.clear()}catch(e){}location.reload()}
  };
});
function applyFont(){document.body.style.fontSize=(15*(S.fs||1)).toFixed(2)+'px'}
var CITIES={ 'الجيزة':[30.0131,31.2089],'القاهرة':[30.0444,31.2357],'الإسكندرية':[31.2001,29.9187],
 'المنصورة':[31.0409,31.3785],'أسيوط':[27.1809,31.1837],'الأقصر':[25.6872,32.6396],'أسوان':[24.0889,32.8998],
 'طنطا':[30.7865,31.0004],'بورسعيد':[31.2653,32.3019],'السويس':[29.9668,32.5498],'الزقازيق':[30.5877,31.5020],
 'دمياط':[31.4165,31.8133],'الفيوم':[29.3084,30.8428],'بني سويف':[29.0661,31.0994],'المنيا':[28.0871,30.7618],
 'سوهاج':[26.5591,31.6957],'قنا':[26.1551,32.7160],'شرم الشيخ':[27.9158,34.3300],'الغردقة':[27.2579,33.8116],
 'مكة المكرمة':[21.3891,39.8579],'المدينة المنورة':[24.5247,39.5692],'الرياض':[24.7136,46.6753],
 'جدة':[21.4858,39.1925],'دبي':[25.2048,55.2708],'الدوحة':[25.2854,51.5310],'الكويت':[29.3759,47.9774],
 'المنامة':[26.2285,50.5860],'مسقط':[23.5880,58.3829],'عمّان':[31.9454,35.9284],'القدس':[31.7683,35.2137],
 'بيروت':[33.8938,35.5018],'دمشق':[33.5138,36.2765],'بغداد':[33.3152,44.3661],'الخرطوم':[15.5007,32.5599],
 'تونس':[36.8065,10.1815],'الجزائر':[36.7538,3.0588],'الدار البيضاء':[33.5731,-7.5898],'طرابلس':[32.8872,13.1913],
 'إستانبول':[41.0082,28.9784],'لندن':[51.5074,-0.1278],'باريس':[48.8566,2.3522],'برلين':[52.5200,13.4050],
 'نيويورك':[40.7128,-74.0060],'تورونتو':[43.6532,-79.3832] };
function geocodeCity(name){
  var key=Object.keys(CITIES).filter(function(k){return k===name||k.indexOf(name)>=0})[0];
  if(key)return Promise.resolve({lat:CITIES[key][0],lon:CITIES[key][1]});
  return fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=ar&q='+encodeURIComponent(name))
    .then(function(r){return r.json()}).then(function(j){
      if(j&&j[0])return {lat:parseFloat(j[0].lat),lon:parseFloat(j[0].lon)};
      return null}).catch(function(){return null});
}

/* ---------- صامت أثناء الصلاة ---------- */
function inSilentWindow(t,mins){
  if(!S.silent)return false;
  var ps=['fajr','dhuhr','asr','maghrib','isha'];
  for(var i=0;i<ps.length;i++){
    var st=Math.round(t[ps[i]]*60), en=st+Math.round((S.iqama[ps[i]]||0)+10);
    if(mins>=st&&mins<en)return true;
  }
  return false;
}


/* ---------- الصلاحيات الناقصة (أذان وإشعارات) ---------- */
function nativeGaps(){
  try{
    if(!(window.NoorNative&&NoorNative.diag))return null;
    var d=JSON.parse(NoorNative.diag()||'{}'),g=[];
    if(d.notif===false)g.push('الإشعارات');
    if(d.full===false){g.push('شاشة الأذان فوق القفل');if(d.overlay===false)g.push('الظهور فوق التطبيقات')}
    if(d.exact===false)g.push('المنبهات الدقيقة');
    if(d.battery===false)g.push('التشغيل في الخلفية');
    return g;
  }catch(e){return null}
}
function fillPermBanner(){
  var el=document.getElementById('permBanner');if(!el)return;
  var g=nativeGaps();
  if(!g||!g.length){el.innerHTML='';return}
  el.innerHTML='<div class="card" style="border:1px solid var(--accent2);margin-bottom:12px">'+
    '<div style="font-weight:800;color:var(--accent2);margin-bottom:6px">الأذان والتنبيهات مش هيشتغلوا كاملين</div>'+
    '<div class="small" style="line-height:1.9">ناقص: '+g.map(function(x){return esc(x)}).join('، ')+'</div>'+
    '<button class="btn primary" id="permFix" style="width:100%;margin-top:10px">شغّل نور صح</button></div>';
  var b=document.getElementById('permFix');
  if(b)b.onclick=function(){try{NoorNative.setup()}catch(e){}};
}
function nativePermCheck(){
  var g=nativeGaps();
  if(!g||!g.length)return;
  try{if(!sessionStorage.getItem('noorPermAsk')){sessionStorage.setItem('noorPermAsk','1');NoorNative.setup()}}catch(e){}
}

/* ---------- boot ---------- */
function boot(){
  applyTheme();applyFont();buildNav();
  setTimeout(nativePermCheck,1800);
  $('#btnSettings').onclick=function(){go('#/settings')};
  $('#btnTheme').onclick=function(){
    var i=THEMES.map(function(t){return t[0]}).indexOf(S.theme);
    S.theme=THEMES[(i+1)%THEMES.length][0];saveS();applyTheme();toast(THEMES.filter(function(t){return t[0]===S.theme})[0][1]);
  };
  var lastAlert='';
  setInterval(function(){
    var t=todayTimes(0),now=new Date(),mins=now.getHours()*60+now.getMinutes();
    var day=now.toDateString();
    var q=inSilentWindow(t,mins);
    try{fillPermBanner()}catch(e){}
    PRAYERS.forEach(function(p){
      var m2=Math.round(t[p[0]]*60);
      var pm=preMin();
      if(S.notify&&pm>0&&mins>=m2-pm&&mins<=m2-pm+2&&lastAlert!=='pre'+p[0]+day){
        lastAlert='pre'+p[0]+day;vibrate(200);
        toast('اقتربت صلاة '+p[1]+' · باقي '+arNum(pm)+' دقائق');
        if(!q){say('اقتربت صلاة '+p[1]);sysNotify('اقتربت صلاة '+p[1],'باقي '+arNum(pm)+' دقائق')}
      }
      if(S.notify&&mins>=m2&&mins<=m2+3&&lastAlert!=='ad'+p[0]+day){
        lastAlert='ad'+p[0]+day;vibrate(300);
        toast('حان الآن وقت صلاة '+p[1]);
        if(!q){sysNotify('نُور · حان وقت الصلاة','حان الآن وقت صلاة '+p[1]+' · '+fmt12(t[p[0]]));
          if(S.adhan)playAdhan(p[1],fmt12(t[p[0]]))}
      }
    });
    /* أذكار الصباح والمساء */
    var mF=Math.round(t.fajr*60),mM=Math.round(t.maghrib*60);
    if(S.notifAm&&mins>=mF+60&&mins<=mF+63&&lastAlert!=='am'+day){
      lastAlert='am'+day;vibrate(120);
      toast('أذكار الصباح: أصبحنا وأصبح الملك لله');
      if(!q){sysNotify('أذكار الصباح','أصبحنا وأصبح الملك لله — وقت أذكار الصباح');say('أصبحنا وأصبح الملك لله')}
    }
    if(S.notifPm&&mins>=mM+20&&mins<=mM+23&&lastAlert!=='pm'+day){
      lastAlert='pm'+day;vibrate(120);
      toast('أذكار المساء: أمسينا وأمسى الملك لله');
      if(!q){sysNotify('أذكار المساء','أمسينا وأمسى الملك لله — وقت أذكار المساء');say('أمسينا وأمسى الملك لله')}
    }
    /* قيام الليل ١١م */
    if(S.notifNight&&mins>=23*60&&mins<=23*60+3&&lastAlert!=='ng'+day){
      lastAlert='ng'+day;vibrate(150);
      toast('قيام الليل: ومن الليل فتهجد به');
      sysNotify('قيام الليل','ومن الليل فتهجد به نافلة لك');
      if(!q)say('ومن الليل فتهجد به');
    }
    /* صيام الاثنين والخميس: تنبيه مساء اليوم الذي قبله */
    if(S.notifFast&&mins>=20*60&&mins<=20*60+3&&lastAlert!=='fs'+day){
      var wd=now.getDay();
      if(wd===0||wd===3){
        var nm=wd===0?'الاثنين':'الخميس';
        lastAlert='fs'+day;vibrate(120);
        toast('تذكير غدًا صيام '+nm);
        sysNotify('نُور','تذكير غدًا صيام '+nm+' — لا تنسَ السحور');
      }
    }
    /* رمضان: منبه السحور ومدفع الإفطار — في الأندرويد المسار الأصلي هو المسؤول */
    var hh=hijri(now);
    if(!window.NoorNative&&hh.m===9){
      var mFa=Math.round(t.fajr*60),mMg=Math.round(t.maghrib*60);
      var sMin=S.suhoorMin||30;
      if(S.suhoor&&mins===mFa-sMin&&lastAlert!=='sh'+day){
        lastAlert='sh'+day;vibrate(180);
        toast('تذكير السحور · باقي '+arNum(sMin)+' دقيقة على الفجر');
        sysNotify('نُور · السحور','باقي '+arNum(sMin)+' دقيقة على أذان الفجر — لا تنسَ السحور');
        if(!q)say('تذكير السحور، باقي '+arNum(sMin)+' دقيقة على الفجر');
      }
      if(S.cannon&&mins===mMg-1&&lastAlert!=='cn'+day){
        lastAlert='cn'+day;vibrate(200);
        toast('مدفع الإفطار · باقي دقيقة على المغرب');
        if(!q)playSound('iftar-cannon.mp3',.95);
      }
      if(S.iftarDua&&mins===mMg+2&&lastAlert!=='if'+day){
        lastAlert='if'+day;vibrate(120);
        toast('دعاء الإفطار: ذهب الظمأ وابتلّت العروق');
        sysNotify('دعاء الإفطار','ذهب الظمأ وابتلّت العروق وثبت الأجر إن شاء الله');
      }
    }
    /* تكبيرات العيد */
    var isFitrDay=(hh.m===10&&hh.d===1), isAdhaDay=(hh.m===12&&hh.d===10);
    var isFitrEve=(hh.m===9&&(hh.d===29||hh.d===30)), isAdhaEve=(hh.m===12&&hh.d===9);
    var isEidWin=(isFitrDay||isAdhaDay||isFitrEve||isAdhaEve);
    if(S.takbir&&isEidWin){
      var tStart=(isFitrDay||isAdhaDay)?(S.takbirEve?0:Math.round(t.fajr*60)):Math.round(t.maghrib*60);
      var eidEnd=(isFitrDay||isAdhaDay)?(Math.round(t.sunrise*60)+20):24*60;
      var tStop=store.get('takbirStop','');
      if(mins>=eidEnd){if(window.__tak)stopTakbir(false);if(window.__takStarted){showTakbar(false);window.__takStarted=0}}
      else if(mins>=tStart&&tStop!==day&&!window.__tak&&!window.__takStarted){
        if(window.NoorNative&&NoorNative.startTakbir){window.__takStarted=1;try{NoorNative.startTakbir();showTakbar(true,false)}catch(e){}}
        else playTakbir();
      }
    }else if(window.__tak){stopTakbir(false)}
    /* الصلاة على النبي كل ٣٠ دقيقة */
    if(S.notifSalawat&&mins>=8*60&&mins<=22*60&&mins%30===0&&lastAlert!=='sw'+day+mins){
      lastAlert='sw'+day+mins;
      toast('اللهم صلّ وسلم على نبينا محمد');
      sysNotify('اللهم صلّ وسلم على نبينا محمد','صلاة على النبي — كل نصف ساعة ذكر وتذكير');
      if(!q){say('اللهم صل وسلم على نبينا محمد',sayIdx++);}
    }
  },20000);
  setTimeout(applyFatiha,2000);
  var sp=$('#splash');
  function playVoice(){
    try{
      if(sessionStorage.getItem('noorVoice'))return;
      var a=new Audio('splash-voice.mp3');a.volume=.95;
      var pr=a.play();
      if(pr&&pr.catch){pr.then(function(){try{sessionStorage.setItem('noorVoice','1')}catch(e){}}).catch(function(){
        var once=function(){try{a.play();sessionStorage.setItem('noorVoice','1')}catch(e){}
          document.removeEventListener('touchstart',once);document.removeEventListener('click',once)};
        document.addEventListener('touchstart',once,{once:true});
        document.addEventListener('click',once,{once:true});
      })}
    }catch(e){}
  }
  function enter(){
    if(sp.classList.contains('out'))return;
    sp.classList.add('out');
    playVoice();
    setTimeout(function(){sp.style.display='none'},600);
  }
  sp.addEventListener('click',enter);
  setTimeout(enter,3200);
  loadData().then(function(){
    window.addEventListener('hashchange',render);
    render();
    setTimeout(checkNativePerms,2500);
    setTimeout(selfHealAlarms,1800);
    document.addEventListener("visibilitychange",function(){if(!document.hidden){var _ns=$("#nativeStatus");if(_ns&&window.NoorNative)renderNativeDiag(_ns);setTimeout(selfHealAlarms,600)}});
    if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').then(function(r){r.update()}).catch(function(){})}
    if(navigator.storage&&navigator.storage.persist){try{navigator.storage.persist().catch(function(){})}catch(e){}}
  });
}

/* ================= اتبع سنة نبيك ================= */
ICONS.drop='<path d="M12 3.2c3.3 4.1 5.6 7 5.6 9.7a5.6 5.6 0 0 1-11.2 0c0-2.7 2.3-5.6 5.6-9.7Z"/><path d="M9.6 13.4a2.4 2.4 0 0 0 2.4 2.4"/>';
ICONS.dhikr='<path d="M12 3.5a8.5 8.5 0 1 1-8.5 8.5"/><path d="M12 3.5A8.5 8.5 0 0 1 20.5 12"/><circle cx="12" cy="12" r="2.1"/><path d="M3.5 12h2.2M18.3 12h2.2"/>';
ICONS.cup='<path d="M6 7h9.5v6.5A4.5 4.5 0 0 1 11 18h-1a4.5 4.5 0 0 1-4-4.5Z"/><path d="M15.5 8.5h1.7a2.3 2.3 0 0 1 0 4.6h-1.7"/><path d="M5.4 21h11"/>';
ICONS.shirt='<path d="M9 3.5 12 5l3-1.5 4 2.6-1.7 3.1-1.8-.8V20.5H7.5V8.4l-1.8.8L4 6.1Z"/>';
var SN_IC={prayer:'pray',calendar:'cal',dhikr:'dhikr',drop:'drop',cup:'cup',shirt:'shirt',sun:'sun',mosque:'mosque',moon:'moon',compass:'compass'};
function snIcon(n){n=SN_IC[n]||n;return ic(ICONS[n]?n:'star')}
function snData(){return DATA.sunnah||null}
function snItems(cat){
  var d=snData();if(!d)return [];
  return (d.items||[]).filter(function(i){return !cat||i.category===cat});
}
function snCatById(id){
  var d=snData();if(!d)return null;var out=null;
  (d.categories||[]).forEach(function(c){if(c.id===id)out=c});
  return out;
}
function snCats(){
  var d=snData();if(!d)return [];
  var n={};(d.items||[]).forEach(function(i){n[i.category]=(n[i.category]||0)+1});
  return (d.categories||[]).slice().sort(function(a,b){return (a.order||0)-(b.order||0)}).map(function(c){
    return {id:c.id,title:c.title,icon:c.icon,n:n[c.id]||0};
  });
}
function snItemById(id){
  var items=snItems(null);
  for(var i=0;i<items.length;i++)if(items[i].id===id)return items[i];
  return null;
}
function snCount(n){
  if(!n)return '—';
  if(n===1)return 'سنة واحدة';
  if(n===2)return 'سنتان';
  return n+' سنة';
}
function snGrade(it){
  var g=it.grade||'',by=it.graded_by||'';
  var book=(it.evidence&&it.evidence.book)||'';
  var author=book.replace(/^صحيح\s+/,'').trim();
  var verb=(by&&author&&by.indexOf(author)>=0)?'':(g==='حسن'?'حسّنه ':g==='ضعيف'?'ضعّفه ':'');
  return esc(g+(by?' · '+verb+by:''));
}
function snGradeCls(it){
  var g=it.grade||'';
  return (g==='صحيح')?'ok':(g==='حسن')?'hs':'wk';
}
function snCard(it,showCat){
  var cat=showCat?snCatById(it.category):null;
  var rows='';
  if(it.what)rows+='<div class="snrow"><b>إيه هي</b><p>'+esc(it.what)+'</p></div>';
  if(it.how)rows+='<div class="snrow"><b>إزاي تعملها</b><p>'+esc(it.how)+'</p></div>';
  if(it.when)rows+='<div class="snrow"><b>امتى</b><p>'+esc(it.when)+'</p></div>';
  var rw=it.reward?('<div class="snrw"><b>الأجر</b><p>'+esc(it.reward)+'</p></div>'):'';
  var ev=it.evidence||{};
  var narr=(ev.narrator||'').trim(),hasNarr=!!narr&&narr!=='—'&&narr!=='-';
  return '<article class="sncard">'+
    (cat?('<a class="sncat-tag" href="#/sunnah/'+cat.id+'">'+esc(cat.title)+'</a>'):'')+
    '<div class="sncard-t">'+esc(it.title)+'</div>'+
    rows+rw+
    '<button class="snev" data-sn="'+esc(it.id)+'">'+
      '<svg viewBox="0 0 24 24" class="ei">'+ICONS.book+'</svg>'+
      '<span class="snev-m"><b>'+esc(ev.book||'')+(ev.number?' · '+esc(ev.number):'')+'</b>'+(hasNarr?'<i>'+esc(narr)+'</i>':'')+'</span>'+
      '<span class="snbadge '+snGradeCls(it)+'">'+snGrade(it)+'</span>'+
      '<svg viewBox="0 0 24 24" class="ech">'+ICONS.chev+'</svg>'+
    '</button>'+
  '</article>';
}
function snEvidence(it){
  var ev=it.evidence||{};
  var narr=(ev.narrator||'').trim(),hasNarr=!!narr&&narr!=='—'&&narr!=='-';
  sheet('<h3>'+esc(it.title)+'</h3>'+
    '<div class="snevtx">«'+esc(ev.text||'')+'»</div>'+
    '<div class="snevmeta"><b>'+esc(ev.book||'')+'</b>'+(ev.number?' · حديث رقم <span class="lat">'+esc(ev.number)+'</span>':'')+(hasNarr?' · رواه '+esc(narr):'')+'</div>'+
    '<div class="snevgrade"><span class="snbadge '+snGradeCls(it)+'">'+snGrade(it)+'</span></div>'+
    '<button class="snclose" id="snClose">إغلاق</button>');
  var b=$('#snClose');if(b)b.onclick=closeSheet;
}
function bindSn(root){
  if(!root)return;
  var btns=root.querySelectorAll('.snev');
  for(var i=0;i<btns.length;i++)(function(b){
    b.onclick=function(){var it=snItemById(b.getAttribute('data-sn'));if(it)snEvidence(it)};
  })(btns[i]);
  var db=root.querySelectorAll('.snday-b');
  for(var j=0;j<db.length;j++)(function(b){
    b.onclick=function(e){if(e){e.preventDefault();e.stopPropagation()}var it=snItemById(b.getAttribute('data-sn'));if(it)snEvidence(it)};
  })(db[j]);
}
function snDayItem(){
  var items=snItems(null);if(!items.length)return null;
  var d=new Date(),idx=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%items.length;
  return items[idx];
}
function snDayCard(){
  var it=snDayItem();if(!it)return '';
  var c=snCatById(it.category);
  var cid=c?c.id:it.category, cttl=c?esc(c.title):'القسم';
  return '<div class="sec-t">اتبع سنة نبيك<span>سنة اليوم</span></div>'+
    '<div class="snday">'+
      '<a class="snday-l" href="#/sunnah/'+cid+'">'+
        '<div class="snday-k">سنة اليوم</div>'+
        '<div class="snday-t">'+esc(it.title)+'</div>'+
        '<div class="snday-w">'+esc(it.what)+'</div>'+
      '</a>'+
      '<div class="snday-f">'+
        '<button class="snday-b" data-sn="'+esc(it.id)+'">اقرأ السنة كاملة</button>'+
        '<a class="snday-go" href="#/sunnah/'+cid+'">'+cttl+ic('chev')+'</a>'+
      '</div>'+
    '</div>';
}
route(/^sunnah$/,function(v){
  if(!snData()){v.innerHTML='<div class="empty">جارٍ تحميل السنن…</div>';return}
  var cats=snCats(),items=snItems(null);
  v.innerHTML='<div class="sec-t">اتبع سنة نبيك<span>'+snCount(items.length)+'</span></div>'+
   '<input class="search" id="snQ" placeholder="ابحث في السنن: العنوان أو النص">'+
   '<div class="small muted" id="snC" style="margin:10px 2px 0;font-weight:700"></div>'+
   '<div class="sngrid" id="snCats">'+cats.map(function(c){
      return '<a class="sncat'+(c.id==='abandoned'?' sncat-ab':'')+'" href="#/sunnah/'+c.id+'">'+
        '<span class="sncat-ic">'+snIcon(c.icon)+'</span>'+
        '<span class="sncat-tt">'+esc(c.title)+'</span>'+
        '<span class="sncat-n">'+snCount(c.n)+'</span></a>';
   }).join('')+'</div>'+
   '<div id="snRes" class="hidden"></div>';
  var q=$('#snQ'),res=$('#snRes'),grid=$('#snCats'),cnt=$('#snC');
  q.oninput=function(){
    var s=hNorm(q.value);
    if(!s){res.classList.add('hidden');grid.classList.remove('hidden');cnt.textContent='';return}
    var hits=items.filter(function(i){
      var hay=hNorm([i.title,i.what,i.how,i.when,i.reward||'',(i.evidence&&i.evidence.text)||''].join(' '));
      return hay.indexOf(s)>=0;
    });
    grid.classList.add('hidden');res.classList.remove('hidden');
    cnt.textContent=hits.length?('نتائج البحث: '+arNum(hits.length)):'مفيش نتائج';
    res.innerHTML=hits.length?hits.map(function(i){return snCard(i,true)}).join(''):'<div class="empty">مفيش سنة فيها الكلمة دي.</div>';
    bindSn(res);
  };
  bindSn(v);
});
route(/^sunnah\/([a-z]+)$/,function(v,m){
  var c=snCatById(m[1]);
  if(!c){v.innerHTML='<div class="empty">القسم غير موجود</div>';return}
  var items=snItems(c.id);
  v.innerHTML='<a class="back" href="#/sunnah">'+ic('chevL')+' كل الأقسام</a>'+
   '<div class="sec-t">'+esc(c.title)+'<span>'+snCount(items.length)+'</span></div>'+
   '<div class="snlist">'+items.map(function(i){return snCard(i,false)}).join('')+'</div>';
  bindSn(v);
});
/* =============== نهاية اتبع سنة نبيك =============== */

/* ================= أكاديمية نُور ================= */
ICONS.cert='<circle cx="12" cy="9" r="5.2"/><path d="M8.6 13.7 7 21l5-2.6L17 21l-1.6-7.3"/>';
function acData(){return DATA.academy||null}
function acSt(){
  var s=store.get('academy',null);
  if(!s||typeof s!=='object')s={};
  if(!s.done||typeof s.done!=='object')s.done={};
  if(!s.exam||typeof s.exam!=='object')s.exam={};
  if(typeof s.name!=='string'||!s.name)s.name='علي خلف';
  return s;
}
function acSaveSt(s){store.set('academy',s)}
function acPaths(){var d=acData();if(!d)return [];return (d.paths||[]).slice().sort(function(a,b){return (a.order||0)-(b.order||0)})}
function acPathById(id){var o=null;acPaths().forEach(function(p){if(p.id===id)o=p});return o}
function acProg(p){
  var s=acSt(),n=0,ls=(p.lessons||[]);
  ls.forEach(function(l){if(s.done[l.id])n++});
  return {done:n,total:ls.length,pct:ls.length?Math.round(n*100/ls.length):0};
}
function acAllProg(){
  var n=0,t=0;acPaths().forEach(function(p){var x=acProg(p);n+=x.done;t+=x.total});
  return {done:n,total:t,pct:t?Math.round(n*100/t):0};
}
function acPct(x){return x?arNum(x)+'٪':'لسه'}
function acBar(pct){return '<span class="acbar"><i style="width:'+Math.max(0,Math.min(100,pct))+'%"></i></span>'}
function acRunQuiz(host,qs,opts){
  var i=0,sc=0,busy=false;
  function paint(){
    if(i>=qs.length){opts.onDone(sc,qs.length);return}
    var q=qs[i];
    host.innerHTML='<div class="acq"><div class="acq-n">سؤال '+arNum(i+1)+' من '+arNum(qs.length)+'</div>'+
      '<div class="acq-q">'+esc(q.q)+'</div>'+
      '<div class="acq-os">'+(q.options||[]).map(function(o,k){return '<button class="aco" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'</div>'+
      '<div class="acq-fb" id="acfb"></div></div>';
    busy=false;
    $$('.aco',host).forEach(function(b){
      b.onclick=function(){
        if(busy)return;busy=true;
        var k=+b.getAttribute('data-k'),ok=(k===q.correct);
        if(ok)sc++;
        $$('.aco',host).forEach(function(x){
          x.disabled=true;
          var kk=+x.getAttribute('data-k');
          if(kk===q.correct)x.classList.add('ok');
          else if(x===b)x.classList.add('no');
        });
        var fb=$('#acfb');
        if(fb)fb.innerHTML='<div class="acfb '+(ok?'y':'n')+'">'+(ok?'إجابة صحيحة ✓':'الإجابة الصحيحة: '+esc(q.options[q.correct]))+'</div>'+
          '<div class="acex">'+esc(q.explain||'')+'</div>'+
          '<button class="btn primary" id="acNext">'+((i+1<qs.length)?'السؤال التالي':'النتيجة')+'</button>';
        var nb=$('#acNext');
        if(nb)nb.onclick=function(){i++;paint()};
      };
    });
  }
  paint();
}
function acNameSheet(cb){
  var s=acSt();
  sheet('<h3>اسمك على الشهادة</h3>'+
    '<div class="small muted" style="margin-bottom:10px">هيتحفظ على جهازك ويستخدم في كل الشهادات.</div>'+
    '<input class="search" id="acName" placeholder="اكتب اسمك" value="'+esc(s.name||'')+'">'+
    '<button class="btn primary" id="acNameSave" style="width:100%;margin-top:12px">حفظ ومتابعة</button>');
  var b=$('#acNameSave');
  if(b)b.onclick=function(){
    var v=($('#acName').value||'').trim();
    if(v.length<2){toast('اكتب اسمك أول');return}
    var st=acSt();st.name=v;acSaveSt(st);closeSheet();if(cb)cb();
  };
}
function acShareBlob(blob,name){
  var file=null;
  try{file=new File([blob],name,{type:'image/png'})}catch(e){}
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:'شهادة أكاديمية نُور'}).catch(function(){acDownload(blob,name)});
  }else acDownload(blob,name);
}
function acDownload(blob,name){
  try{
    var u=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=u;a.download=name;document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(u);if(a.parentNode)a.parentNode.removeChild(a)},1500);
  }catch(e){toast('تعذّر تنزيل الشهادة')}
}
function acCert(p,score,total){
  var s=acSt();
  if(!s.name){acNameSheet(function(){acCert(p,score,total)});return}
  var d=new Date(),h=hijri(d),W=1080,H=1350;
  var c=document.createElement('canvas');c.width=W;c.height=H;
  var x=c.getContext('2d');
  var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#132a56');g.addColorStop(1,'#0a1734');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(200,160,90,.09)';x.beginPath();x.arc(W/2,120,210,0,Math.PI*2);x.fill();
  x.strokeStyle='#c8a05a';x.lineWidth=6;x.strokeRect(44,44,W-88,H-88);
  x.strokeStyle='rgba(200,160,90,.45)';x.lineWidth=2;x.strokeRect(64,64,W-128,H-128);
  x.textAlign='center';x.direction='rtl';
  x.fillStyle='#e6c07a';x.font='700 32px Cairo,sans-serif';x.fillText('نُور  |  NOOR',W/2,150);
  x.fillStyle='#f7f1e6';x.font='800 62px Cairo,sans-serif';x.fillText('شهادة إتمام',W/2,272);
  x.fillStyle='#c8a05a';x.font='600 26px Cairo,sans-serif';x.fillText('أكاديمية نُور',W/2,338);
  x.fillStyle='#f7f1e6';x.font='800 48px Cairo,sans-serif';x.fillText(s.name,W/2,470);
  x.fillStyle='#9fb3d1';x.font='500 26px Cairo,sans-serif';x.fillText('أتمّ بنجاح مسار',W/2,530);
  x.fillStyle='#e6c07a';x.font='800 54px Cairo,sans-serif';x.fillText(p.title,W/2,612);
  x.fillStyle='#f7f1e6';x.font='700 34px Cairo,sans-serif';x.fillText('الدرجة: '+arNum(Math.round(score*100/total))+'٪',W/2,712);
  x.strokeStyle='rgba(200,160,90,.35)';x.lineWidth=2;x.beginPath();x.moveTo(240,770);x.lineTo(W-240,770);x.stroke();
  x.fillStyle='#9fb3d1';x.font='500 27px Cairo,sans-serif';
  x.fillText('التاريخ الهجري: '+arNum(h.d)+' '+h.name+' '+arNum(h.y)+' هـ',W/2,830);
  x.fillText('التاريخ الميلادي: '+arNum(d.getDate())+' '+GMONTHS[d.getMonth()]+' '+arNum(d.getFullYear()),W/2,878);
  x.fillStyle='#c8a05a';x.font='600 26px Cairo,sans-serif';x.fillText('نُور — رفيقك في طريق الطاعة والهداية',W/2,H-270);
  var name='noor-cert-'+p.id+'.png';
  function go(){
    var url=c.toDataURL('image/png');
    sheet('<h3>شهادتك</h3>'+
      '<div style="text-align:center"><img src="'+url+'" alt="الشهادة" style="width:100%;max-width:320px;border-radius:14px;box-shadow:var(--shadow)"></div>'+
      '<div class="row" style="gap:8px;margin-top:12px"><button class="btn primary" id="certShare" style="flex:1">مشاركة</button><button class="btn" id="certDl">حفظ</button></div>'+
      '<div class="small muted" style="margin-top:8px;line-height:1.7">صورة PNG بمقاس ١٠٨٠×١٣٥٠ — جاهزة للستوري أو للطباعة.</div>');
    var sb=$('#certShare'),db=$('#certDl');
    if(db)db.onclick=function(){c.toBlob(function(b){if(b)acDownload(b,name);else toast('تعذّر حفظ الشهادة')},'image/png')};
    if(sb)sb.onclick=function(){c.toBlob(function(b){if(b)acShareBlob(b,name);else toast('تعذّر إنشاء الشهادة')},'image/png')};
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go).catch(go);else go();
}
function acCnt(d,t){return arNum(d)+' من '+arNum(t)}
function acHomeCard(){
  if(!acData())return '';
  var pr=acAllProg();
  return '<div class="sec-t nonum">أكاديمية نُور<span><bdi>'+acCnt(pr.done,pr.total)+'</bdi> درس</span></div>'+
    '<a class="acban" href="#/academy"><span class="acban-ic">'+ic('book')+'</span>'+
      '<span class="acban-tx"><b>تعلّم دينك في ٤ مسارات</b><i>العقيدة · السيرة · الفقه · التجويد — ٣٢ درس بأسئلتها وشهادة</i>'+acBar(pr.pct)+'</span></a>';
}
route(/^academy$/,function(v){
  if(!acData()){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var pr=acAllProg();
  v.innerHTML='<div class="sec-t">أكاديمية نُور<span><bdi>'+acCnt(pr.done,pr.total)+'</bdi> درس</span></div>'+
    '<div class="small muted" style="margin:-4px 2px 10px;line-height:1.8">٤ مسارات، ٣٢ درس، أسئلة بعد كل درس واختبار نهائي وشهادة باسمك.</div>'+
    '<button class="btn" id="acNameBtn" style="width:100%;margin-bottom:12px">اسم الشهادة: '+esc(acSt().name||'—')+' · تعديل</button>'+
    acPaths().map(function(p){
      var x=acProg(p),ex=acSt().exam[p.id];
      return '<a class="accard" href="#/academy/'+p.id+'">'+
        '<span class="ac-ic">'+ic(ICONS[p.icon]?p.icon:'book')+'</span>'+
        '<span class="ac-tx"><b>'+esc(p.title)+'</b><i>'+esc(p.subtitle||'')+'</i>'+acBar(x.pct)+
        '<span class="ac-meta">'+(x.done?('<bdi>'+arNum(x.done)+' من '+arNum(x.total)+'</bdi> دروس · <bdi>'+acPct(x.pct)+'</bdi>'):('لسه — '+arNum(x.total)+' دروس'))+(ex&&ex.passed?' · شهادة ✓':'')+'</span></span></a>';
    }).join('');
  var nb=$('#acNameBtn');
  if(nb)nb.onclick=function(){acNameSheet(function(){render()})};
});
route(/^academy\/([a-z]+)\/exam$/,function(v,m){
  var p=acPathById(m[1]);
  if(!p){v.innerHTML='<div class="empty">المسار غير موجود</div>';return}
  var pr=acProg(p);
  if(pr.done<pr.total){v.innerHTML='<a class="back" href="#/academy/'+p.id+'">'+ic('chevL')+' '+esc(p.title)+'</a><div class="empty">الاختبار النهائي بيتفتح بعد ما تخلص كل دروس المسار.</div>';return}
  var qs=(p.final_exam||[]).slice(0,10);
  v.innerHTML='<a class="back" href="#/academy/'+p.id+'">'+ic('chevL')+' '+esc(p.title)+'</a>'+
    '<div class="sec-t">الاختبار النهائي<span>'+esc(p.title)+'</span></div>'+
    '<div id="acQ"></div>';
  acRunQuiz($('#acQ'),qs,{onDone:function(sc,tot){
    var pct=Math.round(sc*100/tot),passed=pct>=70,st=acSt();
    st.exam[p.id]={score:sc,total:tot,pct:pct,passed:passed,ts:Date.now()};acSaveSt(st);
    $('#acQ').innerHTML='<div class="card acexam"><div class="aex-t">'+(passed?'مبروك، نجحت ✓':'المحاولة دي مش كفاية')+'</div>'+
      '<div class="aex-s">درجتك '+arNum(sc)+' من '+arNum(tot)+' ('+arNum(pct)+'٪) — النجاح ٧٠٪</div>'+
      (passed?'<button class="btn primary" id="acCertBtn" style="width:100%;margin-top:12px">استلم شهادتك</button>':'<a class="btn primary" href="#/academy/'+p.id+'/exam" style="display:block;text-align:center;margin-top:12px">حاول تاني</a>')+
      '<a class="btn" href="#/academy/'+p.id+'" style="display:block;text-align:center;margin-top:8px">رجوع للمسار</a></div>';
    var cb=$('#acCertBtn');
    if(cb)cb.onclick=function(){acCert(p,sc,tot)};
  }});
});
route(/^academy\/([a-z]+)\/([a-z0-9-]+)$/,function(v,m){
  var p=acPathById(m[1]);if(!p){v.innerHTML='<div class="empty">المسار غير موجود</div>';return}
  var l=null;(p.lessons||[]).forEach(function(x){if(x.id===m[2])l=x});
  if(!l){v.innerHTML='<div class="empty">الدرس غير موجود</div>';return}
  var idx=(p.lessons||[]).indexOf(l),nx=p.lessons[idx+1];
  v.innerHTML='<a class="back" href="#/academy/'+p.id+'">'+ic('chevL')+' '+esc(p.title)+'</a>'+
    '<div class="sec-t">'+esc(l.title)+'<span>'+arNum(l.minutes||0)+' دقايق</span></div>'+
    '<div class="acbody">'+(l.body||[]).map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</div>'+
    ((l.key_points||[]).length?('<div class="ackp"><b>النقاط الأساسية</b><ul>'+l.key_points.map(function(k){return '<li>'+esc(k)+'</li>'}).join('')+'</ul></div>'):'')+
    '<div class="sec-t">أسئلة الدرس<span>'+arNum((l.quiz||[]).length)+' سؤال</span></div>'+
    '<div id="acQ"></div>'+
    (nx?('<a class="btn" id="acNextL" href="#/academy/'+p.id+'/'+nx.id+'">الدرس التالي: '+esc(nx.title)+'</a>'):('<a class="btn" id="acNextL" href="#/academy/'+p.id+'">رجوع للمسار</a>'));
  acRunQuiz($('#acQ'),l.quiz||[],{onDone:function(sc,tot){
    var st=acSt();if(!st.done[l.id]){st.done[l.id]=1;acSaveSt(st)}
    $('#acQ').innerHTML='<div class="card acdone"><b>خلصت أسئلة الدرس</b><div class="small muted">'+arNum(sc)+' من '+arNum(tot)+' صح — الدرس اتسجل مقروء ✓</div></div>';
    var n=$('#acNextL');if(n)n.className='btn primary';
  }});
});
route(/^academy\/([a-z]+)$/,function(v,m){
  var p=acPathById(m[1]);
  if(!p){v.innerHTML='<div class="empty">المسار غير موجود</div>';return}
  var s=acSt(),pr=acProg(p),ex=s.exam[p.id],locked=pr.done<pr.total;
  v.innerHTML='<a class="back" href="#/academy">'+ic('chevL')+' كل المسارات</a>'+
    '<div class="sec-t">'+esc(p.title)+'<span>'+acCnt(pr.done,pr.total)+'</span></div>'+
    (p.subtitle?('<div class="small muted" style="margin:-4px 2px 10px">'+esc(p.subtitle)+'</div>'):'')+
    '<div class="acprogwrap">'+acBar(pr.pct)+'<span class="ac-meta"><bdi>'+acPct(pr.pct)+'</bdi></span></div>'+
    '<div class="acless">'+(p.lessons||[]).map(function(l,k){
      var done=!!s.done[l.id];
      return '<a class="aclrow'+(done?' done':'')+'" href="#/academy/'+p.id+'/'+l.id+'">'+
        '<span class="acnum">'+(done?'✓':arNum(k+1))+'</span>'+
        '<span class="aclt">'+esc(l.title)+'<i>'+arNum(l.minutes||0)+' دقايق</i></span>'+
        '<span class="acst">'+(done?'مقروء':'لسه')+'</span></a>';
    }).join('')+'</div>'+
    '<div class="card acexam'+(locked?' locked':'')+'">'+
      '<div class="aex-t">الاختبار النهائي</div>'+
      '<div class="small muted">'+(locked?('يتفتح بعد ما تخلص الدروس — باقي '+arNum(pr.total-pr.done)):'١٠ أسئلة · النجاح ٧٠٪ · إعادة المحاولة مسموحة')+'</div>'+
      (ex?('<div class="aex-s">آخر محاولة: '+arNum(ex.score)+' من '+arNum(ex.total)+' ('+arNum(ex.pct)+'٪) — '+(ex.passed?'ناجح ✓':'لم ينجح'))+'</div>':'')+
      (locked?'':'<a class="btn primary" href="#/academy/'+p.id+'/exam" style="display:block;text-align:center;margin-top:10px">ابدأ الاختبار</a>')+
    '</div>';
});
/* =============== نهاية أكاديمية نُور =============== */
/* =============== v202: حاسبة الزكاة =============== */
var zkData=function(){return DATA.zakat};
var ZK={cash:'',bank:'',stocks:'',gold:'',silver:'',debts:''};
function zkCfg(){
  var s=store.get('zakat',{});
  if(typeof s.gp!=='number')s.gp=0;
  if(typeof s.sp!=='number')s.sp=0;
  if(s.basis!=='silver')s.basis='gold';
  if([24,21,18,14].indexOf(s.karat)<0)s.karat=21;
  if(s.deduct!==true)s.deduct=false;
  if(s.hawl!=='yes')s.hawl='no';
  return s;
}
function zkSaveCfg(s){store.set('zakat',s)}
function zkAr(v){return String(v).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.charAt(+d)})}
function zkN(n){var t=String(n).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)});var x=parseFloat(t.replace(/[^\d.]/g,''));return isFinite(x)&&x>0?x:0}
function zkFmt(n){
  var r=Math.round(n*100)/100,t=String(r),p=t.split('.');
  p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'٬');
  return zkAr(p.join('٫'));
}
function zkCalc(){
  var d=zkData();if(!d)return null;var c=zkCfg();
  var ng=(d.nisab&&d.nisab.gold_grams)||85,ns=(d.nisab&&d.nisab.silver_grams)||595;
  var nisab=(c.basis==='silver')?(ns*c.sp):(ng*c.gp);
  var gv=zkN(ZK.gold)*(c.karat/21)*c.gp, sv=zkN(ZK.silver)*c.sp;
  var gross=zkN(ZK.cash)+zkN(ZK.bank)+zkN(ZK.stocks)+gv+sv;
  var net=c.deduct?Math.max(0,gross-zkN(ZK.debts)):gross;
  var due=(nisab>0&&net>=nisab&&c.hawl==='yes')?net*0.025:0;
  return {gross:gross,net:net,nisab:nisab,due:due,gv:gv,sv:sv,ng:ng,ns:ns,basis:c.basis,karat:c.karat,gp:c.gp,sp:c.sp,hawl:c.hawl,deduct:c.deduct,cur:'ج.م'};
}
function zkPaint(){
  var box=$('#zkRes');if(!box)return;var r=zkCalc();if(!r)return;
  if(!r.nisab){
    box.innerHTML='<div class="zkres"><div class="zkr-l">لسه محتاجين سعر الجرام</div>'+
      '<div class="zkr-n">اكتب سعر جرام الذهب عيار ٢١ (أو سعر جرام الفضة لو اخترت نصاب الفضة) عشان الحاسبة تعرف توصل النصاب.</div></div>';
    return;
  }
  var pct=Math.min(100,Math.round(r.net/r.nisab*100));
  var head='<div class="zkr-row"><span>إجمالي مالك</span><b>'+zkFmt(r.net)+' '+r.cur+'</b></div>'+
    '<div class="zkr-row"><span>النصاب ('+(r.basis==='silver'?('فضة '+zkFmt(r.ns)+' جم'):('ذهب '+zkFmt(r.ng)+' جم عيار ٢١'))+')</span><b>'+zkFmt(r.nisab)+' '+r.cur+'</b></div>'+
    '<span class="zkbar"><i style="width:'+pct+'%"></i></span>';
  if(r.net<r.nisab){
    var alt='';
    if(r.basis==='gold'&&r.sp>0){
      var sil=r.ns*r.sp;
      if(r.net>=sil)alt='<div class="zkwarn"><b>انتبه: على نصاب الفضة الزكاة واجبة</b><span>لو حسبتها بنصاب الفضة (٥٩٥ جم × '+zkFmt(r.sp)+' = '+zkFmt(sil)+' '+r.cur+') مالك يبقى فوق النصاب، والزكاة فيه ٢٫٥٪ = '+zkFmt(r.net*0.025)+' '+r.cur+'. فيه قول بأخذ النصاب الأقل احتياطًا للفقراء — راجع مفتيك.</span></div>';
    }
    box.innerHTML='<div class="zkres">'+head+
      '<div class="zkno">مالك لسه تحت النصاب، مفيش زكاة دلوقتي. الفرق للنصاب: '+zkFmt(r.nisab-r.net)+' '+r.cur+'.</div>'+alt+'</div>';
    return;
  }
  if(r.hawl!=='yes'){
    box.innerHTML='<div class="zkres">'+head+
      '<div class="zkwarn"><b>المال بلغ النصاب ✓ — بس الحول لسه ما كملش</b>'+
      '<span>الزكاة مش واجبة غير لما يعدّي على المال سنة قمرية كاملة (نحو ٣٥٤ يوم) وهو بالغ النصاب. ابدأ العد من اليوم اللي بلغ فيه مالك النصاب، وبعد سنة تخرج ٢٫٥٪ = '+zkFmt(r.net*0.025)+' '+r.cur+'.</span></div></div>';
    return;
  }
  box.innerHTML='<div class="zkres">'+head+
    '<div class="zkdue"><div class="zkd-l">الزكاة الواجبة (٢٫٥٪)</div><div class="zkd-v">'+zkFmt(r.due)+' <small>'+r.cur+'</small></div></div>'+
    (r.deduct?'<div class="zkr-n" style="margin-top:8px">محسوبة بعد خصم الديون ('+zkFmt(zkN(ZK.debts))+' '+r.cur+') على مذهب الحنفية ودار الإفتاء.</div>':'')+
    '</div>';
}
function zkBind(v){
  v.querySelectorAll('[data-zk]').forEach(function(el){
    el.addEventListener('input',function(){
      var k=el.getAttribute('data-zk'),cv=zkAr(el.value);
      if(cv!==el.value){el.value=cv;try{el.setSelectionRange(cv.length,cv.length)}catch(e){}}
      ZK[k]=cv;zkPaint();
    });
  });
  v.querySelectorAll('[data-zkcfg]').forEach(function(el){
    el.addEventListener('input',function(){
      var c=zkCfg(),k=el.getAttribute('data-zkcfg'),cv=zkAr(el.value);
      if(cv!==el.value){el.value=cv;try{el.setSelectionRange(cv.length,cv.length)}catch(e){}}
      c[k]=zkN(cv);zkSaveCfg(c);zkPaint();
    });
  });
  v.querySelectorAll('[data-zkbasis]').forEach(function(el){
    el.addEventListener('click',function(){
      var c=zkCfg();c.basis=el.getAttribute('data-zkbasis');zkSaveCfg(c);
      v.querySelectorAll('[data-zkbasis]').forEach(function(x){x.classList.toggle('on',x===el)});
      zkPaint();
    });
  });
  v.querySelectorAll('[data-zkkarat]').forEach(function(el){
    el.addEventListener('click',function(){
      var c=zkCfg();c.karat=parseInt(el.getAttribute('data-zkkarat'),10);zkSaveCfg(c);
      v.querySelectorAll('[data-zkkarat]').forEach(function(x){x.classList.toggle('on',x===el)});
      var lab=$('#zkKaratLbl');if(lab)lab.textContent='ذهب (جرام عيار '+arNum(c.karat)+')';
      zkPaint();
    });
  });
  var tog=$('#zkDeduct');
  if(tog)tog.addEventListener('click',function(){
    var c=zkCfg();c.deduct=!c.deduct;zkSaveCfg(c);
    tog.classList.toggle('on',c.deduct);
    tog.setAttribute('aria-pressed',c.deduct?'true':'false');
    var h=$('#zkDeductHint');if(h)h.textContent=c.deduct?'مفعّل: بنخصم الديون — ده مذهب الحنفية ودار الإفتاء.':'مقفول: مش بنخصم الديون — ده مذهب الشافعية اللي التطبيق بيمشي عليه.';
    var f=$('#zkDebtField');if(f)f.style.opacity=c.deduct?'1':'.55';
    zkPaint();
  });
  v.querySelectorAll('[data-zkhawl]').forEach(function(el){
    el.addEventListener('click',function(){
      var c=zkCfg();c.hawl=el.getAttribute('data-zkhawl');zkSaveCfg(c);
      v.querySelectorAll('[data-zkhawl]').forEach(function(x){x.classList.toggle('on',x===el)});
      zkPaint();
    });
  });
}
route(/^zakat$/,function(v){
  var d=zkData();if(!d){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var c=zkCfg();
  var ZKPH={cash:'المبلغ',bank:'المبلغ',stocks:'القيمة',gold:'الوزن بالجرام',silver:'الوزن بالجرام',debts:'المبلغ'};
  function fld(id,label,hint){return '<label class="zkf-l"><span id="'+(id==='gold'?'zkKaratLbl':'')+'">'+label+'</span><input class="zkf" inputmode="decimal" data-zk="'+id+'" placeholder="'+(ZKPH[id]||'')+'" value="'+(ZK[id]||'')+'">'+(hint?'<i>'+hint+'</i>':'')+'</label>'}
  v.innerHTML='<a class="back" href="#/">'+ic('chevL')+' الرئيسية</a>'+
   '<div class="sec-t">الزكاة<span>حاسبة ونصاب</span></div>'+
   '<div class="zkban"><span class="zkban-ic">'+ic('beads')+'</span><span class="zkban-tx"><b>٢٫٥٪ مرة كل سنة</b><i>المال لازم يبلغ النصاب ويعدّي عليه حول كامل قبل ما الزكاة توجب.</i></span></div>'+
   '<div class="card zkcalc"><div class="zk-h">الحاسبة</div>'+
     '<div class="zk-prices">'+
       '<label class="zkf-l"><span>سعر جرام الذهب عيار ٢١</span><input class="zkf" inputmode="decimal" data-zkcfg="gp" placeholder="سعر الجرام" value="'+(c.gp?zkAr(c.gp):'')+'"></label>'+
       '<label class="zkf-l"><span>سعر جرام الفضة</span><input class="zkf" inputmode="decimal" data-zkcfg="sp" placeholder="سعر الجرام" value="'+(c.sp?zkAr(c.sp):'')+'"></label>'+
     '</div>'+
     '<div class="zk-note">الأسعار يدوية: اكتب سعر السوق يوم الإخراج. مفيش سحب تلقائي للأسعار لأن التطبيق شغال أوفلاين، والسعر بيتحفظ على جهازك.</div>'+
     '<div class="zk-basis"><span class="zk-basis-l">النصاب</span>'+
       '<button class="zkchip'+(c.basis==='gold'?' on':'')+'" data-zkbasis="gold">ذهب ٨٥ جم عيار ٢١</button>'+
       '<button class="zkchip'+(c.basis==='silver'?' on':'')+'" data-zkbasis="silver">فضة ٥٩٥ جم</button>'+
     '</div>'+
     '<div class="zk-note">الافتراضي ٨٥ جم ذهب عيار ٢١ — ده نص دار الإفتاء المصرية للنقود الورقية في فتوى ١٨٣٤٩ (٢٠٢٣). نصاب الفضة ٥٩٥ جم متاح لو عايز تحتاط للفقراء.</div>'+
     '<div class="zk-basis"><span class="zk-basis-l">عيار دهبك</span>'+
       [24,21,18,14].map(function(k){return '<button class="zkchip'+(c.karat===k?' on':'')+'" data-zkkarat="'+k+'">عيار '+arNum(k)+'</button>'}).join('')+
     '</div>'+
     '<div class="zkgrid">'+
       fld('cash','نقود في اليد')+fld('bank','حسابات وودائع')+fld('stocks','أسهم وصناديق')+
       fld('gold','ذهب (جرام عيار '+arNum(c.karat)+')')+fld('silver','فضة (جرام)')+
       '<label class="zkf-l" id="zkDebtField" style="opacity:'+(c.deduct?'1':'.55')+'"><span>ديون عليك</span><input class="zkf" inputmode="decimal" data-zk="debts" placeholder="المبلغ" value="'+(ZK.debts||'')+'"></label>'+
     '</div>'+
     '<button class="zktog'+(c.deduct?' on':'')+'" id="zkDeduct" aria-pressed="'+(c.deduct?'true':'false')+'"><span class="zktog-sw"></span><span>خصم الديون</span></button>'+
     '<div class="zk-note" id="zkDeductHint" style="margin-top:8px">'+(c.deduct?'مفعّل: بنخصم الديون — ده مذهب الحنفية ودار الإفتاء.':'مقفول: مش بنخصم الديون — ده مذهب الشافعية اللي التطبيق بيمشي عليه.')+'</div>'+
     '<div class="zk-basis" style="margin-top:10px"><span class="zk-basis-l">عدّى على المال سنة قمرية كاملة؟</span>'+
       '<button class="zkchip'+(c.hawl==='yes'?' on':'')+'" data-zkhawl="yes">أيوة</button>'+
       '<button class="zkchip'+(c.hawl==='no'?' on':'')+'" data-zkhawl="no">لسه</button>'+
     '</div>'+
     '<div id="zkRes"></div>'+
   '</div>'+
   '<div class="sec-t">إيه اللي فيه زكاة<span>٧ أنواع</span></div>'+
   '<div class="zklist">'+(d.items||[]).map(function(it,i){
      return '<details class="zkitem"><summary><span class="zkn">'+arNum(i+1)+'</span><span>'+esc(it.title)+'</span></summary><p>'+esc(it.text)+'</p></details>';
   }).join('')+'</div>'+
   '<div class="sec-t">'+(d.recipients&&d.recipients.title?esc(d.recipients.title):'مصارف الزكاة')+'<span>٨ أصناف</span></div>'+
   '<div class="card zkrec"><ol>'+((d.recipients&&d.recipients.items)||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol></div>'+
   '<div class="sec-t">أخطاء شائعة<span>'+arNum((d.mistakes||[]).length)+'</span></div>'+
   '<div class="zkmist">'+(d.mistakes||[]).map(function(m){return '<div class="zkm">'+esc(m.text)+'</div>'}).join('')+'</div>'+
   '<div class="sec-t">الحول</div><div class="card zkhawl"><p>'+esc((d.hawl&&d.hawl.text)||'')+'</p></div>'+
   '<div class="sec-t">النصاب</div><div class="card zkhawl"><p>'+esc((d.nisab&&d.nisab.note)||'')+'</p></div>'+
   '<div class="sec-t">المراجع</div><div class="card zksrc"><ul>'+((d.sources||[]).map(function(x){return '<li>'+esc(x)+'</li>'})).join('')+'</ul></div>'+
   '<div class="zkdisc">'+esc(d.disclaimer||'')+'</div>';
  zkBind(v);zkPaint();
});
/* =============== نهاية حاسبة الزكاة =============== */
/* =============== v202: المكتبة الشخصية =============== */
var LIBT=[['ayah','آية','آيات'],['hadith','حديث','أحاديث'],['dua','دعاء','أدعية'],['story','قصة','قصص']];
function libAll(){var s=store.get('library',{});LIBT.forEach(function(t){if(!Array.isArray(s[t[0]]))s[t[0]]=[]});return s}
function libSaveAll(s){store.set('library',s)}
function libHas(t,id){return libAll()[t].some(function(x){return x.id===id})}
function libToggle(t,id,title,sub,route){
  var s=libAll(),arr=s[t],i=-1;
  arr.forEach(function(x,k){if(x.id===id)i=k});
  if(i>=0){arr.splice(i,1);libSaveAll(s);return false}
  arr.unshift({id:id,t:title||'',s:(sub||'').slice(0,180),r:route||'',ts:Date.now()});
  libSaveAll(s);return true;
}
function libBtn(t,id,title,sub,route){
  var on=libHas(t,id);
  return '<button class="libbtn'+(on?' on':'')+'" data-lib="'+t+'" data-libid="'+esc(String(id))+'" data-libt="'+esc(title||'')+'" data-libs="'+esc((sub||'').slice(0,180))+'" data-libr="'+esc(route||'')+'">'+(on?'محفوظ ✓':'حفظ')+'</button>';
}
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.libbtn'):null;if(!b)return;
  e.preventDefault();e.stopPropagation();
  var t=b.getAttribute('data-lib'),id=b.getAttribute('data-libid');
  if(b.classList.contains('libdel')){
    var ttl=b.getAttribute('data-libt')||'العنصر';
    sheet('<h3>تحذف من مكتبتك؟</h3><div class="small muted" style="line-height:1.8;margin-top:4px">«'+esc(ttl)+'» هيتشال من المكتبة. تقدر تحفظه تاني في أي وقت.</div>'+
      '<div class="row" style="gap:8px;margin-top:14px"><button class="btn primary" id="libDelYes" style="flex:1">حذف</button><button class="btn" id="libDelNo">إلغاء</button></div>');
    var y=$('#libDelYes'),nn=$('#libDelNo');
    if(nn)nn.onclick=closeSheet;
    if(y)y.onclick=function(){libToggle(t,id,b.getAttribute('data-libt'),b.getAttribute('data-libs'),b.getAttribute('data-libr'));closeSheet();toast('اتشال من مكتبتك');render()};
    return;
  }
  var added=libToggle(t,id,b.getAttribute('data-libt'),b.getAttribute('data-libs'),b.getAttribute('data-libr'));
  b.classList.toggle('on',added);
  if(!b.classList.contains('libdel'))b.textContent=added?'محفوظ ✓':'حفظ';
  toast(added?'اتحفظ في مكتبتك':'اتشال من مكتبتك');
  var h=location.hash||'';
  if(h.indexOf('#/library')===0||h==='#/'||h==='')render();
});
function libHomeCard(){
  var s=libAll(),n=s.ayah.length+s.hadith.length+s.dua.length+s.story.length;
  return '<div class="sec-t nonum">مكتبتي<span>'+(n?'<bdi>'+arNum(n)+'</bdi> محفوظ':'لسه فاضية')+'</span></div>'+
    '<a class="acban" href="#/library"><span class="acban-ic">'+ic('heart')+'</span>'+
    '<span class="acban-tx"><b>المكتبة الشخصية</b><i>آيات وأحاديث وأدعية وقصص بتحفظها ترجع لها في أي وقت</i></span></a>';
}
route(/^library$/,function(v){
  var s=libAll(),n=s.ayah.length+s.hadith.length+s.dua.length+s.story.length;
  v.innerHTML='<a class="back" href="#/">'+ic('chevL')+' الرئيسية</a>'+
    '<div class="sec-t">مكتبتي<span>'+(n?'<bdi>'+arNum(n)+'</bdi> محفوظ':'لسه فاضية')+'</span></div>'+
    (n?LIBT.map(function(t){
      var arr=s[t[0]];if(!arr.length)return '';
      return '<div class="sec-t">'+t[2]+'<span><bdi>'+arNum(arr.length)+'</bdi></span></div>'+
        '<div class="liblist">'+arr.map(function(x){
          return '<div class="librow"><a class="libt" href="'+(x.r||'#/')+'"><b>'+esc(x.t)+'</b>'+(x.s?'<i>'+esc(x.s)+'</i>':'')+'</a>'+
            '<button class="libbtn libdel on" data-lib="'+t[0]+'" data-libid="'+esc(String(x.id))+'" data-libt="'+esc(x.t)+'">حذف</button></div>';
        }).join('')+'</div>';
    }).join(''):'<div class="empty">المكتبة فاضية. اضغط «حفظ» على أي آية أو حديث أو دعاء أو قصة وهتلاقيها هنا.</div>');
});
/* =============== نهاية المكتبة الشخصية =============== */




/* =============== v204: عالم الأطفال =============== */
var KIDV='?v=204';
var KIDICON={wudu:'drop',salah:'mosque',prophets:'stories',adab:'heart'};
function kidLoad(){
  if(DATA.kids)return Promise.resolve(DATA.kids);
  if(DATA.kidsTried)return Promise.resolve(DATA.kids||null);
  DATA.kidsTried=1;
  return fetch('kids.json'+KIDV).then(function(r){if(!r||!r.ok)throw 0;return r.json()})
    .catch(function(){return fetch('kids.demo.json'+KIDV).then(function(r){if(!r||!r.ok)throw 0;return r.json()})})
    .then(function(j){DATA.kids=j||null;return DATA.kids})
    .catch(function(){DATA.kids=null;return null});
}
function kidSt(){
  var s=store.get('kids',null);
  if(!s||typeof s!=='object')s={};
  if(!s.res||typeof s.res!=='object')s.res={};
  if(!s.badges||typeof s.badges!=='object')s.badges={};
  if(!s.seen||typeof s.seen!=='object')s.seen={};
  if(!Array.isArray(s.days))s.days=[];
  if(typeof s.level!=='string')s.level='';
  if(typeof s.okSum!=='number')s.okSum=0;
  return s;
}
function kidSave(s){store.set('kids',s)}
function kidYMD(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd}
function kidLevels(){return ((DATA.kids||{}).levels||[]).slice()}
function kidLvl(){
  var ls=kidLevels(),st=kidSt(),f=null;
  ls.forEach(function(l){if(l.id===st.level)f=l});
  return f||ls[0]||{id:'',label:''};
}
function kidSecs(){return ((DATA.kids||{}).sections||[]).slice()}
function kidSecById(id){var o=null;kidSecs().forEach(function(s){if(s.id===id)o=s});return o}
function kidItems(sec,lvl){
  return (sec.items||[]).filter(function(it){return !it.level||!lvl||!lvl.id||it.level===lvl.id});
}
function kidQuizOf(secId,lvl){
  var out=[];
  ((DATA.kids||{}).quizzes||[]).forEach(function(q){
    if(q.section!==secId)return;
    if(q.level&&lvl&&lvl.id&&q.level!==lvl.id)return;
    out=out.concat(q.questions||[]);
  });
  return out;
}
function kidKey(secId,lvl){return secId+'@'+(lvl&&lvl.id||'')}
function kidStarsOf(ok,tot){if(!tot)return 0;var p=ok/tot;return p>=1?3:(p>=0.8?2:(p>=0.6?1:0))}
function kidStarRow(n){
  var a='';
  for(var i=0;i<3;i++)a+='<span class="kst'+(i<n?' on':'')+'">'+ic('star')+'</span>';
  return '<span class="kstr">'+a+'</span>';
}
function kidScore(secId,lvl){var r=kidSt().res[kidKey(secId,lvl)];return r?{ok:r.ok||0,total:r.total||0,stars:r.stars||0}:null}
function kidPassed(secId,lvl){var r=kidScore(secId,lvl);return !!r&&r.total>0&&(r.ok/r.total)>=0.8}
function kidSeenN(secId,lvl){
  var st=kidSt(),pre=kidKey(secId,lvl)+'|',n=0,k;
  for(k in st.seen){if(k.indexOf(pre)===0)n++}
  return n;
}
function kidSeenTitles(secId,lvl){
  var sec=kidSecById(secId),st=kidSt(),out=[];
  if(!sec)return out;
  kidItems(sec,lvl).forEach(function(it,k){
    if(st.seen[kidKey(secId,lvl)+'|'+k])out.push(String(it.title||'')+' '+String(it.text||''));
  });
  return out.join(' ');
}
function kidStreak(){
  var st=kidSt(),days=st.days||[],d=new Date(),n=0;
  if(days.indexOf(kidYMD(d))<0)d.setDate(d.getDate()-1);
  for(var i=0;i<120;i++){if(days.indexOf(kidYMD(d))<0)break;n++;d.setDate(d.getDate()-1)}
  return n;
}
function kidVisit(){
  var st=kidSt(),k=kidYMD(new Date());
  if(st.days.indexOf(k)<0){st.days.push(k);if(st.days.length>90)st.days=st.days.slice(-90);kidSave(st)}
}
function kidProg(lvl){
  var secs=kidSecs(),st=kidSt(),got=0,done=0;
  secs.forEach(function(s){var r=st.res[kidKey(s.id,lvl)];if(r){got+=r.stars||0;if((r.stars||0)>0)done++}});
  return {got:got,max:secs.length*3,done:done,total:secs.length};
}
function kidRules(lvl){
  var all=kidSecs().length>0&&kidSecs().every(function(s){return kidPassed(s.id,lvl)});
  var adab=kidSeenTitles('adab',lvl);
  return {
    'wudu-star':kidPassed('wudu',lvl),
    'salah-hero':kidPassed('salah',lvl),
    'storyteller':kidSeenN('prophets',lvl)>=10,
    'honest-star':kidPassed('adab',lvl)&&/صدق|أمانة/.test(adab),
    'kind-heart':/رحمة|جار|والد/.test(adab),
    'clean-kid':/نظاف|أكل|الطعام/.test(adab),
    'week-streak':kidStreak()>=7,
    'quiz-star':(kidSt().okSum||0)>=30,
    'level-hero':all
  };
}
function kidSync(lvl){
  var st=kidSt(),rules=kidRules(lvl),news=[];
  ((DATA.kids||{}).badges||[]).forEach(function(b){
    if(st.badges[b.id])return;
    var ok=(b.id in rules)?rules[b.id]:rules['level-hero'];
    if(ok){st.badges[b.id]=Date.now();news.push(b.title)}
  });
  if(news.length)kidSave(st);
  return news;
}
function kidQuizRun(host,qs,onDone){
  var i=0,ok=0;
  function paint(){
    if(!qs.length){onDone(0,0);return}
    if(i>=qs.length){onDone(ok,qs.length);return}
    var q=qs[i];
    host.innerHTML='<div class="kq"><div class="kq-n">سؤال '+arNum(i+1)+' من '+arNum(qs.length)+'</div>'+
      '<div class="kq-q">'+esc(q.q)+'</div>'+
      '<div class="kq-os">'+(q.options||[]).map(function(o,k){return '<button class="ko" data-k="'+k+'"><span class="ko-t">'+esc(o)+'</span><span class="km"></span></button>'}).join('')+'</div>'+
      '<div id="kfb"></div></div>';
    $$('.ko',host).forEach(function(b){
      b.onclick=function(){
        var k=+b.getAttribute('data-k');
        var ans=(typeof q.answer==='number')?q.answer:(q.options||[]).indexOf(q.answer);
        if(ans<0)ans=0;
        var good=(k===ans);
        if(good)ok++;
        $$('.ko',host).forEach(function(x){
          x.disabled=true;
          var kk=+x.getAttribute('data-k');
          if(kk===ans)x.classList.add('ok');
          else if(x===b)x.classList.add('no');
        });
        var fb=$('#kfb');
        if(fb)fb.innerHTML='<div class="kfb '+(good?'y':'n')+'">'+(good?'إجابة صح ✓':'مش صح ✗ — الإجابة الصح متعلمة بـ ✓')+'</div>'+
          (q.explain?'<div class="kex">'+esc(q.explain)+'</div>':'')+
          '<button class="btn primary" id="knx" style="width:100%;margin-top:10px">'+((i+1<qs.length)?'السؤال اللي بعده':'شوف نتيجتك')+'</button>';
        var nx=$('#knx');
        if(nx)nx.onclick=function(){i++;paint()};
      };
    });
  }
  paint();
}
function kidHomeCard(){
  return '<div class="sec-t nonum">عالم الأطفال<span>وضوء وصلاة وقصص وآداب</span></div>'+
    '<a class="acban" href="#/kids"><span class="acban-ic">'+ic('drop')+'</span>'+
    '<span class="acban-tx"><b>عالم الأطفال</b><i>الوضوء والصلاة وقصص الأنبياء وآداب الإسلام للأطفال من ٤ لـ ١٠ سنين — باختبار ونجوم وشارات</i></span></a>';
}
function kidItemsLabel(n){if(!n)return 'لسه';if(n===1)return 'عنصر واحد';if(n===2)return 'عنصرين';if(n<=10)return arNum(n)+' عناصر';return arNum(n)+' عنصر'}
function kidQLabel(n){if(!n)return '';if(n===1)return ' · سؤال واحد';if(n===2)return ' · سؤالين';return ' · اختبار '+arNum(n)+' أسئلة'}
function kidLvlBar(lvl){
  return '<div class="klv">'+kidLevels().map(function(l){
    return '<button class="klvb'+(l.id===lvl.id?' on':'')+'" data-klv="'+esc(l.id)+'">'+esc(l.label)+'</button>';
  }).join('')+'</div>';
}
route(/^kids$/,function(v){
  if(!DATA.kids){
    v.innerHTML='<a class="back" href="#/">'+ic('chevL')+' الرئيسية</a><div class="empty">'+(DATA.kidsTried?'مش قادر أحمّل محتوى عالم الأطفال':'جارٍ التحميل…')+'</div>';
    if(!DATA.kidsLoading){DATA.kidsLoading=1;kidLoad().then(function(){DATA.kidsLoading=0;try{render()}catch(e){}})}
    return;
  }
  kidVisit();
  var lvl=kidLvl(),pr=kidProg(lvl),secs=kidSecs(),rules=kidRules(lvl),st=kidSt();
  var bdgs=((DATA.kids.badges)||[]),openN=0;
  bdgs.forEach(function(b){if(st.badges[b.id])openN++});
  v.innerHTML='<a class="back" href="#/">'+ic('chevL')+' الرئيسية</a>'+
    '<div class="sec-t">عالم الأطفال<span>'+esc(lvl.label)+'</span></div>'+
    (DATA.kids.demo?'<div class="kdemo">نسخة تجريبية للشكل — المحتوى النهائي في الطريق</div>':'')+
    kidLvlBar(lvl)+
    '<div class="kstars"><div class="kstar-b"><i style="width:'+(pr.max?Math.round(pr.got*100/pr.max):0)+'%"></i></div>'+
      '<span>'+(pr.got?('<bdi>'+arNum(pr.got)+' من '+arNum(pr.max)+'</bdi> نجمة'):'لسه ما فيش نجوم')+'</span></div>'+
    secs.map(function(s){
      var its=kidItems(s,lvl),r=kidScore(s.id,lvl),n=r?r.stars:0;
      return '<a class="kcard" href="#/kids/'+esc(s.id)+'"><span class="kcard-ic">'+ic(KIDICON[s.id]||'star')+'</span>'+
        '<span class="kcard-tx"><b>'+esc(s.title)+'</b>'+
        '<i>'+kidItemsLabel(its.length)+kidQLabel(kidQuizOf(s.id,lvl).length)+'</i>'+
        kidStarRow(n)+'</span>'+
        '<span class="end">'+ic('chev')+'</span></a>';
    }).join('')+
    (bdgs.length?('<div class="sec-t">الشارات<span>'+(openN?('<bdi>'+arNum(openN)+' من '+arNum(bdgs.length)+'</bdi>'):'لسه')+'</span></div>'+
      '<div class="kbglist">'+bdgs.map(function(b){
        var on=!!st.badges[b.id];
        return '<div class="kbg'+(on?' on':'')+'"><span class="kbg-ic">'+ic(on?'star':'moon')+'</span>'+
          '<span class="kbg-tx"><b>'+esc(b.title)+'</b><i>'+esc(on?(b.desc||''):(b.condition||b.desc||''))+'</i></span></div>';
      }).join('')+'</div>'):'')+
    '<div style="height:10px"></div>';
  $$('[data-klv]',v).forEach(function(b){
    b.onclick=function(){var s=kidSt();s.level=b.getAttribute('data-klv');kidSave(s);render()};
  });
});
route(/^kids\/([a-z0-9-]+)$/,function(v,m){
  if(!DATA.kids){v.innerHTML='<div class="empty">'+(DATA.kidsTried?'مش قادر أحمّل المحتوى':'جارٍ التحميل…')+'</div>';
    if(!DATA.kidsLoading){DATA.kidsLoading=1;kidLoad().then(function(){DATA.kidsLoading=0;try{render()}catch(e){}})}
    return}
  var sec=kidSecById(m[1]);
  if(!sec){v.innerHTML='<a class="back" href="#/kids">'+ic('chevL')+' عالم الأطفال</a><div class="empty">القسم مش موجود</div>';return}
  var lvl=kidLvl(),its=kidItems(sec,lvl),qs=kidQuizOf(sec.id,lvl),st=kidSt(),r=kidScore(sec.id,lvl);
  v.innerHTML='<a class="back" href="#/kids">'+ic('chevL')+' عالم الأطفال</a>'+
    '<div class="sec-t">'+esc(sec.title)+'<span>'+esc(lvl.label)+'</span></div>'+
    '<div class="kstars"><div class="kstar-b"><i id="kTopBar" style="width:'+((r?r.stars:0)*100/3)+'%"></i></div>'+
      '<span id="kTopLbl">'+(r?('أفضل نتيجة <bdi>'+arNum(r.ok)+' من '+arNum(r.total)+'</bdi>'):'لسه ما عملتش الاختبار')+'</span></div>'+
    (its.length?its.map(function(it,k){
      var n=parseInt(it.step,10);if(!(n>0))n=k+1;
      return '<div class="kstep" data-ki="'+k+'"><span class="kstep-n">'+arNum(n)+'</span><span class="kstep-tx">'+
        '<b>'+esc(it.title)+'</b>'+(it.text?'<p>'+esc(it.text)+'</p>':'')+
        (it.tip?'<div class="ktip">'+esc(it.tip)+'</div>':'')+
        (it.source?'<div class="ksrc">'+esc(it.source)+'</div>':'')+'</span></div>';
    }).join(''):'<div class="empty">مفيش محتوى للمستوى ده لسه.</div>')+
    (qs.length?('<div class="sec-t">اختبار سريع<span>'+arNum(qs.length)+' أسئلة</span></div><div id="kqHost"></div>'):'')+
    '<div style="height:8px"></div>';
  try{
    var stt=kidSt(),pre=kidKey(sec.id,lvl)+'|';
    var io=new IntersectionObserver(function(es){
      var s2=kidSt(),ch=0;
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        var k=e.target.getAttribute('data-ki'),kk=pre+k;
        if(!s2.seen[kk]){s2.seen[kk]=Date.now();ch++}
      });
      if(ch)kidSave(s2);
    },{threshold:.75});
    $$('.kstep',v).forEach(function(el){io.observe(el)});
  }catch(e){}
  if(!qs.length)return;
  var host=$('#kqHost');
  kidQuizRun(host,qs,function(ok,tot){
    var s2=kidSt(),stars=kidStarsOf(ok,tot),key=kidKey(sec.id,lvl),prev=s2.res[key];
    s2.okSum=(s2.okSum||0)+ok;
    if(!prev||ok>=prev.ok)s2.res[key]={ok:ok,total:tot,stars:Math.max(stars,prev?prev.stars:0),ts:Date.now()};
    kidSave(s2);
    var best=Math.max(stars,prev?prev.stars:0);
    var tb=$('#kTopBar'),tl=$('#kTopLbl');
    if(tb)tb.style.width=(best*100/3)+'%';
    if(tl)tl.innerHTML='أفضل نتيجة <bdi>'+arNum(ok)+' من '+arNum(tot)+'</bdi>';
    var news=kidSync(lvl);
    host.innerHTML='<div class="kdone"><b>'+(stars>=2?'مبروك! خلّصت الاختبار':'خلّصت الاختبار')+'</b>'+
      '<span>'+arNum(ok)+' من '+arNum(tot)+' صح</span>'+
      '<div style="margin-top:10px">'+kidStarRow(Math.max(stars,prev?prev.stars:0))+'</div>'+
      (news.length?'<span style="color:var(--accent-txt);font-weight:800;margin-top:8px">شارة جديدة: '+esc(news[0])+'</span>':'')+
      '</div>'+
      '<a class="btn primary" href="#/kids" style="display:block;text-align:center;margin:12px 0 8px">رجوع لعالم الأطفال</a>'+
      '<a class="btn" href="#/kids/'+esc(sec.id)+'" style="display:block;text-align:center">جرّب الاختبار تاني</a>';
  });
});
/* =============== نهاية عالم الأطفال =============== */

if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();}
try{window.__noor={showAdhan:showAdhan,stopAdhan:stopAdhan,playAdhan:playAdhan,render:render,acCert:acCert}}catch(e){}
if(typeof module!=='undefined'&&module.exports){module.exports={prayerTimes:prayerTimes,hijri:hijri,qiblaBearing:qiblaBearing,hm:hm,fixH:fixH}}
})();
/* =============== توحيد الأرقام: عربي هندي + عزل الاتجاه =============== */
(function(){
  var MAP='٠١٢٣٤٥٦٧٨٩',SKIP='INPUT,TEXTAREA,SELECT,SCRIPT,STYLE,CODE,PRE,.lat,[data-lat]';
  function ok(p,root){while(p&&p!==root.parentNode){if(p.nodeType===1&&p.matches&&p.matches(SKIP))return false;p=p.parentNode}return true}
  function conv(n){var t=n.nodeValue;if(!t||!/[0-9]/.test(t))return;var u=t.replace(/[0-9]/g,function(d){return MAP.charAt(+d)});if(u!==t)n.nodeValue=u}
  function run(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),arr=[],n;
    while(n=w.nextNode()){if(/[0-9]/.test(n.nodeValue||'')&&ok(n.parentNode,root))arr.push(n)}
    arr.forEach(conv)}
  window.arDigitsIn=run;
  document.addEventListener('DOMContentLoaded',function(){
    var v=document.getElementById('view');if(!v)return;run(v);
    new MutationObserver(function(){run(v)}).observe(v,{childList:true,subtree:true,characterData:true});
  });
})();
