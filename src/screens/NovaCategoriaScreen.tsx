import React, { useState } from "react";
import { adicionarCategoria } from "../services/categoriaService";
import { useRouter } from "expo-router";
import {  View,  Text,  TextInput,  TouchableOpacity,  StyleSheet,} from "react-native";

export default function NovaCategoriaScreen() {
    const router = useRouter();
  const [nome, setNome] = useState("");

  async function salvarCategoria() {

  try {

    const novaCategoria = {
      nome,
    };

    await adicionarCategoria(
      novaCategoria
    );

    alert(
      "Categoria cadastrada!"
    );

    router.push("/categorias");

  } catch (error) {

    console.log(error);

    alert(
      "Erro ao cadastrar categoria"
    );

  }

}
  return (
    <View style={styles.container}>
      <TouchableOpacity
  onPress={() => router.back()}
>
  <Text style={styles.textoVoltar}>
    ← Voltar
  </Text>
</TouchableOpacity>

      <Text style={styles.titulo}>
        Nova Categoria
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome da categoria"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity
  style={styles.botao}
  onPress={salvarCategoria}
>
        <Text style={styles.botaoTexto}>
          Salvar Categoria
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },

  botao: {
    backgroundColor: "#4A6CF7",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
  textoVoltar: {
  color: "#2563EB",
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 15,
},

});