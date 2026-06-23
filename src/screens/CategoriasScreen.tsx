import React, {  useEffect, useState,} from "react";
import {listarCategorias, excluirCategoria,} from "../services/categoriaService";
import { TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import {  View,  Text,  FlatList,  StyleSheet,  Alert} from "react-native";


export default function CategoriasScreen() {
const router = useRouter();
    
 async function handleExcluir(id: number) {

  const confirmar = window.confirm(
    "Deseja realmente excluir esta categoria?"
  );

  if (!confirmar) {
    return;
  }

  try {

    await excluirCategoria(id);

    carregarCategorias();

  } catch (error) {

    console.log(error);

  }

}
  const [categorias, setCategorias] =
    useState([]);

  useEffect(() => {
    carregarCategorias();
  }, []);

  function handleEditar(item: any) {

  router.push({
    pathname: "/editar-categoria",
    params: {
      id: item.id,
      nome: item.nome,
    },
  } as any);

}
  async function carregarCategorias() {

    try {

      const dados =
        await listarCategorias();

      setCategorias(dados);

    } catch (error) {

      console.log(error);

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
        Categorias
      </Text>
      <TouchableOpacity
  style={styles.botaoNova}
  onPress={() =>
    router.push("/nova-categoria" as any)
  }
>
  <Text style={styles.botaoNovaTexto}>
    + Nova Categoria
  </Text>
</TouchableOpacity>

      <FlatList
        data={categorias}
        keyExtractor={(item: any) =>
          item.id.toString()
        }
        renderItem={({ item }: any) => (

  <View style={styles.card}>

  <Text style={styles.nomeCategoria}>
    {item.nome}
  </Text>

  <View style={styles.botoes}>

    <TouchableOpacity
      style={styles.botaoEditar}
      onPress={() =>
        handleEditar(item)
      }
    >
      <Text>
        Editar
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.botaoExcluir}
      onPress={() =>
        handleExcluir(item.id)
      }
    >
      <Text>
        Excluir
      </Text>
    </TouchableOpacity>

  </View>

</View>

)}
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

  card: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  botaoNova: {
  backgroundColor: "#4A6CF7",
  padding: 12,
  borderRadius: 8,
  alignItems: "center",
  marginBottom: 20,
},

botaoNovaTexto: {
  color: "#fff",
  fontWeight: "bold",
},
nomeCategoria: {
  fontWeight: "bold",
  marginBottom: 10,
},

botoes: {
  flexDirection: "row",
  justifyContent: "space-between",
},

botaoEditar: {
  backgroundColor: "#D9E8FF",
  padding: 8,
  borderRadius: 6,
},

botaoExcluir: {
  backgroundColor: "#FFD9D9",
  padding: 8,
  borderRadius: 6,
},
textoVoltar: {
  color: "#2563EB",
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 15,
},

});