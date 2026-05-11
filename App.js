import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";

import pilots from "./pilots";

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {pilots.map((pilot) => (
        <View key={pilot.id} style={styles.card}>

          <Image
            source={{ uri: pilot.imagem }}
            style={styles.image}
          />

          <Text style={styles.nome}>
            {pilot.nome}
          </Text>

          <Text style={styles.texto}>
            {pilot.descricao}
          </Text>

          <Text style={styles.texto}>
            Equipe: {pilot.equipe}
          </Text>

          <Text style={styles.texto}>
            País: {pilot.pais}
          </Text>

          <Text style={styles.estrelas}>
            {"⭐".repeat(pilot.estrelas)}
          </Text>

        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    padding: 20,
  },

  card: {
    backgroundColor: "#2b2b2b",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },

  nome: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  texto: {
    color: "#ddd",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 5,
  },

  estrelas: {
    fontSize: 24,
    marginTop: 10,
  },
});