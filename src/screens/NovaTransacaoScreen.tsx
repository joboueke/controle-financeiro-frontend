import React, { useEffect, useState } from "react";
import {View,Text,TextInput,Button,StyleSheet, TouchableOpacity,} from "react-native";
import { useRouter } from "expo-router";
import { listarCategorias } from "../services/categoriaService";
import { adicionarTransacao } from "../services/transacaoService";

export default function NovaTransacaoScreen() {
  const router = useRouter();

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("DESPESA");

  const [categorias, setCategorias] = useState<any[]>([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<number>(1);

  useEffect(() => {
    carregarCategorias();
  }, []);

  async function carregarCategorias() {
    try {
      const dados = await listarCategorias();

      setCategorias(dados);

      if (dados.length > 0) {
        setCategoriaSelecionada(dados[0].id);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function salvarTransacao() {
    try {
      const novaTransacao = {
        usuario: {
          id: 1,
        },

        categoria: {
          id: categoriaSelecionada,
        },

        descricao,

        valor: Number(valor),

        dataTransacao: new Date()
          .toISOString()
          .split("T")[0],

        tipo,

        status: "ATIVA",
      };

      await adicionarTransacao(novaTransacao);

      alert("Transação cadastrada!");

      router.push("/home");
    } catch (error) {
      console.log(error);
      alert("Erro ao cadastrar transação");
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
        Nova Transação
      </Text>

      <TextInput
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        style={styles.input}
      />

      <TextInput
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>
        Categoria:
      </Text>

      {categorias.map((categoria) => (
        <Button
          key={categoria.id}
          title={categoria.nome}
          onPress={() =>
            setCategoriaSelecionada(categoria.id)
          }
        />
      ))}

      <Text style={styles.label}>
        Tipo:
      </Text>

      <Button
        title="Receita"
        onPress={() => setTipo("RECEITA")}
      />

      <Button
        title="Despesa"
        onPress={() => setTipo("DESPESA")}
      />

      <Button
        title="Salvar"
        onPress={salvarTransacao}
      />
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
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },

  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  textoVoltar: {
  color: "#2563EB",
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 15,
},
});