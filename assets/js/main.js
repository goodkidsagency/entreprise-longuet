/* Entreprise Longuet — interactions partagées */
(function(){
  // header scroll
  var header=document.getElementById('header');
  if(header){ addEventListener('scroll',function(){ header.classList.toggle('scrolled',scrollY>30); }); }

  // menu mobile
  var burger=document.getElementById('burger'),mm=document.getElementById('mobileMenu'),mc=document.getElementById('mclose');
  function toggleM(o){ if(mm) mm.classList.toggle('open',o); }
  if(burger) burger.onclick=function(){ toggleM(true); };
  if(mc) mc.onclick=function(){ toggleM(false); };
  if(mm) mm.querySelectorAll('a').forEach(function(a){ a.onclick=function(){ toggleM(false); }; });

  // reveal au scroll
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  }

  // lightbox galerie
  var lb=document.getElementById('lightbox');
  if(lb){
    var lbImg=document.getElementById('lbImg'),lbClose=document.getElementById('lbClose');
    document.querySelectorAll('.gitem[data-full]').forEach(function(g){
      g.style.cursor='pointer';
      g.onclick=function(){ lbImg.src=g.getAttribute('data-full'); lb.classList.add('open'); };
    });
    function closeLb(){ lb.classList.remove('open'); }
    if(lbClose) lbClose.onclick=closeLb;
    lb.onclick=function(e){ if(e.target===lb) closeLb(); };
    addEventListener('keydown',function(e){ if(e.key==='Escape') closeLb(); });
  }

  // formulaire de devis (démo front, à brancher sur un service d'envoi)
  var form=document.getElementById('devisForm'),fmsg=document.getElementById('formMsg');
  if(form){
    form.onsubmit=function(e){
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      if(fmsg){ fmsg.classList.add('show'); }
      form.reset();
      setTimeout(function(){ if(fmsg) fmsg.classList.remove('show'); },6000);
    };
  }
})();
