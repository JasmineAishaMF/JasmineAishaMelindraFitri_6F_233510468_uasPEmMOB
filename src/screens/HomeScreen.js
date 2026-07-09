import React, { useEffect, useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import InputField from "../components/InputField";
import ProductCard from "../components/ProductCard";
import StatusView from "../components/StatusView";
import { fetchProducts, fetchCategories } from "../api/products";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("loading"); // loading | success | error

  const loadData = useCallback(async () => {
    setStatus("loading");
    try {
      const [productList, categoryList] = await Promise.all([
        fetchProducts({ limit: 100 }),
        fetchCategories(),
      ]);
      setProducts(productList);
      setCategories(["Semua", ...categoryList]);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Filter berjalan otomatis mengikuti kata kunci & kategori,
  // di-memoize supaya tidak menghitung ulang di setiap render yang tak perlu.
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery = p.title.toLowerCase().includes(query.trim().toLowerCase());
      const matchesCategory =
        selectedCategory === "Semua" || p.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [products, query, selectedCategory]);

  const renderCategoryChip = ({ item }) => {
    const active = item === selectedCategory;
    return (
      <TouchableOpacity
        style={[styles.chip, active && styles.chipActive]}
        onPress={() => setSelectedCategory(item)}
      >
        <Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>KampusMarket</Text>
        <Text style={styles.subtitle}>Katalog Produk</Text>
      </View>

      <View style={styles.searchWrap}>
        <InputField
          value={query}
          onChangeText={setQuery}
          placeholder="Cari produk..."
          style={styles.noMargin}
        />
      </View>

      {status === "success" && (
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={renderCategoryChip}
          contentContainerStyle={styles.chipList}
          style={styles.chipRow}
        />
      )}

      {status === "loading" && <StatusView type="loading" message="Memuat produk..." />}

      {status === "error" && (
        <StatusView
          type="error"
          message="Gagal mengambil data produk. Periksa koneksi internet Anda."
          onRetry={loadData}
        />
      )}

      {status === "success" && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
            />
          )}
          ListEmptyComponent={
            <StatusView type="empty" message="Produk tidak ditemukan." />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 4,
  },
  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  searchWrap: { paddingHorizontal: 20, marginTop: 8 },
  noMargin: { marginBottom: 0 },
  chipRow: { flexGrow: 0, marginTop: 12, marginBottom: 4 },
  chipList: { paddingHorizontal: 20, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  chipText: {
    fontSize: 12,
    color: "#374151",
    textTransform: "capitalize",
  },
  chipTextActive: { color: "#fff", fontWeight: "600" },
  columnWrapper: { justifyContent: "space-between", paddingHorizontal: 20 },
  listContent: { paddingTop: 14, paddingBottom: 24 },
});
