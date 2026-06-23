import { useRouter } from "expo-router";
import { editarTransacao } from "../services/transacaoService";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

export default function EditarTransacaoScreen() {

  const {
  id,
  descricao,
  valor,
  tipo,
  dataTransacao,
  usuarioId,
  categoriaId,
  status,
} = useLocalSearchParams();

const router = useRouter();

  const [novaDescricao, setNovaDescricao] =
    useState(String(descricao));

  const [novoValor, setNovoValor] =
    useState(String(valor));


    async function handleSalvar() {

  try {

    const transacaoAtualizada = {

      id: Number(id),

      usuario: {
        id: Number(usuarioId),
      },

      categoria: {
        id: Number(categoriaId),
      },

      descricao: novaDescricao,

      valor: Number(novoValor),

      dataTransacao,

      tipo,

      status,
    };

    await editarTransacao(transacaoAtualizada);

    alert("Transação atualizada!");

    router.push("/home");

  } catch (error) {

    console.log(error);

    alert("Erro ao atualizar transação");

  }
}
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Editar Transação
      </Text>

      <Text>Descrição</Text>

      <TextInput
        style={styles.input}
        value={novaDescricao}
        onChangeText={setNovaDescricao}
      />

      <Text>Valor</Text>

      <TextInput
        style={styles.input}
        value={novoValor}
        onChangeText={setNovoValor}
        keyboardType="numeric"
      />

      <Text>Tipo: {tipo}</Text>

      <Text>Data: {dataTransacao}</Text>

      <TouchableOpacity
  style={styles.botao}
  onPress={handleSalvar}
>
        <Text style={styles.botaoTexto}>
          Salvar Alterações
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
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#4A6CF7",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
});