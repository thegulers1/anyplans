import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../src/constants';

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bildirimler — yakında</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  text: { color: COLORS.textMuted, fontSize: 16 },
});
