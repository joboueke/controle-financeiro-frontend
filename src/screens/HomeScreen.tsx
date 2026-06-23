import { Button } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import {
  listarTransacoes,
  excluirTransacao,
} from "../services/transacaoService";

export default function HomeScreen() {

  const router = useRouter();

  const [transacoes, setTransacoes] = useState([]);
  const [filtro, setFiltro] = useState("TODAS");

  const receitas = transacoes
    .filter((t: any) => t.tipo === "RECEITA")
    .reduce((acc: number, t: any) => acc + t.valor, 0);

  const despesas = transacoes
    .filter((t: any) => t.tipo === "DESPESA")
    .reduce((acc: number, t: any) => acc + t.valor, 0);

  const saldo = receitas - despesas;
  const transacoesFiltradas = transacoes.filter((t: any) => {

    if (filtro === "TODAS") return true;

    return t.tipo === filtro;

  });

  useEffect(() => {
    carregarTransacoes();
  }, []);

  async function carregarTransacoes() {
    try {
      const dados = await listarTransacoes();
      console.log(dados[0]);
      console.log(dados[0].categoria);
      setTransacoes(dados);
    } catch (error) {
      console.log(error);
    }
  }
  async function handleExcluir(id: number) {

  console.log("CLICOU EXCLUIR", id);

  const confirmar = window.confirm(
    "Deseja realmente excluir esta transação?"
  );

  if (!confirmar) {
    return;
  }

  try {

    await excluirTransacao(id);

    carregarTransacoes();

  } catch (error) {

    console.log(error);

  }

}


function handleEditar(item: any) {
  router.push({
    pathname: "/editar-transacao",
    params: {
      id: item.id,
      descricao: item.descricao,
      valor: item.valor,
      tipo: item.tipo,
      dataTransacao: item.dataTransacao,
      usuarioId: item.usuario?.id,
      categoriaId: item.categoria?.id,
      status: item.status,
    },
  } as any);
}

  return (
    <View style={styles.container}>

      <View style={styles.cabecalho}>

  <Text style={styles.titulo}>
    💰 Dashboard Financeiro
  </Text>

  <Text style={styles.subtituloCabecalho}>
    Gerencie suas receitas e despesas
  </Text>

</View>

      <View style={styles.cardSaldo}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>

  <MaterialIcons
  name="account-balance-wallet"
  size={24}
  color="white"
/>
  <Text
  style={[
    styles.cardTitulo,
    {
      marginLeft: 10,
      color: "white",
      fontSize: 16,
    }
  ]}
>
    Saldo Total
  </Text>

</View>

        <Text style={styles.cardValor}>
          R$ {saldo.toFixed(2)}
        </Text>
      </View>

      <View style={styles.linhaCards}>

        <View style={styles.cardReceita}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>

  <MaterialIcons
    name="trending-up"
    size={18}
    color="#166534"
  />

  <Text
    style={[
      styles.cardTitulo,
      { marginLeft: 5 }
    ]}
  >
    Receitas
  </Text>

</View>

          <Text style={styles.cardValor}>
            R$ {receitas.toFixed(2)}
          </Text>
        </View>

        <View style={styles.cardDespesa}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>

  <MaterialIcons
    name="trending-down"
    size={18}
    color="#991B1B"
  />

  <Text
    style={[
      styles.cardTitulo,
      { marginLeft: 5 }
    ]}
  >
    Despesas
  </Text>

</View>

          <Text style={styles.cardValor}>
            R$ {despesas.toFixed(2)}
          </Text>
        </View>

      </View>

      <Text style={styles.subtitulo}>
  📋 Transações
</Text>
      <View style={styles.filtros}>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === "TODAS" && styles.botaoSelecionado
          ]}
          onPress={() => setFiltro("TODAS")}
        >
          <Text>Todas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === "RECEITA" && styles.botaoSelecionado
          ]}
          onPress={() => setFiltro("RECEITA")}
        >
          <Text>Receitas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === "DESPESA" && styles.botaoSelecionado
          ]}
          onPress={() => setFiltro("DESPESA")}
        >
          <Text>Despesas</Text>
        </TouchableOpacity>

      </View>


      <FlatList
  data={transacoesFiltradas}
  keyExtractor={(item: any) => item.id.toString()}
  renderItem={({ item }: any) => (
    <View
  style={[
    styles.card,
    {
      borderLeftWidth: 5,
      borderLeftColor:
        item.tipo === "RECEITA"
          ? "#16A34A"
          : "#DC2626",
    },
  ]}
>

      <View style={styles.linhaTransacao}>

  <Text style={styles.nome}>
    {item.descricao}
  </Text>

  <Text
  style={[
    styles.valorTransacao,
    {
      color:
        item.tipo === "RECEITA"
          ? "#16A34A"
          : "#DC2626",
    },
  ]}
>
  {item.tipo === "RECEITA" ? "+" : "-"} R$ {item.valor.toFixed(2)}
</Text>

</View>

<Text style={styles.dataTransacao}>
  {new Date(item.dataTransacao).toLocaleDateString("pt-BR")}
</Text>

      <View style={styles.botoes}>

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() => handleEditar(item)}
        >
          <Text>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={() => handleExcluir(item.id)}
        >
          <Text>Excluir</Text>
        </TouchableOpacity>

      </View>

    </View>
  )}
/>
<View style={styles.menuInferior}>

<TouchableOpacity
  style={styles.botaoMenu}
  onPress={() =>
    router.push("/categorias" as any)
  }
>
  <MaterialIcons
    name="category"
    size={18}
    color="white"
  />

  <Text style={styles.textoMenu}>
    Categorias
  </Text>
</TouchableOpacity>

  <TouchableOpacity
  style={styles.botaoMenu}
  onPress={() =>
    router.push("/relatorio" as any)
  }
>
  <MaterialIcons
    name="bar-chart"
    size={18}
    color="white"
  />

  <Text style={styles.textoMenu}>
    Relatório
  </Text>
</TouchableOpacity>

</View>
      <TouchableOpacity
  style={styles.botaoNovaTransacao}
  onPress={() => router.push("/nova-transacao" as any)}
>
  <Text style={styles.botaoNovaTransacaoTexto}>
    + Nova Transação
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8FAFC",
  },

  titulo: {
  fontSize: 30,
  fontWeight: "bold",
},

  card: {
  backgroundColor: "#FFFFFF",

  padding: 14,

  borderRadius: 14,

  marginBottom: 12,

  borderWidth: 1,
  borderColor: "#E5E7EB",

  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.06,
  shadowRadius: 6,

  elevation: 2,
},

  nome: {
  fontWeight: "bold",
  fontSize: 18,
  marginBottom: 8,
},

  cardSaldo: {
  backgroundColor: "#2563EB",
  padding: 18,
  borderRadius: 16,
  marginBottom: 20,
  shadowColor: "#000",
shadowOffset: {
  width: 0,
  height: 3,
},
shadowOpacity: 0.1,
shadowRadius: 6,

elevation: 4,
},

  linhaCards: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  cardReceita: {
  backgroundColor: "#DCFCE7",
  padding: 18,
  borderRadius: 16,
  width: "48%",
  shadowColor: "#000",
shadowOffset: {
  width: 0,
  height: 2,
},
shadowOpacity: 0.08,
shadowRadius: 4,

elevation: 3,
},

  cardDespesa: {
  backgroundColor: "#FEE2E2",
  padding: 18,
  borderRadius: 16,
  width: "48%",
  
},

  cardTitulo: {
    fontSize: 14,
    fontWeight: "600",
  },

  cardValor: {
  fontSize: 32,
  fontWeight: "bold",
  color: "#111827",
},

  subtitulo: {
  fontSize: 22,
  fontWeight: "bold",
  marginBottom: 15,
},
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4A6CF7",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  fabText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },
  filtros: {
  flexDirection: "row",
  justifyContent: "center",
  marginBottom: 15,
  gap: 10,
},
  botaoFiltro: {
  backgroundColor: "#F3F4F6",
  paddingVertical: 10,
  paddingHorizontal: 18,
  borderRadius: 20,
},

  botaoSelecionado: {
    backgroundColor: "#BFD3FF",
  },
  botoes: {
  flexDirection: "row",
  justifyContent: "flex-end",
  gap: 10,
  marginTop: 8,
},

botaoEditar: {
  backgroundColor: "#DBEAFE",
  paddingVertical: 8,
  paddingHorizontal: 16,
  borderRadius: 8,
},

botaoExcluir: {
  backgroundColor: "#FEE2E2",
  paddingVertical: 8,
  paddingHorizontal: 16,
  borderRadius: 8,
},

botaoCategorias: {
  backgroundColor: "#4A6CF7",
  padding: 12,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 10,
},

botaoCategoriasTexto: {
  color: "#fff",
  fontWeight: "bold",
},
menuInferior: {
  flexDirection: "row",
  marginTop: 15,
},

botaoMenu: {
  flex: 1,
  backgroundColor: "#2563EB",
  padding: 12,
  borderRadius: 10,

  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",

  marginHorizontal: 5,
},

textoMenu: {
  color: "#fff",
  fontWeight: "bold",
  marginLeft: 6,
},
botaoNovaTransacao: {
  backgroundColor: "#16A34A",
  padding: 14,
  borderRadius: 10,
  alignItems: "center",
  marginTop: 15,
},

botaoNovaTransacaoTexto: {
  color: "#FFFFFF",
  fontWeight: "bold",
  fontSize: 16,
},
dataTransacao: {
  color: "#6B7280",
  marginTop: 4,
},

valorTransacao: {
  fontSize: 18,
  fontWeight: "bold",
},
linhaTransacao: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},
cabecalho: {
  marginBottom: 20,
},

subtituloCabecalho: {
  color: "#6B7280",
  fontSize: 14,
  marginTop: 4,
},
});