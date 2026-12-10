export function confirmAction(message){
 return new Promise(resolve=>{
  const previous=document.activeElement,shade=document.createElement('div');shade.className='confirm-shade';
  const panel=document.createElement('section');panel.className='confirm-panel';panel.setAttribute('role','alertdialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Confirm action');
  const heading=document.createElement('h2');heading.textContent='Before you reset…';const text=document.createElement('p');text.textContent=message;
  const row=document.createElement('div');const cancel=document.createElement('button');cancel.textContent='Cancel';const yes=document.createElement('button');yes.textContent='Confirm';yes.className='primary';row.append(cancel,yes);panel.append(heading,text,row);shade.append(panel);document.body.append(shade);
  const finish=value=>{document.removeEventListener('keydown',keys,true);shade.remove();previous?.focus();resolve(value);};
  const keys=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();finish(false);}if(e.key==='Tab'){e.preventDefault();(document.activeElement===cancel?yes:cancel).focus();}};
  cancel.onclick=()=>finish(false);yes.onclick=()=>finish(true);document.addEventListener('keydown',keys,true);cancel.focus();
 });
}
