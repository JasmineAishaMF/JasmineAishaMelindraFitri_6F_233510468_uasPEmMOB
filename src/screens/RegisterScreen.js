import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import InputField from "../components/InputField";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Nama wajib diisi";
    else if (name.trim().length < 3) e.name = "Nama minimal 3 karakter";

    if (!email.trim()) e.email = "Email wajib diisi";
    else if (!EMAIL_REGEX.test(email.trim())) e.email = "Format email tidak valid";

    if (!password) e.password = "Password wajib diisi";
    else if (password.length < 6) e.password = "Password minimal 6 karakter";

    if (confirmPassword !== password) e.confirmPassword = "Konfirmasi password tidak cocok";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleRegister() {
    if (!validate()) return;
    setLoading(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      Alert.alert("Berhasil", "Akun berhasil dibuat. Silakan login.", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ]);
    } catch (err) {
      Alert.alert("Registrasi gagal", err.message || "Terjadi kesalahan, coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Buat Akun Baru</Text>
        <Text style={styles.subtitle}>Daftar untuk mulai jual-beli di KampusMarket</Text>

        <InputField
          label="Nama Lengkap"
          value={name}
          onChangeText={setName}
          placeholder="Nama Anda"
          autoCapitalize="words"
          error={errors.name}
          style={styles.mt}
        />
        <InputField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="nama@email.com"
          keyboardType="email-address"
          error={errors.email}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Minimal 6 karakter"
          secureTextEntry
          error={errors.password}
        />
        <InputField
          label="Konfirmasi Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Ulangi password"
          secureTextEntry
          error={errors.confirmPassword}
        />

        <AppButton title="Daftar" onPress={handleRegister} loading={loading} style={styles.mt} />
        <AppButton
          title="Sudah punya akun? Masuk"
          variant="outline"
          onPress={() => navigation.navigate("Login")}
          style={styles.mt}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#fff" },
  container: { flexGrow: 1, padding: 24, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: "700", color: "#111827" },
  subtitle: { fontSize: 13, color: "#6B7280", marginTop: 6, marginBottom: 10 },
  mt: { marginTop: 10 },
});
