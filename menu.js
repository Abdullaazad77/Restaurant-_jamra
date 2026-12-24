const $=s=>document.querySelector(s)
const icons=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M2 10C2 0 22 0 22 10Z M3 17h18q0 5-5 5H8q-5 0-5-5 M2 14q2-2 5 0t5 0 5 0 5 0 M9 7h.1 M14 6h.1',
'M3 5Q12-1 21 5L12 22Z M5 9Q12 4 19 9 M10 11h1 M13 15h.2',
'M5 10l2 12h10l2-12q-7 5-14 0 M6 10L4 4l3-1 2 8 M10 11V2h4v9 M15 11l2-8 3 1-2 6',
'M4 7h16l-2 15H6z M12 7l2-5h5 M6 13h12',
'M3 21v-9q3-6 6 0 3-6 6 0 3-6 6 0v9z M3 16h18 M12 9V6 M12 3V2',
'M4 7h16l1 14H3z M8 10V6a4 4 0 0 1 8 0v4',
'M17 17l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
'M12 21L3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',
'M5 12h14 M12 5v14','M19 12H4l6-6 M4 12l6 6']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const food=[
['burger','برجر جمرة',1,7500,'لحم مشوي، شيدر، خس وصوص جمرة الخاص'],
[1,'دبل سماش',1,10000,'قطعتا لحم، جبنة ذائبة وشرائح لحم مدخن'],
[3,'بيتزا باربكيو',2,12000,'دجاج مشوي، موزاريلا وصوص الباربكيو'],
[6,'وجبة كرسبي',1,8500,'دجاج مقرمش، خس ومايونيز مع بطاطس'],
[11,'وجبة جمرة',1,9500,'برجر لحم بالجبن مع بطاطس ذهبية مقرمشة'],
[2,'بطاطس جمرة',3,3500,'بطاطس مقلية بصوص الجبن والأعشاب'],
[4,'كوكتيل استوائي',4,4000,'مزيج منعش من المانجو والبرتقال والليمون'],
[5,'براوني بالآيس كريم',5,6000,'براوني دافئ مع آيس كريم الفانيلا والكراميل'],
[10,'كلاسيك برجر',1,6000,'لحم مشوي مع الخس والطماطم والمخلل'],
[9,'تشيكن سلو',1,7000,'دجاج مقرمش وسلطة الملفوف بصوص حار'],
[8,'كيكة الشوكولاتة',5,4500,'شريحة كيك بطبقات من كريمة الشوكولاتة'],
[0,'وجبة لشخصين',1,16000,'قطعتا برجر لحم مع مشروبين غازيين']]
const categories=['الكل','برجر','بيتزا','مقبلات','مشروبات','حلويات']
const search=$('input'), modal=$('dialog'), likes=new Set()
let category=0, saved=false
const money=n=>n.toLocaleString('en-US')+' د.ع'
$('nav').innerHTML=categories.map((name,i)=>`<button onclick="selectCategory(${i})">${icon(i)}${name}</button>`).join('')
function selectCategory(i){
 category=i
 saved=false
 search.value=''
 render()
}
function render(){
 $('#saved').setAttribute('aria-pressed',saved)
 $('h1').textContent=saved?'المفضلة':'المنيو'
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',!saved&&i===category))
 $('#grid').innerHTML=food.map(([pic,name,type,price,desc],i)=>{
 if((saved?!likes.has(i):category&&category!==type)||!(name+' '+desc).includes(search.value.trim()))return ''
 return `<article><button class="dish" onclick="details(${i})"><img src="${pic}.jpg" alt=""><b>${name}</b><strong>${money(price)}</strong></button>
 <button class="heart" aria-label="مفضلة ${name}" aria-pressed="${likes.has(i)}" onclick="like(${i},this)">${icon(8)}</button></article>`
 }).join('')||`<p class="empty">${saved&&!likes.size?'اضغط على القلب لحفظ أطباقك المفضلة':'ما لقينا طبق بهذا الاسم'}</p>`
}
function like(i,button){
 likes.has(i)?likes.delete(i):likes.add(i)
 button.setAttribute('aria-pressed',likes.has(i))
 if(saved)render()
}
$('#saved').onclick=()=>{saved=!saved;category=0;search.value='';render()}
search.oninput=render
function show(content){
 $('#body').innerHTML=content
 modal.showModal()
}
function details(i){
 const [pic,name,,price,desc]=food[i]
 show(`<img src="${pic}.jpg" alt=""><section><h2 id="title">${name}</h2><p>${desc}</p><strong>${money(price)}</strong></section>`)
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#info').onclick=()=>show('<section><h2 id="title">جمرة · بغداد</h2><p>برجر على الفحم، بيتزا ومقبلات بنكهة جمرة الخاصة.</p><p>يوميًا من ١٢ الظهر حتى ١ بعد منتصف الليل</p><small>مطعم افتراضي لعرض تصميم المنيو</small></section>')
const slides=[0,2,7]
let current=0
$('#dots').innerHTML=slides.map((id,j)=>`<button aria-label="${food[id][1]}" onclick="slide(${j})"></button>`).join('')
function slide(k){
 current=(k+slides.length)%slides.length
 const i=slides[current], [pic,name,,price]=food[i]
 $('#banner').src=pic+'.jpg'
 $('#headline').textContent=name
 $('#price').textContent=money(price)
 $('#feature').onclick=()=>details(i)
 document.querySelectorAll('#dots button').forEach((b,j)=>b.setAttribute('aria-pressed',j===current))
}
let startX
$('#feature').onpointerdown=e=>startX=e.clientX
$('#feature').onpointerup=e=>{
 const dx=e.clientX-startX
 if(Math.abs(dx)>45){
  slide(current+Math.sign(dx))
  $('#feature').onclick=null
  setTimeout(()=>slide(current),300)
 }
}
slide(0)
render()
