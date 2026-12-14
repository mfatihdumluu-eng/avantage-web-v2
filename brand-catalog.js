/* V37 own-brand catalogue; deliberately no fabricated food label data. */
(()=>{const root=document.querySelector('#av37-catalog');if(!root)return;
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const items=(window.avBrandCatalog||[]).filter(p=>p&&p.active===true&&p.brand==='Avantage'&&p.id&&p.name);
const href=p=>'/market/avantage-urunleri/?urun='+encodeURIComponent(p.id);
const image=p=>p.image?'<img src="'+e(p.image)+'" alt="'+e(p.name)+'" loading="lazy">':'<div class="av37-brand-placeholder"><img src="/assets/avantage-brand.png" alt="Avantage"><small>Ambalaj görseli henüz eklenmedi</small></div>';
const card=p=>'<a class="av24-offer av37-brand-card" href="'+e(href(p))+'"><div class="av24-top"><span class="av24-tag">'+e(p.category||'Avantage')+'</span><span class="av24-tag">'+(p.preview?'Örnek ürün':'Reklam kaydı')+'</span></div><div class="av37-brand-photo">'+image(p)+'</div><strong class="av24-product-name">'+e(p.name)+'</strong><p class="av40-card-copy">'+e(p.description)+'</p><span class="av24-unit">'+e(p.nl||'')+' · '+e(p.unit||p.exampleUnit||'')+' (örnek)'+'</span><span class="av24-add">Ürünü keşfet →</span></a>';
const missing='<p class="av37-missing">Ambalajdan doğrulanmış bilgi henüz eklenmedi.</p>';
const field=v=>typeof v==='string'&&v.trim()?'<p>'+e(v)+'</p>':missing;
const nutritionKeys=[['energyKj','Enerji (kJ)'],['energyKcal','Enerji (kcal)'],['fat','Yağ (g)'],['saturates','Doymuş yağ (g)'],['carbs','Karbonhidrat (g)'],['sugars','Şekerler (g)'],['fiber','Lif (g)'],['protein','Protein (g)'],['salt','Tuz (g)']];
const requested=new URLSearchParams(location.search).get('urun');
if(requested){
const p=items.find(x=>x.id===requested);
if(!p){root.innerHTML='<a class="av37-back" href="/market/avantage-urunleri/">← Tüm ürünler</a><h1>Ürün bulunamadı</h1>';return;}
document.title='Avantage '+p.nl+' | Avantage Supermarkt';
root.classList.add('av41-detail');
const n=p.nutrition||{},verified=Boolean(n.basis&&nutritionKeys.some(([key])=>Number.isFinite(n[key])));
const related=items.filter(x=>x.id!==p.id).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,4);
const recipes=(window.avRecipes||[]).filter(r=>(p.recipeIds||[]).includes(r.id));
const pack=p.unit||p.exampleUnit||'';
const accent=/^#[0-9a-f]{6}$/i.test(p.accent||'')?p.accent:'#b71427';
root.style.setProperty('--av41-accent',accent);
root.classList.add('av42-detail','av43-detail');

const nutrition=verified?'<table><thead><tr><th>Besin öğesi</th><th>'+e(n.basis)+'</th></tr></thead><tbody>'+nutritionKeys.map(([key,label])=>'<tr><th scope="row">'+e(label)+'</th><td>'+(Number.isFinite(n[key])?e(n[key].toLocaleString('nl-NL')):'—')+'</td></tr>').join('')+'</tbody></table>':'<div class="av42-pending"><strong>Ambalaj verisi bekleniyor</strong><p>Enerji, yağ, karbonhidrat, protein ve tuz değerleri gerçek ürün etiketi doğrulandıktan sonra eklenecek.</p></div><details class="av42-nutrition-template"><summary>Besin değerleri tablosunu göster</summary><table><thead><tr><th>Besin öğesi</th><th>Değer</th></tr></thead><tbody>'+nutritionKeys.map(([key,label])=>'<tr><th scope="row">'+e(label)+'</th><td>—</td></tr>').join('')+'</tbody></table></details>';
function accordion(id,label,content,open=false){return '<details class="av43-accordion" id="'+id+'"'+(open?' open':'')+'><summary><span>'+e(label)+'</span><span class="av43-chevron" aria-hidden="true"></span></summary><div class="av43-content">'+content+'</div></details>';}
root.innerHTML='<nav class="av41-crumb" aria-label="Sayfa yolu"><a href="/market/">Ana sayfa</a><span> / </span><a href="/market/avantage-urunleri/">Avantage ürünleri</a><span> / </span><span>'+e(p.name)+'</span></nav>'+
'<section class="av42-hero"><div class="av42-visual"><span class="av42-brand-stamp">AVANTAGE<br><b>Eigen merk</b></span><div class="av42-pack">'+image(p)+'</div><div class="av42-visual-footer"><span>Temsili ambalaj</span><button type="button" class="av41-zoom" aria-label="Ambalaj görselini büyüt">＋ Büyüt</button></div></div><div class="av42-summary"><p class="av42-kicker">'+e(p.category||'Avantage')+' <span>·</span> ONZE EIGEN MERK</p><h1>'+e(p.nl||p.name)+'</h1><p class="av42-subtitle">Avantage · '+e(p.name)+'</p><p class="av42-description">'+e(p.description)+'</p><div class="av42-quantity"><strong>'+e(pack||'—')+'</strong><span>'+(!p.unit?'Örnek ambalaj boyutu':'Net miktar')+'</span></div><div class="av42-chips">'+(p.uses||[]).map(u=>'<span>'+e(u)+'</span>').join('')+'</div><a class="av41-primary" href="/market/magazalar/">Mağazalarımız →</a><p class="av42-note">Katalog önizlemesi · Ambalaj ve örnek bilgiler doğrulanmış ürün etiketi değildir. Stok teyit edilmedi.</p></div></section>'+
'<section class="av43-information" aria-label="Ürün bilgileri"><h2>Ürün hakkında</h2>'+
accordion('av41-info','Ürün açıklaması',field(p.description),true)+
accordion('av43-ingredients','İçindekiler',p.ingredients?field(p.ingredients):'<p>'+e(p.exampleIngredients||'Bilgi hazırlanıyor')+'</p><small>Örnek içerik, gerçek ambalajdan doğrulanmadı.</small>')+
accordion('av43-allergens','Alerjen bilgileri',field(p.allergens))+
accordion('av41-nutrition','Besin değerleri',nutrition)+
accordion('av43-storage','Saklama koşulları',field(p.storage))+
accordion('av41-uses','Kullanım önerileri','<ul>'+ (p.uses||[]).map(u=>'<li>'+e(u)+'</li>').join('')+'</ul>')+
'</section>'+
(recipes.length?'<section class="av42-recipes"><div class="av42-heading"><h2>Bu ürünle tarifler</h2><a href="/market/tarifler/">Tüm tarifler →</a></div><div class="av41-recipe-grid">'+recipes.map(r=>'<a href="/market/tarifler/?tarif='+encodeURIComponent(r.id)+'"><img src="/assets/'+e(r.image)+'" alt="" loading="lazy"><div><small>Temsili malzeme görseli</small><h3>'+e(r.name)+'</h3><span>'+e(r.time)+' · Tarifi gör →</span></div></a>').join('')+'</div></section>':'<a class="av42-recipe-link" href="/market/tarifler/">Avantage Mutfak · Tarifleri keşfet →</a>')+
'<section id="av41-related" class="av42-related"><div class="av42-heading"><h2>Benzer Avantage ürünleri</h2><a href="/market/avantage-urunleri/">Tüm ürünler →</a></div><div class="av37-brand-grid">'+related.map(card).join('')+'</div></section>'+
(p.source&&p.source.startsWith('https://')?'<p class="av42-note">Kaynak: <a href="'+e(p.source)+'" target="_blank" rel="noopener noreferrer">Geçmiş reklam kaydı</a></p>':'')+
'<dialog class="av41-image-dialog" aria-label="Ambalaj görseli"><button class="av41-close" type="button" aria-label="Kapat">×</button>'+image(p)+'<p>Temsili ambalaj tasarımı</p></dialog>';
function openHash(){const id=location.hash.slice(1);const target=[...root.querySelectorAll('.av43-accordion')].find(el=>el.id===id);if(target){target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}}
openHash();window.addEventListener('hashchange',openHash);
const dialog=root.querySelector('.av41-image-dialog');root.querySelector('.av41-zoom').onclick=()=>{if(!dialog.open)dialog.showModal();};root.querySelector('.av41-close').onclick=()=>dialog.close();dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close();});
return;}
root.innerHTML='<p class="av37-kicker">ONZE EIGEN MERK</p><h1>Avantage markalı ürünler</h1><p class="av37-intro">Avantage etiketiyle sunulan ürünleri, içeriklerini, kullanım önerilerini ve ambalaj bilgilerini keşfedin.</p><div class="av37-brand-banner av40-hero"><img src="/assets/avantage-brand.png" alt="Avantage"><div><h2>Mutfağınızda Avantage</h2><p>10 ürünlük tasarım seçkisi. Ambalaj çizimleri, örnek gramajlar ve içerik önerileri gerçek ürün etiketi değildir.</p></div></div><div class="av37-catalog-tools"><label>Ürün ara<input type="search" id="av37-search" placeholder="Ürün adı"></label><label>Ürün grubu<select id="av37-category"><option value="">Tümü</option>'+[...new Set(items.map(p=>p.category).filter(Boolean))].map(x=>'<option>'+e(x)+'</option>').join('')+'</select></label></div><p id="av37-count" role="status"></p><div class="av37-brand-grid av40-grid" id="av37-products"></div><div id="av37-catalog-empty"></div>';
const search=root.querySelector('#av37-search'),cat=root.querySelector('#av37-category');function render(){const q=search.value.toLocaleLowerCase('tr').trim(),found=items.filter(p=>(!cat.value||p.category===cat.value)&&p.name.toLocaleLowerCase('tr').includes(q));root.querySelector('#av37-count').textContent=found.length+' katalog ürünü · örnekler dahil';root.querySelector('#av37-products').innerHTML=found.map(card).join('');root.querySelector('#av37-catalog-empty').innerHTML=found.length?'':items.length?'<p class="av37-missing">Aramanıza uygun ürün bulunamadı.</p>':'<div class="av37-info-grid"><section><h2>Ürün kataloğumuz hazırlanıyor</h2><p>Avantage markalı ürünlerin fotoğrafları ve doğrulanmış ambalaj bilgileri eklendikçe burada yayınlanacak.</p><a class="av24-add" href="/market/kampanyalar/">Haftalık fırsatları keşfet →</a></section><section><h2>Ürün bilgileri</h2><p>İçindekiler, alerjenler, besin değerleri ve saklama bilgileri doğrulanmadan yayınlanmaz.</p></section></div>';};search.oninput=render;cat.onchange=render;render();
})();
