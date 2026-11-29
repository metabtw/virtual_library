# App Store ve Google Play yayın kontrolü

## Mağaza bilgileri

| Alan | Değer |
| --- | --- |
| Uygulama adı | Virtual Study Crew |
| iOS bundle ID ve Android paket adı | `com.metabtw.sanalkutuphane` |
| Destek adresi | https://virtualstudycrew.com/support |
| Gizlilik politikası | https://virtualstudycrew.com/privacy |
| İngilizce gizlilik politikası | https://virtualstudycrew.com/privacy?lang=en |
| Web hesap silme | https://virtualstudycrew.com/account-deletion |
| Uygulama içi hesap silme | Profil ve Envanter → Hesabım → Hesabı sil |

**App Store alt başlığı**

Arkadaşlarınla odaklan

**Google Play kısa açıklaması**

Odak sayacını başlat, arkadaşlarınla çalış ve haftalık ilerlemeni gör.

**Türkçe açıklama taslağı**

Sanal çalışma odalarında odaklan, mola ver ve arkadaşlarınla çalışma randevusu oluştur. Doğrulanmış oturumlarını takviminde takip et. Ortak hedefler belirle, çalışma kartında paylaşacağın bilgileri seç ve kazandığın eşyalarla masanı düzenle. Başlamadan önce uygulamayı iki saat misafir olarak deneyebilirsin.

**İngilizce açıklama taslağı**

Focus in virtual study rooms, take breaks, and schedule study appointments with friends. Track verified sessions in your calendar, set shared goals, and choose what to include in your study recap. Use earned items to decorate your desk, or try the app as a guest for two hours.

**App Store anahtar kelimeleri**

`odak,ders,çalışma,pomodoro,takvim,alışkanlık,verimlilik,kütüphane`

Destek sayfasında izlenen bir adresi göstermek için Vercel Production’a `SUPPORT_CONTACT_EMAIL` gir. Hesap ve veri başvuruları için veri sorumlusu, iletişim adresi ve gerçek işleme bilgilerini [aydınlatma notlarına](kvkk-yayin-notlari.md) göre doldur. Yayın yüklemesinden önce mağaza panellerindeki gizlilik ve destek adreslerinin tarayıcıda açıldığını doğrula.

## Apple ve Android bağlantılarını doğrulama

1. Apple Developer hesabındaki [Membership Details](https://developer.apple.com/account/#/membership/) bölümünden on karakterli **Team ID** değerini al. Vercel Production’a `APP_LINK_IOS_TEAM_ID` olarak gir. Apple Developer’daki uygulama kimliğinin **Associated Domains** yeteneğini ve imzalı paketin yetkisini doğrula. [Apple Universal Links](https://developer.apple.com/documentation/xcode/supporting-associated-domains)
2. Google Play Console’da **App integrity → App signing → App signing key certificate** bölümündeki **SHA-256** değerini Vercel Production’a `APP_LINK_ANDROID_SHA256` olarak gir. Play’in kullanıcıya dağıttığı paketin sertifikasını kullan. Birden fazla geçerli sertifikayı virgülle ayırabilirsin. [Android App Links](https://developer.android.com/training/app-links/verify-android-applinks)
3. Web’i yeniden dağıt ve [Apple ilişkilendirme dosyasını](https://virtualstudycrew.com/.well-known/apple-app-site-association) ve [Android ilişkilendirme dosyasını](https://virtualstudycrew.com/.well-known/assetlinks.json) HTTPS üzerinden kontrol et. İmzalı uygulamalarla bir `/meet/{id}` randevu bağlantısını, ardından uygulama kaldırılmışken aynı bağlantının web görünümünü test et.

## Gizlilik formu için veri envanteri

Mağaza formlarını gönderilecek paketteki gerçek ortam değişkenleri ve SDK sürümleri üzerinden doldur. Gizlilik manifesti uygulama düzeyindeki beyanları içerir. SDK manifestlerini ve birleştirilmiş raporu imzalı iOS arşivinde ayrıca doğrula. [Apple gizlilik beyanları](https://developer.apple.com/app-store/app-privacy-details/) · [Google Play Data Safety](https://support.google.com/googleplay/android-developer/answer/10787469)

| Alan | Projedeki kullanım |
| --- | --- |
| Hesap | E-posta, görünen ad ve kullanıcı kimliği, hesap ve kimlik doğrulama için Supabase’de işlenir. Kullanılan giriş sağlayıcılarını gerçek sürüme göre belirt. |
| Kullanıcı içeriği ve çalışma verisi | Özel takvim notları, konular, oturumlar, randevu ve ortak hedefler işlenir. Davet bağlantısını alan kişi tarih, oda, konu ve düzenleyenin görünen adını görür. Kart paylaşımı kullanıcının eylemiyle başlar. |
| Bildirimler | Kullanıcı izin verirse Expo push belirteci hesabıyla eşleşir. Expo, APNs veya FCM bağlantısını kullanılan platform için doğrula. |
| Ölçüm ve hata raporu | PostHog yapılandırıldıysa uygulamada açık onayla etkinleşir. Sentry yapılandırıldıysa çalışma hatalarını işler. Web Analytics, webdeki ayrı ölçüm tercihi açıldığında yüklenir. |
| Ödüllü reklam | Kullanıcı reklamı seçerse Google reklam onayı akışı çalışır. Mobil istemci kişiselleştirilmemiş reklam ister. SDK’nın cihaz kimliği, reklam, performans ve tanılama kullanımını kullanılan sürüme göre formda değerlendir. [AdMob iOS](https://developers.google.com/admob/ios/privacy/data-disclosure) · [AdMob Android](https://developers.google.com/admob/android/privacy/play-data-disclosure) |

## Gönderim ve cihaz testi

- **Apple.** Gerçek paketle gizlilik manifestini, SDK’ların manifestlerini ve App Store Connect gizlilik formunu karşılaştır. Proje HTTPS ve platform güvenli depolaması kullanır. Expo, sistem şifrelemesi için `ITSAppUsesNonExemptEncryption=false` üretir. Arşive yeni bir şifreleme kitaplığı girerse sınıflandırmayı tekrar kontrol et. Açık sosyal giriş seçeneklerini ve inceleme erişimini gerçek TestFlight paketinde doğrula. [Apple şifreleme beyanı](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance/)
- **Google Play.** İmzalı release AAB’de küçültme ve izin birleştirmesini doğrula. Uygulamanın ihtiyaç duyduğu mikrofon ve sistem üstü pencere izinleri bulunmaz. Depo bağımlılıklarında görülen bağış bağlantıları paketlerin sponsorluk metadata’sıdır. Uygulama içi jetonlar parayla satın alınmaz. [Android izinleri](https://developer.android.com/privacy-and-security/permissions)
- **İnceleme.** Misafir demoyu, kayıt ve yeniden giriş akışlarını, hesap silmeyi, bildirim reddini ve kabulünü iki gerçek cihazda test et. Mağaza inceleme ekibine tüm özelliklere erişebilen bir test hesabı ile giriş adımlarını yetkili panelde ver. App Store yaş derecelendirmesini gerçek iletişim, reklam, rastlantısal sanal ödül ve kullanıcı içeriği özellikleriyle doldur. Play Console kişisel geliştirici hesabında kapalı test şartı gösteriyorsa ilgili süre ve katılımcı adımlarını tamamla. [Apple inceleme](https://developer.apple.com/app-store/review/guidelines/) · [Google Play kapalı test](https://support.google.com/googleplay/android-developer/answer/14151465)
- **Güncelleme ve cihaz aktarımı.** Native OTA güncellemeleri Expo yapılandırmasında kapalı. Android Restore Credentials, sunucunun kimlik doğrulama akışıyla birlikte geliştirilir. Android cihaz aktarımında oturumun korunmasını ve Play Console’daki geçerli şartı değerlendirmeden formda desteklendiğini işaretleme. [Android Restore Credentials](https://developer.android.com/identity/sign-in/restore-credentials)

[İmzalı paket ve bildirim kurulumu](yayin-kurulumu.md)
