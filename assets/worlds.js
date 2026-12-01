(()=>{const hero=document.querySelector('.hero');if(!hero)return;const layer=document.createElement('div');layer.className='world-decoration';layer.setAttribute('aria-hidden','true');const eri=document.body.classList.contains('world-eri');for(let i=0;i<24;i++){const p=document.createElement('i');p.textContent=eri?['✿','♡','✧'][i%3]:['❀','✦','♡'][i%3];p.style.setProperty('--left',i*47%100+'%');p.style.setProperty('--size',12+i%5*5+'px');p.style.setProperty('--duration',13+i%9+'s');p.style.setProperty('--delay',-i*1.7+'s');layer.append(p);}hero.prepend(layer);const flowers=document.querySelector('#ohanaFlowers');if(flowers){const msgs=CONFIG.ohanaMessages||CONFIG.wishes.slice(0,5);const seen=new Set();msgs.forEach((msg,i)=>{const b=document.createElement('button');b.textContent='✿';b.type='button';b.setAttribute('aria-label','Flor '+(i+1));b.setAttribute('aria-pressed','false');flowers.append(b);b.addEventListener('click',()=>{seen.add(i);b.setAttribute('aria-pressed','true');document.querySelector('#ohanaMessage').textContent=msg;document.querySelector('#ohanaCount').textContent=seen.size===msgs.length?'¡Las encontraste todas! ♡':seen.size+' de 5 flores';burstAt(b,20);});});}})();
(()=>{if(document.querySelector('#scrollTopBtn'))return;const btn=document.createElement('button');btn.id='scrollTopBtn';btn.className='scroll-top';btn.type='button';btn.setAttribute('aria-label','Subir arriba');btn.textContent='↑';document.body.append(btn);const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const toggle=()=>btn.classList.toggle('show',window.scrollY>520);addEventListener('scroll',toggle,{passive:true});addEventListener('resize',toggle);btn.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));toggle();})();

/* V7.13 · Reproductor compacto */
(()=>{
 const bar=document.getElementById('musicbar');if(!bar||document.getElementById('musicExpand'))return;
 const toggle=document.createElement('button');toggle.type='button';toggle.id='musicExpand';toggle.className='music-expand';toggle.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/></svg>';bar.prepend(toggle);
 let timer=0,keyboard=false,mouseInside=false;
 function setExpanded(open){clearTimeout(timer);bar.classList.toggle('music-expanded',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Achicar reproductor de música':'Expandir reproductor de música');toggle.title=open?'Achicar reproductor':'Controles de música';}
 function scheduleClose(){clearTimeout(timer);timer=setTimeout(()=>{if(!mouseInside&&!(keyboard&&bar.contains(document.activeElement)))setExpanded(false);},350);}
 setExpanded(false);bar.classList.add('music-compact-ready');
 document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboard=true;},true);
 document.addEventListener('pointerdown',e=>{keyboard=false;if(!bar.contains(e.target))setExpanded(false);},true);
 bar.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){mouseInside=true;setExpanded(true);}});
 bar.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){mouseInside=false;scheduleClose();}});
 bar.addEventListener('focusin',e=>{if(keyboard&&e.target!==toggle)setExpanded(true);});bar.addEventListener('focusout',scheduleClose);
 toggle.addEventListener('click',()=>{const open=!bar.classList.contains('music-expanded');setExpanded(open);if(open&&typeof ensureMusicFromGesture==='function')ensureMusicFromGesture();});
 bar.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('music-expanded')){e.stopPropagation();toggle.focus();setExpanded(false);}});
})();
/* V7.13 · Visor de fotos a pantalla completa */
(()=>{
 const screen=document.getElementById('filmScreen'),controls=document.querySelector('.film-controls'),film=screen?.closest('.film');if(!film||!controls||document.getElementById('filmFullscreen'))return;
 const expand=document.createElement('button');expand.type='button';expand.id='filmFullscreen';expand.className='film-fullscreen';
 const svg=path=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
 function updateButton(open){expand.innerHTML=svg(open?'M4 8h4V4m12 4h-4V4M8 20v-4H4m12 4v-4h4':'M8 4H4v4m12-4h4v4M4 16v4h4m12 0h4v-4');expand.title=open?'Salir de pantalla completa':'Pantalla completa';expand.setAttribute('aria-label',expand.title);expand.setAttribute('aria-pressed',String(open));}
 updateButton(false);controls.append(expand);
 const dialog=document.createElement('dialog');dialog.className='film-viewer';dialog.id='filmViewer';dialog.setAttribute('aria-label','Carrusel de fotos a pantalla completa');dialog.setAttribute('aria-modal','true');document.body.append(dialog);
 const close=document.createElement('button');close.type='button';close.className='film-viewer-close';close.textContent='×';close.setAttribute('aria-label','Cerrar pantalla completa');dialog.append(close);
 const marker=document.createElement('div');marker.setAttribute('aria-hidden','true');let opened=false,hadScrollLock=false,oldY=0,previousFocus=null,touch=null;
 function openViewer(){if(opened)return;opened=true;previousFocus=document.activeElement;oldY=window.scrollY;hadScrollLock=document.body.classList.contains('no-scroll');const rect=film.getBoundingClientRect(),style=getComputedStyle(film);marker.style.height=rect.height+'px';marker.style.margin=style.margin;film.before(marker);dialog.prepend(film);film.classList.add('film-expanded');updateButton(true);document.body.classList.add('no-scroll');try{dialog.showModal();}catch{dialog.setAttribute('open','');}close.focus({preventScroll:true});}
 function closeViewer(){if(!opened)return;opened=false;if(dialog.open){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}marker.replaceWith(film);film.classList.remove('film-expanded');updateButton(false);if(!hadScrollLock)document.body.classList.remove('no-scroll');window.scrollTo({top:oldY,behavior:'instant'});(previousFocus&&film.contains(previousFocus)?previousFocus:expand).focus({preventScroll:true});touch=null;}
 expand.addEventListener('click',()=>opened?closeViewer():openViewer());close.addEventListener('click',closeViewer);
 screen.addEventListener('click',()=>{if(!opened)openViewer();});screen.classList.add('film-zoomable');
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeViewer();});dialog.addEventListener('close',()=>{if(opened)closeViewer();});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeViewer();}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepFilm(e.key==='ArrowLeft'?-1:1);}});
 screen.addEventListener('touchstart',e=>{if(opened&&e.touches.length===1)touch={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
 screen.addEventListener('touchend',e=>{if(!opened||!touch)return;const p=e.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)stepFilm(dx<0?1:-1);},{passive:true});screen.addEventListener('touchcancel',()=>touch=null,{passive:true});
})();
