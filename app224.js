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
var APPVER='223';
function ayahLabel(n){
  if(n===1)return 'آية واحدة';
  if(n===2)return 'آيتان';
  if(n>=3&&n<=10)return arNum(n)+' آيات';
  return arNum(n)+' آية';
}
var store={get:function(k,d){try{var v=localStorage.getItem('noor:'+k);return v?JSON.parse(v):d}catch(e){return d}},
           set:function(k,v){try{localStorage.setItem('noor:'+k,JSON.stringify(v))}catch(e){}}};

/* [FLAGS] مفاتيح تشغيل/إيقاف أقسام من غير ما نمسح كودها. */
var FLAGS={academy:false};
var S=Object.assign({theme:'blue',fs:1,city:'الجيزة',lat:30.0131,lon:31.2089,autoLoc:false,
  method:'egypt',madhab:'shafi',notify:true,adhan:true,pre5:true,preMin:5,sysNotif:false,silent:false,notifAm:true,notifPm:true,notifFast:true,notifNight:true,notifSalawat:true,suhoor:true,suhoorMin:30,cannon:true,iftarDua:true,imsakMin:10,takbir:true,takbirEve:false,takbirRepeat:1,takbirVol:90,startFatiha:true,wardOn:true,wardUnit:'p4',wardRemOn:true,wardRemMin:null,tafsirOn:false,splashSeen:false,reciter:'sobhi',
  adhanReciter:'alafasy',adhanSound:'alafasy',adhanVol:90,qfont:'amiri',qsize:1,qtheme:'paper',qbright:100,qdl:{afasy:1},soundsPerPrayer:false,sounds:{},mute:{},iqama:{fajr:20,dhuhr:15,asr:15,maghrib:5,isha:15}},store.get('settings',{}));
if(!S.iqama||typeof S.iqama!=='object')S.iqama={fajr:20,dhuhr:15,asr:15,maghrib:5,isha:15};
if(S.ui!==2){S.ui=2;S.theme='light';try{saveS()}catch(e){}}
/* تنبيه اقتراب الصلاة: ٥ دقايق قبل الأذان — ترحيل مرة واحدة (علي، ١٨ ديسمبر) */
if(S.preMinFix!==1){S.preMin=5;S.pre5=true;S.preMinFix=1;try{saveS()}catch(e){}}
function saveS(){store.set('settings',S)}
/* تحصين: أي إحداثي غريب أو طريقة غير معروفة يترفض قبل ما يوصل للمسار الأصلي */
function sanitizeS(){
  try{
    var la=parseFloat(S.lat),lo=parseFloat(S.lon);
    if(!isFinite(la)||!isFinite(lo)||la<-90||la>90||lo<-180||lo>180||(Math.abs(la)<0.01&&Math.abs(lo)<0.01)){S.lat=30.0131;S.lon=31.2089;S.city='الجيزة'}
    if(['egypt','mwl','umm','isna','karachi','dubai','kuwait','qatar','turkey'].indexOf(S.method)<0)S.method='egypt';
    if(['shafi','hanafi'].indexOf(S.madhab)<0)S.madhab='shafi';
    var pm=parseInt(S.preMin,10);S.preMin=(isFinite(pm)&&pm>=0&&pm<=60)?pm:5;
  }catch(e){}
}
sanitizeS();
/* يبعت الإعدادات للمسار الأصلي فورًا، من غير ما نستنى المزامنة الدورية */
function pushNative(){
  try{
    if(!(window.NoorNative&&NoorNative.sync))return false;
    sanitizeS();
    var t=JSON.parse(JSON.stringify(S));
    try{if(typeof UMQ!=='undefined')t.umq=JSON.stringify(UMQ)}catch(e){}
    /* ورد القرآن اتشال من الموقع — بنقول للمسار الأصلي يقفل منبهه */
    t.wardOn=false;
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
close:'<path d="M6 6l12 12M18 6 6 18"/>',mark:'<path d="M6.5 4h11a1 1 0 0 1 1 1v15.5L12 16.8 5.5 20.5V5a1 1 0 0 1 1-1z"/>',head:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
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
function hm12(s){var p=String(s||'').split(':'),H=parseInt(p[0],10),M=parseInt(p[1],10);if(isNaN(H))return '--:--';return fmt12(H+(isNaN(M)?0:M)/60)}
var PNAMES=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
var PRAYERS=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
function todayTimes(off){var d=new Date();if(off)d.setDate(d.getDate()+off);
  return prayerTimes(d,S.lat,S.lon,tzOffset(new Date()),S.method,S.madhab)}
function nextPrayer(){
  var now=new Date(),cur=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  var t=todayTimes(0),list=PRAYERS.map(function(p){return {k:p[0],n:p[1],h:t[p[0]]}});
  var qh=qiyamHours();
  if(qh&&!isNaN(qh))list.push({k:'qiyam',n:'قيام الليل',h:qh});
  list.sort(function(a,b){return a.h-b.h});
  for(var i=0;i<list.length;i++){if(list[i].h>cur)return {key:list[i].k,name:list[i].n,time:list[i].h,left:list[i].h-cur,tomorrow:list[i].h>=24}}
  var tm=todayTimes(1);return {key:'fajr',name:'الفجر',time:tm.fajr,left:(24-cur)+tm.fajr,tomorrow:true};
}
/* قيام الليل: التلث الأخير من الليل (الليل من المغرب للفجر، مقسوم تلاتة) */
function qiyamHours(){
  var now=new Date(),cur=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  var t=todayTimes(0);
  if(cur<t.fajr){var y=todayTimes(-1),l1=(24-y.maghrib)+t.fajr;return t.fajr-l1/3}
  var n=todayTimes(1),l2=(24-t.maghrib)+n.fajr;return (24+n.fajr)-l2/3;
}
function qiyamRow(cls,withPlay){
  var on=(nextPrayer().key==='qiyam');
  if(cls==='pm')return '<div class="pm'+(on?' on':'')+'"><b>قيام الليل</b><span class="lat">'+hm(qiyamHours())+'</span><i>التلث الأخير من الليل</i></div>';
  return '<div class="r'+(on?' on':'')+'"><span class="nm">قيام الليل</span>'+
    (on?'<span class="badge" style="margin-inline-start:8px">القادمة</span>':'')+
    '<span class="tm lat">'+hm(qiyamHours())+'</span>'+
    (withPlay?'<button class="ic" data-play="qiyam" data-nm="قيام الليل" aria-label="تجربة صوت القيام" style="margin-inline-start:auto">'+ic('play')+'</button>':'')+'</div>';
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
function adhanSel(){return S.adhanSound||S.adhanReciter||'alafasy'}
function adhanUrl(){
  var a=ADHANS.filter(function(x){return x[0]===adhanSel()})[0];
  return a&&a[2]?a[2]:'adhan.mp3';
}
function stopAdhan(){
  try{if(window.__ad){window.__ad.onended=null;window.__ad.pause();window.__ad.currentTime=0;window.__ad=null}}catch(e){}
  try{if(window.__big){window.__big.pause();window.__big.currentTime=0;window.__big=null}}catch(e){}
  try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}
  var sc=document.getElementById('adhanScr');if(sc)sc.classList.add('hidden');
  revealAdhanDua();
}
function pickFromPhone(){
  if(window.NoorNative&&NoorNative.pickAdhan){try{NoorNative.pickAdhan();return}catch(e){}}
  toast('اختيار ملف أذان من الهاتف متاح في نسخة الأندرويد');
}
function playAdhan(name,timeStr,src){
  showAdhan(name,timeStr);
  /* نسخة الأندرويد: الخدمة الأصلية بتشغّل الصوت المختار بمستواه — الصفحة ما بتشغّلش حاجة */
  if(window.NoorNative&&NoorNative.playAdhanNow){try{NoorNative.playAdhanNow(name||'',timeStr||'');return}catch(e){}}
  if(window.NoorNative&&document.visibilityState!=='visible')return;
  try{
    var _fajr=isFajrName(name)&&!src&&adhanSel()!=='custom';
    window.__ad=new Audio(src||(_fajr?fajrUrl():adhanUrl()));window.__ad.volume=(S.adhanVol||90)/100;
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
  try{
    if(window.__tak){
      try{window.__tak.currentTime=0;var pr0=window.__tak.play();if(pr0&&pr0.catch)pr0.catch(function(){showTakbar(true,true)});showTakbar(true,false);return}catch(e0){window.__tak=null}
    }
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
function bell(){
  try{
    var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    if(!window.__ac)window.__ac=new C();
    var ac=window.__ac;if(ac.state==='suspended')ac.resume();
    var notes=[880,1174.66,1567.98],t0=ac.currentTime;
    notes.forEach(function(f,i){
      var o=ac.createOscillator(),g=ac.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,t0+i*0.18);
      g.gain.linearRampToValueAtTime(0.9,t0+i*0.18+0.03);
      g.gain.exponentialRampToValueAtTime(0.001,t0+i*0.18+1.1);
      o.connect(g);g.connect(ac.destination);
      o.start(t0+i*0.18);o.stop(t0+i*0.18+1.2);
    });
    setTimeout(function(){try{
      var o2=ac.createOscillator(),g2=ac.createGain();
      o2.type='sine';o2.frequency.value=1046.5;
      g2.gain.setValueAtTime(0,ac.currentTime);
      g2.gain.linearRampToValueAtTime(0.85,ac.currentTime+0.03);
      g2.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+1.4);
      o2.connect(g2);g2.connect(ac.destination);o2.start();o2.stop(ac.currentTime+1.5);
    }catch(e){}},900);
  }catch(e){}
}
var CANNON_ALT='iftar-cannon-v2.mp3';
function cannonFile(){return window.__cannonAlt?CANNON_ALT:'iftar-cannon.mp3'}
(function(){try{fetch(CANNON_ALT,{method:'HEAD'}).then(function(r){window.__cannonAlt=!!r.ok}).catch(function(){})}catch(e){}})();
function playSound(url,vol,onend){
  try{var a=new Audio(url);a.volume=vol||.95;a.onended=onend||null;
    a.play().catch(function(){toast('تعذر تشغيل الصوت')});return a}catch(e){return null}
}
function revealAdhanDua(){
  var d=document.querySelector('#adhanScr .ad-dua');
  if(d)d.classList.remove('off');
}
var AD_DUA='اللهم ربَّ هذه الدعوةِ التامَّة، والصلاةِ القائمة، آتِ محمدًا الوسيلةَ والفضيلة، وابعثه مقامًا محمودًا الذي وعدته';
function showBig(o){
  var sc=document.getElementById('adhanScr');if(!sc)return;
  o=o||{};
  sc.classList.remove('pre');
  var k=sc.querySelector('.ad-k'),n=document.getElementById('adName'),t=document.getElementById('adTime');
  if(k)k.textContent=o.kicker||'حان الآن وقت صلاة';
  if(n)n.textContent=o.name||'';
  if(t){t.textContent=o.time||'';t.style.display=o.time?'':'none'}
  var nt=sc.querySelector('.ad-note');
  if(o.note){
    if(!nt&&t){nt=document.createElement('div');nt.className='ad-note';t.parentNode.insertBefore(nt,t.nextSibling)}
    if(nt){nt.textContent=o.note;nt.style.display=''}
  }else if(nt){nt.style.display='none'}
  var dd=sc.querySelector('.ad-dua');
  if(dd){
    dd.innerHTML=o.dua?(esc(o.dua)+(o.src?'<span>'+esc(o.src)+'</span>':'')):'';
    if(o.dua&&!o.duaHidden)dd.classList.remove('off');else dd.classList.add('off');
    if(o.duaBig)dd.classList.add('big');else dd.classList.remove('big');
  }
  var stop=document.getElementById('adStop');
  if(stop){stop.textContent=o.stopLabel||'إيقاف الأذان';
    stop.onclick=function(){stopAdhan();if(o.stopToast)toast(o.stopToast)}}
  var act=document.getElementById('adAct');
  if(o.act){
    if(!act&&stop){act=document.createElement('button');act.id='adAct';act.className='ad-act';stop.parentNode.insertBefore(act,stop)}
    if(act){act.textContent=o.act;act.style.display='';act.onclick=function(){stopAdhan();go(o.href||'')}}
  }else if(act){act.style.display='none'}
  if(o.duaBig)sc.classList.add('adhkar');else sc.classList.remove('adhkar');
  sc.classList.remove('hidden');
}
var IQ_DUA='اللهم ربَّ هذه الدعوةِ التامَّة، والصلاةِ القائمة، آتِ محمدًا الوسيلةَ والفضيلة، وابعثه مقامًا محمودًا الذي وعدته';
function iqamaScreen(name,adhanStr,iqamaStr){
  showBig({kicker:'أقيمت الصلاة',name:'صلاة '+name,time:iqamaStr||adhanStr||'',
    note:adhanStr?('وقت الأذان '+adhanStr):'',dua:IQ_DUA,src:'رواه البخاري',duaHidden:true,stopLabel:'إغلاق',stopToast:'تم إغلاق شاشة الإقامة'});
}
var FAJR_ADHAN='adhan-fajr.mp3';
/* تسجيل فجر بالتثويب لمؤذن معيّن. أي مؤذن تاني بيشغّل أذانه العادي، والشاشة بتفضل تعرض «الصلاة خير من النوم» */
var FAJR_BY={alafasy:'adhan-fajr.mp3'};
function fajrUrl(){var r=adhanSel();return (r&&FAJR_BY[r])?FAJR_BY[r]:adhanUrl()}
function isFajrName(n){return /الفجر/.test(n||'')}
function showPreScreen(name,mins){
  var fj=isFajrName(name);
  showBig({kicker:'اقتربت',name:'صلاة '+(name||'')+' يا علي',
    time:'باقي '+mins+' دقائق',
    note:fj?'الصلاة خير من النوم · الصلاة خير من النوم':'',
    stopLabel:'تمام',stopToast:''});
  var sc=document.getElementById('adhanScr');if(sc)sc.classList.add('pre');
}
function showAdhan(name,timeStr){
  var fj=isFajrName(name);
  showBig({kicker:'حان الآن وقت صلاة',name:name||'الصلاة',time:timeStr||'',
    note:fj?'الصلاة خير من النوم · الصلاة خير من النوم':'',
    dua:AD_DUA,src:'رواه البخاري',duaHidden:true,stopLabel:'إيقاف الأذان',stopToast:'تم إيقاف الأذان'});
}
function playBigSound(src,vol){
  try{
    if(window.__big){try{window.__big.pause()}catch(e){}window.__big=null}
    var a=new Audio(src);a.volume=(vol==null?0.95:vol);window.__big=a;
    var pr=a.play();if(pr&&pr.catch)pr.catch(function(){toast('تعذر تشغيل الصوت')});
    return a;
  }catch(e){return null}
}
function showAdhkarScreen(kind){
  var m=(kind==='morning');
  showBig({kicker:'حان الآن وقت',name:m?'أذكار الصباح':'أذكار المساء',time:'',
    dua:m?'أصبحنا وأصبح الملك لله':'أمسينا وأمسى الملك لله',
    duaBig:true,act:'افتح الأذكار',href:'#/adhkar3/'+(m?'morning':'evening'),stopLabel:'إغلاق'});
  playBigSound(m?'adhkar-morning.mp3':'adhkar-evening.mp3',0.95);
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
  DATA.__tried=DATA.__tried||{};
  if(DATA.__tried[n])return Promise.resolve(null);
  DATA.__tried[n]=1;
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
/* [QURAN-HIDDEN] إشعار مؤقت لحد ما قسم القرآن يرجع بشكل جديد. */
function qSoon(){
  sheet('<h3>قسم القرآن</h3><div class="small muted" style="line-height:1.95">قسم القرآن بيتجهّز بشكل جديد وهيرجع قريب إن شاء الله.</div>'
    +'<button class="btn primary" id="qSoonOk" style="width:100%;margin-top:12px">تمام</button>');
  var b=$('#qSoonOk');if(b)b.onclick=closeSheet;
}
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
function wKey(d){var t=d||new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}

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


var ROUTES=[];
function route(re,fn){ROUTES.push({re:re,fn:fn})}

/* ---------- أذكار الصباح والمساء والنوم (نص علي كما هو) ---------- */
var ATHKAR3=[{"id":"morning","t":"أذكار الصباح","note":"تقبّل الله منا ومنكم وجعل صباحكم عامرًا بذكر الله","items":[{"h":"آية الكرسي (مرة واحدة)","x":"﴿ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ﴾","c":1},{"h":"سورة الإخلاص (3 مرات)","x":"﴿ قُلْ هُوَ اللَّهُ أَحَدٌ  اللَّهُ الصَّمَدُ  لَمْ يَلِدْ وَلَمْ يُولَدْ  وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴾","c":3},{"h":"سورة الفلق (3 مرات)","x":"﴿ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ  مِنْ شَرِّ مَا خَلَقَ  وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ  وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ  وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴾","c":3},{"h":"سورة الناس (3 مرات)","x":"﴿ قُلْ أَعُوذُ بِرَبِّ النَّاسِ  مَلِكِ النَّاسِ  إِلَٰهِ النَّاسِ  مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ  الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ  مِنَ الْجِنَّةِ وَالنَّاسِ ﴾","c":3},{"h":"أصبحنا وأصبح الملك لله (مرة واحدة)","x":"« أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ »","c":1},{"h":"سيد الاستغفار (مرة واحدة)","x":"« اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ »","c":1},{"h":"رضيت بالله ربًّا (3 مرات)","x":"« رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا »","c":3},{"h":"اللهم عافني في بدني (3 مرات)","x":"« اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ »","c":3},{"h":"اللهم إني أعوذ بك من الكفر والفقر (3 مرات)","x":"« اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ »","c":3},{"h":"بسم الله الذي لا يضر (3 مرات)","x":"« بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ »","c":3},{"h":"اللهم إني أسألك العفو والعافية (مرة واحدة)","x":"« اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي »","c":1},{"h":"اللهم بك أصبحنا (مرة واحدة)","x":"« اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ »","c":1},{"h":"اللهم ما أصبح بي من نعمة (مرة واحدة)","x":"« اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ »","c":1},{"h":"أصبحنا على فطرة الإسلام (مرة واحدة)","x":"« أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَكَلِمَةِ الْإِخْلَاصِ، وَدِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ »","c":1},{"h":"اللهم إني أسألك علمًا نافعًا (مرة واحدة)","x":"« اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا »","c":1}]},{"id":"evening","t":"أذكار المساء","note":"تقبّل الله منا ومنكم وجعل مساءكم عامرًا بذكر الله","items":[{"h":"آية الكرسي (مرة واحدة)","x":"﴿ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ﴾","c":1},{"h":"سورة الإخلاص (3 مرات)","x":"﴿ قُلْ هُوَ اللَّهُ أَحَدٌ  اللَّهُ الصَّمَدُ  لَمْ يَلِدْ وَلَمْ يُولَدْ  وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴾","c":3},{"h":"سورة الفلق (3 مرات)","x":"﴿ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ  مِنْ شَرِّ مَا خَلَقَ  وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ  وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ  وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴾","c":3},{"h":"سورة الناس (3 مرات)","x":"﴿ قُلْ أَعُوذُ بِرَبِّ النَّاسِ  مَلِكِ النَّاسِ  إِلَٰهِ النَّاسِ  مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ  الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ  مِنَ الْجِنَّةِ وَالنَّاسِ ﴾","c":3},{"h":"آخر آيتين من سورة البقرة (مرة واحدة)","x":"﴿ آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ  لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ﴾","c":1},{"h":"أمسينا وأمسى الملك لله (مرة واحدة)","x":"« أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ »","c":1},{"h":"سيد الاستغفار (مرة واحدة)","x":"« اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ »","c":1},{"h":"رضيت بالله ربًّا (3 مرات)","x":"« رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا »","c":3},{"h":"اللهم عافني في بدني (3 مرات)","x":"« اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ »","c":3},{"h":"اللهم إني أعوذ بك من الكفر والفقر (3 مرات)","x":"« اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ »","c":3},{"h":"بسم الله الذي لا يضر (3 مرات)","x":"« بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ »","c":3},{"h":"اللهم إني أسألك العفو والعافية (مرة واحدة)","x":"« اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي »","c":1},{"h":"اللهم بك أمسينا (مرة واحدة)","x":"« اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ »","c":1},{"h":"أمسينا على فطرة الإسلام (مرة واحدة)","x":"« أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ »","c":1},{"h":"يا حي يا قيوم برحمتك أستغيث (مرة واحدة)","x":"« يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ »","c":1},{"h":"اللهم عالم الغيب والشهادة (مرة واحدة)","x":"« اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ »","c":1},{"h":"أعوذ بكلمات الله التامات (3 مرات)","x":"« أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ »","c":3},{"h":"سبحان الله وبحمده (100 مرة)","x":"« سُبْحَانَ اللَّهِ وَبِحَمْدِهِ »","c":100}]},{"id":"sleep","t":"أذكار النوم","note":"نمتم في حفظ الله وأمانه تصبحون على خير","items":[{"h":"المعوذات : الإخلاص والفلق والناس (3 مرات)","x":"﴿ قُلْ هُوَ اللَّهُ أَحَدٌ  اللَّهُ الصَّمَدُ  لَمْ يَلِدْ وَلَمْ يُولَدْ  وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴾\n﴿ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ  مِنْ شَرِّ مَا خَلَقَ  وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ  وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ  وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴾\n﴿ قُلْ أَعُوذُ بِرَبِّ النَّاسِ  مَلِكِ النَّاسِ  إِلَٰهِ النَّاسِ  مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ  الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ  مِنَ الْجِنَّةِ وَالنَّاسِ ﴾","c":3},{"h":"آية الكرسي (مرة واحدة)","x":"﴿ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ﴾","c":1},{"h":"آخر آيتين من سورة البقرة (مرة واحدة)","x":"﴿ آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ  لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ﴾","c":1},{"h":"باسمك ربي وضعت جنبي (مرة واحدة)","x":"« بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ »","c":1},{"h":"اللهم خلقت نفسي وأنت توفاها (مرة واحدة)","x":"« اللَّهُمَّ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ »","c":1},{"h":"اللهم قني عذابك (3 مرات)","x":"« اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ »","c":3},{"h":"باسمك اللهم أموت وأحيا (مرة واحدة)","x":"« بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا »","c":1},{"h":"التسبيح والتحميد والتكبير (33 و 33 و34)","x":"« سُبْحَانَ اللَّهِ (33 مرة) وَالْحَمْدُ لِلَّهِ (33 مرة) اللَّهُ أَكْبَرُ (34 مرة) »","c":33},{"h":"اللهم رب السماوات السبع (مرة واحدة)","x":"« اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ »","c":1},{"h":"الحمد لله الذي أطعمنا وسقانا (مرة واحدة)","x":"« الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ »","c":1},{"h":"اللهم عالم الغيب والشهادة (مرة واحدة)","x":"« اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ »","c":1},{"h":"اللهم أسلمت نفسي إليك (مرة واحدة واجعلها آخر كلامك)","x":"« اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ »","c":1},{"h":"سورة السجدة (مرة واحدة)","x":"﴿ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ الٓمٓ 1 تَنزِيلُ ٱلْكِتَٰبِ لَا رَيْبَ فِيهِ مِن رَّبِّ ٱلْعَٰلَمِينَ 2 أَمْ يَقُولُونَ ٱفْتَرَىٰهُ ۚ بَلْ هُوَ ٱلْحَقُّ مِن رَّبِّكَ لِتُنذِرَ قَوْمًۭا مَّآ أَتَىٰهُم مِّن نَّذِيرٍۢ مِّن قَبْلِكَ لَعَلَّهُمْ يَهْتَدُونَ 3 ٱللَّهُ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَمَا بَيْنَهُمَا فِى سِتَّةِ أَيَّامٍۢ ثُمَّ ٱسْتَوَىٰ عَلَى ٱلْعَرْشِ ۖ مَا لَكُم مِّن دُونِهِۦ مِن وَلِىٍّۢ وَلَا شَفِيعٍ ۚ أَفَلَا تَتَذَكَّرُونَ 4 يُدَبِّرُ ٱلْأَمْرَ مِنَ ٱلسَّمَآءِ إِلَى ٱلْأَرْضِ ثُمَّ يَعْرُجُ إِلَيْهِ فِى يَوْمٍۢ كَانَ مِقْدَارُهُۥٓ أَلْفَ سَنَةٍۢ مِّمَّا تَعُدُّونَ 5 ذَٰلِكَ عَٰلِمُ ٱلْغَيْبِ وَٱلشَّهَٰدَةِ ٱلْعَزِيزُ ٱلرَّحِيمُ 6 ٱلَّذِىٓ أَحْسَنَ كُلَّ شَىْءٍ خَلَقَهُۥ ۖ وَبَدَأَ خَلْقَ ٱلْإِنسَٰنِ مِن طِينٍۢ 7 ثُمَّ جَعَلَ نَسْلَهُۥ مِن سُلَٰلَةٍۢ مِّن مَّآءٍۢ مَّهِينٍۢ 8 ثُمَّ سَوَّىٰهُ وَنَفَخَ فِيهِ مِن رُّوحِهِۦ ۖ وَجَعَلَ لَكُمُ ٱلسَّمْعَ وَٱلْأَبْصَٰرَ وَٱلْأَفْـِٔدَةَ ۚ قَلِيلًۭا مَّا تَشْكُرُونَ 9 وَقَالُوٓا۟ أَءِذَا ضَلَلْنَا فِى ٱلْأَرْضِ أَءِنَّا لَفِى خَلْقٍۢ جَدِيدٍۭ ۚ بَلْ هُم بِلِقَآءِ رَبِّهِمْ كَٰفِرُونَ 10 ۞ قُلْ يَتَوَفَّىٰكُم مَّلَكُ ٱلْمَوْتِ ٱلَّذِى وُكِّلَ بِكُمْ ثُمَّ إِلَىٰ رَبِّكُمْ تُرْجَعُونَ 11 وَلَوْ تَرَىٰٓ إِذِ ٱلْمُجْرِمُونَ نَاكِسُوا۟ رُءُوسِهِمْ عِندَ رَبِّهِمْ رَبَّنَآ أَبْصَرْنَا وَسَمِعْنَا فَٱرْجِعْنَا نَعْمَلْ صَٰلِحًا إِنَّا مُوقِنُونَ 12 وَلَوْ شِئْنَا لَءَاتَيْنَا كُلَّ نَفْسٍ هُدَىٰهَا وَلَٰكِنْ حَقَّ ٱلْقَوْلُ مِنِّى لَأَمْلَأَنَّ جَهَنَّمَ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ أَجْمَعِينَ 13 فَذُوقُوا۟ بِمَا نَسِيتُمْ لِقَآءَ يَوْمِكُمْ هَٰذَآ إِنَّا نَسِينَٰكُمْ ۖ وَذُوقُوا۟ عَذَابَ ٱلْخُلْدِ بِمَا كُنتُمْ تَعْمَلُونَ 14 إِنَّمَا يُؤْمِنُ بِـَٔايَٰتِنَا ٱلَّذِينَ إِذَا ذُكِّرُوا۟ بِهَا خَرُّوا۟ سُجَّدًۭا وَسَبَّحُوا۟ بِحَمْدِ رَبِّهِمْ وَهُمْ لَا يَسْتَكْبِرُونَ ۩ 15 تَتَجَافَىٰ جُنُوبُهُمْ عَنِ ٱلْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًۭا وَطَمَعًۭا وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ 16 فَلَا تَعْلَمُ نَفْسٌۭ مَّآ أُخْفِىَ لَهُم مِّن قُرَّةِ أَعْيُنٍۢ جَزَآءًۢ بِمَا كَانُوا۟ يَعْمَلُونَ 17 أَفَمَن كَانَ مُؤْمِنًۭا كَمَن كَانَ فَاسِقًۭا ۚ لَّا يَسْتَوُۥنَ 18 أَمَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ فَلَهُمْ جَنَّٰتُ ٱلْمَأْوَىٰ نُزُلًۢا بِمَا كَانُوا۟ يَعْمَلُونَ 19 وَأَمَّا ٱلَّذِينَ فَسَقُوا۟ فَمَأْوَىٰهُمُ ٱلنَّارُ ۖ كُلَّمَآ أَرَادُوٓا۟ أَن يَخْرُجُوا۟ مِنْهَآ أُعِيدُوا۟ فِيهَا وَقِيلَ لَهُمْ ذُوقُوا۟ عَذَابَ ٱلنَّارِ ٱلَّذِى كُنتُم بِهِۦ تُكَذِّبُونَ 20 وَلَنُذِيقَنَّهُم مِّنَ ٱلْعَذَابِ ٱلْأَدْنَىٰ دُونَ ٱلْعَذَابِ ٱلْأَكْبَرِ لَعَلَّهُمْ يَرْجِعُونَ 21 وَمَنْ أَظْلَمُ مِمَّن ذُكِّرَ بِـَٔايَٰتِ رَبِّهِۦ ثُمَّ أَعْرَضَ عَنْهَآ ۚ إِنَّا مِنَ ٱلْمُجْرِمِينَ مُنتَقِمُونَ 22 وَلَقَدْ ءَاتَيْنَا مُوسَى ٱلْكِتَٰبَ فَلَا تَكُن فِى مِرْيَةٍۢ مِّن لِّقَآئِهِۦ ۖ وَجَعَلْنَٰهُ هُدًۭى لِّبَنِىٓ إِسْرَٰٓءِيلَ 23 وَجَعَلْنَا مِنْهُمْ أَئِمَّةًۭ يَهْدُونَ بِأَمْرِنَا لَمَّا صَبَرُوا۟ ۖ وَكَانُوا۟ بِـَٔايَٰتِنَا يُوقِنُونَ 24 إِنَّ رَبَّكَ هُوَ يَفْصِلُ بَيْنَهُمْ يَوْمَ ٱلْقِيَٰمَةِ فِيمَا كَانُوا۟ فِيهِ يَخْتَلِفُونَ 25 أَوَلَمْ يَهْدِ لَهُمْ كَمْ أَهْلَكْنَا مِن قَبْلِهِم مِّنَ ٱلْقُرُونِ يَمْشُونَ فِى مَسَٰكِنِهِمْ ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ ۖ أَفَلَا يَسْمَعُونَ 26 أَوَلَمْ يَرَوْا۟ أَنَّا نَسُوقُ ٱلْمَآءَ إِلَى ٱلْأَرْضِ ٱلْجُرُزِ فَنُخْرِجُ بِهِۦ زَرْعًۭا تَأْكُلُ مِنْهُ أَنْعَٰمُهُمْ وَأَنفُسُهُمْ ۖ أَفَلَا يُبْصِرُونَ 27 وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلْفَتْحُ إِن كُنتُمْ صَٰدِقِينَ 28 قُلْ يَوْمَ ٱلْفَتْحِ لَا يَنفَعُ ٱلَّذِينَ كَفَرُوٓا۟ إِيمَٰنُهُمْ وَلَا هُمْ يُنظَرُونَ 29 فَأَعْرِضْ عَنْهُمْ وَٱنتَظِرْ إِنَّهُم مُّنتَظِرُونَ 30 ﴾","c":1},{"h":"سورة الملك (مرة واحدة)","x":"﴿ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ 1 ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًۭا ۚ وَهُوَ ٱلْعَزِيزُ ٱلْغَفُورُ 2 ٱلَّذِى خَلَقَ سَبْعَ سَمَٰوَٰتٍۢ طِبَاقًۭا ۖ مَّا تَرَىٰ فِى خَلْقِ ٱلرَّحْمَٰنِ مِن تَفَٰوُتٍۢ ۖ فَٱرْجِعِ ٱلْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍۢ 3 ثُمَّ ٱرْجِعِ ٱلْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ ٱلْبَصَرُ خَاسِئًۭا وَهُوَ حَسِيرٌۭ 4 وَلَقَدْ زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنْيَا بِمَصَٰبِيحَ وَجَعَلْنَٰهَا رُجُومًۭا لِّلشَّيَٰطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ ٱلسَّعِيرِ 5 وَلِلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ ٱلْمَصِيرُ 6 إِذَآ أُلْقُوا۟ فِيهَا سَمِعُوا۟ لَهَا شَهِيقًۭا وَهِىَ تَفُورُ 7 تَكَادُ تَمَيَّزُ مِنَ ٱلْغَيْظِ ۖ كُلَّمَآ أُلْقِىَ فِيهَا فَوْجٌۭ سَأَلَهُمْ خَزَنَتُهَآ أَلَمْ يَأْتِكُمْ نَذِيرٌۭ 8 قَالُوا۟ بَلَىٰ قَدْ جَآءَنَا نَذِيرٌۭ فَكَذَّبْنَا وَقُلْنَا مَا نَزَّلَ ٱللَّهُ مِن شَىْءٍ إِنْ أَنتُمْ إِلَّا فِى ضَلَٰلٍۢ كَبِيرٍۢ 9 وَقَالُوا۟ لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِىٓ أَصْحَٰبِ ٱلسَّعِيرِ 10 فَٱعْتَرَفُوا۟ بِذَنۢبِهِمْ فَسُحْقًۭا لِّأَصْحَٰبِ ٱلسَّعِيرِ 11 إِنَّ ٱلَّذِينَ يَخْشَوْنَ رَبَّهُم بِٱلْغَيْبِ لَهُم مَّغْفِرَةٌۭ وَأَجْرٌۭ كَبِيرٌۭ 12 وَأَسِرُّوا۟ قَوْلَكُمْ أَوِ ٱجْهَرُوا۟ بِهِۦٓ ۖ إِنَّهُۥ عَلِيمٌۢ بِذَاتِ ٱلصُّدُورِ 13 أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ ٱللَّطِيفُ ٱلْخَبِيرُ 14 هُوَ ٱلَّذِى جَعَلَ لَكُمُ ٱلْأَرْضَ ذَلُولًۭا فَٱمْشُوا۟ فِى مَنَاكِبِهَا وَكُلُوا۟ مِن رِّزْقِهِۦ ۖ وَإِلَيْهِ ٱلنُّشُورُ 15 ءَأَمِنتُم مَّن فِى ٱلسَّمَآءِ أَن يَخْسِفَ بِكُمُ ٱلْأَرْضَ فَإِذَا هِىَ تَمُورُ 16 أَمْ أَمِنتُم مَّن فِى ٱلسَّمَآءِ أَن يُرْسِلَ عَلَيْكُمْ حَاصِبًۭا ۖ فَسَتَعْلَمُونَ كَيْفَ نَذِيرِ 17 وَلَقَدْ كَذَّبَ ٱلَّذِينَ مِن قَبْلِهِمْ فَكَيْفَ كَانَ نَكِيرِ 18 أَوَلَمْ يَرَوْا۟ إِلَى ٱلطَّيْرِ فَوْقَهُمْ صَٰٓفَّٰتٍۢ وَيَقْبِضْنَ ۚ مَا يُمْسِكُهُنَّ إِلَّا ٱلرَّحْمَٰنُ ۚ إِنَّهُۥ بِكُلِّ شَىْءٍۭ بَصِيرٌ 19 أَمَّنْ هَٰذَا ٱلَّذِى هُوَ جُندٌۭ لَّكُمْ يَنصُرُكُم مِّن دُونِ ٱلرَّحْمَٰنِ ۚ إِنِ ٱلْكَٰفِرُونَ إِلَّا فِى غُرُورٍ 20 أَمَّنْ هَٰذَا ٱلَّذِى يَرْزُقُكُمْ إِنْ أَمْسَكَ رِزْقَهُۥ ۚ بَل لَّجُّوا۟ فِى عُتُوٍّۢ وَنُفُورٍ 21 أَفَمَن يَمْشِى مُكِبًّا عَلَىٰ وَجْهِهِۦٓ أَهْدَىٰٓ أَمَّن يَمْشِى سَوِيًّا عَلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ 22 قُلْ هُوَ ٱلَّذِىٓ أَنشَأَكُمْ وَجَعَلَ لَكُمُ ٱلسَّمْعَ وَٱلْأَبْصَٰرَ وَٱلْأَفْـِٔدَةَ ۖ قَلِيلًۭا مَّا تَشْكُرُونَ 23 قُلْ هُوَ ٱلَّذِى ذَرَأَكُمْ فِى ٱلْأَرْضِ وَإِلَيْهِ تُحْشَرُونَ 24 وَيَقُولُونَ مَتَىٰ هَٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَٰدِقِينَ 25 قُلْ إِنَّمَا ٱلْعِلْمُ عِندَ ٱللَّهِ وَإِنَّمَآ أَنَا۠ نَذِيرٌۭ مُّبِينٌۭ 26 فَلَمَّا رَأَوْهُ زُلْفَةًۭ سِيٓـَٔتْ وُجُوهُ ٱلَّذِينَ كَفَرُوا۟ وَقِيلَ هَٰذَا ٱلَّذِى كُنتُم بِهِۦ تَدَّعُونَ 27 قُلْ أَرَءَيْتُمْ إِنْ أَهْلَكَنِىَ ٱللَّهُ وَمَن مَّعِىَ أَوْ رَحِمَنَا فَمَن يُجِيرُ ٱلْكَٰفِرِينَ مِنْ عَذَابٍ أَلِيمٍۢ 28 قُلْ هُوَ ٱلرَّحْمَٰنُ ءَامَنَّا بِهِۦ وَعَلَيْهِ تَوَكَّلْنَا ۖ فَسَتَعْلَمُونَ مَنْ هُوَ فِى ضَلَٰلٍۢ مُّبِينٍۢ 29 قُلْ أَرَءَيْتُمْ إِنْ أَصْبَحَ مَآؤُكُمْ غَوْرًۭا فَمَن يَأْتِيكُم بِمَآءٍۢ مَّعِينٍۭ 30 ﴾\n« كان النبي ﷺ لا ينام حتى يقرأ الم تنزيل وتبارك الذي بيده الملك »","c":1}]}];

/* ---------- بحث موحّد ---------- */
function normAr(s){return String(s==null?'':s).toLowerCase()
  .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0649/g,'\u064a').replace(/\u0629/g,'\u0647')
  .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED\u200f\u200b]/g,'')
  .replace(/[\u0660-\u0669]/g,function(d){return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d))})
  .replace(/[^\w\u0600-\u06FF ]+/g,' ').replace(/\s+/g,' ').trim()}
function hit(q,fields){var s=normAr(q);if(!s)return true;
  var hay=normAr((fields||[]).join(' '));
  return s.split(' ').filter(Boolean).every(function(w){return hay.indexOf(w)>=0})}
function sBox(id,ph,val){return '<div class="sbox">'+ic('search')+'<input id="'+id+'" type="search" autocomplete="off" placeholder="'+esc(ph)+'" value="'+esc(val||'')+'"></div>'}
function bindSBox(id,fn){var el=$('#'+id);if(!el)return;el.oninput=function(){fn(el.value)}}
function bindLive(id,boxId,fn){var el=$('#'+id),box=$('#'+boxId);if(!el||!box)return;el.oninput=function(){box.innerHTML=fn(el.value)}}
function injectStyles(){
  if($('#noorx'))return;
  var st=document.createElement('style');st.id='noorx';
  st.textContent='.sbox{display:flex;align-items:center;gap:8px;background:var(--card,rgba(0,0,0,.04));border:1px solid rgba(128,128,128,.25);border-radius:14px;padding:9px 12px;margin:10px 0 12px}'+
   '.sbox svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;opacity:.55;flex:0 0 auto}'+
   '.sbox input{flex:1;background:transparent;border:0;outline:0;font:inherit;color:inherit;font-size:15px;min-width:0}'+
   '.favb{background:transparent;border:0;padding:6px 4px;font-size:21px;line-height:1;cursor:pointer;color:var(--accent,#c9a227);opacity:.55;flex:0 0 auto}'+
   '.favb.on{opacity:1}'+
   '.item{display:flex;align-items:center;gap:6px}'+
   '.grprow{display:flex;align-items:center;gap:10px;padding:14px 14px;margin-bottom:8px;border-radius:16px;background:var(--card,rgba(0,0,0,.04));text-decoration:none;color:inherit}'+
   '.grprow .gt{font-weight:800;font-size:15px}.grprow .gs{font-size:12px;opacity:.7;margin-top:3px}'+
   '.grprow .gn{margin-inline-start:auto;font-size:12px;opacity:.65;white-space:nowrap}'+
   '.subtabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;margin-bottom:6px}'+
   '.subtabs a{flex:0 0 auto;font-size:12.5px;padding:7px 12px;border-radius:999px;background:rgba(128,128,128,.14);text-decoration:none;color:inherit;font-weight:700}'+
   '.subtabs a.on{background:var(--accent,#c9a227);color:#0b0b0b}';
  document.head.appendChild(st);
}

/* ---------- أدعية الحالات (v210) ---------- */
var DUAS2=[
 {id:'hamm',t:'الهم والحزن',ic:'heart',items:[
  {t:'دعاء الكرب',x:'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',r:'رواه البخاري ومسلم'},
  {t:'دعاء الهم والحزن',x:'اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي',r:'رواه أحمد، وصححه الألباني'},
  {t:'الاستعاذة من الهم والحزن',x:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',r:'رواه البخاري'},
  {t:'تفريج الهم',x:'اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ',r:'رواه أبو داود، وحسّنه الألباني'},
  {t:'التوكل والكفاية',x:'حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيلُ',r:'قالها إبراهيم عليه السلام، وأوردها البخاري في كتاب التفسير'}
 ]},
 {id:'dayq',t:'الضيق والكرب',ic:'drop',items:[
  {t:'دعاء يونس عليه السلام',x:'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',r:'سورة الأنبياء ٨٧'},
  {t:'دعاء ذي النون في الكرب',x:'فَنَادَى فِي الظُّلُمَاتِ أَنْ لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',r:'سورة الأنبياء ٨٧ — وقال ﷺ: «دعوة أخي يونس... ما دعا بها مسلم في شيء إلا استجاب الله له» رواه الترمذي'},
  {t:'عند لقاء العدو والخوف',x:'اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ شَرِّهِمْ، وَنَدْرَأُ بِكَ فِي نُحُورِهِمْ',r:'رواه أبو داود'},
  {t:'دعاء الكرب الشديد',x:'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',r:'رواه ابن حبان وابن السني'},
  {t:'الاستغاثة',x:'يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي',r:'رواه الترمذي وحسّنه'}
 ]},
 {id:'marad',t:'المرض والشفاء',ic:'drop',items:[
  {t:'دعاء المريض لنفسه',x:'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ',r:'رواه أبو داود والترمذي، وقال: حسن'},
  {t:'دعاء العيادة',x:'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شَافِيَ إِلَّا أَنْتَ',r:'رواه البخاري ومسلم'},
  {t:'الرقية النبوية',x:'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، وَمِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ',r:'رواه مسلم'},
  {t:'عند زيارة المريض',x:'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ',r:'رواه البخاري'},
  {t:'دعاء العافية',x:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ',r:'رواه أبو داود'}
 ]},
 {id:'aam',t:'أدعية عامة',ic:'dua',items:[
  {t:'خير الدنيا والآخرة',x:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',r:'سورة البقرة ٢٠١'},
  {t:'الهدى والتقى',x:'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',r:'رواه مسلم'},
  {t:'إصلاح الدين والدنيا',x:'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي',r:'رواه مسلم'},
  {t:'دوام النعمة',x:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ',r:'رواه مسلم'},
  {t:'العلم النافع',x:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',r:'رواه ابن ماجه'},
  {t:'الاستخارة',x:'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ',r:'رواه البخاري'}
 ]},
 {id:'ahbab',t:'أدعية للأحباب',ic:'heart',items:[
  {t:'للوالدين',x:'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',r:'سورة الإسراء ٢٤'},
  {t:'للزوج والذرية',x:'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',r:'سورة الفرقان ٧٤'},
  {t:'للمسافر والأهل',x:'أَسْتَوْدِعُكَ اللَّهَ الَّذِي لَا يَضِيعُ وَدَائِعُهُ',r:'رواه ابن ماجه'},
  {t:'دعاء الأخ لأخيه',x:'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ مَنْزِلَهُ وَوَسِّعْ مُدْخَلَهُ',r:'رواه مسلم في الدعاء للميت، ويُستحب مثله للحي بالمعنى'},
  {t:'البركة للعروسين',x:'بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',r:'رواه أبو داود والترمذي'}
 ]}
];

/* ---------- اعرف نبيك: القايمة المرتبة (v210) ---------- */
var NABI_EXTRA={
 dowBirth:'الاثنين',
 dowDeath:'الاثنين',
 khalat:'لم يثبت في المصادر المشهورة ذكرٌ لخالاته من النسب، وثبت له أخواتٌ من الرضاعة، أشهرهنّ الشيماء بنت الحارث السعدية',
 deathFather:'توفي عبد الله بن عبد المطلب وأمه حامل به، ودُفن بالمدينة عند أخواله بني النجار',
 deathMother:'توفيت آمنة بنت وهب بالأبواء — بين مكة والمدينة — وهو ابن ست سنين',
 deathGrand:'توفي جدّه عبد المطلب بمكة وعمره ثماني سنين، فكفله بعده عمّه أبو طالب',
 ageAtDeath:'ثلاث وستون سنة'
};
function nabiField(k){
  var P=DATA.prophet;if(!P)return '';
  for(var i=0;i<P.secs.length;i++){
    var fs=P.secs[i].f;
    for(var j=0;j<fs.length;j++)if(fs[j].k===k)return fs[j].v;
  }
  return '';
}
function nabiRows(){
  var rows=[
   ['الاسم كامل',nabiField('الاسم الكامل')],
   ['يوم المولد',NABI_EXTRA.dowBirth],
   ['تاريخ المولد',nabiField('تاريخ الميلاد')],
   ['مكان المولد',nabiField('مكان الميلاد')],
   ['عام المولد',nabiField('سنة الميلاد')],
   ['اسم الأب',nabiField('اسم الأب')],
   ['اسم الأم',nabiField('اسم الأم')],
   ['اسم الجد',nabiField('اسم الجد')],
   ['الأعمام',nabiField('أعمامه')],
   ['العمات',nabiField('عماته')],
   ['الأخوال',nabiField('أخواله')],
   ['الخالات',NABI_EXTRA.khalat],
   ['وفاة الأب',NABI_EXTRA.deathFather],
   ['وفاة الأم',NABI_EXTRA.deathMother],
   ['وفاة الجد',NABI_EXTRA.deathGrand],
   ['أسماؤه',nabiField('أسماؤه')],
   ['عمره',nabiField('العمر')],
   ['غزواته',nabiField('عدد الغزوات')],
   ['تاريخ الوفاة',nabiField('تاريخ الوفاة')],
   ['يوم الوفاة',NABI_EXTRA.dowDeath],
   ['عمره وقت الوفاة',NABI_EXTRA.ageAtDeath],
   ['زوجاته',(DATA.prophet.secs.filter(function(x){return x.t.indexOf('زوجاته')>=0})[0]||{f:[]}).f.map(function(f){return f.k}).join(' · ')]
  ];
  return rows.filter(function(r){return r[1]});
}

var FIQH_FALLBACK=[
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
  ];;
/* ---------- router ---------- */
function go(h){location.hash=h}
function render(){
  var h=location.hash||'#/';
  var path=h.replace(/^#\/?/,'').split('/').filter(Boolean);
  var view=$('#view');
  var _need=(path[0]==='academy')?'academy':(path[0]==='zakat')?'zakat':(path[0]==='sunnah')?'sunnah':(path[0]==='quran'||path[0]==='mushaf'||path[0]==='read')?'quran':(path[0]==='adhkar'||path[0]==='adhkar-g')?'adhkar':(path[0]==='duas')?'duas':(path[0]==='names')?'names':(path[0]==='hadith')?'hadith':(path[0]==='prophet')?'prophet':(path[0]==='stories')?'stories':(path[0]==='quiz')?'quiz':null;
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
  var items=[['','home','الرئيسية','home'],['noor','noor','نور','moon'],['sunnah','sunnah','السنن','sun'],['adhkar','adhkar','الأذكار','beads'],['stories','stories','القصص','stories'],['calendar','calendar','التقويم','cal']];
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
 yasser:{n:'ياسر الدوسري',s:'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',miss:[],t:'تلاوة كاملة'},
 sobhi:{n:'إسلام صبحي',s:'https://cdn.mp3quran.net/audio/islam-sobhi/r1/',miss:[],alt:{37:'https://quranhayat.com/quran/islam_sobhi/037.mp3',39:'https://quranhayat.com/quran/islam_sobhi/039.mp3',40:'https://quranhayat.com/quran/islam_sobhi/040.mp3',45:'https://quranhayat.com/quran/islam_sobhi/045.mp3',65:'https://quranhayat.com/quran/islam_sobhi/065.mp3'},t:'تلاوة كاملة'},
 afasy:{n:'مشاري راشد العفاسي',s:'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/',miss:[],t:'تلاوة كاملة'},
 maher:{n:'ماهر المعيقلي',s:'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',miss:[],t:'تلاوة كاملة'},
 basit:{n:'عبد الباسط عبد الصمد',s:'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',miss:[],t:'تلاوة كاملة'},
 ajmi:{n:'أحمد بن علي العجمي',s:'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/',miss:[],t:'تلاوة كاملة'},
 qatami:{n:'ناصر القطامي',s:'https://cdn.mp3quran.net/audio/nasser-qatami/r1/',miss:[],t:'تلاوة كاملة'},
 rifaat:{n:'محمد رفعت',s:'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/',miss:[2,3,4,5,6,7,8,9,13,14,15,16,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,49,50,51,52,53,57,58,59,60,61,62,63,64,65,66,67,68,70,71,74,80,84,90,91,92,93,94,95,97,99,101,102,103,104,105,106,107,108,109,110,111,112,113,114],t:'تسجيلات قديمة، ٣١ سورة متوفرة'}
};
var REC_ORDER=['sobhi','afasy','ajmi'];
var FB_REC='maher';
var PLAY={surah:0,playing:false,audio:null};
function pad3(n){return ('00'+n).slice(-3)}
function surahSrc(n,k){
  k=k||S.reciter||'sobhi';var r=RECITERS[k]||RECITERS.sobhi;
  if(r.miss&&r.miss.indexOf(n)>=0){var f=RECITERS[FB_REC];return {url:f.s+pad3(n)+'.mp3',rec:f.n,fb:true,owner:r.n}}
  if(r.alt&&r.alt[n])return {url:r.alt[n],rec:r.n,fb:false,owner:r.n};
  return {url:r.s+pad3(n)+'.mp3',rec:r.n,fb:false,owner:r.n};
}
function audioUrl(n){return surahSrc(n).url}
function renderPlayer(){
  var p=$('#player');
  if(!PLAY.surah){p.classList.add('hidden');p.innerHTML='';return}
  p.classList.remove('hidden');
  var su=DATA.quran?DATA.quran.surahs[PLAY.surah-1]:{name:''};
  var src=surahSrc(PLAY.surah,PLAY.rec||undefined);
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
  if(!PLAY.audio)makeAudio(PLAY.rec?surahSrc(PLAY.surah,PLAY.rec).url:audioUrl(PLAY.surah));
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
function bulkStart(keys){
  if(DL.on)return;
  keys=keys&&keys.length?keys:[S.reciter||'afasy'];
  DL.on=true;DL.stop=false;DL.ok=0;DL.skip=0;
  var ki=0,n=1;
  DL.total=keys.length*114;
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  function step(){
    if(DL.stop){DL.on=false;dlBar(false);toast('تم إيقاف التحميل · '+DL.ok+' سورة');render();return}
    if(n>114){
      ki++;n=1;
      if(ki>=keys.length){DL.on=false;dlBar(false);toast('تم تحميل التلاوات المختارة ✓');markDl();render();return}
    }
    var src=surahSrc(n,keys[ki]);
    var done=function(st){
      if(st==='cached')DL.skip++;else DL.ok++;
      dlBar(true,'تحميل '+RECITERS[keys[ki]].n+' · سورة '+arNum(n)+' من ١١٤ · '+arNum(DL.ok)+' محفوظة',Math.round(((ki*114)+(n))/DL.total*100));
      n++;setTimeout(step,40);
    };
    putAudio(src.url).then(done).catch(function(){
      if(!src.fb){var f=surahSrc(n,FB_REC);putAudio(f.url).then(done).catch(function(){n++;setTimeout(step,40)})}
      else{n++;setTimeout(step,40)}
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


/* ---------- أجزاء القرآن وأحزابه وأرباعه ---------- */
var QPARTS=null,qpartsTried=false,qpartsCbs=[];
function qLoadParts(cb){
  if(QPARTS){if(cb)cb(QPARTS);return}
  if(cb)qpartsCbs.push(cb);
  if(qpartsTried)return;
  qpartsTried=true;
  fetch('qparts.json?v='+APPVER).then(function(r){if(!r||!r.ok)throw 0;return r.json()}).then(function(j){
    if(!j||!j.rub||j.rub.length!==240)throw 0;
    QPARTS=j;
  }).catch(function(){QPARTS=null}).then(function(){
    var c=qpartsCbs.slice(),i;qpartsCbs=[];
    for(i=0;i<c.length;i++){try{c[i](QPARTS)}catch(e){}}
  });
}
function qStarts(){var a=[0],i,s;for(i=0;i<DATA.quran.surahs.length;i++){s=DATA.quran.surahs[i];a.push(a[a.length-1]+s.count)}return a}
function qGlobal(n,i){var st=qStarts();return st[n-1]+i}
function qCoordOf(g){var st=qStarts(),n=1;while(n<st.length-1&&st[n]<g)n++;return {n:n,i:g-st[n-1]}}
function qCounts(g){
  if(!QPARTS)return null;
  function cnt(arr){var c=0;while(c<arr.length&&arr[c]<=g)c++;return c}
  return {rub:cnt(QPARTS.rub),nisf:cnt(QPARTS.nisf),hizb:cnt(QPARTS.hizb),juz:cnt(QPARTS.juz)};
}
var PART_LABEL={juz:'الجزء',hizb:'الحزب',nisf:'نصف الحزب',rub:'الربع'};
function qMilestone(g){
  if(!QPARTS)return;
  var c=qCounts(g),d=store.get('qdone',{rub:0,nisf:0,hizb:0,juz:0});
  var best=null,i,k;
  var ord=['rub','nisf','hizb','juz'];
  for(i=0;i<ord.length;i++){k=ord[i];if((c[k]-1)>(d[k]||0))best=k}
  if(!best)return;
  store.set('qdone',{rub:c.rub-1,nisf:c.nisf-1,hizb:c.hizb-1,juz:c.juz-1});
  var num=c[best]-1;
  var arr=QPARTS[best];
  var nx=arr[num]||null;
  var host=document.getElementById('qread');
  if(!host)return;
  var old=document.getElementById('qmile');if(old)old.parentNode.removeChild(old);
  var card=document.createElement('div');
  card.id='qmile';card.className='qmile';
  card.innerHTML='<b>خلصت '+PART_LABEL[best]+' '+arNum(num)+'</b>'+
    (nx?('<button class="btn primary" id="qmnext">ابدأ '+PART_LABEL[best]+' '+arNum(num+1)+'</button>'):'<span class="small muted">تم ختم القرآن كاملًا، تقبّل الله 🤍</span>');
  host.insertBefore(card,host.firstChild);
  var b=document.getElementById('qmnext');
  if(b&&nx)b.onclick=function(){var co=qCoordOf(nx);go('#/quran/'+co.n+'/'+co.i)};
  try{vibrate(120)}catch(e){}
}
function qProgressAt(n,i){
  var g=qGlobal(n,i);
  var st=store.get('qprog',{g:0});
  if(g>=(st.g||0))store.set('qprog',{n:n,i:i,g:g});
  qMilestone(g);
}
function qTrack(n){
  var box=document.getElementById('ayat');
  if(!box||!('IntersectionObserver' in window))return;
  var seen=0;
  var io=new IntersectionObserver(function(es){
    var i,el,v;
    for(i=0;i<es.length;i++){
      if(!es[i].isIntersecting)continue;
      el=es[i].target;v=parseInt(el.getAttribute('data-i'),10);
      if(v>seen){seen=v;qProgressAt(n,v)}
    }
  },{rootMargin:'0px 0px -55% 0px'});
  $$('#ayat .ayah').forEach(function(el){io.observe(el)});
}
function qreadCls(){return 'qread qt-'+(S.qtheme||'paper')+' qf-'+(S.qfont||'amiri')}
function qApply(){
  var w=document.getElementById('qread');if(!w)return;
  w.className=qreadCls();
  w.style.setProperty('--qfs',String(S.qsize||1));
  w.style.setProperty('--qdim',String((100-(S.qbright||100))/100));
}
function qFontSheet(){
  var fonts=[['amiri','أميري — خط مصحف'],['cairo','القاهرة — خط حديث'],['sys','خط الجهاز']];
  sheet('<h3>خط المصحف وحجمه</h3><div class="list">'+fonts.map(function(f){
    return '<button class="item" data-f="'+f[0]+'" style="width:100%;text-align:right"><div style="flex:1"><div class="ttl">'+esc(f[1])+'</div></div>'+
      (S.qfont===f[0]?'<span class="badge">مختار</span>':'')+'</button>'}).join('')+'</div>'+
    '<div class="sec-t" style="margin-top:14px">حجم الخط</div>'+
    '<div class="qslider"><input type="range" id="qSize" min="80" max="180" step="5" value="'+Math.round((S.qsize||1)*100)+'"><b id="qSizeV">'+arNum(Math.round((S.qsize||1)*100))+'٪</b></div>');
  $$('#sheet .item').forEach(function(b){b.onclick=function(){S.qfont=b.getAttribute('data-f');saveS();qApply();closeSheet();toast('تم تغيير الخط')}});
  var sl=document.getElementById('qSize');
  if(sl){sl.oninput=function(){S.qsize=parseInt(sl.value,10)/100;document.getElementById('qSizeV').textContent=arNum(sl.value)+'٪';saveS();qApply()}}
}
function qThemeSheet(){
  var th=[['paper','ورقي'],['sepia','سيبيا'],['night','ليلي'],['green','أخضر']];
  sheet('<h3>لون صفحة المصحف</h3><div class="qthemes">'+th.map(function(t){
    return '<button class="qth qt-'+t[0]+'" data-t="'+t[0]+'"><span>'+esc(t[1])+'</span>'+(S.qtheme===t[0]?'<i>✓</i>':'')+'</button>'}).join('')+'</div>'+
    '<div class="small muted" style="margin-top:12px;line-height:1.8">لون الصفحة يخصّ المصحف فقط، ولا يغيّر ثيم التطبيق.</div>');
  $$('#sheet .qth').forEach(function(b){b.onclick=function(){S.qtheme=b.getAttribute('data-t');saveS();qApply();closeSheet();toast('تم تغيير لون الصفحة')}});
}
function qBrightSheet(){
  sheet('<h3>إضاءة الصفحة</h3><div class="qslider"><input type="range" id="qBri" min="40" max="100" step="5" value="'+(S.qbright||100)+'"><b id="qBriV">'+arNum(S.qbright||100)+'٪</b></div>'+
    '<div class="small muted" style="margin-top:10px;line-height:1.8">تخفيض الإضاءة يغشى الصفحة بسواد خفيف، ويظل النص واضحًا.</div>');
  var sl=document.getElementById('qBri');
  if(sl){sl.oninput=function(){S.qbright=parseInt(sl.value,10);document.getElementById('qBriV').textContent=arNum(sl.value)+'٪';saveS();qApply()}}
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
  if(np.tomorrow&&np.time<24)tgt.setDate(tgt.getDate()+1);
  if(!np.tomorrow&&tgt.getTime()<Date.now())tgt.setDate(tgt.getDate()+1);
  var cd=function(){var l=Math.max(0,(tgt.getTime()-Date.now())/1000);var hh=Math.floor(l/3600),mm=Math.floor((l-hh*3600)/60),ss=Math.floor(l-hh*3600-mm*60);
    return (hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss};
  v.innerHTML=
  '<div id="permBanner"></div>'+
  '<div class="nowbar"><div class="nb-clock lat" id="liveclock">'+clock12(today)+'</div>'+
   '<div class="nb-dates"><div>'+esc(gregText(today))+'</div>'+
   '<div class="nb-h">'+arNum(hijri(today).d)+' '+esc(hijri(today).name)+' '+arNum(hijri(today).y)+' هـ</div></div></div>'+
  '<div class="row" style="margin:8px 2px 12px"><div style="font-size:19px;font-weight:800">'+esc(greeting())+'</div></div>'+
  '<div class="card hero grad"><div class="top"><div><div class="lbl">الصلاة القادمة</div>'+
   '<div class="next">'+np.name+'</div><div class="at lat">'+fmt12(np.time)+(np.tomorrow?' · غداً':'')+'</div></div>'+
   '<div class="cd lat" id="cd">'+cd()+'</div></div>'+
   '</div>'+
  '<div class="sec-t">آية اليوم<span>آية اليوم</span></div>'+
  (ay?'<div class="card aycard"><div class="aytext">'+esc(ay.t)+'</div>'+
     '<div class="aysrc">'+arEsc(ay.r)+' · المصحف العثماني (التنزيل)</div></div>':'')+
  '<div class="sec-t">مواقيت اليوم والإقامة<span>'+esc(S.city)+'</span></div>'+
  '<div class="card ptmini">'+PNAMES.map(function(p){
     var on=(np.name===p[1]);
     var iq=(p[0]==='sunrise')?'':('<i>الإقامة بعد '+arNum(S.iqama[p[0]]||0)+' د</i>');
     return '<div class="pm'+(on?' on':'')+'"><b>'+p[1]+'</b><span class="lat">'+hm(t[p[0]])+'</span>'+iq+'</div>'}).join('')+qiyamRow('pm')+'</div>'+
  '<div style="height:14px"></div>';

  var iv=setInterval(function(){var e=$('#cd');if(!e){clearInterval(iv);return}e.textContent=cd();
    var lc=$('#liveclock');if(lc)lc.textContent=clock12(new Date())},1000);
});

route(/^noor$/,function(v){
  var today=new Date(),occ=occFor(today);
  var g1=[['prayer','clock','المواقيت'],['adhan','mosque','الأذان'],['qibla','compass','القبلة'],['calendar','cal','التقويم'],['zakat','card','الزكاة'],['age','cal','احسب عمرك']];
  var g2=[['tasbih','beads','السبحة'],['adhkar','star','الأذكار'],['duas','dua','الأدعية'],['salawat','heart','الصلاة على النبي']];
  var g3=[['stories/seerah','book','السيرة'],['stories','stories','القصص'],['prophet','card','اعرف نبيك'],['friday','sun','الجمعة']];
  var g4=[['names','moon','أسماء الله'],['hadith','star','الأحاديث'],['fiqh','book','الفقه'],['ramadan','sun','رمضان والعيد']];
  var tg=function(a){return '<div class="tiles">'+a.map(function(x){return '<a class="tile" href="#/'+x[0]+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'</div>'};
  v.innerHTML=

  (occ.length?occ.map(function(o){
     return '<div class="card" style="margin-bottom:10px"><div style="font-weight:800">'+esc(o.t)+'</div><div class="small muted" style="margin-top:4px">'+esc(o.x)+'</div></div>'}).join('')+
     '<div class="small muted" style="margin:-2px 2px 6px;line-height:1.8;opacity:.8">المصدر: صحيح البخاري وصحيح مسلم في فضل الأيام، ولطائف المعارف لابن رجب</div>':'')+
  '<div class="sec-t">أقسامك<span>مكتبتك وعالم الأطفال وفكر وجاوب</span></div>'+
  '<div class="tiles">'+
    '<a class="tile" href="#/library">'+ic('heart')+'<span>مكتبتي</span></a>'+
    (FLAGS.academy?('<a class="tile" href="#/academy">'+ic('book')+'<span>أكاديمية نُور</span></a>'):'')+
    '<a class="tile" href="#/kids">'+ic('drop')+'<span>عالم الأطفال</span></a>'+
    '<a class="tile" href="#/quiz">'+ic('quiz')+'<span>فكر وجاوب</span></a>'+
  '</div>'+
  '<div class="sec-t">القرآن الكريم<span>قرآن كريم وصوت</span></div>'+
  '<a class="pfban" href="#/quran"><div class="pfban-t">القرآن الكريم</div><div class="pfban-s">قرآن كريم (سور وأجزاء وأدعية وقراءة بالصفحات) · القرآن الكريم صوت (أربع قرّاء بدون نت)</div></a>'+
  '<div class="sec-t">صلواتك وختمتك<span>سجل وسلسلة وخطة ختمة</span></div>'+'<div class="tiles two"><a class="tile" href="#/salah">'+ic('pray')+'<span>صلواتي</span></a><a class="tile" href="#/khatma">'+ic('book')+'<span>ختمتي</span></a></div>'+'<div class="sec-t">الحج وأحكام خاصة<span>مناسك بمصادرها</span></div>'+'<div class="tiles two"><a class="tile" href="#/hajj">'+ic('mosque')+'<span>الحج والعمرة</span></a><a class="tile" href="#/girls">'+ic('heart')+'<span>فقه البنات</span></a></div>'+
  '<div class="sec-t">الوقت والعبادة<span>مواقيت وأذان وقبلة وزكاة وعمرك</span></div>'+tg(g1).replace('class="tiles"','class="tiles three"')+
  '<div class="sec-t">الذكر والدعاء<span>سبحة وأذكار وأدعية وصلاة على النبي</span></div>'+tg(g2)+
  '<div class="sec-t">السيرة والقصص<span>سيرة النبي ﷺ وأصحابه والأنبياء</span></div>'+tg(g3)+
  '<div class="sec-t">الأسماء والفقه<span>أسماء الله وأحاديث صحيحة وأحكام</span></div>'+tg(g4)+
  '<div class="sec-t">مقالات وخواطر<span>خواطر إيمانية بمصادرها</span></div>'+
  '<a class="acard" href="#/articles"><img src="art-qurb.jpg" alt=""><div class="acgrad"></div>'+
  '<div class="acbody"><b>مقالات وخواطر</b><span>١٢ مقالة · آيات وأحاديث بمصادرها</span></div>'+
  '<i class="acarrow">'+ic('chevL')+'</i></a>'+
  '<div style="height:14px"></div>';

});

route(/^prayer$/,function(v){
  var t=todayTimes(0),today=new Date(),np=nextPrayer(),cur=new Date().getHours()+new Date().getMinutes()/60;
  v.innerHTML='<div class="sec-t">مواقيت الصلاة<span>'+esc(S.city)+'</span></div>'+
   '<div class="card pt">'+PNAMES.map(function(p){
     var on=(np.name===p[1]);
     return '<div class="r'+(on?' on':'')+'"><span class="nm">'+p[1]+'</span>'+
       (on?'<span class="badge" style="margin-inline-start:8px">القادمة</span>':'')+
       '<span class="tm lat">'+hm(t[p[0]])+'</span>'+
       (p[0]==='sunrise'?'':'<span class="iq">الإقامة بعد <b>'+arNum(S.iqama[p[0]]||0)+' د</b></span>')+'</div>'}).join('')+qiyamRow('r')+'</div>'+
   '<div class="small muted" style="margin:10px 4px 0;line-height:1.8">فاصل الإقامة هنا مدة تحدّدها أنت بعد الأذان، وليس مواقيت إقامة مسجد بعينه. تُضبط من الإعدادات.</div>'+'<div class="card" style="margin-top:12px"><div class="row"><div style="flex:1"><div style="font-weight:700">'+esc((METHODS[S.method]||{}).n||'')+'</div>'+
   '<div class="small muted">طريقة الحساب · '+esc(S.madhab==='hanafi'?'مذهب الحنفي':'الجمهور')+'</div></div>'+
   '<a class="btn" href="#/settings">تعديل</a></div></div>'+
   '<div class="sec-t">ملاحظات</div><div class="card small muted" style="line-height:1.9">'+
   'المواقيت محسوبة على جهازك بدون إنترنت حسب إحداثيات مدينتك. إذا لم تفتح التطبيق وتغيّر المدينة، يستخدم إحداثيات '+esc(S.city)+'.<br>'+
   'يُستحب تقديم الصلاة في أول وقتها، ووقت الفجر يبدأ من أذان الفجر.<br>'+
   'قيام الليل: التلث الأخير من الليل — الليل من المغرب للفجر، مقسوم تلاتة.</div>'+'<div class="card" style="margin-top:12px"><a class="row" href="#/salah" style="justify-content:space-between;color:inherit"><div><div style="font-weight:800">سجل صلواتك</div><div class="small muted">علّم اللي صليته وتابع سلسلتك اليومية</div></div><div class="badge lat">'+slCnt(wKey())+'/5</div></a></div>';
});

route(/^adhan$/,function(v){
  var t=todayTimes(0),np=nextPrayer();
  var rows=PRAYERS.map(function(p){
    var on=(np.name===p[1]);
    return '<div class="r'+(on?' on':'')+'"><span class="nm">'+p[1]+'</span>'+
      '<span class="tm lat">'+hm(t[p[0]])+'</span>'+
      (p[0]==='sunrise'?'':'<span class="iq">الإقامة بعد <b>'+arNum(S.iqama[p[0]]||0)+' د</b></span>')+
      '<button class="ic" data-play="'+p[0]+'" data-nm="'+esc(p[1])+'" aria-label="تجربة الأذان" style="margin-inline-start:auto">'+ic('play')+'</button></div>'}).join('')+qiyamRow('r',true);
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
  $$('[data-play]',v).forEach(function(b){b.onclick=function(){playAdhan(b.getAttribute('data-nm'),'',b.getAttribute('data-play')==='qiyam'?'qiyam.mp3':'')}});
  $$('#adCh .chip',v).forEach(function(b){b.onclick=function(){
    var id=b.getAttribute('data-a');var x=ADHANS.filter(function(y){return y[0]===id})[0];
    if(!x||!x[2]){toast('صوت هذا المؤذن يُضاف قريبًا');return}
    S.adhanReciter=id;S.adhanSound=id;saveS();try{pushNative()}catch(e){};render();toast('صوت الأذان: '+x[1])}});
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
  var DH=[
   {n:'سبحان الله',t:'سُبْحَانَ اللَّهِ',f:'«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم»',s:'رواه البخاري ومسلم'},
   {n:'سبحان الله وبحمده',t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',f:'«من قال: سبحان الله وبحمده، في يوم مئة مرة، حُطَّت خطاياه وإن كانت مثل زبد البحر»',s:'رواه البخاري ومسلم'},
   {n:'الحمد لله',t:'الْحَمْدُ لِلَّهِ',f:'«الحمد لله تملأ الميزان، وسبحان الله والحمد لله تملآن ما بين السماوات والأرض»',s:'رواه مسلم'},
   {n:'الله أكبر',t:'اللَّهُ أَكْبَرُ',f:'«أحب الكلام إلى الله أربع: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر»',s:'رواه مسلم'},
   {n:'لا إله إلا الله',t:'لَا إِلَهَ إِلَّا اللَّهُ',f:'«من قال: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، في يوم مئة مرة، كانت له عدل عشر رقاب»',s:'رواه البخاري ومسلم'},
   {n:'أستغفر الله',t:'أَسْتَغْفِرُ اللَّهَ',f:'«من لزم الاستغفار جعل الله له من كل ضيق مخرجًا، ومن كل هم فرجًا، ورزقه من حيث لا يحتسب»',s:'رواه أبو داود، وحسّنه بعض أهل العلم'},
   {n:'لا حول ولا قوة إلا بالله',t:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',f:'«ألا أدلّك على كنز من كنوز الجنة؟ لا حول ولا قوة إلا بالله»',s:'رواه البخاري ومسلم'},
   {n:'الصلاة على النبي',t:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',f:'«من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا»',s:'رواه مسلم'},
   {n:'سبحان الله العظيم',t:'سُبْحَانَ اللَّهِ الْعَظِيمِ',f:'«حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم»',s:'رواه البخاري ومسلم'}
  ];
  if(typeof st.d!=='number'||!DH[st.d])st.d=0;
  function draw(){
    var cur=DH[st.d];
    v.innerHTML='<div class="sec-t">السبحة الإلكترونية<span>الإجمالي: '+arNum(st.total)+'</span></div>'+
     '<div class="card" style="padding:12px"><div class="chips" id="dhCh">'+DH.map(function(x,i){
        return '<button class="chip'+(st.d===i?' on':'')+'" data-d="'+i+'">'+esc(x.n)+'</button>'}).join('')+'</div></div>'+
     '<div class="counter-wrap"><button class="tap" id="tapBtn"><span class="dh">'+cur.t+'</span>'+
       '<span class="num">'+znum(st.n)+'</span><span class="hint">اضغط للتسبيح</span></button>'+
     '<div class="chips">'+[33,99,100,1000,0].map(function(p){
        var lbl=p===0?'غير محدد':arNum(p)+' مرة';
        return '<button class="chip'+(st.preset===p?' on':'')+'" data-p="'+p+'">'+lbl+'</button>'}).join('')+'</div>'+
     '<div class="row" style="gap:10px"><button class="btn" id="reset">'+ic('refresh')+' تصفير</button>'+
     '<button class="btn primary" id="save">'+ic('check')+' تم</button></div>'+
     '<div class="small muted" style="text-align:center">'+esc(cur.n)+' · العدد محفوظ على جهازك</div></div>'+
     '<div class="sec-t">فضل '+esc(cur.n)+'<span>'+esc(cur.s)+'</span></div>'+
     '<div class="card small muted" style="line-height:1.95">'+esc(cur.f)+'</div>'+
     '<div class="sec-t">فضائل باقية<span>من الصحيحين</span></div>'+
     '<div class="card small muted" style="line-height:1.95">'+
       '«من قال لا إله إلا الله وحده لا شريك له... عشر مرات، كان كمن أعتق أربع أنفس من ولد إسماعيل» · رواه مسلم<br><br>'+
       '«سبق المفردون» قالوا: وما المفردون يا رسول الله؟ قال: «الذاكرون الله كثيرًا والذاكرات» · رواه مسلم<br><br>'+
       '«من قال حين يصبح وحين يمسي: سبحان الله وبحمده مئة مرة، لم يأتِ أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد» · رواه مسلم'+
     '</div>';
    $('#tapBtn').onclick=function(){
      st.n++;st.total++;
      if(st.preset&&st.n>=st.preset){vibrate(60);toast('تم '+arNum(st.preset)+' '+cur.n+' ✓');st.n=0}else{vibrate(12)}
      store.set('tasbih',st);draw();
    };
    $$('#dhCh .chip',v).forEach(function(c){c.onclick=function(){st.d=parseInt(c.getAttribute('data-d'),10);store.set('tasbih',st);draw()}});
    $$('.chip[data-p]',v).forEach(function(c){c.onclick=function(){st.preset=parseInt(c.getAttribute('data-p'),10);store.set('tasbih',st);draw()}});
    var rb=$('#reset');if(rb)rb.onclick=function(){st.n=0;store.set('tasbih',st);draw()};
    var sb=$('#save');if(sb)sb.onclick=function(){st.total+=0;store.set('tasbih',st);toast('محفوظ ✓')};
  }
  draw();
});
route(/^salawat$/,function(v){
  var st=store.get('salawat',{n:0,total:0,target:100,f:0});
  var FORMS=[
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',n:'الصيغة الإبراهيمية',s:'متفق عليه — وهي أكمل الصيغ'},
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ، فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ',n:'صيغة الصلاة على الآل',s:'رواه البخاري ومسلم'},
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ، كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',n:'صيغة الأزواج والذرية',s:'رواه البخاري ومسلم'},
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَآلِ إِبْرَاهِيمَ',n:'صيغة العبد والرسول',s:'رواه البخاري'},
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَسَلِّمْ',n:'الصيغة الأمية',s:'رواه أحمد والطبراني'},
   {t:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',n:'صيغة مختصرة',s:'تُقال في أي وقت، وأجرها ثابت بحديث «من صلّى عليّ صلاةً...»'},
   {t:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ',n:'صيغة الآل والصحب',s:'صيغة واسعة مشهورة عند أهل العلم'}
  ];
  if(typeof st.f!=='number'||!FORMS[st.f])st.f=0;
  function draw(){
    var cur=FORMS[st.f];
    var left=Math.max(0,st.target-st.n),pct=Math.min(100,Math.round(st.n/st.target*100));
    v.innerHTML='<div class="sec-t">الصلاة على النبي<span>الإجمالي: '+arNum(st.total)+'</span></div>'+
     '<div class="subtabs" id="fCh">'+FORMS.map(function(f,i){return '<a href="#" data-f="'+i+'" class="'+(st.f===i?'on':'')+'">'+esc(f.n)+'</a>'}).join('')+'</div>'+
     '<div class="card" style="text-align:center"><div style="font-family:AmiriQuran,serif;font-size:20px;line-height:2.2">'+esc(cur.t)+'</div>'+
       '<div class="small muted" style="margin-top:10px">'+esc(cur.s)+'</div>'+
       favBtn('dua',('salawat:'+st.f),cur.n,'صيغة من صيغ الصلاة على النبي','#/salawat')+'</div>'+
     '<div class="prog" style="margin-top:16px"><i style="width:'+pct+'%"></i></div>'+
     '<div class="small muted" style="text-align:center;margin-top:6px">'+znum(st.n)+' من '+arNum(st.target)+' · باقي '+arNum(left)+'</div>'+
     '<div class="counter-wrap"><button class="tap" id="tapBtn"><span class="num">'+znum(st.n)+'</span><span class="hint">اضغط للصلاة على النبي</span></button>'+
     '<div class="chips">'+[33,50,100,1000].map(function(t){
        return '<button class="chip'+(st.target===t?' on':'')+'" data-t="'+t+'">'+arNum(t)+' مرة</button>'}).join('')+'</div>'+
     '<div class="row" style="gap:10px"><button class="btn" id="reset">'+ic('refresh')+' تصفير</button>'+
     '<button class="btn primary" id="done">'+ic('check')+' تم</button></div></div>'+
     '<div class="sec-t">فضل الصلاة على النبي<span>بدرجاتها</span></div>'+
     '<div class="card small muted" style="line-height:1.95">'+
       '«من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا» · رواه مسلم<br><br>'+
       '«أولى الناس بي يوم القيامة أكثرهم عليّ صلاةً» · رواه الترمذي وقال: حسن<br><br>'+
       '«أكثروا من الصلاة عليّ يوم الجمعة، فإن صلاتكم معروضة عليّ» · رواه أبو داود، وحسّنه بعض أهل العلم<br><br>'+
       '«من صلّى عليّ حين يصبح عشرًا وحين يمسي عشرًا أدركته شفاعتي يوم القيامة» · رواه الطبراني<br><br>'+
       'وفي الإكثار أجر عظيم: «البخيل من ذُكرت عنده فلم يصلِّ عليّ» · رواه الترمذي'+
     '</div>';
    $('#tapBtn').onclick=function(){
      st.n++;st.total++;
      if(st.n>=st.target){vibrate(60);toast('تمّت '+arNum(st.target)+' ✓');st.n=0}else{vibrate(12)}
      store.set('salawat',st);draw();
    };
    $$('#fCh a',v).forEach(function(a){a.onclick=function(e){e.preventDefault();st.f=parseInt(a.getAttribute('data-f'),10);st.n=0;store.set('salawat',st);draw()}});
    $$('.chip[data-t]',v).forEach(function(c){c.onclick=function(){st.target=parseInt(c.getAttribute('data-t'),10);st.n=0;store.set('salawat',st);draw()}});
    var rb=$('#reset');if(rb)rb.onclick=function(){st.n=0;store.set('salawat',st);draw()};
    var db=$('#done');if(db)db.onclick=function(){toast('تمّت الصلاة على النبي ✓');st.n=0;store.set('salawat',st);draw()};
  }
  draw();
});
route(/^adhkar$/,function(v){
  if(!DATA.adhkar){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var flat=[];
  ATHKAR3.forEach(function(sec){flat.push({t:sec.t,g:'أذكار الصباح والمساء والنوم',href:'#/adhkar3/'+sec.id,sub:arNum(sec.items.length)+' ذكراً',hay:sec.t+' '+sec.items.map(function(i){return i.h+' '+i.x}).join(' ')})});
  DATA.adhkar.groups.forEach(function(g){
    g.cats.forEach(function(c){
      flat.push({t:c.title,g:g.title,href:'#/adhkar/'+c.id,sub:arNum(c.items.length)+' ذكراً',hay:c.title+' '+g.title+' '+(c.items||[]).map(function(i){return i.t}).join(' ')});
    });
  });
  function rows(q){
    var list=flat.filter(function(x){return hit(q,[x.hay,x.g])});
    if(!list.length)return '<div class="empty">مفيش نتيجة للبحث</div>';
    return list.map(function(x){return '<a class="item" href="'+x.href+'"><div style="flex:1;min-width:0"><div class="ttl">'+esc(x.t)+'</div><div class="sub">'+esc(x.g)+' · '+esc(x.sub)+'</div></div><div class="end">'+ic('chev')+'</div></a>'}).join('');
  }
  v.innerHTML='<div class="sec-t">أذكار المسلم<span>'+arNum(flat.length)+' باباً</span></div>'+
   sBox('adhq','ابحث في الأذكار…','')+
   '<div id="adhSearch" class="list" style="display:none"></div>'+
   '<div id="adhMain">'+
     '<div class="sec-t" style="margin-top:4px">أذكار الصباح والمساء والنوم<span>'+arNum(ATHKAR3.reduce(function(a,x){return a+x.items.length},0))+' ذكراً</span></div>'+
     ATHKAR3.map(function(sec){
       return '<a class="grprow" href="#/adhkar3/'+sec.id+'"><div><div class="gt">'+esc(sec.t)+'</div><div class="gs">'+arNum(sec.items.length)+' ذكراً — بالنص الكامل</div></div><div class="gn">'+ic('chev')+'</div></a>';
     }).join('')+
     '<div class="sec-t" style="margin-top:16px">أبواب حصن المسلم<span>'+arNum(DATA.adhkar.groups.reduce(function(a,g){return a+g.cats.length},0))+' باباً</span></div>'+
     DATA.adhkar.groups.map(function(g){
       return '<a class="grprow" href="#/adhkar-g/'+g.id+'"><div><div class="gt">'+esc(g.title)+'</div><div class="gs">'+arNum(g.cats.length)+' باباً</div></div><div class="gn">'+ic('chev')+'</div></a>';
     }).join('')+
     '<div class="card small muted" style="margin-top:18px;line-height:1.9">أبواب حصن المسلم من كتاب الشيخ سعيد بن علي بن وهف القحطاني، وأذكار الصباح والمساء والنوم كما وصلت من علي.</div>'+
   '</div>';
  bindLive('adhq','adhSearch',rows);
  var el=$('#adhq');
  if(el)el.oninput=function(){var q=el.value;var box=$('#adhSearch'),main=$('#adhMain');
    if(!box||!main)return;
    if(q&&q.trim()){box.style.display='';box.innerHTML=rows(q);main.style.display='none'}
    else{box.style.display='none';main.style.display=''}};
});
route(/^adhkar-g\/(.+)$/,function(v,m){
  if(!DATA.adhkar){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var g=DATA.adhkar.groups.filter(function(x){return x.id===m[1]})[0];
  if(!g){v.innerHTML='<div class="empty">القسم غير موجود</div>';return}
  v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' الأذكار</a>'+
   '<div class="sec-t">'+esc(g.title)+'<span>'+arNum(g.cats.length)+' باباً</span></div>'+
   '<div class="list">'+g.cats.map(function(c){
     var pr=adhkarProg(c.id),done=pr.i>=c.items.length;
     return '<a class="item" href="#/adhkar/'+c.id+'"><div style="flex:1;min-width:0"><div class="ttl">'+esc(c.title)+'</div><div class="sub">'+arNum(c.items.length)+' ذكراً'+(done?' · تم ✓':'')+'</div></div><div class="end">'+ic('chev')+'</div></a>';
   }).join('')+'</div>';
});
route(/^adhkar3\/([a-z]+)$/,function(v,m){
  var sec=null;for(var i=0;i<ATHKAR3.length;i++)if(ATHKAR3[i].id===m[1])sec=ATHKAR3[i];
  if(!sec){v.innerHTML='<div class="empty">القسم غير موجود</div>';return}
  var cnt=store.get('ath3c',{});
  var allp=store.get('ath3prog',{});
  var today=new Date().toDateString();
  var p=allp[sec.id]||{i:0,d:today};
  if(p.d!==today)p={i:0,d:today};
  function save(){allp[sec.id]=p;store.set('ath3prog',allp)}
  var listMode=false;
  function card(it,idx){
    return '<div class="card" style="margin-top:12px"><div class="row" style="align-items:flex-start;gap:6px">'+
      '<div style="flex:1;font-weight:800;font-size:15px;line-height:1.8">'+esc(it.h)+'</div>'+
      favBtn('dhikr',sec.id+':'+idx,it.h,sec.t,'#/adhkar3/'+sec.id)+'</div>'+
      '<div class="dhikr" style="margin-top:8px">'+esc(it.x)+'</div></div>';
  }
  function drawAll(){
    v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' الأذكار</a>'+
     '<div class="sec-t">'+esc(sec.t)+'<span>'+arNum(sec.items.length)+' ذكراً</span></div>'+
     '<div class="row" style="margin:4px 2px 10px"><button class="btn" id="seqBtn" style="flex:1">رجوع لوضع التسلسل</button></div>'+
     sec.items.map(function(it,idx){return card(it,idx)}).join('')+
     (sec.note?'<div class="card small muted" style="text-align:center;line-height:1.9">'+esc(sec.note)+'</div>':'')+
     '<div style="height:14px"></div>';
    var sb=$('#seqBtn');if(sb)sb.onclick=function(){listMode=false;draw()};
  }
  function draw(){
    if(listMode){drawAll();return}
    if(p.i>=sec.items.length){
      v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' رجوع للأذكار</a>'+
        '<div class="card" style="text-align:center;padding:34px 18px"><div style="font-size:40px">🤍</div>'+
        '<div style="font-weight:800;font-size:19px;margin-top:10px">تمّت '+esc(sec.t)+'</div>'+
        (sec.note?'<div class="small muted" style="margin-top:8px;line-height:1.9">'+esc(sec.note)+'</div>':'')+
        '<button class="btn primary" id="again" style="margin-top:18px">إعادة من البداية</button>'+
        '<button class="btn" id="showAll" style="margin-top:10px">عرض كل الأذكار</button></div>';
      $('#again').onclick=function(){
        for(var q=0;q<sec.items.length;q++)delete cnt[sec.id+':'+q];
        store.set('ath3c',cnt);
        p={i:0,d:new Date().toDateString()};save();draw();
      };
      $('#showAll').onclick=function(){listMode=true;draw()};
      return;
    }
    var it=sec.items[p.i],target=it.c||1;
    var k=sec.id+':'+p.i,left=cnt[k];
    if(left==null||left>target)left=target;
    v.innerHTML='<a class="back" href="#/adhkar">'+ic('chevL')+' '+esc(sec.t)+'</a>'+
     '<div class="prog"><i style="width:'+Math.round(p.i/sec.items.length*100)+'%"></i></div>'+
     '<div class="small muted" style="text-align:center">'+arNum(p.i+1)+' من '+arNum(sec.items.length)+' · التكرار: '+arNum(target)+'</div>'+
     card(it,p.i)+
     '<div class="dhikr-count"><button class="big-count'+(left<=0?' done':'')+'" id="cnt">'+arNum(left)+'</button>'+
     '<div class="small muted">اضغط للعدّ</div></div>'+
     '<div class="row" style="gap:10px;margin-top:16px;justify-content:center">'+
       '<button class="btn" id="skip">تخطّي</button><button class="btn" id="prev">'+ic('prev')+' السابق</button>'+
       '<button class="btn" id="showAll2">عرض الكل</button></div>'+
     '<div style="height:14px"></div>';
    $('#cnt').onclick=function(){
      if(left<=0)return;
      left--;cnt[k]=left;store.set('ath3c',cnt);
      if(left<=0){
        vibrate(50);p.i++;save();
        if(p.i<sec.items.length)toast('الذكر اللي بعده');
        draw();return;
      }
      vibrate(15);draw();
    };
    $('#skip').onclick=function(){p.i++;save();draw()};
    $('#prev').onclick=function(){if(p.i>0){p.i--;save();draw()}};
    $('#showAll2').onclick=function(){listMode=true;draw()};
  }
  draw();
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
/* ================= قسم القرآن (v229): كارتين + قراءة بالصفحات + صوت ================= */
var QREC=['sobhi','afasy','ajmi','yasser'];
var QREC_LABEL={sobhi:'إسلام صبحي',afasy:'مشاري راشد العفاسي',ajmi:'أحمد العجمي',yasser:'ياسر الدوسري'};
function qrecName(k){return QREC_LABEL[k]||(RECITERS[k]||{}).n||''}

/* ---- الهدف اليومي والنقاط وعلامة الحفظ ---- */
function qGoalN(){var g=parseInt(store.get('qgoal',3),10);return (isFinite(g)&&g>=1&&g<=604)?g:3}
function qDayGet(){var d=store.get('qday',{}),k=wKey();return (d&&d.k===k)?{k:k,p:parseInt(d.p,10)||0}:{k:k,p:0}}
function qDaySet(d){store.set('qday',d)}
function qPts(){var p=parseInt(store.get('qpts',0),10);return (isFinite(p)&&p>0)?p:0}
function qPtsAdd(n){store.set('qpts',Math.max(0,qPts()+n))}
function qMark(){var m=store.get('quranMark',null);return (m&&m.n&&m.p)?m:null}
function qMarkSet(o){store.set('quranMark',o)}
function qGoalCard(){
  var d=qDayGet(),g=qGoalN(),done=d.p>=g,pct=Math.min(100,Math.round(d.p/g*100));
  return '<div class="qgoal'+(done?' done':'')+'">'+
    '<div class="qg-top"><div><div class="qg-t">هدف النهاردة</div>'+
    '<div class="qg-s">'+((d.p>0)?(arNum(Math.min(d.p,g))+' من '+arNum(g)+' صفحات'+(done?' · تم ✓':'')):('الهدف '+arNum(g)+' صفحات'))+'</div></div>'+
    '<button class="qg-edit" id="qgEdit">تعديل الهدف</button></div>'+
    '<div class="qg-bar"><i style="width:'+pct+'%"></i></div>'+
    '<div class="qg-foot"><span>'+(done?'ربنا يبارك فيك، كمّل بكرة كمان':(d.p?'فاضل '+arNum(g-d.p)+' صفحة على هدف النهاردة':'اقرا أول صفحة النهاردة'))+'</span>'+
    '<span class="qg-pts">'+arNum(qPts())+' نقطة</span></div></div>';
}
function qGoalEdit(){
  var g=qGoalN(),opts=[1,2,3,4,5,10,20];
  sheet('<h3>هدف القراءة اليومي</h3><div class="small muted" style="line-height:1.9">كام صفحة تحب تقراها كل يوم؟ الافتراضي ٣ صفحات.</div>'+
    '<div class="chips" id="qgChips" style="margin-top:12px">'+opts.map(function(n){return '<button class="chip'+(n===g?' on':'')+'" data-g="'+n+'">'+arNum(n)+' صفحة</button>'}).join('')+'</div>'+
    '<button class="btn primary" id="qgSave" style="width:100%;margin-top:14px">حفظ</button>');
  var pick=g;
  $$('#qgChips .chip').forEach(function(b){b.onclick=function(){pick=parseInt(b.getAttribute('data-g'),10);
    $$('#qgChips .chip').forEach(function(x){x.className='chip'});b.className='chip on'}});
  var sv=document.getElementById('qgSave');
  if(sv)sv.onclick=function(){store.set('qgoal',pick);closeSheet();toast('هدفك اليومي: '+arNum(pick)+' صفحات');render()};
}

/* ---- الصفحات والأجزاء ---- */
function qG(M,s,i){return (M.off[s-1]||0)+(i-1)}
function qJuzAt(M,g){var k,n=1;for(k=0;k<M.juz.length;k++){if(qG(M,M.juz[k][0],M.juz[k][1])<=g)n=k+1}return n}
var QSTART={};
function qStartsOf(M,kind){
  if(QSTART[kind])return QSTART[kind];
  var arr=[],i;
  if(kind==='juz'){for(i=0;i<M.juz.length;i++)arr.push(qG(M,M.juz[i][0],M.juz[i][1]))}
  else if(kind==='hizb'){for(i=0;i<M.rub.length;i+=4)arr.push(qG(M,M.rub[i][0],M.rub[i][1]))}
  else{for(i=0;i<M.rub.length;i++)arr.push(qG(M,M.rub[i][0],M.rub[i][1]))}
  arr.push(M.total);QSTART[kind]=arr;return arr;
}
function qDoneSeen(){return store.get('qdone',{})||{}}
function qDoneMark(k){var d=qDoneSeen();d[k]=1;store.set('qdone',d)}
function qPageData(M,p){
  var SR=DATA.quran.surahs,total=M.pages.length;
  var st=M.pages[p-1],en=(p<total)?M.pages[p]:null;
  var endS=en?en[0]:114,endA=en?en[1]:(SR[113].ayat.length+1);
  var html='',s,su,ai,n0,n1,lastS=0;
  for(s=st[0];s<=endS;s++){
    su=SR[s-1];if(!su)continue;
    n0=(s===st[0])?st[1]:1;
    n1=(s===endS)?(endA-1):su.ayat.length;
    if(n1<n0)continue;
    if(n0===1){html+='<div class="m-s">سورة '+esc(su.name)+'</div>'+(s!==1&&s!==9?'<div class="m-bs">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>':'')}
    for(ai=n0;ai<=n1;ai++){html+='<span class="m-ay" data-s="'+s+'" data-i="'+ai+'">'+esc(su.ayat[ai-1]||'')+'<span class="m-no">'+arNum(ai)+'</span></span> '}
    lastS=s;
  }
  var a=qG(M,st[0],st[1]);
  var b=(p<total)?(qG(M,M.pages[p][0],M.pages[p][1])-1):(M.total-1);
  return {html:html,a:a,b:b,su:st[0],lastS:lastS||st[0]};
}
function qPageRead(M,p,pd){
  var d=qDayGet(),g=qGoalN();
  d.p=d.p+1;qDaySet(d);
  if(d.p===g){qPtsAdd(10);setTimeout(function(){toast('خلصت هدف النهاردة \u2713 +'+arNum(10)+' نقاط')},500)}
  var seen=qDoneSeen();
  function fire(key,label){if(seen[key])return;qDoneMark(key);setTimeout(function(){toast(label)},1100)}
  var J=qStartsOf(M,'juz'),k,end,pos,hz;
  for(k=1;k<J.length;k++){end=J[k]-1;if(end>=pd.a&&end<=pd.b)fire('juz:'+k,'خلصت الجزء '+arNum(k)+' \u2713')}
  var R=qStartsOf(M,'rub');
  for(k=1;k<R.length;k++){
    end=R[k]-1;
    if(end>=pd.a&&end<=pd.b){
      pos=((k-1)%4)+1;hz=Math.ceil(k/4);
      if(pos===4)fire('hizb:'+hz,'خلصت الحزب '+arNum(hz)+' \u2713');
      else if(pos===2)fire('rub:'+k,'خلصت نصف الحزب '+arNum(hz));
      else if(pos===3)fire('rub:'+k,'خلصت تلات أرباع الحزب '+arNum(hz));
      else fire('rub:'+k,'خلصت ربع الحزب '+arNum(hz));
    }
  }
}

/* ---- المسارات ---- */
route(/^quran$/,function(v){
  var mk=qMark(),S0=DATA.quran?DATA.quran.surahs:null;
  v.innerHTML='<div class="sec-t">القرآن الكريم<span>قراءة وصوت</span></div>'+
   '<div class="qhub">'+
   '<a class="qcard" href="#/quran/read"><div class="qc-head"><div class="qc-ic">'+ic('book')+'</div><div class="qc-t">قرآن كريم</div></div>'+
     '<div class="qc-s">سور القرآن وأجزاؤه، قراءة بالصفحات مع علامة حفظ وهدف يومي، ودعاء ختم القرآن وأدعية القرآن بمصادرها.</div></a>'+
   '<a class="qcard" href="#/quran/audio"><div class="qc-head"><div class="qc-ic">'+ic('head')+'</div><div class="qc-t">القرآن الكريم صوت</div></div>'+
     '<div class="qc-s">اختار القارئ واسمع أي سورة — التلاوة بتتحمّل أول مرة وبعدها تشتغل بدون نت.</div></a>'+
   '</div>'+
   ((mk&&S0)?('<a class="card" href="#/read/'+mk.p+'" style="display:flex;align-items:center;gap:12px;margin-top:14px;padding:14px 16px;text-decoration:none;color:inherit"><div style="flex:1"><div style="font-weight:800">متابعة القراءة</div><div class="small muted">سورة '+esc(S0[mk.n-1].name)+' · صفحة '+arNum(mk.p)+'</div></div><div class="end">'+ic('chev')+'</div></a>'):'')+
   '<div style="height:14px"></div>';
});

route(/^quran\/read$/,function(v){
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  wardMeta(function(M){
    var SR=DATA.quran.surahs,mk=qMark();
    function rows(q){
      var arr=SR.filter(function(s){
        if(!q)return true;
        var num=String(s.n);
        return s.name.indexOf(q)>=0||num===q||arNum(s.n)===q;
      });
      return arr.map(function(s){
        var pg=mPageOf(parseInt(s.n,10),1);
        return '<a class="item" href="#/read/'+pg+'"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(s.n)+'</div>'+
          '<div style="flex:1"><div class="ttl">سورة '+esc(s.name)+'</div><div class="sub">'+esc(s.type)+' · '+ayahLabel(s.count)+' · صفحة '+arNum(pg)+'</div></div>'+
          '<div class="end">'+ic('chev')+'</div></a>'}).join('')||'<div class="empty">مفيش سورة بالاسم ده</div>';
    }
    v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a>'+
      qGoalCard()+
      ((mk)?('<a class="card" href="#/read/'+mk.p+'" style="display:flex;align-items:center;gap:12px;margin:12px 0;padding:14px 16px;text-decoration:none;color:inherit"><div style="flex:1"><div style="font-weight:800">متابعة القراءة</div><div class="small muted">سورة '+esc(SR[mk.n-1].name)+' · صفحة '+arNum(mk.p)+'</div></div><div class="end">'+ic('chev')+'</div></a>'):'')+
      '<div class="sec-t">جوه القسم<span>أجزاء وأدعية وبحث</span></div>'+
      '<div class="tiles two">'+
        '<a class="tile" href="#/qparts">'+ic('book')+'<span>أجزاء القرآن</span></a>'+
        '<a class="tile" href="#/quran/khatm">'+ic('dua')+'<span>دعاء ختم القرآن</span></a>'+
      '</div>'+
      '<div class="tiles two" style="margin-top:10px">'+
        '<a class="tile" href="#/quran/duas">'+ic('star')+'<span>أدعية القرآن</span></a>'+
        '<a class="tile" href="#/quran/search">'+ic('search')+'<span>بحث في الآيات</span></a>'+
      '</div>'+
      '<div class="sec-t">سور القرآن<span>'+arNum(114)+' سورة</span></div>'+
      '<input class="search" id="qsearch" placeholder="ابحث باسم السورة أو رقمها">'+
      '<div class="list" id="qlist" style="margin-top:12px">'+rows('')+'</div>'+
      '<div class="small muted" style="margin:14px 4px 0;line-height:1.85;text-align:center;opacity:.85">النص بالرسم العثماني (رواية حفص عن عاصم) من مشروع تنزيل.</div>';
    var ge=document.getElementById('qgEdit');if(ge)ge.onclick=qGoalEdit;
    var inp=document.getElementById('qsearch');
    if(inp)inp.oninput=function(e){var q=(e.target.value||'').replace(/^\s+|\s+$/g,'');document.getElementById('qlist').innerHTML=rows(q)};
  });
});

route(/^read(?:\/(\d+))?$/,function(v,m){
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  wardMeta(function(M){
    var total=M.pages.length,SR=DATA.quran.surahs,mk=qMark();
    var p=(m&&m[1])?parseInt(m[1],10):((mk&&mk.p)?mk.p:lastMushaf());
    if(!(p>=1))p=1;if(p>total)p=total;
    store.set('mushafPage',p);
    var st0=M.pages[p-1];
    v.innerHTML='<div class="rd-head"><div class="rd-hi"><div class="rd-p" id="rdSu">سورة '+esc(SR[st0[0]-1].name)+'</div>'+
      '<div class="rd-hs" id="rdMeta">صفحة '+arNum(p)+' من '+arNum(total)+' · الجزء '+arNum(qJuzAt(M,qG(M,st0[0],st0[1])))+'</div></div>'+
      '<button class="rd-bm'+(mk&&mk.p===p?' on':'')+'" id="rdMark" aria-label="علامة حفظ">'+ic('mark')+'</button>'+
      '<a class="rd-bm" href="#/quran/read" aria-label="فهرس السور">'+ic('book')+'</a></div>'+
      '<div id="rdBody"></div><div class="rd-more" id="rdMore">جارٍ تحميل الصفحات…</div>';
    var body=v.querySelector('#rdBody'),more=v.querySelector('#rdMore');
    var seenP={},nextP=p;
    function addPage(pg2){
      if(pg2<1||pg2>total||seenP[pg2])return;
      seenP[pg2]=1;
      var pd=qPageData(M,pg2);
      var d=document.createElement('div');d.className='rd-page';d.setAttribute('data-p',pg2);
      d.innerHTML='<div class="m-wrap"><div class="m-page">'+pd.html+'</div><div class="m-pno">'+arNum(pg2)+'</div></div>';
      body.appendChild(d);
      d.querySelectorAll('.m-ay').forEach(function(el){el.onclick=function(){tafsirSheet(parseInt(el.getAttribute('data-s'),10),parseInt(el.getAttribute('data-i'),10))}});
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){for(var z=0;z<es.length;z++){if(es[z].isIntersecting){qPageRead(M,pg2,pd);io.disconnect();break}}},{rootMargin:'0px 0px -40% 0px'});
        io.observe(d);
      }else{qPageRead(M,pg2,pd)}
    }
    var i;for(i=0;i<3;i++)addPage(p+i);nextP=p+3;
    function morePages(){for(var k=0;k<2;k++){addPage(nextP);nextP++}}
    if(more)more.parentNode.removeChild(more);
    window.addEventListener('scroll',function onSc(){
      if(!document.body.contains(body)){window.removeEventListener('scroll',onSc);return}
      if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-700)morePages();
      var cur=null;
      body.querySelectorAll('.rd-page').forEach(function(el){if(el.getBoundingClientRect().top<170)cur=el});
      if(cur){
        var pn=parseInt(cur.getAttribute('data-p'),10),s0=M.pages[pn-1];
        var a=document.getElementById('rdSu'),b2=document.getElementById('rdMeta');
        if(a)a.textContent='سورة '+SR[s0[0]-1].name;
        if(b2)b2.textContent='صفحة '+arNum(pn)+' من '+arNum(total)+' · الجزء '+arNum(qJuzAt(M,qG(M,s0[0],s0[1])));
      }
    });
    var bm=v.querySelector('#rdMark');
    if(bm)bm.onclick=function(){
      var cur=null;
      body.querySelectorAll('.rd-page').forEach(function(el){if(el.getBoundingClientRect().top<170)cur=el});
      var pn=cur?parseInt(cur.getAttribute('data-p'),10):p;
      var s0=M.pages[pn-1];
      qMarkSet({n:s0[0],i:s0[1],p:pn});
      bm.className='rd-bm on';
      toast('اتحفظ موضعك: صفحة '+arNum(pn)+' · سورة '+SR[s0[0]-1].name);
    };
  });
});

route(/^quran\/khatm$/,function(v){
  v.innerHTML='<a class="back" href="#/quran/read">'+ic('chevL')+' قرآن كريم</a>'+
   '<div class="sec-t">دعاء ختم القرآن<span>عند إتمام المصحف</span></div>'+
   '<div class="card"><div class="dhikr">اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ.</div>'+
   '<div class="dhikr-src">دعاء متداول في ختم القرآن، وليس حديثًا مرفوعًا إلى النبي ﷺ بلفظه. ويُقرأ بعده: «سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ · وَسَلَامٌ عَلَى الْمُرْسَلِينَ · وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ» (الصافات: ١٨٠-١٨٢).</div></div>'+
   '<div class="card" style="margin-top:12px"><div class="ttl" style="font-weight:800">ختمة كاملة؟</div><div class="small muted" style="margin-top:6px;line-height:1.9">لو خلصت المصحف، سجّل ختمتك في «ختمتي» عشان تفضل معاك في سجلك.</div>'+
   '<a class="btn primary" href="#/khatma" style="display:block;text-align:center;margin-top:12px;text-decoration:none">افتح ختمتي</a></div>';
});

route(/^quran\/duas$/,function(v){
  if(!DATA.duas){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';
    ensure('duas').then(function(){render()});return}
  var arr=(DATA.duas.duas||[]);
  v.innerHTML='<a class="back" href="#/quran/read">'+ic('chevL')+' قرآن كريم</a>'+
   '<div class="sec-t">أدعية القرآن<span>'+arNum(arr.length)+' دعاءً بمصادره</span></div>'+
   '<div class="small muted" style="margin:-4px 4px 12px;line-height:1.85">كل دعاء بنصه من القرآن الكريم واسم السورة ورقم الآية.</div>'+
   arr.map(function(d){
     return '<div class="card" style="margin-bottom:10px"><div class="ttl" style="font-weight:800">'+esc(d.t)+'</div>'+
       (d.s?'<div class="small muted" style="margin-top:3px">'+esc(d.s)+'</div>':'')+
       '<div class="dhikr" style="margin-top:8px">'+d.b.map(function(x){return esc(x)}).join('<br>')+'</div>'+
       '<div class="dhikr-src">'+esc(d.r||'')+'</div></div>'}).join('')+
   '<div style="height:14px"></div>';
});

route(/^quran\/audio$/,function(v){
  v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a>'+
   '<div class="sec-t">اختر القارئ<span>'+arNum(QREC.length)+' قرّاء</span></div>'+
   '<div class="list">'+QREC.map(function(k){
     var r=RECITERS[k]||{};
     return '<a class="item" href="#/quran/audio/'+k+'"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+ic('play')+'</div>'+
       '<div style="flex:1"><div class="ttl">'+esc(qrecName(k))+'</div><div class="sub">'+((r.miss&&r.miss.length)?('تلاوة كاملة عدا خمس سور'):'تلاوة كاملة · ١١٤ سورة')+'</div></div>'+
       (S.reciter===k?'<span class="badge">مختار</span>':'<div class="end">'+ic('chev')+'</div>')+'</a>'}).join('')+'</div>'+
   '<div class="small muted" style="margin:14px 4px 0;line-height:1.9">التلاوات بتتحمّل على جهازك أول مرة، وبعد كده بتشتغل بدون نت.</div>';
});

route(/^quran\/audio\/([a-z]+)$/,function(v,m){
  var k=m[1];
  if(QREC.indexOf(k)<0){go('#/quran/audio');return}
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var SR=DATA.quran.surahs,r=RECITERS[k]||{},miss=r.miss||[];
  S.reciter=k;saveS();
  v.innerHTML='<a class="back" href="#/quran/audio">'+ic('chevL')+' القرّاء</a>'+
   '<div class="sec-t">'+esc(qrecName(k))+'<span>'+arNum(114)+' سورة</span></div>'+
   '<div class="row" style="gap:8px;margin-bottom:10px"><button class="btn primary" id="arAll" style="flex:1">'+ic('download')+' تحميل كل السور</button></div>'+
   '<div class="small muted" id="arStat" style="text-align:center;margin-bottom:10px">جارٍ حساب المحفوظ…</div>'+
   '<div class="list" id="arList">'+SR.map(function(s){
     var isMiss=miss.indexOf(s.n)>=0;
     return '<div class="item" data-n="'+s.n+'" style="cursor:pointer"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(s.n)+'</div>'+
       '<div style="flex:1"><div class="ttl">سورة '+esc(s.name)+'</div><div class="sub">'+(isMiss?'مش متوفرة بصوت '+esc(qrecName(k)):esc(s.type)+' · '+ayahLabel(s.count))+'</div></div>'+
       '<span class="qstate" data-st="'+s.n+'"></span>'+
       '<button class="ic" data-dl="'+s.n+'" aria-label="تنزيل">'+ic('download')+'</button>'+
       '<button class="ic" data-play="'+s.n+'" aria-label="تشغيل">'+ic('play')+'</button></div>'}).join('')+'</div>';
  var list=v.querySelector('#arList');
  list.addEventListener('click',function(e){
    var dl=e.target.closest?e.target.closest('[data-dl]'):null;
    var pl=e.target.closest?e.target.closest('[data-play]'):null;
    var row=e.target.closest?e.target.closest('.item'):null;
    var n=0;
    if(dl){e.stopPropagation();n=parseInt(dl.getAttribute('data-dl'),10);qGetSurah(k,n);return}
    if(pl)n=parseInt(pl.getAttribute('data-play'),10);
    else if(row)n=parseInt(row.getAttribute('data-n'),10);
    if(n)qPlaySurah(k,n);
  });
  var aa=v.querySelector('#arAll');
  if(aa)aa.onclick=function(){bulkStart([k])};
  if('caches' in window){
    caches.open('noor-audio-v1').then(function(c){
      return Promise.all(SR.map(function(s){
        var src=surahSrc(s.n,k);
        return c.match(src.url).then(function(hit){return hit?s.n:0}).catch(function(){return 0});
      }));
    }).then(function(res){
      var got=0;
      res.forEach(function(n){if(n){got++;var el=v.querySelector('.qstate[data-st="'+n+'"]');if(el){el.textContent='محفوظة ✓';el.className='qstate on'}}});
      var st=document.getElementById('arStat');if(st)st.textContent=got?(arNum(got)+' سورة محفوظة على جهازك'):'مفيش سور محفوظة على جهازك لسه';
    }).catch(function(){});
  }
});
function qGetSurah(k,n){
  var r=RECITERS[k]||{};
  if(r.miss&&r.miss.indexOf(n)>=0){qMissingSheet(k,n);return}
  var src=surahSrc(n,k);
  toast('جارٍ تنزيل سورة '+DATA.quran.surahs[n-1].name+'…');
  putAudio(src.url).then(function(st){
    toast(st==='cached'?'السورة محفوظة بالفعل ✓':'تم الحفظ، تعمل بدون نت ✓');
    var el=document.querySelector('.qstate[data-st="'+n+'"]');if(el){el.textContent='محفوظة ✓';el.className='qstate on'}
  }).catch(function(){toast('تعذر التنزيل، جرب تاني')});
}
function qMissingSheet(k,n){
  var others=QREC.filter(function(x){return x!==k});
  sheet('<h3>سورة '+esc(DATA.quran.surahs[n-1].name)+'</h3><div class="small muted" style="line-height:1.9">السورة دي مش متوفرة بصوت '+esc(qrecName(k))+'. تسمعها بصوت مين؟</div>'+
    '<div class="list" style="margin-top:12px">'+others.map(function(x){
      return '<button class="item" data-r="'+x+'" style="width:100%;text-align:right"><div style="flex:1"><div class="ttl">'+esc(qrecName(x))+'</div><div class="sub">تلاوة كاملة</div></div><div class="end">'+ic('chev')+'</div></button>'}).join('')+'</div>');
  $$('#sheet .item').forEach(function(b){b.onclick=function(){var x=b.getAttribute('data-r');closeSheet();qPlaySurah(x,n)}});
}
function qPlaySurah(k,n){
  var r=RECITERS[k]||{};
  if(r.miss&&r.miss.indexOf(n)>=0){qMissingSheet(k,n);return}
  var src=surahSrc(n,k);
  toast('جارٍ تجهيز سورة '+DATA.quran.surahs[n-1].name+'…');
  putAudio(src.url).then(function(){qStartPlay(k,n)}).catch(function(){qStartPlay(k,n);toast('التنزيل تعذّر، بنشغّل من النت')});
}
function qStartPlay(k,n){
  PLAY.surah=n;PLAY.rec=k;PLAY.audio=null;PLAY.fb=false;PLAY.playing=false;
  renderPlayer();togglePlay();
}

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
   '<div id="qread" class="'+qreadCls()+'" style="--qfs:'+(S.qsize||1)+';--qdim:'+((100-(S.qbright||100))/100)+'">'+
   '<div class="qtools"><button class="qt" id="qF"><b>أ</b></button><button class="qt" id="qT">'+ic('sun')+'</button><button class="qt" id="qB">'+ic('moon')+'</button><button class="qt" id="qP">'+ic('book')+'</button></div>'+
   (n!==1&&n!==9?'<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>':'')+
   '<div id="ayat">'+s.ayat.map(function(a,i){
     return '<div class="ayah" data-i="'+(i+1)+'">'+esc(a)+'<span class="no">'+arNum(i+1)+'</span>'+
       '<button class="ay-cp" data-i="'+(i+1)+'" aria-label="نسخ الآية">'+ic('share')+'</button></div>'}).join('')+'</div></div>'+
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
  qLoadParts(function(){});
  ['qF','qT','qB','qP'].forEach(function(id){
    var b=document.getElementById(id);if(!b)return;
    b.onclick=function(){
      if(id==='qF')qFontSheet();
      else if(id==='qT')qThemeSheet();
      else if(id==='qB')qBrightSheet();
      else go('#/qparts');
    };
  });
  qTrack(n);
  (function(){try{if(navigator.onLine!==false){var sr=surahSrc(n);putAudio(sr.url).catch(function(){})}}catch(e){}})();
  var tt=$('#tfTog');
  if(tt)tt.onclick=function(){
    S.tafsirOn=!S.tafsirOn;saveS();
    tt.textContent=S.tafsirOn?'إخفاء التفسير':'إظهار التفسير';
    if(S.tafsirOn)tfInline(n);
    else $$('#ayat .tfbox').forEach(function(x){x.parentNode.removeChild(x)});
  };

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


/* ---------- المظهر والثيمات ---------- */
function thCard(t){
  var on=(S.theme===t.k);
  return '<div class="thcard'+(on?' on':'')+'">'+
    '<div class="thprev" style="background:linear-gradient(165deg,'+t.pv.bg+','+t.pv.bg2+');border-color:'+t.pv.line+'">'+
      '<div class="thp-img"></div>'+
    '</div>'+
    '<div class="thinfo">'+
      '<div class="thname">'+esc(t.n)+'</div>'+
      '<div class="thdesc">'+esc(t.d)+'</div>'+
      '<div class="thdots">'+t.dots.map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</div>'+
      '<button class="thbtn'+(on?' on':'')+'" data-k="'+t.k+'">'+(on?'✓ المظهر النشط حاليًا':'اضغط لتطبيق هذا المظهر')+'</button>'+
    '</div></div>';
}
route(/^themes$/,function(v){
  v.innerHTML='<a class="back" href="#/settings">'+ic('chevL')+' الإعدادات</a>'+
    '<div class="sec-t">المظهر والثيمات<span>ثلاثة مظاهر جديدة</span></div>'+
    '<div id="thlist">'+NEW_THEMES.map(thCard).join('')+'</div>'+
    '<div class="sec-t">باقي المظاهر<span>كل المظاهر القديمة زي ما هي</span></div>'+
    '<div class="chips" style="margin-top:6px">'+THEMES.filter(function(t){return !NEW_THEMES.some(function(n){return n.k===t[0]})}).map(function(t){
      return '<button class="chip'+(S.theme===t[0]?' on':'')+'" data-t="'+t[0]+'">'+esc(t[1])+'</button>'}).join('')+'</div>'+
    '<div style="height:10px"></div>';
  function bind(){
    $$('#view .thbtn').forEach(function(b){
      b.onclick=function(){S.theme=b.getAttribute('data-k');saveS();applyTheme();toast('تم تطبيق '+((NEW_THEMES.filter(function(x){return x.k===S.theme})[0]||{}).n||''));render()};
    });
    $$('#view .chip[data-t]').forEach(function(b){
      b.onclick=function(){S.theme=b.getAttribute('data-t');saveS();applyTheme();render();toast('تم تغيير المظهر')};
    });
  }
  bind();
});

/* ---------- مقالات وخواطر ---------- */
var ARTS=null,artsTried=false,artsCbs=[];
function loadArts(cb){
  if(ARTS){if(cb)cb(ARTS);return}
  if(cb)artsCbs.push(cb);
  if(artsTried)return;
  artsTried=true;
  fetch('articles.json?v='+APPVER).then(function(r){if(!r||!r.ok)throw 0;return r.json()}).then(function(j){
    if(!j||!j.items||!j.items.length)throw 0;
    ARTS=j;
  }).catch(function(){ARTS=null}).then(function(){
    var c=artsCbs.slice(),i;artsCbs=[];
    for(i=0;i<c.length;i++){try{c[i](ARTS)}catch(e){}}
  });
}
function artCard(a){
  return '<a class="acard" href="#/articles/'+a.id+'"><img src="'+a.c+'" alt="" loading="lazy">'+
    '<div class="acgrad"></div><div class="acbody"><b>'+esc(a.t)+'</b><span>'+esc(a.s)+'</span></div>'+
    '<i class="acarrow">'+ic('chevL')+'</i></a>';
}
route(/^articles$/,function(v){
  v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
    '<div class="sec-t">مقالات وخواطر<span>خواطر إيمانية بمصادرها</span></div>'+
    '<div class="agrid" id="agrid"><div class="empty">جارٍ التحميل…</div></div>';
  loadArts(function(A){
    var box=document.getElementById('agrid');
    if(!box)return;
    if(!A){box.innerHTML='<div class="empty">تعذر تحميل المقالات</div>';return}
    box.innerHTML=A.items.map(artCard).join('');
  });
});
route(/^articles\/([a-z0-9-]+)$/,function(v,m){
  v.innerHTML='<div class="empty">جارٍ التحميل…</div>';
  loadArts(function(A){
    var a=null,i;
    if(A){for(i=0;i<A.items.length;i++){if(A.items[i].id===m[1]){a=A.items[i];break}}}
    if(!a){v.innerHTML='<a class="back" href="#/articles">'+ic('chevL')+' المقالات</a><div class="empty">المقال غير موجود</div>';return}
    var body=a.b.map(function(x){
      if(x.k==='v')return '<div class="vq">'+esc(x.t)+'<span>'+esc(x.r)+'</span></div>';
      if(x.k==='h')return '<div class="hq">'+esc(x.t)+'<span>'+esc(x.s)+'</span></div>';
      return '<p>'+esc(x.t)+'</p>';
    }).join('');
    v.innerHTML='<a class="back" href="#/articles">'+ic('chevL')+' المقالات</a>'+
      '<div class="ahero"><img src="'+a.c+'" alt=""><div class="acgrad"></div>'+
      '<div class="ahtxt"><span>'+esc(a.g||'')+'</span><b>'+esc(a.t)+'</b><i>'+esc(a.s)+'</i></div></div>'+
      '<div class="abody">'+body+'</div>'+
      '<div class="small muted" style="margin-top:14px;line-height:1.85;opacity:.8">الآيات بالنص العثماني من المصحف داخل التطبيق، والأحاديث بمصادرها من مجموعة الأحاديث الموثقة.'+
      (a.cr?' · '+esc(a.cr):'')+'</div>'+
      '<button class="btn" id="aBack" style="width:100%;margin:14px 0 6px">رجوع للمقالات</button>';
    var b=document.getElementById('aBack');
    if(b)b.onclick=function(){go('#/articles')};
    try{window.scrollTo(0,0)}catch(e){}
  });
});

route(/^qparts$/,function(v){
  v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a><div class="empty">جارٍ التحميل…</div>';
  if(!DATA.quran)ensure('quran');
  qLoadParts(function(P){
    if(!P){v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a><div class="empty">تعذر تحميل بيانات الأجزاء</div>';return}
    var kind=window.__qkind||'juz';
    var names={juz:'الأجزاء',hizb:'الأحزاب',nisf:'أنصاف الأحزاب',rub:'الأرباع'};
    function chips(){
      return '<div class="chips" style="margin:10px 0 4px">'+['juz','hizb','nisf','rub'].map(function(k){
        return '<button class="chip'+(kind===k?' on':'')+'" data-k="'+k+'">'+names[k]+'</button>'}).join('')+'</div>';
    }
    function list(){
      if(!DATA.quran)return '';
      var arr=P[kind],out=[],i,co;
      for(i=0;i<arr.length;i++){
        co=qCoordOf(arr[i]);
        var su=DATA.quran.surahs[co.n-1];
        out.push('<a class="item" href="#/quran/'+co.n+'/'+co.i+'"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(i+1)+'</div>'+
          '<div style="flex:1"><div class="ttl">'+PART_LABEL[kind]+' '+arNum(i+1)+'</div><div class="sub">سورة '+esc(su.name)+' · آية '+arNum(co.i)+'</div></div>'+
          '<div class="end">'+ic('chev')+'</div></a>');
      }
      return out.join('');
    }
    function paint(){
      var top=v.querySelector('.chips');
      var box=document.getElementById('qplist');
      if(box)box.innerHTML=list();
      if(top)top.outerHTML=chips();
      bind();
    }
    function bind(){
      $$('#view .chip[data-k]').forEach(function(b){b.onclick=function(){kind=b.getAttribute('data-k');window.__qkind=kind;paint()}});
    }
    v.innerHTML='<a class="back" href="#/quran">'+ic('chevL')+' القرآن</a>'+
      '<div class="sec-t">الأجزاء والأحزاب والأرباع<span>'+arNum(P.juz.length)+' جزء · '+arNum(P.hizb.length)+' حزب · '+arNum(P.rub.length)+' ربع</span></div>'+
      chips()+'<div class="list" id="qplist" style="margin-top:10px">'+list()+'</div>';
    bind();
    (function again(t){
      if(DATA.quran||t>24)return;
      setTimeout(function(){var box=document.getElementById('qplist');if(box&&DATA.quran){box.innerHTML=list()}again((t||0)+1)},250);
    })(0);
  });
});
route(/^qparts$/,'')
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
/* ---------- المصحف: صفحات زي الورقي، بزر «تقليب» ---------- */
function lastMushaf(){var p=parseInt(store.get('mushafPage',1),10);return (p>=1&&p<=604)?p:1}
function mushafBan(){return '<a class="pfban" href="#/mushaf/'+lastMushaf()+'"><div class="pfban-t">المصحف</div><div class="pfban-s">صفحات زي المصحف الورقي — بزر «تقليب» للصفحة اللي بعدها، و«السابق» لللي قبلها</div></a>'}
function mPageOf(n,i){
  if(!QM||!QM.pages)return 1;
  var lo=0,hi=QM.pages.length-1,ans=0;
  while(lo<=hi){var mid=(lo+hi)>>1,q=QM.pages[mid];
    if(q[0]<n||(q[0]===n&&q[1]<=i)){ans=mid;lo=mid+1}else hi=mid-1}
  return ans+1;
}
function mNum(s){var t=String(s==null?'':s).replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))});var n=parseInt(t,10);return isNaN(n)?0:n}
route(/^mushaf(?:\/(\d+))?$/,function(v,m){
  if(!DATA.quran){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  wardMeta(function(M){
    var total=M.pages.length;
    var p=(m&&m[1])?parseInt(m[1],10):lastMushaf();
    if(!(p>=1))p=1;if(p>total)p=total;
    store.set('mushafPage',p);
    var st=M.pages[p-1],en=(p<total)?M.pages[p]:null,SR=DATA.quran.surahs;
    var endS=en?en[0]:114,endA=en?en[1]:(SR[113].ayat.length+1);
    var juz=1,k,s,ai,n0,n1,su,lastS=0,html='';
    for(k=0;k<M.juz.length;k++){var j=M.juz[k];if(j[0]<st[0]||(j[0]===st[0]&&j[1]<=st[1]))juz=k+1}
    for(s=st[0];s<=endS;s++){
      su=SR[s-1];if(!su)continue;
      n0=(s===st[0])?st[1]:1;
      n1=(s===endS)?(endA-1):su.ayat.length;
      if(n1<n0)continue;
      if(n0===1){
        html+='<div class="m-s">سورة '+esc(su.name)+'</div>';
        if(s!==1&&s!==9)html+='<div class="m-bs">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>';
      }
      for(ai=n0;ai<=n1;ai++){
        html+='<span class="m-ay" data-s="'+s+'" data-i="'+ai+'">'+esc(su.ayat[ai-1]||'')+'<span class="m-no">'+arNum(ai)+'</span></span> ';
      }
      lastS=s;
    }
    var prevB=p>1?('<a class="btn" href="#/mushaf/'+(p-1)+'">'+ic('chevL')+' السابق</a>'):'<span class="btn dis">السابق</span>';
    var nextB=p<total?('<a class="btn primary" href="#/mushaf/'+(p+1)+'">تقليب '+ic('chev')+'</a>'):'<span class="btn dis">آخر المصحف</span>';
    var s1=SR[st[0]-1].name,s2=SR[(lastS||st[0])-1].name;
    v.innerHTML='<div class="sec-t">المصحف<span>'+arNum(total)+' صفحة</span></div>'+
      '<div class="m-meta"><span>الجزء '+arNum(juz)+'</span><span>سورة '+esc(s1)+(s2!==s1?' ← '+esc(s2):'')+'</span></div>'+
      '<div class="row" style="gap:8px;margin-bottom:10px">'+
        '<button class="btn" id="mGo" style="flex:1">'+ic('search')+' اذهب لصفحة</button>'+
        '<button class="btn" id="mPlay" style="flex:1">'+ic('play')+' تلاوة</button>'+
      '</div>'+
      '<div class="m-wrap"><div class="m-page">'+html+'</div><div class="m-pno">'+arNum(p)+'</div></div>'+
      '<div class="m-bar">'+prevB+'<button class="m-pos" id="mPos">صفحة '+arNum(p)+' من '+arNum(total)+'</button>'+nextB+'</div>'+
      '<div class="small muted" style="margin-top:12px;line-height:1.8;text-align:center;opacity:.85">اضغط على أي آية يظهر تفسيرها الميسر. النص بالرسم العثماني (رواية حفص عن عاصم) من مشروع تنزيل.</div>';
    v.querySelectorAll('.m-ay').forEach(function(el){
      el.onclick=function(){tafsirSheet(parseInt(el.getAttribute('data-s'),10),parseInt(el.getAttribute('data-i'),10))};
    });
    var pb=v.querySelector('#mPlay');
    if(pb)pb.onclick=function(){PLAY.surah=st[0];renderPlayer();togglePlay()};
    var openGo=function(){
      var items=SR.map(function(x){var pg=mPageOf(parseInt(x.n,10),1);return '<button class="item" data-p="'+pg+'" style="width:100%;text-align:right"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(x.n)+'</div><div style="flex:1"><div class="ttl">سورة '+esc(x.name)+'</div><div class="sub">تبدأ في صفحة '+arNum(pg)+'</div></div></button>'}).join('');
      sheet('<h3>اذهب لصفحة</h3>'+
        '<div class="row" style="gap:8px"><input class="search" id="mpIn" inputmode="numeric" placeholder="رقم الصفحة (١ – '+arNum(total)+')"><button class="btn primary" id="mpGo" style="flex:0 0 auto">اذهب</button></div>'+
        '<div class="small muted" style="margin:10px 0 6px;line-height:1.8">أو اختار سورة:</div>'+
        '<div class="list" id="mpList" style="max-height:44vh;overflow:auto">'+items+'</div>');
      var inp=document.getElementById('mpIn');
      var jump=function(){var n=mNum(inp?inp.value:0);if(!n){toast('اكتب رقم صفحة من ١ إلى '+arNum(total));return}if(n<1)n=1;if(n>total)n=total;closeSheet();go('#/mushaf/'+n)};
      var gb2=document.getElementById('mpGo');if(gb2)gb2.onclick=jump;
      if(inp)inp.onkeydown=function(e){if(e.key==='Enter')jump()};
      document.querySelectorAll('#mpList .item').forEach(function(b){b.onclick=function(){closeSheet();go('#/mushaf/'+b.getAttribute('data-p'))}});
    };
    var gb=v.querySelector('#mGo');if(gb)gb.onclick=openGo;
    var pos=v.querySelector('#mPos');if(pos)pos.onclick=openGo;
  });
});
route(/^prophet$/,function(v){
  var P=DATA.prophet;
  if(!P){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var _se=DATA.stories?(DATA.stories.cats.filter(function(c){return c.id==='seerah'})[0]||{items:[]}):{items:[]};
  var nrows=nabiRows();
  v.innerHTML='<div class="sec-t">اعرف نبيك<span>'+arNum(nrows.length)+' معلومة مرتبة</span></div>'+
   '<div class="card" style="margin-bottom:12px">'+nrows.map(function(r,i){
     return '<div class="pf"><div class="pfk">'+esc(r[0])+'</div><div class="pfv">'+esc(r[1])+'</div></div>';
   }).join('')+'<div class="small muted" style="margin-top:10px;opacity:.75;line-height:1.8">المصادر: سيرة ابن هشام، وصحيح البخاري ومسلم، وزاد المعاد لابن القيم.</div></div>'+
   '<a class="pfban" href="#/stories/seerah" style="margin-bottom:12px"><div class="pfban-t">السيرة النبوية كاملة</div>'+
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
  var cats=DATA.stories.cats;
  function rows(q){
    if(!q||!q.trim()){
      return '<div class="list">'+cats.map(function(c){
        return '<a class="item" href="#/stories/'+c.id+'"><img class="thumb" loading="lazy" decoding="async" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
          '<div style="flex:1"><div class="ttl">'+esc(c.t)+'</div><div class="sub">'+esc(c.d)+'</div></div>'+
          '<div class="end"><span class="badge">'+arNum(c.items.length)+'</span></div></a>'}).join('')+'</div>';
    }
    var hits=[];
    cats.forEach(function(c){c.items.forEach(function(it){if(hit(q,[it.t,it.s,(it.b||[]).join(' ').slice(0,600)]))hits.push({c:c,it:it})})});
    if(!hits.length)return '<div class="empty">مفيش قصة مطابقة للبحث</div>';
    return '<div class="small muted" style="margin:0 2px 8px">'+arNum(hits.length)+' نتيجة</div><div class="list">'+hits.slice(0,60).map(function(h){
      return '<a class="item" href="#/stories/'+h.c.id+'/'+h.it.id+'"><div style="flex:1;min-width:0"><div class="ttl">'+esc(h.it.t)+'</div><div class="sub">'+esc(h.c.t)+' · '+esc(h.it.s||'')+'</div></div><div class="end">'+ic('chev')+'</div></a>';
    }).join('')+'</div>';
  }
  v.innerHTML='<div class="sec-t">القصص<span>'+arNum(cats.reduce(function(a,c){return a+c.items.length},0))+' قصة</span></div>'+
   sBox('stq','ابحث في كل القصص…','')+'<div id="stList">'+rows('')+'</div>'+
   '<div class="card small muted" style="margin-top:16px;line-height:1.9">القصص مجموعة من القرآن الكريم وكتب الحديث والسيرة المعتمدة، والصورة رمزية تعبيرية لا تُظهر الأنبياء ولا الصحابة.</div>';
  var el=$('#stq');if(el)el.oninput=function(){$('#stList').innerHTML=rows(el.value)};
});
function findStoryCat(id){return (DATA.stories?DATA.stories.cats:[]).filter(function(c){return c.id===id})[0]}
route(/^stories\/([a-z]+)$/,function(v,m){
  var c=findStoryCat(m[1]);
  if(!c){v.innerHTML=nf('القسم غير موجود');return}
  v.innerHTML='<a class="back" href="#/stories">'+ic('chevL')+' كل الأقسام</a>'+
   '<div class="card" style="padding:0;overflow:hidden;margin-bottom:14px"><img class="hero-img" loading="lazy" decoding="async" style="height:130px;border:0;border-radius:0;margin:0" src="'+(CATIMG[c.id]||'stories.jpg')+'" alt="">'+
   '<div style="padding:14px 16px"><div style="font-weight:800;font-size:17px">'+esc(c.t)+'</div><div class="small muted">'+esc(c.d)+'</div></div></div>'+
   '<div class="list">'+c.items.map(function(it){
     return '<div class="item"><a href="#/stories/'+c.id+'/'+it.id+'" style="flex:1;min-width:0"><div class="ttl">'+esc(it.t)+'</div>'+
       '<div class="sub">'+esc(it.s||'')+((it.ch&&it.ch.length)?' · '+arNum(it.ch.length)+' أجزاء':'')+'</div></a>'+favBtn('story',c.id+'/'+it.id,it.t,it.s||'','#/stories/'+c.id+'/'+it.id)+'</div>'}).join('')+'</div>';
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
  v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
   '<div class="sec-t">الأدعية<span>مجموعات</span></div>'+
   '<div class="small muted" style="margin:-4px 2px 10px;line-height:1.8">اختار الحالة اللي تهمك، وكل دعاء بمصدره.</div>'+
   '<a class="grprow" href="#/duas/anbiya"><div><div class="gt">أدعية الأنبياء</div><div class="gs">'+arNum((DATA.duas&&DATA.duas.duas||[]).length)+' دعاءً من القرآن الكريم</div></div><div class="gn">'+ic('chev')+'</div></a>'+
   DUAS2.map(function(g){
     return '<a class="grprow" href="#/duas/g/'+g.id+'"><div><div class="gt">'+esc(g.t)+'</div><div class="gs">'+arNum(g.items.length)+' دعاءً</div></div><div class="gn">'+ic('chev')+'</div></a>';
   }).join('')+
   '<div style="height:14px"></div>';
});
route(/^duas\/anbiya$/,function(v){
  if(!DATA.duas){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  function rows(q){
    var arr=DATA.duas.duas.filter(function(d){return hit(q,[d.t,d.s,d.b.join(' '),d.r])});
    if(!arr.length)return '<div class="empty">مفيش نتيجة</div>';
    return arr.map(function(d){
      return '<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:6px"><div style="font-weight:800;flex:1">'+esc(d.t)+'</div>'+
       '<span class="badge">'+esc(d.s||'')+'</span>'+favBtn('dua',d.t,d.t,d.b.join(' ').slice(0,140),'#/duas/anbiya')+'</div>'+
       '<div style="font-family:AmiriQuran,serif;font-size:21px;line-height:2;margin-top:10px">'+d.b.map(esc).join(' ')+'</div>'+
       '<div class="small muted" style="margin-top:8px;font-weight:700">'+arEsc(d.r)+'</div></div>';
    }).join('');
  }
  v.innerHTML='<a class="back" href="#/duas">'+ic('chevL')+' الأدعية</a>'+
   '<div class="sec-t">أدعية الأنبياء<span>من القرآن الكريم</span></div>'+
   sBox('duq','ابحث في أدعية الأنبياء…','')+'<div id="duList">'+rows('')+'</div>';
  bindLive('duq','duList',rows);
});
route(/^duas\/g\/([a-z]+)$/,function(v,m){
  var g=null;DUAS2.forEach(function(x){if(x.id===m[1])g=x});
  if(!g){v.innerHTML='<div class="empty">المجموعة غير موجودة</div>';return}
  function rows(q){
    var arr=g.items.filter(function(d){return hit(q,[d.t,d.x,d.r])});
    if(!arr.length)return '<div class="empty">مفيش نتيجة</div>';
    return arr.map(function(d,i){
      return '<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:6px"><div style="font-weight:800;flex:1">'+esc(d.t)+'</div>'+
       favBtn('dua',g.id+':'+i,d.t,d.x.slice(0,140),'#/duas/g/'+g.id)+'</div>'+
       '<div style="font-family:AmiriQuran,serif;font-size:20px;line-height:2;margin-top:10px">'+esc(d.x)+'</div>'+
       '<div class="small muted" style="margin-top:8px;font-weight:700">'+esc(d.r)+'</div></div>';
    }).join('');
  }
  v.innerHTML='<a class="back" href="#/duas">'+ic('chevL')+' الأدعية</a>'+
   '<div class="sec-t">'+esc(g.t)+'<span>'+arNum(g.items.length)+' دعاءً</span></div>'+
   sBox('duq2','ابحث في '+esc(g.t)+'…','')+'<div id="duList2">'+rows('')+'</div>';
  bindLive('duq2','duList2',rows);
});
route(/^names$/,function(v){
  if(!DATA.names){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var q=window.__nmq||'';
  function list(){
    var arr=DATA.names.names.filter(function(x){return !q||x.n.indexOf(q)>=0||x.m.indexOf(q)>=0});
    return arr.map(function(x,i){
      return '<div class="card nm"><div class="row" style="align-items:flex-start;gap:6px"><div style="flex:1"><div class="nm-n">'+esc(x.n)+'</div><div class="nm-m">'+esc(x.m)+'</div></div>'+favBtn('name',x.n,x.n,x.m,'#/names')+'</div></div>'}).join('')||'<div class="empty">لا نتائج</div>';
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


/* ---------- عداد رمضان الحي ---------- */
function ramTarget(){
  var now=new Date(),h=hijri(now);
  function mag(d){var t=prayerTimes(d,S.lat,S.lon,tzOffset(d),S.method,S.madhab).maghrib;var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setMinutes(Math.round(t*60));return x}
  if(h.m===9){var a=mag(now);if(a.getTime()<=now.getTime()){var tm=new Date(now);tm.setDate(tm.getDate()+1);a=mag(tm)}return {at:a,during:true}}
  var d=nextHijriDate(9,1);if(!d)return null;return {at:mag(d),during:false}
}
function ramCdParts(at){var l=Math.max(0,Math.floor((at.getTime()-Date.now())/1000));
  return [Math.floor(l/86400),Math.floor(l%86400/3600),Math.floor(l%3600/60),l%60]}
function ramCdHTML(id,big){
  var tg=ramTarget();if(!tg)return '';
  var lb=['يوم','ساعة','دقيقة','ثانية'];
  return '<div class="rcd'+(big?' big':'')+'" id="'+id+'" data-at="'+tg.at.getTime()+'">'+lb.map(function(l,i){return '<div class="rcd-b"><b class="lat" data-i="'+i+'">00</b><span>'+l+'</span></div>'}).join('')+'</div>'+
   '<div class="rcd-s">'+(tg.during?'حتى أذان المغرب اليوم':'حتى إفطار أول يوم من رمضان')+'</div>';
}
function ramCdStart(id){
  var e=document.getElementById(id);if(!e)return;
  function tick(){var el=document.getElementById(id);if(!el){clearInterval(iv);return}
    var at=new Date(+el.getAttribute('data-at'));var p=ramCdParts(at);
    var bs=el.querySelectorAll('b');for(var i=0;i<4;i++){var t=String(p[i]);if(t.length<2)t='0'+t;if(bs[i].textContent!==t)bs[i].textContent=t}
    if(at.getTime()<=Date.now()&&!el.__done){el.__done=1;setTimeout(function(){if(location.hash==='#/ramadan')render()},1500)}}
  var iv=setInterval(tick,1000);tick();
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
  setTimeout(function(){ramCdStart('ramLive')},0);
  var left=daysToRamadan();var _rt=(h.m!==9)?ramTarget():null;
  var nextRamY=(h.m>=9?h.y+1:h.y);
  var ramD=nextHijriDate(9,1);
  var countLine = h.m===9 ? ('اليوم ' + arNum(h.d) + ' من رمضان ' + arNum(h.y) + ' هـ') : (_rt? ('باقي ' + arNum(ramCdParts(_rt.at)[0]) + ' يومًا على رمضان ' + arNum(h.m>9? (h.y+1) : h.y) + ' هـ') : '');
  v.innerHTML='<div class="sec-t">رمضان والعيد<span>'+esc(countLine)+'</span></div>'+
   '<div class="subtabs">'+[['rFadl','فضل رمضان'],['rAhkam','أحكام الصيام'],['rIftar','دعاء الإفطار'],['rQadr','ليلة القدر']].map(function(x){return '<a href="javascript:void(0)" onclick="var e=document.getElementById(\''+x[0]+'\');if(e)e.scrollIntoView({behavior:\'smooth\',block:\'start\'});return false">'+x[1]+'</a>'}).join('')+'</div>'+
   '<div class="card hero grad"><div class="lbl">'+(h.m===9?'الشهر الكريم · رمضان '+arNum(h.y)+' هـ':'العد التنازلي لرمضان')+'</div>'+ramCdHTML('ramLive',true)+'</div>'+
   '<div class="sec-t">العد التنازلي<span>أم القرى</span></div>'+
   '<div class="card">'+[
     ['رمضان '+arNum(nextRamY),ramD,'١ رمضان'],
     ['عيد الفطر',nextHijriDate(10,1),'١ شوال'],
     ['عيد الأضحى',nextHijriDate(12,10),'١٠ ذو الحجة'],
     ['رأس السنة الهجرية',nextHijriDate(1,1),'١ محرم']
   ].map(function(x){
     var n=daysUntil(x[1]);if(_rt&&x[2]==='١ رمضان')n=ramCdParts(_rt.at)[0];
     return '<div class="row" style="justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line)"><div><div style="font-weight:700">'+x[0]+'</div>'+
       '<div class="small muted">'+x[2]+(x[1]?(' · '+arNum(x[1].getDate())+' '+GMONTHS[x[1].getMonth()]+' '+arNum(x[1].getFullYear())):'')+'</div></div>'+
       '<div style="font-weight:800;color:var(--accent2)">'+(n===0?'اليوم':(n>0?arNum(n)+' يومًا':'—'))+'</div></div>'}).join('')+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">التواريخ من تقويم أم القرى (١ رمضان '+arNum(nextRamY)+(ramD?(' = '+arNum(ramD.getDate())+' '+GMONTHS[ramD.getMonth()]+' '+arNum(ramD.getFullYear())):'')+').</div></div>'+
   '<div class="sec-t">صيام اليوم<span>'+esc(S.city)+'</span></div>'+
   '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="small muted">الإمساك</div>'+
     '<div style="font-size:22px;font-weight:800" class="lat">'+hm(t.fajr-(S.imsakMin||0)/60)+'</div>'+
     '<div class="small muted">قبل الفجر بـ'+arNum(S.imsakMin||0)+' د</div></div>'+
     '<div style="text-align:center"><div class="small muted">الفجر</div>'+
     '<div style="font-size:20px;font-weight:800" class="lat">'+hm(t.fajr)+'</div></div>'+
     '<div style="text-align:left"><div class="small muted">الإفطار</div>'+
     '<div style="font-size:22px;font-weight:800;color:var(--accent2)" class="lat">'+hm(t.maghrib)+'</div>'+
     '<div class="small muted">المغرب</div></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:12px;border-top:1px solid var(--line);padding-top:12px">'+
       '<div style="flex:1"><div style="font-weight:800">هامش الإمساك</div><div class="small muted">دقايق قبل الفجر</div></div>'+
       '<div class="chips">'+[0,5,10,15].map(function(m){return '<button class="chip'+((S.imsakMin||0)===m?' on':'')+'" data-im="'+m+'">'+(m?arNum(m):'بدون')+'</button>'}).join('')+'</div></div>'+
     '<div class="small muted" style="margin-top:10px;line-height:1.8">مواقيت محسوبة على جهازك بنفس طريقة المواقيت، وتُحدَّث تلقائيًا كل يوم.</div></div>'+
   '<div class="sec-t">السحور والإفطار<span>تنبيهاتك</span></div>'+
   '<div class="card">'+
     '<div class="row" style="justify-content:space-between"><div style="flex:1"><div style="font-weight:800">منبه السحور</div>'+
       '<div class="small muted">تنبيه قبل الفجر بـ'+arNum(S.suhoorMin||30)+' دقيقة · <span class="lat">'+hm(t.fajr-(S.suhoorMin||30)/60)+'</span></div></div>'+
       '<div class="switch'+(S.suhoor?' on':'')+'" id="suhoorSw"></div></div>'+
     '<div style="margin-top:10px"><div class="small muted">مدة التنبيه قبل الفجر (دقايق)</div>'+
       '<div class="chips" style="margin-top:6px">'+[10,20,30,45,60].map(function(m){return '<button class="chip'+((S.suhoorMin||30)===m?' on':'')+'" data-sm="'+m+'">'+arNum(m)+'</button>'}).join('')+'</div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">مدفع الإفطار</div>'+
       '<div class="small muted">صوت المدفع قبل المغرب بدقيقة · <span class="lat">'+hm(t.maghrib-1/60)+'</span></div></div>'+
       '<div class="switch'+(S.cannon?' on':'')+'" id="cannonSw"></div></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:14px"><div style="flex:1"><div style="font-weight:800">دعاء الإفطار بعد المغرب</div>'+
       '<div class="small muted">تنبيه بالدعاء بعد المغرب بدقيقتين · <span class="lat">'+hm(t.maghrib+2/60)+'</span></div></div>'+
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
   '<div class="sec-t" id="rFadl">فضل رمضان<span>من الصحيحين</span></div>'+
   '<div class="list">'+[
     ['الصيام','«من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم'],
     ['قيامه','«من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم'],
     ['الصيام جُنّة','«الصيام جُنّة، فإذا كان يوم صوم أحدكم فلا يرفث ولا يصخب» · رواه البخاري ومسلم'],
     ['باب الريان','«إن في الجنة بابًا يُقال له الريان، يدخل منه الصائمون يوم القيامة» · رواه البخاري ومسلم'],
     ['ليلة القدر','«من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» · رواه البخاري ومسلم']
   ].map(function(x){return '<div class="item" style="align-items:flex-start"><div style="flex:1"><div class="ttl">'+esc(x[0])+'</div>'+
     '<div class="sub" style="margin-top:3px;line-height:1.85">'+esc(x[1])+'</div></div></div>'}).join('')+'</div>'+
   '<div class="sec-t" id="rAhkam">أحكام الصيام<span>بمراجعها</span></div>'+
   '<div class="card small muted" style="line-height:1.95">'+
     'الصيام من طلوع الفجر الثاني إلى غروب الشمس: «وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ» (البقرة: ١٨٧).<br><br>'+
     'من رخص الإفطار: المرض والسفر مع القضاء؛ قال تعالى: «فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ» (البقرة: ١٨٤). والحائض تقضي الصيام لا الصلاة، وهو متفق عليه بين أهل العلم.<br><br>'+
     'المفطرات: الأكل والشرب والجماع عمدًا في نهار رمضان. ومن أكل أو شرب ناسيًا أتمّ صومه، لحديث: «من نسي وهو صائم فأكل أو شرب فليتم صومه، فإنما أطعمه الله وسقاه» · رواه البخاري ومسلم.'+
   '</div>'+
   '<div class="sec-t" id="rIftar">دعاء الإفطار<span>روايات وأسانيد</span></div>'+
   '<div class="card"><div style="font-size:16px;line-height:2;font-weight:600">ذهب الظمأ وابتلّت العروق وثبت الأجر إن شاء الله</div>'+
     '<div class="small muted" style="margin-top:8px;line-height:1.85">رواه أبو داود، وحسّنه بعض أهل العلم وضعّفه آخرون. ومن الثابت عند الفطر: «اللهم إني لك صمت وعلى رزقك أفطرت» · رواه أبو داود، وحسّنه بعض أهل العلم.</div></div>'+
   '<div class="sec-t" id="rQadr">ليلة القدر<span>العشر الأواخر</span></div>'+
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
  $('#suhoorTest').onclick=function(){if(!nativeTest('suhoor')){bell();setTimeout(function(){say('تذكير السحور')},600)}};
  $('#cannonTest').onclick=function(){if(!nativeTest('cannon')){playSound(cannonFile(),.95,function(){toast('انتهى صوت المدفع')});setTimeout(function(){say('مدفع الإفطار… اضرب')},1000)}};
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
  var tries=0;
  function draw(){
    var arr=(FIQH&&FIQH.length)?FIQH:FIQH_FALLBACK;
    if((!arr||!arr.length)&&tries++<20){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';setTimeout(draw,400);return}
    arr=arr||[];
    v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
     '<div class="sec-t">الفقه<span>'+arNum(arr.length)+' بابًا</span></div>'+
     '<div class="small muted" style="margin:-4px 2px 10px;line-height:1.85">اختار الباب اللي تهمك، وجواه المسائل مرتبة واحدة ورا التانية.</div>'+
     arr.map(function(sec,idx){
       return '<a class="grprow" href="#/fiqh/'+idx+'"><div><div class="gt">'+esc(sec[0])+'</div><div class="gs">'+arNum(sec[1].length)+' مسألة</div></div><div class="gn">'+ic('chev')+'</div></a>';
     }).join('')+
     '<div class="sec-t">منهج الصفحة<span>تنبيه</span></div>'+
     '<div class="card small muted" style="line-height:1.95">هذه أحكام مختصرة على ما عليه الجمهور، مع بيان الخلاف عند وجوده. ولا تُغني عن سؤال أهل العلم، ويُرجع في المسألة الخاصة إلى من تثق بعلمه في بلدك.</div>';
  }
  draw();
});
route(/^fiqh\/(\d+)$/,function(v,m){
  loadFiqh();
  var idx=parseInt(m[1],10),tries=0;
  function rows(sec,q){
    var out=sec[1].map(function(x,i){return {x:x,i:i}}).filter(function(o){return hit(q,[o.x[0],o.x[1]])});
    if(!out.length)return '<div class="empty">مفيش نتيجة للبحث</div>';
    return out.map(function(o){
      return '<div class="card" style="margin-bottom:10px"><div class="row" style="align-items:flex-start;gap:6px"><div style="font-weight:800;flex:1;margin-bottom:6px">'+esc(o.x[0])+'</div>'+
       favBtn('fiqh',idx+':'+o.i,o.x[0],o.x[1].slice(0,140),'#/fiqh/'+idx)+'</div>'+
       '<div class="small muted" style="line-height:1.95">'+esc(o.x[1])+'</div></div>';
    }).join('');
  }
  function draw(){
    var arr=(FIQH&&FIQH.length)?FIQH:FIQH_FALLBACK;
    if((!arr||!arr[idx])&&tries++<20){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';setTimeout(draw,400);return}
    var sec=arr[idx];
    if(!sec){v.innerHTML='<div class="empty">الباب غير موجود</div>';return}
    v.innerHTML='<a class="back" href="#/fiqh">'+ic('chevL')+' الفقه</a>'+
     '<div class="sec-t">'+esc(sec[0])+'<span>'+arNum(sec[1].length)+' مسألة</span></div>'+
     sBox('fqq','ابحث في '+esc(sec[0])+'…','')+'<div id="fqList">'+rows(sec,'')+'</div>';
    var el=$('#fqq');if(el)el.oninput=function(){$('#fqList').innerHTML=rows(sec,el.value)};
  }
  draw();
});
route(/^friday$/,function(v){
  var t=todayTimes(0);
  var saved=store.get('fridayT','');
  var jt=saved||hm(t.dhuhr);
  var S1=[
   ['الغسل والتطيّب','قال النبي ﷺ: من اغتسل يوم الجمعة ومسّ من طيب أهله ولبس أحسن ثيابه ثم خرج إلى المسجد لم يفرّق بين اثنين غُفر له.','رواه أبو داود وأحمد، وحسّن الألباني إسناده'],
   ['التبكير إلى الصلاة','قال: من راح في الساعة الأولى فكأنما قرّب بدنة، ومن راح في الساعة الثانية فكأنما قرّب بقرة.','رواه البخاري (٨٨١) ومسلم (٨٥٠)'],
   ['قراءة سورة الكهف','قال: من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين.','رواه الحاكم والبيهقي، وحسّنه الألباني'],
   ['الإكثار من الصلاة عليه','قال: أكثروا من الصلاة عليّ يوم الجمعة فإن صلاتكم معروضة عليّ.','رواه أبو داود (١٠٤٧)، وصححه الألباني'],
   ['الإنصات للخطبة','قال: إذا قلت لصاحبك يوم الجمعة أنصت والإمام يخطب فقد لغوت.','رواه البخاري (٩٣٤) ومسلم (٨٥١)'],
   ['الدعاء في آخر ساعة','قال: فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه.','رواه البخاري (٩٣٥) ومسلم (٨٥٢)'],
   ['السواك والتطيّب والملابس الحسنة','من تمام الهيئة يوم الجمعة: السواك، والطيب، وأحسن الثياب، وقصّ الأظفار.','من هدي السلف، وأصله في حديث الغسل والتطيّب']
  ];
  var S5=[
   ['خير يوم طلعت عليه الشمس','قال ﷺ: خير يوم طلعت عليه الشمس يوم الجمعة؛ فيه خُلق آدم، وفيه أُدخل الجنة، وفيه أُخرج منها.','رواه مسلم'],
   ['تكفير الذنوب بين الجمعتين','قال ﷺ: من توضأ فأحسن الوضوء ثم أتى الجمعة فاستمع وأنصت غُفر له ما بينه وبين الجمعة وزيادة ثلاثة أيام.','رواه مسلم'],
   ['صلاة الجمعة كفارة','قال ﷺ: الصلوات الخمس، والجمعة إلى الجمعة، ورمضان إلى رمضان، مكفّرات ما بينهنّ إذا اجتُنبت الكبائر.','رواه مسلم'],
   ['الملائكة تحضر وتكتب','قال ﷺ: إذا كان يوم الجمعة وقفت الملائكة على باب المسجد يكتبون الأول فالأول.','رواه البخاري ومسلم'],
   ['ساعة الإجابة','قال ﷺ: إن في الجمعة ساعةً لا يوافقها عبد مسلم يسأل الله فيها شيئًا إلا أعطاه.','رواه البخاري ومسلم']
  ];
  var S6=[
   ['دعاء جامع ليوم الجمعة','اللَّهُمَّ إِنِّي أَسْأَلُكَ فِي هَذَا الْيَوْمِ الطَّيِّبِ الْمُبَارَكِ أَنْ تَغْفِرَ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، وَأَنْ تُصَلِّيَ وَتُسَلِّمَ عَلَى نَبِيِّنَا مُحَمَّدٍ','دعاء جامع على هدي أدعية السلف'],
   ['المغفرة للوالدين والمؤمنين','اللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدَيْنَا، وَارْحَمْنَا وَارْحَمْهُمْ، وَعَافِنَا وَعَافِهِمْ فِي الدُّنْيَا وَالْآخِرَةِ','من أدعية السلف'],
   ['سعة الرزق والبركة','اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَقِنَا عَذَابَ النَّارِ، وَاجْعَلْ خَيْرَ أَعْمَالِنَا خَوَاتِيمَهَا','دعاء جامع'],
   ['ثبات القلب','يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ','رواه الترمذي وقال: حسن'],
   ['دعاء الصلاة على النبي','اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ','متفق عليه في أصل الصلاة عليه'],
   ['الاستعاذة من الهم والدين','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ','رواه البخاري'],
   ['حسن الخاتمة','اللَّهُمَّ اجْعَلْ خَيْرَ عُمُرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَاتِمَتَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ','رواه ابن أبي الدنيا، وحسّنه بعض أهل العلم']
  ];
  var S7=[
   ['الغسل والطيب والسواك','من آداب الجمعة أن يغتسل ويتطيب ويسوّك، ويلبس أحسن ثيابه، ويقصّ أظفاره.'],
   ['التبكير والمشي إلى المسجد','يُسنّ التبكير والمشي بسكينة، وعدم التخطي بين صفوف الناس.'],
   ['الإنصات للخطبة','يجب الإنصات للخطبة وترك الكلام والحركة والهاتف.','رواه البخاري (٩٣٤) ومسلم (٨٥١)'],
   ['تحية المسجد','إذا دخلت المسجد يوم الجمعة فلا تجلس حتى تصلي ركعتين، ولا تتخطّ الناس.'],
   ['ما يُقرأ في صلاة الجمعة','كان النبي ﷺ يقرأ في صلاة الجمعة بسورة الجمعة والمنافقين، وربما قرأ بسبح والغاشية.'],
   ['الدعاء والذكر','يُكثر من الدعاء والذكر والصلاة على النبي في يوم الجمعة، ويرجو ساعة الإجابة في آخر النهار.'],
   ['عدم إقامة الجمعة في البيت','صلاة الجمعة تُصلّى في المسجد جماعةً، ولا تصحّ منفردًا في البيت.']
  ];
  function sec(title,sub,body){
    return '<details class="card" style="margin-bottom:10px;padding:0"><summary style="cursor:pointer;padding:14px 16px;font-weight:800;font-size:15px;list-style:none;display:flex;align-items:center;gap:8px">'+
      '<span style="flex:1">'+esc(title)+'</span>'+(sub?'<span class="small muted" style="font-weight:600">'+esc(sub)+'</span>':'')+'</summary>'+
      '<div style="padding:0 16px 16px">'+body+'</div></details>';
  }
  v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
   '<div class="sec-t">يوم الجمعة<span>عيد المسلمين الأسبوعي</span></div>'+
   '<div class="card grad"><div class="lbl small muted">موعد صلاة الجمعة</div>'+
    '<div style="font-size:30px;font-weight:800;color:var(--accent2)" class="lat">'+esc(hm12(jt))+'</div>'+
    '<div class="small muted" style="margin-top:4px">الافتراضي وقت الظهر في '+esc(S.city)+'. تقدر تظبطه على موعد خطبة مسجدك.</div>'+
    '<div class="row" style="gap:8px;margin-top:12px;align-items:center"><button class="btn lat" id="frT" style="flex:1">'+esc(hm12(jt))+' · تعديل</button></div></div>'+
   sec('أقرب مسجد ليك','باسمه ومسافته','<div id="nmosq" class="small muted" style="line-height:1.9">اضغط «حدّد موقعي» ونجيب أقرب الجوامع حواليك.</div><button class="btn primary" id="nmBtn" style="margin-top:10px">حدّد موقعي</button>')+
   sec('سنن يوم الجمعة',arNum(S1.length)+' سنة',S1.map(function(x){return '<div style="margin-top:12px"><div style="font-weight:800">'+esc(x[0])+'</div><div class="small muted" style="margin-top:4px;line-height:1.85">'+esc(x[1])+'</div>'+(x[2]?'<div class="small muted" style="margin-top:4px;font-weight:700">'+esc(x[2])+'</div>':'')+'</div>'}).join(''))+
   sec('سورة الكهف','قراءة وصوت','<div class="list"><button class="item" id="khfOpen" style="width:100%;text-align:right"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+arNum(18)+'</div>'+
     '<div style="flex:1"><div class="ttl">سورة الكهف</div><div class="sub">'+arNum(110)+' آيات · مكية</div></div><div class="end">'+ic('chev')+'</div></button>'+
     '<button class="item" id="khfPlay" style="width:100%;text-align:right"><div class="badge" style="width:34px;height:34px;display:grid;place-items:center;border-radius:12px">'+ic('play')+'</div>'+
     '<div style="flex:1"><div class="ttl">استمع لسورة الكهف</div><div class="sub">بصوت '+esc((RECITERS[S.reciter]||{}).n||'')+'</div></div></button></div>')+
   sec('فضل يوم الجمعة',arNum(S5.length)+' فضلًا',S5.map(function(x){return '<div style="margin-top:12px"><div style="font-weight:800">'+esc(x[0])+'</div><div class="small muted" style="margin-top:4px;line-height:1.85">'+esc(x[1])+'</div>'+(x[2]?'<div class="small muted" style="margin-top:4px;font-weight:700">'+esc(x[2])+'</div>':'')+'</div>'}).join(''))+
   sec('أدعية يوم الجمعة',arNum(S6.length)+' دعاءً',S6.map(function(x,i){return '<div style="margin-top:12px"><div class="row" style="align-items:flex-start;gap:6px"><div style="font-weight:800;flex:1">'+esc(x[0])+'</div>'+favBtn('dua','friday:'+i,x[0],x[1].slice(0,120),'#/friday')+'</div>'+
     '<div style="font-family:AmiriQuran,serif;font-size:19px;line-height:2.1;margin-top:6px">'+esc(x[1])+'</div>'+(x[2]?'<div class="small muted" style="margin-top:4px;font-weight:700">'+esc(x[2])+'</div>':'')+'</div>'}).join(''))+
   sec('أحكام وآداب يوم الجمعة',arNum(S7.length)+' حكمًا',S7.map(function(x){return '<div style="margin-top:12px"><div style="font-weight:800">'+esc(x[0])+'</div><div class="small muted" style="margin-top:4px;line-height:1.85">'+esc(x[1])+'</div>'+(x[2]?'<div class="small muted" style="margin-top:4px;font-weight:700">'+esc(x[2])+'</div>':'')+'</div>'}).join(''))+
   '<div class="card grad" style="margin-top:16px"><div class="lbl small muted">الصلاة على النبي اليوم</div>'+
    '<div style="font-size:34px;font-weight:800;color:var(--accent2)" id="slwN">ابدأ</div>'+
    '<button class="btn primary" id="slwBtn" style="width:100%;margin-top:12px">صلّ على النبي</button></div>'+
   '<div style="height:14px"></div>';
  var frS=$('#frT');
  if(frS)frS.onclick=function(){
    var p=String(jt||'12:00').split(':'),H=parseInt(p[0],10),M=parseInt(p[1],10);
    if(isNaN(H))H=12; if(isNaN(M))M=0;
    var ap=H<12?'ص':'م',h12=H%12||12,hrs=[],mins=[],i;
    for(i=1;i<=12;i++)hrs.push(i);
    for(i=0;i<60;i+=5)mins.push(i);
    if(mins.indexOf(M)<0){mins.push(M);mins.sort(function(a,b){return a-b})}
    var selS='flex:1;padding:11px;border-radius:12px;border:1px solid rgba(128,128,128,.3);background:transparent;color:inherit;font:inherit';
    sheet('<h3 style="margin:0 0 12px">موعد صلاة الجمعة</h3>'+
      '<div class="row" style="gap:8px;align-items:center">'+
        '<select id="frH" style="'+selS+'">'+hrs.map(function(h){return '<option value="'+h+'"'+(h===h12?' selected':'')+'>'+arNum(h)+'</option>'}).join('')+'</select>'+
        '<span style="font-weight:800">:</span>'+
        '<select id="frM" style="'+selS+'">'+mins.map(function(m){return '<option value="'+m+'"'+(m===M?' selected':'')+'>'+arNum(('0'+m).slice(-2))+'</option>'}).join('')+'</select>'+
        '<select id="frAP" style="width:84px;padding:11px;border-radius:12px;border:1px solid rgba(128,128,128,.3);background:transparent;color:inherit;font:inherit"><option value="ص"'+(ap==='ص'?' selected':'')+'>ص</option><option value="م"'+(ap==='م'?' selected':'')+'>م</option></select>'+
      '</div>'+
      '<div class="small muted" style="margin-top:10px;line-height:1.8">اختر ساعة الخطبة ودقايقها، والوقت بيتحفظ على جهازك.</div>'+
      '<button class="btn primary" id="frOk" style="width:100%;margin-top:14px">حفظ الموعد</button>');
    $('#frOk').onclick=function(){
      var h=parseInt($('#frH').value,10),m=parseInt($('#frM').value,10),a=$('#frAP').value;
      var H24=(h%12)+(a==='م'?12:0);
      store.set('fridayT',('0'+H24).slice(-2)+':'+('0'+m).slice(-2));
      closeSheet();toast('تم حفظ موعد الجمعة ✓');render();
    };
  };
  var slw=store.get('salawat',{});var td=new Date().toDateString();if(slw.d!==td)slw={d:td,n:0};
  function drawSlw(){var e=$('#slwN');if(e)e.textContent=znum(slw.n)}
  drawSlw();
  var sb=$('#slwBtn');if(sb)sb.onclick=function(){slw.n++;store.set('salawat',slw);drawSlw();vibrate(18);toast('اللهم صلّ وسلم على نبينا محمد')};
  var kp=$('#khfPlay');if(kp)kp.onclick=function(){PLAY.surah=18;PLAY.audio=null;PLAY.fb=false;renderPlayer();togglePlay()};
  var ko=$('#khfOpen');if(ko)ko.onclick=function(){wardMeta(function(M){go('#/read/'+mPageOf(18,1))})};
  var nm=$('#nmBtn');if(nm)nm.onclick=function(){
    var box=$('#nmosq');
    if(!navigator.geolocation){box.textContent='جهازك مش بيدعم تحديد الموقع.';return}
    box.innerHTML='بحدد موقعك…';
    navigator.geolocation.getCurrentPosition(function(pos){
      var lat=pos.coords.latitude,lon=pos.coords.longitude;
      var q='[out:json][timeout:25];(node["amenity"="place_of_worship"]["religion"="muslim"](around:4000,'+lat+','+lon+');way["amenity"="place_of_worship"]["religion"="muslim"](around:4000,'+lat+','+lon+'););out center 20;';
      box.innerHTML='بجيب أقرب الجوامع…';
      fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(q)})
       .then(function(r){return r.json()}).then(function(j){
         var els=(j.elements||[]).map(function(e){
           var la=e.lat||(e.center&&e.center.lat),lo=e.lon||(e.center&&e.center.lon);
           return {n:(e.tags&&(e.tags.name||e.tags['name:ar']))||'مسجد',la:la,lo:lo,d:distKm(lat,lon,la,lo)};
         }).filter(function(x){return x.d!=null}).sort(function(a,b){return a.d-b.d});
         if(!els.length){box.innerHTML='ملقيتش مساجد مسجّلة على الخريطة حواليك على بُعد ٤ كم. جرّب تاني في مكان مكشوف.';return}
         box.innerHTML=els.slice(0,5).map(function(x,i){
           return '<a href="https://www.google.com/maps/dir/?api=1&destination='+x.la+','+x.lo+'" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 0;border-top:'+(i?'1px solid rgba(128,128,128,.2)':'0')+'">'+
            '<div style="flex:1"><div style="font-weight:800;color:inherit">'+esc(x.n)+'</div><div class="small muted">'+arNum(x.d.toFixed(2))+' كم من موقعك</div></div>'+ic('chev')+'</a>';
         }).join('');
       }).catch(function(){box.innerHTML='معرفتش أوصل لبيانات المساجد دلوقتي. جرّب تاني بعد شوية.'});
    },function(){box.innerHTML='محتاج إذن الموقع عشان ألاقي أقرب مسجد ليك.'},{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
  };
});
function distKm(lat1,lon1,lat2,lon2){
  if(lat1==null||lat2==null)return null;
  var R=6371,dLat=dtr(lat2-lat1),dLon=dtr(lon2-lon1);
  var a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(dtr(lat1))*Math.cos(dtr(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2);
  return 2*R*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

/* ---------- settings ---------- */
var THEMES=[['blue','أسود وأزرق'],['rose','أسود وروز'],['gray','أسود ورمادي'],['white','أسود وأبيض'],['sand','أسود وبيج'],['light','فاتح'],['dark','غامق'],['multi','ألوان متعددة'],['male','الثيم الرجالي'],['ivory','العاجي'],['female','الثيم النسائي']];
var NEW_THEMES=[
 {k:'male',n:'الثيم الرجالي',d:'فخامة ليلية داكنة بلمسات البرونز والعنبر',
  dots:['#f2ece2','#d9a441','#b9773a','#1b2a44','#0b1424'],
  pv:{bg:'#0b1424',bg2:'#152238',card:'#182740',line:'rgba(255,255,255,.12)',txt:'#eef2fa',acc:'#d9a441'}},
 {k:'ivory',n:'العاجي',d:'ضوء اللؤلؤ وخضرة الزيتون ولمسة من النحاس',
  dots:['#0e2a24','#1f6b57','#a4703a','#f2ecdf','#fbf8f0'],
  pv:{bg:'#fbf8f0',bg2:'#efe8d8',card:'#fffdf7',line:'rgba(0,0,0,.10)',txt:'#2a2b22',acc:'#a4703a'}},
 {k:'female',n:'الثيم النسائي',d:'أناقة حالمة بدرجات اللافندر والوردي الدافئ',
  dots:['#fdeef7','#f0a8c8','#c77dab','#3a2340','#1a1020'],
  pv:{bg:'#1a1020',bg2:'#2a1730',card:'#331c3a',line:'rgba(255,255,255,.12)',txt:'#fdeef7',acc:'#f0a8c8'}}
];
var ADHANS=[['alafasy','مشاري راشد العفاسي','adhan-alafasy.mp3'],
 ['abdulbasit','عبد الباسط عبد الصمد','adhan-abdulbasit.mp3'],
 ['qatami','ناصر القطامي','adhan-qatami.mp3'],
 ['refaat','محمد رفعت (أذان القاهرة)','adhan-refaat.mp3'],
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
  var ptsTotal=store.get('quizPts',0);
  var qpts=(function(qq){var L=String(qq.q||'').length;var num=(qq.o||[]).some(function(o){return /^[\s\d\u0660-\u0669]/.test(String(o))});return (L>75||num)?3:(L<26?1:2)})(item);
  v.innerHTML='<div class="sec-t">فكر وجاوب ⁉️<span>'+esc(tp)+'</span></div>'+
   '<div class="card quizcard"><div class="small muted" style="margin-bottom:8px;font-weight:700">السؤال بـ '+arNum(qpts)+' نقطة</div><div class="qq">'+arEsc(item.q)+'</div>'+
   '<div class="qopts" id="qopts">'+item.o.map(function(o,i){return '<button class="qopt" data-i="'+i+'">'+arEsc(o)+'</button>'}).join('')+'</div>'+
   '<div id="qres"></div></div>'+
   '<div class="small muted" style="margin:10px 2px;display:flex;justify-content:space-between"><span>'+arNum(DATA.quiz.n||bank.length)+' سؤال في البنك</span><span id="qstats">صح: '+arNum(right)+' · غلط: '+arNum(wrong)+' · النقاط: '+arNum(ptsTotal)+'</span></div>'+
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
    if(ok){right++;store.set('quizRight',right);ptsTotal+=qpts;store.set('quizPts',ptsTotal)}else{wrong++;store.set('quizWrong',wrong)}
    var s2=seen.slice(); s2.push(item.id); store.set('quizSeen',s2);
    vibrate(ok?15:30);
    document.getElementById('qres').innerHTML='<div class="qexp '+(ok?'ok':'no')+'">'+
      '<div class="qh">'+(ok?('إجابة صحيحة ✓ · +'+arNum(qpts)+' نقطة'):'إجابة غير صحيحة ✗')+'</div>'+
      (ok?'':'<div class="qright">الجواب الصح: '+arEsc(item.o[item.a])+'</div>')+
      '<div class="qe">'+arEsc(item.e)+'</div>'+
      (item.s?'<div class="qs">المصدر: '+arEsc(item.s)+'</div>':'')+
      '<button class="btn primary" id="qnext" style="margin-top:12px">سؤال جديد '+ic('chevL')+'</button></div>';
    document.getElementById('qnext').onclick=function(){render();window.scrollTo(0,0)};
    var st=document.getElementById('qstats'); if(st)st.textContent='صح: '+arNum(right)+' · غلط: '+arNum(wrong)+' · النقاط: '+arNum(ptsTotal);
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
  if(d.lat!==undefined&&d.lat!==null)h+='• إحداثيات المنبهات: '+(Math.round(d.lat*1000)/1000)+', '+(Math.round(d.lon*1000)/1000)+' · '+(d.method||'')+' · '+(d.madhab||'')+' · ما قبل الأذان '+(d.preMin)+' د<br>';
  if(d.adhan!==undefined)h+='• صوت الأذان في المنبهات: '+(d.adhan?'مفعّل':'مقفول')+(d.mute?' · مكتوم: '+d.mute:'')+'<br>';
  if(d.lastFiredOk!==undefined)h+='• محاولة تشغيل خدمة الأذان: '+(d.lastFiredOk?'نجحت':'فشلت')+' · الإشعار: '+(d.lastFiredPosted?'اتنشر':'ما اتنشرش')+'<br>';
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
     THEMES.map(function(t){return '<button class="chip'+(S.theme===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
     '<button class="btn" id="thMore" style="width:100%;margin-top:10px">'+ic('star')+' المظهر والثيمات — معاينة الثلاثة الجدد</button></div>'+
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
  $$('#methods .chip').forEach(function(b){b.onclick=function(){S.method=b.getAttribute('data-m');saveS();try{pushNative()}catch(e){};render()}});
  $$('#madhab .chip').forEach(function(b){b.onclick=function(){S.madhab=b.getAttribute('data-mad');saveS();try{pushNative()}catch(e){};render()}});
  $$('#themes .chip').forEach(function(b){b.onclick=function(){S.theme=b.getAttribute('data-t');saveS();applyTheme();render()}});
  var thm=document.getElementById('thMore');
  if(thm)thm.onclick=function(){go('#/themes')};
  $('#fsUp').onclick=function(){S.fs=Math.min(1.35,(S.fs||1)+0.08);saveS();applyFont()};
  $('#fsDown').onclick=function(){S.fs=Math.max(0.85,(S.fs||1)-0.08);saveS();applyFont()};
  $('#geo').onclick=function(){
    if(!navigator.geolocation){toast('لا يدعم تحديد الموقع');return}
    toast('جارٍ تحديد موقعك…');
    navigator.geolocation.getCurrentPosition(function(p){
      var _la=p.coords.latitude,_lo=p.coords.longitude;
      if(!isFinite(_la)||!isFinite(_lo)||(Math.abs(_la)<0.01&&Math.abs(_lo)<0.01)){toast('تعذر تحديد الموقع، اكتب اسم مدينتك');return}
      S.lat=_la;S.lon=_lo;S.city='موقعي';saveS();try{pushNative()}catch(e){};toast('تم تحديد موقعك ✓');render();
    },function(){toast('تعذر تحديد الموقع، اكتب اسم مدينتك')},{timeout:8000});
  };
  $('#city').onchange=function(e){
    var name=e.target.value.trim();
    if(!name)return;
    S.city=name;saveS();
    geocodeCity(name).then(function(r){
      if(r){S.lat=r.lat;S.lon=r.lon;saveS();try{pushNative()}catch(e){};toast('تم ضبط إحداثيات '+name);render()}
      else toast('لم أجد المدينة في مصر، استخدم زر تحديد الموقع')
    });
  };
  $('#notif').onclick=function(){S.notify=!S.notify;saveS();try{pushNative()}catch(e){};render()};
  $$('#preMinChips .chip').forEach(function(b){b.onclick=function(){
    var m=+b.getAttribute('data-pm');S.preMin=m;S.pre5=(m>0);if(m>0)S.preLast=m;saveS();try{pushNative()}catch(e){};render();
    toast(m?('سيُرسل تنبيه قبل الأذان بـ'+arNum(m)+' دقائق'):'تم إيقاف تنبيه ما قبل الأذان')}});
  $('#silentSw').onclick=function(){S.silent=!S.silent;saveS();try{pushNative()}catch(e){};render();toast(S.silent?'صامت أثناء الصلاة: مفعّل':'صامت أثناء الصلاة: متوقف')};
  $$('.switch[data-nk]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-nk');S[k]=!S[k];saveS();try{pushNative()}catch(e){};render();toast(S[k]?'تم التشغيل':'تم الإيقاف')}});
  $('#adhanSw').onclick=function(){S.adhan=!S.adhan;saveS();try{pushNative()}catch(e){};render();toast(S.adhan?'سيُشغّل الأذان عند دخول الوقت':'تم إيقاف صوت الأذان')};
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
    S.adhanSound=id;S.adhanReciter=id;saveS();try{pushNative()}catch(e){};render();toast('صوت الأذان: '+a[1])}});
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
  $('#dlAll').onclick=function(){bulkStart([QREC.indexOf(S.reciter)>=0?S.reciter:'sobhi'])};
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
  return fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=ar&countrycodes=eg&q='+encodeURIComponent(name))
    .then(function(r){return r.json()}).then(function(j){
      if(j&&j[0]){
        var la=parseFloat(j[0].lat),lo=parseFloat(j[0].lon);
        if(isFinite(la)&&isFinite(lo)&&la>=21&&la<=32.5&&lo>=24&&lo<=37)return {lat:la,lon:lo};
      }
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
  applyTheme();applyFont();buildNav();injectStyles();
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
        showPreScreen(p[1],pm);
        if(!q){say('اقتربت صلاة '+p[1]+' يا علي');sysNotify('اقتربت صلاة '+p[1],'باقي '+arNum(pm)+' دقائق')}
      }
      if(S.notify&&mins>=m2&&mins<=m2+3&&lastAlert!=='ad'+p[0]+day){
        lastAlert='ad'+p[0]+day;vibrate(300);
        toast('حان الآن وقت صلاة '+p[1]);
        if(!q){sysNotify('نُور · حان وقت الصلاة','حان الآن وقت صلاة '+p[1]+' · '+fmt12(t[p[0]]));
          if(S.adhan)playAdhan(p[1],fmt12(t[p[0]]))}
      }
      var iq=S.iqama[p[0]]||0;
      if(S.notify&&iq>0&&mins>=m2+iq&&mins<=m2+iq+2&&lastAlert!=='iq'+p[0]+day){
        lastAlert='iq'+p[0]+day;vibrate(250);
        var iqT=fmt12(t[p[0]]+iq/60);
        if(!q){sysNotify('نُور · أقيمت الصلاة','أقيمت صلاة '+p[1]+' · '+iqT);iqamaScreen(p[1],fmt12(t[p[0]]),iqT)}
      }
    });
    /* قيام الليل: التلث الأخير من الليل */
    var q2=Math.round(qiyamHours()*60);q2=((q2%1440)+1440)%1440;
    var pmq=preMin();
    if(S.notify&&pmq>0&&mins>=q2-pmq&&mins<=q2-pmq+2&&lastAlert!=='preq'+day){
      lastAlert='preq'+day;vibrate(200);
      toast('اقترب وقت قيام الليل · باقي '+arNum(pmq)+' دقائق');
      if(!q){say('اقترب وقت قيام الليل يا علي');sysNotify('اقترب وقت قيام الليل','باقي '+arNum(pmq)+' دقائق')}
    }
    if(S.notify&&mins>=q2&&mins<=q2+3&&lastAlert!=='adq'+day){
      lastAlert='adq'+day;vibrate(300);
      toast('حان وقت قيام الليل');
      if(!q){sysNotify('نُور · قيام الليل','حان الآن وقت قيام الليل · '+fmt12(qiyamHours()));
        if(S.adhan)playAdhan('قيام الليل',fmt12(qiyamHours()),'qiyam.mp3')}
    }
    /* أذكار الصباح والمساء */
    var mF=Math.round(t.fajr*60),mM=Math.round(t.maghrib*60);
    if(S.notifAm&&mins>=mF+60&&mins<=mF+63&&lastAlert!=='am'+day){
      lastAlert='am'+day;vibrate(120);
      toast('أذكار الصباح: أصبحنا وأصبح الملك لله');
      if(!q){sysNotify('أذكار الصباح','أصبحنا وأصبح الملك لله — وقت أذكار الصباح');showAdhkarScreen('morning')}
    }
    if(S.notifPm&&mins>=mM+20&&mins<=mM+23&&lastAlert!=='pm'+day){
      lastAlert='pm'+day;vibrate(120);
      toast('أذكار المساء: أمسينا وأمسى الملك لله');
      if(!q){sysNotify('أذكار المساء','أمسينا وأمسى الملك لله — وقت أذكار المساء');showAdhkarScreen('evening')}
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
        if(!q){bell();setTimeout(function(){say('تذكير السحور، باقي '+arNum(sMin)+' دقيقة على الفجر')},700)}
      }
      if(S.cannon&&mins===mMg-1&&lastAlert!=='cn'+day){
        lastAlert='cn'+day;vibrate(200);
        toast('مدفع الإفطار · باقي دقيقة على المغرب');
        if(!q){playSound(cannonFile(),.95);setTimeout(function(){say('مدفع الإفطار… اضرب')},1000)}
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
      if(!q){playBigSound('salawat.mp3',0.9)}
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
  if(!FLAGS.academy||!acData())return '';
  var pr=acAllProg();
  return '<div class="sec-t nonum">أكاديمية نُور<span><bdi>'+acCnt(pr.done,pr.total)+'</bdi> درس</span></div>'+
    '<a class="acban" href="#/academy"><span class="acban-ic">'+ic('book')+'</span>'+
      '<span class="acban-tx"><b>تعلّم دينك في ٤ مسارات</b><i>العقيدة · السيرة · الفقه · التجويد — ٣٢ درس بأسئلتها وشهادة</i>'+acBar(pr.pct)+'</span></a>';
}
/* [ACADEMY-HIDDEN] القسم مخفي بـFLAGS.academy — كوده وبياناته زي ما هما. للرجوع: خلي FLAGS.academy=true وامسح السطر اللي تحت. */
route(/^academy(\/.*)?$/,function(){go('#/noor');toast('أكاديمية نور متوقفة مؤقتًا')});
route(/^academy$/,function(v){
  if(!acData()){v.innerHTML='<div class="empty">جارٍ التحميل…</div>';return}
  var pr=acAllProg();
  v.innerHTML='<div class="sec-t">أكاديمية نُور<span><bdi>'+acCnt(pr.done,pr.total)+'</bdi> درس</span></div>'+
    '<div class="small muted" style="margin:-4px 2px 10px;line-height:1.8">٤ مسارات، ٣٢ درس، أسئلة بعد كل درس واختبار نهائي وشهادة باسمك.</div>'+
    sBox('acsq','ابحث في الدروس…','')+
    '<div id="acSearch" style="display:none"></div>'+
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
  var acFlat=[];
  acPaths().forEach(function(p){(p.lessons||[]).forEach(function(l){
    acFlat.push({t:l.title||l.id,s:p.title,sub:(l.body||[]).join(' ').slice(0,400),href:'#/academy/'+p.id+'/'+l.id});
  })});
  bindSBox('acsq',function(q){
    var box=$('#acSearch');if(!box)return;
    if(!normAr(q)){box.style.display='none';box.innerHTML='';return}
    var list=acFlat.filter(function(x){return hit(q,[x.t,x.s,x.sub])}).slice(0,50);
    box.style.display='block';
    box.innerHTML=list.length?list.map(function(x){return '<a class="item" href="'+x.href+'"><div style="flex:1;min-width:0"><div class="ttl">'+esc(x.t)+'</div><div class="sub">'+esc(x.s)+'</div></div><div class="end">'+ic('chev')+'</div></a>'}).join(''):'<div class="empty">مفيش نتيجة للبحث</div>';
  });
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

/* ---------- احسب عمرك ---------- */
route(/^age$/,function(v){
  var DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var SEAS=function(m){return m===11||m<=1?'شتاء':m<=4?'ربيع':m<=7?'صيف':'خريف'};
  var sv=store.get('ageBirth','').split('-'),cy=new Date().getFullYear();
  var sel=function(id,n,opts,cur){return '<select class="zkf" id="'+id+'" aria-label="'+n+'"><option value="">'+n+'</option>'+opts.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(cur)?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'};
  var dO=[],mO=[],yO=[],i;
  for(i=1;i<=31;i++)dO.push([i,i]);
  for(i=0;i<12;i++)mO.push([i+1,GMONTHS[i]]);
  for(i=cy;i>=cy-110;i--)yO.push([i,i]);
  v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
   '<div class="sec-t">احسب عمرك<span>بالتاريخ الميلادي</span></div>'+
   '<div class="card"><div class="small muted" style="margin-bottom:8px">تاريخ ميلادك</div>'+
   '<div style="display:grid;grid-template-columns:1fr 1.6fr 1.2fr;gap:8px">'+sel('ageD','اليوم',dO,sv[2]?+sv[2]:'')+sel('ageM','الشهر',mO,sv[1]?+sv[1]:'')+sel('ageY','السنة',yO,sv[0]?+sv[0]:'')+'</div>'+
   '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="ageGo" style="flex:1">احسب العمر</button><button class="btn" id="ageReset" style="flex:0 0 auto;background:none;border:1px solid var(--line);color:var(--txt)">إعادة تعيين</button></div></div>'+
   '<div id="ageOut"></div>';
  var timer=null;
  function hd(d){var h=hijri(d);return h}
  function calc(){
    var out=$('#ageOut'),dd=+$('#ageD').value,mm=+$('#ageM').value,yy=+$('#ageY').value;
    if(timer){clearInterval(timer);timer=null}
    if(!dd||!mm||!yy){out.innerHTML='<div class="empty">اختار اليوم والشهر والسنة</div>';return}
    var b=new Date(yy,mm-1,dd);b.setFullYear(yy);
    var now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    if(b.getMonth()!==mm-1||b.getDate()!==dd){out.innerHTML='<div class="empty">التاريخ ده مش موجود في التقويم</div>';return}
    if(b.getTime()>today.getTime()){out.innerHTML='<div class="empty">تاريخ الميلاد لازم يكون قبل النهاردة</div>';return}
    store.set('ageBirth',yy+'-'+('0'+mm).slice(-2)+'-'+('0'+dd).slice(-2));
    var y=today.getFullYear()-yy,mo=today.getMonth()-(mm-1),d=today.getDate()-dd;
    if(d<0){mo--;d+=new Date(today.getFullYear(),today.getMonth(),0).getDate()}
    if(mo<0){y--;mo+=12}
    var totalDays=Math.round((today-b)/86400000);
    var mDays=new Date(today.getFullYear(),today.getMonth()+1,0).getDate();
    function bd(yr){var x=new Date(yr,mm-1,dd);if(x.getMonth()!==mm-1)x=new Date(yr,mm-1,28);return x}
    var nb=bd(today.getFullYear());if(nb.getTime()<=today.getTime()&&!(nb.getTime()===today.getTime()))nb=bd(today.getFullYear()+1);
    var isToday=(nb.getTime()===today.getTime());
    var hb=hd(b),ht=hd(today),hy=ht.y-hb.y,hm2=ht.m-hb.m,hdd=ht.d-hb.d;
    if(hdd<0){hm2--;hdd+=30}if(hm2<0){hy--;hm2+=12}
    var F=function(n){return Math.round(n).toLocaleString('en-US')};
    var days=totalDays+0.0;
    function row(k,x,last){return '<div class="row" style="justify-content:space-between;padding:9px 0;'+(last?'':'border-bottom:1px solid var(--line)')+'"><div style="font-weight:700">'+k+'</div><div style="font-weight:800;color:var(--accent2)">'+x+'</div></div>'}
    function box(k,x){return '<div class="agebox"><b class="lat">'+x+'</b><span>'+k+'</span></div>'}
    out.innerHTML=
     '<div class="card hero grad" style="margin-top:12px"><div class="lbl">عمرك</div><div class="next lat" style="font-size:46px">'+y+'</div><div class="at">سنة</div></div>'+
     '<div class="ageg" style="margin-top:12px">'+box('سنوات',y)+box('شهور',mo)+box('أيام',d)+box('إجمالي الأيام',F(totalDays))+'</div>'+
     '<div class="card" style="margin-top:12px">'+
      row('اليوم اللي اتولدت فيه',DN[b.getDay()])+row('فصل الميلاد',SEAS(mm-1))+row('أيام الشهر الحالي','<span class="lat">'+mDays+'</span> يوم',1)+'</div>'+
     '<div class="card hero grad" style="margin-top:12px"><div class="lbl">العد التنازلي لعيد ميلادك القادم</div>'+
      '<div class="at" style="margin-top:4px;font-weight:800">'+DN[nb.getDay()]+'، '+nb.getDate()+' '+GMONTHS[nb.getMonth()]+' '+nb.getFullYear()+'</div>'+
      (isToday?'<div class="next" style="font-size:24px;margin-top:8px">النهاردة عيد ميلادك، كل سنة وأنت طيب</div>':
      '<div class="rcd" id="ageCd" data-at="'+nb.getTime()+'">'+['يوم','ساعة','دقيقة','ثانية'].map(function(l,i){return '<div class="rcd-b"><b class="lat">00</b><span>'+l+'</span></div>'}).join('')+'</div>')+'</div>'+
     '<div class="sec-t">التاريخ الهجري<span>تقريبي</span></div>'+
     '<div class="card">'+row('تاريخ ميلادك هجريًا','<span class="lat">'+hb.d+'/'+hb.m+'/'+hb.y+'</span> هـ')+row('الشهر',hb.name)+row('عمرك بالهجري','<span class="lat">'+hy+'</span> سنة و<span class="lat">'+hm2+'</span> شهر و<span class="lat">'+hdd+'</span> يوم',1)+'</div>'+
     '<div class="sec-t">بوحدات مختلفة<span>حسابات</span></div>'+
     '<div class="ageg">'+box('أسابيع',F(totalDays/7))+box('شهور',F(totalDays/30.4375))+box('ساعات',F(totalDays*24))+box('دقائق',F(totalDays*1440))+'</div>'+
     '<div class="sec-t">أرقام لطيفة<span>تقديرية</span></div>'+
     '<div class="ageg">'+box('دقات قلب (تقريبًا)',F(totalDays*1440*72))+box('أنفاس (تقريبًا)',F(totalDays*1440*16))+box('سنين نوم (تقريبًا)',(totalDays*8/24/365.25).toFixed(1))+'</div>'+
     '<div class="small muted" style="margin:8px 4px;line-height:1.8">الأرقام اللطيفة تقديرية على متوسط ٧٢ نبضة و١٦ نفس في الدقيقة و٨ ساعات نوم، مش قياس دقيق. والتاريخ الهجري من تقويم أم القرى وممكن يختلف يوم.</div>';
    var cd=$('#ageCd');
    if(cd){var bs=cd.querySelectorAll('b'),at=nb.getTime();
      var tick=function(){if(!document.getElementById('ageCd')){clearInterval(timer);return}
        var l=Math.max(0,Math.floor((at-Date.now())/1000)),p=[Math.floor(l/86400),Math.floor(l%86400/3600),Math.floor(l%3600/60),l%60];
        for(var k=0;k<4;k++){var t=String(p[k]);if(t.length<2)t='0'+t;if(bs[k].textContent!==t)bs[k].textContent=t}};
      timer=setInterval(tick,1000);tick()}
  }
  $('#ageGo').onclick=calc;
  $('#ageReset').onclick=function(){store.set('ageBirth','');$('#ageD').value='';$('#ageM').value='';$('#ageY').value='';$('#ageOut').innerHTML=''};
  if(sv[0]&&sv[1]&&sv[2])calc();
});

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
var LIBT=[['ayah','آية','آيات'],['hadith','حديث','أحاديث'],['dua','دعاء','أدعية'],['dhikr','ذكر','أذكار'],['story','قصة','قصص'],['sunnah','سنة','سنن'],['name','اسم','أسماء الله'],['fiqh','مسألة','مسائل فقهية'],['lesson','درس','دروس'],['kid','درس أطفال','دروس الأطفال'],['prophet','باب','اعرف نبيك']];
function favBtn(t,id,title,sub,href){return libBtn(t,id,title,sub,href)}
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
  return '<button type="button" class="libbtn favb'+(on?' on':'')+'" data-lib="'+t+'" data-libid="'+esc(String(id))+'" data-libt="'+esc(title||'')+'" data-libs="'+esc((sub||'').slice(0,180))+'" data-libr="'+esc(route||'')+'" aria-label="مفضلة"><span>'+(on?'★':'☆')+'</span></button>';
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
  var sp=b.querySelector('span');if(sp)sp.textContent=added?'★':'☆';
  toast(added?'اتضافت للمفضلة ✓':'اتشالت من المفضلة');
  var h=location.hash||'';
  if(h.indexOf('#/library')===0||h==='#/'||h==='')render();
});
function libHomeCard(){
  var s=libAll(),n=LIBT.reduce(function(a,t){return a+(s[t[0]]||[]).length},0);
  return '<div class="sec-t nonum">مكتبتي<span>'+(n?'<bdi>'+arNum(n)+'</bdi> محفوظ':'لسه فاضية')+'</span></div>'+
    '<a class="acban" href="#/library"><span class="acban-ic">'+ic('heart')+'</span>'+
    '<span class="acban-tx"><b>المكتبة الشخصية</b><i>آيات وأحاديث وأدعية وقصص بتحفظها ترجع لها في أي وقت</i></span></a>';
}
route(/^library$/,function(v){
  var st=libAll(),n=LIBT.reduce(function(a,t){return a+(st[t[0]]||[]).length},0);
  function rows(q){
    var any=false;
    var html=LIBT.map(function(t){
      var arr=(st[t[0]]||[]).filter(function(x){return hit(q,[x.t,x.s])});
      if(!arr.length)return '';
      any=true;
      return '<div class="sec-t">'+t[2]+'<span><bdi>'+arNum(arr.length)+'</bdi></span></div>'+
        '<div class="liblist">'+arr.map(function(x){
          return '<div class="librow"><a class="libt" href="'+(x.r||'#/')+'"><b>'+esc(x.t)+'</b>'+(x.s?'<i>'+esc(x.s)+'</i>':'')+'</a>'+
            '<button class="libbtn libdel on" data-lib="'+t[0]+'" data-libid="'+esc(String(x.id))+'" data-libt="'+esc(x.t)+'">حذف</button></div>';
        }).join('')+'</div>';
    }).join('');
    return any?html:'<div class="empty">مفيش حاجة مطابقة للبحث</div>';
  }
  v.innerHTML='<a class="back" href="#/noor">'+ic('chevL')+' نور</a>'+
    '<div class="sec-t">المفضلة<span>'+(n?'<bdi>'+arNum(n)+'</bdi> عنصر':'لسه فاضية')+'</span></div>'+
    (n?'<div class="small muted" style="margin:-4px 2px 6px;line-height:1.8">كل حاجة حفظتها بنجمة ☆ من أي قسم بتتجمع هنا.</div>'+sBox('libq','ابحث في المفضلة…','')+'<div id="libList">'+rows('')+'</div>'
      :'<div class="card" style="text-align:center;padding:30px 18px"><div style="font-size:34px">☆</div><div style="font-weight:800;margin-top:8px">لسه مفيش حاجة محفوظة</div>'+
       '<div class="small muted" style="margin-top:6px;line-height:1.9">دوس على النجمة ☆ جنب أي آية أو حديث أو دعاء أو ذكر أو قصة أو سنة أو درس، وهتلاقيها كلها هنا.</div></div>');
  if(n){bindLive('libq','libList',rows);var el=$('#libq');if(el)el.oninput=function(){$('#libList').innerHTML=rows(el.value)}}
});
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
    sBox('kdsq','ابحث في عالم الأطفال…','')+
    '<div id="kdSearch" style="display:none"></div>'+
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
  var kdFlat=[];
  secs.forEach(function(sc){(kidItems(sc,lvl)||[]).forEach(function(it,k){
    kdFlat.push({t:it.title||('درس '+arNum(k+1)),s:sc.title,sub:(it.text||'')+' '+(it.tip||''),href:'#/kids/'+sc.id});
  })});
  bindSBox('kdsq',function(q){
    var box=$('#kdSearch');if(!box)return;
    if(!normAr(q)){box.style.display='none';box.innerHTML='';return}
    var list=kdFlat.filter(function(x){return hit(q,[x.t,x.s,x.sub])}).slice(0,50);
    box.style.display='block';
    box.innerHTML=list.length?list.map(function(x){return '<a class="item" href="'+x.href+'"><div style="flex:1;min-width:0"><div class="ttl">'+esc(x.t)+'</div><div class="sub">'+esc(x.s)+'</div></div><div class="end">'+ic('chev')+'</div></a>'}).join(''):'<div class="empty">مفيش نتيجة للبحث</div>';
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

/* =============== سجل الصلوات + ختمة بخطة (v219) =============== */
var SLN=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
function slDateOf(k){var p=String(k).split('-');return new Date(+p[0],(+p[1])-1,+p[2])}
var WDN=['ح','ن','ث','ر','خ','ج','س'];
function slGap(a,b){return Math.round((slDateOf(b).getTime()-slDateOf(a).getTime())/86400000)}
function slAll(){var d=store.get('salah',null);if(!d||typeof d!=='object')d={};if(!d.days||typeof d.days!=='object')d.days={};return d}
function slSave(d){store.set('salah',d)}
function slDay(k){var d=slAll(),x=d.days[k];return (x&&typeof x==='object')?x:{}}
function slCnt(k){var x=slDay(k),c=0,i;for(i=0;i<SLN.length;i++){if(x[SLN[i][0]])c++}return c}
function slFull(k){return slCnt(k)>=5}
function slToggle(k,p){
  var d=slAll(),x=d.days[k];
  if(!x||typeof x!=='object')x={};
  if(x[p])delete x[p];else x[p]=1;
  d.days[k]=x;
  var ks=Object.keys(d.days).sort();
  while(ks.length>400){var kk=ks.shift();if(!slCnt(kk))delete d.days[kk]}
  slSave(d);
}
function slStreak(){
  var n=0,c=new Date(),guard=0;
  if(!slFull(wKey(c))&&!hyOn(wKey(c)))c.setDate(c.getDate()-1);
  while(guard<3000){
    var kk=wKey(c);
    if(hyOn(kk)){c.setDate(c.getDate()-1);guard++;continue}
    if(!slFull(kk))break;
    n++;guard++;c.setDate(c.getDate()-1);
  }
  return n;
}
function slBest(){
  var d=slAll(),ks=Object.keys(d.days).sort(),f=[],best=0,run=0,prev='',i;
  for(i=0;i<ks.length;i++){if(!hyOn(ks[i]))f.push(ks[i])}
  for(i=0;i<f.length;i++){
    if(!slFull(f[i])){run=0;prev='';continue}
    run=(prev&&slGap(prev,f[i])===1)?(run+1):1;
    if(run>best)best=run;
    prev=f[i];
  }
  return best;
}
function slWeekPct(){
  var sum=0,i,d,n=0;
  for(i=0;i<7;i++){d=new Date();d.setDate(d.getDate()-i);if(hyOn(wKey(d)))continue;n++;sum+=slCnt(wKey(d))}
  return Math.round(sum/(5*Math.max(1,n))*100);
}
function slMsg(c){
  if(c>=5)return 'خمسة من خمسة النهاردة — ربنا يتقبل.';
  if(c>=3)return 'تمام، باقي <b class="lat">'+(5-c)+'</b> وتكمّل النهاردة.';
  if(c>=1)return 'بداية حلوة، كمّل على راحتك.';
  return 'ابدأ بصلاة واحدة بس، والباقي بييجي مع الوقت.';
}
function slStyles(){
  if($('#noorsl'))return;
  var st=document.createElement('style');st.id='noorsl';
  st.textContent=
   '.sl-r{display:flex;align-items:center;gap:10px;padding:9px 2px;border-bottom:1px solid var(--line)}'+
   '.sl-r:last-child{border-bottom:0}'+
   '.sl-b{width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(var(--accent-rgb),.45);display:grid;place-items:center;color:transparent;flex:0 0 auto;background:transparent;padding:0}'+
   '.sl-b svg{width:17px;height:17px;stroke-width:2.8}'+
   '.sl-b.on{background:linear-gradient(140deg,var(--accent2),var(--accent));border-color:transparent;color:#fff;box-shadow:0 6px 16px rgba(var(--accent-rgb),.35)}'+
   '.sl-n{font-weight:800;font-size:15px}'+
   '.sl-t{margin-inline-start:auto;font-size:13px;color:var(--muted);font-weight:700}'+
   '.sl-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}'+
   '.sl-stats b{display:block;font-size:20px;font-weight:800;color:var(--accent-txt)}'+
   '.sl-stats span{font-size:11.5px;color:var(--muted);font-weight:700}'+
   '.sl-week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;direction:rtl}'+
   '.sl-day{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:7px 2px;text-align:center;color:inherit}'+
   '.sl-day b{display:block;font-size:11px;color:var(--muted);font-weight:700}'+
   '.sl-day i{display:block;font-style:normal;font-weight:800;font-size:12.5px;margin-top:2px}'+
   '.sl-day.full{background:linear-gradient(150deg,rgba(var(--accent-rgb),.26),rgba(var(--accent-rgb),.07));border-color:rgba(var(--accent-rgb),.45)}'+
   '.sl-day.full i{color:var(--accent-txt)}'+
   '.sl-bar{height:9px;border-radius:99px;background:var(--card2);overflow:hidden;margin-top:12px}'+
   '.sl-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--accent2),var(--accent));transition:width .35s}'+
   '.kh-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)}'+
   '.kh-row:last-of-type{border-bottom:0}'+
   '.kh-row b{font-size:16px;font-weight:800;color:var(--accent-txt)}';
  document.head.appendChild(st);
}
function slRows(k,big){
  var x=slDay(k),t=todayTimes(0);
  return SLN.map(function(p){
    var on=!!x[p[0]];
    return '<div class="sl-r"><button class="sl-b'+(on?' on':'')+'" data-p="'+p[0]+'" aria-label="'+p[1]+'">'+ic('check')+'</button>'+
      '<div class="sl-n">'+p[1]+'</div><div class="sl-t lat">'+hm(t[p[0]])+'</div></div>';
  }).join('');
}
function slBindRows(root,k,after){
  var btns=root.querySelectorAll('.sl-b');
  for(var i=0;i<btns.length;i++){(function(b){
    b.onclick=function(){
      slToggle(k,b.getAttribute('data-p'));
      b.classList.toggle('on');
      vibrate(12);
      if(after)after();
    };
  })(btns[i])}
}
function slStrip(){
  var out='',i,d,k,c;
  for(i=6;i>=0;i--){
    d=new Date();d.setDate(d.getDate()-i);
    k=wKey(d);c=slCnt(k);
    out+='<button class="sl-day'+(c>=5?' full':'')+'" data-k="'+k+'"><b>'+WDN[d.getDay()]+'</b><i class="lat">'+c+'/5</i></button>';
  }
  return out;
}
function slDaySheet(k){
  var d=slDateOf(k),lab=WDN[d.getDay()]+' · '+k;
  sheet('<h3>'+esc(lab)+'</h3>'+
    '<div class="small muted" style="margin-bottom:8px;line-height:1.8">علّم اللي صليته في اليوم ده.</div>'+
    slRows(k)+
    '<button class="btn primary" id="slOk" style="width:100%;margin-top:14px">تم</button>');
  slBindRows($('#sheet'),k,null);
  var ok=$('#slOk');if(ok)ok.onclick=function(){closeSheet();render()};
}
route(/^salah$/,function(v){
  slStyles();hjStyles();
  var k=wKey(),c=slCnt(k),st=slStreak(),best=slBest(),wk=slWeekPct();
  v.innerHTML=(hyOn(k)?'<div class="card hj-pause" style="margin-bottom:12px"><div style="font-weight:800">النهاردة مسجّل '+(hyType(k)==='n'?'نفاس':'حيض')+'</div><div class="small muted" style="margin-top:5px;line-height:1.85">الصلاة مرفوعة عنك في الأيام دي ومفيش قضاء، فمفيش عدّاد يتعلّم النهاردة. سلسلتك محفوظة زي ما هي.</div><a class="btn" href="#/hayd" style="display:block;text-align:center;margin-top:10px">إدارة أيام الحيض</a></div>':'')+'<div class="sec-t">سجل الصلوات<span>اليوم</span></div>'+
   '<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:4px"><div style="font-weight:800">صلوات النهاردة</div><div class="badge lat">'+c+'/5</div></div>'+
    slRows(k)+
    '<div class="small muted" style="margin-top:10px;line-height:1.8">'+slMsg(c)+'</div></div>'+
   '<div class="card" style="margin-top:12px"><div class="sl-stats">'+
     '<div><b class="lat">'+st+'</b><span>سلسلة الأيام</span></div>'+
     '<div><b class="lat">'+best+'</b><span>أحسن سلسلة</span></div>'+
     '<div><b class="lat">'+wk+'%</b><span>الأسبوع</span></div>'+
   '</div></div>'+
   '<div class="sec-t">آخر 7 أيام<span>اضغط على يوم تعدّله</span></div>'+
   '<div class="card"><div class="sl-week">'+slStrip()+'</div></div>'+
   '<div class="small muted" style="margin:12px 4px 0;line-height:1.85">السجل محفوظ على جهازك وبيشتغل من غير إنترنت. السلسلة بتحسب الأيام اللي فيها الخمس صلوات.</div>'+
   '<div style="height:14px"></div>';
  slBindRows(v,k,function(){render()});
  var days=v.querySelectorAll('.sl-day');
  for(var i=0;i<days.length;i++){(function(b){b.onclick=function(){slDaySheet(b.getAttribute('data-k'))}})(days[i])}
});
/* ---------- ختمة بخطة ---------- */
var KH_TOTAL=604;
function khGet(){
  var d=store.get('khatma',null);
  if(!d||typeof d!=='object')return null;
  if(!d.start||!(d.days>0))return null;
  if(typeof d.done!=='number'||d.done<0)d.done=0;
  if(!d.log||typeof d.log!=='object')d.log={};
  return d;
}
function khSave(d){store.set('khatma',d)}
function khState(){
  var d=khGet();if(!d)return null;
  var idx=slGap(d.start,wKey());if(!isFinite(idx)||idx<0)idx=0;idx=Math.max(0,idx-hyCount(d.start,wKey()));
  var left=d.days-idx;
  var pagesLeft=Math.max(0,KH_TOTAL-d.done);
  if(pagesLeft>0&&left<1){
    var pace=Math.max(1,Math.ceil(KH_TOTAL/d.days));
    d.days=idx+Math.max(1,Math.ceil(pagesLeft/pace));
    khSave(d);left=d.days-idx;
  }
  if(left<1)left=1;
  var target=pagesLeft>0?Math.min(pagesLeft,Math.max(1,Math.ceil(pagesLeft/left))):0;
  var tk=wKey();
  if(target>0&&(!d.tday||d.tday.k!==tk||!(d.tday.t>0))){d.tday={k:tk,t:target};khSave(d)}
  if(target>0&&d.tday&&d.tday.k===tk&&d.tday.t>0)target=d.tday.t;
  var todayDone=d.log[tk]||0;
  return {d:d,idx:idx,left:left,pagesLeft:pagesLeft,target:target,todayDone:todayDone};
}
function khEst(days){
  var per=Math.ceil(KH_TOTAL/days),juz=30/days;
  var s='حوالي <b class="lat">'+per+'</b> صفحة في اليوم';
  if(days%30===0)s+=' — يعني <b class="lat">'+(30/days)+'</b> جزء';
  return s;
}
function khSetupHtml(days){
  days=days||30;
  return '<div style="font-weight:800;font-size:16px;margin-bottom:6px">تحب تختم في كام يوم؟</div>'+
   '<div class="small muted" style="line-height:1.85">التطبيق بيقسّم لك الورد اليومي على الأيام اللي تختارها. لو فاتك يوم، الخطة بتتظبط لوحدها من غير أي لوم.</div>'+
   '<div class="chips" id="khC">'+[30,60,90].map(function(n){return '<button class="chip'+((days===n)?' on':'')+'" data-n="'+n+'"><span class="lat">'+n+'</span> يوم</button>'}).join('')+'</div>'+
   '<div class="row" style="margin-top:12px;gap:8px;align-items:center"><input id="khN" type="number" min="3" max="365" inputmode="numeric" value="'+days+'" style="flex:0 0 96px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card2);color:var(--txt);font:inherit;text-align:center"><span class="small muted" style="flex:1;line-height:1.6">يوم (أو اكتب عدد مخصص)</span></div>'+
   '<div class="small muted" id="khEst" style="margin-top:10px;line-height:1.8">'+khEst(days)+'</div>'+
   '<button class="btn primary" id="khGo" style="width:100%;margin-top:14px">ابدأ الختمة</button>';
}
function khBindSetup(root,onStart){
  var inp=root.querySelector('#khN'),est=root.querySelector('#khEst');
  var val=function(){var n=parseInt((inp&&inp.value)||'0',10);if(!isFinite(n)||n<3)n=3;if(n>365)n=365;return n};
  var repaint=function(){if(est)est.innerHTML=khEst(val())};
  var chips=root.querySelectorAll('#khC .chip');
  for(var i=0;i<chips.length;i++){(function(c){
    c.onclick=function(){
      for(var j=0;j<chips.length;j++)chips[j].classList.remove('on');
      c.classList.add('on');
      if(inp)inp.value=c.getAttribute('data-n');
      repaint();
    };
  })(chips[i])}
  if(inp)inp.oninput=repaint;
  var gob=root.querySelector('#khGo');
  if(gob)gob.onclick=function(){onStart(val())};
}
function khStart(days){
  var d=khGet();
  khSave({start:wKey(),days:days,done:d?d.done:0,log:{},tday:null,finished:false});
  closeSheet();
  toast('الخطة اتعملت ✓');
  render();
}
function khTotalCount(){var kh=store.get('khatmat',{total:0});return (kh&&kh.total)||0}
function khFinishBook(){
  var kh=store.get('khatmat',{total:0,y:{}}),hh=hijri(new Date());
  kh.total=(kh.total||0)+1;kh.y=kh.y||{};kh.y[hh.y]=(kh.y[hh.y]||0)+1;
  store.set('khatmat',kh);
  return kh.total;
}
route(/^khatma$/,function(v){
  slStyles();hjStyles();
  var st=khState();
  if(!st){
    v.innerHTML='<div class="sec-t">ختمة بخطة<span>القرآن <b class="lat">604</b> صفحة</span></div>'+
      '<div class="card">'+khSetupHtml(30)+'</div>'+
      '<div class="small muted" style="margin:12px 4px 0;line-height:1.85">الخطة محفوظة على جهازك وبتشتغل من غير إنترنت.</div>'+
      '<div style="height:14px"></div>';
    khBindSetup(v,khStart);
    return;
  }
  var d=st.d,pct=Math.round(d.done/KH_TOTAL*100);
  var cur=Math.min(KH_TOTAL,d.done+1);
  var reach=Math.min(KH_TOTAL,Math.max(0,d.done-st.todayDone)+st.target);
  var doneToday=st.target>0&&st.todayDone>=st.target;
  var fin=d.done>=KH_TOTAL;
  if(fin){
    v.innerHTML='<div class="sec-t">ختمة بخطة<span>مكتملة</span></div>'+
      '<div class="card"><div style="font-weight:800;font-size:17px;margin-bottom:6px">ما شاء الله، خلّصت الختمة</div>'+
      '<div class="small muted" style="line-height:1.9">ربنا يتقبل منك ويجعله في ميزان حسناتك. إجمالي الختمات المسجّلة في التطبيق: <b class="lat">'+khTotalCount()+'</b></div>'+
      '<button class="btn primary" id="khNew" style="width:100%;margin-top:14px">ختمة جديدة</button></div>'+
      '<div style="height:14px"></div>';
    var nb=$('#khNew');if(nb)nb.onclick=function(){sheet('<h3>ختمة جديدة</h3>'+khSetupHtml(30));khBindSetup($('#sheet'),khStart)};
    return;
  }
  v.innerHTML=(hyOn(wKey())?'<div class="card hj-pause" style="margin-bottom:12px"><div style="font-weight:800">الختمة موقوفة النهاردة</div><div class="small muted" style="margin-top:5px;line-height:1.85">أيام الحيض والنفاس مش محسوبة على خطة الختمة، فترجعي زي ما إنتِ لما تطهري.</div></div>':'')+'<div class="sec-t">ختمة بخطة<span>يوم <b class="lat">'+Math.min(d.days,st.idx+1)+'</b> من <b class="lat">'+d.days+'</b></span></div>'+
   '<div class="card">'+
     '<div class="kh-row"><span class="muted small">النهاردة المفروض توصل لصفحة</span><b class="lat">'+reach+'</b></div>'+
     '<div class="kh-row"><span class="muted small">إنت في صفحة</span><b class="lat">'+cur+'</b></div>'+
     '<div class="kh-row"><span class="muted small">ورد النهاردة</span><b class="lat">'+st.todayDone+' / '+st.target+'</b></div>'+
     '<div class="kh-row"><span class="muted small">باقي</span><b class="lat">'+st.left+' يوم</b></div>'+
     '<div class="sl-bar"><i style="width:'+pct+'%"></i></div>'+
     '<div class="row" style="justify-content:space-between;margin-top:8px"><span class="small muted">خلصت <b class="lat">'+pct+'%</b></span><span class="small muted">فاضل <b class="lat">'+st.pagesLeft+'</b> صفحة</span></div>'+
   '</div>'+
   '<div class="card" style="margin-top:12px">'+
     '<button class="btn primary" id="khDone" style="width:100%">'+(doneToday?'تم ورد النهاردة ✓':'خلصت ورد النهاردة')+'</button>'+
     '<div class="row" style="gap:8px;margin-top:8px"><button class="btn" id="khOpen" style="flex:1">افتح المصحف</button>'+
     '<button class="btn" id="khEdit" style="flex:1">تعديل الخطة</button></div>'+
     (st.todayDone>0?'<button class="btn" id="khUndo" style="width:100%;margin-top:8px">تراجع عن ورد النهاردة</button>':'')+
   '</div>'+
   '<div class="small muted" style="margin:12px 4px 0;line-height:1.85">'+(doneToday?'ورد النهاردة خلص، شوفك بكرة.':'لو فاتك يوم، الأيام الباقية بتتوزّع على اللي فاضل تلقائيًا.')+'</div>'+
   '<div style="height:14px"></div>';
  var gd=$('#khDone');
  if(gd)gd.onclick=function(){
    var s2=khState();if(!s2)return;
    var add=Math.max(0,s2.target-s2.todayDone);
    s2.d.done=Math.min(KH_TOTAL,s2.d.done+add);
    s2.d.log[wKey()]=s2.target;
    if(s2.d.done>=KH_TOTAL&&!s2.d.finished){
      s2.d.finished=true;khSave(s2.d);khFinishBook();
      vibrate(40);toast('ختمة كاملة ✓');render();return;
    }
    khSave(s2.d);vibrate(20);toast(add?'تم ✓':'ورد النهاردة مسجّل');render();
  };
  var un=$('#khUndo');
  if(un)un.onclick=function(){
    var s2=khState();if(!s2)return;
    var v2=s2.d.log[wKey()]||0;
    s2.d.done=Math.max(0,s2.d.done-v2);
    delete s2.d.log[wKey()];
    khSave(s2.d);toast('اتشال ورد النهاردة');render();
  };
  var ksh=$('#khOpen');
  if(ksh)ksh.onclick=function(){var mk=qMark();wardMeta(function(M){go('#/read/'+((mk&&mk.p)?mk.p:lastMushaf()))})};
  var ed=$('#khEdit');
  if(ed)ed.onclick=function(){
    sheet('<h3>تعديل الخطة</h3>'+khSetupHtml(d.days)+
      '<button class="btn" id="khReset" style="width:100%;margin-top:10px">مسح الخطة والبدء من جديد</button>');
    khBindSetup($('#sheet'),khStart);
    var rs=$('#khReset');
    if(rs)rs.onclick=function(){store.set('khatma',null);closeSheet();toast('اتمسحت الخطة');render()};
  };
});

/* =============== دليل الحج والعمرة + وضع الحيض (v220) =============== */
var HSRC={
'11392':['حكم قراءة القرآن ومس المصحف ودخول المسجد للحائض','https://www.dar-alifta.org/ar/fatwa/details/11392'],
'16936':['إمساك الحائض عن الطعام والشراب في نهار رمضان','https://www.dar-alifta.org/ar/fatwa/details/16936'],
'19049':['حكم قضاء المرأة الصلاة التي بدأ نزول الحيض في أول وقتها','https://www.dar-alifta.org/ar/fatwa/details/19049'],
'18375':['بيان أقل مدة النفاس وأكثرها','https://www.dar-alifta.org/ar/fatwa/details/18375'],
'17849':['حكم وضوء المستحاضة لكل صلاة','https://www.dar-alifta.org/ar/fatwa/details/17849'],
'11159':['حكم معاشرة الزوجة في فترة النفاس','https://www.dar-alifta.org/ar/fatwa/details/11159'],
'12784':['حكم أداء طواف الإفاضة وطواف العمرة للحائض','https://www.dar-alifta.org/ar/fatwa/details/12784'],
'20047':['أركان العمرة وواجباتها','https://www.dar-alifta.org/ar/fatwa/details/20047'],
'17207':['بيان أعمال الحج مرتبة بحسب الأيام','https://www.dar-alifta.org/ar/fatwa/details/17207'],
'23922':['كيفية التلبية ووقتها وفضلها','https://www.dar-alifta.org/ar/fatwa/details/23922'],
'19272':['أول صلاة تجب على المرأة بعد طهرها من الحيض','https://www.dar-alifta.org/ar/fatwa/details/19272'],
'haj':['دليل الحج (المواقيت والإحرام والطواف والسعي)','https://www.dar-alifta.org/ar/haj']
};
function hSrc(id,q){
  var s=HSRC[id];if(!s)return '';
  return '<div class="hj-src"><div class="hj-sh">دار الإفتاء المصرية · '+esc(s[0])+'</div>'+
    (q?'<div class="hj-q">«'+q+'»</div>':'')+
    '<a class="hj-sl" href="'+s[1]+'" target="_blank" rel="noopener">افتح الفتوى</a></div>';
}
function hjStyles(){
  if($('#noorhj'))return;
  var st=document.createElement('style');st.id='noorhj';
  st.textContent=
   '.hj-src{margin-top:9px;border:1px solid var(--line);border-radius:12px;padding:9px 11px;background:var(--card2)}'+
   '.hj-sh{font-size:11.5px;font-weight:800;color:var(--accent-txt);line-height:1.6}'+
   '.hj-q{font-size:12px;color:var(--muted);line-height:1.85;margin-top:5px}'+
   '.hj-sl{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:800;color:var(--accent-txt);text-decoration:underline}'+
   '.hj-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 13px;margin-top:10px}'+
   '.hj-step{display:flex;gap:9px;align-items:flex-start}'+
   '.hj-n{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:linear-gradient(140deg,var(--accent2),var(--accent));color:#fff;display:grid;place-items:center;font-size:12px;font-weight:800}'+
   '.hj-t{font-weight:800;font-size:15px;line-height:1.6}'+
   '.hj-d{font-size:13px;line-height:1.95;margin-top:4px}'+
   '.hj-tb{width:100%;border-collapse:collapse;font-size:12.5px}'+
   '.hj-tb td{padding:8px 4px;border-bottom:1px solid var(--line);vertical-align:top;line-height:1.7}'+
   '.hj-tb tr:last-child td{border-bottom:0}'+
   '.hj-tb td:first-child{font-weight:800;width:44%}'+
   '.hj-li{font-size:13px;line-height:1.95;padding-inline-start:15px;position:relative;margin-top:3px}'+
   '.hj-li:before{content:"•";position:absolute;inset-inline-start:1px;color:var(--accent-txt)}'+
   '.hj-wk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;direction:rtl}'+
   '.hy-d{background:var(--card2);border:1px solid var(--line);border-radius:11px;padding:6px 2px;text-align:center;color:inherit;font:inherit}'+
   '.hy-d b{display:block;font-size:10.5px;color:var(--muted);font-weight:700}'+
   '.hy-d i{display:block;font-style:normal;font-weight:800;font-size:12px;margin-top:2px}'+
   '.hy-d.on{background:linear-gradient(150deg,rgba(var(--accent-rgb),.3),rgba(var(--accent-rgb),.08));border-color:rgba(var(--accent-rgb),.5)}'+
   '.hy-d.on i{color:var(--accent-txt)}'+
   '.hj-pause{border:1px dashed rgba(var(--accent-rgb),.55);background:rgba(var(--accent-rgb),.07)}';
  document.head.appendChild(st);
}
/* --- أيام الحيض: تخزين ومساعدة --- */
function hyAll(){var d=store.get('hayd',null);if(!d||typeof d!=='object')d={};if(!d.days||typeof d.days!=='object')d.days={};return d}
function hySave(d){store.set('hayd',d)}
function hyOn(k){var d=hyAll(),x=d.days[k];return x==='h'||x==='n'}
function hyType(k){var d=hyAll(),x=d.days[k];return (x==='h'||x==='n')?x:''}
function hySet(k,t){var d=hyAll();if(t==='h'||t==='n')d.days[k]=t;else delete d.days[k];hySave(d)}
function hyCount(a,b){var n=0,c=slDateOf(a),e=slDateOf(b),g=0;while(c.getTime()<=e.getTime()&&g<4000){if(hyOn(wKey(c)))n++;c.setDate(c.getDate()+1);g++}return n}
/* --- أحكام الحيض والنفاس والاستحاضة --- */
var HAYD=[
{t:'الصلاة',a:'ما تصليش في أيام الحيض، ومفيش قضاء بعد الطهر. النبي ﷺ قال لعائشة رضي الله عنها: «إِذَا أَقْبَلَتِ الْحَيْضَةُ فَدَعِي الصَّلَاةَ، وَإِذَا أَدْبَرَتْ فَاغْسِلِي عَنْكِ الدَّمَ وَصَلِّي» متفق عليه.',s:'19049',
 q:'اتفق الفقهاء على أنَّ المرأة لا تَقضي الصلوات التي مرَّت عليها في وقت حيضها.'},
{t:'الصيام',a:'الصيام في نهار رمضان حرام عليكِ وأنتِ حائض، ومش صحيح، وبعد ما تطهري تقضين الأيام اللي فاتت. أما الصلاة فمش تنقضي.',s:'16936',
 q:'لا يصحّ صوم الحائض، ولا يجب عليها، ويحرُم عليها، ويجب قضاؤه.'},
{t:'قراءة القرآن ومس المصحف',a:'مسّ المصحف ممنوع عند المذاهب الأربعة. والقراءة فيها خلاف معتبر: الجمهور يمنعها، والمالكية أجازوا قراءة القليل من غير مسّ المصحف، لأنها معذورة.',s:'11392',
 q:'ولا يجوز للحائض مسُّ المصحف ولا قراءة القرآن عند الجمهور، إلا أنَّ المالكية أجازوا لها قراءة القليل من القرآن دون مسِّ المصحف.'},
{t:'دخول المسجد',a:'مش جائز تدخلي المسجد وأنتِ حائض، ولا حتى مصلى النساء، إلا لو كنتِ عابرة سبيل، يعني داخلة من باب وخارجة من باب تاني.',s:'11392',
 q:'لا يجوز للحائض دخول مصلى النساء بالمسجد لأيّ غرضٍ إلا عابرة سبيلٍ.'},
{t:'الطواف',a:'الطواف يحتاج طهارة. لو جاكِ الحيض قبل طواف العمرة أو الإفاضة: تستني الطهر، أو تاخدي دواء يوقف الدم بما يسع الطواف، وتغتسلي وتطوفي. ولو مش ممكن تنتظري، الفتوى تجيز الطواف مع التحفظ من تلويث الحرم، ويستحب لها بدنة أو شاة إن قدرت.',s:'12784',
 q:'إذا حاضت المرأة قبل طواف العمرة أو الإفاضة فإن لها أن تتحين وقت انقطاع دمها خلال الحيض، أو تأخذ دواءً يمنع نزول الدم بما يسع زمن الطواف، ثم تغتسل وتطوف في فترة النقاء، ولا شيء عليها.'},
{t:'الجماع',a:'حرام في الحيض والنفاس عليكِ وعلى زوجك لحد ما تطهري.',s:'11159',
 q:'يحرم على الرجل جماع زوجته في الحيض أو النفاس، ويحرم عليها أن تطاوعه في ذلك.'}
];
var HAYD_TYPES=[
{t:'الحيض',d:'دم طبيعي يخرج من الرحم في أوقات معلومة بعد البلوغ، من غير ولادة. في أيامه تسقط الصلاة والصيام، ويتحقق الطهر بالاغتسال.',s:'19272',
 q:'دم جِبِلَّةٍ -أي: خِلْقَةٍ وطبيعة- تقتضيه الطباع السليمة، يخرج مِن أقصى رحم المرأة بعد بلوغها على سبيل الصحة، مِن غير الولادة، في أوقات معلومة.'},
{t:'النفاس',d:'الدم اللي بعد الولادة. أكثره 40 يوم، ولو زاد على عادتها أو على الأربعين فهو استحاضة، وبعد الأربعين تغتسل وترجع للعبادة.',s:'18375',
 q:'النفاس: هو الدم الخارج عقيب الولادة ... فإنها تُردُّ إلى أكثر النفاس وهو أربعون يومًا؛ فيكون نفاسها قدر الأربعين يومًا، وما زاد عليها فهو استحاضة.'},
{t:'الاستحاضة',d:'دم بيجي في غير أيام الحيض والنفاس. ما تتركش الصلاة ولا الصيام، وتتوضأ لوقت كل فريضة (والمفتى به إن وضوء واحد يكفيها لكل الفروض).',s:'17849',
 q:'الاستحاضة هي: دم ينزل على المرأة في غير أيَّام الحيض أو النفاس ... ويجب على المستحاضة أداء العبادات كغيرها من الأصحَّاء.'}
];
/* --- خطوات العمرة --- */
var UMRAH=[
{n:1,t:'الإحرام من الميقات',d:'تغتسل، وتلبس ثياب الإحرام (الرجل: إزار ورداء بغير مخيط ويكشف رأسه، وتفاصيل لباس المرأة في شاشة «قبل ما تسافر»)، وتنوي العمرة من الميقات اللي هتعدّي عليه. الإحرام ركن، من غيره مفيش عمرة.',s:'20047',
 q:'أركان العمرة هي: الإحرام، والطواف بالبيت، والسعي بين الصفا والمروة، والحلق، أو التقصير عملًا برأي الشافعية.'},
{n:2,t:'التلبية',d:'ردّد التلبية من الإحرام لحد ما تبدأ الطواف: «لبَّيكَ اللهمَّ لبَّيكَ، لبَّيكَ لا شريكَ لك لبَّيكَ، إنَّ الحمدَ والنِّعمةَ لك والمُلْك، لا شريكَ لك».',s:'23922',
 q:'وصيغتها: "لبَّيكَ اللهمَّ لبَّيكَ، لبَّيكَ لا شريكَ لك لبَّيكَ، إنَّ الحمدَ والنِّعمةَ لك والمُلْك، لا شريكَ لك" ... وينتهي وقتها بالشُّروعِ في أيِّ عملٍ مِن أعمال التَّحلُّل.'},
{n:3,t:'الطواف بالبيت',d:'سبعة أشواط حول الكعبة، تبدأ من الحجر الأسود والكعبة على يسارك، وتكون طاهرًا من الحدث. تقول عند ابتداء الطواف: «بِسمِ اللهِ واللهُ أكْبَرُ، اللَّهُمَّ إيمَانًا بِكَ، وَتَصدِيقًا بِكِتابِكَ».',s:'haj',
 q:'ويشترط في الطواف: الطّهارة من الحدث ... ويبدأ بالطواف من الحجر الأسود، وأن يكون البيت الحرام عن يسار الطائف ... سبعة أشواط كاملة.'},
{n:4,t:'السعي بين الصفا والمروة',d:'سبعة أشواط تبدأ من الصفا وتنتهي عند المروة، وبعد الطواف. تقول في ذهابك ورجوعك: «رَبّ اغْفِرْ وَارْحَمْ وَتجاوَزْ عَمَّا تَعْلَمُ إنَّكَ أنْتَ الأعَزُّ الأكْرَمُ».',s:'haj',
 q:'السعي بين الصفا والمروة سبعة أشواط؛ تبدأ من الصفا، وتختم بالمروة، ويتشرط في السعي أن يكون بعد طواف.'},
{n:5,t:'الحلق أو التقصير',d:'احلق شعرك أو قصّر منه، وبكده تتحلل من إحرام العمرة. والحلق أفضل من التقصير، والمرأة تقص من شعرها قدر أنملة الإصبع.',s:'20047',
 q:'وواجباتها: الإحرام بها من الميقات المكاني، وعدم التلبس بمحظورٍ من محظورات الإحرام، والحلق أو التقصير عملًا برأي الجمهور.',s2:'17207',
 q2:'والحلق أفضل من التقصير ... والمرأة تقص من شعرها قدر أنملة الإصبع.'}
];
/* --- مناسك الحج يوم بيوم --- */
var HAJJ=[
{n:1,t:'الإحرام ويوم التروية (8 ذي الحجة)',d:'تغتسل وتلبس إحرامك، ولو كنت متمتعًا تحرم بالحج، وتكثر من التلبية. وتذهب لمنى وتصلي بها الظهر والعصر والمغرب والعشاء والفجر (تقصر الرباعية من غير جمع). والمبيت بمنى في اليوم ده سنة.',s:'17207',
 q:'أعمال الحج تبدأ من يوم التروية، وهو اليوم الثامن من ذي الحجة ... ويُسْتَحَبُّ للذاهب إلى منى الاغتسال، ثم يلبس ملابس الإحرام ... والذهاب إلى منى والمبيت بها في هذا اليوم سنة.'},
{n:2,t:'يوم عرفة (9 ذي الحجة)',d:'الوقوف بعرفة ركن الحج الأعظم، من زوال الشمس لحد غروبها، وتكثر فيه من الذكر والدعاء مستقبلًا القبلة. ولو أدركت عرفة أي جزء من ليلة 10 قبل الفجر صح وقوفك. والوقوف مش محتاج طهارة.',s:'17207',
 q:'الحجّ عرفة، بل هو ركن الحج الأعظم، ولا يصحّ الحجّ بدونه ... والوقوف بعرفة مُمْتَدٌّ إلى طلوع الفجر من يوم العاشر ... ولا يُشْتَرَطُ للوقوف الطهارة.'},
{n:3,t:'المبيت بمزدلفة (ليلة 10)',d:'بعد الغروب تروح مزدلفة، وتصلي بها المغرب والعشاء والفجر، وتدعو وتذكر لحد قرب طلوع الشمس. ويجوز الدفع بعد منتصف الليل، وخاصة للضعيف اللي مش يقدر يزاحم الناس.',s:'17207',
 q:'ثم يذهب الحاجّ بعد الغروب إلى مزدلفة، ومن السنة أن يصلي بها المغرب والعشاء والفجر ... لكنهم رخصوا في الدفع بعد منتصف الليل.'},
{n:4,t:'يوم النحر (10): الرمي والهدي والحلق',d:'ترمي جمرة العقبة (أقرب جمرة لمكة) بسبع حصيات متعاقبات، وتكبر مع كل حصاة. ثم تذبح الهدي لو كنت متمتعًا أو قارنًا. ثم تحلق أو تقصر.',s:'17207',
 q:'فترمي فيها بسبع حصيات متعاقبات؛ أي: لا تَرْمِهَا دفعة واحدة، ويُسَنُّ التكبير مع كل حصاة ... ويذبح الحاجّ هديه، وهو واجب على القارن والمتمتع.'},
{n:5,t:'طواف الإفاضة والسعي',d:'تنزل مكة وتطوف طواف الإفاضة سبعة أشواط، ويشترط له الطهارة، ثم تسعى بين الصفا والمروة سبعة أشواط للمتمتع. وبالرمي والحلق والطواف: لو عملت اتنين منهم بقيت محلًا تحللًا أصغر (يحل كل شيء إلا النساء)، وبالتالت تحلل أكبر.',s:'17207',
 q:'ويشترط له الطهارة؛ لأنَّه بمنزلة الصلاة ... والركن لا يُجْزِئُ عنه البدل ... ورمي الجمرة والحلق أو التقصير والطواف، هذه الثلاث إذا فعل المُحْرِمُ منها اثنين كان مُتَحَلِّلًا تَحَلُّلًا أصغر.'},
{n:6,t:'أيام التشريق (11 و12 و13)',d:'ترمي الجمرات الثلاث كل يوم، كل جمرة بسبع حصيات متعاقبات، تبدأ بالأولى (أبعدهم عن مكة) وتدعو بعد الأولى والوسطى. والرمي يجوز قبل الزوال وبعده. والمبيت بمنى سنة عند جمهور الفقهاء مش واجب.',s:'17207',
 q:'والمطلوب فعله أيام منى هو رمي الجمرات الثلاث، كل واحدة بسبع حصيات متعاقبات ... ويجوز رمي الجمرات قبل الزوال وبعده.'},
{n:7,t:'طواف الوداع',d:'قبل ما تسافر، آخر عهدك بالبيت طواف الوداع، وهو واجب على اللي مش من أهل مكة.',s:'haj',
 q:'وطواف الوداع: وهو الطواف الواجب على الآفاقي -أي الذي ليس من أهل مكّة-، قبل خروجه من الحرم إلى الديار، ويكون ذلك آخر عهده بالبيت.'}
];
/* --- قبل ما تسافر --- */
var MIQAT=[
['ذو الحُليفة (أبيار علي)','أهل المدينة ومَن جاء مِن قِبَلِها'],
['الجُحفة (رابغ)','أهل مصر والمغرب ومَن جاء مِن قِبَلِها'],
['يَلَمْلَم (السعدية)','أهل اليمن ومَن جاء مِن قِبَلِها'],
['قرن المنازل (السيل الكبير)','أهل نجد ومَن جاء مِن قِبَلِها'],
['ذات عِرق (الضريبة)','أهل العراق وخرسان ومَن وراءهم']
];
var MAHZURAT=[
'لبس المخيط المحيط للرجل، وستر الرأس للرجل',
'تغطية الوجه للمرأة إلا ما يحتاج إليه لستر الرأس',
'حلق الشعر أو دهنه',
'استعمال الطيب في الثوب أو البدن',
'تقليم الأظافر',
'قتل الصيد',
'عقد النكاح لنفسه أو لغيره',
'مقدمات الجماع من اللمس والتقبيل بشهوة'
];
/* --- شاشات الحج والعمرة --- */
function hjStep(x){
  return '<div class="hj-card"><div class="hj-step"><div class="hj-n lat">'+x.n+'</div><div style="flex:1;min-width:0"><div class="hj-t">'+x.t+'</div><div class="hj-d">'+x.d+'</div></div></div>'+
    hSrc(x.s,x.q)+(x.s2?hSrc(x.s2,x.q2):'')+'</div>';
}
route(/^hajj$/,function(v){
  hjStyles();
  v.innerHTML='<div class="sec-t">الحج والعمرة<span>دليل مختصر بمصادره</span></div>'+
   '<div class="tiles two"><a class="tile" href="#/hajj/umrah">'+ic('mosque')+'<span>خطوات العمرة</span></a><a class="tile" href="#/hajj/manasik">'+ic('moon')+'<span>مناسك الحج</span></a></div>'+
   '<a class="btn" href="#/hajj/before" style="display:block;text-align:center;margin-top:12px">قبل ما تسافر: المواقيت والإحرام ومحظوراته</a>'+
   '<div class="small muted" style="margin:14px 4px 0;line-height:1.9">كل حكم هنا جنبه مصدره مكتوب: دار الإفتاء المصرية مع مقتطف من نص الفتوى. ولو حكم مش لاقي له مصدر واضح، مش هتلاقيه هنا، ارجع لأهل العلم.</div>'+
   '<div style="height:14px"></div>';
});
route(/^hajj\/umrah$/,function(v){
  hjStyles();
  v.innerHTML='<div class="sec-t">خطوات العمرة<span>بالترتيب</span></div>'+UMRAH.map(hjStep).join('')+
   '<div style="height:14px"></div>';
});
route(/^hajj\/manasik$/,function(v){
  hjStyles();
  v.innerHTML='<div class="sec-t">مناسك الحج<span>يوم بيوم</span></div>'+HAJJ.map(hjStep).join('')+
   '<div style="height:14px"></div>';
});
route(/^hajj\/before$/,function(v){
  hjStyles();
  v.innerHTML='<div class="sec-t">قبل ما تسافر<span>مواقيت ولباس ومحظورات</span></div>'+
   '<div class="hj-card"><div class="hj-t">المواقيت المكانية</div>'+
    '<div class="small muted" style="margin:5px 0 6px;line-height:1.8">أهل مكة يحرمون منها، وغيرهم من المواقيت دي.</div>'+
    '<table class="hj-tb">'+MIQAT.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table>'+
    hSrc('haj','الجٌحفة: المعروف الآن بــ(رابغ) ميقات مصر والمغرب ومَن جاء مِن قِبَلِها.')+'</div>'+
   '<div class="hj-card"><div class="hj-t">لباس الإحرام</div>'+
    '<div class="hj-li">الرجل: إزار ورداء بغير مخيط، ويكشف رأسه.</div>'+
    '<div class="hj-li">المرأة: ملابسها العادية، ومحظور عليها تغطية الوجه في الإحرام.</div>'+
    hSrc('haj','تجرد الذَّكَر من كل الثياب المخيطة المحيطة ... وكشف الرأس للذَّكَر.')+hSrc('haj','تغطية الوجه أو جزء منه بالنسبة للمرأة، إلا ما يحتاج إليه لستر الرأس.')+'</div>'+
   '<div class="hj-card"><div class="hj-t">محظورات الإحرام</div>'+
    MAHZURAT.map(function(x){return '<div class="hj-li">'+x+'</div>'}).join('')+
    hSrc('haj','ومن فعل أي محرم منها وجبت عليه الفدية إن كان عَامِدًا بالإجماع، وإن كان نَاسِيًا فلا فدية على المفتى به.')+'</div>'+
   '<div style="height:14px"></div>';
});
/* --- شاشة الحيض --- */
function hyStrip(){
  var out='',i,d,t,x;
  for(i=13;i>=0;i--){
    d=new Date();d.setDate(d.getDate()-i);t=wKey(d);x=hyType(t);
    out+='<button class="hy-d'+(x?' on':'')+'" data-k="'+t+'"><b>'+WDN[d.getDay()]+'</b><i class="lat">'+(x==='h'?'ح':(x==='n'?'ن':d.getDate()))+'</i></button>';
  }
  return out;
}
route(/^hayd$/,function(v){
  hjStyles();
  var k=wKey(),on=hyOn(k),tp=hyType(k);
  v.innerHTML='<div class="sec-t">أحكام الحيض<span>ووضع يوقف العدّاد</span></div>'+
   '<div class="hj-card'+(on?' hj-pause':'')+'">'+
    '<div class="hj-t">'+(on?(tp==='n'?'مسجّل النهاردة: نفاس':'مسجّل النهاردة: حيض'):'النهاردة مش مسجّل')+'</div>'+
    '<div class="small muted" style="margin-top:5px;line-height:1.85">'+(on?'الصلاة والختمة موقوفين النهاردة، والسلسلة محفوظة زي ما هي.':'لو الأيام دي حيض أو نفاس، سجّليها عشان عدّاد الصلاة وعدّاد الختمة يقفوا من غير ما السلسلة تتكسر.')+'</div>'+
    '<div class="row" style="gap:8px;margin-top:10px"><button class="btn primary" id="hyH" style="flex:1">حيض</button><button class="btn" id="hyN" style="flex:1">نفاس</button>'+(on?'<button class="btn" id="hyC" style="flex:1">امسحي</button>':'')+'</div>'+
   '</div>'+
   '<div class="sec-t">آخر 14 يوم<span>الضغط بيدوّر: حيض ثم نفاس ثم مسح</span></div>'+
   '<div class="card"><div class="hj-wk">'+hyStrip()+'</div></div>'+
   '<div class="sec-t">أحكام تهمك<span>كل حكم بمصدره</span></div>'+
   HAYD.map(function(x){return '<div class="hj-card"><div class="hj-t">'+x.t+'</div><div class="hj-d">'+x.a+'</div>'+hSrc(x.s,x.q)+'</div>'}).join('')+
   '<div class="sec-t">الفرق بين الثلاثة<span>في سطرين</span></div>'+
   HAYD_TYPES.map(function(x){return '<div class="hj-card"><div class="hj-t">'+x.t+'</div><div class="hj-d">'+x.d+'</div>'+hSrc(x.s,x.q)+'</div>'}).join('')+
   '<div class="small muted" style="margin:12px 4px 0;line-height:1.9">الوضع بيوقف عدّاد الصلاة وعدّاد الختمة على أيام الحيض والنفاس بس. الاستحاضة مش بتوقفهم، لأن العبادة واجبة فيها.</div>'+
   '<div style="height:14px"></div>';
  var b=$('#hyH');if(b)b.onclick=function(){hySet(k,'h');toast('مسجّل: حيض');render()};
  b=$('#hyN');if(b)b.onclick=function(){hySet(k,'n');toast('مسجّل: نفاس');render()};
  b=$('#hyC');if(b)b.onclick=function(){hySet(k,'');toast('اتشال');render()};
  var ds=v.querySelectorAll('.hy-d');
  for(var i=0;i<ds.length;i++){(function(btn){btn.onclick=function(){
    var kk=btn.getAttribute('data-k'),ty=hyType(kk);
    hySet(kk,ty===''?'h':(ty==='h'?'n':''));
    render();
  }})(ds[i])}
});


/* ---------- بيانات فقه البنات ---------- */
var GF_COUNT=28;
var GF_SRC={"20041":["حد البلوغ والسن التي يجب فيها الصوم","7942","https://www.dar-alifta.org/ar/fatwa/details/20041"],"15883":["علامات البلوغ","5165","https://www.dar-alifta.org/ar/fatwa/details/15883"],"20062":["حكم الصيام لمن جاءها الحيض في سن صغيرة وأمها تمنعها من الصيام","7947","https://www.dar-alifta.org/ar/fatwa/details/20062"],"16070":["وقت بلوغ سن الرشد","5302","https://www.dar-alifta.org/ar/fatwa/details/16070"],"18375":["بيان أقل مدة النفاس وأكثرها","7261","https://www.dar-alifta.org/ar/fatwa/details/18375"],"17849":["حكم وضوء المستحاضة لكل صلاة","7136","https://www.dar-alifta.org/ar/fatwa/details/17849"],"21956":["الأحكام المترتبة على عودة الدم بعد انقطاع الحيض","8664","https://www.dar-alifta.org/ar/fatwa/details/21956"],"19276":["حكم الصلاة للمرأة عند زيادة مدة حيضها عن عادتها الشهرية","7857","https://www.dar-alifta.org/ar/fatwa/details/19276"],"18403":["بيان أقل مدة الحيض وأكثرها","7060","https://www.dar-alifta.org/ar/fatwa/details/18403"],"11158":["حكم قراءة الحائض للقرآن","323","https://www.dar-alifta.org/ar/fatwa/details/11158"],"11599":["حكم مس المصحف للحائض","2198","https://www.dar-alifta.org/ar/fatwa/details/11599"],"11398":["دخول الحائض المسجد أو ملحقاته لطلب العلم","418","https://www.dar-alifta.org/ar/fatwa/details/11398"],"22454":["حكم قراءة المرأة الحائض للقرآن من الهاتف أو المصحف الرقمي","8853","https://www.dar-alifta.org/ar/fatwa/details/22454"],"16956":["حكم حضور الحائض صلاة العيد وسجود الشكر وقراءة الأذكار والقرآن ولمس المصحف","5986","https://www.dar-alifta.org/ar/fatwa/details/16956"],"16407":["التطهر من الجنابة والتطهر من العادة الشهرية للنساء","5779","https://www.dar-alifta.org/ar/fatwa/details/16407"],"16339":["الاكتفاء بالاغتسال عن الوضوء","5655","https://www.dar-alifta.org/ar/fatwa/details/16339"],"11191":["غسل الشق الأيمن قبل الشق الأيسر في الغسل","352","https://www.dar-alifta.org/ar/fatwa/details/11191"],"17950":["مدى اشتراط النية عند الاغتسال من الجنابة","7194","https://www.dar-alifta.org/ar/fatwa/details/17950"],"22028":["حكم النية عند الاغتسال من الجنابة","8721","https://www.dar-alifta.org/ar/fatwa/details/22028"],"16128":["حكم اغتسال المرأة من الجنابة إذا نزل عليها الحيض","5438","https://www.dar-alifta.org/ar/fatwa/details/16128"],"19049":["حكم قضاء المرأة الصلاة التي بدأ نزول الحيض في أول وقتها","7711","https://www.dar-alifta.org/ar/fatwa/details/19049"],"11101":["كيفية قضاء ما فات من صيام رمضان بسبب الحيض","225","https://www.dar-alifta.org/ar/fatwa/details/11101"],"16936":["إمساك الحائض عن الطعام والشراب في نهار رمضان","6338","https://www.dar-alifta.org/ar/fatwa/details/16936"],"20048":["حكم صيام من أخذت دواء لمنع الحيض","8021","https://www.dar-alifta.org/ar/fatwa/details/20048"],"18376":["حكم صيام من انقطع حيضها قبل الفجر واغتسلت بعد الفجر","6380","https://www.dar-alifta.org/ar/fatwa/details/18376"],"19272":["أول صلاة تجب على المرأة بعد طهرها من الحيض وبيان أقل ما تدرك به الصلاة","7751","https://www.dar-alifta.org/ar/fatwa/details/19272"],"16828":["قراءة المرأة المستحاضة للقرآن","6290","https://www.dar-alifta.org/ar/fatwa/details/16828"],"15593":["سن اليأس لحساب عدة الطلاق","4948","https://www.dar-alifta.org/ar/fatwa/details/15593"],"19064":["حد سن اليأس وكيفية احتساب عدة المرأة الآيسة","7221","https://www.dar-alifta.org/ar/fatwa/details/19064"],"21869":["حكم الدم النازل على المرأة الكبيرة بعد انقطاع الحيض عنها","8620","https://www.dar-alifta.org/ar/fatwa/details/21869"],"17322":["ضابط ثياب المرأة وحدود عورتها","6592","https://www.dar-alifta.org/ar/fatwa/details/17322"],"14980":["إظهار المرأة لعينيها وخديها","4727","https://www.dar-alifta.org/ar/fatwa/details/14980"],"16406":["صفة الزّيّ الشرعيّ للمرأة المسلمة","5747","https://www.dar-alifta.org/ar/fatwa/details/16406"],"11702":["الزينة التي يجوز للنساء إظهارها","2203","https://www.dar-alifta.org/ar/fatwa/details/11702"],"16857":["حكم خروج المرأة إلى المسجد متعطرة","5886","https://www.dar-alifta.org/ar/fatwa/details/16857"],"14042":["حديث المغيبة وحكم الاختلاط","4151","https://www.dar-alifta.org/ar/fatwa/details/14042"],"11963":["حكم عمل النساء مع الرجال في مكان واحد","867","https://www.dar-alifta.org/ar/fatwa/details/11963"],"12922":["حكم اجتماع الرجال والنساء في مكان واحد","3447","https://www.dar-alifta.org/ar/fatwa/details/12922"],"13100":["حكم تدريس الرجل للنساء","3532","https://www.dar-alifta.org/ar/fatwa/details/13100"],"12526":["حكم مصافحة الرجل للمرأة باليد، والنظر إلى وجهها","2287","https://www.dar-alifta.org/ar/fatwa/details/12526"],"12920":["حكم تعليق صورة بغير حجاب","3445","https://www.dar-alifta.org/ar/fatwa/details/12920"],"14722":["حكم التصوير الفوتوغرافي","4539","https://www.dar-alifta.org/ar/fatwa/details/14722"],"13714":["حكم استخدام الوجوه التعبيرية في المحادثات الإلكترونية","4010","https://www.dar-alifta.org/ar/fatwa/details/13714"],"16186":["حكم نشر الأشخاص تفاصيل حياتهم الخاصة على مواقع التواصل","5432","https://www.dar-alifta.org/ar/fatwa/details/16186"],"24475":["حكم انتهاك الحياة الخاصة للآخرين والتشهير بهم","9052","https://www.dar-alifta.org/ar/fatwa/details/24475"],"22524":["حكم عمل مقاطع فيديو للروتين اليومي ونشرها على مواقع التواصل الاجتماعي","8846","https://www.dar-alifta.org/ar/fatwa/details/22524"],"18329":["التحذير من تصوير الأفعال الفاضحة ونشرها على منصات التواصل الاجتماعي","7438","https://www.dar-alifta.org/ar/fatwa/details/18329"],"22044":["حكم نشر ومشاركة \"البلوجر\" للمقاطع غير الأخلاقية","8730","https://www.dar-alifta.org/ar/fatwa/details/22044"],"13506":["حكم التحرش الجنسي","3988","https://www.dar-alifta.org/ar/fatwa/details/13506"],"13974":["حكم التحرش الجنسي بالأطفال","4123","https://www.dar-alifta.org/ar/fatwa/details/13974"],"17796":["التحذير من جريمة التحرش وانتهاك خصوصيات الآخرين","6847","https://www.dar-alifta.org/ar/fatwa/details/17796"],"15391":["تبرير التحرش بملابس المرأة","4160","https://www.dar-alifta.org/ar/fatwa/details/15391"],"17921":["إكرام الإسلام للمرأة والنهي عن التعرض لها بالإيذاء","7203","https://www.dar-alifta.org/ar/fatwa/details/17921"],"11182":["هل الحب حرام؟","342","https://www.dar-alifta.org/ar/fatwa/details/11182"],"12853":["حكم الحب العفيف","2996","https://www.dar-alifta.org/ar/fatwa/details/12853"],"16045":["حكم العلاقة بين الجنسين من غير زواج","5308","https://www.dar-alifta.org/ar/fatwa/details/16045"],"11180":["التعرف بين الشاب والفتاة قبل التقدم للخطبة","340","https://www.dar-alifta.org/ar/fatwa/details/11180"],"20908":["حدود التعامل بين الرجل والمرأة وضوابطه","8393","https://www.dar-alifta.org/ar/fatwa/details/20908"],"11181":["الكلام بين المخطوبين","341","https://www.dar-alifta.org/ar/fatwa/details/11181"],"16044":["الفرق بين الخطبة والزواج","5350","https://www.dar-alifta.org/ar/fatwa/details/16044"],"17099":["حدود التعامل بين الخاطب والمخطوبة","6476","https://www.dar-alifta.org/ar/fatwa/details/17099"],"19203":["حدود التعارف بين الرجل والمرأة قبل الخِطبة والضوابط الشرعية لذلك","7780","https://www.dar-alifta.org/ar/fatwa/details/19203"],"17806":["التحذير من الشك الزائد وسوء الظن بين المخطوبين","7112","https://www.dar-alifta.org/ar/fatwa/details/17806"],"16565":["ضوابط النفقة الواجبة للزوجة على زوجها","5933","https://www.dar-alifta.org/ar/fatwa/details/16565"],"11452":["حكم طاعة الزوجة لزوجها في تصرفاتها المالية وفي تحديد من يدخل بيته","532","https://www.dar-alifta.org/ar/fatwa/details/11452"],"16091":["أحقية الزوجة لمؤخر الصداق والجهاز","5360","https://www.dar-alifta.org/ar/fatwa/details/16091"],"19083":["حكم منع الزوج زوجته من زيارة أهلها وضوابط تنظيم الزيارة","7750","https://www.dar-alifta.org/ar/fatwa/details/19083"],"18095":["مشاورة الزوجة ومعنى قوامة الرجال على النساء","7359","https://www.dar-alifta.org/ar/fatwa/details/18095"],"11472":["بيان بعض حقوق الزوج على زوجته","566","https://www.dar-alifta.org/ar/fatwa/details/11472"],"18547":["حث الشرع الشريف على حسن المعاملة بين الزوجين","7613","https://www.dar-alifta.org/ar/fatwa/details/18547"],"12054":["معاشرة الزوجة لزوجها لا ‏تبطل حكم النفقة","2674","https://www.dar-alifta.org/ar/fatwa/details/12054"],"17626":["ضابط نشوز الزوجة وحقوقها عند الطلاق","6682","https://www.dar-alifta.org/ar/fatwa/details/17626"],"15912":["حكم إفطار رمضان للحامل والمرضع","4790","https://www.dar-alifta.org/ar/fatwa/details/15912"],"14367":["حكم صيام المرأة الحامل","4308","https://www.dar-alifta.org/ar/fatwa/details/14367"],"13103":["فدية الحامل إذا أفطرت في رمضان","3554","https://www.dar-alifta.org/ar/fatwa/details/13103"],"15926":["حكم إفطار رمضان للمرضع","4796","https://www.dar-alifta.org/ar/fatwa/details/15926"],"16900":["الواجب على المرأة إذا أفطرت بسبب وضع الحمل","6362","https://www.dar-alifta.org/ar/fatwa/details/16900"],"13303":["حكم إجهاض الجنين لخطورة الحمل على صحة الأم","2899","https://www.dar-alifta.org/ar/fatwa/details/13303"],"12790":["حكم إجهاض الجنين في الشهر السادس بناء على تقرير طبي","2448","https://www.dar-alifta.org/ar/fatwa/details/12790"],"14885":["أسباب مشروعية العدة","4662","https://www.dar-alifta.org/ar/fatwa/details/14885"],"22190":["وقت انتهاء عدة المطلقة","8791","https://www.dar-alifta.org/ar/fatwa/details/22190"],"14733":["بداية احتساب عدة المطلقة","4576","https://www.dar-alifta.org/ar/fatwa/details/14733"],"12737":["عدة الطلاق بعد الدخول لمن يأتيها الحيض","2443","https://www.dar-alifta.org/ar/fatwa/details/12737"],"16279":["عدة المطلقة التي ترى الحيض","5586","https://www.dar-alifta.org/ar/fatwa/details/16279"],"20141":["حكم طلاق الزوجة أثناء الحمل","8234","https://www.dar-alifta.org/ar/fatwa/details/20141"],"22191":["عدة المرأة التي توفي عنها زوجها","8790","https://www.dar-alifta.org/ar/fatwa/details/22191"],"19310":["عدة المطلقة التي استؤصل رحمها","7886","https://www.dar-alifta.org/ar/fatwa/details/19310"],"14430":["حكم صلة الرحم إذا كانت أخلاقهم سيئة","4375","https://www.dar-alifta.org/ar/fatwa/details/14430"],"16738":["وجوب بر الوالدين في الإسلام","6165","https://www.dar-alifta.org/ar/fatwa/details/16738"],"15820":["بر الوالدين بعد الموت","5281","https://www.dar-alifta.org/ar/fatwa/details/15820"],"15290":["الرد على دعوى عدم المساواة بين الرجل والمرأة في الميراث","4919","https://www.dar-alifta.org/ar/fatwa/details/15290"],"16973":["الفرق بين التصرف حال الحياة وبين الميراث ومدى موافقته للشريعة والقانون","6239","https://www.dar-alifta.org/ar/fatwa/details/16973"],"14829":["التسوية بين الذكر والأنثى في الميراث","4633","https://www.dar-alifta.org/ar/fatwa/details/14829"],"15248":["حكم عمل المرأة وأثره في الميراث","4921","https://www.dar-alifta.org/ar/fatwa/details/15248"],"16741":["حكم عمل المرأة في الشريعة الإسلامية","6163","https://www.dar-alifta.org/ar/fatwa/details/16741"],"11833":["حكم مشاركة المرأة في العمل السياسي والاجتماعي","2445","https://www.dar-alifta.org/ar/fatwa/details/11833"],"16512":["حكم عمل المرأة","5924","https://www.dar-alifta.org/ar/fatwa/details/16512"],"19044":["حث الشرع على تعليم البنات والترغيب فيه","7728","https://www.dar-alifta.org/ar/fatwa/details/19044"],"12463":["حكم اشتراط الزوجة إكمال تعليمها والعمل بعد الزواج","3192","https://www.dar-alifta.org/ar/fatwa/details/12463"],"17339":["الحث على تعليم البنات والإحسان إليهن","6707","https://www.dar-alifta.org/ar/fatwa/details/17339"],"11755":["حكم سفر المرأة دون محرم","2064","https://www.dar-alifta.org/ar/fatwa/details/11755"],"17708":["حكم سفر المرأة بدون محرم إذا أمنت الطريق","7030","https://www.dar-alifta.org/ar/fatwa/details/17708"],"16369":["حكم سفر المرأة للعمل بدون محرم","5691","https://www.dar-alifta.org/ar/fatwa/details/16369"],"13870":["سفر المرأة لمنحة علمية بدون محرم","3766","https://www.dar-alifta.org/ar/fatwa/details/13870"],"11367":["حكم سفر المرأة لأداء العمرة والحج بدون محرم","384","https://www.dar-alifta.org/ar/fatwa/details/11367"],"12507":["حكم سفر المرأة بدون محرم لأداء فريضة الحج","2410","https://www.dar-alifta.org/ar/fatwa/details/12507"],"12556":["حكم منع الرجال قضاءً من الطلاق وتعدد الزوجات","2885","https://www.dar-alifta.org/ar/fatwa/details/12556"],"14192":["العدل بين الزوجة المسلمة والكتابية","4228","https://www.dar-alifta.org/ar/fatwa/details/14192"],"17844":["المقاصد الشرعية من الزواج ووسائل حفظها","7124","https://www.dar-alifta.org/ar/fatwa/details/17844"],"20181":["الرد على دعوى جواز جمع المرأة بين أكثر من زوج","8236","https://www.dar-alifta.org/ar/fatwa/details/20181"],"17380":["حكم ختان الإناث والمساعدة على فعله","6711","https://www.dar-alifta.org/ar/fatwa/details/17380"],"14888":["ختان الإناث","4678","https://www.dar-alifta.org/ar/fatwa/details/14888"],"17529":["حكم إقدام أولياء الأمور على ختان بناتهم","6845","https://www.dar-alifta.org/ar/fatwa/details/17529"],"19719":["توجيه التعارض بين تحريم ختان الإناث وما ورد من أحاديث في ذلك","8056","https://www.dar-alifta.org/ar/fatwa/details/19719"],"16487":["حكم ختان الإناث في الشريعة الإسلامية","5832","https://www.dar-alifta.org/ar/fatwa/details/16487"],"19810":["بيان حقيقة الإسلام والإيمان والفرق بينهما","8098","https://www.dar-alifta.org/ar/fatwa/details/19810"],"11603":["المطلوب من الإنسان حتى يكون مؤمنًا","543","https://www.dar-alifta.org/ar/fatwa/details/11603"],"16394":["حكم اقتصار المسلم على الصلاة والزكاة من أركان الإسلام","5723","https://www.dar-alifta.org/ar/fatwa/details/16394"],"14738":["الإيمان بالغيبيات","3083","https://www.dar-alifta.org/ar/fatwa/details/14738"],"18651":["المبادرة بالتوبة من الذنوب والمعاصي","7608","https://www.dar-alifta.org/ar/fatwa/details/18651"],"11450":["شروط التوبة في حق من ارتكب الكبائر","530","https://www.dar-alifta.org/ar/fatwa/details/11450"],"16426":["توبة مَنْ فعل معصية وهو صغير","5667","https://www.dar-alifta.org/ar/fatwa/details/16426"],"18485":["كيفية التوبة من الغيبة","7580","https://www.dar-alifta.org/ar/fatwa/details/18485"],"17162":["كيفية التوبة من تتبع عورات الناس","6534","https://www.dar-alifta.org/ar/fatwa/details/17162"],"18316":["معنى حديث «والذي نفسي بيده لو لم تذنبوا»، ونفي تحريضه على فعل الذنوب","7460","https://www.dar-alifta.org/ar/fatwa/details/18316"],"16373":["قبول توبة من وقع في الفاحشة عدة مرات","5716","https://www.dar-alifta.org/ar/fatwa/details/16373"],"19052":["ما ورد في فضل الدعاء في السنة النبوية","7735","https://www.dar-alifta.org/ar/fatwa/details/19052"],"20371":["حكم ختم الصلاة بالذكر بعدها","8284","https://www.dar-alifta.org/ar/fatwa/details/20371"],"17192":["بيان أهمية الذكر والدعاء في رفع البلاء وكشف الضر","6543","https://www.dar-alifta.org/ar/fatwa/details/17192"],"20149":["وقت أذكار الصباح والمساء","8227","https://www.dar-alifta.org/ar/fatwa/details/20149"],"20060":["حكم التذكير يوميًّا ببعض الأذكار الشرعية على مواقع التواصل الاجتماعي","8213","https://www.dar-alifta.org/ar/fatwa/details/20060"],"21858":["بيان شروط الاستطاعة في الحج بالنسبة للنساء","8502","https://www.dar-alifta.org/ar/fatwa/details/21858"],"12603":["حكم حج المرأة بدون محرم","3261","https://www.dar-alifta.org/ar/fatwa/details/12603"],"19261":["بيان صفة إحرام الرجل والمرأة","7797","https://www.dar-alifta.org/ar/fatwa/details/19261"],"20753":["حكم العمرة للمرأة إذا فاجأها دم الحيض","8354","https://www.dar-alifta.org/ar/fatwa/details/20753"],"18910":["حكم الوقوف بعرفة للحائض والجنب","7703","https://www.dar-alifta.org/ar/fatwa/details/18910"],"11602":["الواجب على المرأة إذا احتلمت","2197","https://www.dar-alifta.org/ar/fatwa/details/11602"],"16949":["حكم صيام من احتلم في نهار رمضان","6385","https://www.dar-alifta.org/ar/fatwa/details/16949"],"13520":["حكم الماء النازل من المرأة بسبب تحرك الشهوة","3974","https://www.dar-alifta.org/ar/fatwa/details/13520"],"12014":["حكم الاستمناء باليد وكيفية التغلب عليه","1998","https://www.dar-alifta.org/ar/fatwa/details/12014"],"12467":["التفرقة بين المني والمذي والودي","3158","https://www.dar-alifta.org/ar/fatwa/details/12467"],"14316":["رطوبات الفرج والطهارة منها","4006","https://www.dar-alifta.org/ar/fatwa/details/14316"],"12401":["حكم الشك في صحة الوضوء والصلاة","2307","https://www.dar-alifta.org/ar/fatwa/details/12401"],"16014":["علاج الشك المستمر في الوضوء والصلاة","5338","https://www.dar-alifta.org/ar/fatwa/details/16014"],"18025":["المراد بالاعتداء في الطهارة وبيان معنى الحديث الوارد في التحذير من ذلك","7297","https://www.dar-alifta.org/ar/fatwa/details/18025"],"17962":["حكم عمل زفة لإثبات العذرية وأثرها على عقد النكاح","7258","https://www.dar-alifta.org/ar/fatwa/details/17962"],"11103":["الدخول على الزوجة بدون فض غشاء البكارة","232","https://www.dar-alifta.org/ar/fatwa/details/11103"],"14845":["حدود التعامل بين الزوجين قبل الزفاف وخلع الفتاة حجابها أمام خطيبها وزوج عمتها","4603","https://www.dar-alifta.org/ar/fatwa/details/14845"],"14280":["تجسس الخاطب على مخطوبته","4293","https://www.dar-alifta.org/ar/fatwa/details/14280"],"12903":["حكم كشف المرأة عند طبيب أمراض النساء والتوليد","3398","https://www.dar-alifta.org/ar/fatwa/details/12903"],"16018":["حكم الولادة عند طبيب رجل","5303","https://www.dar-alifta.org/ar/fatwa/details/16018"],"12314":["حكم الصلاة والصوم عند نزول نزيف أسود قبل ميعاد الدورة الشهرية","3244","https://www.dar-alifta.org/ar/fatwa/details/12314"],"12443":["حكم استعمال وسائل منع الحمل","2708","https://www.dar-alifta.org/ar/fatwa/details/12443"],"12880":["حكم استعمال وسائل تنظيم الحمل","3435","https://www.dar-alifta.org/ar/fatwa/details/12880"],"11890":["الوضوء مع وجود طلاء الأظافر أو المكياج","1916","https://www.dar-alifta.org/ar/fatwa/details/11890"],"20751":["حكم الاستنجاء عند الوضوء","8355","https://www.dar-alifta.org/ar/fatwa/details/20751"],"17193":["حكم تهذيب المرأة لحاجبيها وعلاقته بالنمص المنهي عنه شرعا","5676","https://www.dar-alifta.org/ar/fatwa/details/17193"],"19292":["الحث على الصبر على البلاء وإن طال وقته","7896","https://www.dar-alifta.org/ar/fatwa/details/19292"],"19333":["الفرق بين ابتلاء الرضا وابتلاء الغضب وعلامة كلٍّ منهما","7895","https://www.dar-alifta.org/ar/fatwa/details/19333"],"13993":["دخول الصالحين في البلاء العام","4067","https://www.dar-alifta.org/ar/fatwa/details/13993"],"19291":["معنى حديث: «إِنَّ اللَّهَ تَعَالَى إِذَا أَحَبَّ عَبْدًا ابْتَلَاهُ» والفرق بين ابتلاء الرضا وابتلاء الغضب","7863","https://www.dar-alifta.org/ar/fatwa/details/19291"],"15747":["أخلاقيات التعامل في الأزمات","5193","https://www.dar-alifta.org/ar/fatwa/details/15747"],"19282":["تكريم الإسلام للمرأة وبيان مكانتها","7861","https://www.dar-alifta.org/ar/fatwa/details/19282"],"14776":["حق المساواة في الإنسانية بين الرجل والمرأة","4617","https://www.dar-alifta.org/ar/fatwa/details/14776"]};
var GF={"bulugh":{"t":"سن البلوغ وعلاماته","s":"امتى أبقى مكلّفة؟ وإيه اللي بيتغيّر؟","items":[{"h":"إمتى بكون بلغت؟","a":"البلوغ بيبدأ بواحدة من علامات: الحيض، أو الحمل، أو نزول المني (الاحتلام)، أو نبات شعر العانة الخشن، أو إتمام خمسة عشر سنة قمرية لو مظهرش أي علامة قبل كده. أول ما تظهر علامة واحدة من دول، تبدأ الأحكام تتعلّق بكِ.","src":"20041","q":"البلوغ المعتبر للتكليف شرعًا يُعرف بعلامات، منها: الاحتلام، أو نبات شعر العانة الخشن، أو الحيض، أو الحمل، أو ببلوغ سِن خمس عشرة سَنَةً -على المختار للفتوى- إذا لَم يَظهر شيءٌ مِن العلامات السابقة.","sec":"العلامات"},{"h":"الحيض لوحده علامة بلوغ؟","a":"أيوه. أول حيضة معناها إنك بلغتِ، حتى لو سنّك أصغر من خمسة عشر سنة.","src":"15883","q":"بلوغ الأنثى يكون بالاحتلام والحيض والحبل، ومن حيث إن الصبية المذكورة بالسؤال حاضت وتكرر حملها، فهي بالغة في نظر الشريعة الإسلامية.","sec":"العلامات"},{"h":"إيه اللي بيتغيّر بعد البلوغ؟","a":"الصلاة والصيام بيبقوا واجبين عليكِ زيك زي أي مسلم بالغ، والحيض له أحكامه اللي بتخفّف عنكِ. ولو فاتك صيام، بتقضيه بعدين.","src":"20041","q":"ومِن ثَمَّ يصير بالغًا مكلَّفًا يجب عليه الصوم، ذكرًا كان أو أنثى ما دام عاقلًا.","sec":"بعد البلوغ"},{"h":"أمي بتمنعني أصوم وأنا صغيرة؟","a":"أول ما تحيضي تبقى مكلَّفة، والصيام يجب عليك، وما ينفعش حد يمنعك من غير عذر شرعي أو رخصة.","src":"20062","q":"مَن تأكد بلوغُها المحيضَ تَصير مكلَّفةً شرعًا، ويجب عليها تبعًا لهذا التكليف أن تصوم شهر رمضان ... فيَحرُم منعُ البنت المذكورة مِن الصيام لغير علةٍ أو رخصةٍ تُبيح الفطر ما دامت قد بَلَغَت المحيضَ.","sec":"بعد البلوغ"},{"h":"إمتى أبقى «رشيدة» في مالي؟","a":"الرشد مش مربوط بسن معيّن: لو بلغتِ شرعًا وكانت مصلحة لمالك وحسنة التصرف، تبقى كاملة الأهلية.","src":"16070","q":"إذا كان الولد -ذكرًا كان أو أنثى- قد بلغ البلوغ الشرعي؛، سواء كان ذلك بظهور علامات البلوغ المعروفة شرعًا عليه، أو بالسن، وكان مصلحًا لماله حسن التصرف فيه؛ كان رشيدًا كامل الأهلية بدون تقيد بسن مخصوص","sec":"بعد البلوغ"}]},"hayd":{"t":"الحيض والاستحاضة والنفاس","s":"الفرق بينهم وحكم كل واحد","items":[{"h":"دم النفاس: قد إيه؟","a":"أكتر النفاس أربعين يوم. لو الدم كمّل بعد الأربعين ومالكيش عادة معروفة، فهو استحاضة: تغتسلي وتصلّي وتصومي عادي. ولو عندك عادة معروفة أقل من الأربعين، بترجعي لعادتك والزيادة استحاضة.","src":"18375","q":"أما إذا لم تكن لها عادة معروفة؛ فَإنها تُردُّ إلى أكثر النفاس وهو أربعون يومًا؛ فيكون نفاسها قدر الأربعين يومًا، وما زاد عليها فهو استحاضة، وتغتسل بعد مرور الأربعين يومًا.","sec":"النفاس والاستحاضة"},{"h":"الاستحاضة: الصلاة مش بتسقط","a":"المستحاضة تصلّي عادي. والمفتى به إن وضوء واحد يكفيها لكل الصلوات، بشرط إن الدم ما يكونش انقطع وقت طويل، وما ينتقضش الوضوء بحدث تاني. والأفضل إنها تتوضّي لكل فريضة بعد ما يدخل وقتها.","src":"17849","q":"وما عليه الفتوى: أنَّ المستحاضة تتوضَّأ وضوءًا واحدًا، ولها أن تصلِّي بهذا الوضوء ما شاءت من الفرائض أو النوافل، شريطة ألَّا يكون انقطاع الدم عنها أكثر، وألَّا يُنْتَقض هذا الوضوء بحَدَثٍ آخر؛ ولكن يُستحبُّ لها الوضوء لكل فريضة -بعد دخول وقتها- خروجًا مِن خلاف مَن أوجبه.","sec":"النفاس والاستحاضة"},{"h":"الدم رجع بعد ما وقف كام يوم؟","a":"لو رجع في خلال العشرة أيام، بيتحسب حيض، فترجعي توقفي الصلاة والصيام. إلا لو الدكتور قال إن السبب طبي ومالوش علاقة بالحيض، فساعتها استحاضة.","src":"21956","q":"الدم النازل في اليوم التاسع والعاشر بعد انقطاع ثلاثة أيام من آخر يوم من أيام عادة المرأة يُعَدُّ حيضًا ما لم يجاوز العشرة الأيام بلياليها التي هي أكثر مدة الحيض.","sec":"النفاس والاستحاضة"},{"h":"لو الحيض زاد عن عادتك؟","a":"لو الدم كمّل بعد عادتك لحد عشرة أيام، الزيادة بتتحسب حيض. ولو جاوز العشرة، بترجعي لعادتك والزيادة استحاضة، وتقضي الصلوات اللي سبتيها في أيام الزيادة.","src":"19276","q":"وإذا لم ينقطع الدم الخارج من رحم المرأة بعد مضي عَشرة أيام من حيضها -وهي أكثر مدة الحيض-، وكان للمرأة عادةٌ معروفةٌ دون العَشرة، فإنها تُرَدُّ إلى أيام عادتها، فيكون حيضُها أيامَ عادتها، وما زاد عليها إلى ما فوق العَشرة فهو استحاضة.","sec":"الدم إمتى يبقى حيض"},{"h":"إيه أقل وأكتر مدة الحيض؟","a":"الحيض أقلّه ٣ أيام بلياليها، وأكتره ١٠ أيام، وبين الحيض والحيض لازم يعدّي ١٥ يوم طهر. اللي أقل من ٣ أيام أو أكتر من ١٠ بيبقى استحاضة، ولو عندك عادة معروفة بترجعي ليها.","src":"18403","q":"فإنَّه دم حيض إن كان لثلاثة أيام بلياليها أو أكثر ما دام لم يجاوز العشرة أيام ولم يكن لها عادة، فإذا نقص عن ثلاثة أيام بلياليها: فهو استحاضة، وإذا جاوز عشرة أيام؛ فإن كانت لها عادة معروفة دون العشرة: فتُرَدُّ إلى عادتها","sec":"الدم إمتى يبقى حيض"},{"h":"أقرأ قرآن وأنا حائض؟","a":"الأصل إن الحائض ما تقرأش القرآن باللسان. والفتوى استثنت حالات: لو قصدك ذكر أو دعاء، أو القراءة على سبيل التعليم، وكمان بعض العلماء أجازوا لو خايفة تنسي اللي حافظاه — من غير ما تلمس المصحف إلا بحائل.","src":"11158","q":"لا يجوز للمرأة الحائض أن تقرأ القرآن؛ لحديث الترمذي: «لا تَقْرَأ الْحَائِضُ وَلَا الْجُنُبُ شيئًا مِنَ الْقُرْآنِ»، ويُستثنى من ذلك إن قَصدَت الذكرَ والدعاءَ، أو كان ذلك منها على سبيل التعليم، واستثنى بعضُ العلماء إن خافت نسيانَ ما تحفظه من القرآن؛ فلها حينئذٍ أن تقرأه من غير أن تمسَّه إلا بحائل.","sec":"القرآن والمسجد"},{"h":"ألمس المصحف؟","a":"لا، طول ما أنتِ في الحدث. وتقدري تحطي المصحف في كيس أو علبة وتلمسيهم عادي. ولو في ضرورة حقيقية زي خوف حريق أو غرق، فالحكم بيختلف.","src":"11599","q":"يحرم عليها مس المصحف إلا لضرورة؛ كأن تخاف حرقًا أو غرقًا. نعم، يجوز أن تمس المصحف بحائل منفصل عنه؛ ككيس وصندوق ونحوه.","sec":"القرآن والمسجد"},{"h":"أدخل المسجد أو قاعة الدرس؟","a":"المكث في المسجد نفسه ممنوع على الحائض، حتى لو عشان درس علم أو تحفيظ. أما لو القاعة ملحقة بالمسجد ومش من جواه، فتقدر تدخلها.","src":"11398","q":"لا يجوز للحائض المكثُ في المسجد ولو بغرض سماع دروس العلم أو حفظ القرآن؛ لقوله صلى الله عليه وآله وسلم: « لا أُحِلُّ الْمَسْجِدَ لِحَائِضٍ وَلا جُنُبٍ » رواه أبو داود وغيره، فإن كان المكان الذي تُلقى فيه دروسُ العلم مُلحقًا بالمسجد وليس مِنه فإنَّ للحائضِ حينئذٍ أن تدخله.","sec":"القرآن والمسجد"},{"h":"أقرأ من الموبايل؟","a":"النظر بالعين للآية من غير نطق ومن غير لمس للمصحف، الفتوى أجازته. ولو محتاجة تقرأ بصوتك للحفظ أو للتعليم، فيه رخصة على قدر الحاجة.","src":"22454","q":"يجوز للمرأة الحائض قراءة القرآن الكريم بمجرد النظر بالعين إلى المصحف الشريف أو إلى شاشة الهاتف أو المصحف الإلكتروني، وإجراء الكلمات على القلب دون نطق باللسان، ودون مس للمصحف","sec":"القرآن والمسجد"},{"h":"صلاة العيد وأنا حائض؟","a":"تخرجي وتشهدي دعاء المسلمين معاهم، بس من غير ما تصلي، واقعدي برة لو الصلاة جوه المسجد.","src":"16956","q":"يُستَحَبُّ للمرأة أن تذهب إلى صلاة العيد؛ لتشهد دعاء المسلمين، وتَعُمَّها الرحمة، وتنال جوائز الله تعالى معهم، ولكن دون أن تصلي، وعليها أن تجلس خارج المسجد إذا كانت الصلاة فيه.","sec":"العبادات في الحيض"}],"link":["hayd","صفحة أحكام الحيض الكاملة"]},"ghusl":{"t":"الغسل والطهارة","s":"إزاي تغتسلي صح","items":[{"h":"الغسل من الحيض زي الغسل من الجنابة؟","a":"أيوه، الطريقة واحدة: تعميم الجسم كله بالماء، مع النية.","src":"16407","q":"التطهر من الجنابة مثل التطهر من العادة الشهرية: تعميم للبدن بالماء مع النية.","sec":"صفة الغسل"},{"h":"أغتسل وأتوضّأ تاني؟","a":"لو نيتك في الغسل رفع الحدث الأكبر (جنابة أو حيض أو نفاس)، الغسل بيكفي عن الوضوء. لكن لو الغسل للنظافة بس، لازم تنوي الوضوء معاه.","src":"16339","q":"نعم؛ يجوز الاكتفاء بالاغتسال عن الوضوء، وذلك إذا كان بنية رفع الحدث الأكبر وهو الجنابة، وكذا الحيض والنفاس للنساء؛ لأن رفع الحدث الأكبر يشمل رفع الحدث الأصغر.","sec":"صفة الغسل"},{"h":"أبدأ بالشق الأيمن؟","a":"ده سنة مش شرط. لو بدأتِ بغيره غسلك صحيح، بس الأيمن الأول أفضل وأكتر ثواب.","src":"11191","q":"هذا سنَّة وليس واجبًا ولا شرطًا في صحة الغسل ، بمعنى أن تركه لا يبطل الغسل ولا يفسده، ولكن فعله أفضل وأثوب.","sec":"صفة الغسل"},{"h":"النية شرط في الغسل؟","a":"المفتى به إن النية فرض، لأن الغسل عبادة، والعبادة مش بتصح من غير نية.","src":"17950","q":"والمختار للفتوى: أنَّ النية من فرائض الغُسْل، كما هو مذهب الجمهور؛ إذ الاغتسال من الجنابة عبادة، والعبادة لا تؤدَّى ولا يعتدُّ بها شرعًا إلَّا بالنية.","sec":"النية"},{"h":"نسيت أنوي قبل ما أغتسل؟","a":"لو اغتسلتِ عشان تصلي أو تقرأي قرآن أو تتطهري، النية حاصلة حتى لو ما نطقتيش بيها. أما اللي بتغتسل للتبرد بس، من غير قصد الطهارة، ما يرفعش الحدث.","src":"22028","q":"إن اغتسل الشاب المذكور مستحضرًا بقلبه نية الغسل و رفع الحدث أو الطهارة من الجنابة -سواء تلفظ بها بلسانه أو لا-، فحينئذ يصح غسله إذا توافر معه إيصال الماء لجميع الجسد.","sec":"النية"},{"h":"جاني الحيض وأنا على جنابة، أغتسل إمتى؟","a":"بتستني لحد ما الحيض يخلص، وبعدها غسل واحد ينوي بيه الحيض والجنابة مع بعض.","src":"16128","q":"لا يجب على المرأة الغسل إذا نزل عليها الحيض وهي على جنابة إلا بعد انتهاءِ الحيض بانقطاعِهِ... ويكفيها حينئذٍ غسل واحد تنوي به التطهر من الحيض والجنابة معًا أو من أحدهما.","sec":"حالات متفرقة"}]},"salat-hayd":{"t":"الصلاة والصيام في الحيض","s":"إيه اللي يتقضى وإيه اللي لا","items":[{"h":"هل أقضي الصلاة اللي فاتت في الحيض؟","a":"لا، الصلاة مش بتتقضى في الحيض. وده تخفيف من ربنا، مش تقصير منك.","src":"19049","q":"المختار للفتوى: أنَّه لا يجب على المرأة التي فاجأها الحيض بعد دخول وقت إحدى الصلوات المفروضة بزمنٍ يسيرٍ أن تقضي تلك الصلاة التي أصابها الحيض في أثناء وقتها، بل تَسقط عنها هذه الصلاة حينئذٍ.","sec":"القضاء"},{"h":"والصيام؟","a":"الصيام بيتقضى. الأيام اللي فطرتيها في رمضان بسبب الحيض لازم تصوميها بعد الطهر، وينفع تفرّقيها على أيام.","src":"11101","q":"يجب قضاء ما فات من صيام رمضان بسبب الحيض وعلى السائلة قضاء هذه الأيام، ولا مانع من تفريقها على النحو المذكور.","sec":"القضاء"},{"h":"أمسك عن الأكل في رمضان وأنا حائض؟","a":"مش مطلوب منك تصومي، والصيام في الحيض مش صحيح. لو مسكتِ من غير نية صيام فمفيش حرمة، لكن مش محتاجة تعملي كده، وعليكِ القضاء بعد الطهر.","src":"16936","q":"يحرُمُ شرعًا على الحائض الصيام في نهار رمضان، ومحلُّ الحرمة هو أن تقصدَ الإمساك بنية الصيام، أما إذا لم تتناول مفطرًا، ولم تنو الصيام فلا حرمة عليها، مع وجوب قضاء ما عليها من صيام بعد طهرها.","sec":"الصيام في رمضان"},{"h":"آخد دواء يمنع الحيض عشان أصوم رمضان كله؟","a":"يجوز ما دام مفيش ضرر عليكِ، وصيامك يبقى صحيح. لكن تسيبيها على طبيعتها أفضل وأولى.","src":"20048","q":"تناول المرأة دواءً يقطع دم الحيض عنها في وقت معيَّن، أو يؤخِّره -أمرٌ مشروعٌ ما لم يكن به ضررٌ عليها، فإنْ فَعَلَت وتَنَاوَلَت الدواءَ في رمضان لتتمكن مِن صومه كاملًا وانقطع الدم عنها، فإنه يُحكم لها بالطهارة، ويترتب على ذلك الحكم بصحة صومها شرعًا.","sec":"الصيام في رمضان"},{"h":"انقطع الدم قبل الفجر واغتسلت بعد الفجر، صومي صحيح؟","a":"أيوه. لو الدم وقف بالليل ونويتِ الصيام، صومك صحيح حتى لو الاغتسال اتأخر لبعد الفجر. الغسل واجب، بس مش شرط لصحة الصوم.","src":"18376","q":"ما دام دمُ الحيض قد انقطع ... ونَوَت الصيام من الليل؛ فإنَّ صومها صحيحٌ شرعًا وإن لم تغتسل إلا بعد الفجر؛ لأن الاغتسال مِن الحيض وإن كان واجبًا إلا أنه ليس شرطًا لصحة الصوم.","sec":"الصيام في رمضان"},{"h":"طهرت قبل ما الوقت يخلص، أصلي؟","a":"لو فضل من الوقت ما يكفي للغسل وتكبيرة الإحرام، صلّي. لو أقل من كده، مش لازم.","src":"19272","q":"يجب على المرأة أن تؤدي الصلاةَ الحاضرة التي طَهُرَت مِنَ الحيض في وقتها إذا كان الوقت المتبقي لخروج وقت هذه الصلاة يَتَّسَعُ للاغْتِسَالَ مِنَ الحيض وأداء تكبيرة الإحرام، أما إذا كان المتبقي مِن وقت الصلاة حتى يَخْرُجَ أقلَّ مِن ذلك فليس عليها أداؤها.","sec":"الطهر في آخر الوقت"},{"h":"وأنا مستحاضة، أصلي وأقرأ؟","a":"الاستحاضة مش حيض. بتتوضئي لكل صلاة وتصلي وتصومي وتقرأي القرآن وتلمسي المصحف بعد الوضوء، ومفيش عليك أحكام الحائض.","src":"16828","q":"الاستحاضة حالة ينزل فيها الدم على المرأة في غير وقت عادتها الشهرية، وهي حدث أصغر، ولا يثبت للمستحاضة شيء من أحكام الحائض. وقد أجمع الفقهاء على جواز قراءتها للقرآن، وأنَّها إذا توضأت جاز لها أن تمسَّ المصحف.","sec":"الطهر في آخر الوقت"}]},"yaas":{"t":"سن اليأس وانقطاع الحيض","s":"لما الحيض يقف","items":[{"h":"إمتى تعتبر المرأة آيسة؟","a":"سن اليأس خمسة وخمسين سنة هجري عند الجمهور، وعليه الفتوى، بشرط إن الدم يكون انقطع عنها ستة شهور.","src":"15593","q":"المنصوص عليه شرعًا أن سن الإياس خمس وخمسون سنة عند الجمهور وعليه الفتوى، لكنه يشترط للحكم بالإياس في هذه المدة أن ينقطع عنها الدم مدة طويلة وهي ستة أشهر في الأصح.","sec":"إمتى تبقى آيسة"},{"h":"عدة الآيسة قد إيه؟","a":"ثلاثة شهور قمرية. والحنفية بيحددوا سن اليأس بخمسة وخمسين سنة هجرية، بشرط إن الدم يكون انقطع ستة شهور.","src":"19064","q":"سن اليأس عند السادة الحنفية خمس وخمسون سنة بالتقويم الهجري، بشرط انقطاع الدم عن المرأة مدة ستة أشهر، وعدتها تكون ثلاثة أشهر قمرية كاملة","sec":"إمتى تبقى آيسة"},{"h":"الدم رجع بعد سنة انقطاع؟","a":"لو رجع بنفس صفات الحيض واستمر على عادتك، بيتحسب حيض ولو سنّك كبير، إلا لو أهل الطب قالوا السبب طبي ومالوش علاقة بالحيض.","src":"21869","q":"الدم النازل بالسائلة التي تجاوز عمرها السادسة والخمسين بعد عام من انقطاع الحيض عنها، واستمراره لخمسة أيام على العادة المعروفة لديها: حيض، ما لم يقرر أهل التخصص من الأطباء خلاف ذلك.","sec":"الدم بعد الانقطاع"}]},"hijab":{"t":"الحجاب والزينة والعطر","s":"إيه اللي يتغطى وإيه اللي عادي","items":[{"h":"إيه اللي لازم يتغطى؟","a":"الرأس والرقبة والصدر، وباقي الجسم كله، والثوب يكون ساتر وواسع. الوجه والكفين الفتوى ما أوجبتش تغطيتهم.","src":"17322","q":"فمن الواجب على المرأة والفتاة المسلمة أن تستُرَ رأسَهَا ورقبتها وصدرها، وأن يكون ثوبها ساترًا لجميع جسدها","sec":"إيه اللي يتغطى"},{"h":"ووشي وعيني وخدي؟","a":"الوجه مش عورة عند دار الإفتاء، فكشف الوجه والعينين والخدين مافيهوش إثم. والمطلوب هو الاحتشام في اللبس والزينة.","src":"14980","q":"لا مانع شرعًا من ذلك، بل لو أظهرت سائر الوجه لم يكن عليها إثم ولا مخالفة؛ لأن وجه المرأة ليس بعورة فلا يجب عليها ستره.","sec":"إيه اللي يتغطى"},{"h":"إيه صفة الزي الشرعي؟","a":"أي زي ما يوصفش مفاتن الجسم وما يشفّش، ويستر الجسم كله ما عدا الوجه والكفين. والألوان عادي، بشرط ما تكونش ملفتة أو مغرية.","src":"16406","q":"الزِّيُّ الشرعي المطلوب من المرأة المسلمة هو كل زِيٍّ لا يصف مفاتن الجسد ولا يشف عما تحته، ويستر الجسم كله ما عدا الوجه والكفين، وكذا القدمين عند بعض الفقهاء، ولا مانع كذلك أن تلبس المرأة الملابس الملونة بشرط ألا تكون مُلفتة للنظر أو مثيرة للفتنة.","sec":"صفة الزي"},{"h":"إيه الزينة اللي ممكن تظهر؟","a":"الزينة الظاهرة اللي فسّرها جمهور الصحابة بالوجه والكفين.","src":"11702","q":"وقد فسرها جمهور الصحابة رضي الله عنهم بأنها الوجه والكفان، وهذا دليل على أن كشف الوجه والكفين جائز للمرأة المسلمة.","sec":"الزينة والعطر"},{"h":"العطر قبل ما أخرج؟","a":"يجوز بشرط أمان الفتنة. اللي ممنوع هو العطر النفّاذ الزايد اللي تقصدي بيه لفت النظر. ولو خرجتِ بالعطر وصلّيتِ، صلاتك صحيحة لكن ناقصة الأجر.","src":"16857","q":"يجوز للمرأة وضع العطر عند ذهابها للمسجد بشرط أمن الفتنة... فإن ذلك حرام، سواء فعلت ذلك بالعطر أو بغيره من وسائل الزينة التي تلفت الأنظار... أنَّ صلاتها صحيحة، لكنها غير كاملة الأجر.","sec":"الزينة والعطر"}]},"nazar":{"t":"النظرة والخلوة والاختلاط","s":"الحدود في التعامل اليومي","items":[{"h":"ضابط النظرة؟","a":"غض البصر عن النظر بشهوة، للراجل والست. النظرة العادية في التعامل مش جريمة، اللي ممنوع هو الإمعان بشهوة.","src":"14042","q":"غض البصر عن إمعان النظر بشهوة؛ سواء من قِبَل الرجل أو المرأة.","sec":"النظرة"},{"h":"الخلوة معناها إيه؟","a":"إنك تكوني لوحدك مع راجل أجنبي في مكان ما حدش يشوفكم فيه. دي اللي ممنوعة. وجود ناس في المكان بيغيّر الحكم.","src":"14042","q":"عدم خلوة الرجل بالمرأة الأجنبية عنه وحدهما في مكان يأمنان فيه من اطلاع الناس عليهما.","sec":"الخلوة"},{"h":"الاختلاط في المدرسة أو الشغل حرام؟","a":"لا. مجرد اجتماع الرجال والنساء في مكان واحد مش حرام في ذاته. الحرام في الهيئة أو التصرف: تبرّج، أو تلامس، أو خلوة، أو اجتماع على منكر.","src":"11963","q":"فالذي عليه عمل المسلمين سلفًا وخلفًا أن مجرد وجود النساء مع الرجال في مكان واحد ليس حرامًا في ذاته، وأن الحرمة إنما هي في الهيئة الاجتماعية إذا كانت مخالفة للشرع الشريف.","sec":"الاختلاط"},{"h":"وأما التلامس؟","a":"الاختلاط المحرّم في ذاته هو التلاصق والتلامس، مش مجرد الوجود في مكان واحد.","src":"11963","q":"والاختلاط المحرم في ذاته إنما هو التلاصق والتلامس لا مجرد اجتماع الرجال مع النساء في مكان واحد.","sec":"الاختلاط"},{"h":"الاجتماع في مكان واحد حرام؟","a":"لأ. اللقاء بين الرجالة والستات مش حرام في نفسه. المطلوب غض البصر، واللبس المحتشم، وإن القصد يبقى نبيل.","src":"12922","q":"فاللقاء بين الرجال والنساء ليس محرمًا، بل هو جائز ومطلوب إذا كان القصد منه هدفًا نبيلًا، وكل من الجنسين يلتزم بما شرعه الله تعالى من الالتزام بغض النظر لكل من الرجل والمرأة، وأن تكون المرأة ملتزمة باللباس الشرعي المحتشم الذي لا يصف ولا يشف.","sec":"الاختلاط"},{"h":"أستاذ بيشرح للبنات؟","a":"جائز. الصحابيات اتعلموا من النبي ﷺ مباشرة. الحرام هو الهيئة الغلط: تبرج، أو اجتماع على منكر، أو خلوة. والاختلاط المحرم في ذاته هو التلاصق والتلامس.","src":"13100","q":"فوجود النساء مع الرجال في مكان واحد بغير حائل بينهم ليس حرامًا في ذاته، وإنما الحرمة في الهيئة الاجتماعية إذا كانت مخالفة للشرع الشريف ... ونص أهل العلم على أن الاختلاط المحرم في ذاته إنما هو التلاصق والتلامس.","sec":"الاختلاط"},{"h":"أسلم عليه بإيدي؟","a":"مسألة خلافية: جمهور العلماء على حرمة مصافحة غير المحارم، وفيه قول تاني أجاز. الأفضل تتجنبيها بهدوء من غير إحراج.","src":"12526","q":"مصافحة الرجل للمرأة الأجنبية محل خلاف في الفقه الإسلامي؛ فيرى جمهور العلماء حرمة ذلك","sec":"المصافحة"}]},"social":{"t":"السوشيال ميديا والصور","s":"صورك وحساباتك وحقك في الخصوصية","items":[{"h":"أحط صورتي من غير حجاب؟","a":"الصور الفوتوغرافية نفسها مفيش فيها بأس ما دامتش عارية أو مغرية. ولو صورتك من غير حجاب كامل، احرصي إن اللي يشوفها يكون من محارمك. ولو حد أجنبي شافها بعد حرصك، مفيش عليكِ إثم.","src":"12920","q":"وإذا صورت المرأة نفسها من غير حجاب شرعي كامل فلتحرص على أن لا يرى هذه الصورةَ غيرُ محارمها... فإذا اطلع أجنبي بعد ذلك عليها –مع حرصها على صَوْنِها عمن لا يحل له الاطلاع على عورتها– فلا إثم عليها ولا ذنب لها.","sec":"الصور"},{"h":"أصوّر نفسي؟","a":"التصوير الفوتوغرافي جائز، وهو من الفنون اللي ليها أثر طيب، مش محاكاة لخلق الله. الحكم بيتعلق باللي بتصوريه وبمين هيشوفه.","src":"14722","q":"التصوير والرسم من الفنون الجميلة التي لها أثرٌ طيبٌ في راحة النفوس والترويح عنها، وهما جائزان","sec":"الصور"},{"h":"الوجوه التعبيرية حرام؟","a":"لأ، جائزة في المحادثات والتطبيقات عادي.","src":"13714","q":"لا مانع شرعًا من استخدام هذه الوجوه أو الرموز التعبيرية في مواقع التواصل الاجتماعي","sec":"الصور"},{"h":"أنشر تفاصيل حياتي؟","a":"اللي يصح إن الناس تعرفه، مفيش مانع من نشره. أما اللي بيُعاب بيه الإنسان أو المفروض ما حدش يعرفه، فنشره حرام.","src":"16186","q":"إن كان مما لا يجوز للغير الاطلاع عليه؛ لكونه مما يُعَيَّب به المرء، فنشره عَمَلٌ محرَّم شرعًا، ومُجَرَّم قانونًا... وإن كان مما يصح إطلاع الغير عليه فلا مانع منه شرعًا.","sec":"حياتك الخاصة"},{"h":"حد يفضح أسرار الناس؟","a":"انتهاك الحياة الخاصة والتشهير حرام. التجسس والتصوير والتسجيل من غير إذن داخل في الحرام.","src":"24475","q":"تعمُّد انتهاك الحياة الخاصة للآخرين بالتجسس أو التلصص أو استراق السمع أو التصوير أو التسجيل","sec":"حياتك الخاصة"},{"h":"فيديوهات الروتين اليومي؟","a":"مفيش مانع شرعًا، بشرط إن المحتوى ما يصادمش حكم شرعي، وما يخِلّش بآداب الكلام أو بالذوق العام.","src":"22524","q":"تصوير الروتين اليومي في الأعمال المنزلية ونحوها عبر مقاطع وسائط (فيديو) وعرضها على مواقع التواصل الاجتماعي لتعليم الآخرين وإفادتهم لا مانع منه شرعًا، بشرط ألا يتضمن المحتوى أمرًا يُصادم حكمًا مُقررًا في الدين.","sec":"الروتين والمحتوى"},{"h":"أنشر فيديو لحد بيعمل حاجة غلط؟","a":"حرام. تصوير الأفعال الفاضحة ونشرها إشاعة للفاحشة، ومش إنكار للمنكر، لأن الفعل نفسه منكر.","src":"18329","q":"يُعدُّ إشاعة للفاحشة في المجتمع ومن التعدي على قيمه وثوابته، وهو عمل محرمٌ شرعًا ومجرمٌ قانونًا، ولا يُعدّ من إنكار المنكر في شيء؛ بل هو منكر في ذاته.","sec":"الروتين والمحتوى"},{"h":"أنشر محتوى مش أخلاقي؟","a":"ممنوع. اللي بينشر مقاطع غير أخلاقية على المنصات مسؤول عن نشرها، والمشاهدة بتزيد انتشارها.","src":"22044","q":"ما يقوم به صانعو المحتوى ممن يُعرفون بـ\"البلوجر\" من نشر المقاطع غير الأخلاقية على منصات الإعلام","sec":"الروتين والمحتوى"}]},"harass":{"t":"التحرش وحقوقها","s":"الحق والرد","items":[{"h":"حكم التحرش؟","a":"حرام، وكبيرة من كبائر الذنوب، وجريمة القانون بيعاقب عليها. والوزر على اللي بيتحرش، مش على لبسك ولا شكلك.","src":"13506","q":"التحرش الجنسي حرامٌ شرعًا، وكبيرةٌ من كبائر الذنوب، وجريمةٌ يعاقب عليها القانون... كما أوجب على أولي الأمر أن يتصدوا لمظاهر هذه الانتهاكات المُشينة بكل حزم وحسم.","sec":"حكم التحرش"},{"h":"وإحنا صغيرين كمان؟","a":"الشريعة حمّت الطفل من أول لحظة، والتحرش بيه عدوان على حقوقه.","src":"13974","q":"اهتمَّتِ الشريعة الإسلامية ب الطفل منذ ولادته، بل ومن قبل ولادته، وجعلت له حقوقًا","sec":"حكم التحرش"},{"h":"حد يقول إن لبسي هو السبب؟","a":"دي حجة مرفوضة. الفتوى وصفت المتحرش بأنه جامع بين منكرين: استراق النظر، وخرق خصوصية غيره. اللي عليه الحق هو هو، مش إنتِ.","src":"17796","q":"والمُتَحَرِّش الذي أَطْلَق سهام شهوته جامعٌ بين منكرين؛ الأول: استراق النظر، والثاني: خَرْق خصوصية الغير.","sec":"مش ذنبك"},{"h":"بيقولوا لبسي هو السبب؟","a":"التحرش جريمة اللي بيعمله، مش ذنب اللي لابسه. الفتوى بتعرّفه كعدوان على خصوصية الغير، ومفيش في الشرع حاجة تبرره بلبس حد.","src":"15391","q":"التَّحَرُّش الجنسي: كل قولٍ أو فعلٍ يُعَدُّ عُرْفًا ذا طابعٍ جنسيٍّ يُنْتَهك به خصوصية الغير","sec":"مش ذنبك"},{"h":"حقك في الحماية؟","a":"الشرع حرّم مجرد النظر بشهوة والمسّ بشهوة، وسمّى المرأة أنفس الأعراض. والشكوى والتصدي حق، مش ضعف.","src":"17921","q":"ومن أجل ذلك ونشرًا للطهارة والعفة في المجتمع حرَّم الإسلام مجرد النظر بشهوةٍ إلى المرأة، وكذلك حرَّم مسَّها بشهوة.","sec":"حقك في الحماية"}]},"love":{"t":"الحب والعلاقات قبل الزواج","s":"الفرق بين المعنى والعلاقة","items":[{"h":"الحب نفسه حرام؟","a":"لا. الحب معنى نبيل والإسلام دعا ليه. اللي حرام هو العلاقة اللي بتخرج عن حدود الشرع باسم الحب. والزواج هو باب الحلال للعلاقة بين الراجل والست.","src":"11182","q":"إلا أنه لا يجوز الخلط بين هذا المعنى السامي الرفيع وبين ما قد يجري بين الجنسين من علاقة محرمة بدعوى الحب؛ فقد جعل اللهُ الزواجَ هو باب الحلال في العلاقة والحب بين الجنسين.","sec":"الحب نفسه"},{"h":"أنا بحب حد ومش قادرة أتجوزه؟","a":"الحب العفيف نفسه مش حرام. والفتوى بتقول: لو مش قادرة تتجوزي اللي بتحبيه، تكتميه وتعِفّي، وده أجر عند الله.","src":"12853","q":"من ابتُلي بشيءٍ من ذلك فليكتمه إن لم يستطع الزواج بمن يحب ؛ لما ورد في الحديث عَنِ ابْنِ عَبَّاسٍ رضي الله عنهما قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وآله وَسَلَّمَ: « مَنْ عَشِقَ فَكَتَمَ، وَعَفَّ فَمَاتَ، فَهُوَ شَهِيدٌ »","sec":"الحب نفسه"},{"h":"الكلام واللمس والاستمتاع قبل الزواج؟","a":"حرام، ومالوش علاقة بالنية ولا بالظروف. الفتوى نصّت إن اللمس بشهوة والتقبيل والاستمتاع الخارجي حرام كالزنا.","src":"16045","q":"لأن معاشرة الأجنبية والاختلاط معها وتقبيلها وضمَّها وكذلك الاستمتاع الخارجي الذي أشار إليه كل ذلك حرام قطعًا... فإن اللمس بشهوة وكذلك التقبيل والاستمتاع الخارجي حرام كالزنا.","sec":"قبل الزواج"},{"h":"أتعرف على شخص قبل ما يتقدم؟","a":"الأفضل يكون عن طريق الأهل، وخصوصًا الرجال منهم، لأنهم بيجمعوا بين الحرص عليك والخبرة في تقييم الناس.","src":"11180","q":"الأفضل أن يتم ذلك عن طريق الأهل، وخاصة الذكور منهم الذين جعل الشرع لهم حق الولاية؛ لأنهم يجمعون بين الحرص عليك وبين الخبرة في تقييم الناس وميزانهم من ناحية الدين والدنيا.","sec":"قبل الزواج"}]},"friends":{"t":"الصداقة مع الولاد وحدودها","s":"التعامل من غير ما تتجاوزي","items":[{"h":"التعامل مع الولاد حرام؟","a":"الشريعة ما منعتش التعامل منعًا باتًّا، وما فتحتش الباب على الآخر. أباحت المعاملة بضوابط تحفظ الأخلاق.","src":"20908","q":"فلم تمنعه منعًا باتًّا بحيث تصير معه المرأة بمعزلٍ عن الناس، ولم تفتح لها الباب على مصراعيه في تعاملها معهم، بل أباحت الشريعة الإسلامية معاملة المرأة للرجال الأجانب بضوابط تحفظ معها القيم والأخلاق الإسلامية.","sec":"التعامل"},{"h":"الشغل أو الدراسة مع رجالة؟","a":"لا حرج ما دام في حجاب والتزام بالآداب الشرعية، ومالك من الشغل حلال.","src":"11963","q":"لا حرج عليكِ شرعًا في الاستمرار في هذا العمل ما دمتِ ملتزمة فيه بالحجاب والآداب الشرعية، ومالُكِ منه حلال.","sec":"التعامل"},{"h":"الضوابط الأربعة باختصار","a":"١) مفيش خلوة. ٢) حجاب واحتشام. ٣) غض البصر. ٤) مفيش تلامس. لو الأربعة متحققة، التعامل جائز.","src":"14042","q":"الاختلاط بين الرجال والنساء له ضوابط؛ إذا روعيت كان جائزًا شرعًا.","sec":"الضوابط"},{"h":"أسلم عليه بإيدي؟","a":"الجمهور على حرمة مصافحة غير المحارم، وفيه قول تاني أجاز. الأفضل تتجنبيها بهدوء من غير إحراج.","src":"12526","q":"مصافحة الرجل للمرأة الأجنبية محل خلاف في الفقه الإسلامي؛ فيرى جمهور العلماء حرمة ذلك","sec":"الضوابط"}]},"khitba":{"t":"الخطوبة والاختيار","s":"قبل العقد إنتِ لسه حرة","items":[{"h":"الخطوبة عقد زواج؟","a":"لا. الخطوبة وعد بالزواج، وأي طرف يقدر يفسخها. وشرعًا الخاطب والمخطوبة لسه أجنبيين عن بعض.","src":"11181","q":"الخِطبة مجرد وعد بالزواج يمكن لأحد الطرفين فسخه متى شاء... أي إن الخاطب والمخطوبة أجنبيان عن بعضهما.","sec":"حقيقة الخطوبة"},{"h":"قراية الفاتحة والشبكة يعني اتجوزنا؟","a":"لأ. دي وعد بالزواج ومقدمات، مش عقد شرعي، فالحقوق الزوجية ما بتبدأش إلا بالعقد.","src":"16044","q":"ما صدر بين السائل والمذكور هو من قبيل الوعد بالزواج وهو من مقدمات الزواج ولم يكن عقد شرعي","sec":"حقيقة الخطوبة"},{"h":"الكلام الحلو والرسايل بينا؟","a":"الفتوى بتقول: كل ما تكوني أصون لنفسك وأبعد عن الخضوع والتكسّر في الكلام، كل ما مكانتك تعلى عند اللي يسمعك. يعني الحدود بتحميك، مش بتضيّق عليك.","src":"11181","q":"وبقدر ما تكون البنت أصْوَنَ لنفسها وأحرص على عِفَّتِها وشَرَفِها وأبعد عن الخضوع والتكسُّرِ في كلامها وحديثها، بقدر ما تعلو مكانتها ويعظم قدرها عند من يراها ويسمعها.","sec":"الكلام والحدود"},{"h":"إيه حدود الكلام مع الخاطب؟","a":"الخطبة وعد، وأي طرف يقدر يفسخها، والخاطب له إنه يسترد شبكته. والكلام بينكم يبقى في حدود الأدب ومن غير خلوة.","src":"17099","q":"الخِطْبَةُ مجرد وعدٍ بالزواج يمكن لأحد الطرفين فسخه متى شاء","sec":"الكلام والحدود"},{"h":"أتعرف عليه قبل ما يتقدم؟","a":"الكلام بين الرجال والنساء مشروع في أصله، وينفع تتعرّفي على حد بغرض الجواز، بثلاث ضوابط: غض البصر، مفيش خضوع في الكلام، ومفيش خلوة.","src":"19203","q":"ولا مانع شرعًا من حديث الرجل مع المرأة بغرض التعرف عليها للتقدم لخطبتها فيما بعد، وذلك متى روعيت القيود والضوابط الآتية: أن يغضَّ كِلَا الجنسين بصره عن المنهيات الشرعية، وألَّا يكون الكلام بينهما من باب الخضوع بالقول، وألَّا يحصل بينهما خلوة محرمة.","sec":"قبل ما يتقدم"},{"h":"الغيرة والشك في فترة الخطوبة؟","a":"الأصل في الخطوبة الثقة وحسن الظن. الشك وسوء الظن وتتبع العورات بيخرّب العلاقة ويتنافى مع الحكمة اللي الشرع قصدها من الخطوبة.","src":"17806","q":"فالخِطبة مبنية على الثقة في المخطوبة، وحسن الظن بها... وتكدير العلاقة بين الخطيبين بسوء الظن، وتتبع العورات واختلال الثقة بينهما يتنافى مع الحكمة والقيمة الأخلاقية والاجتماعية التي قصدها الشرع الشريف في تشريع الخطبة.","sec":"الغيرة والشك"}]},"zawag":{"t":"الزواج وحقوق الزوجين","s":"لكِ حقوق وعليه واجبات","items":[{"h":"النفقة معناها إيه؟","a":"مش أكل وشرب ومسكن بس. النفقة بتشمل كل ضروريات الحياة.","src":"16565","q":"نفقة الزوجة الواجبة على زوجها لا تتوقف على المسكن والمأكل والمشرب فقط، بل هي شاملة لكل ضروريات الحياة.","sec":"النفقة والمال"},{"h":"حقي في مالي؟","a":"مالك مالك. مفيش للزوج إنه يمنعك من التصرف في فلوسك أو يفرض عليك طريقة معينة، وبرضه ما يصحش تتصرفي في ماله من غير إذنه.","src":"11452","q":"أما شؤونها الخاصة بها فليس للزوج حق التدخل فيها. وعليه: فليس للزوج أن يمنعَ زوجته من التصرف في مالها أو يأمرَها بالتصرف فيه على وجهٍ معيَّن، كما لا يجوز للزوجة التصرف في مال زوجها إلا بإذنه.","sec":"النفقة والمال"},{"h":"المهر والمؤخر حقي؟","a":"أيوه. المهر يجب بالعقد ويتأكد بالدخول، وما بيسقطش إلا بالأداء أو بتنازلك عنه. ونفقة الزوجة اللي سلّمت نفسها واجبة على الزوج.","src":"16091","q":"المقرر شرعًا أن المهر يجب بالعقد الصحيح ، ويتأكد جميعه بأمور منها الدخول بالزوجة دخولًا حقيقيًّا, ولا يسقط المهر بعد وجوبه شرعًا إلا بالأداء أو الإبراء","sec":"النفقة والمال"},{"h":"زيارة أهلي؟","a":"من حقك تزوري أبويك وأقاربك في حدود المعروف، والأولى إنه يعينك على البر مش يمنعك. وله حق تنظيم الزيارات بما يتوافق مع مصلحتكم.","src":"19083","q":"للزوجة أن تزور أبويها ومحارمها وأقاربها في حدود المعروف وبما لا يخلُّ بالواجبات والحقوق الزوجية، والأولى أن يُعينها الزوج على هذا البر لا أن يكون حائلًا بينها وبين فعله، مع الإقرار بحقِّه في تنظيم هذه الزيارات بما يتوافق مع مصالحهما جميعًا.","sec":"أهلك وقرارات البيت"},{"h":"ورأيي في قرارات البيت؟","a":"من حقك إنك تُستشاري وتشاركي برأيك في أمور الحياة الزوجية. والقوامة معناها الرعاية والقيام بالشؤون، مش التسلط والقهر.","src":"18095","q":"من حقِّ المرأة أن تُستَشار وتُشَارك برأيها فيما يتعلَّق بأمور الحياة الزوجية... والمراد من قوامة الرجل على المرأة: قيامه على شؤونها ورعايتها والمحافظة عليها وتدبير أمورها، وليس المراد منها تَسلُّطَه عليها وقَهْرَه لها.","sec":"أهلك وقرارات البيت"},{"h":"وحقوقه عليّ؟","a":"زي ما له عليكِ حق، لكِ عليه حق. وأبرزها: تدبير المعيشة بالمعروف، وحفظ ماله وأسراره، ومفيش حد يدخل بيته من غير إذنه.","src":"11472","q":"«إنَّ لَكُم مِن نسائكُم حقًّا، ولنسائكِم عليكُم حقًّا» رواه ابن ماجه... أولًا: حقُّ تدبير المعيشة بالمعروف. ثانيًا: حقُّ إصلاح حال الزوجة عند خوف نشوزها. ثالثًا: حقُّ الاستمتاع بغير إضرار. رابعًا: حفظُ مال الزوج وكتمُ أسراره وألا تُدخل بيته أحدًا بغير إذنه.","sec":"المعاملة"},{"h":"حسن المعاملة واجب؟","a":"أيوه. الشرع أمر الزوجين بالإحسان المتبادل، وده مش كرم من حد، ده واجب عليهم الاتنين.","src":"18547","q":"الشرع الشريف كتب الإحسان على كلِّ شيء؛ وأمر به","sec":"المعاملة"},{"h":"ولو طلبت حقي في النفقة، ده يقلل حبه؟","a":"لأ. مجرد معاشرتك لزوجك ما بتسقطش حقك في النفقة، والحق ما بيسقطش إلا بتنازلك عنه.","src":"12054","q":"اطلعنا على هذا السؤال ونفيد أن مجرد معاشرة الزوجة لزوجها لا يبطل حكم النفقة، كما أجبنا السائلة في فتوى أخرى سابقة، وإنما يبطله تنازلها عن الحكم","sec":"حقوقك عند الخلاف"},{"h":"ولو امتنعت عن الطاعة؟","a":"الشريعة جعلت الحقوق متقابلة: عليه النفقة، وعليك الطاعة في غير معصية الله. والامتناع من غير حق بيسقط النفقة من تاريخه، والقانون المصري منظّم للحالة دي.","src":"17626","q":"فإذا امتنعت الزوجة عن طاعة زوجها فإنها تكون ناشزًا، وتسقط نفقتها من تاريخ هذا الامتناع","sec":"حقوقك عند الخلاف"}]},"haml":{"t":"الحمل والرضاعة","s":"الصيام والإجهاض وأحكام الحمل","items":[{"h":"أفطر وأنا حامل أو بترضع؟","a":"لو خفتِ على نفسك أو على طفلك من الصيام، يجوز تفطري، وعليكِ القضاء بس، مفيش كفارة.","src":"15912","q":"الحامل والمرضع إذا خافتا على نفسيهما أو ولدهما من الصيام جاز لهما الفطر وعليهما القضاء ولا كفارة عليهما.","sec":"الصيام"},{"h":"ولو أنا قادرة أصوم؟","a":"لو الصيام مش بيضرّك ولا بيضرّ الجنين، فالصيام واجب عليكِ.","src":"14367","q":"إذا كانت المرأة تستطيع الصيام مع وجود الحمل بغير ضررٍ يقع عليها أو على جنينها فيجب عليها الصيام، أما إذا خافت على نفسها من ضررٍ يلحقها أو يلحق جنينها بسبب الصيام فلها أن تفطر، وتقضي بعد ذلك الأيام التي أفطرتها.","sec":"الصيام"},{"h":"الدكتور قال لي أفطري، أعمل إيه؟","a":"لو طبيب مسلم قرر إنك مش قادرة تصومي، تفطري وتقضي بعدين. ولو مش قادرة تصومي حتى بعد العذر، تطعمي عن كل يوم مسكين وجبتين من أوسط طعامك.","src":"13103","q":"إذا قرَّر الطبيب المسلم عدم قدرة زوجة السائل على الصيام فلا مانع أن تفطر، وعليها أن تقضي الأيام التي أفطرتها بعد انتهاء العذر الذي منعها من الصيام عن كل يوم يومًا. أما إذا كانت غير مستطيعة للصيام حتى بعد انتهاء العذر فعليها أن تطعم عن كل يوم مسكينًا وجبتين من أوسط طعامها.","sec":"الصيام"},{"h":"وأنا برضّع؟","a":"المرضع لو خافت على نفسها أو على البيبي، ليها تفطر وتقضي بعدين، وده عذر زي المريض والمسافر.","src":"15926","q":"من المقرر شرعًا أن الحامل والمرضع إذا خافتا على نفسيهما أو رضيعهما جاز لهما الفطر في رمضان، وعليهما القضاء لما أفطرته كل منهما؛ لأن ذلك من الأعذار المبيحة للفطر قياسًا على المريض والمسافر.","sec":"الصيام"},{"h":"فيه فدية عليّ؟","a":"لو تقدري تصومي بعدين، عليك قضاء بس ومفيش فدية، والقضاء ينفع متتابع أو متفرق.","src":"16900","q":"الواجب على المرأة المسؤول عنها قضاء ما فاتها من الصيام في أي وقت تستطيع فيه القضاء سواء كان القضاء متتابعًا أو متفرقًا، ولا فدية عليها","sec":"الصيام"},{"h":"الإجهاض بعد ١٢٠ يوم؟","a":"حرام قطعًا. بعد نفخ الروح الجنين نفس، وإسقاطه يعتبر قتل نفس.","src":"13303","q":"اتفق الفقهاء على أنه إذا بلغ عمر الجنين في بطن أمه مائة وعشرين يومًا وهي مدة نفخ الروح فيه فإنه لا يجوز إسقاط الجنين ويحرم الإجهاض قطعًا في هذه الحالة؛ لأنه يعتبر قتلًا للنفس التي حرَّم الله قتلها إلا بالحق.","sec":"الإجهاض"},{"h":"ولو الحمل فيه خطر على حياتي؟","a":"الفتوى أجازت الإجهاض لو تقرر طبيًا إن استمرار الحمل فيه خطر على حياتك.","src":"12790","q":"يجوز للسائلة شرعًا إجهاض هذا الحمل ما دام قد تقرر طبًّا أن في استمرار الحمل خطرًا على حياتها.","sec":"الإجهاض"}]},"talaq":{"t":"الطلاق والعدة","s":"المدة وحسابها","items":[{"h":"العدة إيه بالظبط؟","a":"مدة مخصوصة تعتدها المرأة بعد الطلاق أو الخلع أو الوفاة، لمعرفة براءة الرحم، ولها حكمة أكبر من مجرد اختبار الحمل.","src":"14885","q":"العدة في الشرع: تربص المرأة مدةً زمنيةً مخصوصةً لمعرفة براءة رحمها بسبب طلاقٍ أو خلعٍ أو فسخِ نكاحٍ أو تفريقٍ أو وفاةٍ أو زنا. والعدة واجبة للمرأة.","sec":"العدة إيه"},{"h":"امتى تخلص العدة؟","a":"لو حامل: بوضع الحمل. لو مش حامل وبتحيض: بثلاث حيضات، ومش أقل من ستين يوم. ولو مش بتحيض: بثلاثة أشهر هجرية.","src":"22190","q":"تنتهي عدَّة المرأة المطلَّقة بوضع الحمل إن كانت حاملًا، أمَّا إن كانت غير حامل: فإن كانت من ذوات الحيض فإنها تنتهي بمضي ثلاثة قروء، وذلك في حدود مدةٍ لا تقل عن ستين يومًا من تاريخ الطلاق... وإن كانت من غير ذوات الحيض فإنها تنقضي بمضي ثلاثة أشهر هجرية عقيب الطلاق.","sec":"العدة إيه"},{"h":"من امتى بتتحسب؟","a":"من تاريخ وقوع الطلاق نفسه، مش من يوم الإشهاد ولا من يوم ما عرفتِ.","src":"14733","q":"المقرر شرعًا أن احتساب عدَّة المطلقة وما يترتب عليها من آثار -ومنها الحل للأزواج- إنما يبدأ من تاريخ إيقاع الطلاق.","sec":"العدة إيه"},{"h":"ثلاث حيضات ولا تلات شهور؟","a":"لو بتجيبي دورة، عدتك ثلاث حيضات كاملة، مش تلات شهور. الشهور للآيسة أو الصغيرة اللي ما بتحيضش.","src":"12737","q":"فعدة المطلقة مِن ذوات الحيض إذا لم تكن حاملًا هي ثلاث حيضات كوامل، وليست ثلاثة أشهر، بل الثلاثة الأشهر هي عدة المطلقة الآيس أو الصغيرة التي لا تحيض","sec":"العدة بالحيض"},{"h":"أعرف إني خلّصت العدة إزاي؟","a":"بإخبارك أنتِ. والمرأة بتُصدَّق لما تقول إنها رأت الحيض تلات مرات كاملة بعد ما يمضي على الطلاق ستين يوم.","src":"16279","q":"ويُعْرَفُ ذلك بإخبار المُطَلَّقة، وتُصَدَّق المرأة إذا أخبرت برؤيتها الحيض ثلاث مراتٍ كوامل إذا مَضَى على طلاقها ستون يومًا","sec":"العدة بالحيض"},{"h":"وأنا حامل؟","a":"عدتك بتنتهي بولادة البيبي، مش بالحيض ولا بالشهور.","src":"20141","q":"وعدة المرأة في هذه الحالة إنما تكون بوضع الحمل","sec":"حالات خاصة"},{"h":"ولو زوجي مات؟","a":"عدة الوفاة أربعة شهور وعشرة أيام، سواء كنت بتحيضي أو لأ، ودخل بيك أو لأ.","src":"22191","q":"إن كانت من غير ذوات الحمل فإنها تعتد بأربعة أشهر وعشرة أيام، يستوي في ذلك المدخول بها وغير المدخول، والصغيرة والكبيرة، ومن تحيض ومن لا تحيض","sec":"حالات خاصة"},{"h":"استأصلت الرحم؟","a":"عدتك ثلاثة شهور، لأنك في حكم الآيسة: الدم انقطع وما فيش احتمال يرجع.","src":"19310","q":"تكون عدتها ثلاثة أشهر؛ دخولًا في عدة المطلقة الآيسة؛ لأن علتهما واحدة، وهي انقطاع دم الحيض مع عدم احتمال عودِهِ مرةً أُخرى","sec":"حالات خاصة"}]},"walidayn":{"t":"بر الوالدين والعلاقات","s":"البر مش طاعة عمياء","items":[{"h":"البر واجب لحد فين؟","a":"بر الوالدين فرض، لكنه مش طاعة عمياء: في حدود طاعة الله ورسوله. لو أمروك بمعصية، مفيش طاعة فيه.","src":"14430","q":"بِرَّ الوالدين وصِلَتُهُما والإحسان إليهما فرضٌ على ولدهما في حدود طاعة اللهِ ورسولِه صلى الله عليه وآله وسلم، ولا يعني الطاعة العمياء، بل على الولد أن يجتنب مواطنَ الشُّبهة، وألَّا يطيعَ أيًّا منهما فيما فيه معصية لله.","sec":"البر واجب"},{"h":"البر درجة إيه؟","a":"واجب. والقرآن قرن الإحسان للوالدين بعبادة الله نفسه، ولحد ما قال «ما تقولش لهم أف».","src":"16738","q":"بل إنَّ الله تبارك وتعالى قَرَنَ برَّ الوالدين بعبادته","sec":"البر واجب"},{"h":"ولو أخلاقهم صعبة؟","a":"يمكنك تكتفي بالبر والإحسان والزيارة الخاطفة، من غير إطالة مكث أو مبيت، لو خفتِ تتأثري بأخلاقهم.","src":"14430","q":"أما بالنسبة لأحوال أهل الأم إذا كانت على الوجه المذكور، والذي يجعل البنت تخاف على نفسها من أن تتأثر بأخلاقهم: فيمكنها أن تكتفي بالبر والإحسان والزيارة الخاطفة من غير أن تطيل المكث أو المبيت.","sec":"لو أخلاقهم صعبة"},{"h":"مات وأنا مقصّرة معاه، أعمل إيه؟","a":"التوبة والاستغفار، والدعاء له بالرحمة، والصدقة عنه، وزيارة قبره، وصلة أقاربه وأصدقائه، وتنفيذ وصيته وقضاء دينه.","src":"15820","q":"على السائل أن يتوبَ إلى الله تعالى، ويندم على ما فعل، ويكثر من الاستغفار، والدعاء لوالده بالرحمة والعفو والمغفرة، وأن يكثر من زيارته في قبره والصدقة عنه... ويصل أقاربه وأصدقاءه، وينفذ وصيته، ويوفي بعهده، ويقضي عنه دينه.","sec":"بعد الرحيل"}]},"mirath":{"t":"الميراث ونصيب المرأة","s":"العدل مش دايماً المساواة","items":[{"h":"هل المرأة مظلومة في الميراث؟","a":"لا. الأنصبة مش مبنية على الذكورة والأنوثة، لكن على قوة القرابة وحجم المسؤولية المالية. وفي حالات كتير المرأة بترث أكتر أو تساوي، وفي حالات ترث ومفيش نظير ليها من الرجال يرث.","src":"15290","q":"الشريعة الإسلامية لم تظلم المرأة بعدم مُساواة ميراثها بميراث الرجل في بعض الحالات... ومن هنا نجد أنَّ المرأة في أكثر حالاتها ترث أكثر من الرجل أو تساويه، بل إنها في بعض الحالات ربما ترث ولا يرث نظيرها من الرجال.","sec":"نصيب البنت"},{"h":"بابا بيوزّع أملاكه وهو عايش، ده ميراث؟","a":"لأ. التصرف في الحياة حاجة، والميراث حاجة تانية بتبدأ بعد الوفاة. اللي بيوزعه في حياته هبة، وليه أحكام تانية.","src":"16973","q":"من المقرر شرعًا أن هناك فارقًا بين ما يملكه الإنسانُ حال حياته؛ والذي له الحقّ في مطلق التَّصرف","sec":"نصيب البنت"},{"h":"ليه الراجل بياخد ضعفها أحيانًا؟","a":"الزيادة مرتبطة بالمسؤولية المالية (النفقة) مش بالجنس، ومش مطردة في كل ذكر وأنثى. ولما تتساوى المسؤولية، زي الإخوة لأم، بيتساوى النصيب بالظبط.","src":"14829","q":"أن تحديد أنصبة الوارثين ليس مبنيًّا على نوع الجنس الوارث، وإنما جاء بناءً على ثلاثة عوامل: قوة القرابة، والامتداد والبعضية، وحجم المسؤولية... حتى إذا استوى الحال في عامل المسؤولية -كحال الإخوة والأخوات لأم- استوى نصيب الذكر والأنثى في الميراث.","sec":"الضعف"},{"h":"ولو أنا بشتغل ومساهمة في البيت؟","a":"عمل المرأة مش مبرر لتغيير نصيبها في الميراث. أحكام المواريث ثابتة بالشرع ومش بتتغير بتغير واقع المرأة.","src":"15248","q":"تغير واقع المرأة بخروجها للعمل ليس مبررًا لتعديل نصيبها في الميراث... وكذلك فإن حكم الله تعالى في المواريث ثابتٌ لا يتغير بتغير واقع المرأة وخروجها للعمل، ولا يكون أبدًا مبررًا لتعديل نصيبها في الميراث.","sec":"شغلك ومساهمتك"}]},"amal":{"t":"العمل والدراسة","s":"حقك في الشغل والتعليم","items":[{"h":"الشغل حرام على البنت؟","a":"لا. عمل المرأة في أصله مباح، ما دام موضوعه مباح، ومتناسب مع طبيعتها، ومش مؤثر على حياتها العائلية، مع الالتزام الديني والأخلاقي وأمنها على نفسها.","src":"16741","q":"عمل المرأة من حيث هو لا تمانع منه الشريعة الإسلامية؛ والأصل فيه أنه مباحٌ ما دام موضوعه مباحًا، ومتناسبًا مع طبيعة المرأة، وليس له تأثير سلبي على حياتها العائلية، وذلك مع تحقق التزامها الديني والأخلاقي وأمنها على نفسها وعرضها ودينها حال قيامها به.","sec":"الشغل"},{"h":"أشارك في العمل المجتمعي؟","a":"جائز. الشريعة ما بتمنعش عمل المرأة، والأصل إنه مباح ما دام مباح ومناسب لطبيعتها. والعمل المجتمعي داخل في الأمر بالمعروف.","src":"11833","q":"عمل المرأة مِن حيث هو لا تمنعه الشريعةُ الإسلامية، والأصل أنه مباحٌ ما دام موضوعُه مباحًا ومتناسبًا مع طبيعة المرأة","sec":"الشغل"},{"h":"ولو جوزي مش عايزني أشتغل؟","a":"لو الشغل كان قبل الجواز أو شرط في العقد، مفيش له يعترض ما دامش بيتعارض مع واجباتك الزوجية. لكن لو قررتي تبدأي شغل بعد الجواز، فبإذنه.","src":"16512","q":"وإذا كان خروجها للعمل سابقًا على الزواج أو شرطًا من شروطه: فليس لزوجها الاعتراض عليه إذا لم يتعارض مع واجباتها الزوجية ورعاية أبنائها، أما إذا أرادت المرأة الخروج للعمل ابتداءً بعد الزواج فليس لها ذلك إلا بإذن زوجها.","sec":"جوزك ورأيه"},{"h":"والتعليم؟","a":"الشرع حثّ على تعليم البنات، وفيه نصوص صريحة على إتاحة حق التعليم للمرأة، ومش حاجة زايدة أو ترف.","src":"19044","q":"وردت جملة من النصوص الشرعية تؤكِّد على حرص الشرع الشريف على إتاحة حقِّ التعليم للمرأة.","sec":"التعليم"},{"h":"أشترط إني أكمّل دراستي في عقد الجواز؟","a":"من حقك تشترطي في العقد أي شرط بيحقق مصلحتك وما يعارضش مقتضى العقد، زي إكمال الدراسة أو العمل.","src":"12463","q":"يحقُّ للزوجة أن تشترط في عقد الزواج لنفسها أي شرط يحقق مصلحتها ولا يعارض مقتضى العقد، كشرط إكمال الدراسة أو العمل، فهذا الشرط في ذاته لا مخالفة فيه للدين.","sec":"التعليم"},{"h":"تعليم البنت حق؟","a":"أيوه، حق واجب على الأب، ومنعه منها حرمان من حق أصيل.","src":"17339","q":"تعليم البنات حقٌّ واجبٌ شرعًا على الآباء، فهو من حقوق الولد ذكرًا كان أو أنثى على أبيه، وإهمالُ الآباء في ذلك بمنعهم من الالتحاق بالمدارس أو تسريحهم منها هو حرمانٌ لهم مِن هذا الحق الأصيل","sec":"التعليم"}]},"safar":{"t":"السفر بدون محرم","s":"الأمان هو الضابط","items":[{"h":"ينفع أسافر لوحدي؟","a":"الأصل إنك تسافري مع محرم، ويجوز بدون محرم لو اتحقق الأمان في السفر والإقامة والعودة، ومع موافقة الزوج، أو الولي لو مش متزوجة.","src":"11755","q":"الأصل أن تسافر المرأة مع ذي مَحرَم، ولا مانع من سفرها وحدها إذا تحقق الأمن، بشرط موافقة الزوج أو الولي إن لم تكن متزوجة.","sec":"السفر لوحدك"},{"h":"إيه معنى أمان؟","a":"اطمئنانك على الأمان في سفرك وإقامتك وعودتك، وإنك مش هتتعرضي لمضايقات في شخصك أو دينك.","src":"17708","q":"يجوز للمرأة أن تسافر بدون مَحرَم بشرط اطمئنانها على الأمان في سفرها وإقامتها وعودتها، وعدم تعرضها لمضايقات في شخصها أو دِينها.","sec":"السفر لوحدك"},{"h":"والسفر للعمل أو الدراسة؟","a":"لا مانع شرعًا من سفرها للعمل بلا محرم، بشرط تحقق الأمن في بلد السفر.","src":"16369","q":"لا مانع شرعًا من سفر المرأة للعمل بلا محرم بشرط تحقق الأمن في الإقامة بِبَلَد السفر.","sec":"العمل والدراسة"},{"h":"منحة دراسية في بلد تاني؟","a":"جائز مع الرفقة المأمونة وتوفر الأمان، وبموافقة الزوج لو متزوجة.","src":"13870","q":"يجوز لهذه المرأة السفر لحضور هذه المنحة العلمية مع الرفقة المأمونة بشرط الأمان","sec":"العمل والدراسة"},{"h":"والحج والعمرة؟","a":"يجوز للمرأة السفر للحج والعمرة من غير محرم ما دام الأمن متحقق، وعليه جمهور الفقهاء.","src":"11367","q":"يجوز للمرأة السفر من دون محرم للحج والعمرة ما دام الأمن متحققًا في سفرها وإقامتها وعودتها، وهذا ما عليه جمهور الفقهاء.","sec":"الحج"},{"h":"سفر للحج من غير محرم؟","a":"الفتوى المعاصرة أجازت سفر المرأة وحدها في وسائل آمنة وطرق مأهولة، والحج داخل في ده.","src":"12507","q":"سفر المرأة وحدها في هذا الزمان عبر وسائل السفر المأمونة وطرقه المأهولة ومنافذه العامرة جائزٌ","sec":"الحج"}]},"taaddud":{"t":"التعدد والزواج التاني","s":"الحكم والشرط","items":[{"h":"إيه حكم التعدد؟","a":"الشرع جعل التعدد والطلاق من حق الرجل أصالةً، واشتراط موافقة القاضي فيهما مخالف لهذا الأصل. وده مش دعوة للتعدد، لأن الشرط الأساسي اللي بيترتب عليه هو العدل.","src":"12556","q":"تعدد الزوجات وإيقاع الطلاق هما أمران جعلهما الشرع الشريف للرجال أصالةً، واشتراط موافقة القضاء فيهما مخالف لهذا الأصل.","sec":"الحكم"},{"h":"والعدل؟","a":"الشريعة أوجبت على الزوج العدل بين زوجاته: يسوّي بينهن في البيتوتة، وما يجورش في النفقة.","src":"14192","q":"وقد أوجبت الشريعة الغراء على الزوج المسلم أن يعدل بين زوجاته إذا كن أحرارًا؛ فيسوي بينهن في البيتوتة، وعدم الجور في النفقة.","sec":"الحكم"},{"h":"الزواج هدفه إيه في الشرع؟","a":"الشرع شرع الزواج لتحقيق مقاصد: الإحصان والعفة والولد، وبيدرأ بيه مفاسد زي انقطاع الأنساب والوقوع في الحرام.","src":"17844","q":"فشرع الزواج ووضع له من الأحكام ما به تتحقق مقاصدُهُ؛ من الإحصان، والعفة، والولد، وتُدْرَأُ مفاسدُهُ؛ من انقطاع الأنساب، والوقوع في الحرمات","sec":"الحكم"},{"h":"وأنا، ينفع أتجوز اتنين؟","a":"لا. أجمع العلماء على إنه لا يجوز للمرأة تجمع بين أكثر من زوج، لحد ما تفارق الأول بموت أو طلاق وتنتهي عدتها.","src":"20181","q":"أجمع العلماء على أنه لا يجوز للمرأة أن تجمع بين أكثر من زوجٍ حتى يفارقها الزوج الأول بموتٍ أو يفارقها بطلاقٍ أو فسخ وتنتهي عدتها إن كان مدخولًا بها.","sec":"وأنا أتجوز اتنين"}]},"khitan":{"t":"الختان (الحكم الشرعي)","s":"كلام دار الإفتاء بالنص","items":[{"h":"إيه حكم ختان البنات؟","a":"دار الإفتاء المصرية بتفتي إنه محرّم شرعًا ومجرّم قانونًا. مفيش موجب له من الشرع، والأحاديث اللي وردت فيه بتقيّده للوصول لمنعه.","src":"17380","q":"ختان الإناث مُحرَّمٌ شرعًا ومُجَرَّمٌ قانونًا؛ فلا يجوز لأولياء الأمور الإقدام على ختان بناتهم؛ لثبوت ضرره الطبِّي والنفسي الجسيم بشهادة الأطباء.","sec":"الحكم"},{"h":"واللي بيعمله أو بيساعد عليه؟","a":"يأثم. مش جائز للولي ولا للطبيب ولا لأي حد يعين عليه، إلا في حالات ضرورة مرضية بيحددها القانون.","src":"17380","q":"وكذلك يحْرُم الإقدام على ممارسته من الطبيب أو الإعانة عليه إلَّا في حالات الضرورة المرضية التي حَدَّدها القانون.","sec":"الحكم"},{"h":"ليه بتقولوا إنه عادة مش شعيرة؟","a":"دار الإفتاء بتوضح إن ختان الإناث من قبيل العادات مش الشعائر، والأطباء جزموا بضرره، فبقى القول بحرمته هو اللازم.","src":"14888","q":"ختان الإناث إنما هو من قبيل العادات وليس من قبيل الشعائر، ولقد جزم الأطباء بضررها، فأصبح من اللازم القولُ بتحريمها","sec":"الحكم"},{"h":"وأمي أو دكتورة عملته؟","a":"الفتوى بتحرّم على ولي الأمر إنه يقدّم بنته للختان، وبيحرّم كمان اللي يعمله أو يعين عليه، إلا في حالات ضرورة مرضية بيحددها الطبيب المختص.","src":"17529","q":"لا يجوز لأولياء الأمور الإقدام على ختان بناتهم؛ لثبوت ضرره الطبِّي والنفسي الجسيم بشهادة الأطباء، وكذلك يحْرُم الإقدام على ممارسته من الطبيب أو الإعانة عليه إلَّا في حالات الضرورة المرضية التي يُحَدّدها الطبيب المختصّ وفق ما نَصَّ عليه القانون.","sec":"الحكم"},{"h":"طيب والأحاديث اللي بتذكر الختان؟","a":"الفتوى بتقول إنها بتدل على عظيم حرص الشريعة على حماية جسد المرأة وتقييد الفعل، مش على مشروعيته أو الأمر بيه.","src":"19719","q":"رُوي في الختان أحاديث -إن صحت- إنما يُستدلّ بها على عظيمِ حرص الشريعة الإسلامية على حماية جسد المرأة وصيانته عن العبث به والتمثيل بخِلقته... ووجوبِ تقييد هذا الفعل ما أمكن، لا مشروعيته أو الأمر به.","sec":"الأحاديث"},{"h":"ليه الحكم اتغير؟","a":"الفتوى وضّحت إن الفعل كان سقف معرفي في وقته، ولما ارتفع السقف المعرفي واتغيرت أحوال الناس، لزم يتغير الحكم، لأن الأحكام المترتبة على العادات بتتغير بتغيرها، ولأن القاعدة: «لا ضرر ولا ضرار».","src":"16487","q":"بل هو سقف معرفي وصل إليه العقل البشري حينذاك، فإذا ما ارتفع هذا السقف المعرفي، وتغيرت أحوال الناس واختلفت البيئات، لزم أن يتغير الحكم، وهذا ما أقره الشرع في قواعده... وقد تقرر شرعًا أنه «لَا ضَرَرَ وَلَا ضِرَارَ».","sec":"ليه الحكم اتغير"}]},"usul":{"t":"أصول الدين ببساطة","s":"الإيمان والإسلام وأركانهم","items":[{"h":"الإيمان معناه إيه؟","a":"تصديق بالقلب بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره.","src":"19810","q":"وقول النبي صلى الله عليه وآله وسلم في تعريف الإيمان: «أن تُؤْمِنَ بِاللهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَالْقَدَرِ خَيْرِهِ وَشَرِّهِ» رواه الترمذي وابن ماجه في «سننيهما»، ومعناه: التصديق القلبي بكل ذلك.","sec":"الإيمان"},{"h":"والإسلام والإيمان فيهم فرق؟","a":"الإيمان تصديق قلبي، والإسلام إقرار باللسان وعمل بالجسد. والواجب على المؤمن يصدّق بقلبه، ويقرّ بلسانه، ويعمل، ويؤدي أركان الإسلام الخمسة.","src":"11603","q":"والواجب على المؤمن الإيمانُ باللهِ وبملائكتهِ وكتبهِ ورسلهِ واليومِ الآخرِ وبالقضاءِ خيرهِ وشرهِ، ويُقِرُّ باللسان، ويعملُ بالعقل والجسد، ويؤدي أركان الإسلام الخمسة.","sec":"الإيمان"},{"h":"أصلي وأزكي وكفاية؟","a":"الإسلام كل مش بيتجزأ: الشهادتان والصلاة والزكاة والصوم والحج. واللي قصّر في حاجة يتوب ويستغفر ويوفّي الباقي بشروطه.","src":"16394","q":"يجب على المسلم أن يؤدي الأركان التي بني عليها الإسلام، وهي: الشهادتان، وإقامة الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلًا، ولا تبرأُ ذمةُ المسلم إذا اقتصر على الزكاة والصلاة فقط","sec":"الإيمان"},{"h":"الدين والعلم بيتعارضوا؟","a":"لأ. المسلم بيعتقد إن الوحي كتاب الله المسطور والكون كتابه المنظور، والاتنين من عند الله، وما كان من عند الله ما يتناقضش.","src":"14738","q":"والمسلمون يعتقدون أن الوحي هو كتاب الله المسطور، وأن الكون هو كتابه المنظور، وكلاهما صدر من عند الله ... وما كان من عند الله تعالى لا يختلف ولا يتناقض","sec":"الإيمان"},{"h":"قلبي مش مطمن وبيجيله وسواس؟","a":"القلب مش بإيدك تجعليه يصدّق أو يكذّب، وعشان كده النبي ﷺ كان بيكتر من الدعاء: «يا مقلب القلوب ثبّت قلبي على دينك». يعني الثبات بيتطلب بدعاء، مش بالعذاب النفسي.","src":"11603","q":"ليس بيد الإنسان أن يجعل قلبَه يُصدِّقُ أو يُكذِّبُ، بل القلبُ بطبيعته يتبع الجسدَ واللسانَ... ولذلك نرى النبي صلى الله عليه وآله وسلم يُكْثِر أن يقول في دعائه: «يَا مُقَلِّبَ القُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ» رواه أحمد.","sec":"الوسواس"}]},"tawba":{"t":"التوبة والاستغفار","s":"الباب مفتوح","items":[{"h":"التوبة واجبة؟","a":"أيوه، واجبة باتفاق الفقهاء، والمفروض الواحدة تبادري بيها من غير تأجيل.","src":"18651","q":"من المعلوم شرعًا أن التوبة من المعصية واجبة شرعًا باتفاق الفقهاء؛ لأنها من أهم قواعد الإسلام.","sec":"وجوبها"},{"h":"إيه شروط التوبة؟","a":"ندم شديد على اللي فات، وعزم صادق إنك ما ترجعيش. ولو الذنب متعلق بحق حد، لازم تتحللي منه أو تردي حقه.","src":"11450","q":"عليه أن يبادر بالتوبة إلى الله؛ بالندم الشديد على ما فعل، والعزم الصادق على ألَّا يرجع إلى المعصية.","sec":"شروطها"},{"h":"وبعد التوبة أعمل إيه؟","a":"أكثري من الاستغفار وقراءة القرآن والصلاة وعمل الخير، وربنا بيبدّل السيئات حسنات.","src":"11450","q":"وليُكثر من الاستغفار وقراءة القرآن والصلاة وعمل الخير أملًا في رحمة الله ومغفرته ورضوانه... ﴿إِلَّا مَنْ تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَئِكَ يُبَدِّلُ اللهُ سَيِّئَاتِهِمْ حَسَنَاتٍ﴾.","sec":"شروطها"},{"h":"وأنا صغيرة عملت حاجة غلط؟","a":"التوبة مقبولة. والآية بتقول: «لا تقنطوا من رحمة الله إن الله يغفر الذنوب جميعًا».","src":"16426","q":"قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا","sec":"شروطها"},{"h":"اغتبت حد، أتوب إزاي؟","a":"ندم وإقلاع واستغفار وعزم إنك ما ترجعيش، ومعاهم دعاء واستغفار للي اغتبتيه. ومش لازم تعلميه — الفتوى اختارت إن إعلامه بيدخل عليه كدر.","src":"18485","q":"تتحقق التوبة من الغيبة بشروط؛ الندم على ما صدر من غيبة، والإقلاع عنها، والاستغفار من هذا الذنب الجسيم، والإخلاص في التوبة إلى الله عزَّ وجلَّ منه، مع العزم على عدم الرجوع إليه مرة أخرى ... كما يلزم الدعاء والاستغفار لِمَن وقعت عليه الغيبة ... ولا يلزم التحلل بإعلام مَنْ اغْتِيب؛ كما هو المختار للفتوى","sec":"شروطها"},{"h":"بتابع حسابات الناس وأشوف أسرارهم؟","a":"تتبّع عورات الناس حرام. والتوبة منه: إنابة واستغفار، وطلب مسامحة اللي ظلمتيهم لو عرفوا، وإلا تستغفري لهم من غير ما تحكي.","src":"17162","q":"تتبع عورات الآخرين والتشوف إلى الاطلاع عليها من الأخلاق السيئة والأمور المحرمة ... فيجب على من يفعلها التوبة والإنابة والتحلل بطلب العفو والمسامحة ممن ظلمهم بتلك الطريقة إذا علموا بما فعله واقترفه، وإلا فليتب فيما بينه وبين ربه، ويستغفر لهم","sec":"شروطها"},{"h":"خايفة ربنا ما يقبلش توبتي؟","a":"باب التوبة والرحمة مفتوح. والحديث اللي فيه «لو لم تذنبوا» مقصوده بيان سعة رحمة الله وتسكين الخوف، مش تشجيع على الذنب.","src":"18316","q":"هذا الحديث دالٌّ على تمام لطف الله تعالى بعباده بأن فتح لهم باب التوبة والرحمة والمغفرة... ولا يفهم من ظاهره التحريض على فعل الذنوب.","sec":"الخوف من عدم القبول"},{"h":"كررت الذنب كتير، باب التوبة مقفول عليّ؟","a":"لأ، باب التوبة مفتوح لحد ما الروح توصل الحلقوم. ولو التوبة خالصة، ربنا بيبدّل السيئات حسنات.","src":"16373","q":"فإذا تاب العبد توبة خالصة قَبِلَ الله توبته حتى لو ارتكب أشنع المعاصي؛ لأن باب التوبة مفتوح لن يُغلق أبدًا إلا إذا وصلت الروح الحلقوم ... فإن الله عز وجل يُبَدِّل سيئاته حسنات","sec":"الخوف من عدم القبول"}]},"adhkar":{"t":"الأذكار والأدعية","s":"الدعاء عبادة مش رفاهية","items":[{"h":"الدعاء عبادة؟","a":"أيوه. النبي ﷺ قال: «الدعاء هو العبادة»، وربنا قال: ﴿ادْعُونِي أَسْتَجِبْ لَكُمْ﴾.","src":"19052","q":"فجاء عن النعمان بن بشيرٍ رضي الله عنه أن النبي صلى الله عليه وآله وسلم قال: «الدُّعَاءَ هُوَ الْعِبَادَةُ»، ثم قرأ: ﴿وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ﴾.","sec":"الدعاء"},{"h":"أذكار بعد الصلاة سنة؟","a":"القرآن أمر بالذكر عقب الصلاة على أي حال: قيامًا وقعودًا وعلى الجنوب.","src":"20371","q":"وَرَدَ الأمرُ الرباني في الذكر عقب الصلاة مطلقًا في قول الله سبحانه وتعالى: ﴿ فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ قِيَامًا وَقُعُودًا وَعَلَى جُنُوبِكُمْ ﴾","sec":"الدعاء"},{"h":"الذكر بيساعد في الضيق؟","a":"أعظم الذكر القرآن، والذكر والدعاء من أعظم اللي تتوصلي بيه للمطلوب، وربنا ندب عباده يلجأوا له عند نزول البلاء.","src":"17192","q":"ومن مظاهرِ الالتجاء: الذِّكْرُ والدُّعاء، وأعظمُ الذِّكْرِ القرآنُ الكريم؛ لأنه وحيُ اللهِ المتلوُّ.","sec":"الذكر في الضيق"},{"h":"وقت أذكار الصباح والمساء؟","a":"الصباح من ثلث الليل أو نصفه لحد الزوال، وأفضله بعد الفجر لحد طلوع الشمس. والمساء من الزوال للصباح، وأفضله بعد العصر لحد المغرب. وتجوز بعد الطلوع وبعد الغروب، والأجر كامل.","src":"20149","q":"وقت أذكار الصباح يبدأ من ثلث الليل أو نصفه إلى الزوال، وأفضله بعد صلاةِ الصُّبح إلى طلوعِ الشمس، ووقتُ أذكار المساء يبدأ مِن زوال الشَّمس إلى الصّباح، وأفضله مِن بعد صلاة العصر حتّى غروب الشمس، وتجوز قراءةُ أذكار الصباح بعد طلوع الشمس، وكذا أذكار المساء بعد غروبها، ويكون للقارئ الأجر والثواب كامِلًا.","sec":"أوقات الأذكار"},{"h":"أنزّل أذكار على الاستوري؟","a":"مستحب، بشرط تكون في محلها وبأسلوب حسن، ومن غير ما يبان فيه تسلط أو تنفير.","src":"20060","q":"التذكير يوميًّا ببعض الأذكار الشرعية على مواقع التواصل الاجتماعي أمرٌ مستحبٌّ شرعًا، ولا حرج في فعله","sec":"أوقات الأذكار"}]},"hajj":{"t":"الحج والعمرة للمرأة","s":"الاستطاعة والإحرام والحيض","items":[{"h":"الاستطاعة معناها إيه للست؟","a":"إنك تملكي نفقات الحج ذهابًا وإقامةً وعودة، وفايضة عن حاجتك وحاجة اللي بتعوليهم، وتكوني صحيحة البدن قادرة على المناسك، وآمنة على نفسك ودينك، ومش في عدة.","src":"21858","q":"شروط الاستطاعة في حق المرأة المكلفة بأداء فريضة الحج تتلخص في كونها مالكةً لنفقات الحج، ذهابًا، وإقامةً، وإيابًا، وفائضةً عن حاجتها الأصلية ومَن تعول إن تعيَّن عليها ذلك، وأن تكون صحيحة البدن قادرةً على أداء المناسك، تأمن على نفسها ودينها، وألا تكون معتدة.","sec":"الاستطاعة"},{"h":"أحج من غير محرم؟","a":"يجوز لو أمنتِ على نفسك في سفرك وإقامتك وعودتك، وحجك صحيح.","src":"12603","q":"لا حرج عليك في ذلك شرعًا، وحجك صحيح؛ فإنه يجوز للمرأة أن تسافر بغير محرم إذا كانت تأمن على نفسها في سفرها وإقامتها وعودتها.","sec":"المحرم"},{"h":"لبس الإحرام للست؟","a":"ملابسك المعتادة الساترة لكل جسمك من شعر رأسك لحد قدميك، وما تكشفيش إلا وجهك وكفيك.","src":"19261","q":"أمَّا المرأة فتلبس ملابسها المعتادة الساترة لجميع جسدها من شعر رأسها حتى قدميها، ولا تكشف إلا وجهها وكفيها.","sec":"الإحرام"},{"h":"جاني الحيض قبل العمرة؟","a":"ينفع تحرمي وأنتِ حائض، ويستحب تغتسلي قبل الإحرام، وتستني لحد ما تطهري وتغتسلي وتطوفي. ولو مش ممكن تنتظري، الفتوى أجازت الطواف وأداء المناسك وعمرتك صحيحة.","src":"20753","q":"يجوز للمرأة الإحرام للعمرة حال حيضها مع استحباب اغتسالها قبله، ثم تنتظر حتى تطهر فتغتسل وتؤدي عمرتها... وإن تعذَّر كل ذلك: جاز لها الطواف بالبيت وأداء المناسك وعمرتها صحيحة، ولا شيء عليها.","sec":"الحيض في العمرة"},{"h":"وأنا حائض أقف بعرفة؟","a":"الوقوف بعرفة صحيح من غير طهارة. الحائض تقف وحجها تام، ومفيش عليها حاجة في ده.","src":"18910","q":"لا تُشتَرَط الطهارة لصحة الوقوف بعرفة؛ فإذا وقف الحاجُّ بعرفة وهو جُنُبٌ أو وقفت المرأة وهي حائضٌ فالوقوف صحيحٌ شرعًا، وقد أدركا الحجَّ، ولا شيء عليهما في ذلك ولا حرج.","sec":"الحيض في العمرة"}],"link":["hajj","دليل الحج والعمرة الكامل"]},"shy":{"t":"أسئلة بتتكسف تسألها","s":"كل اللي بتتككسفي تسألي عليه — بهدوء ومن غير حرج","items":[{"h":"السؤال عن الحاجات دي عيب؟","a":"لا. أم سليم سألت النبي ﷺ وقالت له: «إن الله لا يستحيي من الحق»، وسألته عن الغسل من الاحتلام وجاوبها. الحياء في المعصية، مش في طلب العلم.","src":"11602","q":"جاءت أم سليم امرأة أبي طلحة رضي الله عنهما إلى النبي صلى الله عليه وآله وسلم فقالت: يا رسول الله، إن الله لا يستحيي من الحق، هل على المرأة من غسل إذا هي احتلمت؟ قال: «نَعَمْ؛ إِذَا رَأَت المَاءَ».","sec":"السؤال نفسه"},{"h":"احتلمت، أغتسل؟","a":"لو شفتِ الماء، أيوه: الواجب الغسل، ومش يكفي الوضوء. والاحتلام نفسه مش بيفطّر لو كنتِ صايمة.","src":"11602","q":"لو احتلمت المرأة ورأت الماء صارت جنبًا، ووجب عليها الغسل، ولا يكفي في ذلك الوضوء... هذا، والاحتلام ليس بمفطر.","sec":"الاحتلام والجنابة"},{"h":"احتلمت وأنا صايمة في رمضان؟","a":"صومك صحيح. الاحتلام في النوم مش من المفطّرات، لأنه مش بإيدك، ومفيش قضاء عليك. بس تغتسلي عشان تصلي.","src":"16949","q":"ما حدث للسائل من الاحتلام أثناء النوم في نهار رمضان لا يترتب عليه فساد صومه، بل الصوم صحيح ، ولا قضاء عليه؛ لأنَّ الصوم إنما يبطل بارتكاب المُفَطّرات عمدًا، والاحتلام ليس كذلك.","sec":"الاحتلام والجنابة"},{"h":"نزل مني سائل، ده مني ولا مذي؟","a":"لو ماء رقيق أصفر مع شهوة ولذة وقت الخروج وفتور بعده، فهو مني، وللصايمة بيبطل صومها وتقضي. ولو ماء أبيض رقيق فهو مذي، وبعض الفقهاء ما أبطلوش الصوم، ويستحب القضاء خروجًا من الخلاف.","src":"13520","q":"إذا كان ما وجدته السائلة في ملابسها من بللٍ ماءً رقيقًا أصفر، وأحست بقوة الشهوة واللذة وقت خروجه، وبالفتور بعده، فهو منيٌّ... وأما إذا كان الماء أبيضَ رقيقًا فهو مذي، وفي هذه الحالة لا يبطل صومها على رأي بعض الفقهاء، ومع ذلك يستحب لها القضاء بعد رمضان خروجًا من الخلاف.","sec":"الشهوة والمذي"},{"h":"الاستمناء حكمه إيه؟ وإزاي أبطّل؟","a":"حرام. والفتوى وصفت طريق التخلص منه: توبة نصوح، وكثرة ذكر الله، وذكر الموت، وقراءة القرآن، والمحافظة على الصلاة، ومراقبة الله.","src":"12014","q":"الاستمناء باليد أمرٌ حرَّمه الله تعالى في كتابه الكريم... أما كيفية التغلب على هذا الفعل المخالف للشرع الحنيف، فإنه يكون بالتوبةِ النصوح، وكثرةِ ذكر الله تعالى، وذكرِ الموت، وقراءةِ القرآن ومُدارستِه، والمحافظةِ على الصلاة؛ لأن الصلاة تنهى عن الفحشاء والمنكر والبغي، ومراقبةِ الله تعالى.","sec":"الشهوة والمذي"},{"h":"أفرّق بين المني والمذي والودي إزاي؟","a":"الودي: ماء أبيض ثخين بينزل بعد البول، ونجس، تغسليه وتتوضئي. المذي: ماء أبيض لزج بينزل عند التفكير أو الملاعبة. والمني ليه حكمه وهو الغسل. كل واحد له طهارته.","src":"12467","q":"الودي: هو ماء أبيض ثخين يخرج بعد البول وهو نجس من غير خلاف ... المذي: هو ماء أبيض لزج يخرج عند التفكير في الجماع أو عند الملاعبة","sec":"الشهوة والمذي"},{"h":"عندي إفرازات، أنا نجسة؟","a":"لأ. الإفرازات الطبيعية (الماء الأبيض) طاهرة، ومش لازم تطهّري مكانها. لكنها بتنقض الوضوء، فبتتوضئي لو هتصلي.","src":"14316","q":"الرطوبات التي تخرج من فرج المرأة غير الحيض والنفاس، والتي هي عبارة عن الماء الأبيض المتردد بين المذي والعرق- طاهرة، ولا يجب تطهير محلها، ولكن يستحب ... وهي وإن كانت طاهرة إلا أنها ناقضة للوضوء.","sec":"الإفرازات"},{"h":"بشك إني نقضت وضوئي، أعيده؟","a":"الشك ما يرفعش اليقين. لو متأكدة إنك توضيتِ ومش متأكدة إن حصل حاجة نقضت، تكمّلي على طهارتك وما تلتفتيش للوسواس.","src":"12401","q":"والأصل أنها باقية على ما هي عليه من الطهارة ما لم تتيقن من انتقاض وضوئها، وعليها ألا تلتفت للوسوسة فإنها من فعل الشيطان الذي يريد أن يفسد عليها عبادتها ويبعدها عن طريق الخير.","sec":"وسواس الطهارة"},{"h":"الشك بقى عادة عندي بعد كل وضوء","a":"لو الشك بيجيلك بعد ما تخلصي وتتيقني، وضوئك صحيح واعتبري نفسك متطهرة، وما تلتفتيش. الشك لا يرفع اليقين.","src":"16014","q":"وحكم الوضوء شرعًا في هذه الحالة أنه صحيح وتعتبر متطهرة؛ فيجب عليها عدم الالتفات إلى هذا الشك؛ لأن الشك لا يرفع اليقين شرعًا","sec":"وسواس الطهارة"},{"h":"أبالغ في الغسل خوفًا من النجاسة؟","a":"المبالغة في الطهارة لحد الوسوسة اسمها في الفقه «الاعتداء في الطهور»، والنبي ﷺ حذّر من ناس بيعتدوا في الطهور.","src":"18025","q":"والاعتداء في الطهور استعماله فوق الحاجة، والمبالغة في تحرّي طهوريته حتى يفضي إلى الوساوس","sec":"وسواس الطهارة"},{"h":"الغشاء ممكن يزول من غير جواز؟","a":"أيوه. الفتوى بتقول إنه ممكن يزول بسبب دم الحيض أو الركوب على حاجة حادة أو نحوه، وعدم وجوده مش عيب يفسخ بيه النكاح. الشرف بالتقوى والسلوك.","src":"17962","q":"فمن المقرر شرعًا أن غشاء البكارة قد يزول بسبب اندفاع دم الحيض أو الركوب على شيء حاد أو نحو ذلك، وعَدَمُها ليس عيبًا يفسخ به النكاح، والدليل على شرف الإنسان وعفته: أخلاقُه وتقواه وسلوكه الحسن بين الناس.","sec":"البكارة"},{"h":"اتجوزت من غير ما ينفض؟","a":"المعاشرة بتخليها مدخولًا بها حتى لو الغشاء ما انفضش. الموضوع مش مقياس لشرف حد.","src":"11103","q":"فنفيد بأن معاشرة السائل لزوجته يجعلها مدخولًا بها ولو لم يفضَّ غشاء البكارة","sec":"البكارة"},{"h":"كتبنا الكتاب، إيه اللي مسموح؟","a":"العقد الصحيح بترتب عليه آثاره، بس العُرف لازم يتحترم: «المعروف عرفًا كالمشروط شرطًا». فالأدب والاحترام مطلوبين.","src":"14845","q":"فإن عقد الزواج يكون صحيحًا شرعًا، وتترتب عليه كافة الآثار الشرعية ... إلا أن العرف يجب احترامه شرعًا؛ للقاعدة المعروفة \"المعروف عرفًا كالمشروط شرطًا\".","sec":"مع الخطيب"},{"h":"أشك فيه وأفتّش وراه؟","a":"حرام. التجسس على المخطوبة أو تتبّع عثراتها حرام، والظن الحسن مطلوب. لو في شك، الصراحة بقصد التفهم أنفع.","src":"14280","q":"يحرم على الخاطب شرعًا التجسس على مخطوبته أو تتبُّع عثراتها، ويأثم إذا فعل شيئًا من ذلك، بل ينبغي على المخطوبين إحسان الظن في بعضهما ... ومَن ثارت في نفسه شكوكٌ تجاه الآخر منهما فعليه مصارحته بذلك بقصد التفهم والإصلاح والنصح","sec":"مع الخطيب"},{"h":"الكشف عند طبيب راجل جائز؟","a":"الضرورة تبيح المحظور. الفتوى أجازت الكشف عند الطبيب الحاذق لو الطبيبة مش بنفس المهارة، مع وجود محرم أو حد تأمنيه معاك.","src":"12903","q":"يجوز للمرأة الذهاب إلى طبيب النساء والولادة مع وجود الطبيبة إذا اطمأنت إلى مهارته وإتقانه وأمانته في عمله عن غيره ... ومن المقرر شرعًا أن \"الضرورات تبيح المحظورات\"، هذا، مع مراعاة وجود محرم للمرأة عند الكشف عليها من قِبَل الطبيب أو مَن تأمن على نفسها في وجوده.","sec":"عند الطبيب"},{"h":"ولو في الولادة؟","a":"بدن المرأة عورة على الأجنبي إلا عند الضرورة، والطبيب والقابلة من أهل الضرورة، وكل واحد فيهم ما يتجاوزش قدر الضرورة.","src":"16018","q":"المنصوص عليه شرعًا أن بدن المرأة الأجنبية كله عورة عدا وجهها وكفيها وقدميها، وأنه يحرم على الأجنبي منها النظر إلى ما عدا ذلك، إلا عند الضرورة؛ كالطبيب والخاتن للغلام والقابلة والحاقن، ولا يتجاوز هؤلاء قدر الضرورة.","sec":"عند الطبيب"},{"h":"بينزل مني دم أسود قبل الميعاد بأيام؟","a":"الدم الأسود اللي بينزل قبل الميعاد بأسبوع أو خمس أيام من ألوان دم الحيض، فاعتبريه بداية الدورة ما دام بينزل لوحده. تتوقفي عن الصلاة والصيام لحد ما يقف أو لحد عشرة أيام، وتقضي الصيام بس مش الصلاة.","src":"12314","q":"الدم الأسود المشبه للقهوة الذي ينزل من رحم السائلة قبل ميعاد الدورة الشهرية بأسبوع أو خمسة أيام من ألوان دم الحيض حسبما قرر الفقهاء، وتبعًا لذلك عليها أن تعتبر هذا مبدأ الدورة الشهرية ما دام يسيل تلقائيًّا إلى الخارج، وعندئذٍ تُحرم عليها الصلاة كما يحرم الصوم إلى حين انقطاع الدم كعادتها أو إلى مدة أقصاها عشرة أيام، ويجب عليها أن تقضي الصوم إن كان في شهر رمضان ولا تقضي الصلاة.","sec":"آلام الدورة"},{"h":"أستخدم حبوب منع الحمل؟","a":"جائز، والأصل إن الزوجين يتراضوا. ولو في عذر ممكن واحد فيهم يستخدمها. أما إسقاط حمل مستقر فمش جائز إلا بعذر، وبعد نفخ الروح ممنوع.","src":"12443","q":"يجوز شرعًا اتخاذ بعض الوسائل لمنع الحمل، وعلى الزوجين أن يتراضيا بشأن هذا الأمر، ويجوز اتخاذ أحد الزوجين لوسيلة منع الحمل ولو لم يرضَ الآخر إن كان هناك عذر ... أما بعد نفخ الروح فلا يباح إسقاطه.","sec":"منع الحمل"},{"h":"ولو عشان صحتي؟","a":"مافيش مانع من تنظيم الحمل للمباعدة بين فترات الحمل حفاظًا على صحة الأم أو لتربية الأولاد تربية سليمة.","src":"12880","q":"لا مانع شرعًا من استعمال وسائل تنظيم الحمل ما دام الغرض منها المباعدة بين فترات الحمل حفاظًا على صحة المرأة من أضرار كثرة الحمل، أو تهيئة الجو المناسب لتربية الأولاد تربية سليمة صحيحة.","sec":"منع الحمل"},{"h":"أتوضى وأنا حاطة مكياج أو منيكير؟","a":"لو المكياج أو طلاء الأظافر بيمنع وصول الماء للبشرة، لازم تشيليه قبل الوضوء. ولو مش بيمنع، مش واجب تشيليه.","src":"11890","q":"إذا كانت مساحيق التجميل تمنع وصول الماء إلى الشعر أو البشرة فيجب إزالتها قبل الوضوء حتى يصل الماء إلى الشعر والبشرة، أما إذا كانت هذه المساحيق لا تمنع وصول الماء فليس من الواجب إزالتها عند الوضوء، وينطبق هذا على طلاء الأظافر أيضًا.","sec":"النظافة والزينة"},{"h":"الاستنجاء جزء من الوضوء؟","a":"لأ، الاستنجاء طهارة مستقلة، واجبة عند وجود سببها، ومش من سنن الوضوء ولا فرائضه.","src":"20751","q":"الاستنجاء طهارة مستقلة، يجب عند وجود سببه -وهو: خروج النجاسة من أحد السبيلين-، ولا يعدُّ من سُنَن الوضوء ولا مِن فرائضه","sec":"النظافة والزينة"},{"h":"أنضّف حواجبي؟","a":"يجوز أخذ الزائد من الحواجب لو كانت منفّرة أو الشعر خارج عن حدّه أو بيأذي العين، بشرط يكون من غير تدليس على الخاطب. وده مش داخل في النمص المنهي عنه.","src":"17193","q":"يجوز للمرأة شرعًا تهذيبُ حاجبيها بأخذِ الزائد عليهما، خصوصًا إذا كانا مُنَفِّرَين أو غير مألوفَين؛ كأن يكون الشعر خارجًا عن حدود الجزء الذي ينبت فيه، أو ممَّا يطولُ فيؤذي العين، ولا يختلف الحكم بالنسبة للمتزوجة عن غير المتزوجة، بشرط ألَّا يكون ذلك بغرض التدليس والتغرير بالخاطب، ولا يدخل ذلك تحت النهي الوارد في النَّمص","sec":"النظافة والزينة"}]},"huzn":{"t":"الحزن والابتلاء والرضا","s":"المحن بتخبّي منح","items":[{"h":"ليه بيحصلي ابتلاء؟","a":"الابتلاء من أقدار الله ورحمته، والمحن تحمل المنح. كل ابتلاء في حقيقته رفعة في درجتك أو تخفيف لذنوبك، حتى الشوكة.","src":"19292","q":"الابتلاء من أقدار الله تعالى ورحمته، يجعل في طياته اللطف، ويسوق في مجرياته العطف، والمحن تحمل المنح، فكلُّ ما يصيب الإنسان من ابتلاءات هي في حقيقتها رفعة في درجة المؤمن وزيادة ثوابه ورفع عقابه، حتى الشوكة تُصيبه.","sec":"ليه الابتلاء"},{"h":"معناه ربنا مش راضي عني؟","a":"لا. الابتلاء أمارة من أمارات محبة الله للعبد: «إذا أحب الله عبدًا ابتلاه ليسمع تضرعه».","src":"19333","q":"والابتلاء أمارة من أمارات محبة الله للعبد، ويدل على ذلك ما رواه ابن مسعود وغيره من الصحابة رضي الله عنهم أنَّ النبي صلى الله عليه وآله وسلم قال: «إِذا أحَبَّ الله عبدًا ابتلاهُ لِيَسْمَعَ تضرُّعَهُ».","sec":"ليه الابتلاء"},{"h":"ليه الابتلاء بيجي للناس الصالحة؟","a":"الابتلاء مش عقاب. بيصيب الأنبياء والصالحين كمان، وبيكون علامة على حب الله لهم ورفعة في درجاتهم.","src":"13993","q":"نزول البلاء سنةٌ كونيةٌ لتمحيص العباد، وابتلاء الله تعالى للعباد ليس مخصوصًا بالظالمين والعصاة والمذنبين، بل يصيب أيضًا الأنبياء والأولياء والصالحين، وابتلاء الله للصالحين لا يُعدّ هوانًا بهم أو ظلمًا لهم، وإنما هو علامةٌ على حبّه لهم، ورِفعةٌ في درجاتهم","sec":"ليه الابتلاء"},{"h":"أزعل وأستطيل البلاء؟","a":"الابتلاء قدر، ومينفعش نحكم عليه بالضر من ظاهره. والفرق بين ابتلاء الرضا وابتلاء الغضب هو صبرك.","src":"19291","q":"الابتلاء قدرٌ من أقدار الله تعالى، ولا يُحكم عليه بظاهره بالضر أو النفع، كما أنَّه لا ينبغي للعبد أن ييأس من رحمة ربه، أو أن يضجر من الدعاء، أو يستطيل زمن البلاء، وليعلم أنه من أمارات محبة الله للعبد","sec":"ليه الابتلاء"},{"h":"أستحمل إزاي؟","a":"مش مطلوب منك ما تحسيش. المطلوب إنك تفتكري وعد النبي ﷺ: «ما يصيب المؤمن من شوكة فما فوقها إلا رفعه الله بها درجة، أو حط عنه بها خطيئة».","src":"19292","q":"«مَا يُصِيبُ الْمُؤْمِنَ مِنْ شَوْكَةٍ فَمَا فَوْقَهَا إِلَّا رَفَعَهُ اللهُ بِهَا دَرَجَةً، أَوْ حَطَّ عَنْهُ بِهَا خَطِيئَةً» أخرجه الإمام مسلم في «صحيحه».","sec":"الاستحمال"},{"h":"أعمل إيه وقت الأزمة؟","a":"ارجعي لربنا بالدعاء، واعتقدي إنه وحده القادر، وخدي بالأسباب، وأكثري من الخير، وحسّني الظن بالله.","src":"15747","q":"الرجوع إلى الله تعالى والتذلل إليه بالدعاء بكشف الضر ورفع البلاء. - الاعتقاد بأن الله وحده قادر على رفع البلاء من غير حول منا ولا قوة. - الأخذ بأسباب الوقاية وأساليب النجاة. - الإكثار من فعل الخيرات. - الحرص على تقوى الله تعالى وتجنب معصيته، ولزوم الاستغفار والتوبة عما قد سبق من الآثام. - حسن الظن بالله تعالى.","sec":"الاستحمال"}]},"huquq":{"t":"حقوق المرأة في الإسلام","s":"مكانتها وحقوقها بمصادرها","items":[{"h":"الإسلام كرّم المرأة إزاي؟","a":"الشرع أولى المرأة عناية عظيمة: الجنة تحت قدميها أمًّا، وبر البنت جزاء ووعد، والزوجة الصالحة شطر دين الرجل.","src":"19282","q":"فجعلت الجنة تحت قدميها أمًّا، وجزاء مَن أحسن إليها بنتًا، وتمامَ دين الرجل بكونها له زوجة وشطرًا.","sec":"التكريم"},{"h":"هل هي مساوية للراجل في الإنسانية؟","a":"أيوه. الإسلام أرسى حقوق الإنسان للرجل والمرأة، ومفيش فرق بين ذكر وأنثى، والتفضيل بالتقوى والعمل الصالح.","src":"14776","q":"لا فرق بين ذكر وأنثى، ولا أبيض ولا أسود، الكل في الإسلام سواء، ولا يتقدم أحدهما على الآخر إلا بما يُقَدِّمه من عمل صالح يعود بالنفع على مجتمعه.","sec":"التكريم"},{"h":"إيه الحقوق اللي أقرها ليها؟","a":"حق اختيار الدين، وإبداء الرأي في اختيار شريك الحياة، والتعليم، والميراث، والتملك، والتصرفات المدنية والتجارية، والمشاركة في الحياة الاجتماعية والسياسية بما يتفق مع طبيعتها.","src":"14776","q":"فأعطاها الحق في اختيار دينها وفي إبداء رأيها في اختيار شريك حياتها، وفي التعليم، وفي الميراث، والتملك، وإجراء التصرفات المدنية والتجارية، وأعطاها حقًّا كاملًا في المشاركة في الحياة الاجتماعية والسياسية بما يتفق مع طبيعتها.","sec":"الحقوق"},{"h":"وحقها في الشغل؟","a":"العمل حق من حقوق الأفراد، والشريعة ما فرّقتش بين الرجل والمرأة في هذا الحق.","src":"16741","q":"فالعمل حقٌّ من حقوق الأفراد، ولكل واحد الحقّ في ممارسة ما شاء من أنواع الأعمال المشروعة... والشريعة الاسلامية لم تُفَرِّق بين المرأة والرجل في هذا الحق.","sec":"الحقوق"},{"h":"وحقي في الشغل والتعليم؟","a":"الشريعة ما بتمنعش عملها، وتعليمها حق واجب على أبوها مش منّة منه.","src":"17339","q":"تعليم البنات حقٌّ واجبٌ شرعًا على الآباء","sec":"الحقوق"},{"h":"وحقها في إنها متتأذيش؟","a":"الشرع حرّم التعرض لها بالأذى، وسمّاها أنفس الأعراض، والنبي ﷺ قال: «اللهم إني أحرّج حق الضعيفين: اليتيم، والمرأة».","src":"17921","q":"المرأة هي أنْفَس الأعراض؛ حيث بوَّأها الشرع مكانةً عالية... «اللهُمَّ إِنِّي أُحَرِّجُ حَقَّ الضَّعِيفَيْنِ: الْيَتِيمِ، وَالْمَرْأَةِ».","sec":"الحماية من الأذى"}]}};
var GF_CHAPTERS=[{"id":"huquq","t":"حقوق المرأة في الإسلام","s":"مكانتها وحقوقها بمصادرها","alone":true,"topics":["huquq"]},{"id":"tahara","t":"الطهارة والعبادة","s":"من البلوغ للطهارة والصلاة","alone":false,"topics":["bulugh","hayd","ghusl","salat-hayd","yaas"]},{"id":"libs","t":"اللبس والحدود","s":"الحجاب والنظرة والتعامل","alone":false,"topics":["hijab","nazar","social","harass","love","friends"]},{"id":"bayt","t":"البيت والحياة","s":"من الخطوبة للطلاق وحقوق البيت","alone":false,"topics":["khitba","zawag","haml","talaq","walidayn","mirath","amal","safar","taaddud","khitan"]},{"id":"iman","t":"الإيمان والنفس","s":"الإيمان والتوبة والرضا","alone":false,"topics":["usul","tawba","adhkar","hajj","shy","huzn"]}];
/* ================= فقه البنات ================= */
function gfStyles(){
  if(document.getElementById('noorGF'))return;
  var st=document.createElement('style');st.id='noorGF';
  st.textContent=
   '.gf-hero{background:linear-gradient(155deg,rgba(var(--accent-rgb),.16),var(--card));border:1px solid var(--line);border-radius:20px;padding:15px 16px}'+
   '.gf-hero b{font-size:18px;font-weight:800;display:block}'+
   '.gf-hero .x{font-size:12.5px;line-height:1.9;color:var(--muted);margin-top:6px}'+
   '.gf-ch{display:flex;align-items:center;gap:9px;margin:22px 2px 10px;font-size:15px;font-weight:800;color:var(--txt)}'+
   '.gf-ch::before{content:"";width:4px;height:16px;border-radius:4px;background:linear-gradient(180deg,var(--accent2),var(--accent))}'+
   '.gf-ch span{margin-inline-start:auto;font-size:11.5px;font-weight:600;color:var(--muted);white-space:nowrap}'+
   '.gf-acc{background:var(--card);border:1px solid var(--line);border-radius:16px;margin-bottom:8px;overflow:hidden}'+
   '.gf-acc-h{display:flex;align-items:center;gap:10px;width:100%;padding:13px 14px;background:none;border:0;color:inherit;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
   '.gf-acc-h .gt{font-weight:800;font-size:14.5px;line-height:1.5}'+
   '.gf-acc-h .gs{font-size:11.5px;color:var(--muted);margin-top:3px}'+
   '.gf-acc-h .gn{margin-inline-start:auto;opacity:.6;display:flex;align-items:center}'+
   '.gf-acc-h .gn svg{width:18px;height:18px;transition:transform .28s ease}'+
   '.gf-acc[data-open="1"] .gf-acc-h .gn svg{transform:rotate(90deg)}'+
   '.gf-acc-b{max-height:0;overflow:hidden;transition:max-height .3s ease}'+
   '.gf-acc-in{padding:0 10px 10px}'+
   '.gf-acc-in .gf-row{background:var(--card2);margin-bottom:6px}'+
   '.gf-acc-in .gf-row:last-child{margin-bottom:0}'+
   '.gf-row{display:flex;align-items:center;gap:10px;padding:13px 14px;margin-bottom:8px;border-radius:16px;background:var(--card);border:1px solid var(--line);color:inherit}'+
   '.gf-row .t{font-weight:800;font-size:14.5px;line-height:1.5}'+
   '.gf-row .s{font-size:11.5px;color:var(--muted);margin-top:3px}'+
   '.gf-row .n{margin-inline-start:auto;opacity:.6;white-space:nowrap}'+
   '.gf-row .n svg{width:18px;height:18px}'+
   '.gf-ban{display:block;background:linear-gradient(150deg,rgba(var(--accent-rgb),.20),var(--card2));border:1px solid rgba(var(--accent-rgb),.45);border-radius:18px;padding:14px 16px;margin:2px 0 12px;color:inherit}'+
   '.gf-ban-t{font-weight:800;font-size:16px}'+
   '.gf-ban-s{font-size:12px;line-height:1.8;color:var(--muted);margin-top:4px}'+
   '.gf-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 14px;margin-top:10px}'+
   '.gf-h{font-weight:800;font-size:15px;line-height:1.65}'+
   '.gf-a{font-size:13.5px;line-height:1.95;margin-top:5px}'+
   '.gf-src{margin-top:10px;border:1px solid var(--line);border-radius:12px;padding:9px 11px;background:var(--card2)}'+
   '.gf-sh{font-size:11.5px;font-weight:800;color:var(--accent-txt);line-height:1.65}'+
   '.gf-q{font-size:12px;color:var(--muted);line-height:1.9;margin-top:5px}'+
   '.gf-link{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:800;color:var(--accent-txt);text-decoration:underline}'+
   '.gf-note{font-size:11.5px;color:var(--muted);line-height:1.95;margin:14px 4px 0}'+
   '.gf-b{display:inline-block;font-size:10.5px;font-weight:800;color:var(--accent-txt);background:rgba(var(--accent-rgb),.12);border:1px solid rgba(var(--accent-rgb),.3);border-radius:999px;padding:2px 8px;margin-bottom:7px}'+
   '.gf-toc{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0 4px}'+
   '.gf-toc a{font-size:11.5px;font-weight:700;color:var(--accent-txt);background:rgba(var(--accent-rgb),.10);border:1px solid rgba(var(--accent-rgb),.28);border-radius:999px;padding:6px 11px;text-decoration:none}'+
   '.gf-sec{display:flex;align-items:center;gap:8px;margin:20px 2px 4px;font-size:14px;font-weight:800;color:var(--txt)}'+
   '.gf-sec::before{content:"";width:3px;height:14px;border-radius:3px;background:linear-gradient(180deg,var(--accent2),var(--accent))}'+
   '.gf-sec span{margin-inline-start:auto;font-size:11px;font-weight:600;color:var(--muted);white-space:nowrap}'+
   '.gf-cnt{display:inline-block;font-size:11px;font-weight:700;color:var(--muted);margin-top:8px}';
  document.head.appendChild(st);
}
function gfSrc(id,q){
  var s=GF_SRC[id];if(!s)return '';
  return '<div class="gf-src"><div class="gf-sh">دار الإفتاء المصرية · '+esc(s[0])+(s[1]?' · فتوى رقم '+arNum(s[1]):'')+'</div>'+
   (q?'<div class="gf-q">'+esc(q)+'</div>':'')+
   '<a class="gf-link" href="'+s[2]+'" target="_blank" rel="noopener">افتح الفتوى</a></div>';
}
function gfRow(id){
  var t=GF[id];if(!t)return '';
  return '<a class="gf-row" href="#/girls/'+id+'"><div><div class="t">'+esc(t.t)+'</div><div class="s">'+esc(t.s)+' · '+arNum(t.items.length)+' سؤال</div></div><div class="n">'+ic('chev')+'</div></a>';
}

function gfAcc(c){
  var n=c.topics.length;
  var sub=esc(c.s||'');
  if(sub)sub+=' · ';
  sub+=arNum(n)+' '+(n===1?'موضوع':'مواضيع');
  return '<div class="gf-acc" data-open="0">'+
   '<button class="gf-acc-h" type="button" aria-expanded="false"><div><div class="gt">'+esc(c.t)+'</div><div class="gs">'+sub+'</div></div><div class="gn">'+ic('chev')+'</div></button>'+
   '<div class="gf-acc-b"><div class="gf-acc-in">'+c.topics.map(gfRow).join('')+'</div></div></div>';
}
function gfBindAcc(root){
  var items=Array.prototype.slice.call(root.querySelectorAll('.gf-acc'));
  items.forEach(function(acc){
    var h=acc.querySelector('.gf-acc-h');
    if(!h)return;
    h.addEventListener('click',function(){
      var wasOpen=acc.getAttribute('data-open')==='1';
      items.forEach(function(a){
        if(a===acc)return;
        if(a.getAttribute('data-open')!=='1')return;
        var ob=a.querySelector('.gf-acc-b');
        ob.style.maxHeight=ob.scrollHeight+'px';
        requestAnimationFrame(function(){ob.style.maxHeight='0px'});
        a.setAttribute('data-open','0');
        var oh=a.querySelector('.gf-acc-h');if(oh)oh.setAttribute('aria-expanded','false');
      });
      var b=acc.querySelector('.gf-acc-b');
      if(wasOpen){
        b.style.maxHeight=b.scrollHeight+'px';
        requestAnimationFrame(function(){b.style.maxHeight='0px'});
        acc.setAttribute('data-open','0');
        h.setAttribute('aria-expanded','false');
      }else{
        acc.setAttribute('data-open','1');
        h.setAttribute('aria-expanded','true');
        b.style.maxHeight=b.scrollHeight+'px';
        setTimeout(function(){if(acc.getAttribute('data-open')==='1')b.style.maxHeight='none'},340);
      }
    });
  });
}
route(/^girls$/,function(v){
  gfStyles();
  var alone=[],rest=[];
  GF_CHAPTERS.forEach(function(c){(c.alone?alone:rest).push(c)});
  v.innerHTML=
   '<div class="gf-hero"><b>فقه البنات</b><div class="x">مكان تتعلمي فيه دينك صح، وكل اللي بتتككسفي تسألي عليه حد تلاقيه هنا. كل حكم جنبه نص الفتوى ومصدرها من دار الإفتاء المصرية، ومفيش حكم من غير مصدر.</div></div>'+
   alone.concat(rest).map(gfAcc).join('')+
   '<div class="gf-note">المواضيع اللي مش لاقيين ليها مصدر موثوق مش موجودة هنا، لأننا مش بنكتب حكم من دماغنا. لو محتاجة حكم في مسألة معينة، اسألي دار الإفتاء المصرية مباشرة.</div>'+
   '<div style="height:14px"></div>';
  gfBindAcc(v);
});
route(/^girls\/([a-z0-9-]+)$/,function(v,m){
  gfStyles();
  var id=m[1],t=GF[id];
  if(!t){v.innerHTML='<div class="empty">الموضوع غير موجود</div>';return}
  var lk='';
  if(t.link&&t.link[0])lk='<a class="gf-ban" href="#/'+t.link[0]+'"><div class="gf-ban-t">'+esc(t.link[1])+'</div><div class="gf-ban-s">الصفحة دي فيها التفاصيل الكاملة، واللي هنا أحكام مختصرة بمصادرها.</div></a>';
  var secs=[],cur=null;
  t.items.forEach(function(x){var k=x.sec||'';if(!cur||cur.k!==k){cur={k:k,items:[]};secs.push(cur)}cur.items.push(x)});
  var multi=secs.length>1;
  var toc=multi?'<div class="gf-toc">'+secs.map(function(sc,i){
    return '<a href="javascript:void(0)" onclick="var e=document.getElementById(\'gfs'+i+'\');if(e){e.scrollIntoView({behavior:\'smooth\',block:\'start\'})}return false">'+esc(sc.k)+'</a>';
  }).join('')+'</div>':'';
  var body=secs.map(function(sc,i){
    var head=(multi&&sc.k)?'<div class="gf-sec" id="gfs'+i+'">'+esc(sc.k)+'<span>'+arNum(sc.items.length)+' أسئلة</span></div>':'';
    return head+sc.items.map(function(x){
      return '<div class="gf-card"><div class="gf-h">'+esc(x.h)+'</div><div class="gf-a">'+esc(x.a)+'</div>'+gfSrc(x.src,x.q)+'</div>';
    }).join('');
  }).join('');
  v.innerHTML='<a class="gf-row" href="#/girls" style="margin-bottom:10px"><div><div class="t">فقه البنات</div><div class="s">رجوع لكل الأبواب</div></div><div class="n">'+ic('chev')+'</div></a>'+
   '<div class="gf-hero"><b>'+esc(t.t)+'</b><div class="x">'+esc(t.s)+'</div><div class="gf-cnt">'+arNum(secs.length)+' أقسام · '+arNum(t.items.length)+' سؤال وجواب</div></div>'+
   lk+toc+body+
   '<div class="gf-note">كل حكم هنا مأخوذ من فتوى منشورة على موقع دار الإفتاء المصرية، والنص اللي تحت كل حكم هو كلام الفتوى نفسه. اضغطي «افتح الفتوى» تشوفيها كاملة.</div>'+
   '<div style="height:14px"></div>';
});
if(typeof document!=='undefined'){try{gfStyles()}catch(e){}}

if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();}
setTimeout(function(){try{pushNative()}catch(e){}},1200);
try{window.__noor={showAdhan:showAdhan,showPreScreen:showPreScreen,iqamaScreen:iqamaScreen,stopAdhan:stopAdhan,playAdhan:playAdhan,render:render,acCert:acCert}}catch(e){}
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
