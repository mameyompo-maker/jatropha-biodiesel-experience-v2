(function(){
var d=document,r=d.documentElement;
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
