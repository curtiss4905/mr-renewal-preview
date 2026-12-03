// 이미지 원본 전체 보이기: .fit 안 이미지 뒤에 같은 이미지를 흐리게 깔기
document.querySelectorAll('.fit').forEach(f=>{const i=f.querySelector('img');if(!i)return;i.classList.add('fg');const b=i.cloneNode();b.className='bg';b.alt='';b.setAttribute('aria-hidden','true');f.insertBefore(b,i)});
// 스크롤 등장
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// 모바일 메뉴
const bg=document.querySelector('.burger'),mn=document.querySelector('.mnav');
if(bg&&mn){bg.addEventListener('click',()=>mn.classList.toggle('open'));mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mn.classList.remove('open')))}
// 문의 폼 → mailto
document.querySelectorAll('form.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);const svc=d.getAll('svc').join(', ');
const lines=[['회사명',d.get('co')],['담당자',d.get('name')],['연락처',d.get('tel')],['이메일',d.get('mail')],['관심 분야',svc],['월 광고비',d.get('budget')],['문의 내용',d.get('msg')]].filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n');
const subj=(f.dataset.subject||'[홈페이지 문의]')+' '+(d.get('co')||'');
location.href='mailto:contact@mindrepublic.co.kr?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines)}));
if(location.search.includes('shot'))document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
if(location.search.includes('shot')){const h=document.querySelector('.hero');if(h)h.style.minHeight='805px'}
