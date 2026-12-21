(function(){
  var Z='https://forms.zohopublic.in/infotechau1/form/ContactUs/formperma/dbhRozkUnAh8YL0_CF5nUiAKfUFzPOL3FKmZnW6D0Fg';
  var tz=''; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''; }catch(e){}
  var c=/Dubai|Muscat/.test(tz)?'ae':/London|Belfast/.test(tz)?'uk':/Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal|Moncton|Whitehorse/.test(tz)?'ca':/^Australia\//.test(tz)?'au':'us';
  function price(k){ var b=document.querySelector('.ptabs button[data-c="'+k+'"]'); return b?b.dataset.price:''; }
  function show(k){ document.querySelectorAll('.ptabs button').forEach(function(b){ b.setAttribute('aria-selected', b.dataset.c===k?'true':'false'); });
    document.querySelectorAll('.pc').forEach(function(p){ p.hidden = p.id!=='pc-'+k; });
    document.querySelectorAll('.pimg img').forEach(function(i){ i.hidden = i.dataset.c!==k; if(!i.hidden) i.loading='eager'; });
    document.querySelectorAll('[data-pricetxt]').forEach(function(t){ t.textContent=price(k); }); }
  document.querySelectorAll('.ptabs button').forEach(function(b){ b.addEventListener('click', function(){ show(b.dataset.c); });
    ['pointerenter','focus'].forEach(function(ev){ b.addEventListener(ev, function(){ var i=document.querySelector('.pimg img[data-c="'+b.dataset.c+'"]'); if(i) i.loading='eager'; }); }); });
  show(c);
  var f=document.getElementById('af');
  f.country.addEventListener('change', function(){ if(price(f.country.value)) show(f.country.value); });
  f.addEventListener('submit', function(e){ e.preventDefault(); var err=document.getElementById('aferr'); err.textContent='';
    var bad=[].slice.call(f.querySelectorAll('[required]')).filter(function(x){ return x.type==='checkbox'?!x.checked:!x.value.trim(); });
    if(bad.length){ err.textContent='Please fill in every field and tick the feedback box.'; bad[0].focus(); return; }
    var fit = f.country.value!=='other' && (f.role.value==='owner'||f.role.value==='manager') && f.budget.value!=='no' && f.when.value!=='looking' && f.access.value!=='no';
    [].slice.call(f.children).forEach(function(x){ if(!x.classList.contains('af__msg')) x.style.display='none'; });
    var m=document.getElementById(fit?'afok':'afno'); m.style.display='block'; m.focus();
    if(fit){ var t=function(n){ var o=f[n]; return o.options[o.selectedIndex].text; };
      var sum='SEO FREE TRIAL | '+t('country')+' | '+t('role')+' | Budget '+price(f.country.value)+'/mo: '+t('budget')+' | Start: '+t('when')+' | Search Console: '+t('access')+' | Goal: '+t('goal')+' | Feedback OK | Newsletter: '+(f.news.checked?'yes':'no');
      var z=document.getElementById('afz'); z.hidden=false; z.style.display='block'; z.querySelector('iframe').src=Z+'?SingleLine='+encodeURIComponent(sum.slice(0,250))+'&Website='+encodeURIComponent(f.site.value); } });
  var n=document.getElementById('nlf');
  n.addEventListener('submit', function(e){ e.preventDefault(); var er=document.getElementById('nlerr');
    if(!n.ok.checked){ er.textContent='Please tick the box to join.'; return; } er.textContent='';
    var z=document.getElementById('nlz'); z.hidden=false; z.querySelector('iframe').src=Z+'?SingleLine='+encodeURIComponent('NEWSLETTER: add me to the monthly SEO email and the trial waiting list (consent ticked on the website)'); n.hidden=true; });
})();
