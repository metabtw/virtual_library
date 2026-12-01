import { informationPage, noticeSections } from './privacy-page.js';
import { words } from './public/strings.js';

const sections = {
  tr: [
    ['profil', 'Hesap ve profil', 'E-posta adresi ve giriş sağlayıcısı hesabına giriş için kullanılır. Görünen adını ve avatarını Profil ve Envanter’de düzenleyebilirsin. Diğer okurlar odada görünen adını, avatarını ve oda durumunu görebilir.'],
    ['calisma', 'Çalışma geçmişi ve takvim', 'Takvim, doğrulanmış oturumlarını ve eklediğin planları gösterir. Konular, notlar ve soru sayıları hesabına özeldir. Günlük ya da haftalık çalışma kartını oluştururken hangi bilgilerin görünmesini istediğini seçebilirsin.'],
    ['paylasim', 'Arkadaşlar ve paylaşım', 'Randevu bağlantısını alan kişi düzenleyenin görünen adını, konuyu, saati ve odayı görebilir. Ortak hedefin ilerlemesini iki katılımcı görür. Ortak kartta iki avatarın yer alması için iki kişinin de izin vermesi gerekir. Haftalık sıralamaya katılmayı profilden yönetebilirsin.'],
    ['tercihler', 'Bildirim ve ölçüm tercihleri', 'Mobil bildirimleri profilden veya cihaz ayarlarından yönetebilirsin. İsteğe bağlı kullanım ölçümünü de değiştirebilirsin. Hizmet sağlayıcıları ve işlenen veri türleri gizlilik politikasında açıklanır.'],
    ['oduller', 'Jetonlar ve envanter', 'Jeton hareketleri, sandık ödülleri, aldığın ses paketleri ve avatar eşyaları hesabına bağlıdır. Bakiyeni üst çubukta, eşyalarını Profil ve Envanter’de görebilirsin.'],
    ['silme', 'Hesap silme ve başvurular', 'Hesabımı ve verilerimi sil sayfasından işlemi başlatabilirsin. Silme işlemi için açık onay ve e-postana gelen ayrı doğrulama kodu gerekir. Hesap kapandığında profil, çalışma geçmişi, takvim, envanter ve bağlı sosyal kayıtlar aktif veritabanından kaldırılır. Erişim veya düzeltme başvuruları için gizlilik politikası ve destek sayfasındaki iletişim bilgilerini kullan.'],
  ],
  en: [
    ['profile', 'Account and profile', 'Your email and sign-in provider are used to access your account. Edit your display name and avatar in Profile and Inventory. Other readers in a room can see your display name, avatar, and room status.'],
    ['study', 'Study history and calendar', 'Your calendar shows verified sessions and the plans you add. Topics, notes, and question totals are private to your account. Choose which details to include when creating a daily or weekly study card.'],
    ['sharing', 'Friends and sharing', 'People with an appointment link can see its topic, time, room, and host display name. Both participants can see shared goal progress. A shared card can include both avatars with permission from both people. Manage weekly leaderboard participation from your profile.'],
    ['preferences', 'Notifications and measurement', 'Manage mobile notifications from your profile or device settings. You can also change optional usage measurement. See the privacy policy for the service providers and the types of data they process.'],
    ['rewards', 'Coins and inventory', 'Coin transactions, chest rewards, purchased sound packs, and avatar items are linked to your account. Your balance appears in the top bar and your items in Profile and Inventory.'],
    ['deletion', 'Account deletion and requests', 'Start from the Delete my account and data page. Confirm the deletion and enter the separate email code. Closing an account removes your profile, study history, calendar, inventory, and linked social records from the active database. Use the contact details in the privacy policy or support page for access or correction requests.'],
  ],
};

export function myDataPage(requestedLanguage) {
  const locale = requestedLanguage === 'en' ? 'en' : 'tr';
  const text = words[locale];
  const description = locale === 'tr' ? 'Hesap bilgilerini, çalışma geçmişini ve paylaşım tercihlerini nasıl yöneteceğini öğren.' : 'Learn how to manage your account information, study history, and sharing preferences.';
  return informationPage(locale, '/my-data', text.myData, description, `
    <p>${description}</p>
    ${noticeSections(locale, sections[locale])}
    <div class="notice-actions">
      <a class="secondary account-button account-data" href="/privacy?lang=${locale}">${text.readPrivacy}</a>
      <a class="secondary account-button account-support" href="/support?lang=${locale}">${text.support}</a>
      <a class="secondary account-button account-danger" href="/account-deletion?lang=${locale}">${text.deleteAccount}</a>
    </div>`);
}
