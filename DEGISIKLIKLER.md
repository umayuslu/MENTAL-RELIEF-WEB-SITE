# MindRelief – Yapılan Değişiklikler

Bu dosya, projede yapılan güncellemeleri özetler.

---

## 1. Sprint 3: Temel Uygulama

### Görsel tutarlılık
- Tüm modal, buton ve kartlar **Sage Green (#B2AC88)** ve **Warm Off-White (#FAF9F6)** paleti ile uyumlu hale getirildi.
- Görünüm değiştiğinde (landing ↔ dashboard) **yumuşak fade-in animasyonu** eklendi (`.view-fade-in`, ~0.4s).
- Sekme geçişlerinde panel fade-in süresi 0.35s olarak ayarlandı.

### Navigasyon
- Landing sayfasındaki **“Join Community”** butonu (hem header hem hero) **Login modal**’ını açacak şekilde bağlandı.

### Dinamik sekme mantığı
- **Daily Routine** ve **Evidence Gallery** sekmeleri JavaScript ile yönetiliyor.
- Aynı anda yalnızca bir sekme görünür: `display: block` / `display: none` ile kontrol.

### Rutin takipçisi
- **“Add Task”** alanı: Kullanıcı görev yazıp **Add** (veya Enter) ile listeye ekliyor; her öğede checkbox ve **Delete** (×) butonu var.
- **Boş görev engelleme:** Boş görev eklenemez; `#task-validation-message` ile uyarı gösterilir.

### Evidence Gallery (ilk hali)
- Fotoğraf yükleme: Dosya seçilince görsel hemen galeriye kart olarak ekleniyordu.
- Her kartta görselin altında **tarih/saat etiketi** (örn. “7 March 2026 - 14:30”) gösteriliyor.

### Teknik ve doğrulama
- **isLoggedIn** state: `true` ise dashboard, `false` ise landing sayfası gösteriliyor (sayfa yüklendiğinde `getCurrentUser()` ile kontrol).
- **Login e-posta validasyonu:** E-posta alanında **@** karakteri yoksa giriş engellenir ve mesaj gösterilir.

### Dosya değişiklikleri (Sprint 3)
- **index.html:** `#task-validation-message` elementi eklendi.
- **styles.css:** `.view-fade-in`, `@keyframes viewFadeIn`, tab panel animasyonu, palette yorumu.
- **script.js:** Tab display mantığı, boş görev validasyonu, login @ kontrolü, evidence timestamp formatı, view geçişinde fade-in sınıfı.

---

## 2. Evidence Gallery geliştirmesi + Topluluk bölümü

### Evidence Gallery – Foto notları
- Yükleme akışı güncellendi:
  1. Kullanıcı fotoğraf seçer.
  2. Kartta önce **önizleme** açılır: fotoğraf + **“Add a note about how you feel...”** metin alanı + **Save** butonu.
  3. **Save**’e basınca kart son halini alır: **fotoğraf** → **kullanıcı notu** → **zaman damgası** (kaydedildiği an).
- Not boş bırakılabilir; sadece fotoğraf ve tarih/saat de gösterilir.

### Topluluk sosyal kanıtı (landing)
- Landing sayfasında, özellik kartlarının altına **“Topluluğumuz”** bölümü eklendi.
- **4 minimalist profil kartı:** Yuvarlak avatar (baş harf: A, K, M, E), isim, kısa teşvik edici bio.
  - **Ayşe** – “Burada yalnız değilim.”
  - **Kerem** – “Rutinlerimi yönetmeyi öğreniyorum.”
  - **Merve** – “Küçük adımlarla ilerliyorum.”
  - **Elif** – “Topluluk bana güç veriyor.”
- Başlık: **Topluluğumuz**, alt başlık: “Seninle aynı yolda yürüyen insanlar burada.”

### Tasarım sürekliliği
- Yeni bileşenler mevcut **Sage Green** ve **Warm Off-White** paleti ile uyumlu.
- Kenarlıklar yumuşak, gölgeler hafif tutuldu (evidence not alanı, Save butonu, topluluk kartları).

### Dosya değişiklikleri (2. tur)
- **index.html:** “Topluluğumuz” bölümü ve 4 adet `.community-card` eklendi.
- **script.js:** Evidence akışı `addEvidenceDraft()` ile değiştirildi; taslak kart → not + Save → nihai kart (foto + not + timestamp).
- **styles.css:** Evidence taslak kartı (label, textarea, `.btn-save-note`), kaydedilmiş not (`.evidence-note`), topluluk bölümü (`.community-section`, `.community-grid`, `.community-card`, `.community-avatar`, `.community-name`, `.community-bio`); evidence galeri grid min genişliği 200px yapıldı.

---

## Özet tablo

| Özellik | Açıklama |
|--------|----------|
| View fade-in | Landing/dashboard geçişinde yumuşak geçiş animasyonu |
| Join Community | Her iki buton da Login modal’ını açar |
| Tab mantığı | Daily Routine / Evidence Gallery, tek seferde bir panel |
| Rutin + validasyon | Add task, delete, boş görev engelleme |
| Evidence timestamp | “DD Month YYYY - HH:MM” formatı |
| Evidence notları | Yükle → not yaz → Save → kart: foto + not + tarih |
| Topluluğumuz | 4 profil kartı, avatar + isim + bio |
| isLoggedIn + @ | Girişte kullanıcı state’i, e-posta @ kontrolü |

Tüm değişiklikler **index.html**, **styles.css** ve **script.js** dosyalarında; **auth.js** değiştirilmedi.
