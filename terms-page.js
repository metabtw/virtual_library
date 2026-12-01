import { informationPage, noticeSections } from './privacy-page.js';
import { words } from './public/strings.js';

const sections = {
  tr: [
    ['hizmet', 'Hizmet ve hesap', 'Virtual Study Crew sanal çalışma odaları, odak sayacı, takvim ve ortak hedefler sunar. Hesabını kendi giriş bilgilerinle kullan. E-posta doğrulama kodlarını başkalarıyla paylaşma. Misafir demo iki saat sürer.'],
    ['kayit-ve-olcum', 'Kayıt onayları ve web ölçümü', 'Webde hesap açmak için kullanım koşullarını kabul etmen ve gizlilik politikasını okuduğunu belirtmen gerekir. Hesabında kabul ettiğin belge sürümü ve onay zamanı kaydedilir. Google Analytics ile site kullanımını ölçme tercihi ayrı ve isteğe bağlıdır. Ölçüm kutusu boşken de hesap açabilir ve tüm çalışma özelliklerini kullanabilirsin. Bu tarayıcıdaki ölçüm tercihini Profil ve Envanter sayfasında Hesabım bölümünden değiştirebilirsin.'],
    ['sure', 'Çalışma süresi ve görevler', 'Tamamlanan ve gerektiğinde doğrulanan süreler çalışma geçmişine ve ilgili görevlere sayılır. Süre, jeton veya sıralama sistemini otomasyonla ya da yanıltıcı yöntemlerle manipüle etmek yasaktır. Çalışma süresi ve ödüller uygulamada görülebilir.'],
    ['odalar', 'Odalar ve davetler', 'Özel odalar açıldıktan 24 saat sonra kapanır ve davet kodları geçersiz olur. Bir çalışma randevusunun bağlantısını paylaşırken bağlantıyı alan kişilerin konu, saat, oda ve düzenleyenin görünen adını görebileceğini dikkate al.'],
    ['topluluk', 'Topluluk kuralları', 'Diğer katılımcıların çalışma alanına saygı göster. Taciz, spam, başkasının kimliğine bürünme, kişisel bilgi paylaşma ve diğer kullanıcıların çalışmasını engelleme yasaktır. İhlal halinde ilgili içerik veya hesap üzerinde işlem yapılabilir.'],
    ['jeton', 'Jetonlar ve sandıklar', 'Jetonlar uygulama içinde kazanılan ve harcanan sanal ödüllerdir. Nakit değeri yoktur ve başka hesaba devredilemez. Sandık açmadan önce ürünler, jeton bedeli ve olasılıklar gösterilir. Havuzdan kazanılan eşyalar sonraki çekilişten çıkarıldığında kalan olasılıklar yeniden hesaplanır.'],
    ['esya', 'Envanter ve isteğe bağlı reklamlar', 'Avatar, masa eşyaları ve ses paketleri uygulama içindeki görünüm veya deneyimi düzenlemek için kullanılır. Ödüllü reklam isteğe bağlıdır. Ödül, reklam sağlayıcısı tamamlanmayı doğruladığında hesaba işlenir.'],
    ['hesap', 'Hesabı kapatma ve destek', 'Hesabını Profil ve Envanter sayfasından veya hesap silme bağlantısından kapatabilirsin. Silme işlemi için onay ve ayrı bir doğrulama kodu gerekir. Verilerin hakkında bilgi almak ve yardım seçeneklerini görmek için aşağıdaki sayfaları kullan.'],
  ],
  en: [
    ['service', 'Service and account', 'Virtual Study Crew provides virtual study rooms, focus timers, a calendar, and shared goals. Use your own sign-in details and keep email verification codes private. The guest trial lasts two hours.'],
    ['kayit-ve-olcum', 'Sign-up approvals and web measurement', 'To create an account on the website, accept the terms of service and confirm that you have read the privacy policy. Your account stores the version you accepted and the acceptance time. Measuring site usage with Google Analytics is a separate, optional choice. You can create an account and use all study features with the measurement box unchecked. Change this browser’s measurement preference under My account in Profile and Inventory.'],
    ['study', 'Study time and quests', 'Completed and verified sessions count toward your study history and applicable quests. Manipulating study time, coins, or rankings through automation or misleading methods is prohibited. You can view your recorded study time and rewards in the app.'],
    ['rooms', 'Rooms and invitations', 'Private rooms and their invitation codes expire 24 hours after creation. When sharing a study appointment link, remember that recipients can see the topic, time, room, and host display name.'],
    ['community', 'Community rules', 'Respect the other people in your study room. Harassment, spam, impersonation, sharing private information, and disrupting another person’s study session are prohibited. Violations may lead to action on the account or content involved.'],
    ['coins', 'Coins and chests', 'Coins are virtual rewards earned and spent in the app. They have no cash value and cannot be transferred between accounts. The shop shows the available items, price, and odds before you open a chest. Odds are recalculated when earned items leave the remaining pool.'],
    ['inventory', 'Inventory and optional ads', 'Avatars, desk items, and sound packs customize your in-app experience. Rewarded ads are optional. A reward is added once the ad provider verifies completion.'],
    ['account', 'Closing your account and support', 'You can close your account in Profile and Inventory or from the account deletion link. Deletion requires confirmation and a separate verification code. Use the links below for information about your data and available help.'],
  ],
};

export function termsPage(requestedLanguage) {
  const locale = requestedLanguage === 'en' ? 'en' : 'tr';
  const text = words[locale];
  const description = sections[locale][0][2];
  return informationPage(locale, '/terms', text.terms, description, `
    ${noticeSections(locale, sections[locale])}
    <div class="notice-actions">
      <a class="secondary account-button account-data" href="/privacy?lang=${locale}">${text.readPrivacy}</a>
      <a class="secondary account-button account-support" href="/support?lang=${locale}">${text.support}</a>
      <a class="secondary account-button account-danger" href="/account-deletion?lang=${locale}">${text.deleteAccount}</a>
    </div>`);
}
