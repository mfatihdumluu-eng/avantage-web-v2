const site = document.body.dataset.site;
const main = document.querySelector('#main');
const marketPage = document.body.dataset.page || 'home';
const marketLinks = [
  ['Kampanyalar', 'kampanyalar', 'Haftanın indirimli ürünlerini inceleyin.'],
  ['Kampanya Dergisi', 'dergi', 'Güncel dergiyi sayfa sayfa çevirin.'],
  ['Yemek Tarifleri', 'tarifler', 'Günlük sofralar için pratik tarifler.'],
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
  <a class="brand" href="${site === 'market' ? marketUrl() : '/'}" aria-label="${site === 'market' ? 'Avantage Süper Market ana sayfa' : 'Avantage ana sayfa'}">${site === 'market' && marketPage === 'home' ? homeBrand : logo}</a>
  ${site === 'market' ? `
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation">Menü <span aria-hidden="true">☰</span></button>
    <nav id="navigation" aria-label="Süper Market menüsü">${marketLinks.map(([label, slug]) => `<a href="${marketUrl(slug)}" ${marketPage === slug ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <a class="switch" href="/doner/">Döner’e Geç ${arrow}</a>
  ` : '<nav class="brand-nav" aria-label="Markalar"><a href="/market/">Süper Market</a><a href="/doner/">Döner</a></nav>'}
</div>`;
document.querySelector('.menu-toggle')?.addEventListener('click', event => {
  const button = event.currentTarget;
  button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'false');
});
document.querySelector('#navigation')?.addEventListener('click', () => {
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
});

document.querySelector('#footer').innerHTML = `<div class="wrap footer-inner">
  <a class="brand" href="/" aria-label="Avantage ana sayfa">${logo}</a>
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
  const current = window.campaigns.filter(item => !item.demo && item.start <= localDate && item.end >= localDate)
    .sort((a, b) => b.start.localeCompare(a.start))[0];
  const upcoming = window.campaigns.filter(item => !item.demo && item.start > localDate).sort((a,b)=>a.start.localeCompare(b.start))[0];
  const homeCampaign = current ?? upcoming;
  let draft;
  if (new URLSearchParams(location.search).get('taslak') === '1') {
    try { draft = JSON.parse(sessionStorage.getItem('avantage-campaign-preview')); } catch { draft = null; }
  }
  const campaign = marketPage === 'home' ? homeCampaign : (draft ?? current ?? window.campaigns.find(item => item.demo));
  const campaignLabel = draft ? 'KAMPANYA TASLAĞI' : campaign?.demo ? 'ÖRNEK KAMPANYA' : 'HAFTALIK KAMPANYA';
  const products = campaign?.products ?? [];
  const pages = campaign?.pages ?? [];
  const categories = ['Tümü', ...new Set(products.map(product => product.category))];
  const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const dateRange = campaign ? date.formatRange(new Date(campaign.start), new Date(campaign.end)) : '';
  const price = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: campaign?.currency ?? 'EUR' });
  let activeCategory = 'Tümü';
  let previousProductButton;
  const content = {
    home: `<section class="wrap market-hero-wrap market-slider" aria-roledescription="carousel" aria-label="Avantage öne çıkanlar">
    <div class="market-slides" id="market-slides">
      ${[
        [current ? 'Haftanın fırsatları' : 'Tazelik burada.', current ? 'Avantage’ta.' : 'Lezzet burada.', current ? 'Geçerli kampanyamızdaki ürünleri keşfedin.' : 'Dünyanın lezzetleri, mahallenizdeki markette.', current ? 'Kampanyaları Gör' : 'Ürünlerimizi keşfet', current ? marketUrl('kampanyalar') : '#avantage-products', '/assets/market.jpg', 'green'],
        ['Taze meyve', 've sebzeler.', 'Mevsimin renkleri sofranızda.', 'Ürünleri Keşfet', '#avantage-products', '/assets/tomato.jpg', 'olive'],
        ['Haftalık', 'folder.', current ? 'Kampanya dergisine göz atın.' : 'Yeni kampanyamız çok yakında.', 'Folder’ı Aç', marketUrl('dergi'), '/assets/orange.jpg', 'blue'],
        ['Sofranızın', 'vazgeçilmezleri.', 'Her gün ihtiyacınız olan lezzetler.', 'Ürünleri Keşfet', '#avantage-products', '/assets/bread.jpg', 'gold'],
        ['Size en yakın', 'Avantage.', 'Mahallenizdeki alışveriş adresiniz.', 'Mağaza Bul', marketUrl('magazalar'), '/assets/market.jpg', 'green']
      ].map(([title,accent,description,action,url,img,tone],i)=>`<article class="market-hero market-slide tone-${tone}" ${i ? 'hidden' : ''} aria-label="${i+1} / 5"><div class="market-hero-copy"><p class="eyebrow">AVANTAGE SUPERMARKT</p><${i===0?'h1':'h2'}>${title}<br><em>${accent}</em></${i===0?'h1':'h2'}><p>${description}</p><div class="actions"><a class="button sun" href="${url}">${action} ${arrow}</a></div></div><img src="${img}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}></article>`).join('')}
    </div>
    <div class="slider-controls"><button type="button" data-slide-step="-1" aria-label="Önceki slayt">‹</button><div class="slider-dots">${Array.from({length:5},(_,i)=>`<button type="button" data-slide-index="${i}" aria-label="Slayt ${i+1}" aria-current="${i===0}"></button>`).join('')}</div><button type="button" data-slide-step="1" aria-label="Sonraki slayt">›</button><button type="button" data-slide-play aria-label="Otomatik geçişi durdur">Ⅱ</button></div>
  </section>
  <section class="wrap market-shortcuts jubilee-inspired" aria-label="Hızlı erişim">
    <a class="market-shortcut shortcut-products" href="#avantage-products"><div class="shortcut-visual"><img src="/assets/market.jpg" alt="" loading="lazy"></div><div class="shortcut-caption"><div><h2>Avantage Ürünleri</h2><p>Ürünleri keşfet</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
    <a class="market-shortcut shortcut-folder" href="${marketUrl('dergi')}"><div class="shortcut-visual folder-visual">${current?.pages?.[0]?.image ? `<img class="actual-folder" src="${escaped(current.pages[0].image)}" alt="Güncel folder" loading="lazy">` : `<div class="jubilee-folder"><b>avantage.</b><img src="/assets/market.jpg" alt="" loading="lazy"><strong>Folder</strong><small>Haftalık fırsatlar</small></div>`}</div><div class="shortcut-caption"><div><h2>Folder</h2><p>${'Dergiyi incele'}</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
    <a class="market-shortcut shortcut-stores" href="${marketUrl('magazalar')}"><div class="shortcut-visual store-visual"><div class="city-board"><span>AVANTAGE</span><strong>${branches.length}</strong><small>MAĞAZA</small><p>${[...new Set(branches.map(b=>b.city))].map(escaped).join(" · ")}</p></div></div><div class="shortcut-caption"><div><h2>Mağazalarımız</h2><p>Şehrindeki mağazayı bul</p></div><span class="shortcut-arrow">${arrow}</span></div></a>
  </section>
  <section class="wrap section home-weekly" aria-labelledby="weekly-title">
    <div class="offer-heading"><div><p class="offer-kicker">AVANTAGE ACTIES</p><h2 id="weekly-title">Haftanın fırsatları</h2>${homeCampaign ? `<p class="offer-period">${dateRange} <span>·</span> ${current ? 'Geçerli kampanya' : 'Gelecek kampanya'}</p>` : ''}</div><a class="offer-folder-link" href="${marketUrl('dergi')}">Folder’ı incele ${arrow}</a></div>
    ${homeCampaign?.products?.length ? `<div class="offer-toolbar"><div id="home-offer-filters" aria-label="Kampanya kategorileri">${['Tümü',...new Set(products.map(p=>p.category))].map((cat,i)=>`<button type="button" data-home-filter="${escaped(cat)}" aria-pressed="${i===0}">${escaped(cat==='Vlees'?'Kasap':cat==='Zuivel'?'Süt ürünleri':cat==='Diepvries'?'Dondurulmuş':cat)}</button>`).join('')}</div><span id="home-offer-count" aria-live="polite"></span></div><div class="products" id="home-offers"></div>` : `<div class="weekly-empty"><div><h3>Yeni folder çok yakında</h3><p>Yeni haftanın fırsatlarını burada keşfedin.</p></div></div>`}
  </section>
  <section class="home-departments" id="avantage-products"><div class="wrap section">
    <div class="section-title"><div><h2>Reyonlarımızı keşfedin</h2><p>Günlük alışverişiniz için farklı ürün grupları.</p></div></div>
    <div class="department-grid">${[['Sebzeler','/assets/pepper.jpg','Taze ürünler'],['Meyveler','/assets/apple.jpg','Mevsimin lezzetleri'],['Fırın','/assets/bread.jpg','Ekmek çeşitleri'],['Temel Gıda','/assets/oil.jpg','Mutfağınız için']].map(([label,img,desc])=>`<article class="department-card"><img src="${img}" alt="" loading="lazy"><div><h3>${label}</h3><p>${desc}</p></div></article>`).join('')}</div>
    <p class="assortment-note">Ürün çeşitleri mağazaya göre değişebilir.</p></div>
  </section>
  <section class="wrap section home-locator"><div class="locator-feature"><div class="locator-copy"><h2><strong>${branches.length}</strong> mağaza.<br>Size daha yakınız.</h2><p>Şehir, adres veya posta koduyla mağazalarımızı arayın.</p><label for="home-city">Şehir veya posta kodu</label><div class="locator-search-row"><input id="home-city" type="search" placeholder="Örn. Dordrecht, 3317" autocomplete="off"><button type="button" class="button primary" id="home-store-search">Ara ${arrow}</button></div><a class="text-link" href="${marketUrl('magazalar')}">Tüm mağazalar ${arrow}</a></div><div class="locator-results"><h3>Mağazalarımız</h3><div id="home-store-results" aria-live="polite"></div></div></div></section>
  <section class="home-anniversary"><div class="wrap anniversary-inner"><div><p class="eyebrow">AVANTAGE · 15 JAAR</p><h2>15 yıldır birlikte.</h2><p>Bir hayalle başlayan yolculuğumuzun hikâyesini keşfedin.</p><a class="button anniversary-button" href="https://avantage-15-jaar-v3.vercel.app/">Hikâyemizi keşfet ${arrow}</a></div><div class="anniversary-type" aria-hidden="true">15<span>JAAR<br>SAMEN.</span></div></div></section>
  <section class="wrap section home-service"><a href="${marketUrl('kariyer')}"><h3>Avantage’ta kariyer</h3><p>Ekibimize katılın.</p>${arrow}</a><a href="${marketUrl('iletisim')}"><h3>Size yardımcı olalım.</h3><p>Bizimle iletişime geçin.</p>${arrow}</a></section>`,
    kampanyalar: `<section class="wrap section">
    <div class="section-title"><h1>Reklamdaki Ürünler</h1>${campaign ? `<p>${draft ? 'Taslak fiyatlar • ' : campaign.demo ? 'Örnek fiyatlar • ' : ''}${dateRange}</p>` : ''}</div>
    ${products.length ? `<div class="filters" aria-label="Ürün kategorileri">${categories.map(category => `<button type="button" data-category="${escaped(category)}" aria-pressed="${category === activeCategory}">${escaped(category)}</button>`).join('')}</div>
    <div class="products" id="products"></div>` : '<p>Güncel kampanya ürünleri burada yayımlanacak.</p>'}
  </section>`,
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
    </div><div id="magazine-page-products"></div>` : '<p>Bir sonraki kampanya dergisi burada yayımlanacak.</p>'}
  </div></section>`,
    magazalar: `<section class="wrap section">
    <div class="section-title"><h1>Mağazalarımız</h1></div>
    <div class="branch-grid">${branches.map(branchCard).join('')}</div>
  </section>`,
    kariyer: `<section class="wrap section">
    <div class="feature"><div><h1>Avantage’ta Kariyer</h1><p>Ekibimize katılmak için iş başvuru formunu inceleyin.</p></div><button class="button sun" type="button" data-form="career">İş Başvurusu Yap ${arrow}</button></div>
  </section>`,
    hakkimizda: `<section class="wrap section">
    <div class="section-title"><h1>Hakkımızda</h1></div>
    <p class="section-copy">Avantage Süper Market, günlük mutfak ihtiyaçlarından haftalık alışverişe kadar uzanan bir ürün seçkisini bir araya getirir.</p>
    <div class="info-grid">
      <article class="info-card"><h3>Misyonumuz</h3><p>Günlük alışverişi kolaylaştırmak, taze ürünleri ve haftalık fırsatları müşterilerimizle buluşturmak.</p></article>
      <article class="info-card"><h3>Vizyonumuz</h3><p>Mağazalarımızın bulunduğu her mahallede ilk akla gelen alışveriş adreslerinden biri olmak.</p></article>
    </div>
  </section>`,
    tarifler: `<section class="wrap recipe-page"><div class="recipe-intro"><p class="eyebrow">AVANTAGE MUTFAĞI</p><h1>Bugün ne pişirsek?</h1><p>Her gün için pratik, lezzetli yemek fikirleri.</p></div><div class="recipe-grid">${[["Fırında sebzeli tavuk","45 dk","4 kişilik","Ana yemek",["600 g tavuk but","3 patates","2 biber","2 yemek kaşığı zeytinyağı","Tuz, karabiber"],["Fırını 200°C'ye ısıtın. Sebzeleri doğrayın.","Tavuk ve sebzeleri yağ ve baharatla harmanlayıp tepsiye yayın.","Tavuk iç sıcaklığı 75°C'ye ulaşana kadar yaklaşık 35–45 dakika pişirin."]],["Domatesli bulgur pilavı","30 dk","4 kişilik","Ana yemek",["2 su bardağı bulgur","2 domates","1 soğan","1 yemek kaşığı salça","3 su bardağı sıcak su"],["Soğanı yağda kavurun, domates ve salçayı ekleyin.","Bulguru ve suyu ekleyip kısık ateşte suyunu çekene kadar pişirin.","10 dakika dinlendirip servis edin."]],["Peynirli Akdeniz salatası","15 dk","2 kişilik","Salata",["150 g beyaz peynir","2 domates","1 salatalık","Zeytin","Zeytinyağı ve limon"],["Sebzeleri doğrayın.","Peyniri ve zeytini ekleyin.","Zeytinyağı ve limonla harmanlayın."]],["Ev yapımı köfte","35 dk","4 kişilik","Ana yemek",["500 g dana kıyma","1 soğan","1 yumurta","3 yemek kaşığı galeta unu","Kimyon, karabiber, tuz"],["Malzemeleri yoğurup köfte şekli verin.","Isıtılmış tavada iki yüzünü pişirin.","Köftelerin iç sıcaklığı en az 71°C olduğunda servis edin."]],["Yoğurtlu meze","10 dk","4 kişilik","Meze",["250 g süzme yoğurt","1 diş sarımsak","1 salatalık","Dereotu","Zeytinyağı"],["Salatalığı rendeleyip suyunu sıkın.","Yoğurt, sarımsak ve dereotuyla karıştırın.","Zeytinyağı gezdirip soğuk servis edin."]],["Meyveli yoğurt kasesi","10 dk","2 kişilik","Kahvaltı",["250 g yoğurt","1 elma","1 portakal","4 yemek kaşığı yulaf"],["Meyveleri yıkayıp doğrayın.","Yoğurdu kaselere paylaştırın.","Meyveleri ve yulafı ekleyin."]]].map(([name,time,servings,category,ingredients,steps],i)=>`<article class="recipe-card"><div class="recipe-card-top"><span>${escaped(category)}</span><span>${escaped(time)} · ${escaped(servings)}</span></div><h2>${escaped(name)}</h2><details><summary>Tarifi incele</summary><h3>Malzemeler</h3><ul>${ingredients.map(item=>`<li>${escaped(item)}</li>`).join('')}</ul><h3>Hazırlanışı</h3><ol>${steps.map(item=>`<li>${escaped(item)}</li>`).join('')}</ol></details></article>`).join('')}</div><p class="recipe-note">Malzemeleri Avantage mağazalarından keşfedebilirsiniz. Ürün çeşitleri mağazaya göre değişebilir.</p><a class="button primary" href="${marketUrl('magazalar')}">Mağazalarımız ${arrow}</a></section>`,
    iletisim: `<section class="wrap section">
    <div class="feature contact"><div><h1>İletişim</h1><p>Soru, öneri ve geri bildirimleriniz için iletişim formuna ulaşın.</p></div><button class="button primary" type="button" data-form="contact">Mesaj Yaz ${arrow}</button></div>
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
  function renderProducts() {
    document.querySelector('#products').innerHTML = products
      .filter(product => activeCategory === 'Tümü' || product.category === activeCategory)
      .map(product => productCard(product)).join('');
  }

  function initMagazine(book) {
    const slots = [...book.querySelectorAll('.book-slot')];
    const previous = document.querySelector('#previous-page');
    const next = document.querySelector('#next-page');
    const status = document.querySelector('#page-status');
    const pageProducts = document.querySelector('#magazine-page-products');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const label = draft ? 'TASLAK DERGİ' : campaign.demo ? 'ÖRNEK DERGİ' : 'AVANTAGE SÜPER MARKET';
    const interiors = pages.map((page, index) => ({
      ...page, kind: 'content', number: index + 1,
      items: page.products.map(id => products.find(product => product.id === id)).filter(Boolean)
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
          ? `<img class="magazine-image" src="${escaped(page.image)}" width="1080" height="1440" alt="${escaped(page.title)}">`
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
          <div class="products">${[...all.values()].map(product => productCard(product, extras.has(product.id) ? '' : 'mobile-spread-products')).join('')}</div>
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
  if (document.querySelector('#products')) renderProducts();
  const homeOffers = document.querySelector('#home-offers');
  if (homeOffers) {
    const featured=products.slice(0,20);
    const filters=document.querySelector('#home-offer-filters');
    const count=document.querySelector('#home-offer-count');
    const nlPrice=new Intl.NumberFormat('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});
    const names={Vlees:'Kasap',Zuivel:'Süt ürünleri',Diepvries:'Dondurulmuş',Sucuk:'Sucuk','Temel Gıda':'Temel gıda'};
    const previewImages={Vlees:'/assets/market.jpg',Sucuk:'/assets/pepper.jpg',Zuivel:'/assets/bread.jpg',Diepvries:'/assets/orange.jpg','Temel Gıda':'/assets/oil.jpg'};
    function renderHomeOffers(category='Tümü'){
      const visible=featured.filter(p=>category==='Tümü'||p.category===category);
      homeOffers.innerHTML=visible.map(p=>`<button type="button" class="product home-promo" data-product="${escaped(p.id)}"><span class="offer-card-top"><span class="offer-category">${escaped(names[p.category]||p.category)}</span><span class="offer-tag">ACTIE</span></span>${p.image?`<img src="${escaped(p.image)}" alt="" width="360" height="240" loading="lazy">`:`<span class="offer-preview-image"><img src="${escaped(previewImages[p.category] || '/assets/market.jpg')}" alt="" width="360" height="240" loading="lazy"><small>Temsili görsel</small></span>`}<span class="product-copy"><strong>${escaped(p.name)}</strong><small>${escaped(p.unit)}</small><span class="product-bottom"><b><span class="offer-euro">€</span> ${nlPrice.format(p.price)}</b>${arrow}</span>${p.availability?`<span class="offer-bulk">${escaped(p.availability)}</span>`:''}</span></button>`).join('');
      count.textContent=visible.length+' ürün';
    }
    filters.addEventListener('click',e=>{const btn=e.target.closest('[data-home-filter]');if(!btn)return;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));renderHomeOffers(btn.dataset.homeFilter);});
    renderHomeOffers();
  }
  const storeInput = document.querySelector('#home-city'), storeResults = document.querySelector('#home-store-results');
  if (storeInput && storeResults) {
    const normalize = value => String(value).toLocaleLowerCase('nl-NL').replace(/\\s+/g,'');
    function showStores() {
      const term=normalize(storeInput.value.trim());
      const matches=branches.filter(b=>normalize([b.name,b.city,b.postcode,b.street].join(' ')).includes(term));
      storeResults.innerHTML=matches.length ? matches.slice(0,term?9:4).map(b=>`<a class="home-store-result" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.street+', '+b.postcode+' '+b.city+', Nederland')}"><div><strong>${escaped(b.name.replace('Avantage Supermarkt – ',''))}</strong><small>${escaped(b.street)} · ${escaped(b.postcode)}</small></div>${arrow}</a>`).join('') : '<p>Aramanıza uygun mağaza bulunamadı.</p>';
    }
    storeInput.addEventListener('input',showStores);document.querySelector('#home-store-search').addEventListener('click',showStores);storeInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();showStores();}});showStores();
  }
  const slider = document.querySelector('.market-slider');
  if (slider) {
    const slides = [...slider.querySelectorAll('.market-slide')], dots = [...slider.querySelectorAll('[data-slide-index]')];
    const play = slider.querySelector('[data-slide-play]');
    let index = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
    function show(i) { index = (i + slides.length) % slides.length; slides.forEach((s,j)=>s.hidden=j!==index); dots.forEach((d,j)=>d.setAttribute('aria-current',String(j===index))); }
    function schedule(){clearInterval(timer);if(!paused && !slider.matches(':hover') && !slider.contains(document.activeElement) && !document.hidden) timer=setInterval(()=>show(index+1),6500);}
    function sync(){play.textContent=paused?'▶':'Ⅱ';play.setAttribute('aria-label',paused?'Otomatik geçişi başlat':'Otomatik geçişi durdur');schedule();}
    slider.addEventListener('click',e=>{const step=e.target.closest('[data-slide-step]'),dot=e.target.closest('[data-slide-index]');if(step)show(index+Number(step.dataset.slideStep));if(dot)show(Number(dot.dataset.slideIndex));if(e.target.closest('[data-slide-play]')){paused=!paused;sync();}schedule();});
    slider.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});
    ['mouseenter','mouseleave','focusin','focusout'].forEach(event=>slider.addEventListener(event,()=>setTimeout(schedule,0)));document.addEventListener('visibilitychange',schedule);sync();
  }
  const book = document.querySelector('#book-page');
  if (book) initMagazine(book);

  const productDialog = document.querySelector('#product-dialog');
  const formDialog = document.querySelector('#form-dialog');

  // Personal shopping list: browser storage only, no checkout or account.
  const listKey='avantage-shopping-list-v1';
  const fallbackImages={Vlees:'/assets/market.jpg',Sucuk:'/assets/pepper.jpg',Zuivel:'/assets/bread.jpg',Diepvries:'/assets/orange.jpg','Temel Gıda':'/assets/oil.jpg'};
  let shoppingList=[],storageOK=true;
  try {const saved=JSON.parse(localStorage.getItem(listKey)||'[]');if(Array.isArray(saved)) shoppingList=saved.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.price)&&Number.isInteger(p.qty)&&p.qty>0).slice(0,200);}catch{storageOK=false;}
  const money=n=>new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(n);
  const listButton=document.createElement('button');listButton.type='button';listButton.className='av-list-trigger';listButton.setAttribute('aria-haspopup','dialog');
  document.body.append(listButton);
  const listDialog=document.createElement('dialog');listDialog.className='av-list-dialog';listDialog.setAttribute('aria-labelledby','av-list-title');
  document.body.append(listDialog);
  function persistList(){try{localStorage.setItem(listKey,JSON.stringify(shoppingList));storageOK=true;}catch{storageOK=false;}updateListButton();}
  function updateListButton(){listButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>Alışveriş listem</span> <strong>'+shoppingList.reduce((n,p)=>n+p.qty,0)+'</strong>';}
  function addToList(p){if(!p||campaign?.demo||draft)return;const key=campaign.start+':'+p.id;const found=shoppingList.find(x=>x.id===key);if(found)found.qty=Math.min(99,found.qty+1);else shoppingList.push({id:key,name:p.name,unit:p.unit,price:p.price,qty:1,period:dateRange,image:p.image||fallbackImages[p.category]||'/assets/market.jpg',illustrative:!p.image});persistList();}
  function shareText(){return ['Avantage alışveriş listem','',...shoppingList.map(p=>p.qty+' × '+p.name+' ('+p.unit+') — '+money(p.price*p.qty)+' ['+p.period+']'),'','Tahmini toplam: '+money(shoppingList.reduce((n,p)=>n+p.price*p.qty,0)),'Fiyatlar kampanya tarihleri için geçerlidir. Bu liste sipariş değildir.','https://avantage-web-v2.vercel.app/market/'].join('\n');}
  function renderList(){const total=shoppingList.reduce((n,p)=>n+p.price*p.qty,0);listDialog.innerHTML=`<div class="av-list-head"><div><h2 id="av-list-title">Alışveriş listem</h2><p>${storageOK?'Bu tarayıcıda saklanır.':'Tarayıcı depolaması kapalı; liste kalıcı olmayabilir.'}</p></div><button type="button" data-list-close aria-label="Kapat">×</button></div><div class="av-list-items">${shoppingList.length?shoppingList.map((p,i)=>`<div class="av-list-item"><div class="av-list-photo"><img src="${escaped(p.image)}" alt="">${p.illustrative?'<small>Temsili</small>':''}</div><div class="av-list-info"><strong>${escaped(p.name)}</strong><small>${escaped(p.unit)} · ${escaped(p.period)}</small><b>${money(p.price*p.qty)}</b><div class="av-list-qty"><button type="button" data-list-minus="${i}" aria-label="Azalt">−</button><span>${p.qty}</span><button type="button" data-list-plus="${i}" aria-label="Artır">+</button><button type="button" data-list-remove="${i}">Sil</button></div></div></div>`).join(''):'<p class="av-list-empty">Henüz ürün eklemediniz. Ürün detayından listenize ekleyebilirsiniz.</p>'}</div><div class="av-list-footer"><div class="av-list-total"><span>Tahmini toplam</span><strong>${money(total)}</strong></div><small>Liste sipariş değildir. Kampanya tarihlerini ve mağaza fiyatlarını kontrol edin.</small>${shoppingList.length?`<div class="av-list-share"><a class="av-whatsapp" href="https://wa.me/?text=${encodeURIComponent(shareText())}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7l-4 1 1-4a8 8 0 1 1 15-4Z"/><path d="M9 8c0 3 2 5 5 6l1-2"/></svg>WhatsApp ile gönder</a><a href="mailto:?subject=${encodeURIComponent('Avantage alışveriş listem')}&amp;body=${encodeURIComponent(shareText())}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>E-posta</a>${navigator.share?'<button type="button" data-list-share><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>Diğer kanallar</button>':''}<button type="button" data-list-copy><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>Listeyi kopyala</button></div><button class="av-clear" type="button" data-list-clear>Listeyi temizle</button>`:''}<p role="status" id="av-list-status"></p></div>`;}
  listButton.addEventListener('click',()=>{renderList();listDialog.showModal();});
  listDialog.addEventListener('click',async e=>{const b=e.target.closest('button');if(e.target===listDialog||b?.hasAttribute('data-list-close')){listDialog.close();return;}if(!b)return;const d=b.dataset;if('listPlus' in d){const p=shoppingList[Number(d.listPlus)];if(p)p.qty=Math.min(99,p.qty+1);}else if('listMinus' in d){const p=shoppingList[Number(d.listMinus)];if(p)p.qty=Math.max(1,p.qty-1);}else if('listRemove' in d){shoppingList.splice(Number(d.listRemove),1);}else if('listClear' in d){if(!confirm('Alışveriş listenizi temizlemek istiyor musunuz?'))return;shoppingList=[];}else if('listCopy' in d){try{await navigator.clipboard.writeText(shareText());listDialog.querySelector('#av-list-status').textContent='Liste kopyalandı.';}catch{listDialog.querySelector('#av-list-status').textContent='Kopyalama başarısız; e-posta veya WhatsApp kullanın.';}return;}else if('listShare' in d){try{await navigator.share({title:'Avantage alışveriş listem',text:shareText()});}catch{}return;}else return;persistList();renderList();});
  listDialog.addEventListener('close',()=>listButton.focus());
  updateListButton();
  productDialog.addEventListener('click',e=>{const b=e.target.closest('[data-list-add]');if(!b)return;const p=products.find(x=>x.id===b.dataset.listAdd);if(!p)return;addToList(p);b.textContent='✓ Listeye eklendi · Tekrar ekle';});
  function openProduct(button) {
    const product = products.find(item => item.id === button.dataset.product);
    if (!product) return;
    previousProductButton = button;
    document.querySelector('#product-detail').innerHTML = `<div class="av-detail-photo"><img class="detail-image" src="${escaped(product.image||fallbackImages[product.category]||'/assets/market.jpg')}" alt="${escaped(product.image?product.name:'Temsili görsel')}">${product.image?'':'<small>Temsili görsel</small>'}</div>
      <div class="dialog-copy"><p class="eyebrow">${escaped(product.category)} · ${escaped(product.unit)}</p>
        <h2 id="product-name">${escaped(product.name)}</h2><p class="detail-price">${price.format(product.price)}</p>
        <p>${draft ? 'Kampanya taslağı · ' : campaign.demo ? 'Örnek kampanya · ' : campaign.start > localDate ? 'Yakında başlayacak kampanya · ' : ''}${dateRange}</p>
        ${product.availability ? `<p>${escaped(product.availability)}</p>` : ''}
        ${!campaign?.demo&&!draft?`<button class="button primary av-add" type="button" data-list-add="${escaped(product.id)}">+ Alışveriş listeme ekle</button>`:''}<a class="button primary" data-store-link href="${marketUrl('magazalar')}">Mağazaları Gör ${arrow}</a></div>`;
    productDialog.showModal();
  }
  function openForm(kind) {
    const career = kind === 'career';
    document.querySelector('#form-body').innerHTML = `<div class="dialog-copy">
      <h2 id="form-title">${career ? 'İş Başvurusu' : 'İletişim Formu'}</h2>
      <p class="form-note">Önizleme formu. Denemek için örnek bilgiler kullanabilirsiniz.</p>
      <form class="entry-form">
        <label>Ad Soyad<input name="name" autocomplete="name" required maxlength="120"></label>
        <label>E-posta<input type="email" name="email" autocomplete="email" required maxlength="254"></label>
        ${career ? `<label>Telefon<input type="tel" name="phone" autocomplete="tel" required maxlength="30"></label>
          <label>Tercih Edilen Şube<select name="branch"><option value="">Şube seçin</option>${branches.map(branch => `<option value="${escaped(branch.name)}">${escaped(branch.name)}</option>`).join('')}</select></label>
          <label>İlgilendiğiniz Pozisyon<input name="position" required maxlength="120"></label>` : ''}
        <label>${career ? 'Ek Not (İsteğe Bağlı)' : 'Mesajınız'}<textarea name="message" rows="3" maxlength="2000" ${career ? '' : 'required'}></textarea></label>
        <button class="button primary" type="submit">Formu Önizle ${arrow}</button>
        <p class="form-status" role="status"></p>
      </form></div>`;
    formDialog.showModal();
  }
  formDialog.addEventListener('submit', event => {
    event.preventDefault();
    formDialog.querySelector('.form-status').textContent = 'Form doğrulandı. Bu önizlemede bilgiler gönderilmez.';
  });
  document.querySelectorAll('dialog:not(.av-list-dialog)').forEach(dialog => {
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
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
