import type { Session } from '@supabase/supabase-js';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { AppState, Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { emailAuthMessage } from '../../public/library-client';
import { authCallbackUrl, completeAuthCode, supabase } from './api';
import { MeetPreview } from './together';
import { Demo } from './demo';
import { TourSheet } from './arrival';
import { Button, Field, ui } from './ui';
import { usePreferences, words, type Locale, type Translation } from './strings';

const appleEnabled = process.env.EXPO_PUBLIC_AUTH_APPLE === 'true';
const googleEnabled = process.env.EXPO_PUBLIC_AUTH_GOOGLE === 'true';
const privacyUrl = process.env.EXPO_PUBLIC_PRIVACY_URL;
WebBrowser.maybeCompleteAuthSession();

export function TermsButton({ locale, t }: { locale: Locale; t: Translation }) {
  const terms = `https://virtualstudycrew.com/terms?lang=${locale}`;
  return <Button tone="terms" onPress={() => void Linking.openURL(terms).catch(() => {})}>{t.terms}</Button>;
}

export function SupportButton({ locale, t }: { locale: Locale; t: Translation }) {
  return <Button tone="support" onPress={() => void Linking.openURL(`https://virtualstudycrew.com/support?lang=${locale}`).catch(() => {})}>{t.support}</Button>;
}

export function PolicyLinks({ locale, t }: { locale: Locale; t: Translation }) {
  let privacy: URL;
  try { privacy = new URL(privacyUrl || 'https://virtualstudycrew.com/privacy'); }
  catch { return null; }
  if (privacy.protocol !== 'https:') return null;
  privacy.searchParams.set('lang', locale);
  return <>
    <Button muted onPress={() => void Linking.openURL(privacy.toString()).catch(() => {})}>{t.readPrivacy}</Button>
    <TermsButton locale={locale} t={t} />
    <SupportButton locale={locale} t={t} />
  </>;
}

export function Login({ invitation }: { invitation?: string } = {}) {
  const locale = usePreferences(s => s.locale);
  const setLocale = usePreferences(s => s.setLocale);
  const t = words[locale];
  const [demo, setDemo] = useState(false);
  const [tour, setTour] = useState(false);
  const [demoTransfer, setDemoTransfer] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [retryAt, setRetryAt] = useState(0);
  const [now, setNow] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<ReturnType<typeof emailAuthMessage>>();
  const resendSeconds = Math.max(0, Math.ceil((retryAt - now) / 1000));

  useEffect(() => {
    if (!sentTo || retryAt <= Date.now()) return;
    const timer = setInterval(() => {
      const observed = Date.now();
      setNow(observed);
      if (observed >= retryAt) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [sentTo, retryAt]);

  async function run(work: () => Promise<void>) {
    setBusy(true);
    setFeedback(undefined);
    try { await work(); }
    catch (error) { setFeedback(emailAuthMessage(error)); }
    finally { setBusy(false); }
  }

  async function sendEmail() {
    const address = sentTo || email.trim();
    const { error } = await supabase!.auth.signInWithOtp({
      email: address, options: { emailRedirectTo: authCallbackUrl },
    });
    if (error) throw error;
    setCode('');
    setSentTo(address);
    const sentAt = Date.now();
    setNow(sentAt);
    setRetryAt(sentAt + 60000);
  }

  async function confirmCode() {
    const { error } = await supabase!.auth.verifyOtp({ email: sentTo, token: code, type: 'email' });
    if (error) throw error;
  }

  async function oauth(provider: 'apple' | 'google') {
    const { data, error } = await supabase!.auth.signInWithOAuth({
      provider, options: { redirectTo: authCallbackUrl, skipBrowserRedirect: true },
    });
    if (error || !data.url) throw error ?? Error();
    const result = await WebBrowser.openAuthSessionAsync(data.url, authCallbackUrl);
    if (result.type !== 'success') return;
    const code = new URL(result.url).searchParams.get('code');
    if (!code) throw Error();
    await completeAuthCode(code);
  }

  if (demo) return <Demo locale={locale} t={t} register={hasDemo => { setDemoTransfer(hasDemo); setDemo(false); }} />;
  return <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
    <View style={ui.row}>
      <View style={[ui.row, { flexShrink: 1 }]}>
        <Image source={require('../../public/app-logo.png')} style={{ width: 36, height: 36 }} accessible={false} />
        <Text style={[ui.title, { flexShrink: 1 }]}>{t.app}</Text>
      </View>
      <Button muted onPress={() => setLocale(locale === 'tr' ? 'en' : 'tr')}>{locale === 'tr' ? 'EN' : 'TR'}</Button>
    </View>
    {invitation && supabase && <MeetPreview id={invitation} locale={locale} t={t} />}
    {!supabase ? <Text style={ui.warning}>{t.missingConfig}</Text> : <View style={ui.card}>
      <Text accessibilityRole="header" style={ui.heading}>{t.signInTitle}</Text>
      {demoTransfer && <Text accessibilityLiveRegion="polite" style={ui.accent}>{t.demoPending}</Text>}
      <View style={authStyles.demoActions}>
        <Button style={authStyles.action} disabled={busy} onPress={() => setDemo(true)}>{demoTransfer ? t.demoContinue : t.demoTry}</Button>
        <Button style={authStyles.action} tone="tour" disabled={busy} onPress={() => setTour(true)}>{t.tourOpen}</Button>
      </View>
      {googleEnabled && <Button muted disabled={busy} onPress={() => void run(() => oauth('google'))}>{t.google}</Button>}
      {appleEnabled && <Button muted disabled={busy} onPress={() => void run(() => oauth('apple'))}>{t.apple}</Button>}
      {sentTo ? <>
        <Text accessibilityLiveRegion="polite" style={ui.small}>{t.emailSent}</Text>
        <Text selectable style={ui.accent}>{sentTo}</Text>
        <Field label={t.code} value={code} editable={!busy} autoFocus keyboardType="number-pad"
          autoComplete="one-time-code" textContentType="oneTimeCode" maxLength={6}
          style={[ui.input, authStyles.code]} onChangeText={value => setCode(value.replace(/\D/g, '').slice(0, 6))} />
        <Button disabled={busy || !/^\d{6}$/.test(code)} onPress={() => void run(confirmCode)}>{t.confirmCode}</Button>
        <View style={authStyles.codeActions}>
          <View style={authStyles.action}><Button compact muted disabled={busy || resendSeconds > 0} onPress={() => void run(sendEmail)}>
            {t.resend}{resendSeconds ? ` · ${resendSeconds} ${t.secondsShort}` : ''}
          </Button></View>
          <View style={authStyles.action}><Button compact muted disabled={busy} onPress={() => {
            setSentTo('');
            setCode('');
            setFeedback(undefined);
          }}>{t.changeEmail}</Button></View>
        </View>
      </> : <>
        <Text style={ui.small}>{t.emailPrompt}</Text>
        <Field label={t.email} value={email} editable={!busy} autoCapitalize="none" autoComplete="email" keyboardType="email-address"
          onChangeText={setEmail} />
        <Button disabled={busy || !email.includes('@')} onPress={() => void run(sendEmail)}>{t.sendEmail}</Button>
      </>}
      {feedback && <Text accessibilityLiveRegion="polite" style={ui.warning}>{t[feedback]}</Text>}
    </View>}
    <View style={ui.card}>
      <Text style={ui.heading}>{t.privacy}</Text><Text style={ui.small}>{t.privacyBody}</Text>
      <PolicyLinks locale={locale} t={t} />
    </View>
    {tour && <TourSheet t={t} finish={() => setTour(false)} pending={false} error="" />}
  </ScrollView>;
}

const authStyles = StyleSheet.create({
  code: { textAlign: 'center', fontSize: 22, letterSpacing: 4, fontVariant: ['tabular-nums'] },
  codeActions: { flexDirection: 'row', gap: 6 },
  demoActions: { flexDirection: 'row', alignItems: 'stretch', gap: 8 },
  action: { flex: 1, minWidth: 0 },
});

export function watchSession(setSession: (session: Session | null) => void, ready: () => void) {
  if (!supabase) { ready(); return; }
  const client = supabase;
  const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
    setSession(session);
    ready();
  });
  const refresh = (state: string) => {
    if (state === 'active') void client.auth.startAutoRefresh();
    else void client.auth.stopAutoRefresh();
  };
  if (AppState.currentState) refresh(AppState.currentState);
  const listener = AppState.addEventListener('change', refresh);
  return () => { subscription.unsubscribe(); listener.remove(); void client.auth.stopAutoRefresh(); };
}
