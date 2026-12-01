/* Interacciones adicionales del capítulo Mimi */
(()=>{
 const addPhoto=(host,index,slot)=>{const f=MIMI.frames[index];host.append(photo(slot,'♡',f.label));setPhoto(slot,f.src);};
 [2,18].forEach((index,i)=>{const fig=node('figure');addPhoto(fig,index,'mimiCompare'+i);fig.append(node('figcaption','',i?'Y ahora…':'Cuando eras chiquitita…'));$('mimiCompare').append(fig);setPhoto('mimiCompare'+i,MIMI.frames[index].src);});
 addPhoto($('mimiScoutPhoto'),17,'mimiScout');addPhoto($('mimiHandPhoto'),24,'mimiHand');
 $('mimiScoutWish').addEventListener('click',()=>{$('mimiScoutMessage').textContent='Por muchas más aventuras en nuestra familia Scout, mi amor. ¡Siempre lista! ♡';burstAt($('mimiScoutWish'),25);});
 document.querySelectorAll('[data-mimi-answer]').forEach(b=>b.addEventListener('click',()=>{$('mimiQuizAnswer').textContent=b.dataset.mimiAnswer==='nose'?'¡Ya sabía! 😂 Ay, Mimi, te amo.':'¿Segura, Mimi? ¿No me vas a decir «no sé»? 😂';burstAt(b,12);}));
 addPhoto($('mimiAnimePhoto'),16,'mimiAnime');$('mimiJewel').addEventListener('click',()=>{$('mimiJewelMessage').hidden=false;$('mimiJewel').setAttribute('aria-expanded','true');burstAt($('mimiJewel'),25);});
 const visited=new Set();
 const hosts=[$('timeline').children[0]?.querySelector('.moment-text'),$('pelicula').querySelector('.wrap'),$('mimiThenNow'),$('mimiScout'),$('mimiQuiz'),$('mimiHand'),$('regalo').querySelector('.wrap')];
 hosts.forEach((host,i)=>{if(!host)return;const orb=node('button','mimi-orb');orb.type='button';orb.setAttribute('aria-label','Esfera de '+(i+1)+' estrellas');orb.setAttribute('aria-pressed','false');orb.append(node('span','','★'.repeat(i+1)));const note=node('p','mimi-orb-note');note.hidden=true;note.setAttribute('aria-live','polite');host.append(orb,note);orb.addEventListener('click',()=>{visited.add(i);orb.setAttribute('aria-pressed','true');note.hidden=false;note.textContent=MIMI.orbs[i];$('mimiOrbMessage').textContent=MIMI.orbs[i];$('mimiOrbStatus').textContent='🐉 Esferas encontradas · '+visited.size+'/7';burstAt(orb,18);if(visited.size===7){$('mimiOrbFinal').hidden=false;note.textContent=MIMI.orbs[i]+' ¡Misión cumplida! Volvé a la sección Mimi para descubrir tu deseo final.';burstAt(orb,40);}});});
})();
