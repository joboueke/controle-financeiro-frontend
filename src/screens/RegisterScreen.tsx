import { View, Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";

import { useRouter } from "expo-router";

import Input from "../components/Input";
import Button from "../components/Button";

import api from "../services/api";

export default function RegisterScreen() {

  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleRegister() {
    console.log("CLICOU CADASTRAR");
    try {

      await api.post("/api/usuario/adicionarUsuario", {

        nome,
        email,
        senha,
        status: 1,

      });

      Alert.alert(
        "Sucesso",
        "Usuário cadastrado com sucesso!"
      );

      router.push("/" as any);

    } catch (error) {
      console.log("ERRO COMPLETO:");
      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível cadastrar usuário"
      );

    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Criar Conta
      </Text>

      <Input
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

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
        title="Cadastrar"
        onPress={handleRegister}
      />

      <Text
        style={styles.link}
        onPress={() => router.push("/" as any)}
      >
        Voltar para login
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