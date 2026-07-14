import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const LoginScreen = () => {
  const { login } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const setField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (mode === 'register') {
      if (!form.name.trim()) newErrors.name = 'Nama wajib diisi';
      else if (form.name.trim().length < 3) newErrors.name = 'Nama minimal 3 karakter';
    }

    if (!form.email.trim()) newErrors.email = 'Email wajib diisi';
    else if (!validateEmail(form.email)) newErrors.email = 'Format email tidak valid';

    if (!form.password) newErrors.password = 'Password wajib diisi';
    else if (form.password.length < 6) newErrors.password = 'Password minimal 6 karakter';

    if (mode === 'register') {
      if (!form.confirmPassword) newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
      else if (form.confirmPassword !== form.password)
        newErrors.confirmPassword = 'Password tidak cocok';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    // Simulasi API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    login({
      name: mode === 'register' ? form.name : form.email.split('@')[0],
      email: form.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${form.email}`,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <LinearGradient
              colors={['#6C63FF', '#8B5CF6']}
              style={styles.logoContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="storefront" size={36} color="#fff" />
            </LinearGradient>
            <Text style={styles.appName}>KampusMarket</Text>
            <Text style={styles.tagline}>Marketplace Mahasiswa Terpercaya</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            {/* Tab Switch */}
            <View style={styles.tabRow}>
              <TouchableOpacity
                style={[styles.tab, mode === 'login' && styles.tabActive]}
                onPress={() => { setMode('login'); setErrors({}); setForm({ name: '', email: '', password: '', confirmPassword: '' }); }}
              >
                <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>Masuk</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, mode === 'register' && styles.tabActive]}
                onPress={() => { setMode('register'); setErrors({}); setForm({ name: '', email: '', password: '', confirmPassword: '' }); }}
              >
                <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>Daftar</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.cardTitle}>
              {mode === 'login' ? 'Selamat Datang Kembali 👋' : 'Buat Akun Baru ✨'}
            </Text>
            <Text style={styles.cardSubtitle}>
              {mode === 'login'
                ? 'Masuk untuk melanjutkan belanja'
                : 'Bergabung dengan ribuan mahasiswa'}
            </Text>

            {mode === 'register' && (
              <InputField
                label="Nama Lengkap"
                value={form.name}
                onChangeText={(v) => setField('name', v)}
                placeholder="Masukkan nama lengkap"
                error={errors.name}
                leftIcon="person-outline"
                autoCapitalize="words"
              />
            )}

            <InputField
              label="Email"
              value={form.email}
              onChangeText={(v) => setField('email', v)}
              placeholder="nama@email.com"
              error={errors.email}
              leftIcon="mail-outline"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <InputField
              label="Password"
              value={form.password}
              onChangeText={(v) => setField('password', v)}
              placeholder="Minimal 6 karakter"
              error={errors.password}
              leftIcon="lock-closed-outline"
              secureTextEntry
              autoCapitalize="none"
            />

            {mode === 'register' && (
              <InputField
                label="Konfirmasi Password"
                value={form.confirmPassword}
                onChangeText={(v) => setField('confirmPassword', v)}
                placeholder="Ulangi password"
                error={errors.confirmPassword}
                leftIcon="shield-checkmark-outline"
                secureTextEntry
                autoCapitalize="none"
              />
            )}

            <Button
              title={mode === 'login' ? 'Masuk' : 'Daftar Sekarang'}
              onPress={handleSubmit}
              loading={loading}
              style={styles.submitBtn}
              size="lg"
            />

            {mode === 'login' && (
              <View style={styles.demoBox}>
                <Ionicons name="information-circle-outline" size={16} color="#6C63FF" />
                <Text style={styles.demoText}>Demo: Gunakan email & password apapun (min 6 karakter)</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  scroll: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 32 },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  appName: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  tagline: { color: '#6B7280', fontSize: 14, marginTop: 6 },
  card: {
    backgroundColor: '#1A1A2E',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#0F0F1A',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabActive: { backgroundColor: '#6C63FF' },
  tabText: { color: '#6B7280', fontWeight: '600', fontSize: 14 },
  tabTextActive: { color: '#FFFFFF' },
  cardTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginBottom: 6 },
  cardSubtitle: { color: '#6B7280', fontSize: 13, marginBottom: 24 },
  submitBtn: { marginTop: 8 },
  demoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(108,99,255,0.1)',
    borderRadius: 10,
    padding: 12,
    marginTop: 16,
    gap: 8,
  },
  demoText: { color: '#9CA3AF', fontSize: 12, flex: 1, lineHeight: 18 },
});

export default LoginScreen;
