import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingState from '../components/LoadingState';
import Button from '../components/Button';
import { useProductDetail } from '../hooks/useProducts';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

const DetailScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const { product, loading, error } = useProductDetail(productId);
  const { addToCart, toggleWishlist, isWishlisted } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const wishlisted = product ? isWishlisted(product.id) : false;

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discountedPrice = product
    ? product.price * (1 - product.discountPercentage / 100)
    : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <LoadingState loading={loading} error={error}>
        {product && (
          <>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Image Section */}
              <View style={styles.imageSection}>
                <Image
                  source={{ uri: product.images?.[selectedImage] || product.thumbnail }}
                  style={styles.mainImage}
                  resizeMode="contain"
                />
                {/* Back Button */}
                <TouchableOpacity
                  style={styles.backBtn}
                  onPress={() => navigation.goBack()}
                >
                  <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
                </TouchableOpacity>
                {/* Wishlist Button */}
                <TouchableOpacity
                  style={styles.wishBtn}
                  onPress={() => toggleWishlist(product)}
                >
                  <Ionicons
                    name={wishlisted ? 'heart' : 'heart-outline'}
                    size={20}
                    color={wishlisted ? '#FF4757' : '#FFFFFF'}
                  />
                </TouchableOpacity>
              </View>

              {/* Image Thumbnails */}
              {product.images?.length > 1 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.thumbContainer}
                >
                  {product.images.map((img, idx) => (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => setSelectedImage(idx)}
                      style={[styles.thumb, selectedImage === idx && styles.thumbActive]}
                    >
                      <Image source={{ uri: img }} style={styles.thumbImg} resizeMode="cover" />
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              {/* Product Info */}
              <View style={styles.infoContainer}>
                <View style={styles.categoryRow}>
                  <Text style={styles.categoryTag}>{product.category}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color="#FBBF24" />
                    <Text style={styles.ratingText}>{product.rating?.toFixed(1)}</Text>
                    <Text style={styles.reviewCount}>({product.reviews?.length || 0} ulasan)</Text>
                  </View>
                </View>

                <Text style={styles.productTitle}>{product.title}</Text>
                {product.brand && (
                  <Text style={styles.brandText}>by {product.brand}</Text>
                )}

                {/* Price */}
                <View style={styles.priceContainer}>
                  <Text style={styles.discountedPrice}>${discountedPrice.toFixed(2)}</Text>
                  {product.discountPercentage > 0 && (
                    <>
                      <Text style={styles.originalPrice}>${product.price}</Text>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>
                          -{Math.round(product.discountPercentage)}%
                        </Text>
                      </View>
                    </>
                  )}
                </View>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Ionicons name="cube-outline" size={18} color="#6C63FF" />
                    <Text style={styles.statLabel}>Stok</Text>
                    <Text style={styles.statValue}>{product.stock}</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Ionicons name="trending-up-outline" size={18} color="#6C63FF" />
                    <Text style={styles.statLabel}>Terjual</Text>
                    <Text style={styles.statValue}>{product.minimumOrderQuantity || 1}+</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Ionicons name="shield-checkmark-outline" size={18} color="#6C63FF" />
                    <Text style={styles.statLabel}>Garansi</Text>
                    <Text style={styles.statValue}>{product.warrantyInformation || 'N/A'}</Text>
                  </View>
                </View>

                {/* Description */}
                <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
                <Text style={styles.description}>{product.description}</Text>

                {/* Tags */}
                {product.tags?.length > 0 && (
                  <>
                    <Text style={styles.sectionTitle}>Tags</Text>
                    <View style={styles.tagsRow}>
                      {product.tags.map((tag, idx) => (
                        <View key={idx} style={styles.tag}>
                          <Text style={styles.tagText}>#{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}

                {/* Reviews */}
                {product.reviews?.length > 0 && (
                  <>
                    <Text style={styles.sectionTitle}>Ulasan Pembeli</Text>
                    {product.reviews.slice(0, 3).map((review, idx) => (
                      <View key={idx} style={styles.reviewCard}>
                        <View style={styles.reviewHeader}>
                          <View style={styles.reviewAvatar}>
                            <Text style={styles.reviewAvatarText}>
                              {review.reviewerName?.charAt(0).toUpperCase()}
                            </Text>
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                            <View style={styles.reviewStars}>
                              {[...Array(5)].map((_, i) => (
                                <Ionicons
                                  key={i}
                                  name={i < review.rating ? 'star' : 'star-outline'}
                                  size={11}
                                  color="#FBBF24"
                                />
                              ))}
                            </View>
                          </View>
                          <Text style={styles.reviewDate}>
                            {new Date(review.date).toLocaleDateString('id-ID')}
                          </Text>
                        </View>
                        <Text style={styles.reviewComment}>{review.comment}</Text>
                      </View>
                    ))}
                  </>
                )}

                <View style={{ height: 120 }} />
              </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
              <Button
                title={wishlisted ? 'Di Wishlist' : 'Tambah Wishlist'}
                variant={wishlisted ? 'ghost' : 'secondary'}
                onPress={() => toggleWishlist(product)}
                style={styles.wishlistBtn}
              />
              <Button
                title={addedToCart ? '✓ Ditambahkan!' : 'Tambah ke Keranjang'}
                onPress={handleAddToCart}
                style={styles.cartBtn}
                variant={addedToCart ? 'ghost' : 'primary'}
              />
            </SafeAreaView>
          </>
        )}
      </LoadingState>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  imageSection: {
    width: width,
    height: 280,
    backgroundColor: '#1A1A2E',
    position: 'relative',
  },
  mainImage: { width: '100%', height: '100%' },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 16,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 12,
    padding: 10,
  },
  wishBtn: {
    position: 'absolute',
    top: 50,
    right: 16,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 12,
    padding: 10,
  },
  thumbContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#0F0F1A',
    gap: 8,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    marginRight: 8,
  },
  thumbActive: { borderColor: '#6C63FF' },
  thumbImg: { width: '100%', height: '100%' },
  infoContainer: { padding: 20 },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  categoryTag: {
    color: '#6C63FF',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    backgroundColor: 'rgba(108,99,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { color: '#FBBF24', fontWeight: '700', fontSize: 14 },
  reviewCount: { color: '#6B7280', fontSize: 12 },
  productTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', lineHeight: 30 },
  brandText: { color: '#9CA3AF', fontSize: 13, marginTop: 4, marginBottom: 16 },
  priceContainer: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  discountedPrice: { color: '#6C63FF', fontSize: 28, fontWeight: '900' },
  originalPrice: { color: '#6B7280', fontSize: 16, textDecorationLine: 'line-through' },
  discountBadge: { backgroundColor: '#FF4757', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  discountText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2D2D45',
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statDivider: { width: 1, backgroundColor: '#2D2D45' },
  statLabel: { color: '#6B7280', fontSize: 11 },
  statValue: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', textAlign: 'center' },
  sectionTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', marginBottom: 12 },
  description: { color: '#9CA3AF', fontSize: 14, lineHeight: 22, marginBottom: 24 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  tag: { backgroundColor: '#1A1A2E', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: '#2D2D45' },
  tagText: { color: '#6C63FF', fontSize: 12 },
  reviewCard: { backgroundColor: '#1A1A2E', borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#2D2D45' },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#6C63FF', alignItems: 'center', justifyContent: 'center' },
  reviewAvatarText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  reviewerName: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  reviewStars: { flexDirection: 'row', marginTop: 2 },
  reviewDate: { color: '#6B7280', fontSize: 11 },
  reviewComment: { color: '#9CA3AF', fontSize: 13, lineHeight: 20 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: '#0F0F1A',
    borderTopWidth: 1,
    borderTopColor: '#1A1A2E',
  },
  wishlistBtn: { flex: 1 },
  cartBtn: { flex: 1.6 },
});

export default DetailScreen;
