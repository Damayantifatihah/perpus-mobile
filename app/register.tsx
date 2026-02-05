import React, { useState } from "react";
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    classAndMajor: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = () => {
    // Validasi bisa ditambahkan di sini
    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak cocok!");
      return;
    }
    // Proses registrasi
    router.push("/login");
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name="account-plus" size={60} color="#083A6F" />
          </View>
          <Text style={styles.title}>Daftar Akun</Text>
          <Text style={styles.subtitle}>Starbhak Library</Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          <TextInput
            label="Nama Lengkap"
            value={formData.fullName}
            onChangeText={(text) => handleInputChange("fullName", text)}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            left={<TextInput.Icon icon="account-outline" />}
          />

          <TextInput
            label="E-mail"
            value={formData.email}
            onChangeText={(text) => handleInputChange("email", text)}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email-outline" />}
          />

          <TextInput
            label="Kelas & Jurusan"
            value={formData.classAndMajor}
            onChangeText={(text) => handleInputChange("classAndMajor", text)}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            placeholder="Contoh: XII RPL 1"
            left={<TextInput.Icon icon="school-outline" />}
          />

          <TextInput
            label="No. Telepon"
            value={formData.phone}
            onChangeText={(text) => handleInputChange("phone", text)}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            keyboardType="phone-pad"
            placeholder="08xxxxxxxxxx"
            left={<TextInput.Icon icon="phone-outline" />}
          />

          <TextInput
            label="Password"
            value={formData.password}
            onChangeText={(text) => handleInputChange("password", text)}
            secureTextEntry={!showPassword}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            left={<TextInput.Icon icon="lock-outline" />}
            right={
              <TextInput.Icon 
                icon={showPassword ? "eye-off-outline" : "eye-outline"} 
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />

          <TextInput
            label="Konfirmasi Password"
            value={formData.confirmPassword}
            onChangeText={(text) => handleInputChange("confirmPassword", text)}
            secureTextEntry={!showConfirmPassword}
            mode="outlined"
            style={styles.input}
            outlineColor="#E0E0E0"
            activeOutlineColor="#083A6F"
            left={<TextInput.Icon icon="lock-check-outline" />}
            right={
              <TextInput.Icon 
                icon={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
          />

          <Button
            mode="contained"
            onPress={handleRegister}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Daftar
          </Button>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Sudah punya akun?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.link}>Masuk di sini</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FD",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E8F1F8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#083A6F",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    color: "#083A6F",
    fontWeight: "bold",
    fontSize: 28,
    marginBottom: 8,
  },
  subtitle: {
    color: "#5A7A9B",
    fontSize: 16,
    fontWeight: "500",
  },
  formContainer: {
    width: "100%",
  },
  input: {
    width: "100%",
    marginBottom: 16,
    backgroundColor: "white",
  },
  button: {
    width: "100%",
    backgroundColor: "#083A6F",
    borderRadius: 8,
    marginTop: 8,
    shadowColor: "#083A6F",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "bold",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  loginText: {
    color: "#5A7A9B",
    fontSize: 15,
  },
  link: {
    color: "#083A6F",
    fontWeight: "bold",
    fontSize: 15,
  },
});