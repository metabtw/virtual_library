const phrases = {
  'good-work': ['İyi çalışmalar!', 'Happy studying!'],
  'easy-work': ['Kolay gelsin!', 'Hope it goes smoothly!'],
  'good-luck': ['Başarılar!', 'Good luck!'],
  'great-focus': ['İyi odaklanmalar!', 'Have a great focus session!'],
  'keep-going': ['Böyle devam et!', 'Keep it up!'],
  'nice-work': ['Harika iş!', 'Great work!'],
  welcome: ['Hoş geldin!', 'Welcome!'],
  'study-together': ['Birlikte çalışmak güzel!', 'Glad we’re studying together!'],
  'enjoy-break': ['İyi molalar!', 'Enjoy your break!'],
  'see-you': ['Görüşürüz!', 'See you!'],
};

export const deskMessageCodes = Object.keys(phrases);

export function deskMessageText(code, locale) {
  return Object.hasOwn(phrases, code) ? phrases[code][locale === 'en' ? 1 : 0] : undefined;
}

export function deskNotices(reactions, messages, locale, t) {
  return [
    ...(reactions ?? []).map(({ id, kind, name }) => ({
      id, text: kind === 'coffee' ? `☕ ${name} ${t('coffeeReceived')}` : `👏 ${name} ${t('clapReceived')}`,
    })),
    ...(messages ?? []).flatMap(({ id, code, name }) => {
      const phrase = deskMessageText(code, locale);
      return phrase ? [{ id, text: `💬 ${name} · ${phrase}` }] : [];
    }),
  ];
}
