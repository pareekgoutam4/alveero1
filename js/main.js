(function(){
  var html=document.documentElement;
  if(/[?&]static\b/.test(location.search)) html.classList.add('static');
  var map=window.ALV_IMAGES||{};
  // fill image slots; keep placeholder if file missing
  document.querySelectorAll('.media[data-img]').forEach(function(m){
    var key=m.getAttribute('data-img'), src=map[key];
    var lab=document.createElement('span'); lab.className='slot'; lab.textContent='(Image · '+key.replace(/_/g,' ')+')'; m.appendChild(lab);
    if(!src||!src.length) return;
    var list=[].concat(src), dirs=window.ALV_PHOTO_DIRS||["assets/img/{n}.jpg"], cands=[];
    list.forEach(function(c){ if(/[\/.]/.test(c)) cands.push(c); else dirs.forEach(function(d){cands.push(d.replace('{n}',c))}); });
    if(!cands.length) return;
    var img=new Image(); img.alt=m.getAttribute('data-alt')||''; if(!html.classList.contains('static')) img.decoding='async';
    var i=0; img.onload=function(){m.classList.add('has-img')};
    img.onerror=function(){ i++; if(i<cands.length) img.src=cands[i]; else img.remove(); };
    img.src=cands[0]; m.appendChild(img);
  });
  // split headings into words for mask reveal
  document.querySelectorAll('.split').forEach(function(el){
    var walk=function(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(t){
            if(!t) return; if(/^\s+$/.test(t)){frag.appendChild(document.createTextNode(t));return;}
            var w=document.createElement('span'); w.className='w'; var s=document.createElement('span'); s.textContent=t; w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag,n);
        } else if(n.nodeType===1 && n.tagName!=='BR') walk(n);
      });
    }; walk(el);
  });
  // reveal on scroll
  var els=document.querySelectorAll('.rv,.split,.media,.fill');
  if('IntersectionObserver' in window && !html.classList.contains('static')){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.w)e.target.style.width=e.target.dataset.w;io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in');if(el.dataset.w)el.style.width=el.dataset.w});
  // preloader
  var done=function(){document.body.classList.add('loaded')};
  if(html.classList.contains('static')) done(); else window.addEventListener('load',function(){setTimeout(done,650)}); setTimeout(done,2500);
  // mobile nav
  var nav=document.querySelector('.nav'), b=nav&&nav.querySelector('.burger');
  if(b) b.addEventListener('click',function(){nav.classList.toggle('open')});
  if(nav) nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})});
  // subtle hero parallax
  var hero=document.querySelector('.hero .media, .p-hero .media');
  if(hero && !html.classList.contains('static') && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var t=false; window.addEventListener('scroll',function(){ if(t) return; t=true; requestAnimationFrame(function(){ var y=Math.min(window.scrollY,innerHeight); hero.style.transform='translateY('+(y*.25)+'px)'; t=false;});},{passive:true});
  }
  // smooth inertial scroll (light, Lenis-like) on desktop pointers only
  if(!html.classList.contains('static') && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var target=window.scrollY, cur=target, raf=null;
    var max=function(){return document.documentElement.scrollHeight-innerHeight};
    window.addEventListener('wheel',function(e){ if(e.ctrlKey) return; e.preventDefault(); target=Math.max(0,Math.min(max(),target+e.deltaY)); if(!raf) raf=requestAnimationFrame(step); },{passive:false});
    var step=function(){ cur+= (target-cur)*.11; if(Math.abs(target-cur)<.5){cur=target;} window.scrollTo(0,cur); raf = cur!==target ? requestAnimationFrame(step) : null; };
    window.addEventListener('scroll',function(){ if(!raf){target=cur=window.scrollY;} },{passive:true});
    document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var el=document.querySelector(a.getAttribute('href')); if(!el) return; e.preventDefault(); target=Math.min(max(),el.getBoundingClientRect().top+window.scrollY); if(!raf) raf=requestAnimationFrame(step);})});
  }
})();
