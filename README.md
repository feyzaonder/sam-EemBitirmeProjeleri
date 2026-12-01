# Samsun Üniversitesi — Elektrik-Elektronik Mühendisliği Bitirme Projeleri Portalı

Samsun Üniversitesi Ön-Yüz Yazılım Geliştirme Bölümü **İleri CSS** dersi final projesi kapsamında, Elektrik-Elektronik Mühendisliği Bölümü (**Metin Yazgı**) ile yapılan görüşme ve ihtiyaç analizi doğrultusunda geliştirilen çok sayfalı bitirme projesi rehber ve tanıtım web sitesi.

## Proje Amacı
Bitirme projesi sürecindeki öğrencilere hem **resmi kurallar ve şablonlar** konusunda net bir rehber sunmak hem de **sempatik ama ciddi** bir dille sık yapılan hatalara ve istenmeyen bahanelere (*"Çalışıyordu ama şimdi çalışmıyor hocam..."*, *"Yaptık ama bozuldu..."*) karşı farkındalık oluşturmak.

## Referans Alınan Ücretsiz Şablonlar ve Açık Kaynak Araçlar (MIT Lisanslı)
Projenin çok sayfalı iskeleti ve bileşen düzeni oluşturulurken aşağıdaki **%100 ücretsiz ve açık kaynak (MIT Lisanslı)** şablon/örneklerden yararlanılmış ve tüm görsel kimlik ile İleri CSS katmanı bu proje için sıfırdan özelleştirilmiştir:

1. **Start Bootstrap — Modern Business (Bootstrap 5 Template, MIT Lisansı)**
   - Kaynak: https://startbootstrap.com/template/modern-business
   - GitHub: https://github.com/StartBootstrap/startbootstrap-modern-business
   - Kullanım: Çok sayfalı kurumsal mimari (Ana Sayfa, SSS, İletişim, kart ızgaraları ve sabit menü/footer düzeni).
2. **Bootstrap v5.3 Official Examples (MIT Lisansı)**
   - Kaynak: https://getbootstrap.com/docs/5.3/examples/
   - Kullanım: Responsive Heroes, Features kart düzeni, Accordion, Modal ve istemci tarafı Form Validation kalıpları.
3. **Bootstrap Icons (MIT Lisansı)**
   - Kaynak: https://icons.getbootstrap.com/
   - Kullanım: Arayüz genelindeki vektör ikonlar.
4. **Google Fonts (SIL Open Font License)**
   - Fontlar: `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`.
5. **Samsun Üniversitesi Mühendislik Fakültesi Standart Referansı**
   - Kaynak: https://mf.samsun.edu.tr/
   - Kullanım: 70×100 cm dikey poster ölçüsü, 2 cm kenar boşluğu ve 48–80 pt başlık rehberi.

## Kullanılan Teknolojiler
- **HTML5:** Semantik sayfa yapısı
- **İleri CSS3:** CSS değişkenleri (`:root`), Aydınlık/Karanlık tema, çift yönlü sonsuz akan `@keyframes` slogan şeridi (`mask-image` kenar geçişli), CSS Grid 7:10 poster şeması, akışkan `clamp()` tipografi, glassmorphism navbar
- **Bootstrap 5:** Responsive Grid, Navbar, Modal, Accordion, Form Validation
- **JavaScript (ES6+):** Tema hafızası (`localStorage`), Bahane Çevirici, "Sunuma Hazır mısın?" kontrol listesi, proje fikri filtresi, anlık SSS arama

## Sayfa Yapısı
- `index.html` — Ana Sayfa (Hero, Çift Yönlü Akan Slogan Bandı, Ne İstemiyoruz vs. Ne İstiyoruz, Bahane Çevirici)
- `kurallar.html` — Kurallar & Süreç (5 Adımlı Zaman Çizelgesi, Kırmızı Çizgiler, İnteraktif Kontrol Listesi)
- `sablonlar.html` — Şablonlar Merkezi (Rapor & 70×100 Poster Şablonları, CSS Grid Yerleşim Şeması, Modal Önizleme)
- `ipuclari.html` — Fikirler & SSS (JS Filtreli Proje Fikirleri, Jüri Tüyoları, Aranabilir SSS)
- `iletisim.html` — İletişim (Bölüm Koordinasyon Bilgileri, JS Doğrulamalı İletişim Formu)

## Geliştirici
- **Feyzagül Önder** — Samsun Üniversitesi, Ön-Yüz Yazılım Geliştirme (2. Sınıf)
- **Ders Sorumlusu:** Ferhat Perçin (İleri CSS)
- **Paydaş Akademisyen:** Metin Yazgı (Elektrik-Elektronik Mühendisliği)
