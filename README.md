# Takvimim: App Store'a yükleme rehberi

Takvimim, web teknolojisiyle yazılmış ve [Capacitor](https://capacitorjs.com) ile gerçek bir iOS/Android uygulamasına dönüştürülmüş bir takvim uygulamasıdır.

## Klasör yapısı

| Yol | Ne işe yarar |
|---|---|
| `src/index.html` | Uygulamanın tamamı (tasarım + kod). Değişiklikleri burada yap. |
| `www/` | `npm run build` ile üretilir. Uygulamanın içine giren dosyalar: yerel yazı tipleri ve `gizlilik.html`. |
| `ios/` | Xcode projesi. |
| `android/` | Android Studio projesi. |
| `resources/` | 1024×1024 uygulama ikonu ve açılış ekranı. İkonlar bunlardan üretildi. |

Uygulamada veriler cihazda saklanır (Capacitor Preferences). Hatırlatmalar yerel bildirimle gönderilir (Capacitor Local Notifications). Sunucu ya da hesap yoktur.

## 1. Gerekenler

1. **Bir Mac** ve App Store'dan ücretsiz **Xcode**. Mac yoksa Codemagic veya Ionic Appflow gibi bulut derleme servisleri kullanılabilir.
2. **Apple Developer Program** üyeliği: yıllık 99 USD. Kayıt: <https://developer.apple.com/programs/enroll/>. Bireysel hesapla başvurursan onay genelde 1–2 gün sürer.
3. Mac'te **Node.js 20+** ve **CocoaPods**. CocoaPods'u kurmak için:

```bash
sudo gem install cocoapods
```

## 2. Projeyi Mac'te aç

```bash
npm install
```

```bash
npm run ios
```

Bu komut `www/` klasörünü üretir, iOS projesini günceller, CocoaPods'u kurar ve Xcode'u açar.

## 3. Xcode'da ayarlar

1. Sol panelde **App** hedefini seç, sonra **Signing & Capabilities** sekmesine geç. **Team** olarak Apple Developer hesabını seç.
2. **Bundle Identifier** şu an `com.takvimim.app`. Bu kimlik başkasına aitse `com.SENINADIN.takvimim` gibi benzersiz bir değer yaz ve aynısını `capacitor.config.json` dosyasındaki `appId` alanına da gir.
3. **+ Capability** ile **Push Notifications** eklemen gerekmez. Yerel bildirimler bunsuz çalışır.
4. Bir iPhone'u kabloyla bağla ya da simülatör seç ve ▶︎ ile çalıştır. Etkinlik ekle, bir hatırlatma kur, uygulamayı kapatıp aç ve verilerin durduğunu kontrol et.

## 4. App Store Connect

1. <https://appstoreconnect.apple.com> adresinde **Uygulamalar → + → Yeni Uygulama** yolunu izle. Ad: *Takvimim* (bu ad alınmışsa *Takvimim: Akıllı Planlayıcı* gibi bir ad dene), birincil dil: Türkçe, Bundle ID: Xcode'daki değer.
2. Xcode'da **Product → Archive**, ardından **Distribute App → App Store Connect → Upload** yolunu izle.
3. İlk testi **TestFlight** ile kendin ve arkadaşlarınla yap.
4. Mağaza sayfası için gerekenler:
   - **Ekran görüntüleri**: en az 6,9 inç iPhone boyutu (1320×2868). Simülatörde iPhone 16 Pro Max ile ⌘S tuşuna basarak alabilirsin.
   - **Gizlilik politikası URL'si**: `www/gizlilik.html` dosyasını herkese açık bir adreste yayınla, örneğin GitHub Pages'ta. İçindeki iletişim e-postası alanını doldur.
   - **App Privacy** formu: "Veri toplamıyoruz" (*Data Not Collected*).
   - **Yaş sınırı**: 4+. **Kategori**: Üretkenlik (yan kategori: Yaşam Tarzı).
5. **İncelemeye gönder.** İnceleme genelde 1–3 gün sürer.

### Hazır mağaza metni

**Alt başlık (30 karakter):** Görevlerini boş saatine yerleştir

**Açıklama:**
> Takvimim, takvimini ve yapılacaklarını tek yerde toplar. En önemli özelliği **Akıllı planla**: saati belli olmayan görevlerini önceliğine, süresine ve son tarihine göre takvimindeki boşluklara yerleştirir. Önce planı sana gösterir, sen onaylamadan hiçbir şeyi değiştirmez.
>
> • Gün, hafta, ay, yıl ve ajanda görünümleri
> • Türkçe hızlı ekleme: "yarın 14:00 dişçi #sağlık !1" ya da "cumaya kadar rapor yaz 2 saat"
> • Yüksek, orta ve düşük öncelik; son tarih ve süre
> • Renkli takvimler: Kişisel, İş, Aile, Sağlık, Okul
> • Tekrar eden etkinlikler ve hatırlatmalar
> • Aylık ve yıllık hedefler
> • Sürükle-bırak ve geri al
> • Hesap gerekmez, reklam yok. Verilerin yalnızca cihazında kalır.

**Anahtar kelimeler (100 karakter):** takvim,ajanda,planlayıcı,yapılacaklar,görev,hatırlatıcı,hedef,öncelik,zaman,plan,günlük

## Bilmen gerekenler

- **Apple Kuralı 4.2 (asgari işlevsellik):** Apple, bir web sitesini paketlemekten ibaret görünen uygulamaları reddedebilir. Bu riski azaltmak için uygulama tamamen çevrimdışı çalışır, verileri cihazda saklar, yerel bildirim gönderir ve kendi yerel yazı tipleriyle gelir. Ret gelirse sonraki adımlar şunlar olabilir: ana ekran widget'ı, iOS Takvim (EventKit) ile senkronizasyon ve iCloud yedekleme.
- **Veriler cihaza bağlıdır.** Uygulama silinirse kayıtlar da silinir. Cihazlar arası eşitleme (iCloud ya da hesap sistemi) sonraki sürüm için iyi bir hedef.
- **Uygulama hâlâ bir web sayfası olarak da çalışır.** `src/index.html` dosyasını tarayıcıda açarsan veriler tarayıcıda saklanır. Uygulama içinde çalışırken cihaz depolamasını ve bildirimleri kendisi kullanır.
- **Güncelleme döngüsü:** `src/index.html` dosyasını düzenle, `npm run ios` komutunu çalıştır, Xcode'da sürüm numarasını artır, sonra Archive ve Upload adımlarını tekrarla.
- **Android (Google Play):** `npm run android` komutu Android Studio'yu açar. Play Console hesabı bir kerelik 25 USD'dir.
