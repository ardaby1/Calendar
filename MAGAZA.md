# Takvimim'i App Store ve Google Play'e yükleme

Bu belge, iki mağaza için hazırlanmış her şeyi ve senin yapman gereken adımları sırayla anlatır. Hesap açma, ödeme ve yükleme senin Apple ve Google hesaplarınla yapılır.

## Hazır olanlar

| Ne | Nerede |
|---|---|
| Mağaza metinleri, 8 dilde (ad, alt başlık, açıklama, anahtar kelimeler, tanıtım metni, sürüm notu) | `fastlane/metadata/<dil>/` (App Store), `fastlane/metadata/android/<dil>/` (Google Play) |
| iPhone 6,9 inç ekran görüntüleri (1320×2868), Türkçe ve İngilizce, 6'şar adet | `fastlane/screenshots/tr/`, `fastlane/screenshots/en-US/` (`*_iphone69_*`) |
| iPad 13 inç ekran görüntüleri (2064×2752) | aynı klasörler (`*_ipadPro13_*`) |
| Google Play telefon ekran görüntüleri (1080×1920) | `fastlane/metadata/android/<dil>/images/phoneScreenshots/` |
| Google Play tablet ekran görüntüleri | `.../images/tenInchScreenshots/` |
| Google Play öne çıkan görsel (1024×500) ve ikon (512×512) | `.../images/featureGraphic.png`, `.../images/icon.png` |
| Gizlilik politikası sayfası | `www/gizlilik.html` |
| Android yayın imzası ayarı | `android/app/build.gradle`, örnek dosya `android/keystore.properties.example` |

Klasör yapısı [fastlane](https://fastlane.tools) düzenindedir. İstersen ileride `fastlane deliver` (Apple) ve `fastlane supply` (Google) ile metinleri ve görselleri tek komutla yükleyebilirsin. Elle yüklemek de mümkün: dosyaları açıp mağaza paneline kopyala.

Türkçe ve İngilizce dışındaki dillerde ekran görüntüsü yok. Mağazalar bu dillerde İngilizce görselleri gösterir.

## Önce: gizlilik ve destek sayfalarını yayına al

İki mağaza da herkese açık bir gizlilik politikası adresi ister; App Store ayrıca bir destek adresi ister. Sayfalar `docs/` klasöründe hazır, iletişim e-postası yazılı.

GitHub'da bir kez şunu yap: depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch**, dal **main**, klasör **/docs**, **Save**. Birkaç dakika sonra sayfalar şu adreslerde açılır:

| Sayfa | Adres |
|---|---|
| Destek (Türkçe ve İngilizce) | https://ardaby1.github.io/Calendar/ |
| Gizlilik politikası (Türkçe) | https://ardaby1.github.io/Calendar/gizlilik.html |
| Privacy policy (English) | https://ardaby1.github.io/Calendar/privacy.html |

Bu adresler `fastlane/metadata/<dil>/privacy_url.txt` ve `support_url.txt` dosyalarına da yazıldı. Google Play'de gizlilik politikası alanına Türkçe adresi ya da İngilizce adresi yazabilirsin.

## App Store (iPhone ve iPad)

### Gerekenler

- **Apple Developer Program** üyeliği, yılda 99 USD: <https://developer.apple.com/programs/enroll/>
- **Mac ve Xcode**, ya da Mac yoksa aşağıdaki GitHub ile otomatik derleme.

### Mac olmadan: GitHub ile otomatik derleme

`.github/workflows/ios.yml` iOS uygulamasını GitHub'ın Mac sunucularında derler ve TestFlight'a yükler. Her push'ta imzasız bir derleme yapılır; projenin derlendiği böylece kontrol edilir. Yükleme için bir kez şu hazırlığı yap:

1. **Bundle ID'yi kaydet:** <https://developer.apple.com/account/resources/identifiers/list> → **+** → **App IDs** → **App** → açıklama `Takvimim`, Bundle ID **Explicit**: `com.takvimim.app`. Ek yetenek seçme, **Register**.
2. **App Store Connect'te uygulamayı oluştur:** aşağıdaki "Adımlar" bölümünün 2. maddesi.
3. **API anahtarı oluştur:** App Store Connect → **Users and Access → Integrations → App Store Connect API → Team Keys → +**. Ad `GitHub`, erişim **Admin** (imza sertifikasını otomatik oluşturabilmesi için gerekli). **Download** ile `.p8` dosyasını indir; yalnızca bir kez indirilebilir. Sayfadaki **Issuer ID** ve anahtarın **Key ID** değerini not al.
4. **Team ID'yi bul:** <https://developer.apple.com/account> → **Membership details → Team ID** (10 karakter).
5. **GitHub'a secret olarak ekle:** depoda **Settings → Secrets and variables → Actions → New repository secret**, şu dört kayıt:

| Ad | Değer |
|---|---|
| `APP_STORE_CONNECT_KEY_ID` | Key ID |
| `APP_STORE_CONNECT_ISSUER_ID` | Issuer ID |
| `APP_STORE_CONNECT_KEY` | `.p8` dosyasının tüm içeriği (`-----BEGIN PRIVATE KEY-----` satırları dahil). Not Defteri ile açıp kopyala. |
| `APPLE_TEAM_ID` | Team ID |

6. **Çalıştır:** depoda **Actions → iOS → Run workflow → Run workflow**. Yaklaşık 10–15 dakika sürer. Bitince derleme App Store Connect'te **TestFlight** sekmesinde görünür (Apple'ın işlemesi 5–30 dakika daha sürebilir). Oradan sürüm sayfasına ekleyip incelemeye gönder.
7. **Metinler ve ekran görüntüleri:** **Actions → App Store metinleri → Run workflow**. 8 dildeki ad, alt başlık, açıklama, anahtar kelimeler, gizlilik/destek adresleri, kategori (Verimlilik) ve 24 ekran görüntüsü App Store Connect'e kendiliğinden yazılır. İncelemeye göndermez.

Derleme numarası her çalıştırmada otomatik artar. Sürüm numarasını (`1.0`) değiştirmek için `ios/App/App.xcodeproj/project.pbxproj` içindeki `MARKETING_VERSION` değerini değiştir.

Bu anahtar ve secret'lar yalnızca GitHub'da şifreli tutulur; depoya yazılmaz, iş akışı kaydında görünmez.

### Adımlar

1. Mac'te projeyi aç (Mac yoksa bu adımı ve 3. adımı atla; yüklemeyi yukarıdaki otomatik derleme yapar) ve çalıştır. Ayrıntılar `README.md` dosyasında, 2. ve 3. bölümlerde.
2. <https://appstoreconnect.apple.com> → **Uygulamalar → + → Yeni Uygulama**.
   - Ad: `Takvimim: Akıllı Planlayıcı` (alınmışsa başka bir ad dene)
   - Birincil dil: Türkçe
   - Bundle ID: `com.takvimim.app` (Xcode'da değiştirdiysen onu)
   - SKU: `takvimim-1`
3. Xcode'da **Product → Archive → Distribute App → App Store Connect → Upload** (ya da GitHub'da **Actions → iOS → Run workflow**).
4. **Uygulama Bilgileri:** kategori **Üretkenlik**, ikinci kategori **Yaşam Tarzı**. Yaş sınırı anketinde her soruya "Hayır" de; sonuç 4+ olur.
5. **App Privacy:** "Veri toplamıyoruz" (*Data Not Collected*) seç.
6. **Sürüm sayfası:** her dil için `fastlane/metadata/<dil>/` içindeki metinleri ilgili alanlara kopyala. Dil eklemek için sağ üstteki dil menüsünü kullan.
7. Ekran görüntülerini sürükle: 6,9 inç iPhone alanına `*_iphone69_*`, 13 inç iPad alanına `*_ipadPro13_*` dosyaları.
8. **Fiyat:** Ücretsiz. **Ülkeler:** tümü.
9. İnceleme notu olarak şunu yazabilirsin: "Hesap gerekmez. Açılışta 'Örnek haftayla başla' seçeneği uygulamayı örnek verilerle doldurur."
10. **İncelemeye Gönder.** Sonuç genelde 1–3 günde gelir.

## Google Play (Android)

### Gerekenler

- **Google Play Console** hesabı, bir kerelik 25 USD: <https://play.google.com/console/signup>
- **Android Studio** (Windows, Mac veya Linux).
- **Önemli:** 2023'ten sonra açılan kişisel hesaplarda Google, yayından önce **en az 12 kişiyle 14 gün kapalı test** ister. Bunu baştan planla: arkadaşlarından 12 kişinin Gmail adresini topla.

### 1. Yükleme anahtarı oluştur (bir kez)

Android Studio'da **Build → Generate Signed App Bundle or APK → Android App Bundle → Create new** ile `android/takvimim-upload.jks` dosyasını oluştur. Takma ad (alias) olarak `takvimim` yaz.

Sonra `android/keystore.properties.example` dosyasını `android/keystore.properties` adıyla kopyala ve şifreleri yaz. Bu iki dosya git'e eklenmez. İkisini de güvenli bir yerde yedekle.

### 2. Uygulama paketini (AAB) üret

```bash
npm run build
```

```bash
npx cap sync android
```

```bash
cd android && ./gradlew bundleRelease
```

Paket şurada oluşur: `android/app/build/outputs/bundle/release/app-release.aab`

Her yeni sürümde `android/app/build.gradle` içindeki `versionCode` değerini 1 artır (`versionName` da `1.1` gibi değişebilir).

### 3. Play Console'da uygulamayı oluştur

1. **Uygulama oluştur.** Ad: `Takvimim: Akıllı Planlayıcı`, varsayılan dil: Türkçe, tür: Uygulama, ücretsiz.
2. **Ana mağaza girişi:** başlık, kısa açıklama ve tam açıklamayı `fastlane/metadata/android/tr-TR/` dosyalarından kopyala. Görseller: ikon, öne çıkan görsel, telefon ve 10 inç tablet ekran görüntüleri aynı klasörün `images/` alt klasöründe. **Çeviri ekle** ile diğer 7 dili de ekle.
3. **Kategori:** Üretkenlik.
4. **Uygulama içeriği** bölümünde şu formları doldur:
   - **Gizlilik politikası:** yayınladığın adres.
   - **Reklamlar:** Reklam içermiyor.
   - **Uygulama erişimi:** Tüm işlevler özel erişim olmadan kullanılabilir.
   - **İçerik derecelendirmesi:** kategori "Yardımcı Program, Üretkenlik, İletişim veya Diğer"; şiddet, cinsellik, kumar sorularının hepsine "Hayır".
   - **Hedef kitle:** 13 yaş ve üzeri (çocuklara özel değil).
   - **Veri güvenliği:** "Uygulama kullanıcı verisi toplamıyor veya paylaşmıyor" seçeneğini işaretle. Veriler yalnızca cihazda kalır, sunucuya gönderilmez.
   - **Haber uygulaması:** Hayır. **Sağlık uygulaması:** Hayır. **Devlet uygulaması:** Hayır. **Finans özellikleri:** Yok.
5. **Test → Kapalı test:** yeni bir kanal oluştur, `app-release.aab` dosyasını yükle, test edenlerin e-postalarını ekle, davet bağlantısını onlarla paylaş. Play App Signing'i kabul et.
6. 12 kişi 14 gün boyunca uygulamayı yüklü tuttuktan sonra **Üretim** erişimi için başvur ve aynı paketi üretime gönder. İnceleme genelde birkaç gün sürer.

## Sık reddedilme nedenleri

- **Apple 4.2 (asgari işlevsellik):** Apple, web sitesini paketlemekten ibaret görünen uygulamaları reddedebilir. Takvimim çevrimdışı çalışır, yerel bildirim ve paylaşım kullanır; yine de ret gelirse ana ekran widget'ı eklemek en güçlü yanıt olur.
- **Eksik gizlilik politikası ya da çalışmayan adres.** Adresi tarayıcıda açıp kontrol et.
- **Ekran görüntüsü ile uygulama uyuşmuyor.** Görseller uygulamanın kendisinden alındı; arayüzde büyük değişiklik yaparsan yenilerini çek.
