(() => {
 const genres=['Ballet','Jazz','Lyrical','Modern','Contemporary','Tap','Hip-Hop'], params=new URLSearchParams(location.search);
 let saved,methodSaved;try{saved=localStorage.getItem('teach623-genre');methodSaved=localStorage.getItem('teach403-ballet-method')}catch{}
 const genre=genres.includes(params.get('genre'))?params.get('genre'):genres.includes(saved)?saved:'Ballet';
 const methods=window.TEACH_BALLET_METHODS||{}, requested=params.get('method');
 const key=genre==='Ballet'?(requested==='shared'||Object.hasOwn(methods,requested)?requested:Object.hasOwn(methods,methodSaved)?methodSaved:'shared'):'shared';
 const method=methods[key]||null;
 try{localStorage.setItem('teach623-genre',genre);if(genre==='Ballet')localStorage.setItem('teach403-ballet-method',key)}catch{}
 Object.assign(window,{TEACH_GENRES:genres,TEACH_GENRE:genre,TEACH_BALLET_METHOD:key,TEACH_METHOD_PROFILE:method,TEACH_SCOPE:method?'Ballet-'+key:genre,TEACH_DANCE_LABEL:method?method.name+' Ballet':genre});
 window.teachHref=(href,g=genre)=>{const u=new URL(href,location.href);u.searchParams.set('genre',g);if(g==='Ballet')u.searchParams.set('method',key);else u.searchParams.delete('method');return u.pathname.split('/').pop()+u.search+u.hash};
 document.addEventListener('DOMContentLoaded',()=>{
  for(const el of document.querySelectorAll('[data-current-genre]'))el.textContent=window.TEACH_DANCE_LABEL;
  for(const a of document.querySelectorAll('a[data-genre-link]'))a.href=window.teachHref(a.getAttribute('href'));
  for(const select of document.querySelectorAll('[data-genre-picker]')){
   for(const g of genres)select.add(new Option(g,g));select.value=genre;
   select.onchange=()=>{const u=new URL(location.href);u.searchParams.set('genre',select.value);u.searchParams.delete('method');if(select.closest('#library'))u.hash='library';location.href=u.href};
   if(genre==='Ballet'){
    const label=document.createElement('label'),picker=document.createElement('select');
    label.className=select.parentElement.className;label.style.display='block';label.style.marginBlock='8px';label.append('Ballet method');picker.setAttribute('aria-label','Ballet method');
    picker.add(new Option('Shared classical vocabulary','shared'));for(const [id,p] of Object.entries(methods))picker.add(new Option(p.name,id));picker.value=key;label.append(picker);
    select.closest('label')?.after(label);
    picker.onchange=()=>{const u=new URL(location.href);u.searchParams.set('genre','Ballet');u.searchParams.set('method',picker.value);if(select.closest('#library'))u.hash='library';location.href=u.href};
   }
  }
 });
})();
