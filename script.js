const pages=[...document.querySelectorAll('.page')];
let current=0;
const counter=document.getElementById('counter');
const prev=document.getElementById('prev');
const next=document.getElementById('next');
function showPage(index){
  current=Math.max(0,Math.min(index,pages.length-1));
  pages.forEach((p,i)=>p.classList.toggle('active',i===current));
  counter.textContent=`${current+1} / ${pages.length}`;
  prev.disabled=current===0;
  next.disabled=current===pages.length-1;
  next.innerHTML=current===pages.length-1?'النهاية':'التالي <span>←</span>';
}
next.addEventListener('click',()=>showPage(current+1));
prev.addEventListener('click',()=>showPage(current-1));
document.getElementById('openEnvelope').addEventListener('click',e=>{
  e.currentTarget.classList.add('open');
  setTimeout(()=>showPage(1),650);
});
document.getElementById('restart').addEventListener('click',()=>showPage(0));
showPage(0);
