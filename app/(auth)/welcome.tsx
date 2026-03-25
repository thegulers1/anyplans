import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';
import { COLORS } from '../../src/constants';

export default function WelcomeScreen() {
  const { setGuest } = useAuthStore();

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Pazar{'\n'}Napıcaksın?</Text>
        <Text style={styles.subtitle}>
          Sabah uyku gözüyle aç,{'\n'}günün planı hazır olsun.
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.primaryButtonText}>Başla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => {
            setGuest(true);
            router.replace('/(tabs)');
          }}
        >
          <Text style={styles.guestButtonText}>Misafir olarak devam et</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 52,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 60,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textMuted,
    lineHeight: 26,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  guestButton: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  guestButtonText: {
    color: COLORS.textMuted,
    fontSize: 16,
  },
});
