// Local navigation and accessible image viewer. No external dependencies.
(() => {
 const q=(s)=>document.querySelector(s);
 function jump(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const mobile=matchMedia('(max-width:999px)').matches;const node=document.getElementById((mobile?'m-':'d-')+id);if(node)node.scrollIntoView({block:'start'});}
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')!=='#'){const id=a.hash.slice(1);const target=document.getElementById((matchMedia('(max-width:999px)').matches?'m-':'d-')+id);if(target){e.preventDefault();location.hash=id;target.scrollIntoView({block:'start'});}}});
 window.addEventListener('hashchange',jump);window.addEventListener('load',jump);window.addEventListener('popstate',jump);
 const dialog=q('#viewer'), photo=q('#viewer-image'), original=q('#viewer-original'), close=q('#viewer-close');let opener;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(!b)return;opener=b;photo.src=b.dataset.image;photo.alt=b.getAttribute('aria-label')||'Original project screen';original.href=b.dataset.image;dialog.showModal();close.focus();});
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{photo.removeAttribute('src');opener?.focus();});
})();