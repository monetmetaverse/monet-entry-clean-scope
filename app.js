const items=[
 ['주방','싱크대 안팎, 후드와 상부장 포함 여부'],
 ['욕실','타일, 수전, 배수구와 물때 범위'],
 ['창문·창틀','방충망, 외창과 고층 작업 가능 여부'],
 ['방·거실','바닥, 걸레받이, 붙박이장 내부'],
 ['베란다·다용도실','바닥 배수구와 세탁실 범위'],
 ['추가 비용','스티커 제거, 심한 오염, 폐기물 처리']
];
const cards=document.querySelector('#cards');
const summary=document.querySelector('#summary');
const list=document.querySelector('#list');
const memo=document.querySelector('#memo');
items.forEach(([title,desc],i)=>{
 const label=document.createElement('label');label.className='card';
 const check=document.createElement('input');check.type='checkbox';check.value=String(i);
 const content=document.createElement('span'), b=document.createElement('b'), em=document.createElement('em');
 b.textContent=title;em.textContent=desc;content.append(b,em);label.append(check,content);cards.append(label);
 check.addEventListener('change',update);
});
function update(){
 const selected=[...cards.querySelectorAll('input:checked')].map(c=>items[Number(c.value)]);
 summary.textContent='확인할 항목 '+selected.length+'개';
 list.replaceChildren();
 selected.forEach(([title,desc])=>{const li=document.createElement('li');li.textContent=title+' · '+desc;list.append(li)});
 if(memo.value.trim()){const li=document.createElement('li');li.textContent='추가 메모 · '+memo.value.trim();list.append(li)}
 if(!selected.length&&!memo.value.trim()){const li=document.createElement('li');li.textContent='공간을 선택하면 여기에 표시됩니다.';list.append(li)}
}
memo.addEventListener('input',update);
document.querySelector('#reset').addEventListener('click',()=>{cards.querySelectorAll('input').forEach(c=>c.checked=false);memo.value='';update()});
document.querySelector('#print').addEventListener('click',()=>window.print());
update();
