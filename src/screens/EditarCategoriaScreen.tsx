import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useRouter } from "expo-router";

import {
  editarCategoria,
} from "../services/categoriaService";
import {
  useLocalSearchParams,
} from "expo-router";

export default function EditarCategoriaScreen() {

  const {
    id,
    nome,
  } = useLocalSearchParams();

  const [novoNome, setNovoNome] =
    useState(String(nome));
    const router = useRouter();

    async function handleSalvar() {

  try {

    const categoriaAtualizada = {

      id: Number(id),

      nome: novoNome,

    };

    await editarCategoria(
      categoriaAtualizada
    );

    alert(
      "Categoria atualizada!"
    );

    router.push("/categorias");

  } catch (error) {

    console.log(error);

    alert(
      "Erro ao atualizar categoria"
    );

  }

}
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Editar Categoria
      </Text>

      <TextInput
        style={styles.input}
        value={novoNome}
        onChangeText={setNovoNome}
      />

      <TouchableOpacity
  style={styles.botao}
  onPress={handleSalvar}
>
        <Text style={styles.botaoTexto}>
          Salvar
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

});