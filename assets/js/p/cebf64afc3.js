(function(){
  var Z='https://forms.zohopublic.in/infotechau1/form/ContactUs/formperma/dbhRozkUnAh8YL0_CF5nUiAKfUFzPOL3FKmZnW6D0Fg', WA='https://wa.me/916282520339?text=';
  var f=document.getElementById('ef'); if(!f) return;
  var sets=[].slice.call(f.querySelectorAll('fieldset')), dots=[].slice.call(f.querySelectorAll('.ef__steps li')), err=document.getElementById('eferr');
  function txt(n){ var o=f[n]; return o.options[o.selectedIndex].text; }
  function picks(n){ return [].slice.call(f.querySelectorAll('input[name="'+n+'"]:checked')).map(function(i){ return i.value; }); }
  function check(i){ var bad=null;
    [].slice.call(sets[i].querySelectorAll('[required]')).forEach(function(el){ if(bad) return; if(el.type==='checkbox'){ if(!el.checked) bad=el; } else if(!el.value.trim()) bad=el; });
    if(bad){ err.textContent=bad.type==='checkbox'?'Please tick the feedback box to send your request.':'Please answer every question on this step.'; bad.focus(); return false; }
    if(i===1){ if(!picks('now').length){ err.textContent='Please tick what you use today.'; return false; }
      var n=picks('need').length; if(n<1||n>3){ err.textContent='Please choose 1 to 3 sections for your demo.'; return false; } }
    err.textContent=''; return true; }
  function show(i){ sets.forEach(function(s,k){ s.hidden=k!==i; }); dots.forEach(function(d,k){ d.className=k<=i?'on':''; }); f.scrollIntoView({block:'start'}); window.scrollBy(0,-110); }
  f.addEventListener('change', function(e){ if(e.target.name==='need' && picks('need').length>3){ e.target.checked=false; err.textContent='Up to 3 sections for the demo. The full system can cover more.'; } });
  f.addEventListener('click', function(e){ var b=e.target.closest('[data-go]'); if(!b) return; var to=+b.getAttribute('data-go'), cur=0; sets.forEach(function(s,k){ if(!s.hidden) cur=k; }); if(to>cur && !check(cur)) return; err.textContent=''; show(to); });
  f.addEventListener('submit', function(e){ e.preventDefault(); if(!check(2)) return;
    var fit=(f.role.value==='owner'||f.role.value==='manager') && f.when.value!=='looking' && f.budget.value!=='no';
    sets.forEach(function(s){ s.hidden=true; }); f.querySelector('.ef__steps').hidden=true;
    if(!fit){ var no=document.getElementById('efno'); no.style.display='block'; no.focus(); return; }
    var co=f.company.value.trim(), site=f.site.value.trim();
    var L=['ERP FREE TRIAL REQUEST','Company: '+co]; if(site) L.push('Website: '+site);
    L.push('Country: '+txt('country'),'Business: '+txt('industry'),'Users: '+txt('users')+' | Locations: '+txt('sites'),'Role: '+txt('role'),'Uses today: '+picks('now').join(', '),'Demo sections: '+picks('need').join(', '),'Documents: '+(picks('docs').join(', ')||'none ticked'),
      'A normal order or job: '+f.flow.value.trim(),'Biggest problem: '+f.problem.value.trim(),'Testers: '+txt('testers')+' | Device: '+txt('device'),'Full system wanted: '+txt('when'),'Budget: '+txt('budget'),'Sample documents: '+txt('samples'),'Contact by: '+txt('contact'));
    if(f.questions.value.trim()) L.push('Questions: '+f.questions.value.trim());
    L.push('Feedback: agreed | Monthly email: '+(f.news.checked?'yes':'no'));
    document.getElementById('efwa').href=WA+encodeURIComponent(L.join('\n'));
    var sum='ERP TRIAL | '+co+' | '+txt('country')+' | '+txt('industry')+' | '+txt('users')+' users | '+txt('role')+' | Need: '+picks('need').join(', ')+' | When: '+txt('when')+' | Budget: '+txt('budget')+' | Contact: '+txt('contact')+' | Problem: '+f.problem.value.trim();
    document.getElementById('efzb').onclick=function(){ var z=document.getElementById('efz'); z.hidden=false; z.querySelector('iframe').src=Z+'?SingleLine='+encodeURIComponent(sum.slice(0,250))+(site?'&Website='+encodeURIComponent(site):''); z.scrollIntoView({block:'start'}); window.scrollBy(0,-110); };
    var ok=document.getElementById('efok'); ok.style.display='block'; ok.focus(); });
})();
