(function(){
  const $ = (s,el=document)=>el.querySelector(s);
  const $$ = (s,el=document)=>[...el.querySelectorAll(s)];

  /* ---------- clock ---------- */
  function tick(){
    const d = new Date();
    $('#clock').textContent = d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
  }
  tick(); setInterval(tick, 1000);

  /* ---------- scroll progress ---------- */
  window.addEventListener('scroll', ()=>{
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    $('#progress').style.width = pct + '%';
  });

  /* ---------- theme toggle ---------- */
  let theme = 'light';
  function setTheme(t){
    theme = t;
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    if(t !== 'dark') document.documentElement.removeAttribute('data-theme');
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function showToast(msg){
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=> t.classList.remove('show'), 2200);
  }

  /* ---------- header search bar → opens the search/command popup ---------- */
  $('#header-search').addEventListener('click', ()=> openSearch());
  $('#search-trigger-mobile').addEventListener('click', ()=> openSearch());
})();