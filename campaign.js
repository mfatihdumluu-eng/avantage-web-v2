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
      "availability": "10 kg € 39,99"
    },
    {
      "id": "kipdrumsticks",
      "name": "Kipdrumsticks",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 1.99,
      "availability": "10 kg € 19,99"
    },
    {
      "id": "rundergehakt",
      "name": "Rundergehakt",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 8.99
    },
    {
      "id": "kalfvlees",
      "name": "Kalfvlees met bot",
      "unit": "1 kg",
      "category": "Vlees",
      "price": 8.99
    },
    {
      "id": "cumhuriyet",
      "name": "Cumhuriyet knoflookworst",
      "unit": "1 kg",
      "category": "Sucuk",
      "price": 13.99
    },
    {
      "id": "solen",
      "name": "Solen knoflookworst",
      "unit": "1 kg",
      "category": "Sucuk",
      "price": 4.99
    },
    {
      "id": "sutdiyari",
      "name": "Sutdiyari fetakaas 55%",
      "unit": "800 g",
      "category": "Zuivel",
      "price": 5.99
    },
    {
      "id": "piknik60",
      "name": "Piknik fetakaas 60%",
      "unit": "800 g",
      "category": "Zuivel",
      "price": 4.99
    },
    {
      "id": "safak",
      "name": "Safak Goudse kaas",
      "unit": "700 g",
      "category": "Zuivel",
      "price": 3.49
    },
    {
      "id": "goreme",
      "name": "Goreme ayran",
      "unit": "10 stuks",
      "category": "Zuivel",
      "price": 2.99
    },
    {
      "id": "bami",
      "name": "Beypilic bamischijven",
      "unit": "320 g",
      "category": "Diepvries",
      "price": 3.99
    },
    {
      "id": "kipsate",
      "name": "Beypilic kipsaté",
      "unit": "130 g",
      "category": "Diepvries",
      "price": 1.49
    },
    {
      "id": "iclikofte",
      "name": "Beypilic icli kofte",
      "unit": "600 g",
      "category": "Diepvries",
      "price": 4.99
    },
    {
      "id": "cizbiz",
      "name": "Beypilic cizbiz kofte",
      "unit": "500 g",
      "category": "Diepvries",
      "price": 4.99
    },
    {
      "id": "ecofrost",
      "name": "Ecofrost friet",
      "unit": "1 kg",
      "category": "Diepvries",
      "price": 1.99
    },
    {
      "id": "zeevruchten",
      "name": "Zeevruchten mix",
      "unit": "450 g",
      "category": "Diepvries",
      "price": 4.49
    },
    {
      "id": "panga",
      "name": "Pangasteak",
      "unit": "1 kg",
      "category": "Diepvries",
      "price": 3.99
    },
    {
      "id": "ece",
      "name": "ECE Tosya rijst",
      "unit": "5 kg",
      "category": "Temel Gıda",
      "price": 6.99
    },
    {
      "id": "zine",
      "name": "Zine basmati rijst",
      "unit": "4,5 kg",
      "category": "Temel Gıda",
      "price": 7.49
    },
    {
      "id": "babylon",
      "name": "Babylon basmati rijst",
      "unit": "4,5 kg",
      "category": "Temel Gıda",
      "price": 8.49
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
