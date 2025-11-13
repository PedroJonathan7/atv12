import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import Icon from "react-native-vector-icons/FontAwesome5";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carrega os dados da API AwesomeAPI
  useEffect(() => {
    axios
      .get("https://economia.awesomeapi.com.br/json/all")
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar dados:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#6C47FF" />
      </View>
    );
  }

  // Moedas que serão exibidas
  const moedas = ["USD", "EUR", "GBP", "JPY"];
  const saldoTotal = 3635.0;

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <Text style={styles.title}>My Wallet</Text>

      <Text style={styles.label}>Current balance</Text>
      <Text style={styles.balance}>$ {saldoTotal.toLocaleString()}</Text>

      {/* Botões */}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buttonText}>Buy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sellButton}>
          <Text style={[styles.buttonText, { color: "#6C47FF" }]}>Sell</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de moedas */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {moedas.map((moeda) => {
          const info = data[moeda];
          if (!info) return null;

          const iconName =
            moeda === "USD"
              ? "dollar-sign"
              : moeda === "EUR"
              ? "euro-sign"
              : moeda === "GBP"
              ? "pound-sign"
              : "yen-sign";

          const variacao = parseFloat(info.pctChange);

          return (
            <View key={moeda} style={styles.card}>
              <View style={styles.iconContainer}>
                <Icon name={iconName} size={18} color="#fff" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.currencyCode}>{moeda}</Text>
                <Text style={styles.currencyName}>{info.name}</Text>
              </View>

              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.value}>
                  R$ {parseFloat(info.bid).toFixed(2)}
                </Text>
                <Text
                  style={[
                    styles.variation,
                    { color: variacao >= 0 ? "#1DB954" : "#E74C3C" },
                  ]}
                >
                  {variacao >= 0 ? "+" : ""}
                  {variacao.toFixed(2)}%
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

// 🎨 Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5FF",
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },
  label: {
    color: "#888",
    marginTop: 10,
  },
  balance: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 20,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  buyButton: {
    backgroundColor: "#6C47FF",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  sellButton: {
    backgroundColor: "#EAE6FF",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    backgroundColor: "#6C47FF",
    borderRadius: 25,
    padding: 10,
    marginRight: 15,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: "700",
  },
  currencyName: {
    fontSize: 13,
    color: "#888",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
  variation: {
    fontSize: 13,
    marginTop: 3,
    fontWeight: "500",
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
