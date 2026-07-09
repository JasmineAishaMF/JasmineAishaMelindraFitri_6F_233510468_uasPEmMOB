import React from "react";
import { View, Text, FlatList, StyleSheet, SafeAreaView, Image, TouchableOpacity } from "react-native";
import StatusView from "../components/StatusView";
import AppButton from "../components/AppButton";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const { items, removeItem, clear } = useCart();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>{items.length} produk disimpan</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <StatusView type="empty" message="Belum ada produk di wishlist. Tambahkan dari halaman detail produk." />
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
              <Text style={styles.removeText}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <AppButton title="Kosongkan Wishlist" variant="outline" onPress={clear} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { padding: 20, paddingBottom: 8 },
  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  listContent: { padding: 20, flexGrow: 1 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: "#F3F4F6" },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 13, fontWeight: "600", color: "#111827" },
  price: { fontSize: 13, color: "#4F46E5", fontWeight: "700", marginTop: 4 },
  removeBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  removeText: { color: "#DC2626", fontSize: 12, fontWeight: "600" },
  footer: { padding: 20, paddingTop: 0 },
});
