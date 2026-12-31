const site = document.body.dataset.site;
const main = document.querySelector('#main');
const marketPage = document.body.dataset.page || 'home';
const marketLinks = [
  ['Kampanyalar', 'kampanyalar', 'Haftanın indirimli ürünlerini inceleyin.'],
  ['Kampanya Dergisi', 'dergi', 'Güncel dergiyi sayfa sayfa çevirin.'],
  ['Yemek Tarifleri', 'tarifler', 'Günlük sofralar için pratik tarifler.'],
  ['Avantage Ürünleri', 'avantage-urunleri', 'Kendi markamızın ürünlerini keşfedin.'],
  ['Mağazalarımız', 'magazalar', 'Şube adreslerini ve telefonlarını bulun.'],
  ['İş Başvurusu', 'kariyer', 'Avantage ekibine katılmak için başvurun.'],
  ['Hakkımızda', 'hakkimizda', 'Misyonumuzu ve vizyonumuzu keşfedin.'],
  ['İletişim', 'iletisim', 'Soru ve önerilerinizi iletin.']
];
const marketUrl = slug => `/market/${slug ? slug + '/' : ''}`;
const legacyPage = location.hash.slice(1);
if (site === 'market' && marketPage === 'home' && marketLinks.some(([, slug]) => slug === legacyPage)) {
  location.replace(marketUrl(legacyPage) + location.search);
}
const arrow = '<span class="arrow" aria-hidden="true"></span>';
const logo = '<span class="brand-mark" aria-hidden="true">a<span>.</span></span><span class="wordmark">avantage<span>.</span></span>';
const homeBrand = '<img class="av-home-logo" src="/assets/avantage-brand.png" alt="Avantage" width="170">';
const brandArt = {
  market: 'Alışveriş çantasında taze sebze, meyve ve ekmek',
  doner: 'Taze sebzelerle hazırlanmış döner dürüm'
};

const header = document.querySelector('#header');
header.innerHTML = `<div class="wrap header-inner">
  <a class="brand" href="${site === 'market' ? marketUrl() : '/'}" aria-label="${site === 'market' ? 'Avantage Süper Market ana sayfa' : 'Avantage ana sayfa'}">${site === 'market' ? homeBrand : logo}</a>
  ${site === 'market' ? `
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Menüyü aç"><span class="av-mobile-menu-text">Menü</span><span class="av-mobile-menu-icon" aria-hidden="true">☰</span></button>
    <nav id="navigation" aria-label="Süper Market menüsü">${marketLinks.map(([label, slug],index) => `${index===0?'<span class="av-mobile-nav-group" aria-hidden="true">Alışveriş</span>':index===5?'<span class="av-mobile-nav-group" aria-hidden="true">Kurumsal</span>':''}<a href="${marketUrl(slug)}" ${marketPage === slug ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <a class="switch" href="/doner/">Döner’e Geç ${arrow}</a>
  ` : '<nav class="brand-nav" aria-label="Markalar"><a href="/market/">Süper Market</a><a href="/doner/">Döner</a></nav>'}
</div>`;
const menuButton = header.querySelector('.menu-toggle');
const navigation = header.querySelector('#navigation');
if (menuButton && navigation) {
  const menuText=menuButton.querySelector('.av-mobile-menu-text');
  const menuIcon=menuButton.querySelector('.av-mobile-menu-icon');
  const mobileViewport=window.matchMedia('(max-width: 860px)');
  const menuIsOpen=()=>menuButton.getAttribute('aria-expanded')==='true';
  function setMenu(open,restoreFocus=false) {
    if(menuIsOpen()===open)return;
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');
    if(menuText)menuText.textContent=open?'Kapat':'Menü';
    if(menuIcon)menuIcon.textContent=open?'×':'☰';
    document.body.classList.toggle('av-mobile-menu-open',open);
    document.dispatchEvent(new Event('av-market-menu-change'));
    if(restoreFocus)menuButton.focus({preventScroll:true});
  }
  menuButton.addEventListener('click',()=>setMenu(!menuIsOpen()));
  navigation.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menuIsOpen()){
      event.preventDefault();setMenu(false,header.contains(document.activeElement));
    }
  });
  document.addEventListener('pointerdown',event=>{if(!header.contains(event.target))setMenu(false);});
  header.addEventListener('focusout',event=>{if(event.relatedTarget&&!header.contains(event.relatedTarget))setMenu(false);});
  const onViewportChange=()=>{if(!mobileViewport.matches)setMenu(false);};
  if(mobileViewport.addEventListener)mobileViewport.addEventListener('change',onViewportChange);
  else mobileViewport.addListener?.(onViewportChange);
  window.addEventListener('pageshow',()=>setMenu(false));
}

document.querySelector('#footer').innerHTML = `<div class="wrap footer-inner">
  <a class="brand" href="/" aria-label="Avantage ana sayfa">${site==="market"?homeBrand:logo}</a>
  <span>© ${new Date().getFullYear()} Avantage</span>
  <div class="footer-links">${site==='market'?'<a href="/market/hakkimizda/">Hakkımızda</a><a href="/market/kariyer/">Kariyer</a><a href="/market/iletisim/">İletişim</a>':'<a href="/market/">Süper Market</a><a href="/doner/">Döner</a>'}</div>
</div>`;

if (site === 'home') {
  main.innerHTML = `<section class="gateway wrap">
    <div class="gateway-intro">
      <h1>Avantage’a<br><em>hoş geldiniz.</em></h1>
      <p>Keşfetmek istediğiniz markayı seçin.</p>
    </div>
    <div class="brand-grid">
      ${[
        ['market', 'Süper Market', 'Haftalık fırsatlar, kampanya dergisi ve mağazalar.', 'Marketi Keşfet'],
        ['doner', 'Döner', 'Menü ve restoran bilgileri.', 'Döner’e Git']
      ].map(([key, title, caption, action]) => `<a class="brand-card ${key}" href="/${key}/">
        <img src="/assets/${key}.jpg" alt="${brandArt[key]}" width="1200" height="800">
        <div class="card-content"><p>AVANTAGE</p><h2>${title}</h2><p class="brand-description">${caption}</p><span class="card-action">${action} ${arrow}</span></div>
      </a>`).join('')}
    </div>
  </section>`;
}

const escaped = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const branches = (window.branches ?? []).filter(branch => branch.business === site);
// Search independent words across address fields, including compact postcodes.
function normalizeBranchText(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('nl-NL').replace(/[^a-z0-9]+/g, '');
}
function avBranchMatches(branch, query) {
  const terms = String(query ?? '').trim().split(/\s+/).map(normalizeBranchText).filter(Boolean);
  const fields = [branch.name, branch.city, branch.postcode, branch.street].map(normalizeBranchText);
  return terms.every(term => fields.some(field => field.includes(term)));
}
window.avBranchMatches = avBranchMatches;
function branchCard(branch) {
  const town = `${branch.postcode} ${branch.city}`;
  const mapQuery = encodeURIComponent(`${branch.street}, ${town}, Nederland`);
  return `<article class="info-card branch-card">
    <h3>${escaped(branch.name)}</h3>
    <address>${escaped(branch.street)}<br>${escaped(town)}</address>
    ${branch.phone ? `<a class="branch-phone" href="tel:${branch.phone.replace(/[^+\d]/g, '')}">${escaped(branch.phone)}</a>` : ''}
    <a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=${mapQuery}">Yol Tarifi Al ${arrow}</a>
  </article>`;
}

if (site === 'doner') {
  main.innerHTML = `<section class="wrap doner-page"><div class="doner-hero">
    <img src="/assets/doner.jpg" alt="${brandArt.doner}">
    <div><p class="eyebrow">AVANTAGE</p><h1>Döner</h1><p>Wielwijk, Dordrecht</p>
      <a class="button cream" href="/">Marka Seçimine Dön ${arrow}</a></div>
  </div></section>
  <section class="wrap section">
    <div class="section-title"><h2>Adres ve İletişim</h2></div>
    <div class="info-grid">${branches.map(branchCard).join('')}</div>
  </section>`;
}

if (site === 'market') {
  const localDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const isCalendarDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  const validCampaigns=(window.campaigns||[]).filter(c=>c&&isCalendarDate(c.start)&&isCalendarDate(c.end)&&c.start<=c.end&&Array.isArray(c.products));
  const current = validCampaigns.filter(item => !item.demo && item.start <= localDate && item.end >= localDate)
    .sort((a, b) => b.start.localeCompare(a.start))[0];
  const upcoming = validCampaigns.filter(item => !item.demo && item.start > localDate).sort((a,b)=>a.start.localeCompare(b.start))[0];
  const homeCampaign = current ?? upcoming;
  let draft;
  if (new URLSearchParams(location.search).get('taslak') === '1') {
    try { draft = JSON.parse(sessionStorage.getItem('avantage-campaign-preview')); } catch { draft = null; }
  }
  if(marketPage==='home'||!draft||!Array.isArray(draft.products)||!Array.isArray(draft.pages)||!isCalendarDate(draft.start)||!isCalendarDate(draft.end)||draft.start>draft.end)draft=null;
  const requestedCampaign=new URLSearchParams(location.search).get('kampanya');
  const explicitCampaign=validCampaigns.find(c=>!c.demo&&c.start===requestedCampaign&&c.end>=localDate);
  const campaign = marketPage === 'home' ? homeCampaign : (draft ?? (marketPage==='kampanyalar'?explicitCampaign:null) ?? current ?? upcoming);
  const campaignLabel = draft ? 'KAMPANYA TASLAĞI' : campaign?.demo ? 'ÖRNEK KAMPANYA' : campaign?.start > localDate ? 'GELECEK KAMPANYA' : 'HAFTALIK KAMPANYA';
  const products = (campaign?.products ?? []).filter(p=>p&&p.id&&p.name&&Number.isFinite(p.price)&&p.price>=0);
  const pages = campaign?.pages ?? [];
  const categories = ['Tümü', ...new Set(products.map(product => product.category))];
  const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const dateRange = campaign ? (typeof date.formatRange === 'function' ? date.formatRange(new Date(campaign.start), new Date(campaign.end)) : date.format(new Date(campaign.start))+' – '+date.format(new Date(campaign.end))) : '';
  const price = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
  let activeCategory = 'Tümü';
  let previousProductButton;
  const latestRecipes=(window.avRecipes||[]).slice().reverse().sort((a,b)=>(b.publishedAt||'').localeCompare(a.publishedAt||'')).slice(0,4);
  function homeRecipeCard(r){const crop={'firinda-tavuk':4,'akdeniz-salatasi':5,'bulgur-pilavi':6}[r.id];const photo=crop!==undefined?'<span class="av24-crop av24-crop-'+crop+'" role="img" aria-label="'+escaped(r.name)+' temsili sunum"></span><small class="av24-note">Temsili sunum</small>':'<img src="/assets/'+escaped(r.image)+'" alt="" loading="lazy"><small class="av24-note">Temsili malzeme görseli</small>';return '<a class="av24-recipe" href="/market/tarifler/?tarif='+encodeURIComponent(r.id)+'"><div class="av24-dish">'+photo+'<span class="av24-photo-tag">'+escaped(r.category)+'</span></div><div class="av24-recipe-body"><div class="av24-meta"><span>'+escaped(r.time)+'</span><span>'+escaped(r.servings)+' kişilik</span></div><h2>'+escaped(r.name)+'</h2><p class="av24-description">'+escaped(r.description)+'</p><span class="av24-cta">Tarifi Gör →</span></div></a>';}
  const marketBranches=branches.filter(b=>b.business==='market');
  const brandProducts=(window.avBrandCatalog||[]).filter(p=>p.active===true&&p.brand==='Avantage'&&p.id&&p.name);
  const brandHomeCards=brandProducts.map(p=>'<a class="av24-offer av37-brand-card" href="/market/avantage-urunleri/?urun='+encodeURIComponent(p.id)+'"><span class="av24-tag">'+escaped(p.category||'Avantage')+'</span><span class="av24-tag">'+(p.preview?'Örnek ürün':'Reklamda görülen ürün')+'</span><div class="av37-brand-photo">'+(p.image?'<img src="'+escaped(p.image)+'" alt="'+escaped(p.name)+'" loading="lazy">'+(p.illustrativeImage?'<small class="av24-note">Temsili ambalaj</small>':''):'<span>Görsel hazırlanıyor</span>')+'</div><strong class="av24-product-name">'+escaped(p.name)+'</strong><span class="av24-unit">'+escaped(p.unit||p.exampleUnit||'')+(p.unit?'':p.exampleUnit?' (örnek)':'')+'</span><span class="av24-add">Ürünü keşfet →</span></a>').join('');
  const content = {
    home: `<h1 class="av-static-page-title">Avantage Süper Market</h1><section class="wrap market-hero-wrap market-slider" aria-roledescription="carousel" aria-label="Avantage öne çıkanlar">
    <div class="market-slides" id="market-slides">
      ${[
        [current ? 'Haftanın fırsatları' : 'Tazelik burada.', current ? 'Avantage’ta.' : 'Lezzet burada.', current ? 'Geçerli kampanyamızdaki ürünleri keşfedin.' : 'Dünyanın lezzetleri, mahallenizdeki markette.', current ? 'Kampanyaları Gör' : 'Ürünlerimizi keşfet', current ? marketUrl('kampanyalar') : '#avantage-products', '/assets/market.jpg', 'green'],
        ['Taze meyve', 've sebzeler.', 'Mevsimin renkleri sofranızda.', 'Ürünleri Keşfet', '#avantage-products', '/assets/tomato.jpg', 'olive'],
        ['Haftalık', 'folder.', current ? 'Kampanya dergisine göz atın.' : 'Yeni kampanyamız çok yakında.', 'Folder’ı Aç', marketUrl('dergi'), '/assets/orange.jpg', 'blue'],
        ['Sofranızın', 'vazgeçilmezleri.', 'Her gün ihtiyacınız olan lezzetler.', 'Ürünleri Keşfet', '#avantage-products', '/assets/bread.jpg', 'gold'],
        ['Size en yakın', 'Avantage.', 'Mahallenizdeki alışveriş adresiniz.', 'Mağaza Bul', marketUrl('magazalar'), '/assets/market.jpg', 'green']
      ].map(([title,accent,description,action,url,img,tone],i)=>`<article class="market-hero market-slide tone-${tone}" ${i ? 'hidden' : ''} aria-label="${i+1} / 5"><div class="market-hero-copy"><p class="eyebrow">AVANTAGE SUPERMARKT</p><h2>${title}<br><em>${accent}</em></h2><p>${description}</p><div class="actions"><a class="button sun" href="${url}">${action} ${arrow}</a></div></div><img src="${img}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}></article>`).join('')}
    </div>
    <div class="slider-controls"><button type="button" data-slide-step="-1" aria-label="Önceki slayt">‹</button><div class="slider-dots">${Array.from({length:5},(_,i)=>`<button type="button" data-slide-index="${i}" aria-label="Slayt ${i+1}" aria-current="${i===0}"></button>`).join('')}</div><button type="button" data-slide-step="1" aria-label="Sonraki slayt">›</button><button type="button" data-slide-play aria-label="Otomatik geçişi durdur">Ⅱ</button></div>
  </section>
  <section class="wrap market-shortcuts jubilee-inspired" aria-label="Hızlı erişim">
    <a class="market-shortcut shortcut-products" href="${marketUrl('avantage-urunleri')}"><div class="shortcut-visual"><img src="/assets/market.jpg" alt="" loading="lazy"></div><div class="shortcut-caption"><div><h2>Avantage Ürünleri</h2><p>Ürünleri keşfet</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
    <a class="market-shortcut shortcut-folder" href="${marketUrl('dergi')}"><div class="shortcut-visual folder-visual">${current?.pages?.[0]?.image ? `<img class="actual-folder" src="${escaped(current.pages[0].image)}" alt="Güncel folder" loading="lazy">` : `<div class="jubilee-folder"><b>avantage.</b><img src="/assets/market.jpg" alt="" loading="lazy"><strong>Folder</strong><small>Haftalık fırsatlar</small></div>`}</div><div class="shortcut-caption"><div><h2>Folder</h2><p>${'Dergiyi incele'}</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
    <a class="market-shortcut shortcut-stores" href="${marketUrl('magazalar')}"><div class="shortcut-visual store-visual"><div class="city-board"><span>AVANTAGE</span><strong>${branches.length}</strong><small>MAĞAZA</small><p>${[...new Set(branches.map(b=>b.city))].map(escaped).join(" · ")}</p></div></div><div class="shortcut-caption"><div><h2>Mağazalarımız</h2><p>Şehrindeki mağazayı bul</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
    <a class="market-shortcut shortcut-recipes" href="${marketUrl('tarifler')}"><div class="shortcut-visual"><span class="av24-crop av24-crop-4" role="img" aria-label="Temsili yemek sunumu"></span></div><div class="shortcut-caption"><div><h2>Yemek Tarifleri</h2><p>Mutfağınıza ilham</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
  </section>
  <section class="wrap section home-weekly" aria-labelledby="weekly-title">
    <div class="offer-heading"><div><p class="offer-kicker">AVANTAGE ACTIES</p><h2 id="weekly-title">Haftanın fırsatları</h2>${homeCampaign ? `<p class="offer-period">${dateRange} <span>·</span> ${current ? 'Geçerli kampanya' : 'Gelecek kampanya'}</p>` : ''}</div><div class="av60-offer-actions"><a class="offer-folder-link av60-winkelactie" href="${marketUrl('kampanyalar')}?tab=winkelactie">Winkelactie ${arrow}</a><a class="offer-folder-link" href="${marketUrl('dergi')}">Folder’ı incele ${arrow}</a></div></div>
    ${products.length ? `<div class="offer-toolbar"><div id="home-offer-filters" aria-label="Kampanya kategorileri">${['Tümü',...new Set(products.map(p=>p.category))].map((cat,i)=>`<button type="button" data-home-filter="${escaped(cat)}" aria-pressed="${i===0}">${escaped(cat==='Vlees'?'Kasap':cat==='Zuivel'?'Süt ürünleri':cat==='Diepvries'?'Dondurulmuş':cat)}</button>`).join('')}</div><span id="home-offer-count" aria-live="polite"></span></div><div class="products av62-product-grid" id="home-offers"></div><div class="av38-more-row"><button type="button" class="button primary av38-more" id="home-offer-more" aria-controls="home-offers" hidden>Daha fazla ürün göster</button></div>` : `<div class="weekly-empty"><div><h3>Şu anda aktif kampanya bulunmuyor</h3><p>Yeni fırsatlar yayımlandığında burada yer alacak. Bu arada mağazanızı ve şubeye özel fırsatları inceleyebilirsiniz.</p></div><a class="text-link" href="${marketUrl('magazalar')}">Mağaza bul ${arrow}</a></div>`}
  </section>
  <section class="wrap av37-home-section" id="av37-brand"><div class="av37-brand-feature"><div><p class="av37-kicker">ONZE EIGEN MERK</p><h2>Avantage markalı ürünler</h2><p>Avantage ürün kataloğunu ve kullanım önerilerini keşfedin. Örnek ürünler ayrıca işaretlenmiştir; ambalaj bilgileri doğrulandıkça eklenecektir.</p><a class="button primary" href="${marketUrl('avantage-urunleri')}">Ürün kataloğu ${arrow}</a></div><div class="av37-brand-art"><img src="/assets/avantage-brand.png" alt="Avantage" loading="lazy"><p>Mutfağınızda Avantage</p></div></div>${brandHomeCards?'<div class="av37-brand-grid">'+brandHomeCards+'</div>':''}</section>
  <section class="wrap av37-home-section"><div class="av37-section-head"><div><p class="av37-kicker">AVANTAGE MUTFAK</p><h2>Son eklenen tarifler</h2></div><a class="av37-link" href="${marketUrl('tarifler')}">Tüm tarifler ${arrow}</a></div><div class="av37-home-recipes">${latestRecipes.map(homeRecipeCard).join('')}</div></section>
  <section class="home-departments" id="avantage-products" aria-labelledby="av-departments-title"><div class="wrap section"><div class="section-title"><h2 id="av-departments-title">Reyonlarımız</h2></div>
    
    <div class="department-grid">${[['Sebzeler','/assets/pepper.jpg','Taze ürünler'],['Meyveler','/assets/apple.jpg','Mevsimin lezzetleri'],['Fırın','/assets/bread.jpg','Ekmek çeşitleri'],['Temel Gıda','/assets/oil.jpg','Mutfağınız için']].map(([label,img,desc])=>`<article class="department-card"><img src="${img}" alt="" loading="lazy"><div><h3>${label}</h3><p>${desc}</p></div></article>`).join('')}</div>
    <p class="assortment-note">Ürün çeşitleri mağazaya göre değişebilir.</p></div>
  </section>
  <section class="wrap av37-home-section"><div class="av37-about-feature"><div><p class="av37-kicker">AVANTAGE SUPERMARKT</p><h2>Mahallenizden sofranıza</h2><p>Avantage, Hollanda'da farklı mutfakların lezzetlerini günlük alışverişle buluşturan bir market ağıdır. Haftalık fırsatlar, çeşitli reyonlar ve pratik tariflerle müşterilerimize ilham vermeyi hedefliyoruz.</p><a class="button primary" href="${marketUrl('hakkimizda')}">Bizi daha yakından tanıyın ${arrow}</a></div><div class="av37-about-stats"><div><strong>${marketBranches.length}</strong><span>Mağaza</span></div><div><strong>${new Set(marketBranches.map(b=>b.city)).size}</strong><span>Şehir</span></div><div><strong>2</strong><span>Kurucu ortak</span></div></div></div></section>
  <section class="wrap section home-locator"><div class="locator-feature"><div class="locator-copy"><h2><strong>${branches.length}</strong> mağaza.<br>Size daha yakınız.</h2><p>Şehir, adres veya posta koduyla mağazalarımızı arayın.</p><label for="home-city">Şehir veya posta kodu</label><div class="locator-search-row"><input id="home-city" type="search" placeholder="Örn. Dordrecht, 3317" autocomplete="off"><button type="button" class="button primary" id="home-store-search">Ara ${arrow}</button></div><a class="text-link" href="${marketUrl('magazalar')}">Tüm mağazalar ${arrow}</a></div><div class="locator-results"><h3>Mağazalarımız</h3><div id="home-store-results" aria-live="polite"></div></div></div></section>
  <section class="home-anniversary"><div class="wrap anniversary-inner"><div><p class="eyebrow">AVANTAGE · 15 JAAR</p><h2>15 yıldır birlikte.</h2><p>Bir hayalle başlayan yolculuğumuzun hikâyesini keşfedin.</p><a class="button anniversary-button" href="https://avantage-15-jaar-v3.vercel.app/">Hikâyemizi keşfet ${arrow}</a></div><div class="anniversary-type" aria-hidden="true">15<span>JAAR<br>SAMEN.</span></div></div></section>
  <section class="wrap section home-service"><a href="${marketUrl('kariyer')}"><h3>Avantage’ta kariyer</h3><p>Ekibimize katılın.</p>${arrow}</a><a href="${marketUrl('iletisim')}"><h3>Size yardımcı olalım.</h3><p>Bizimle iletişime geçin.</p>${arrow}</a></section>`,
    kampanyalar: `<section class="wrap av33-switch"><h1>Kampanyalar</h1><div class="av33-switch-row" aria-label="Kampanya türü"><button type="button" data-av33-tab="general" aria-pressed="true" aria-controls="av33-general">Haftalık fırsatlar</button><button type="button" data-av33-tab="local" aria-pressed="false" aria-controls="av26-root">Winkelactie</button></div></section><section class="wrap section" id="av33-general">
    <div class="section-title"><h2>Reklamdaki Ürünler</h2>${campaign ? `<p>${draft ? 'Taslak fiyatlar • ' : campaign.demo ? 'Örnek fiyatlar • ' : campaign.start>localDate?'Gelecek kampanya • ':''}${dateRange}</p>` : ''}</div>
    ${products.length ? `<div class="filters" aria-label="Ürün kategorileri">${categories.map(category => `<button type="button" data-category="${escaped(category)}" aria-pressed="${category === activeCategory}">${escaped(category)}</button>`).join('')}</div>
    <div class="products av62-product-grid" id="products"></div>` : '<div class="info-card"><h3>Şu anda aktif haftalık kampanya yok</h3><p>Yeni kampanya yayımlandığında ürünleri burada inceleyebilirsiniz.</p><a class="text-link" href="/market/magazalar/">Mağazalarımızı keşfedin →</a></div>'}
  </section><section class="wrap av26 av32-campaign-root" id="av26-root" hidden></section>`,
    dergi: `<section class="magazine-section"><div class="wrap section">
    <div class="section-title"><h1>Kampanya Dergisi</h1>${campaign ? `<p>${dateRange}</p>` : ''}</div>
    ${pages.length ? `<div class="magazine-shell">
      <div class="book-stage" id="book-page" role="region" aria-label="Kampanya dergisi" tabindex="0">
        <div class="book-slot is-left"></div>
        <div class="book-slot is-right"></div>
      </div>
      <div class="page-controls">
        <button type="button" id="previous-page" aria-label="Geri çevir"><span aria-hidden="true"></span></button>
        <span id="page-status" aria-live="polite"></span>
        <button type="button" id="next-page" aria-label="İleri çevir"><span aria-hidden="true"></span></button>
      </div>
    </div><div id="magazine-page-products"></div>` : '<div class="info-card"><h2>Şu anda aktif kampanya dergisi yok</h2><p>Yeni dergi yayımlandığında burada yer alacak.</p><a class="text-link" href="/market/kampanyalar/?tab=winkelactie">Şubeye özel fırsatları inceleyin →</a></div>'}
  </div></section>`,
    magazalar: `<section class="wrap av26" id="av26-root"></section>`,
    kariyer: `<section class="wrap av26" id="av26-root"></section>`,
    hakkimizda: `<section class="wrap av26" id="av26-root"></section>`,
    tarifler: `<section class="wrap recipe-page" id="recipe-root"></section>`,
    "avantage-urunleri": `<section class="wrap" id="av37-catalog"></section>`,
    iletisim: `<section class="wrap section">
    <div class="feature contact"><div><h1>İletişim</h1><p>Soru ve önerileriniz için mağazalarımızla doğrudan iletişime geçebilirsiniz. Online mesaj gönderme hizmetimiz henüz açık değil.</p></div><a class="button primary" href="${marketUrl('magazalar')}">Mağaza bilgileri ${arrow}</a></div>
    <div class="section-title"><h2>Mağaza iletişim bilgileri</h2></div>
    <div class="info-grid">${branches.map(branchCard).join('')}</div>
  </section>`
  };
  main.innerHTML = `<div class="market-banner" ${marketPage==="home"?"hidden":""}><div class="wrap"><a href="${marketUrl()}"><span aria-hidden="true">✦</span> Avantage Süper Market</a><a href="${marketUrl('magazalar')}">Mağazalarımız ${arrow}</a></div></div>
  ${content[marketPage]}
  <dialog id="product-dialog" aria-labelledby="product-name">
    <button class="close" type="button" aria-label="Ürün detayını kapat" data-close>×</button><div id="product-detail"></div>
  </dialog>
  <dialog id="form-dialog" aria-labelledby="form-title">
    <button class="close" type="button" aria-label="Formu kapat" data-close>×</button><div id="form-body"></div>
  </dialog>`;

  const productCard = (product, extraClass = '') => `<button type="button" class="product ${extraClass}" data-product="${escaped(product.id)}">
    ${product.image ? `<img src="${escaped(product.image)}" alt="" width="360" height="240" loading="lazy">` : `<span class="promo-photo-missing" aria-hidden="true">${escaped(product.category)}</span>`}
    <span class="product-copy"><small>${escaped(product.unit)}</small><strong>${escaped(product.name)}</strong>
    <span class="product-bottom"><b>${price.format(product.price)}</b>${arrow}</span></span>
  </button>`;
  // V21 approved retail card; magazine retains original productCard.
  // V24: only card photography and layout, original campaign/list handlers retained.

  function av59UnitPrice(p){const q=avQuantity(p.unit);return q&&Number.isFinite(p.price)&&p.price>=0?escaped(new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(p.price/q.amount)+' / '+q.type):'';}
  function av59OldPrice(p){return Number.isFinite(p.oldPrice)&&p.oldPrice>p.price?'<s class="av59-old-price">'+escaped(new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(p.oldPrice))+'</s>':'';}
  function av59Out(p){return p.inStock===false||p.stock===0||p.soldOut===true;}
  function av59Action(p,valid){if(av59Out(p))return '<button class="av24-add av59-sold" disabled>Tükendi</button>';if(!valid)return '<button class="av24-add" type="button" data-product="'+escaped(p.id)+'">İncele →</button>';return '<div class="av59-action" data-av59-id="'+escaped(p.id)+'"><button class="av24-add" type="button" data-av59-delta="1" aria-label="'+escaped(p.name)+' listeye ekle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9h18l-3 11H6L3 9zm5 0 4-6 4 6M9 12v5m6-5v5"/></svg><span>Listeye ekle</span></button></div>';}
  function retailCard(p,local=null){
    const isLocal=local&&local.branch;
    const detailAttr=isLocal?'data-av28-offer="'+escaped(local.index)+'"':'data-product="'+escaped(p.id)+'"';
    const ribbon=isLocal?(p.preview?'ÖRNEK':'ACTIE'):(draft?'TASLAK':campaign.demo?'ÖRNEK':campaign.start>localDate?'YAKINDA':'ACTIE');
    const action=isLocal?window.av59LocalCard(p,local.branch,local.index):av59Action(p,campaign&&!campaign.demo&&!draft&&campaign.start<=localDate&&campaign.end>=localDate);
    const labels={Vlees:'Kırmızı Et',Sucuk:'Şarküteri',Zuivel:'Süt Ürünleri',Diepvries:'Dondurulmuş','Temel Gıda':'Temel Gıda'};
    const crops={kippendijen:0,kipdrumsticks:1,rundergehakt:2,sutdiyari:3};
    const category=['kippendijen','kipdrumsticks'].includes(p.id)?'Tavuk Ürünleri':labels[p.category]||p.category;
    const bulk=p.availability?.match(/^(.*?)\s*€\s*(.+)$/);
    const euros=new Intl.NumberFormat('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2}).format(p.price);
    const n=crops[p.id];
    const visual=p.image?`<img src="${escaped(p.image)}" alt="${escaped(p.name)}" loading="lazy">`:n!==undefined?`<span class="av24-crop av24-crop-${n}" role="img" aria-label="${escaped(p.name)} temsili ürün görseli"></span><small class="av24-note">Temsili görsel</small>`:'<span class="av24-no-photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/></svg><span>Görsel hazırlanıyor</span></span>';
    return `<article class="av24-offer av53-compact av59-card"><button type="button" class="av24-main" ${detailAttr}><span class="av24-top"><span class="av24-tag">${escaped(category)}</span><span class="av24-ribbon">${ribbon}</span></span><span class="av24-product-photo">${visual}</span><span class="av24-product-name">${escaped(p.name)}</span><span class="av24-unit">${escaped(p.unit)}</span><span class="av59-unit-price">${av59UnitPrice(p)}</span></button><div class="av53-bottom"><span class="av24-prices">${av59OldPrice(p)}<strong>€ ${euros}</strong>${bulk?`<span class="av24-bulk"><small><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 7 9-4 9 4v10l-9 4-9-4V7zm0 0 9 4 9-4m-9 4v10m-5-16 9 4v4"/></svg>${escaped(bulk[1])}</small><b>€ ${escaped(bulk[2])}</b></span>`:p.availability?`<span class="av24-bulk"><small>${escaped(p.availability)}</small></span>`:''}</span>${action}</div></article>`;
  }
  window.av61RetailCard=(product,branch,index)=>retailCard(product,{branch,index});
  function renderProducts() {
    document.querySelector('#products').innerHTML = products
      .filter(product => activeCategory === 'Tümü' || product.category === activeCategory)
      .map(product => retailCard(product)).join('');
  }

  function initMagazine(book) {
    const slots = [...book.querySelectorAll('.book-slot')];
    const previous = document.querySelector('#previous-page');
    const next = document.querySelector('#next-page');
    const status = document.querySelector('#page-status');
    const pageProducts = document.querySelector('#magazine-page-products');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const label = draft ? 'TASLAK DERGİ' : campaign.demo ? 'ÖRNEK DERGİ' : campaign.start>localDate?'GELECEK KAMPANYA':'AVANTAGE SÜPER MARKET';
    const interiors = pages.map((page, index) => ({
      ...page, kind: 'content', number: index + 1,
      items: [...new Set([...(Array.isArray(page.products)?page.products:[]),...(Array.isArray(page.hotspots)?page.hotspots.map(h=>h?.productId):[])])].map(id => products.find(product => product.id === id)).filter(Boolean)
    }));
    // A physical leaf has two sides. An odd interior count needs a final blank side.
    const bookPages = [null, { kind: 'front' }, ...interiors];
    if (interiors.length % 2) bookPages.push({ kind: 'blank' });
    bookPages.push({ kind: 'back' }, null);
    const lastSpread = bookPages.length / 2 - 1;
    let spread = 0;
    let turning = false;

    function sheetMarkup(page) {
      if (!page) return '';
      if (page.kind === 'front') {
        return `<div class="magazine-page cover-front">
          <img src="/assets/market.jpg" width="1200" height="800" alt="">
          <div class="cover-copy"><p class="eyebrow">${label}</p>
            <h2>Haftanın<br>fırsatları</h2><p>${dateRange}</p>
            <button type="button" class="button sun cover-action" data-turn="1">Dergiyi Aç ${arrow}</button>
          </div>
        </div>`;
      }
      if (page.kind === 'back') {
        return `<div class="magazine-page cover-back">
          <div class="cover-copy"><p class="eyebrow">AVANTAGE SÜPER MARKET</p>
            <h2>avantage.</h2><p>${dateRange}</p>
            <a class="button sun cover-action" href="${marketUrl('magazalar')}">Mağazalarımız ${arrow}</a>
          </div>
        </div>`;
      }
      if (page.kind === 'blank') return '<div class="magazine-page blank-sheet" aria-hidden="true"></div>';
      const color = /^#[0-9a-f]{6}$/i.test(page.color ?? '') ? page.color : '#e6edda';
      return `<div class="magazine-page" style="background-color:${color}">
        ${page.image
          ? `<img class="magazine-image" src="${escaped(page.image)}" width="1080" height="1440" alt="${escaped(page.title)}">${(Array.isArray(page.hotspots)?page.hotspots:[]).filter(h=>h&&page.items.some(p=>p.id===h.productId)&&[h.x,h.y,h.w,h.h].every(Number.isFinite)&&h.x>=0&&h.y>=0&&h.w>0&&h.h>0&&h.x+h.w<=100&&h.y+h.h<=100).map(h=>`<button type="button" class="av55-folder-hotspot" data-product="${escaped(h.productId)}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%" aria-label="${escaped(page.items.find(p=>p.id===h.productId).name)}"></button>`).join('')}`
          : `<div class="magazine-layout">
            <div class="magazine-heading">
              <p class="eyebrow">AVANTAGE SÜPER MARKET</p>
              <h2>${escaped(page.title)}</h2>
            </div>
            <div class="magazine-products">${page.items.slice(0, 4).map(product => productCard(product)).join('')}</div>
            <div class="magazine-imprint"><span>avantage.</span><span>${page.number}</span></div>
          </div>`}
      </div>`;
    }

    function renderSpread() {
      const visible = bookPages.slice(spread * 2, spread * 2 + 2);
      slots.forEach((slot, index) => { slot.innerHTML = sheetMarkup(visible[index]); });
      const openPages = visible.filter(page => page?.kind === 'content');
      const currentPages = openPages.map(page => page.number).join('–');
      const descriptor = spread === 0 ? 'Ön kapak' : spread === lastSpread ? 'Arka kapak'
        : `${openPages.length === 1 ? 'Sayfa' : 'Sayfalar'} ${currentPages} / ${interiors.length}`;
      status.textContent = descriptor;

      const all = new Map();
      const extras = new Set();
      openPages.forEach(page => {
        page.items.forEach((product, index) => {
          all.set(product.id, product);
          if (page.image || index >= 4) extras.add(product.id);
        });
      });
      pageProducts.innerHTML = all.size
        ? `<section class="${extras.size ? '' : 'mobile-spread-products'}">
          <h2>Bu Sayfalardaki Ürünler</h2>
          <div class="products av62-product-grid">${[...all.values()].map(product => retailCard(product)).join('')}</div>
        </section>` : '';
      previous.disabled = spread === 0;
      next.disabled = spread === lastSpread;
    }

    function turn(direction) {
      const target = spread + direction;
      if (turning || target < 0 || target > lastSpread) return;

      function commit() {
        const focus = document.activeElement;
        if (book.contains(focus) || pageProducts.contains(focus)) book.focus({ preventScroll: true });
        spread = target;
        renderSpread();
        if (focus === previous && previous.disabled) next.focus({ preventScroll: true });
        if (focus === next && next.disabled) previous.focus({ preventScroll: true });
      }
      if (reduceMotion.matches) {
        commit();
        return;
      }

      turning = true;
      const forward = direction > 0;
      const side = forward ? 1 : 0;
      const moving = bookPages[spread * 2 + side];
      const reverse = bookPages[target * 2 + 1 - side];
      const uncovered = bookPages[target * 2 + side];
      const outgoingSlot = slots[side];
      const scene = document.createElement('div');
      scene.className = `page-turn-scene ${forward ? 'is-right' : 'is-left'}`;
      scene.setAttribute('aria-hidden', 'true');
      scene.inert = true;
      scene.innerHTML = `<div class="page-under">${sheetMarkup(uncovered)}</div>
        <div class="page-leaf">
          <div class="leaf-face">${sheetMarkup(moving)}</div>
          <div class="leaf-face leaf-back">${sheetMarkup(reverse)}</div>
        </div>`;
      const flip = scene.querySelector('.page-leaf');
      book.append(scene);
      book.classList.add('is-turning');
      if (outgoingSlot.contains(document.activeElement)) book.focus({ preventScroll: true });
      outgoingSlot.classList.add('is-obscured');
      // Keep the opposite page in place while the leaf reveals the page underneath.
      const animation = flip.animate([
        { transform: 'rotateY(0)' },
        { transform: `rotateY(${forward ? -180 : 180}deg)` }
      ], { duration: 620, easing: 'cubic-bezier(.27,.58,.35,1)', fill: 'forwards' });
      function finishTurn() {
        scene.remove();
        outgoingSlot.classList.remove('is-obscured');
        book.classList.remove('is-turning');
        turning = false;
        commit();
      }
      animation.onfinish = finishTurn;
      animation.oncancel = finishTurn;
    }

    renderSpread();
    previous.addEventListener('click', () => turn(-1));
    next.addEventListener('click', () => turn(1));
    function blockClicksWhileTurning(event) {
      if (!turning) return;
      event.preventDefault();
      event.stopPropagation();
    }
    book.addEventListener('click', blockClicksWhileTurning, true);
    pageProducts.addEventListener('click', blockClicksWhileTurning, true);
    book.addEventListener('click', event => {
      const action = event.target.closest('[data-turn]');
      if (action) turn(Number(action.dataset.turn));
    });
    book.parentElement.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      turn(event.key === 'ArrowRight' ? 1 : -1);
    });
    let touchStart;
    book.addEventListener('touchcancel', () => { touchStart = undefined; });
    book.addEventListener('touchstart', event => {
      const touch = event.changedTouches[0];
      touchStart = event.touches.length === 1 ? touch : undefined;
    }, { passive: true });
    book.addEventListener('touchend', event => {
      const start = touchStart;
      touchStart = undefined;
      if (!start) return;
      const touch = [...event.changedTouches].find(item => item.identifier === start.identifier);
      if (!touch) return;
      const dx = touch.clientX - start.clientX;
      const dy = touch.clientY - start.clientY;
      if (Math.abs(dx) <= 38 || Math.abs(dx) <= Math.abs(dy)) return;
      if (event.cancelable) event.preventDefault();
      turn(dx < 0 ? 1 : -1);
    }, { passive: false });
  }
  if (document.querySelector('#products')) {renderProducts();const productId=new URLSearchParams(location.search).get('urun');if(productId){requestAnimationFrame(()=>{const target=[...main.querySelectorAll('[data-product]')].find(el=>el.dataset.product===productId);if(target){target.scrollIntoView({block:'center'});target.click();}});}}
  const homeOffers = document.querySelector('#home-offers');
  if (homeOffers) {
    const featured=products;
    const filters=document.querySelector('#home-offer-filters');
    const count=document.querySelector('#home-offer-count');
    
    
    
    const more=document.querySelector('#home-offer-more');
    const pageSize=8;
    let homeCategory='Tümü',visibleLimit=pageSize;
    function renderHomeOffers(append=false){
      const matching=featured.filter(p=>homeCategory==='Tümü'||p.category===homeCategory);
      const visible=matching.slice(0,visibleLimit);
      if(append){const existing=homeOffers.children.length;homeOffers.insertAdjacentHTML('beforeend',visible.slice(existing).map(retailCard).join(''));}
      else homeOffers.innerHTML=visible.map(retailCard).join('');
      count.textContent=visible.length+' / '+matching.length+' ürün';
      const remaining=matching.length-visible.length;
      more.hidden=remaining<=0;
      more.textContent='Daha fazla ürün göster ('+remaining+' kaldı) ↓';
    }
    more.addEventListener('click',()=>{visibleLimit+=pageSize;renderHomeOffers(true);});
    filters.addEventListener('click',e=>{const btn=e.target.closest('[data-home-filter]');if(!btn)return;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));homeCategory=btn.dataset.homeFilter;visibleLimit=pageSize;renderHomeOffers();});
    renderHomeOffers();
  }
  const storeInput = document.querySelector('#home-city'), storeResults = document.querySelector('#home-store-results');
  if (storeInput && storeResults) {
    function showStores() {
      const term=storeInput.value.trim();
      const matches=branches.filter(b=>avBranchMatches(b,term));
      storeResults.innerHTML=matches.length ? matches.slice(0,term?9:4).map(b=>`<a class="home-store-result" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.street+', '+b.postcode+' '+b.city+', Nederland')}"><div><strong>${escaped(b.name.replace('Avantage Supermarkt – ',''))}</strong><small>${escaped(b.street)} · ${escaped(b.postcode)}</small></div>${arrow}</a>`).join('') : '<p>Aramanıza uygun mağaza bulunamadı. Şehri, sokağı veya posta kodunu ayrı ayrı deneyin.</p>';
    }
    storeInput.addEventListener('input',showStores);document.querySelector('#home-store-search').addEventListener('click',showStores);storeInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();showStores();}});showStores();
  }
  const slider = document.querySelector('.market-slider');
  if (slider) {
    const slides = [...slider.querySelectorAll('.market-slide')], dots = [...slider.querySelectorAll('[data-slide-index]')];
    const play = slider.querySelector('[data-slide-play]');
    let index = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
    function show(i) { index = (i + slides.length) % slides.length; slides.forEach((s,j)=>s.hidden=j!==index); dots.forEach((d,j)=>d.setAttribute('aria-current',String(j===index))); }
    function schedule(){clearInterval(timer);if(!paused && !slider.matches(':hover') && !slider.contains(document.activeElement) && !document.hidden && !document.body.classList.contains('av-mobile-menu-open')) timer=setInterval(()=>show(index+1),6500);}
    function sync(){play.textContent=paused?'▶':'Ⅱ';play.setAttribute('aria-label',paused?'Otomatik geçişi başlat':'Otomatik geçişi durdur');schedule();}
    slider.addEventListener('click',e=>{const step=e.target.closest('[data-slide-step]'),dot=e.target.closest('[data-slide-index]');if(step)show(index+Number(step.dataset.slideStep));if(dot)show(Number(dot.dataset.slideIndex));if(e.target.closest('[data-slide-play]')){paused=!paused;sync();}schedule();});
    slider.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});
    // Preserve the existing carousel. On touch screens a horizontal swipe changes a slide,
    // while vertical scrolling, zooming and tapping a slide link remain native.
    const slideArea=slider.querySelector('#market-slides');
    let slideTouch=null;
    slideArea?.addEventListener('touchstart',event=>{
      slideTouch=null;
      if(event.touches.length!==1||event.target.closest('a,button,input,select,textarea'))return;
      const t=event.touches[0];slideTouch={id:t.identifier,x:t.clientX,y:t.clientY};
    },{passive:true});
    slideArea?.addEventListener('touchend',event=>{
      if(!slideTouch)return;
      const start=slideTouch;slideTouch=null;
      const t=[...event.changedTouches].find(t=>t.identifier===start.id);
      if(!t)return;
      const dx=t.clientX-start.x,dy=t.clientY-start.y;
      if(Math.abs(dx)>=55&&Math.abs(dx)>Math.abs(dy)*1.5){show(index+(dx<0?1:-1));schedule();}
    },{passive:true});
    slideArea?.addEventListener('touchcancel',()=>{slideTouch=null;},{passive:true});
    ['mouseenter','mouseleave','focusin','focusout'].forEach(event=>slider.addEventListener(event,()=>setTimeout(schedule,0)));
    document.addEventListener('visibilitychange',schedule);
    document.addEventListener('av-market-menu-change',schedule);sync();
  }
  const book = document.querySelector('#book-page');
  if (book) initMagazine(book);

  const productDialog = document.querySelector('#product-dialog');
  const formDialog = document.querySelector('#form-dialog');

  // Personal shopping list: browser storage only, no checkout or account.
  const listKey='avantage-shopping-list-v1';
  
  let shoppingList=[],storageOK=true;
  try {const saved=JSON.parse(localStorage.getItem(listKey)||'[]');if(Array.isArray(saved)) shoppingList=saved.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.price)&&p.price>=0&&Number.isInteger(p.qty)&&p.qty>0&&p.qty<=99).slice(0,200);}catch{storageOK=false;}
  const money=n=>new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(n);
  const listButton=document.createElement('button');listButton.type='button';listButton.className='av-list-trigger';listButton.setAttribute('aria-haspopup','dialog');
  document.body.append(listButton);
  const listDialog=document.createElement('dialog');listDialog.className='av-list-dialog';listDialog.setAttribute('aria-labelledby','av-list-title');
  document.body.append(listDialog);
  function persistList(){try{localStorage.setItem(listKey,JSON.stringify(shoppingList));storageOK=true;}catch{storageOK=false;}updateListButton();av59Sync();}
  function updateListButton(){listButton.setAttribute('aria-label','Alışveriş listem, '+shoppingList.reduce((n,p)=>n+p.qty,0)+' ürün');listButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>Alışveriş listem</span> <strong>'+shoppingList.reduce((n,p)=>n+p.qty,0)+'</strong>';}
  function addToList(p){if(!p||!campaign||campaign.demo||draft||campaign.start>localDate||campaign.end<localDate||av59Out(p)||!Number.isFinite(p.price)||p.price<0)return false;const key=campaign.start+':'+p.id;const found=shoppingList.find(x=>x.id===key);if(found){if(found.qty>=99)return false;found.qty+=1;found.price=p.price;found.period=dateRange;found.image=p.image||'';found.illustrative=!p.image;found.end=campaign.end;found.start=campaign.start;}else {if(shoppingList.length>=200)return false;shoppingList.push({id:key,name:p.name,unit:p.unit,price:p.price,qty:1,period:dateRange,start:campaign.start,end:campaign.end,image:p.image||'',illustrative:!p.image});}persistList();return true;}
  function shareText(){return ['Avantage alışveriş listem','',...shoppingList.map(p=>p.qty+' × '+p.name+' ('+p.unit+') — '+money(p.price*p.qty)+' ['+p.period+']'),'','Tahmini toplam: '+money(shoppingList.reduce((n,p)=>n+p.price*p.qty,0)),'Fiyatlar kampanya tarihleri için geçerlidir. Örnek ürünlerin şube fiyatı doğrulanmamıştır. Bu liste sipariş değildir.','https://avantage-web-v2.vercel.app/market/'].join('\n');}
  function av66ListBranch(p){
    const id=String(p.id||'');
    const preview=p.preview===true||id.startsWith('preview:');
    if(!preview&&!id.startsWith('local:')&&p.branchOnly!==true&&!p.branchId)return null;
    const branchId=p.branchId||id.split(':')[1]||'';
    const branch=(window.branches||[]).find(b=>b.id===branchId)||((window.branches||[]).filter(b=>b.business==='market').find(b=>{const meta=(window.avContent?.branches||[]).find(x=>x.postcode===b.postcode);return meta?.id===branchId;}));
    const name=String(p.branchName||branch?.name||String(p.period||'').split(' · ').pop()||'').replace(/^Avantage Supermarkt\s*[–-]\s*/,'').trim();
    return {preview,name};
  }
  function av66ListBadge(p){const b=av66ListBranch(p);if(!b)return '';return '<div class="av66-list-branch'+(b.preview?' is-preview':'')+'"><strong>'+(b.preview?'WINKELACTIE · ÖRNEK':'WINKELACTIE · SADECE BU MAĞAZADA GEÇERLİ')+'</strong>'+(b.name?'<span>Avantage '+escaped(b.name.replace(/^Avantage\s+/i,''))+'</span>':'')+(b.preview?'<small>Şube fiyatı doğrulanmadı</small>':'')+'</div>';}
  function renderList(){const total=shoppingList.reduce((n,p)=>n+p.price*p.qty,0);listDialog.innerHTML=`<div class="av-list-head"><div><h2 id="av-list-title">Alışveriş listem</h2><p>${storageOK?'Bu tarayıcıda saklanır.':'Tarayıcı depolaması kapalı; liste kalıcı olmayabilir.'}</p></div><button type="button" data-list-close aria-label="Kapat">×</button></div><div class="av-list-items">${shoppingList.length?shoppingList.map((p,i)=>`<div class="av-list-item">${av66ListBadge(p)}<div class="av-list-photo">${p.image?`<img src="${escaped(p.image)}" alt="">`:'<span class="av-empty-photo">Görsel yok</span>'}${p.illustrative?'<small>Temsili</small>':''}</div><div class="av-list-info"><strong>${escaped(p.name)}</strong><small>${escaped(p.unit)}${av66ListBranch(p)?(p.preview||String(p.id).startsWith("preview:")?"":" · "+escaped(String(p.period||"").split(" · ")[0])):" · "+escaped(p.period)}${p.end&&p.end<localDate?' · Kampanya sona erdi':p.start&&p.start>localDate?' · Yakında':''}</small><b>${money(p.price*p.qty)}</b><div class="av-list-qty"><button type="button" data-list-minus="${i}" aria-label="Azalt">−</button><span>${p.qty}</span><button type="button" data-list-plus="${i}" aria-label="Artır" ${p.qty>=99||(p.end&&p.end<localDate)||(p.start&&p.start>localDate)?'disabled':''}>+</button><button type="button" data-list-remove="${i}">Sil</button></div></div></div>`).join(''):'<p class="av-list-empty">Henüz ürün eklemediniz. Ürün detayından listenize ekleyebilirsiniz.</p>'}</div><div class="av-list-footer"><div class="av-list-total"><span>Tahmini toplam</span><strong>${money(total)}</strong></div><small>Liste sipariş değildir. Örnek ürünlerin şube fiyatı doğrulanmamıştır. Kampanya tarihlerini ve mağaza fiyatlarını kontrol edin.</small>${shoppingList.length?`<div class="av-list-share"><a class="av-whatsapp" href="https://wa.me/?text=${encodeURIComponent(shareText())}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c0 3 2 5 5 6l1-2"/></svg>WhatsApp ile gönder</a><a href="mailto:?subject=${encodeURIComponent('Avantage alışveriş listem')}&amp;body=${encodeURIComponent(shareText())}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>E-posta</a>${navigator.share?'<button type="button" data-list-share><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>Diğer kanallar</button>':''}<button type="button" data-list-copy><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>Listeyi kopyala</button></div><button class="av-clear" type="button" data-list-clear>Listeyi temizle</button>`:''}<p role="status" id="av-list-status"></p></div>`;}
  listButton.addEventListener('click',()=>{renderList();listDialog.showModal();});
  listDialog.addEventListener('click',async e=>{const b=e.target.closest('button');if(e.target===listDialog||b?.hasAttribute('data-list-close')){listDialog.close();return;}if(!b)return;const d=b.dataset;if('listPlus' in d){const p=shoppingList[Number(d.listPlus)];if(p&&(!p.end||p.end>=localDate)&&(!p.start||p.start<=localDate))p.qty=Math.min(99,p.qty+1);}else if('listMinus' in d){const p=shoppingList[Number(d.listMinus)];if(p){if(p.qty===1)shoppingList.splice(Number(d.listMinus),1);else p.qty--;}}else if('listRemove' in d){shoppingList.splice(Number(d.listRemove),1);}else if('listClear' in d){if(!confirm('Alışveriş listenizi temizlemek istiyor musunuz?'))return;shoppingList=[];}else if('listCopy' in d){try{await navigator.clipboard.writeText(shareText());listDialog.querySelector('#av-list-status').textContent='Liste kopyalandı.';}catch{listDialog.querySelector('#av-list-status').textContent='Kopyalama başarısız; e-posta veya WhatsApp kullanın.';}return;}else if('listShare' in d){try{await navigator.share({title:'Avantage alışveriş listem',text:shareText()});}catch{}return;}else return;persistList();renderList();});

  // V59: shared local shopping-list quantities, scoped to campaign or branch.

  const av59Local=new Map();
  function av59LocalKey(p,b){return (p.preview?'preview:':'local:')+b.id+':'+p.start+':'+p.id;}
  function av59LocalValid(p){return !av59Out(p)&&(p.preview===true||(p.start<=localDate&&p.end>=localDate))&&Number.isFinite(p.price)&&p.price>=0;}
  function av59AddLocal(p,b){if(!av59LocalValid(p))return false;const key=av59LocalKey(p,b),old=shoppingList.find(x=>x.id===key);if(old&&old.qty>=99)return false;if(old){old.qty++;old.price=p.price;}else {if(shoppingList.length>=200)return false;shoppingList.push({id:key,name:p.name,unit:p.unit,price:p.price,qty:1,period:p.preview?'ÖRNEK · Şube fiyatı doğrulanmadı · '+b.name:p.start+' – '+p.end+' · '+b.name,start:p.preview?null:p.start,end:p.preview?null:p.end,preview:!!p.preview,branchId:b.id,branchName:b.name,branchOnly:true,image:p.image||'',illustrative:!p.image});}persistList();return true;}
  window.av59LocalCard=(p,b,index)=>{if(av59Out(p))return '<button class="av24-add" disabled>Tükendi</button>';if(!av59LocalValid(p))return '<button type="button" class="av24-add" disabled>Geçerli değil</button>';const key=av59LocalKey(p,b);av59Local.set(key,{p,b});return av59Action(p,true).replace('data-av59-id="'+escaped(p.id)+'"','data-av59-id="'+escaped(p.id)+'" data-av59-local="'+escaped(key)+'"');};
  window.av59UnitPrice=av59UnitPrice;
  window.av59OldPrice=av59OldPrice;
  function av59Resolve(node){if(node.dataset.av59Local){const item=av59Local.get(node.dataset.av59Local);return item?{...item,key:node.dataset.av59Local,valid:av59LocalValid(item.p)}:null;}const p=products.find(x=>x.id===node.dataset.av59Id);return p&&campaign?{p,key:campaign.start+':'+p.id,valid:!campaign.demo&&!draft&&campaign.start<=localDate&&campaign.end>=localDate&&!av59Out(p)}:null;}
  function av59Sync(){document.querySelectorAll('[data-av59-id]').forEach(node=>{const item=av59Resolve(node);if(!item)return;const {p,key,valid}=item;const qty=shoppingList.find(x=>x.id===key)?.qty||0;const state=String(qty)+':'+valid;if(node.dataset.av59Qty===state)return;const focus=node.contains(document.activeElement)?document.activeElement?.dataset.av59Delta:null;node.dataset.av59Qty=state;node.innerHTML=!valid?'<button class="av24-add" disabled>'+ (av59Out(p)?'Tükendi':'Geçerli değil')+'</button>':qty?'<div class="av59-counter" role="group" aria-label="'+escaped(p.name)+' miktarı"><button type="button" data-av59-delta="-1" aria-label="'+escaped(p.name)+' azalt">−</button><span aria-live="polite">'+qty+'</span><button type="button" data-av59-delta="1" aria-label="'+escaped(p.name)+' artır" '+(qty>=99?'disabled':'')+'>+</button></div>':av59Action(p,true).replace(/^<div[^>]*>|<\/div>$/g,'');if(focus) (node.querySelector('[data-av59-delta="'+focus+'"]:not(:disabled)')||node.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});});}
  const av59Lock=new Map();
  document.addEventListener('click',ev=>{const btn=ev.target.closest('[data-av59-delta]');if(!btn)return;const node=btn.closest('[data-av59-id]');if(!node)return;ev.preventDefault();const item=av59Resolve(node);if(!item?.valid)return;const {p,key,b}=item;if(av59Lock.has(key))return;av59Lock.set(key,true);try{const delta=Number(btn.dataset.av59Delta);if(delta===1){if(b)av59AddLocal(p,b);else addToList(p);}else if(delta===-1){const i=shoppingList.findIndex(x=>x.id===key);if(i>=0){if(shoppingList[i].qty===1)shoppingList.splice(i,1);else shoppingList[i].qty--;persistList();}}}finally{setTimeout(()=>av59Lock.delete(key),180);}});
  document.addEventListener('error',ev=>{const img=ev.target;if(!(img instanceof HTMLImageElement)||!img.closest('.av24-offer,.av36-alt-card,.av-detail-photo,.av-list-photo'))return;const placeholder=document.createElement('span');placeholder.className='av59-image-fallback';placeholder.textContent='Görsel yok';img.replaceWith(placeholder);},true);
  new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('[data-av59-id]')||n.querySelector?.('[data-av59-id]')))))av59Sync();}).observe(main,{childList:true,subtree:true});
  window.addEventListener('storage',ev=>{if(ev.key!==listKey)return;try{const data=JSON.parse(ev.newValue||'[]');if(Array.isArray(data)){shoppingList=data.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.price)&&p.price>=0&&Number.isInteger(p.qty)&&p.qty>0&&p.qty<=99).slice(0,200);updateListButton();av59Sync();if(listDialog.open)renderList();}}catch{}});
  av59Sync();
  listDialog.addEventListener('close',()=>listButton.focus());
  updateListButton();
  productDialog.addEventListener('click',e=>{const b=e.target.closest('[data-list-add]');if(!b)return;const p=products.find(x=>x.id===b.dataset.listAdd);if(!p||!addToList(p))return;b.textContent='✓ Listeye eklendi · Tekrar ekle';});
  // V36: alternatives use only the product pool supplied by the current campaign or branch.
  function avFamily(p){return p.ingredientFamily||p.productFamily||((window.avProductFamilies||{})[p.id])||null;}
  function avQuantity(unit){const m=String(unit||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|l|ml|stuks?|pcs?)$/i);if(!m)return null;const n=Number(m[1].replace(',','.')),u=m[2].toLowerCase();if(!Number.isFinite(n)||n<=0)return null;return {type:['g','kg'].includes(u)?'kg':['l','ml'].includes(u)?'l':'stuk',amount:['g','ml'].includes(u)?n/1000:n};}
  function avAlternatives(product,pool){const family=avFamily(product),quantity=avQuantity(product.unit);const seen=new Set();return (pool||[]).filter(p=>{if(!p||p.id===product.id||seen.has(p.id)||!Number.isFinite(p.price)||p.price<0||Boolean(p.preview)!==Boolean(product.preview))return false;seen.add(p.id);return true;}).map(p=>{const sameFamily=Boolean(family&&family===avFamily(p)),sameCategory=Boolean(product.category&&product.category===p.category);const q=avQuantity(p.unit);const comparable=sameFamily&&quantity&&q&&quantity.type===q.type;const cheaper=Boolean(comparable&&p.price/q.amount<product.price/quantity.amount-0.000001);return {p,sameFamily,sameCategory,cheaper,unitPrice:comparable?p.price/q.amount:null,unitType:comparable?q.type:null,score:sameFamily?100+(cheaper?10:0):sameCategory?10:0};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||(a.unitPrice??Infinity)-(b.unitPrice??Infinity)||a.p.name.localeCompare(b.p.name)).slice(0,4);}
  function avAlternativeMarkup(product,pool){const items=avAlternatives(product,pool);if(!items.length)return '';return '<section class="av36-alternatives" aria-label="Alternatif ve benzer ürünler"><h3>Alternatieve producten</h3><p>Alternatif ve benzer kampanyalı ürünler</p><div class="av36-alt-grid">'+items.map((x,i)=>'<button type="button" class="av36-alt-card" data-av36-alt="'+i+'">'+(x.p.image?'<img src="'+escaped(x.p.image)+'" alt="" loading="lazy">':'<span class="av36-alt-empty">Görsel yok</span>')+'<span class="av36-alt-name">'+escaped(x.p.name)+'</span><small>'+escaped(x.p.unit)+'</small><strong>'+money(x.p.price)+'</strong><small class="av36-alt-kind">'+(x.sameFamily?'Alternatif ürün':'Aynı kategoriden')+'</small>'+(x.cheaper?'<small class="av36-alt-value">Birim fiyatı daha düşük</small>':'')+(x.unitPrice!==null?'<small>'+money(x.unitPrice)+' / '+escaped(x.unitType)+'</small>':'')+(x.p.preview?'<small>Örnek fiyat</small>':'')+'</button>').join('')+'</div></section>';}
  function avBindAlternatives(product,pool,open){const items=avAlternatives(product,pool);productDialog.querySelectorAll('[data-av36-alt]').forEach(button=>button.onclick=()=>{const item=items[Number(button.dataset.av36Alt)];if(item)open(item.p);});}
  // V32: one product popup for national and local products.

  // V65: one product detail renderer, independent of the surface opening it.
  function av65Open(product,button,branch=null,pool=products){
    if(!product||!Number.isFinite(product.price))return;
    if(button)previousProductButton=button;
    const branchName=branch?branch.name.replace(/^Avantage Supermarkt\s*[–-]\s*/,''):'';
    const period=branch?(product.preview?'Örnek fiyat · Şube fiyatı doğrulanmadı':date.formatRange(new Date(product.start),new Date(product.end))):(draft?'Kampanya taslağı · ':campaign?.demo?'Örnek kampanya · ':campaign?.start>localDate?'Yakında başlayacak kampanya · ':'')+dateRange;
    const valid=branch?av59LocalValid(product):campaign&&!campaign.demo&&!draft&&campaign.start<=localDate&&campaign.end>=localDate&&!av59Out(product);
    const action=valid?(branch?window.av59LocalCard(product,branch,0):av59Action(product,true)):av59Out(product)?'<button class="av24-add" disabled>Tükendi</button>':'';
    const store=branch?'/market/magazalar/?sube='+encodeURIComponent(branch.id):marketUrl('magazalar');
    const shareUrl=new URL(store,location.origin).href;
    const recommendation=['Avantage ürün önerisi',product.name+' · '+product.unit+' · '+money(product.price),branch?'Avantage '+branchName:'Avantage Süper Market',product.preview?'Örnek fiyat — şube fiyatı doğrulanmadı.':period,shareUrl].filter(Boolean).join('\n');
    const recommend='<a class="button av68-recommend" href="https://wa.me/?text='+encodeURIComponent(recommendation)+'" target="_blank" rel="noopener noreferrer" aria-label="Ürünü WhatsApp ile öner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c0 3 2 5 5 6l1-2"/></svg>Öner</a>';
    document.querySelector('#product-detail').innerHTML=
      '<div class="av-detail-photo">'+(product.image?'<img class="detail-image" src="'+escaped(product.image)+'" alt="'+escaped(product.name)+'">':'<span class="av-empty-photo">Ürün görseli henüz yok</span>')+'</div>'+
      '<div class="dialog-copy"><p class="eyebrow">'+escaped(product.category)+' · '+escaped(product.unit)+'</p><h2 id="product-name">'+escaped(product.name)+'</h2><p class="detail-price">'+money(product.price)+'</p><p>'+escaped(period)+(branch?' · '+escaped(branchName):'')+'</p>'+
      (product.availability?'<p>'+escaped(product.availability)+'</p>':'')+
      '<div class="av74-popup-actions'+(action?' has-add':'')+'">'+(action?'<div class="av59-dialog-action">'+action+'</div>':'')+
      '<div class="av67-branch-links av68-product-links'+(branch?'':' av73-share-only')+'">'+(branch?'<a class="button primary" data-store-link href="'+escaped('https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(branch.street+', '+branch.postcode+' '+branch.city+', Nederland'))+'" target="_blank" rel="noopener noreferrer" aria-label="Avantage '+escaped(branchName)+' yol tarifi al">Yol tarifi al '+arrow+'</a>':'')+recommend+'</div></div>'+'</div>'+avAlternativeMarkup(product,pool);
    productDialog.classList.toggle('av67-no-alternatives',!document.querySelector('#product-detail .av36-alternatives'));
    av59Sync();
    avBindAlternatives(product,pool,next=>av65Open(next,previousProductButton,branch,pool));
    if(!productDialog.open)productDialog.showModal();
    productDialog.scrollTop=0;document.querySelector('#product-detail').scrollTop=0;
  }
  window.avOpenLocalProduct=(product,branch,button,pool=[])=>av65Open(product,button,branch,pool);
  function openProduct(button,selectedProduct=null){av65Open(selectedProduct||products.find(item=>item.id===button?.dataset.product),button,null,products);}
  function openForm(kind) {
    const career = kind === 'career';
    document.querySelector('#form-body').innerHTML = `<div class="dialog-copy">
      <h2 id="form-title">${career ? 'İş Başvurusu' : 'İletişim Formu'}</h2>
      <p class="form-note">Önizleme formu. Denemek için örnek bilgiler kullanabilirsiniz.</p>
      <form class="entry-form" method="post" autocomplete="off">
        <label>Ad Soyad<input name="name" autocomplete="name" required maxlength="120"></label>
        <label>E-posta<input type="email" name="email" autocomplete="email" required maxlength="254"></label>
        ${career ? `<label>Telefon<input type="tel" name="phone" autocomplete="tel" required maxlength="30"></label>
          <label>Tercih Edilen Şube<select name="branch"><option value="">Şube seçin</option>${branches.map(branch => `<option value="${escaped(branch.name)}">${escaped(branch.name)}</option>`).join('')}</select></label>
          <label>İlgilendiğiniz Pozisyon<input name="position" required maxlength="120"></label>` : ''}
        <label>${career ? 'Ek Not (İsteğe Bağlı)' : 'Mesajınız'}<textarea name="message" rows="3" maxlength="2000" ${career ? '' : 'required'}></textarea></label>
        <button class="button primary" type="submit">Formu Önizle ${arrow}</button>
        <p class="form-status" role="status"></p>
      </form></div>`;
    if(!formDialog.open)formDialog.showModal();
  }
  formDialog.addEventListener('submit', event => {
    event.preventDefault();
    formDialog.querySelector('.form-status').textContent = 'Form doğrulandı. Bu önizlemede bilgiler gönderilmez.';
  });
  document.querySelectorAll('dialog:not(.av-list-dialog)').forEach(dialog => {
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  });
  productDialog.addEventListener('close', () => {
    if (!productDialog.dataset.storeLink) previousProductButton?.focus({ preventScroll: true });
    delete productDialog.dataset.storeLink;
  });
  productDialog.addEventListener('click', event => {
    if (!event.target.closest('[data-store-link]')) return;
    productDialog.dataset.storeLink = 'true';
    productDialog.close();
  });
  main.addEventListener('click', event => {
    const add=event.target.closest('[data-card-add]');if(add){const p=products.find(x=>x.id===add.dataset.cardAdd);if(p&&addToList(p)){const label=add.querySelector('span');if(label){label.textContent='✓ Listeye eklendi';clearTimeout(add._reset);add._reset=setTimeout(()=>{label.textContent='Listeye ekle';},1400);}}return;}
    const filter = event.target.closest('[data-category]');
    const product = event.target.closest('[data-product]');
    const form = event.target.closest('[data-form]');
    if (filter) {
      activeCategory = filter.dataset.category;
      main.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', button === filter));
      renderProducts();
    }
    if (product) openProduct(product);
    if (form) openForm(form.dataset.form);
  });
}
