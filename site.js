const get = id => document.getElementById(id);
const galleries = {
  shop: [['shop','역 앞 아침 영업'],['opening','새 편의점 열기'],['layout','매장 배치'],
    ['price','가격과 행사'],['school','학교 앞 점심시간'],['night','심야 골목의 저녁']],
  legion: [['legion','원정 시작'],['legion-battle','보스 전투'],['legion-team','부대 편성'],
    ['legion-cards','카드 뽑기'],['legion-boss','수정 광산 전투']],
  case: [['case-title','빵집 골목'],['case-sound','사라진 딸기 케이크'],
    ['case-square','광장의 멈춘 시계'],['case-book','사건 수첩']]
};
let shots=galleries.shop, game='딸랑24';
let index = 0;
function show(i){
  index = (i+shots.length)%shots.length;
  const [file,title] = shots[index];
  get('shot').src='assets/'+file+'.webp';
  get('shot').alt=game+' '+title;
  get('caption').textContent=title+(shots.length>1?'  ·  '+(index+1)+' / '+shots.length:'');
}
document.querySelectorAll('[data-gallery]').forEach(el=>el.onclick=()=>{
  shots=galleries[el.dataset.gallery];
  game=el.closest('article').querySelector('h3').textContent;
  get('gameTitle').textContent=game;
  get('gallery').setAttribute('aria-label',game+' 개발 화면');
  get('gallery').classList.toggle('landscape',el.dataset.gallery==='legion');
  get('prev').hidden=get('next').hidden=shots.length===1;
  show(0);
  get('gallery').showModal();
});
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
get('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText('dingling24.studio@gmail.com');
    get('copy').textContent='복사 완료';
  }catch{window.prompt('이메일 주소를 복사해 주세요','dingling24.studio@gmail.com')}
  setTimeout(()=>get('copy').textContent='주소 복사',2000);
};
