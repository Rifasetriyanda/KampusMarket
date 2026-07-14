import { useState, useEffect, useCallback } from 'react';

const BASE_URL = 'https://dummyjson.com';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/products?limit=0`);
      if (!res.ok) throw new Error('Gagal memuat produk');
      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/products/categories`);
      if (!res.ok) return;
      const data = await res.json();
      const names = data.map((c) => (typeof c === 'string' ? c : c.name));
      setCategories(['Semua', ...names]);
    } catch {
      setCategories(['Semua']);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  return { products, categories, loading, error, refetch: fetchProducts };
};

export const useProductDetail = (productId) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!productId) return;
    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/products/${productId}`);
        if (!res.ok) throw new Error('Gagal memuat detail produk');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [productId]);

  return { product, loading, error };
};
