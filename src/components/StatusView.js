import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import AppButton from "./AppButton";

// Komponen reusable untuk menampilkan status jaringan:
// loading, error (dengan tombol coba lagi), atau kosong.
export default function StatusView({ type = "loading", message, onRetry }) {
  if (type === "loading") {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={styles.text}>{message || "Sedang memuat data..."}</Text>
      </View>
    );
  }

  if (type === "error") {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.text}>{message || "Gagal memuat data."}</Text>
        {onRetry ? (
          <AppButton title="Coba Lagi" onPress={onRetry} style={styles.retryBtn} />
        ) : null}
      </View>
    );
  }

  // empty
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <Text style={styles.text}>{message || "Tidak ada data ditemukan."}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  text: {
    marginTop: 10,
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  icon: {
    fontSize: 32,
  },
  retryBtn: {
    marginTop: 16,
    width: 160,
  },
});
