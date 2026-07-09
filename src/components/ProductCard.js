import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

// Kartu produk reusable, dipakai di Katalog (grid) dan bisa dipakai ulang
// di halaman lain (mis. Wishlist) karena hanya menerima `product` + `onPress`.
export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <Image
        source={{ uri: product.thumbnail || product.images?.[0] }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.footerRow}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>★ {product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexBasis: "48%",
    maxWidth: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 120,
    backgroundColor: "#F3F4F6",
  },
  body: {
    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    minHeight: 34,
  },
  category: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
    textTransform: "capitalize",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4F46E5",
  },
  ratingBadge: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 11,
    color: "#92400E",
    fontWeight: "600",
  },
});
