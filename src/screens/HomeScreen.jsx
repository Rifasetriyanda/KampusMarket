import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import LoadingState from '../components/LoadingState';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { products, categories, loading, error, refetch } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'Semua') {
      result = result.filter(
        (p) =>
          p.category?.toLowerCase() === selectedCategory.toLowerCase() ||
          p.tags?.includes(selectedCategory.toLowerCase())
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      );
    }

    return result;
  }, [products, search, selectedCategory]);

  const handleProductPress = useCallback(
    (product) => {
      navigation.navigate('Detail', { productId: product.id });
    },
    [navigation]
  );

  const renderProduct = useCallback(
    ({ item }) => <ProductCard product={item} onPress={() => handleProductPress(item)} />,
    [handleProductPress]
  );

  const keyExtractor = useCallback((item) => String(item.id), []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Halo, {user?.name?.split(' ')[0]} 👋</Text>
          <Text style={styles.subtitle}>Temukan barang terbaik hari ini</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={22} color="#9CA3AF" />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari produk, merek, kategori..."
          placeholderTextColor="#4B5563"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>

      {/* Stats Bar */}
      {!loading && !error && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            {filteredProducts.length} produk ditemukan
            {selectedCategory !== 'Semua' ? ` di "${selectedCategory}"` : ''}
          </Text>
        </View>
      )}

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((cat) => (
          <CategoryChip
            key={cat}
            label={cat}
            selected={selectedCategory === cat}
            onPress={() => setSelectedCategory(cat)}
          />
        ))}
      </ScrollView>

      {/* Products List */}
      <LoadingState loading={loading} error={error} onRetry={refetch}>
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={keyExtractor}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.columnWrapper}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search-outline" size={60} color="#2D2D45" />
              <Text style={styles.emptyTitle}>Produk Tidak Ditemukan</Text>
              <Text style={styles.emptySubtitle}>Coba ubah kata kunci atau kategori pencarian</Text>
              <TouchableOpacity
                style={styles.clearBtn}
                onPress={() => { setSearch(''); setSelectedCategory('Semua'); }}
              >
                <Text style={styles.clearBtnText}>Reset Filter</Text>
              </TouchableOpacity>
            </View>
          }
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews
        />
      </LoadingState>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  greeting: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  subtitle: { color: '#6B7280', fontSize: 13, marginTop: 2 },
  notifBtn: { position: 'relative', padding: 8 },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4757',
    borderWidth: 1.5,
    borderColor: '#0F0F1A',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 14,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: '#2D2D45',
    marginBottom: 12,
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 13,
  },
  statsBar: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  statsText: { color: '#6B7280', fontSize: 12 },
  categoryScroll: { maxHeight: 44, marginBottom: 12 },
  categoryContent: { paddingHorizontal: 20, alignItems: 'center' },
  listContent: { paddingHorizontal: 14, paddingBottom: 100 },
  columnWrapper: { justifyContent: 'space-between' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, marginTop: 60 },
  emptyTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { color: '#6B7280', fontSize: 13, textAlign: 'center', marginTop: 8 },
  clearBtn: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#6C63FF',
    borderRadius: 12,
  },
  clearBtnText: { color: '#fff', fontWeight: '700' },
});

export default HomeScreen;
