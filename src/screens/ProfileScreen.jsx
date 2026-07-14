import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const MenuItem = ({ icon, label, onPress, danger = false }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.menuIcon, danger && styles.menuIconDanger]}>
      <Ionicons name={icon} size={18} color={danger ? '#FF4757' : '#6C63FF'} />
    </View>
    <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
    {!danger && <Ionicons name="chevron-forward" size={16} color="#4B5563" />}
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const { user, logout, cart, wishlist } = useAuth();

  const handleLogout = () => {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil Saya</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarBg}>
              <Ionicons name="person" size={40} color="#fff" />
            </View>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{cart.length}</Text>
              <Text style={styles.statLabel}>Keranjang</Text>
            </View>
            <View style={styles.statDiv} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{wishlist.length}</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </View>
            <View style={styles.statDiv} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>0</Text>
              <Text style={styles.statLabel}>Pesanan</Text>
            </View>
          </View>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons name="school-outline" size={18} color="#6C63FF" />
          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>KampusMarket Mahasiswa</Text>
            <Text style={styles.infoSub}>Marketplace barang bekas mahasiswa terpercaya</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Akun</Text>
          <MenuItem icon="person-outline" label="Edit Profil" onPress={() => {}} />
          <MenuItem icon="location-outline" label="Alamat Pengiriman" onPress={() => {}} />
          <MenuItem icon="card-outline" label="Metode Pembayaran" onPress={() => {}} />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Transaksi</Text>
          <MenuItem icon="bag-handle-outline" label="Pesanan Saya" onPress={() => {}} />
          <MenuItem icon="return-down-back-outline" label="Pengembalian" onPress={() => {}} />
          <MenuItem icon="star-outline" label="Ulasan Saya" onPress={() => {}} />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Lainnya</Text>
          <MenuItem icon="help-circle-outline" label="Bantuan & FAQ" onPress={() => {}} />
          <MenuItem icon="shield-outline" label="Privasi & Keamanan" onPress={() => {}} />
          <MenuItem icon="information-circle-outline" label="Tentang Aplikasi" onPress={() => {}} />
        </View>

        {/* Logout */}
        <View style={[styles.menuSection, { marginBottom: 0 }]}>
          <MenuItem icon="log-out-outline" label="Keluar dari Akun" onPress={handleLogout} danger />
        </View>

        {/* Version */}
        <Text style={styles.version}>KampusMarket v1.0.0 · UAS Pemob 2025</Text>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  profileCard: {
    marginHorizontal: 16,
    backgroundColor: '#1A1A2E',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D2D45',
    marginBottom: 16,
  },
  avatarWrapper: { position: 'relative', marginBottom: 16 },
  avatarBg: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#2D2D45',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10B981',
    borderWidth: 2.5,
    borderColor: '#1A1A2E',
  },
  userName: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  userEmail: { color: '#6B7280', fontSize: 14, marginTop: 4, marginBottom: 20 },
  statsRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statNum: { color: '#6C63FF', fontSize: 22, fontWeight: '900' },
  statLabel: { color: '#9CA3AF', fontSize: 12, marginTop: 2 },
  statDiv: { width: 1, backgroundColor: '#2D2D45' },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(108,99,255,0.08)',
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.2)',
  },
  infoTitle: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  infoSub: { color: '#9CA3AF', fontSize: 12, marginTop: 2 },
  menuSection: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: '#1A1A2E',
    borderRadius: 18,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  menuSectionTitle: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(108,99,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDanger: { backgroundColor: 'rgba(255,71,87,0.12)' },
  menuLabel: { flex: 1, color: '#E5E7EB', fontSize: 14, fontWeight: '500' },
  menuLabelDanger: { color: '#FF4757' },
  version: { color: '#374151', textAlign: 'center', fontSize: 12, marginTop: 20 },
});

export default ProfileScreen;
