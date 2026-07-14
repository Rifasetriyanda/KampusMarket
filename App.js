import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { Platform, View, StyleSheet } from 'react-native';

// Kunci scroll halaman browser luar jika berjalan di Web
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    html, body, #root {
      overflow: hidden !important;
      height: 100vh !important;
      width: 100vw !important;
      margin: 0 !important;
      padding: 0 !important;
      background-color: #0B0B14 !important;
    }
  `;
  document.head.appendChild(style);
}

export default function App() {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.webContainer}>
        <View style={styles.phoneMockup}>
          <SafeAreaProvider>
            <AuthProvider>
              <AppNavigator />
              <StatusBar style="light" />
            </AuthProvider>
          </SafeAreaProvider>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppNavigator />
        <StatusBar style="light" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: '#0B0B14',
    alignItems: 'center',
    justifyContent: 'center',
    // Web full page height styling
    ...Platform.select({
      web: {
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
      },
    }),
  },
  phoneMockup: {
    width: 412, // Standar lebar Pixel 7
    height: 840, // Standar tinggi Pixel 7
    maxHeight: '94%',
    backgroundColor: '#0F0F1A',
    borderRadius: 36,
    borderWidth: 10,
    borderColor: '#26263B',
    overflow: 'hidden',
    // Premium shadow effect
    ...Platform.select({
      web: {
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
      },
    }),
  },
});
