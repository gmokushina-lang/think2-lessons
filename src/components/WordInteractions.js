// Pointer-based dragging stays inside the page, including during screen sharing.
// Every drag action also has a click/keyboard alternative.
export function bindWordInteractions(host,{choose,assign}){
 let drag=null,ghost=null,over=null,suppressClick=false;
 host.addEventListener('click',e=>{const source=e.target.closest('[data-token-word]'),target=e.target.closest('[data-drop-key]');if(suppressClick){suppressClick=false;return;}if(source){choose(source.dataset.tokenWord);return;}if(target)assign(target.dataset.dropKey);});
 host.addEventListener('pointerdown',e=>{const source=e.target.closest('[data-token-word]');if(!source||e.button!==0)return;drag={source,word:source.dataset.tokenWord,x:e.clientX,y:e.clientY,id:e.pointerId,started:false};source.setPointerCapture(e.pointerId);});
 host.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.started&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){drag.started=true;ghost=document.createElement('div');ghost.className='word-drag-ghost';ghost.textContent=drag.word;document.body.append(ghost);}if(!drag.started)return;e.preventDefault();ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';over?.classList.remove('drag-over');over=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop-key]');over?.classList.add('drag-over');});
 const end=e=>{if(!drag)return;const d=drag,target=over;over?.classList.remove('drag-over');over=null;ghost?.remove();ghost=null;drag=null;if(d.source.hasPointerCapture(e.pointerId))d.source.releasePointerCapture(e.pointerId);if(d.started){suppressClick=true;if(target)assign(target.dataset.dropKey,d.word);setTimeout(()=>{suppressClick=false;},0);}};
 host.addEventListener('pointerup',end);host.addEventListener('pointercancel',()=>{over?.classList.remove('drag-over');ghost?.remove();drag=null;over=null;ghost=null;});
}
