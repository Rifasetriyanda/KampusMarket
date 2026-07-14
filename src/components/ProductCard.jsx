import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, onPress }) => {
  const { toggleWishlist, isWishlisted } = useAuth();
  const wishlisted = isWishlisted(product.id);

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
        {product.discountPercentage > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>-{Math.round(product.discountPercentage)}%</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.wishBtn}
          onPress={() => toggleWishlist(product)}
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
        >
          <Ionicons
            name={wishlisted ? 'heart' : 'heart-outline'}
            size={18}
            color={wishlisted ? '#FF4757' : '#9CA3AF'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand || product.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={11} color="#FBBF24" />
          <Text style={styles.rating}>{product.rating?.toFixed(1)}</Text>
          <Text style={styles.stock}> · Stok {product.stock}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${discountedPrice.toFixed(0)}</Text>
          {product.discountPercentage > 0 && (
            <Text style={styles.originalPrice}>${product.price}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    margin: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  imageWrapper: {
    position: 'relative',
    height: 140,
    backgroundColor: '#252540',
  },
  image: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF4757',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  wishBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(15,15,26,0.7)',
    borderRadius: 20,
    padding: 6,
  },
  info: { padding: 10 },
  brand: { color: '#6C63FF', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { color: '#E5E7EB', fontSize: 13, fontWeight: '600', marginTop: 3, lineHeight: 18 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  rating: { color: '#FBBF24', fontSize: 11, fontWeight: '600', marginLeft: 3 },
  stock: { color: '#6B7280', fontSize: 11 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 6 },
  price: { color: '#6C63FF', fontSize: 15, fontWeight: '800' },
  originalPrice: { color: '#6B7280', fontSize: 12, textDecorationLine: 'line-through' },
});

export default ProductCard;
