/* CHRONOWORLD */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var CITIES={
  '北京':'Asia/Shanghai','上海':'Asia/Shanghai','香港':'Asia/Hong_Kong','东京':'Asia/Tokyo',
  '首尔':'Asia/Seoul','新加坡':'Asia/Singapore','曼谷':'Asia/Bangkok','迪拜':'Asia/Dubai',
  '孟买':'Asia/Kolkata','莫斯科':'Europe/Moscow','伦敦':'Europe/London','巴黎':'Europe/Paris',
  '柏林':'Europe/Berlin','罗马':'Europe/Rome','纽约':'America/New_York','洛杉矶':'America/Los_Angeles',
  '芝加哥':'America/Chicago','多伦多':'America/Toronto','圣保罗':'America/Sao_Paulo',
  '悉尼':'Australia/Sydney','墨尔本':'Australia/Melbourne','奥克兰':'Pacific/Auckland',
  '檀香山':'Pacific/Honolulu','洛杉矶LA':'America/Los_Angeles'
};
var KEY='chronoworld_cities';
var mine;
try{mine=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){mine=[]}
if(!mine.length)mine=['北京','东京','伦敦','纽约','悉尼','迪拜'];
function save(){localStorage.setItem(KEY,JSON.stringify(mine))}
function fmt(tz){
  var d=new Date();
  var t=new Intl.DateTimeFormat('zh-CN',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(d);
  var date=new Intl.DateTimeFormat('zh-CN',{timeZone:tz,month:'2-digit',day:'2-digit',weekday:'short'}).format(d);
  var h=parseInt(t.split(':')[0]);
  return {t:t,date:date,night:h<6||h>=18};
}
tick();
function tick(){
  var d=new Date();
  $('#utc').textContent=[d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds()].map(function(x){return x<10?'0'+x:x}).join(':');
  $('#cities').innerHTML=mine.map(function(c,i){
    var tz=CITIES[c];if(!tz)return '';
    var f=fmt(tz);
    return '<div class="city '+(f.night?'night':'')+'"><button class="x" data-i="'+i+'">×</button><div class="cname">'+c+'</div><div class="czone">'+tz+'</div><div class="ctime">'+f.t+'</div><div class="cdate">'+f.date+'</div></div>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.city .x'),function(b){
    b.addEventListener('click',function(){mine.splice(+b.getAttribute('data-i'),1);save();tick()});
  });
}
setInterval(tick,1000);
function renderSuggest(q){
  if(!q){$('#suggest').innerHTML='';return}
  var matches=Object.keys(CITIES).filter(function(c){return c.indexOf(q)!==-1||CITIES[c].toLowerCase().indexOf(q.toLowerCase())!==-1}).slice(0,8);
  $('#suggest').innerHTML=matches.map(function(c){return '<span data-c="'+c+'">'+c+'</span>'}).join('');
  Array.prototype.forEach.call($('#suggest').children,function(s){
    s.addEventListener('click',function(){var c=s.getAttribute('data-c');if(mine.indexOf(c)===-1){mine.push(c);save();tick()}$('#search').value='';$('#suggest').innerHTML=''});
  });
}
$('#search').addEventListener('input',function(){renderSuggest(this.value.trim())});
$('#add').addEventListener('click',function(){
  var q=$('#search').value.trim();if(!q)return;
  var match=Object.keys(CITIES).filter(function(c){return c===q||c.toLowerCase()===q.toLowerCase()})[0];
  if(match){if(mine.indexOf(match)===-1){mine.push(match);save();tick()}$('#search').value='';$('#suggest').innerHTML=''}
  else alert('未找到该城市，请从建议中选择');
});
})();
