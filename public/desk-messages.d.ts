export type DeskMessageCode = 'good-work' | 'easy-work' | 'good-luck' | 'great-focus' | 'keep-going'
  | 'nice-work' | 'welcome' | 'study-together' | 'enjoy-break' | 'see-you';
export type DeskMessage = { id: string; name: string; code: DeskMessageCode };
export type DeskReaction = { id: string; kind: 'coffee' | 'clap'; name: string };
export const deskMessageCodes: readonly DeskMessageCode[];
export function deskMessageText(code: string, locale: string): string | undefined;
export function deskNotices(
  reactions: readonly DeskReaction[] | undefined, messages: readonly DeskMessage[] | undefined, locale: string,
  t: (key: 'coffeeReceived' | 'clapReceived') => string,
): { id: string; text: string }[];
