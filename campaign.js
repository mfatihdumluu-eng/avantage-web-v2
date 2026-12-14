window.campaigns = [{
  start: '2026-12-10', end: '2026-12-16', demo: true, currency: 'EUR',
  pages: [
    { title: 'Manav fırsatları', color: '#dfedca', products: ['domates', 'portakal', 'elma', 'biber'] },
    { title: 'Sofranın vazgeçilmezleri', color: '#f3e5c7', products: ['ekmek', 'zeytinyagi'] }
  ],
  products: [
    { id: 'domates', name: 'Salkım Domates', unit: '1 kg', category: 'Manav', price: 2.49, image: '/assets/tomato.jpg' },
    { id: 'portakal', name: 'Portakal', unit: '1 kg', category: 'Manav', price: 1.99, image: '/assets/orange.jpg' },
    { id: 'elma', name: 'Kırmızı Elma', unit: '1 kg', category: 'Manav', price: 2.29, image: '/assets/apple.jpg' },
    { id: 'biber', name: 'Renkli Dolmalık Biber', unit: '1 kg', category: 'Manav', price: 3.49, image: '/assets/pepper.jpg' },
    { id: 'ekmek', name: 'Ekşi Mayalı Ekmek', unit: '500 g', category: 'Fırın', price: 2.79, image: '/assets/bread.jpg' },
    { id: 'zeytinyagi', name: 'Natürel Sızma Zeytinyağı', unit: '500 ml', category: 'Temel Gıda', price: 7.49, image: '/assets/oil.jpg' }
  ]
}];

// Upcoming advertised products; dates govern activation.
window.campaigns.push({
  "start": "2026-12-12",
  "end": "2026-12-18",
  "demo": false,
  "currency": "EUR",
  "products": [
    {
      "id": "kippendijen",
      "name": "Kippendijen",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 4.49,
      "availability": "10 kg € 39,99",
      "image": "/assets/campaign-2026-12-12/kippendijen.webp"
    },
    {
      "id": "kipdrumsticks",
      "name": "Kipdrumsticks",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 1.99,
      "availability": "10 kg € 19,99",
      "image": "/assets/campaign-2026-12-12/kipdrumsticks.webp"
    },
    {
      "id": "rundergehakt",
      "name": "Rundergehakt",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 8.99,
      "image": "/assets/campaign-2026-12-12/rundergehakt.webp"
    },
    {
      "id": "kalfvlees",
      "name": "Kalfvlees met bot",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 8.99,
      "image": "/assets/campaign-2026-12-12/kalfvlees.webp"
    },
    {
      "id": "cumhuriyet",
      "name": "Cumhuriyet knoflookworst",
      "unit": "1 kg",
      "category": "Sucuk",
      "price": 13.99,
      "image": "/assets/campaign-2026-12-12/cumhuriyet.webp"
    },
    {
      "id": "solen",
      "name": "Solen knoflookworst",
      "unit": "1 kg",
      "category": "Sucuk",
      "price": 4.99,
      "image": "/assets/campaign-2026-12-12/solen.webp"
    },
    {
      "id": "sutdiyari",
      "name": "Sutdiyari fetakaas 55%",
      "unit": "800 g",
      "category": "Zuivel",
      "price": 5.99,
      "image": "/assets/campaign-2026-12-12/sutdiyari.webp"
    },
    {
      "id": "piknik60",
      "name": "Piknik fetakaas 60%",
      "unit": "800 g",
      "category": "Zuivel",
      "price": 4.99,
      "image": "/assets/campaign-2026-12-12/piknik60.webp"
    },
    {
      "id": "safak",
      "name": "Safak Goudse kaas",
      "unit": "700 g",
      "category": "Zuivel",
      "price": 3.49,
      "image": "/assets/campaign-2026-12-12/safak.webp"
    },
    {
      "id": "goreme",
      "name": "Goreme ayran",
      "unit": "10 stuks",
      "category": "Zuivel",
      "price": 2.99,
      "image": "/assets/campaign-2026-12-12/goreme.webp"
    },
    {
      "id": "bami",
      "name": "Beypilic bamischijven",
      "unit": "320 g",
      "category": "Diepvries",
      "price": 3.99,
      "image": "/assets/campaign-2026-12-12/bami.webp"
    },
    {
      "id": "kipsate",
      "name": "Beypilic kipsaté",
      "unit": "130 g",
      "category": "Diepvries",
      "price": 1.49,
      "image": "/assets/campaign-2026-12-12/kipsate.webp"
    },
    {
      "id": "iclikofte",
      "name": "Beypilic icli kofte",
      "unit": "600 g",
      "category": "Diepvries",
      "price": 4.99,
      "image": "/assets/campaign-2026-12-12/iclikofte.webp"
    },
    {
      "id": "cizbiz",
      "name": "Beypilic cizbiz kofte",
      "unit": "500 g",
      "category": "Diepvries",
      "price": 4.99,
      "image": "/assets/campaign-2026-12-12/cizbiz.webp"
    },
    {
      "id": "ecofrost",
      "name": "Ecofrost friet",
      "unit": "1 kg",
      "category": "Diepvries",
      "price": 1.99,
      "image": "/assets/campaign-2026-12-12/ecofrost.webp"
    },
    {
      "id": "zeevruchten",
      "name": "Zeevruchten mix",
      "unit": "450 g",
      "category": "Diepvries",
      "price": 4.49,
      "image": "/assets/campaign-2026-12-12/zeevruchten.webp"
    },
    {
      "id": "panga",
      "name": "Pangasteak",
      "unit": "1 kg",
      "category": "Diepvries",
      "price": 3.99,
      "image": "/assets/campaign-2026-12-12/panga.webp"
    },
    {
      "id": "ece",
      "name": "ECE Tosya rijst",
      "unit": "5 kg",
      "category": "Temel Gıda",
      "price": 6.99,
      "image": "/assets/campaign-2026-12-12/ece.webp"
    },
    {
      "id": "zine",
      "name": "Zine basmati rijst",
      "unit": "4,5 kg",
      "category": "Temel Gıda",
      "price": 7.49,
      "image": "/assets/campaign-2026-12-12/zine.webp"
    },
    {
      "id": "babylon",
      "name": "Babylon basmati rijst",
      "unit": "4,5 kg",
      "category": "Temel Gıda",
      "price": 8.49,
      "image": "/assets/campaign-2026-12-12/babylon.webp"
    }
  ],
  "pages": [
    {
      "title": "Vlees",
      "color": "#f6f1e9",
      "products": [
        "kippendijen",
        "kipdrumsticks",
        "rundergehakt",
        "kalfvlees"
      ]
    },
    {
      "title": "Sucuk",
      "color": "#f6f1e9",
      "products": [
        "cumhuriyet",
        "solen"
      ]
    },
    {
      "title": "Zuivel",
      "color": "#f6f1e9",
      "products": [
        "sutdiyari",
        "piknik60",
        "safak",
        "goreme"
      ]
    },
    {
      "title": "Diepvries",
      "color": "#f6f1e9",
      "products": [
        "bami",
        "kipsate",
        "iclikofte",
        "cizbiz"
      ]
    },
    {
      "title": "Diepvries",
      "color": "#f6f1e9",
      "products": [
        "ecofrost",
        "zeevruchten",
        "panga"
      ]
    },
    {
      "title": "Temel Gıda",
      "color": "#f6f1e9",
      "products": [
        "ece",
        "zine",
        "babylon"
      ]
    }
  ]
});

// V28 local store offers. Kept separate from national campaign and flipbook data.
// Add only approved real offers: {id,branchIds:["breda"],start:"YYYY-MM-DD",end:"YYYY-MM-DD",active:true,products:[{id,name,unit,price,image,availability}]}.
window.branchCampaigns = [];

// V30 opt-in layout previews use existing catalog photos and national folder prices.
// Never add preview entries to branchCampaigns: these are NOT confirmed local offers.
window.branchCampaignPreviews=(()=>{const source=window.campaigns.find(c=>!c.demo&&c.start==='2026-12-12');if(!source)return [];const ids={"breda":["kippendijen","kipdrumsticks","sutdiyari","piknik60","ecofrost","ece","zine"],"utrecht":["rundergehakt","kalfvlees","piknik60","sutdiyari","bami","zine","babylon","cizbiz"],"dordrecht-wielwijk":["kalfvlees","rundergehakt","safak","kipsate","babylon","zine"],"dordrecht-rivierenplein":["cumhuriyet","solen","goreme","iclikofte","cizbiz","panga","zeevruchten"],"bergen-op-zoom":["solen","cumhuriyet","sutdiyari","piknik60","cizbiz","iclikofte","ece"],"tilburg":["kippendijen","kipdrumsticks","piknik60","sutdiyari","zeevruchten","panga","zine","babylon"],"eindhoven":["rundergehakt","kalfvlees","safak","ecofrost","babylon","zine"],"gorinchem":["kalfvlees","rundergehakt","goreme","bami","panga","zeevruchten","ece"],"schiedam":["cumhuriyet","solen","kipsate","iclikofte","cizbiz","sutdiyari","piknik60","ece"]};return Object.entries(ids).map(([branchId,products])=>({branchId,start:source.start,end:source.end,products:products.map(id=>source.products.find(p=>p.id===id)).filter(Boolean).map(({id,name,unit,price,image,category})=>({id,name,unit,price,image,category}))}));})();

/* V36: conservative product families for alternatives. Explicit metadata takes priority. */
window.avProductFamilies={"kippendijen":"chicken","kipdrumsticks":"chicken","rundergehakt":"beef","kalfvlees":"beef","cumhuriyet":"sucuk","solen":"sucuk","sutdiyari":"whiteCheese","piknik60":"whiteCheese","ece":"rice","zine":"rice","babylon":"rice","panga":"fish","zeevruchten":"fish","iclikofte":"kofta","cizbiz":"kofta"};
