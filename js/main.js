(function(){
var d=document,r=d.documentElement;
d.querySelectorAll('[aria-label="季節の彩りを選ぶ"] button').forEach(function(b){
 b.addEventListener('click',function(){
  var g=b.parentElement.querySelectorAll('button');
  g.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  var l=b.getAttribute('aria-label')||'';
  var m={'春':'spring','夏':'summer','秋':'autumn','冬':'winter'};
  for(var k in m){if(l.indexOf('の彩り・')>=0&&l.charAt(0)===k)r.dataset.season=m[k]}
 });
});
var mb=d.querySelector('[aria-controls="site-menu"]'),mn=d.getElementById('site-menu');
if(mb&&mn)mb.addEventListener('click',function(){
 var o=mb.getAttribute('aria-expanded')==='true';
 mb.setAttribute('aria-expanded',String(!o));mn.hidden=o;
});
var sb=d.getElementById('SITE_STICKY_BAR');
function sc(){if(sb)sb.hidden=!(window.scrollY>500)}
addEventListener('scroll',sc,{passive:true});sc();
var f=d.querySelector('form.c-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();alert('試作のため送信はされません。');});
})();
