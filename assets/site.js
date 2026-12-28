(function(){
'use strict';
var d=document,root=d.documentElement,W=window;
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=W.matchMedia&&W.matchMedia('(pointer: fine) and (min-width: 981px)').matches;
function $(s,c){return (c||d).querySelector(s)}
function $$(s,c){return [].slice.call((c||d).querySelectorAll(s))}

/* language: en (in the HTML), uk (data-uk), ru (data-ru) */
var nodes=$$('[data-uk],[data-ru]'),titles={en:d.title,uk:root.getAttribute('data-title-uk')||d.title,ru:root.getAttribute('data-title-ru')||d.title};
nodes.forEach(function(n){n.setAttribute('data-en',n.innerHTML)});
function setLang(l){
  if(!titles[l])l='en';
  nodes.forEach(function(n){var v=n.getAttribute('data-'+l);n.innerHTML=v===null?n.getAttribute('data-en'):v});
  root.lang=l;d.title=titles[l];
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===l))});
  try{localStorage.setItem('lang',l)}catch(e){}
}
$$('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'))})});
var q=(location.search.match(/[?&]lang=(en|uk|ru)\b/)||[])[1],saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
var nav=(navigator.language||'').toLowerCase().slice(0,2);
var start=q||saved||(nav==='uk'||nav==='ru'?nav:'en');
if(start!=='en')setLang(start);

/* reveals + counters */
function count(el){
  var end=+el.getAttribute('data-count');if(reduce){el.textContent=end;return}
  var t0=null;el.textContent='0';
  (function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now());
}
var targets=$$('.rv,.reveal,.steps li,[data-count]');
if('IntersectionObserver' in W){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');if(t.hasAttribute('data-count'))count(t);io.unobserve(t)})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(function(t){io.observe(t)});
}else targets.forEach(function(t){t.classList.add('in')});

/* header state + active nav */
var bar=$('#top-bar'),lastY=0,links=$$('.nav a[href^="#"]');
var secs=links.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
function onScroll(){
  var y=W.scrollY||0;
  if(bar){bar.classList.toggle('scrolled',y>8);bar.classList.toggle('hide',y>lastY&&y>420&&!reduce)}
  lastY=y;
  var mid=y+W.innerHeight*.35,cur=null;
  secs.forEach(function(s){if(s.offsetTop<=mid)cur=s.id});
  links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
}

/* parallax, process line, sticky CTA */
var par=fine&&!reduce?$$('[data-par]'):[];
var steps=$('#steps'),mcta=$('#mcta'),hero=$('.hero'),book=$('#book');
var ticking=false;
function frame(){
  ticking=false;onScroll();
  var vh=W.innerHeight;
  par.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var k=+el.getAttribute('data-par');var off=(r.top+r.height/2-vh/2)*-k;var img=el.querySelector('img')||el;img.style.transform='translate3d(0,'+off.toFixed(1)+'px,0) scale(1.06)'});
  if(steps){var r=steps.getBoundingClientRect();var p=Math.min(Math.max((vh*.8-r.top)/(r.height+vh*.3),0),1);steps.style.setProperty('--prog',p.toFixed(3))}
  if(mcta&&hero&&book){var hb=hero.getBoundingClientRect().bottom,bt=book.getBoundingClientRect().top;mcta.classList.toggle('show',hb<0&&bt>vh*.6)}
}
W.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
W.addEventListener('resize',frame);frame();

/* hero orb follows the cursor */
var orb=$('#orb');
if(orb&&fine&&!reduce&&hero){hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();orb.style.setProperty('--ox',((e.clientX-r.left)/r.width-.5)*60+'px');orb.style.setProperty('--oy',((e.clientY-r.top)/r.height-.5)*40+'px')})}

/* magnetic buttons */
if(fine&&!reduce)$$('.mag').forEach(function(b){
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*12+'px');b.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*10+'px')});
  b.addEventListener('pointerleave',function(){b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')});
});

/* services: open one at a time, the picture follows */
var pv=$('#svc-img'),pvT=null,sv=$$('.sv-row');
function openSv(row,on){
  sv.forEach(function(r){var y=r===row&&on;r.classList.toggle('on',y);$('button',r).setAttribute('aria-expanded',String(y))});
  var b=$('button',row),src=b.getAttribute('data-img');
  if(!on||!pv||pv.getAttribute('src')===src)return;
  pv.classList.add('swap');clearTimeout(pvT);
  pvT=setTimeout(function(){pv.onload=function(){pv.classList.remove('swap')};pv.src=src;pv.alt=b.getAttribute('data-alt')},reduce?0:200);
}
sv.forEach(function(r){$('button',r).addEventListener('click',function(){openSv(r,!r.classList.contains('on'))})});
if(fine)W.addEventListener('load',function(){sv.forEach(function(r){new Image().src=$('button',r).getAttribute('data-img')})});

/* testimonials: gentle fade */
var qs=$$('.qt'),dots=$$('.q-dots button'),qi=0,qtimer=null;
function q(n){qi=(n+qs.length)%qs.length;qs.forEach(function(x,i){x.classList.toggle('on',i===qi)});dots.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===qi))})}
function auto(){clearInterval(qtimer);if(!reduce&&qs.length>1)qtimer=setInterval(function(){q(qi+1)},6500)}
dots.forEach(function(b,i){b.addEventListener('click',function(){q(i);auto()})});
var stage=$('#qstage');if(stage){stage.addEventListener('mouseenter',function(){clearInterval(qtimer)});stage.addEventListener('mouseleave',auto);auto()}

/* booking */
var box=$('#booking');
if(box){
  var url=(box.getAttribute('data-booking')||'').trim(),mail=(box.getAttribute('data-email')||'').trim();
  var btn=$('#book-btn'),fr=$('#calframe');
  if(/^https:\/\/(calendar\.google\.com|calendar\.app\.google)\//.test(url)){
    btn.href=url;btn.target='_blank';btn.rel='noopener';
    $$('a[href="#book"]').forEach(function(a){a.setAttribute('data-book','1')});
    if(url.indexOf('/appointments/')>-1&&fr){var f=d.createElement('iframe');f.src=url+(url.indexOf('?')<0?'?':'&')+'gv=true';f.title='Book a call';f.loading='lazy';fr.appendChild(f);fr.hidden=false;box.classList.add('has-cal')}
  }else if(mail&&btn){btn.href='mailto:'+mail+'?subject=New%20project'}
}
})();
