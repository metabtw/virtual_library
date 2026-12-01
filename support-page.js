import { informationPage, noticeSections } from './privacy-page.js';
import { words } from './public/strings.js';

const sections = {
  tr: [
    ['giris', 'Giriş ve kayıt', 'E-posta adresini ve spam klasörünü kontrol et. Son gelen 6 haneli kodu 120 saniye içinde giriş ekranına gir. Kodun süresi dolduysa yeniden gönder düğmesini kullan. İlk girişte görünen adını ve avatarını seçtikten sonra Odalar’dan başlayabilirsin.'],
    ['misafir', 'Misafir demo', 'Giriş ekranından iki saatlik denemeyi başlatabilirsin. Aynı tarayıcıda veya mobil uygulamada profilini tamamladığında doğrulanmış demo dakikalarını çalışma geçmişine aktarabilirsin. Aktarım için demo bittikten sonra yedi günün var.'],
    ['odalar', 'Odalar ve davetler', 'Çalışma randevusu bağlantısını aç, giriş yap ve Katılacağım’a bas. Odaya başlangıçtan beş dakika önce girebilirsin. Özel oda ve davet kodu, oda açıldıktan 24 saat sonra kapanır. Başka bir odadaysan katılmadan önce o odadan ayrıl.'],
    ['sure', 'Sayaç ve doğrulama', 'Çalışırken her 20 dakikada gösterilen Buradayım düğmesine süre dolmadan bas. Doğrulama geçince veya bağlantı zamanında geri gelmezse o periyot sayılmayabilir. Bağlantın kesilirse beş dakika içinde uygulamaya dön. Doğrulanmış dakikalarını profilde ve takvimde görebilirsin.'],
    ['ses', 'Ses paketleri ve hatırlatıcılar', 'Mağazada Ses etiketli paketler odada kullanılır. Satın aldığın paketin ses seviyesini Oda ayarları’ndaki ortam seslerinden ayarla. Tarayıcı sesi durdurduysa Oynat düğmesine bas. Mobil hatırlatıcılar için profilindeki bildirim ayarını ve cihaz iznini kontrol et.'],
    ['jeton', 'Jetonlar, sandıklar ve envanter', 'Tamamlanan ve doğrulanan her beş dakika bir jeton kazandırır. Görevler de jeton verebilir. Bir sandığı açmadan önce ürünlerini ve olasılıklarını mağazada incele. Kazandığın eşyaları Profil ve Envanter’de bulabilirsin.'],
    ['hesap', 'Hesap ve veriler', 'Takvimini ve çalışma kartını Profil ve Envanter’den yönet. Hesabını kapatmak için Hesabım bölümünden Hesabı sil’i seç, işlemi onayla ve silme için gelen ayrı kodu gir. Giriş ve doğrulama kodlarını destek talebine ekleme.'],
  ],
  en: [
    ['sign-in', 'Sign-in and registration', 'Check your email address and spam folder. Enter the latest six-digit code on the sign-in screen within 120 seconds. If it expires, use the resend button. On your first sign-in, choose a display name and avatar, then start in Rooms.'],
    ['guest', 'Guest trial', 'Start a two-hour trial from the sign-in screen. Complete your profile in the same browser or mobile app to transfer verified trial minutes to your study history. You have seven days after the trial ends to transfer them.'],
    ['rooms', 'Rooms and invitations', 'Open the study appointment link, sign in, and confirm your attendance. You can enter five minutes before it starts. A private room and its code expire 24 hours after creation. Leave your current room before entering another one.'],
    ['timer', 'Timer and check-ins', 'Tap I’m here when prompted every 20 minutes. Your session may be invalid if you miss a check-in or reconnect too late. If your connection drops, return within five minutes. See your verified minutes in your profile or calendar.'],
    ['audio', 'Sound packs and reminders', 'Items labeled Sound in the shop are used in rooms. Adjust your purchased pack under ambient sounds in Room settings. If the browser pauses audio, tap Play. For mobile reminders, check the notification preference in your profile and the device permission.'],
    ['coins', 'Coins, chests, and inventory', 'Every five minutes of completed, verified study earns one coin. Quests can also award coins. Check a chest’s rewards and odds in the shop before opening it. Find the items you earn in Profile and Inventory.'],
    ['account', 'Account and data', 'Manage your calendar and study card from Profile and Inventory. To close your account, choose Delete account under My account, confirm, and enter the separate deletion code. Keep sign-in and verification codes out of support messages.'],
  ],
};

export function supportPage(requestedLanguage, env) {
  const locale = requestedLanguage === 'en' ? 'en' : 'tr';
  const text = words[locale];
  const contact = (env.SUPPORT_CONTACT_EMAIL || env.PRIVACY_CONTACT_EMAIL)?.trim();
  const validContact = /^[\w.!#$%&'*+/=?^\x60{|}~-]+@[\w-]+(?:\.[\w-]+)+$/.test(contact ?? '');
  const address = validContact ? contact.replaceAll('&', '&amp;').replaceAll("'", '&#39;') : '';
  const emailLink = validContact ? encodeURIComponent(contact).replace('%40', '@') : '';
  const description = locale === 'tr' ? 'Giriş, çalışma odaları, zamanlayıcı, ses paketleri ve hesap işlemleri için yardım.' : 'Help with signing in, rooms, timers, sound packs, and your account.';
  return informationPage(locale, '/support', text.support, description, `
    <p>${description}</p>
    ${noticeSections(locale, sections[locale])}
    ${address ? `<section class="notice-section"><h2>${locale === 'tr' ? 'Destek e-postası' : 'Support email'}</h2>
      <p><a href="mailto:${emailLink}">${address}</a></p></section>` : ''}
    <div class="notice-actions">
      <a class="secondary account-button account-data" href="/my-data?lang=${locale}">${text.myData}</a>
      <a class="secondary account-button account-terms" href="/terms?lang=${locale}">${text.terms}</a>
      <a class="secondary account-button account-danger" href="/account-deletion?lang=${locale}">${text.deleteAccount}</a>
    </div>`, true);
}
