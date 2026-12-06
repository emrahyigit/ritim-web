# ritim-web

ritim iOS uygulamasının App Store tanıtım ve destek sitesi. Saf HTML/CSS/JS; derleme adımı yok.

- `index.html` — tanıtım sayfası (Marketing URL)
- `contact.html` — iletişim / destek sayfası (Support URL)
- `privacy.html` — gizlilik politikası (Privacy Policy URL)
- `styles.css`, `site.js` — ortak stil, TR/EN dil seçimi ve ortak düzen
- `assets/` — uygulama ikonu; `assets/screens/` uygulamanın gerçek ekran görüntüleri (UI test sonuçlarından, 644×1400 JPEG)

**Yayından önce:** `site.js` dosyasının başındaki `APP_STORE_URL` değerini gerçek App Store adresiyle güncelleyin (destek adresi: `CONTACT_EMAIL`).

Dil, tarayıcı diline göre seçilir; `?lang=tr` / `?lang=en` ile zorlanabilir. Metinler HTML içinde `data-l="tr"` / `data-l="en"` çiftleri olarak durur.

Yerelde açmak:

```bash
python3 -m http.server 8000
```
