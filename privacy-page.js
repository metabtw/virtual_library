import { words } from './public/strings.js';

const labels = {
  tr: {
    title: 'Gizlilik politikası',
    intro: 'Virtual Study Crew, hesabını yönetmek için e-posta adresini ve giriş sağlayıcını işler. Görünen adın, avatarın, oda durumun, oturumların ve jeton işlemlerin hizmeti sunmak için saklanır. Takvim planların, çalışma notların ve soru kayıtların hesabına bağlı olarak özel tutulur.',
    people: 'Odadaki katılımcılar görünen adını, avatarını ve oda durumunu görebilir. Haftalık sıralamaya katılırsan görünen adın ve doğrulanmış çalışma süren listelenir.',
    social: 'Arkadaşlık istekleri, çalışma davetleri, kullanıcı kodları ve ödül işlemleri ilgili özellikleri sunmak için işlenir. Randevu bağlantısına sahip olanlar düzenleyenin görünen adını, konuyu, saati ve odayı görebilir. Ortak hedef ilerlemesini iki katılımcı görür. Ortak karta her iki katılımcı da izin verdiğinde avatarları eklenir. Mobil uygulamada ödüllü reklamı seçtiğinde Google’ın reklam tercihi akışı çalışır ve kişiselleştirilmemiş reklam istenir. Reklam sağlayıcısı rastgele bir ödül işlem kodu ve etkin SDK’nın kullandığı cihaz, reklam ve tanılama verilerini işleyebilir.',
    measurementTitle: 'Web kullanım ölçümü',
    measurement: 'Web sayfaları Google Tag Manager etiketini yükler. Kayıtta Ölçüme izin ver ve devam et seçeneğini kullanırsan Google Analytics site ziyaretlerini sayfa adresi ve başlığı, tarayıcı ve cihaz bilgileri ile ölçüm çerezleri üzerinden ölçer. Giriş formundaki e-posta adresini ve doğrulama kodunu ölçüme göndermeyiz. Tercih bu tarayıcıda tutulur. Profil ve Envanter sayfasında Hesabım bölümünden dilediğin zaman değiştirebilirsin. Ölçümü kapattığında yeni ölçüm durur ve bu sitedeki Google Analytics çerezleri temizlenir.',
    quickMessages: 'Oda içindeki hazır mesajlar listeden seçilir ve yalnızca seçilen katılımcıya gösterilir. Hizmet, her göndericinin son tepkisini veya hazır mesajını saklar. Rahatsız etme modu bu mesajların ulaşmasını engeller.',
    optional: 'Cihaz bildirimleri tercihe bağlıdır. Bildirimleri açarsan cihaz belirteci kaydedilir. Mobilde kullanım ölçümünü açarsan PostHog, yapılandırılmışsa odaya katılma, çalışmaya başlama ve doğrulama olaylarını ölçer. Hata izleme yapılandırılmışsa uygulamanın çalışmasıyla ilgili hata kayıtları işlenir.',
    controller: 'Veri sorumlusu', contact: 'İletişim', details: 'Verilerin işlenmesi ve hakların',
    usage: 'Bu bilgileri oturum açmayı, çalışma odalarını, sayaçları, sosyal özellikleri ve envanteri çalıştırmak için kullanırız. Giriş yönteminize göre Google ve Firebase oturum açma sürecine katılabilir. Supabase kimlik doğrulama ve uygulama verilerini, Vercel web sitesini barındırır.',
    choices: 'Profilinden haftalık sıralamaya katılmayı seçebilir ve daha sonra listeden ayrılabilirsin. Bildirim ve kullanım ölçümü tercihlerini uygulamadan değiştirebilirsin.',
    demo: 'Misafir demoda oturum kimliğin, doğrulanmış çalışma süren ve kötüye kullanımı sınırlamak için ağ adresinin gizli anahtarla oluşturulan özeti tutulur. Aynı cihazdan profilini tamamladığında süreleri aktarabilirsin. Misafir kayıtları demo bittikten yedi gün sonra temizlenir.',
    retention: 'Hesap ve çalışma kayıtların hesabın açıkken ilgili özellikleri sunmak için tutulur. Hesabını sildiğinde profilin ve ona bağlı çalışma, envanter ve sosyal kayıtlar uygulamanın aktif veritabanından kaldırılır.',
    remove: 'Hesabımı ve verilerimi sil',
  },
  en: {
    title: 'Privacy policy',
    intro: 'Virtual Study Crew processes your email address and sign-in provider to manage your account. Your display name, avatar, room status, sessions, and coin transactions are stored to provide the service. Calendar plans, notes, and question totals stay private to your account.',
    people: 'Room participants can see your display name, avatar, and room status. If you join the weekly ranking, your display name and verified study time are listed.',
    social: 'Friend requests, study invitations, user codes, and reward transactions are processed to provide these features. Anyone with an appointment link can view the host’s display name, topic, time, and room. Both participants can see shared goal progress. The shared card includes their avatars when both give permission. Choosing a rewarded ad in the mobile app opens Google’s advertising preferences and requests a non-personalized ad. The ad provider may process a random reward transaction code and device, advertising and diagnostic data used by the enabled SDK.',
    measurementTitle: 'Web usage measurement',
    measurement: 'Web pages load the Google Tag Manager script. If you choose Allow measurement and continue at sign-up, Google Analytics measures visits using page addresses and titles, browser and device information, and measurement cookies. We do not send the email address or verification code from the sign-in form to analytics. Your preference is stored in this browser. You can change it at any time under My account in Profile and Inventory. Turning measurement off stops new measurement and clears this site’s Google Analytics cookies.',
    quickMessages: 'In-room quick messages come from a preset list and appear only to the chosen recipient. The service stores each sender’s latest reaction or quick message. Do not disturb blocks these messages.',
    optional: 'Device notifications are optional. Enabling notifications registers a device token. If you enable mobile usage measurement, PostHog measures room joins, focus starts and check-ins when configured. When error monitoring is configured, error reports are processed to maintain the application.',
    controller: 'Data controller', contact: 'Contact', details: 'Data processing and your rights',
    usage: 'We use this information to provide sign-in, study rooms, timers, social features, and inventory. Google and Firebase may participate in sign-in depending on the method you choose. Supabase hosts authentication and application data. Vercel hosts the website.',
    choices: 'You can join or leave the weekly ranking from your profile. The app lets you change your notification and usage measurement preferences.',
    demo: 'The guest trial stores a session ID, verified study time and a keyed hash of your network address for rate limiting. You can transfer your time by completing your profile on the same device. Guest trial records are removed seven days after the trial ends.',
    retention: 'We keep account and study records while your account is open to provide these features. When you delete your account, your profile and related study, inventory, and social records are removed from the active application database.',
    remove: 'Delete my account and data',
  },
};

function escape(value = '') {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&#34;', "'": '&#39;' })[char]);
}

export function informationPage(locale, path, title, description, content, feature = false) {
  const alternate = locale === 'en' ? 'tr' : 'en';
  const canonical = 'https://virtualstudycrew.com' + path;
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escape(description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)} | Virtual Study Crew">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${canonical}${locale === 'en' ? '?lang=en' : ''}">
<link rel="stylesheet" href="/styles.css">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="canonical" href="${canonical}${locale === 'en' ? '?lang=en' : ''}">
<link rel="alternate" hreflang="tr" href="${canonical}">
<link rel="alternate" hreflang="en" href="${canonical}?lang=en">
<title>${title} | ${words[locale].app}</title>
</head>
<body class="notice-page"><main class="card account-card notice-card">
  <nav class="notice-toolbar" aria-label="${locale === 'tr' ? 'Sayfa seçenekleri' : 'Page options'}">
    <a class="secondary account-back" href="/?lang=${locale}${feature ? '' : '#profile'}"><span aria-hidden="true">←</span> ${feature ? (locale === 'tr' ? 'Ana sayfa' : 'Home') : words[locale].goBack}</a>
    <a class="secondary account-back" href="${path}?lang=${alternate}" lang="${alternate}">${alternate === 'tr' ? 'Türkçe' : 'English'}</a>
  </nav>
  <div class="notice-heading"><img class="auth-emblem" src="/app-mark.webp" width="45" height="45" alt=""><h1>${title}</h1></div>
  <div class="notice-content">${content}</div>
</main></body></html>`;
}

export function noticeSections(locale, sections) {
  const label = locale === 'tr' ? 'Bu sayfada' : 'On this page';
  return `<nav class="notice-index" aria-label="${label}">
    ${sections.map(([id, title]) => `<a href="#${id}">${escape(title)}</a>`).join('')}
  </nav>${sections.map(([id, title, copy]) => `<section id="${id}" class="notice-section">
    <h2>${escape(title)}</h2><p>${escape(copy)}</p>
  </section>`).join('')}`;
}

export function privacyPage(requestedLanguage, env) {
  const locale = requestedLanguage === 'en' ? 'en' : 'tr';
  const text = labels[locale];
  const details = env[locale === 'tr' ? 'PRIVACY_DETAILS_TR' : 'PRIVACY_DETAILS_EN']?.trim();
  const controller = env.PRIVACY_CONTROLLER_NAME?.trim();
  const contact = env.PRIVACY_CONTACT_EMAIL?.trim();
  return informationPage(locale, '/privacy', text.title, text.intro, `
  <p>${text.intro}</p><p>${text.people}</p><p>${text.social}</p><p>${text.quickMessages}</p>
  <section id="web-measurement" class="notice-section"><h2>${text.measurementTitle}</h2><p>${text.measurement}</p></section>
  <p>${text.optional}</p>
  <h2>${text.details}</h2>
  <p>${text.usage}</p><p>${text.demo}</p><p>${text.choices}</p><p>${text.retention}</p>
  ${controller ? `<p><b>${text.controller}</b> ${escape(controller)}</p>` : ''}
  ${contact ? `<p><b>${text.contact}</b> <a href="mailto:${escape(contact)}">${escape(contact)}</a></p>` : ''}
  ${details ? `<p class="notice-details">${escape(details)}</p>` : ''}
  <div class="notice-actions">
    <a class="secondary account-button account-danger" href="/account-deletion?lang=${locale}">${text.remove}</a>
    <a class="secondary account-button account-terms" href="/terms?lang=${locale}">${words[locale].terms}</a>
  </div>`);
}
