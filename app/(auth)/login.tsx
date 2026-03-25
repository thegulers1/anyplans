import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../src/lib/supabase';
import { COLORS } from '../../src/constants';

type Method = 'phone' | 'email';

export default function LoginScreen() {
  const [method, setMethod] = useState<Method>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePhoneLogin = async () => {
    setLoading(true);
    setError('');
    const formatted = phone.startsWith('+') ? phone : `+90${phone}`;
    const { error } = await supabase.auth.signInWithOtp({ phone: formatted });
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      router.push({ pathname: '/(auth)/otp', params: { phone: formatted } });
    }
  };

  const handleGoogleLogin = async () => {
    // TODO: Google OAuth - Expo AuthSession ile implement edilecek
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Text style={styles.backText}>← Geri</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Giriş Yap</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, method === 'phone' && styles.tabActive]}
          onPress={() => setMethod('phone')}
        >
          <Text style={[styles.tabText, method === 'phone' && styles.tabTextActive]}>
            Telefon
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, method === 'email' && styles.tabActive]}
          onPress={() => setMethod('email')}
        >
          <Text style={[styles.tabText, method === 'email' && styles.tabTextActive]}>
            E-posta
          </Text>
        </TouchableOpacity>
      </View>

      {method === 'phone' ? (
        <View style={styles.inputWrapper}>
          <Text style={styles.prefix}>+90</Text>
          <TextInput
            style={styles.input}
            placeholder="5XX XXX XX XX"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
        </View>
      ) : (
        <TextInput
          style={[styles.input, styles.inputFull]}
          placeholder="ornek@mail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handlePhoneLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Gönderiliyor...' : 'Devam Et'}
        </Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>veya</Text>
        <View style={styles.dividerLine} />
      </View>

      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <Text style={styles.googleButtonText}>Google ile devam et</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  back: { marginBottom: 32 },
  backText: { color: COLORS.textMuted, fontSize: 16 },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.text, marginBottom: 32 },
  tabs: { flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 12, padding: 4, marginBottom: 24 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#fff' },
  tabText: { color: COLORS.textMuted, fontWeight: '600' },
  tabTextActive: { color: COLORS.text },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 56,
  },
  prefix: { color: COLORS.text, fontWeight: '600', marginRight: 8, fontSize: 16 },
  input: { flex: 1, fontSize: 16, color: COLORS.text },
  inputFull: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 56,
  },
  error: { color: COLORS.error, marginBottom: 12, fontSize: 14 },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { marginHorizontal: 16, color: COLORS.textMuted },
  googleButton: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  googleButtonText: { color: COLORS.text, fontSize: 16, fontWeight: '600' },
});
