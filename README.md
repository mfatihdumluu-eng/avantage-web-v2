# Avantage

Avantage Süper Market ve Avantage Döner için HTML, CSS ve JavaScript tabanlı bir site.

## Yerelde açma

ZIP dosyasını çıkarın. Terminalde `avantage` klasörüne girip şu komutu çalıştırın:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Ardından tarayıcıda http://127.0.0.1:3000/ adresini açın. Bağlantılar site köküne göre çalışır.

## Proje dosyaları

- `index.html`, `market/`, `doner/` — marka seçimi ve ayrı site sayfaları.
- `app.js` ve `style.css` — arayüz, ürün detayları, çift sayfalı dergi ve stiller.
- `campaign.js` — örnek kampanya, ürünler, fiyatlar ve dergi sayfaları.
- `branches.js` — market ve Döner şubelerinin adres ve telefonları.
- `kampanya-duzenle/` ve `editor.js` — kampanya taslağı hazırlama ve önizleme. Dergi sayfası görselleri 1080 × 1440 piksel olmalıdır.
- `assets/` — sitede kullanılan görseller.

İletişim ve iş başvurusu formları önizleme amaçlıdır. Yazı tipleri Google Fonts üzerinden yüklenir ve bağlantı yoksa sistem yazı tipleri kullanılır.
