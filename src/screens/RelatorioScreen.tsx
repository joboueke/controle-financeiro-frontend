import React, {useEffect,  useState,} from "react";
import {  View,  Text,  FlatList,  StyleSheet, TouchableOpacity,} from "react-native";
import {  listarTransacoes,} from "../services/transacaoService";
import { useRouter } from "expo-router";

export default function RelatorioScreen() {
  const router = useRouter();

  const [resumo, setResumo] =
    useState<any[]>([]);
  const [totalGeral, setTotalGeral] =
  useState(0);

  useEffect(() => {
    carregarRelatorio();
  }, []);

  async function carregarRelatorio() {

    const transacoes =
      await listarTransacoes();

    const agrupado: any = {};

    transacoes.forEach((t: any) => {

      if (t.tipo !== "DESPESA")
        return;

      const categoria =
        t.categoria.nome;

      if (!agrupado[categoria]) {
        agrupado[categoria] = 0;
      }

      agrupado[categoria] += t.valor;

    });

    const resultado =
  Object.entries(agrupado)
  .map(([categoria, total]) => ({
    categoria,
    total: Number(total),
  }));
    const total =
  resultado.reduce(
    (acc: number, item: any) =>
      acc + Number(item.total),
    0
  );

setTotalGeral(total);
    setResumo(resultado);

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
        Relatório por Categoria
      </Text>
      <View style={styles.cardTotal}>

  <Text style={styles.totalTitulo}>
    Total de Despesas
  </Text>

  <Text style={styles.totalValor}>
    R$ {totalGeral.toFixed(2)}
  </Text>

</View>

      <FlatList
        data={resumo}
        keyExtractor={(item: any) =>
          item.categoria
        }
        renderItem={({ item }: any) => (

          <View style={styles.card}>

            <View style={{ flex: 1 }}>

  <Text style={styles.nomeCategoria}>
    {item.categoria}
  </Text>

  <Text style={styles.percentual}>
    {(
      (item.total / totalGeral) * 100
    ).toFixed(1)}%
  </Text>

  <View style={styles.barraFundo}>

    <View
      style={[
        styles.barraPreenchida,
        {
          width: `${
            (
              item.total /
              totalGeral
            ) * 100
          }%`,
        },
      ]}
    />

  </View>

</View>

<Text style={styles.valorCategoria}>
  R$ {item.total.toFixed(2)}
</Text>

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
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardTotal: {
  backgroundColor: "#FFE2E2",
  padding: 15,
  borderRadius: 10,
  marginBottom: 20,
},

totalTitulo: {
  fontSize: 16,
  fontWeight: "bold",
},

totalValor: {
  fontSize: 22,
  fontWeight: "bold",
  marginTop: 8,
},
nomeCategoria: {
  fontWeight: "bold",
  fontSize: 16,
},

percentual: {
  color: "#666",
  marginTop: 4,
},

valorCategoria: {
  fontWeight: "bold",
  fontSize: 16,
},
barraFundo: {
  height: 12,
  backgroundColor: "#E5E5E5",
  borderRadius: 10,
  marginTop: 10,
  marginRight: 10,
  overflow: "hidden",
},

barraPreenchida: {
  height: "100%",
  backgroundColor: "#4A6CF7",
},
textoVoltar: {
  color: "#2563EB",
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 15,
},

});