import React from "react";
import { View, Text, Image, StyleSheet, SafeAreaView, Alert } from "react-native";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { count } = useCart();

  function handleLogout() {
    Alert.alert("Keluar", "Yakin ingin keluar dari akun ini?", [
      { text: "Batal", style: "cancel" },
      { text: "Keluar", style: "destructive", onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Image
          source={{ uri: user?.image || "https://dummyjson.com/icon/1.png" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.name || "Pengguna"}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{count}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>@{user?.username}</Text>
          <Text style={styles.statLabel}>Username</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <AppButton title="Keluar" variant="danger" onPress={handleLogout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  header: { alignItems: "center", paddingTop: 40, paddingBottom: 20 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#F3F4F6" },
  name: { fontSize: 18, fontWeight: "700", color: "#111827", marginTop: 12 },
  email: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    paddingHorizontal: 20,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 6,
  },
  statValue: { fontSize: 16, fontWeight: "700", color: "#4F46E5" },
  statLabel: { fontSize: 12, color: "#6B7280", marginTop: 4 },
  footer: { marginTop: "auto", padding: 20 },
});
