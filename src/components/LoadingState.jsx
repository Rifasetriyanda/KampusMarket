import React from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const LoadingState = ({ loading, error, onRetry, children }) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Sedang memuat data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons name="cloud-offline-outline" size={64} color="#FF4757" />
        <Text style={styles.errorTitle}>Oops! Terjadi Kesalahan</Text>
        <Text style={styles.errorMsg}>{error}</Text>
        {onRetry && (
          <TouchableOpacity style={styles.retryBtn} onPress={onRetry} activeOpacity={0.8}>
            <Ionicons name="refresh" size={16} color="#fff" />
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return children;
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#0F0F1A',
  },
  loadingText: { color: '#9CA3AF', marginTop: 16, fontSize: 15 },
  errorTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginTop: 16 },
  errorMsg: { color: '#9CA3AF', fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C63FF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 24,
    gap: 8,
  },
  retryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});

export default LoadingState;
