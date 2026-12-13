const box=document.querySelector('output')
if(box){
 const form=document.querySelector('.tools'),q=form.querySelector('input'),tag=form.querySelector('select'),all=[...document.querySelectorAll('[data-lot]')]
 const params=new URLSearchParams(location.search)
 q.value=params.get('q')||''
 if([...tag.options].some(o=>o.value===params.get('group')))tag.value=params.get('group')
 function render(){
 let n=0
 for(const row of all){
 row.hidden=!(row.textContent+' '+row.dataset.lot+' '+(row.closest('main')&&row.dataset.extra||'')).toLowerCase().includes(q.value.trim().toLowerCase())||!!tag.value&&!row.dataset.tag.split('|').includes(tag.value)
 if(!row.hidden)n++
 }
 let zh=false
 try{zh=JSON.parse(localStorage.getItem('archive-'+document.body.className)||'{}').zh}catch{}
 box.textContent=zh?(n?'显示 '+n+' / '+all.length+' 条':'未找到匹配条目，请核对批号或重置条件。'):n?n+' of '+all.length+' results':'No matches. Check the lot number or reset the filters.'
 const url=new URL(location.href)
 for(const [key,val] of [['q',q.value],['group',tag.value]])val?url.searchParams.set(key,val):url.searchParams.delete(key)
 if(location.protocol==='https:')history.replaceState(null,'',url)
 }
 form.oninput=render;form.onchange=render;form.onsubmit=e=>{e.preventDefault();render()};form.onreset=e=>{e.preventDefault();q.value=tag.value='';render()};render()
}
