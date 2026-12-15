(() => {
  const genres = ['Ballet','Jazz','Lyrical','Modern','Contemporary','Tap','Hip-Hop'];
  const requested = new URLSearchParams(location.search).get('genre');
  let saved; try { saved = localStorage.getItem('teach623-genre'); } catch {}
  const genre = genres.includes(requested) ? requested : genres.includes(saved) ? saved : 'Ballet';
  try { localStorage.setItem('teach623-genre',genre); } catch {}
  window.TEACH_GENRES = genres;
  window.TEACH_GENRE = genre;
  window.teachHref = (href,g=genre) => {const u=new URL(href,location.href);u.searchParams.set('genre',g);return u.pathname.split('/').pop()+u.search+u.hash};
  document.addEventListener('DOMContentLoaded',()=>{
    for (const el of document.querySelectorAll('[data-current-genre]')) el.textContent=genre;
    for (const a of document.querySelectorAll('a[data-genre-link]')) a.href=window.teachHref(a.getAttribute('href'));
    for (const select of document.querySelectorAll('[data-genre-picker]')) {
      for (const g of genres) select.add(new Option(g,g));
      select.value=genre;
      select.onchange=()=>{const u=new URL(location.href);u.searchParams.set('genre',select.value);if(select.closest('#library'))u.hash='library';location.href=u.href;};
    }
  });
})();
