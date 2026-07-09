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

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!username.trim()) e.username = "Username wajib diisi";
    if (!password) e.password = "Password wajib diisi";
    else if (password.length < 4) e.password = "Password minimal 4 karakter";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;
    setLoading(true);
    try {
      await login(username.trim(), password);
      // Navigasi ke Main ditangani otomatis oleh RootNavigator
      // karena `isLoggedIn` berubah menjadi true.
    } catch (err) {
      Alert.alert("Login gagal", err.message || "Periksa kembali username/password Anda.");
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
        <View style={styles.header}>
          <Text style={styles.logo}>🛒</Text>
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>
            Jual-beli barang bekas mahasiswa jadi lebih mudah
          </Text>
        </View>

        <InputField
          label="Username"
          value={username}
          onChangeText={setUsername}
          placeholder="cth: emilys"
          error={errors.username}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan password"
          secureTextEntry
          error={errors.password}
        />

        <AppButton title="Masuk" onPress={handleLogin} loading={loading} style={styles.mt} />

        <AppButton
          title="Belum punya akun? Daftar"
          variant="outline"
          onPress={() => navigation.navigate("Register")}
          style={styles.mt}
        />

        <Text style={styles.hint}>
          Demo akun DummyJSON: username "emilys" / password "emilyspass"
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#fff" },
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: { fontSize: 48, marginBottom: 8 },
  title: { fontSize: 26, fontWeight: "700", color: "#111827" },
  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 6,
    paddingHorizontal: 20,
  },
  mt: { marginTop: 10 },
  hint: {
    marginTop: 18,
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },
});
