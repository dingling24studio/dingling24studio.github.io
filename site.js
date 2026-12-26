const get = id => document.getElementById(id);
const shots = [['shop','낮 영업'],['layout','매장 배치'],['price','가격과 행사'],['snow','눈 내리는 날'],['night','새벽 영업']];
let index = 0;
function show(i){
  index = (i+shots.length)%shots.length;
  const [file,title] = shots[index];
  get('shot').src='assets/'+file+'.png';
  get('shot').alt='딸랑24 '+title;
  get('caption').textContent=title+'  ·  '+(index+1)+' / '+shots.length;
}
document.querySelectorAll('#open,.phone').forEach(el=>el.onclick=()=>{show(0);get('gallery').showModal()});
get('prev').onclick=()=>show(index-1);
get('next').onclick=()=>show(index+1);
get('gallery').onkeydown=e=>{
  if(e.key==='ArrowLeft')show(index-1);
  if(e.key==='ArrowRight')show(index+1);
};
let start;
get('shot').ontouchstart=e=>{start=e.touches[0].clientX};
get('shot').ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-start;
  if(Math.abs(dx)>45)show(index-Math.sign(dx));
};
document.querySelectorAll('[data-info]').forEach(el=>el.onclick=()=>{
  for(const id of ['terms','privacy'])get(id).hidden=id!==el.dataset.info;
  get('info').showModal();
});
get('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText('dingling24.studio@gmail.com');
    get('copy').textContent='복사 완료';
  }catch{window.prompt('이메일 주소를 복사해 주세요','dingling24.studio@gmail.com')}
  setTimeout(()=>get('copy').textContent='주소 복사',2000);
};
