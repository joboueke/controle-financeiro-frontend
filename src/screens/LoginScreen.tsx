import { View, Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";

import { useRouter } from "expo-router";

import Input from "../components/Input";
import Button from "../components/Button";

import api from "../services/api";

export default function LoginScreen() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    console.log("CLICOU LOGIN");

    try {

      const response = await api.post("/api/usuario/login", {
        email,
        senha,
      });

      console.log(response.data);

      router.push("/home" as any);

    } catch (error) {

      Alert.alert("Erro", "Email ou senha inválidos");

    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <Input
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button
        title="Entrar"
        onPress={handleLogin}
      />

      <Text
        style={styles.link}
        onPress={() => router.push("/register" as any)}
      >
        Criar conta
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  link: {
    marginTop: 15,
    color: "#4A6CF7",
    textAlign: "center",
  },

});