/* anti-clickjacking: this page must never run inside someone else's frame */
if(window.top!==window.self){ document.documentElement.style.display='none'; try{ window.top.location=window.location.href; }catch(e){} throw new Error('Manantial: embebido en otro sitio'); }
(function(){
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
  /* ---------- WhatsApp links ---------- */
  var WA='5493364305010', MSG='¡Hola Manantial! 👋 Vengo de su Instagram y quiero hacer una consulta.';
  document.querySelectorAll('[data-wa]').forEach(function(a){ a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(MSG); });

  /* ---------- logo pieces (positions measured from the official logo, % of its box) ---------- */
  var META={"letters":[{"x":32.208,"y":21.181,"w":19.877,"h":33.422},{"x":50.587,"y":21.181,"w":17.058,"h":33.475},{"x":66.119,"y":21.181,"w":16.119,"h":33.528},{"x":80.828,"y":21.181,"w":17.293,"h":33.475},{"x":32.237,"y":54.178,"w":16.207,"h":33.954},{"x":46.888,"y":54.550,"w":15.414,"h":33.582},{"x":60.893,"y":54.391,"w":7.311,"h":33.741},{"x":66.706,"y":54.337,"w":17.146,"h":33.795},{"x":82.560,"y":54.231,"w":12.243,"h":33.795},{"x":93.247,"y":75.838,"w":6.753,"h":12.294}],"char":{"x":0,"y":0.373,"w":38.520,"h":99.627}};
  var bWrap=document.getElementById('borders'), iWrap=document.getElementById('inks'), logo=document.getElementById('logo');
  function pos(el,m){ el.style.left=m.x+'%'; el.style.top=m.y+'%'; el.style.width=m.w+'%'; el.style.height=m.h+'%'; }
  var bs=[], is=[];
  META.letters.forEach(function(m,k){
    var b=document.createElement('div'); b.className='lt'; pos(b,m); b.innerHTML='<img class="b" src="img/logo/b'+k+'.webp" alt="">'; bWrap.appendChild(b); bs.push(b);
    var i=document.createElement('div'); i.className='lt'; pos(i,m); i.innerHTML='<img src="img/logo/l'+k+'.webp" alt="">'; iWrap.appendChild(i); is.push(i);
  });
  var ch=document.getElementById('char'); pos(ch,META.char);
  for(var s=0;s<6;s++){ var sp=document.createElement('i'); sp.className='spark'; logo.appendChild(sp); }

  /* ---------- paper table ---------- */
  var PAPERS=['naranja','cuadriculado','seda_rosa','kraft','azul','lunares','rayado','holografico','lima','corrugado','acuarela','washi'];
  var table=document.getElementById('table');
  function buildTable(){
    var w=innerWidth, cols=w<520?5:(w<900?6:7);
    table.style.setProperty('--cols',cols); table.style.setProperty('--gap',(w<520?10:14)+'px');
    var rows=Math.ceil(cols*(innerHeight/innerWidth))+(w<520?4:3), n=cols*rows, html='';
    for(var k=0;k<n;k++){
      var p=PAPERS[(k*7+Math.floor(k/cols)*5)%PAPERS.length], r=(Math.random()*8-4).toFixed(2);
      html+='<div class="tile"><div class="fl"><div class="fc" style="--r:'+r+'deg;background-image:url(img/papel/'+p+'.webp)"></div></div></div>';
    }
    table.innerHTML=html;
  }
  buildTable();

  var PH=[[1,576,720],[2,540,720],[3,540,720],[4,720,540],[5,540,720],[6,647,720],[7,540,720],[8,540,720],[9,540,720],[10,576,720],[11,610,720],[12,540,720],[13,540,720],[14,540,720],[15,544,720],[16,540,720],[17,540,720],[18,540,720],[19,540,720],[20,540,720],[21,540,720],[22,540,720],[23,540,720]];
  var stageL=document.getElementById('lineStage'), polEls=[], track=null, trackW=0;
  var CAPS=["Feliz día, mamá", "Cumple con Bieber", "Cherry stickers", "Zola cumple 2", "Topper 30", "Tarjetas de fidelidad", "Nuestra historia", "Vasos Zola", "Iara · tatuajes", "Feliz cumple", "Kit de stickers", "Luma Nails", "Feliz cumple", "Lara Tatua", "Julián, 1 año", "Feliz día", "29 años", "Para papá", "Fotos impresas", "Vasos en blanco y negro", "Feliz cumple", "Fotos recortadas", "Carteles de salón"];
  function buildLine(){
    var vw=innerWidth, vh=innerHeight, mob=vw<760;
    if(track) track.remove();
    track=document.createElement('div'); track.className='track';
    var sizes=[1,.8,.64], base=Math.min(mob?vw*.82:vw*.36, vh*(mob?.5:.6));
    var x=vw*.08, html='', pat=[0,2,1,2,0,1,2,1,0,2,1,0,2,1,2,0,1,2,0,1,2,1,0], yPat=[.5,.18,.62,.24,.46,.66,.2,.58,.34,.14,.6,.42,.22,.64,.3,.5,.16,.56,.4,.24,.62,.36,.48];
    PH.forEach(function(p,i){
      var sz=pat[i%pat.length], w=base*sizes[sz], h=w*1.3;
      var top=Math.max(vh*.13, Math.min(vh-h-vh*.08, vh*yPat[i]-h*.35));
      var n=('0'+p[0]).slice(-2), depth=[1.18,1,.84][sz];
      html+='<button type="button" class="pol" data-i="'+i+'" data-d="'+depth+'" style="left:'+x+'px;top:'+top+'px;width:'+w+'px;--w:'+w+'px;z-index:'+(3-sz)+'"><span class="ph-img"><span class="gl"></span><img src="img/clientes/sm/c'+n+'.webp" alt="Trabajo de Manantial para un cliente, foto '+(i+1)+'" decoding="async"></span><span class="cap">'+CAPS[i]+'</span></button>';
      x+=w*(sz===0?1.02:.94)+vw*(mob?.04:.02);
    });
    trackW=x+vw*.04; track.style.width=trackW+'px'; track.innerHTML=html;
    stageL.appendChild(track);
    polEls=[].slice.call(track.querySelectorAll('.pol'));
    polEls.forEach(function(el,i){ el.dataset.r=(((i*47)%11)-5)*.9; el.style.transform='rotate('+el.dataset.r+'deg)'; });
  }
  buildLine();
  stageL.addEventListener('click',function(e){ var b=e.target.closest('.pol'); if(b) open(+b.dataset.i); });

  /* lightbox */
  var lb=document.getElementById('lb'), lbImg=document.getElementById('lbImg'), lbC=document.getElementById('lbC'), cur=0, lastFocus=null;
  function show(i,dir){ if(dir&&window.gsap) gsap.fromTo(lbImg,{x:dir*70,opacity:0,rotation:dir*4},{x:0,opacity:1,rotation:0,duration:.55,ease:'expo.out'}); cur=(i+PH.length)%PH.length; var n=('0'+PH[cur][0]).slice(-2); lbImg.src='img/clientes/lg/c'+n+'.webp'; lbImg.alt='Trabajo de Manantial, foto '+(cur+1); lbC.textContent=('0'+(cur+1)).slice(-2)+' / '+PH.length; }
  function open(i){ lastFocus=document.activeElement; show(i); lb.classList.add('on'); if(window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(lbImg,{scale:.55,rotation:-10,y:90,opacity:0},{scale:1,rotation:0,y:0,opacity:1,duration:.8,ease:'expo.out'}); if(window.__lenis) __lenis.stop(); document.getElementById('lbX').focus(); }
  function close(){ lb.classList.remove('on'); if(window.__lenis) __lenis.start(); if(lastFocus) lastFocus.focus(); }
  document.getElementById('lbX').addEventListener('click',close);
  document.getElementById('lbP').addEventListener('click',function(){show(cur-1,-1);});
  document.getElementById('lbN').addEventListener('click',function(){show(cur+1,1);});
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  addEventListener('keydown',function(e){ if(!lb.classList.contains('on')) return; if(e.key==='Escape') close(); if(e.key==='ArrowRight') show(cur+1,1); if(e.key==='ArrowLeft') show(cur-1,-1); });
  var sx=null; lb.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; },{passive:true});
  lb.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50) show(cur+(dx<0?1:-1),dx<0?1:-1); sx=null; });

  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var waF=document.getElementById('waFloat');
  if(!window.gsap || reduce){ waF.classList.add('on'); document.getElementById('skip').hidden=true; return; }
  document.body.classList.remove('no-anim');
  gsap.registerPlugin(ScrollTrigger);

  /* smooth scroll */
  var lenis=new Lenis({lerp:.1,smoothWheel:true}); window.__lenis=lenis;
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(function(t){ lenis.raf(t*1000); }); gsap.ticker.lagSmoothing(0);

  var tiles=gsap.utils.toArray('.tile'), faces=gsap.utils.toArray('.tile .fc'), floats=gsap.utils.toArray('.tile .fl');
  var copyEls=gsap.utils.toArray('#copy > *'), sparks=gsap.utils.toArray('.spark');
  var shadow=document.getElementById('shadow');

  /* ---------- INTRO ---------- */
  var tl=gsap.timeline({defaults:{ease:'power3.out'}, onComplete:afterIntro});
  gsap.set([bs,is],{opacity:0});
  gsap.set(copyEls,{opacity:0,y:18});
  gsap.set('#cue',{opacity:0});
  gsap.set('#dark',{autoAlpha:1});
  gsap.set(tiles,{opacity:0,scale:1.35,rotation:function(){return gsap.utils.random(-25,25);} ,y:function(){return gsap.utils.random(-60,60);}});

  // 1. papers rain onto the table
  tl.to('#dark',{autoAlpha:0,duration:1.4,ease:'power2.inOut'},.15)
    .to(tiles,{opacity:1,scale:1,rotation:0,y:0,duration:.9,ease:'power3.out',stagger:{amount:1.1,from:'random'}},0)
    .from('#glow',{opacity:0,duration:1.6,ease:'power1.out'},.2);

  // 2. she hops in from the left (3 jumps) and lands on her pose
  var lr=logo.getBoundingClientRect(), cw=lr.width*META.char.w/100;
  var startX=-(lr.left+cw+40), hop=Math.min(lr.height*0.55,innerHeight*0.22), seg=-startX/3;
  gsap.set(ch,{x:startX,transformOrigin:'50% 100%'});
  var t0=1.05;
  for(var h=0;h<3;h++){
    var at=t0+h*.52, last=h===2;
    tl.to(ch,{x:startX+seg*(h+1),duration:.5,ease:'none'},at)
      .to(ch,{y:-hop*(last?.75:1),rotation:-8,scaleY:1.06,scaleX:.95,duration:.25,ease:'power2.out'},at)
      .to(ch,{y:0,rotation:3,duration:.25,ease:'power2.in'},at+.25)
      .to(ch,{scaleY:.86,scaleX:1.1,duration:.08,ease:'power1.out'},at+.48)
      .to(ch,{scaleY:1,scaleX:1,duration:.14,ease:'power2.out'},at+.56)
      .fromTo(shadow,{opacity:.15,scaleX:.4},{opacity:.5,scaleX:1,duration:.25,ease:'power2.in'},at+.25)
      .to(shadow,{x:0,opacity:.15,scaleX:.5,duration:.25},at);
  }
  // settle + pose
  var land=t0+3*.52+.1;
  tl.to(ch,{rotation:-4,y:-lr.height*.03,duration:.18,ease:'power2.out'},land)
    .to(ch,{rotation:0,y:0,duration:.5,ease:'elastic.out(1,.45)'},land+.18)
    .to(shadow,{opacity:.45,scaleX:1,duration:.3},land)
    .fromTo(sparks,{opacity:1,scale:0,left:'24%',top:'14%'},{scale:1.2,opacity:0,duration:.8,ease:'power2.out',
       left:function(i){return (24+Math.cos(i/sparks.length*Math.PI*2)*14)+'%';},
       top:function(i){return (14+Math.sin(i/sparks.length*Math.PI*2)*18)+'%';}},land+.2);

  // 3. MANA / NTIAL. stamps in, letter by letter
  var st=land+.55;
  META.letters.forEach(function(m,k){
    var r=gsap.utils.random(-22,22), at=st+k*.085;
    tl.fromTo([bs[k],is[k]],{opacity:0,scale:2.1,rotation:r,y:-30},{opacity:1,scale:1,rotation:0,y:0,duration:.42,ease:'back.out(2.4)'},at)
      .to(logo,{x:gsap.utils.random(-4,4),y:gsap.utils.random(-3,3),duration:.05,yoyo:true,repeat:1,ease:'none'},at+.3);
  });
  var done=st+META.letters.length*.085+.35;
  // ripple through the papers when the logo is complete
  tl.to(faces,{scale:1.07,duration:.22,ease:'power2.out',yoyo:true,repeat:1,stagger:{grid:'auto',from:'center',amount:.55}},done-.1)
    .to(copyEls,{opacity:1,y:0,duration:.7,stagger:.09},done)
    .to('#cue',{opacity:1,duration:.6},done+.4)
    .to('#skip',{opacity:0,duration:.3,onComplete:function(){document.getElementById('skip').hidden=true;}},done);

  function finish(){ if(tl.progress()<1) tl.progress(1); }
  document.getElementById('skip').addEventListener('click',finish);
  ['wheel','touchstart','keydown'].forEach(function(ev){ addEventListener(ev,function once(){ if(tl.time()>1.2) finish(); removeEventListener(ev,once); },{passive:true}); });

  var idle=[];
  function afterIntro(){
    waF.classList.add('on');
    // papers breathe: endless gentle float
    floats.forEach(function(f){
      idle.push(gsap.to(f,{y:gsap.utils.random(-7,7),x:gsap.utils.random(-5,5),rotation:gsap.utils.random(-2.5,2.5),duration:gsap.utils.random(2.6,4.6),ease:'sine.inOut',yoyo:true,repeat:-1,delay:gsap.utils.random(0,1.5)}));
    });
    idle.push(gsap.to(ch,{y:-6,duration:1.6,ease:'sine.inOut',yoyo:true,repeat:-1}));
    idle.push(gsap.to('#glow',{opacity:.7,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1}));
    ScrollTrigger.create({trigger:'#heroWrap',start:'top top',end:'bottom top',onToggle:function(st){ idle.forEach(function(t){ st.isActive?t.resume():t.pause(); }); }});
  }

  /* desktop: papers follow the pointer (parallax) */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    var qx=gsap.quickTo(table,'x',{duration:1.2,ease:'power3'}), qy=gsap.quickTo(table,'y',{duration:1.2,ease:'power3'});
    addEventListener('pointermove',function(e){ qx((e.clientX/innerWidth-.5)*-30); qy((e.clientY/innerHeight-.5)*-22); });
  }

  /* ---------- SCROLL 1 · camera tilts over the table, papers fly at the lens, the sheet slides over ---------- */
  var vec=tiles.map(function(t){ var r=t.getBoundingClientRect(), cx=r.left+r.width/2-innerWidth/2, cy=r.top+r.height/2-innerHeight/2, d=Math.hypot(cx,cy)||1, f=gsap.utils.random(.6,1.3);
    var vis=r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight;
    return {vis:vis,x:cx*f*1.5, y:cy*f*1.5-60, r:gsap.utils.random(-70,70), s:gsap.utils.random(1.15,1.6)}; });
  var htl=gsap.timeline({scrollTrigger:{trigger:'#heroWrap',start:'top top',end:'bottom bottom',scrub:.7}});
  htl.to('#copy',{y:-60,opacity:0,duration:.18,ease:'power1.in'},0)
     .to('#cue',{opacity:0,duration:.08},0)
     .to(table,{rotationX:38,scale:1.18,y:-40,duration:.45,ease:'power1.inOut'},0)
     .to('#logo',{scale:1.22,y:-innerHeight*.04,duration:.4,ease:'power1.inOut'},0)
     .to('#glow',{scale:1.6,opacity:1,duration:.4},0);
  var hiddenTiles=tiles.filter(function(t,i){return !vec[i].vis;});
  htl.set(hiddenTiles,{autoAlpha:0},.02);
  tiles.forEach(function(t,i){ if(vec[i].vis) htl.to(t,{x:vec[i].x,y:vec[i].y,rotation:vec[i].r,scale:vec[i].s,ease:'power2.in',duration:.42},.08+((i*37)%11)/110); });
  htl.to(tiles,{autoAlpha:0,duration:.14,ease:'none'},.3)
     .set(table,{autoAlpha:0},.45)
     .to('#logo',{scale:.72,y:-innerHeight*.12,autoAlpha:0,duration:.45,ease:'power2.in'},.52)
     .to('#dark',{autoAlpha:.85,duration:.45,ease:'none'},.55)
     .to('#glow',{autoAlpha:0,duration:.2},.75);
  gsap.fromTo('.intro-block',{y:120},{y:0,ease:'power2.out',scrollTrigger:{trigger:'.about',start:'top bottom',end:'top 10%',scrub:.6}});

  /* ---------- ABOUT · manifesto reveals word by word while it stays on screen ---------- */
  var man=document.querySelector('.manifest');
  (function split(node){
    [].slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(part){
          if(!part) return;
          if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); return; }
          var s=document.createElement('span'); s.className='w'; s.textContent=part; frag.appendChild(s);
        });
        n.parentNode.replaceChild(frag,n);
      } else if(n.nodeType===1 && n.tagName!=='svg'){
        if(n.classList.contains('pill')){ n.classList.add('w'); } else split(n);
      }
    });
  })(man);
  var words=man.querySelectorAll('.w');
  var mtl=gsap.timeline({scrollTrigger:{trigger:'#introScroll',start:'top 75%',end:'bottom 90%',scrub:.5}});
  mtl.from('.about .eyebrow',{x:-30,opacity:0,duration:.1},0)
     .fromTo(words,{opacity:.12,y:14},{opacity:1,y:0,stagger:.03,duration:.12,ease:'power1.out'},0.04)
     .to('.scrib path',{strokeDashoffset:0,duration:.15,ease:'none'},'-=.35')
     .fromTo('.pill',{scale:.6,rotation:-8},{scale:1,rotation:0,duration:.12,ease:'back.out(3)'},.06)
     .fromTo('#peek',{xPercent:110,rotation:14},{xPercent:0,rotation:0,duration:.35,ease:'power2.out'},0.02)
     .to({},{duration:.25});
  gsap.from('.lead',{opacity:0,y:40,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.lead',start:'top 88%'}});

  /* ---------- DECK · cards fall onto the pile ---------- */
  var cards=gsap.utils.toArray('.card'), count=document.getElementById('deckCount');
  var rs=[-3,2.4,-1.6];
  gsap.set(cards,{rotation:function(i){return rs[i];}});
  gsap.set(cards.slice(1),{y:function(){return innerHeight*1.05;},rotation:function(i){return i%2?-16:16;}});
  var dtl=gsap.timeline({scrollTrigger:{trigger:'#deckScroll',start:'top top',end:'bottom bottom',scrub:.6,
    onUpdate:function(st){ var k=Math.min(cards.length-1,Math.floor(st.progress*cards.length*1.02)); count.textContent='0'+(k+1)+' / 0'+cards.length; }}});
  dtl.from(cards[0],{y:innerHeight*.9,rotation:-18,duration:1,ease:'power3.out'},0)
     .from(cards[0].querySelector('.tape'),{scaleX:0,duration:.3},.7);
  cards.slice(1).forEach(function(c,i){
    var at=1.3+i*1.5;
    dtl.to(c,{y:0,rotation:rs[i+1],duration:1,ease:'power3.out'},at)
       .from(c.querySelector('.tape'),{scaleX:0,duration:.3},at+.75);
    cards.slice(0,i+1).forEach(function(prev,j){ dtl.to(prev,{scale:'-=0.05',y:'-=22',duration:1,ease:'power2.out'},at); });
  });
  dtl.to({},{duration:.8});

  /* ---------- DEPTH · loose paper scraps drifting at different speeds ---------- */
  var scr=document.getElementById('scraps'), P2=['naranja','lima','rosa','azul','washi','lunares','holografico','cuadriculado'];
  for(var q=0;q<12;q++){
    var e=document.createElement('i'), sz=gsap.utils.random(26,74,1);
    e.className='scrap'; e.style.width=sz+'px'; e.style.height=Math.round(sz*gsap.utils.random(.6,1.2))+'px';
    e.style.left=gsap.utils.random(-4,96)+'%'; e.style.top=gsap.utils.random(4,96)+'%';
    e.style.backgroundImage='url(img/papel/'+(P2[q%P2.length]==='rosa'?'seda_rosa':P2[q%P2.length])+'.webp)';
    scr.appendChild(e);
    gsap.set(e,{rotation:gsap.utils.random(-40,40)});
    gsap.to(e,{y:-gsap.utils.random(200,900),rotation:'+='+gsap.utils.random(-120,120),ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});
  }

  /* ---------- CLOSE ---------- */
  var ctl=gsap.timeline({scrollTrigger:{trigger:'.close',start:'top 85%',end:'top 30%',scrub:.6}});
  ctl.from('.close .pose',{y:120,rotation:-20,scale:.6,opacity:0,ease:'back.out(1.6)'},0)
     .from('.close h2',{scale:1.6,opacity:0,y:40,ease:'power3.out'},.1)
     .from('.close .ctas',{y:40,opacity:0,ease:'power2.out'},.3);


  /* ---------- CLIENTES ---------- */
  var feat=document.getElementById('cliFeat'), mask=document.getElementById('cliMask'), letters=gsap.utils.toArray('#cli-h span');
  [].forEach.call(feat.querySelectorAll('img'),function(im){ if(im.decode) im.decode().catch(function(){}); });
  function maskOrigin(){
    var i=letters[2].getBoundingClientRect(), m=mask.getBoundingClientRect(), y=gsap.getProperty(letters[2],'y')||0;
    gsap.set(mask,{transformOrigin:(i.left+i.width/2-m.left)+'px '+(i.top+i.height*.66-m.top)+'px'});
  }
  maskOrigin(); if(document.fonts) document.fonts.ready.then(function(){ gsap.set(letters,{clearProps:'transform'}); maskOrigin(); ScrollTrigger.refresh(); });
  var ftl=gsap.timeline({scrollTrigger:{trigger:'#cliIntro',start:'top top',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}});
  ftl.fromTo(letters,{yPercent:120,rotation:function(i){return (i%2?18:-18);},opacity:0},{yPercent:0,rotation:0,opacity:1,stagger:.025,duration:.22,ease:'back.out(1.6)'},0)
     .fromTo('#scene',{scale:1.3},{scale:1,ease:'none',duration:1},0)
     .fromTo('#scene .p-main',{xPercent:-50,x:0,y:0,yPercent:-42,rotation:-4},{xPercent:-50,x:0,y:0,yPercent:-49,rotation:2,ease:'none',duration:1},0)
     .fromTo('#scene img:not(.p-main)',{y:function(i){return [40,-30,50,-40,30,-20][i];},rotation:function(i){return [-8,6,-5,7,-6,5][i];}},{y:function(i){return [-40,30,-50,40,-30,20][i];},rotation:0,ease:'none',duration:1},0)
     .fromTo('.cli-sub',{opacity:0,y:20},{opacity:1,y:0,duration:.1},.16)
     .to('.cli-sub',{opacity:0,y:-10,duration:.06},.34)
     .fromTo(mask,{scale:1},{scale:90,ease:'power3.in',duration:.46},.34)
     .to('#cliFlash',{opacity:.85,duration:.03,ease:'none'},.78)
     .set(mask,{autoAlpha:0},.81)
     .to('#cliFlash',{opacity:0,duration:.12,ease:'power2.out'},.81)
     .fromTo('.cli-cap',{opacity:0,y:40},{opacity:1,y:0,duration:.12},.86);
  gsap.set('.cli-cap',{opacity:0});

  var row=document.getElementById('mq'), words=['Gracias por confiar','✦','Cumples','✦','Regalos','✦','Emprendimientos','✦','Hecho a mano','✦'];
  var one=words.map(function(w){ return w==='✦'?'<i>✦</i>':'<span>'+w+'</span>'; }).join('');
  row.innerHTML=one+one+one;
  gsap.fromTo(row,{xPercent:0},{xPercent:-40,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:.4}});

  /* horizontal polaroid gallery: enters from the right, depth parallax, wind tilt */
  var travel=trackW+innerWidth*.05;
  document.getElementById('lineScroll').style.height=(travel*1.1+innerHeight)+'px';
  var lc=document.getElementById('lineCount');
  var gtl=gsap.timeline({scrollTrigger:{trigger:'#lineScroll',start:'top top',end:'bottom bottom',scrub:.8,
      onUpdate:function(st){ lc.textContent=('0'+Math.min(23,1+Math.floor(st.progress*23))).slice(-2)+' / 23';
        var v=gsap.utils.clamp(-10,10,st.getVelocity()/-220);
        gsap.to(polEls,{rotation:function(i,el){ return +el.dataset.r+v*(+el.dataset.d); },duration:.7,ease:'power2.out',overwrite:'auto'}); }}});
  gtl.fromTo(track,{x:innerWidth*.92},{x:innerWidth*.96-trackW,ease:'none',duration:1},0)
     .fromTo('#lineBar',{scaleX:0},{scaleX:1,ease:'none',duration:1},0)
     .fromTo('.line-head',{opacity:1},{opacity:0,duration:.08},.06);
  polEls.forEach(function(el){ var d=+el.dataset.d; gtl.fromTo(el,{x:(d-1)*innerWidth*.25,y:0},{x:-(d-1)*innerWidth*.25,y:(1-d)*60,ease:'none',duration:1},0); });

  /* polaroid hover: lift, 3D tilt to the cursor, moving glare, spotlight */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    gsap.set(polEls,{transformPerspective:900});
    var lastScroll=0; addEventListener('scroll',function(){ lastScroll=performance.now(); var on=track.querySelector('.pol.on'); if(on) on.dispatchEvent(new Event('pointerleave')); },{passive:true});
    var calm=function(){ return performance.now()-lastScroll>220; };
    polEls.forEach(function(el){
      var rx=gsap.quickTo(el,'rotationX',{duration:.5,ease:'power3'}), ry=gsap.quickTo(el,'rotationY',{duration:.5,ease:'power3'}), z0=el.style.zIndex;
      el.addEventListener('pointermove',function(){ if(!el.classList.contains('on') && calm()) el.dispatchEvent(new Event('pointerenter')); });
      el.addEventListener('pointerenter',function(){ if(!calm()) return; el.classList.add('on'); track.classList.add('dim'); el.style.zIndex=60; gsap.to(el,{scale:1.14,duration:.6,ease:'expo.out',overwrite:'auto'}); });
      el.addEventListener('pointermove',function(e){ if(!el.classList.contains('on')) return; var r=el.getBoundingClientRect(), px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
        ry((px-.5)*24); rx(-(py-.5)*20); el.style.setProperty('--gx',(px*100)+'%'); el.style.setProperty('--gy',(py*100)+'%'); });
      el.addEventListener('pointerleave',function(){ if(!el.classList.contains('on')) return; el.classList.remove('on'); track.classList.remove('dim'); el.style.zIndex=z0; rx(0); ry(0); gsap.to(el,{scale:1,duration:.6,ease:'expo.out',overwrite:'auto'}); });
    });
  } else {
    polEls.forEach(function(el){
      el.addEventListener('pointerdown',function(){ gsap.to(el,{scale:.95,duration:.15}); });
      ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ el.addEventListener(ev,function(){ gsap.to(el,{scale:1,duration:.5,ease:'back.out(3)'}); }); });
    });
  }

  var rT; addEventListener('resize',function(){ clearTimeout(rT); rT=setTimeout(function(){ ScrollTrigger.refresh(); },250); });
})();
