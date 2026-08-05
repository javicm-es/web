
const c=document.getElementById('cursor');setInterval(()=>c.style.visibility=c.style.visibility==='hidden'?'visible':'hidden',500);
document.querySelector('.red').onclick=()=>document.querySelector('.window').style.display='none';
document.querySelector('.yellow').onclick=()=>document.querySelector('.window').style.transform='scale(.1)';
document.querySelector('.green').onclick=()=>{
 const w=document.querySelector('.window');
 if(w.classList.toggle('max')){w.style.position='fixed';w.style.inset='10px';w.style.width='auto';w.style.height='auto';}
 else{location.reload();}
};
