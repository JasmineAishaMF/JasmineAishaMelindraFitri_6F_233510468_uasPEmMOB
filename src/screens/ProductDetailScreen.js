import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
} from "react-native";
import AppButton from "../components/AppButton";
import StatusView from "../components/StatusView";
import { fetchProductById } from "../api/products";
import { useCart } from "../context/CartContext";

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const { width } = useWindowDimensions();
  const { addItem, isInCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let mounted = true;
    setStatus("loading");
    fetchProductById(productId)
      .then((data) => {
        if (!mounted) return;
        setProduct(data);
        setStatus("success");
      })
      .catch(() => {
        if (mounted) setStatus("error");
      });
    return () => {
      mounted = false;
    };
  }, [productId]);

  if (status === "loading") {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusView type="loading" message="Memuat detail produk..." />
      </SafeAreaView>
    );
  }

  if (status === "error" || !product) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusView
          type="error"
          message="Gagal memuat detail produk."
          onRetry={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  const alreadyAdded = isInCart(product.id);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={{ uri: product.thumbnail || product.images?.[0] }}
          style={[styles.image, { height: width * 0.75 }]}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.row}>
            <Text style={styles.price}>${product.price}</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>★ {product.rating}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Stok</Text>
            <Text style={styles.infoValue}>{product.stock} unit</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Brand</Text>
            <Text style={styles.infoValue}>{product.brand || "-"}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <AppButton
          title={alreadyAdded ? "Sudah di Wishlist" : "Tambah ke Wishlist"}
          onPress={() => addItem(product)}
          disabled={alreadyAdded}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingBottom: 20 },
  image: { width: "100%", backgroundColor: "#F3F4F6" },
  content: { padding: 20 },
  category: {
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: { fontSize: 20, fontWeight: "700", color: "#111827", marginTop: 4 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  price: { fontSize: 22, fontWeight: "700", color: "#111827" },
  ratingBadge: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: { fontSize: 13, color: "#92400E", fontWeight: "600" },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginTop: 20,
    marginBottom: 6,
  },
  description: { fontSize: 13, lineHeight: 20, color: "#4B5563" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    marginTop: 4,
  },
  infoLabel: { fontSize: 13, color: "#6B7280" },
  infoValue: { fontSize: 13, color: "#111827", fontWeight: "600" },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
});
