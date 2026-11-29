import { informationPage } from './privacy-page.js';
import { words } from './public/strings.js';

const sections = {
  tr: [
    ['Giriş kodu ulaşmadı', 'E-posta adresini ve spam klasörünü kontrol et. Giriş ekranındaki yeniden gönder seçeneği etkinleştiğinde yeni bir kod alabilirsin. Son gönderilen 6 haneli kodu 120 saniye içinde kullan.'],
    ['Randevuya veya odaya katılamıyorum', 'Çalışma randevusuna başlangıçtan 5 dakika önce girebilirsin. Özel odalar açıldıktan 24 saat sonra kapanır. Bağlantın kesildiyse uygulamaya dönüp oda durumunu kontrol et.'],
    ['Hesap ve veriler', 'Verilerini Profil ve Envanter sayfasındaki Hesabım bölümünde görebilirsin. Hesap silme işlemi için aynı bölümden Hesabı sil’i aç veya aşağıdaki bağlantıyı kullan.'],
  ],
  en: [
    ['I did not receive a sign-in code', 'Check the email address and your spam folder. When the resend button becomes available, request a new code. Use the latest six-digit code within 120 seconds.'],
    ['I cannot join an appointment or room', 'You can enter a study appointment five minutes before it starts. Private rooms close 24 hours after they are created. If your connection dropped, return to the app and check your room status.'],
    ['Account and data', 'View your data under My account in Profile and Inventory. To delete your account, use the Delete account button there or the link below.'],
  ],
};

export function supportPage(requestedLanguage, env) {
  const locale = requestedLanguage === 'en' ? 'en' : 'tr';
  const text = words[locale];
  const contact = (env.SUPPORT_CONTACT_EMAIL || env.PRIVACY_CONTACT_EMAIL)?.trim();
  const validContact = /^[\w.!#$%&'*+/=?^\x60{|}~-]+@[\w-]+(?:\.[\w-]+)+$/.test(contact ?? '');
  // Encode the configurable address for both text and attribute contexts.
  const address = validContact ? contact.replaceAll('&', '&amp;').replaceAll("'", '&#39;') : '';
  const emailLink = validContact ? encodeURIComponent(contact).replace('%40', '@') : '';
  const title = locale === 'tr' ? 'Destek' : 'Support';
  const description = locale === 'tr' ? 'Giriş, çalışma randevuları ve hesap işlemleri için yardım.' : 'Help with signing in, study appointments, and your account.';
  return informationPage(locale, '/support', title, description, `
    ${sections[locale].map(([heading, body]) => `<section class="notice-section"><h2>${heading}</h2><p>${body}</p></section>`).join('')}
    ${address ? `<section class="notice-section"><h2>${locale === 'tr' ? 'Destek e-postası' : 'Support email'}</h2>
      <p><a href="mailto:${emailLink}">${address}</a></p></section>` : ''}
    <div class="notice-actions">
      <a class="secondary account-button account-data" href="/privacy?lang=${locale}">${text.readPrivacy}</a>
      <a class="secondary account-button account-danger" href="/account-deletion?lang=${locale}">${text.deleteAccount}</a>
    </div>`, true);
}
