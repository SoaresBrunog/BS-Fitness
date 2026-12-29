document.addEventListener('DOMContentLoaded', () => {
 const menu=document.querySelector('#menu-principal');
 const open=document.querySelector('.btn-menu');
 const close=document.querySelector('.btn-close');
 if(!menu || !open || !close)return;
 function fechar(focus=true){menu.classList.remove('aberto');open.setAttribute('aria-expanded','false');if(focus)open.focus();}
 open.addEventListener('click',()=>{menu.classList.add('aberto');open.setAttribute('aria-expanded','true');close.focus();});
 close.addEventListener('click',()=>fechar());
 document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.classList.contains('aberto'))fechar();});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>fechar(false)));
 window.addEventListener('resize',()=>{if(window.innerWidth>=1100)fechar(false);});
});
