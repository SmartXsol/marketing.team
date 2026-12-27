(function(){
'use strict';
var d=document;
function all(q,c){return [].slice.call((c||d).querySelectorAll(q))}
all('.cs').forEach(function(c){
  var tabs=all('[role=tab]',c);
  function show(b,focus){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)b.focus()}
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){show(b)});
    b.addEventListener('keydown',function(e){var s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(s){e.preventDefault();show(tabs[(i+s+tabs.length)%tabs.length],true)}});
  });
});
all('[data-dlg]').forEach(function(a){
  var g=d.getElementById(a.getAttribute('data-dlg'));
  if(!g||!g.showModal)return;
  a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();g.showModal();g.scrollTop=0;d.documentElement.style.overflow='hidden'});
  g.addEventListener('close',function(){d.documentElement.style.overflow=''});
  g.addEventListener('click',function(e){if(e.target===g||e.target.closest('.dv-x')||e.target.closest('a[href^="#"]'))g.close()});
});
})();
