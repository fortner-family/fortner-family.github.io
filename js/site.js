
(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
  // lightbox
  var dlg=document.getElementById('lb');
  if(dlg&&dlg.showModal){
    var img=dlg.querySelector('img'),cap=dlg.querySelector('.cap');
    document.addEventListener('click',function(e){
      var b=e.target.closest('[data-full]');
      if(!b)return;
      e.preventDefault();
      img.src=b.getAttribute('data-full');img.alt=b.getAttribute('data-alt')||'';
      cap.innerHTML=b.getAttribute('data-cap')||'';
      dlg.showModal();
    });
    dlg.querySelector('.x').addEventListener('click',function(){dlg.close();});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
  }
  // people filter
  var fb=document.querySelectorAll('[data-filter]');
  if(fb.length){
    var state={side:'all',conf:'all',q:''};
    var apply=function(){
      document.querySelectorAll('.person').forEach(function(p){
        var ok=(state.side==='all'||p.getAttribute('data-side')===state.side)&&
               (state.conf==='all'||(p.getAttribute('data-conf')||'').indexOf(state.conf)>-1)&&
               (!state.q||p.textContent.toLowerCase().indexOf(state.q)>-1);
        p.classList.toggle('hide',!ok);
      });
    };
    fb.forEach(function(b){b.addEventListener('click',function(){
      var k=b.getAttribute('data-filter'),v=b.getAttribute('data-value');
      state[k]=v;
      document.querySelectorAll('[data-filter="'+k+'"]').forEach(function(x){x.classList.toggle('on',x===b);});
      apply();
    });});
    var q=document.getElementById('pq');
    if(q){q.addEventListener('input',function(){state.q=q.value.trim().toLowerCase();apply();});}
  }
  // tree tabs
  var tb=document.querySelectorAll('[data-tab]');
  if(tb.length){
    var show=function(name){
      tb.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-tab')===name);});
      document.querySelectorAll('[data-pane]').forEach(function(p){p.classList.toggle('hidden',p.getAttribute('data-pane')!==name);});
    };
    tb.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-tab'));});});
    show(window.innerWidth<700?'gen':'chart');
    document.querySelectorAll('.tree-scroll').forEach(function(el){el.scrollLeft=Math.max(0,(el.scrollWidth-el.clientWidth)/2);});
  }
})();
