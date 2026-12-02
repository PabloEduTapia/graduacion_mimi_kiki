/* Interacciones adicionales del capítulo Mimi */
(()=>{
 const addPhoto=(host,filename,slot,label)=>{
   if(!host)return;
   host.append(photo(slot,'♡',label));
   setPhoto(slot,'assets/fotos/mia/'+filename);
 };
 const compare=[['01-en-mis-brazos.webp','Cuando eras chiquitita…'],['19-iglesia-actual.webp','Y ahora…']];
 compare.forEach(([filename,label],i)=>{const fig=node('figure');addPhoto(fig,filename,'mimiCompare'+i,label);fig.append(node('figcaption','',label));$('mimiCompare').append(fig);});
 addPhoto($('mimiScoutPhoto'),'18-scout.webp','mimiScout','Tu Promesa Scout');
 addPhoto($('mimiHandPhoto'),'25-de-la-mano.webp','mimiHand','Siempre de la mano');
 $('mimiScoutWish').addEventListener('click',()=>{$('mimiScoutMessage').textContent='Por muchas más aventuras en nuestra familia Scout, mi amor. ¡Siempre lista! ♡';burstAt($('mimiScoutWish'),25);});
 document.querySelectorAll('[data-mimi-answer]').forEach(b=>b.addEventListener('click',()=>{$('mimiQuizAnswer').textContent=b.dataset.mimiAnswer==='nose'?'¡Ya sabía! 😂 Ay, Mimi, te amo.':'¿Segura, Mimi? ¿No me vas a decir «no sé»? 😂';burstAt(b,12);}));
  const visited=new Set();
 const hosts=[$('timeline').children[0]?.querySelector('.moment-text'),$('pelicula').querySelector('.wrap'),$('mimiThenNow'),$('mimiScout'),$('mimiQuiz'),$('mimiHand'),$('regalo').querySelector('.wrap')];
 hosts.forEach((host,i)=>{if(!host)return;const orb=node('button','mimi-orb');orb.type='button';orb.setAttribute('aria-label','Esfera de '+(i+1)+' estrellas');orb.setAttribute('aria-pressed','false');orb.append(node('span','','★'.repeat(i+1)));const note=node('p','mimi-orb-note');note.hidden=true;note.setAttribute('aria-live','polite');host.append(orb,note);orb.addEventListener('click',()=>{visited.add(i);orb.setAttribute('aria-pressed','true');note.hidden=false;note.textContent=MIMI.orbs[i];$('mimiOrbMessage').textContent=MIMI.orbs[i];$('mimiOrbStatus').textContent='🐉 Esferas encontradas · '+visited.size+'/7';burstAt(orb,18);if(visited.size===7){$('mimiOrbFinal').hidden=false;note.textContent=MIMI.orbs[i]+' ¡Misión cumplida! Volvé a la sección Mimi para descubrir tu deseo final.';burstAt(orb,40);}});});
})();
