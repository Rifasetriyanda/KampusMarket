import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const CartItem = ({ item, onRemove, navigation }) => {
  const discountedPrice = item.price * (1 - item.discountPercentage / 100);
  return (
    <TouchableOpacity
      style={styles.cartItem}
      onPress={() => navigation.navigate('Detail', { productId: item.id })}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.itemImage} resizeMode="cover" />
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
        <View style={styles.itemPriceRow}>
          <Text style={styles.itemPrice}>${(discountedPrice * item.qty).toFixed(2)}</Text>
          <Text style={styles.itemQty}>x{item.qty}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => onRemove(item.id)} style={styles.removeBtn}>
        <Ionicons name="trash-outline" size={18} color="#FF4757" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const WishlistItem = ({ item, navigation }) => (
  <TouchableOpacity
    style={styles.wishItem}
    onPress={() => navigation.navigate('Detail', { productId: item.id })}
    activeOpacity={0.85}
  >
    <Image source={{ uri: item.thumbnail }} style={styles.wishImage} resizeMode="cover" />
    <Text style={styles.wishTitle} numberOfLines={2}>{item.title}</Text>
    <Text style={styles.wishPrice}>${item.price}</Text>
  </TouchableOpacity>
);

const CartScreen = ({ navigation }) => {
  const { cart, wishlist, removeFromCart, toggleWishlist } = useAuth();

  const total = cart.reduce((sum, item) => {
    const discounted = item.price * (1 - item.discountPercentage / 100);
    return sum + discounted * item.qty;
  }, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Keranjang & Wishlist</Text>
      </View>

      <FlatList
        showsVerticalScrollIndicator={false}
        data={[]}
        renderItem={null}
        ListHeaderComponent={
          <>
            {/* Cart Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="cart-outline" size={20} color="#6C63FF" />
                <Text style={styles.sectionTitle}>Keranjang Belanja</Text>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{cart.length}</Text>
                </View>
              </View>

              {cart.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="cart-outline" size={48} color="#2D2D45" />
                  <Text style={styles.emptyText}>Keranjang kosong</Text>
                  <Text style={styles.emptySubtext}>Mulai belanja sekarang!</Text>
                  <Button
                    title="Mulai Belanja"
                    size="sm"
                    style={{ marginTop: 16 }}
                    onPress={() => navigation.navigate('Home')}
                  />
                </View>
              ) : (
                <>
                  {cart.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onRemove={removeFromCart}
                      navigation={navigation}
                    />
                  ))}
                  {/* Total */}
                  <View style={styles.totalBox}>
                    <Text style={styles.totalLabel}>Total Belanja</Text>
                    <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
                  </View>
                  <Button
                    title={`Checkout - $${total.toFixed(2)}`}
                    onPress={() => {}}
                    size="lg"
                    style={styles.checkoutBtn}
                  />
                </>
              )}
            </View>

            {/* Wishlist Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="heart-outline" size={20} color="#FF4757" />
                <Text style={styles.sectionTitle}>Wishlist</Text>
                <View style={[styles.countBadge, { backgroundColor: 'rgba(255,71,87,0.15)' }]}>
                  <Text style={[styles.countText, { color: '#FF4757' }]}>{wishlist.length}</Text>
                </View>
              </View>

              {wishlist.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="heart-outline" size={48} color="#2D2D45" />
                  <Text style={styles.emptyText}>Belum ada wishlist</Text>
                  <Text style={styles.emptySubtext}>Simpan produk favorit kamu di sini</Text>
                </View>
              ) : (
                <FlatList
                  data={wishlist}
                  keyExtractor={(item) => String(item.id)}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: 8 }}
                  renderItem={({ item }) => (
                    <WishlistItem item={item} navigation={navigation} />
                  )}
                />
              )}
            </View>

            <View style={{ height: 100 }} />
          </>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
  sectionTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', flex: 1 },
  countBadge: {
    backgroundColor: 'rgba(108,99,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countText: { color: '#6C63FF', fontWeight: '700', fontSize: 13 },
  emptyBox: { alignItems: 'center', paddingVertical: 24 },
  emptyText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15, marginTop: 12 },
  emptySubtext: { color: '#6B7280', fontSize: 13, marginTop: 4 },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F0F1A',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  itemImage: { width: 70, height: 70, borderRadius: 10 },
  itemInfo: { flex: 1 },
  itemTitle: { color: '#E5E7EB', fontSize: 13, fontWeight: '600', lineHeight: 18 },
  itemCategory: { color: '#6C63FF', fontSize: 11, fontWeight: '600', textTransform: 'uppercase', marginTop: 2 },
  itemPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  itemPrice: { color: '#6C63FF', fontWeight: '800', fontSize: 15 },
  itemQty: { color: '#9CA3AF', fontSize: 12 },
  removeBtn: { padding: 8 },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#2D2D45',
    paddingTop: 14,
    marginTop: 4,
    marginBottom: 14,
  },
  totalLabel: { color: '#9CA3AF', fontSize: 14, fontWeight: '600' },
  totalAmount: { color: '#FFFFFF', fontSize: 20, fontWeight: '900' },
  checkoutBtn: { borderRadius: 14 },
  wishItem: {
    width: 130,
    backgroundColor: '#0F0F1A',
    borderRadius: 14,
    padding: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  wishImage: { width: '100%', height: 90, borderRadius: 10, marginBottom: 8 },
  wishTitle: { color: '#E5E7EB', fontSize: 12, fontWeight: '600', lineHeight: 16 },
  wishPrice: { color: '#6C63FF', fontWeight: '800', fontSize: 14, marginTop: 6 },
});

export default CartScreen;
