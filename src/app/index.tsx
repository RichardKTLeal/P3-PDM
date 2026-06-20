import React, { useState } from "react";
import {
  ScrollView,
  Text,
  Button,
  Image,
  View,
  StyleSheet,
} from "react-native";

export default function App() {
  const [gatos, setGatos] = useState([]);

  async function carregarGatos() {
    const resposta = await fetch(
      "https://api.thecatapi.com/v1/images/search?limit=5"
    );

    const dados = await resposta.json();

    setGatos(dados.slice(0, 5));
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>
        Galeria de Gatos
      </Text>

      <Button
        title="Buscar 5 Gatos"
        onPress={carregarGatos}
      />

      {gatos.map((gato) => (
        <View key={gato.id}>
          <Image
            source={{ uri: gato.url }}
            style={styles.imagem}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    padding: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  imagem: {
    width: 220,
    height: 400,
    marginTop: 15,
    borderRadius: 10,
    alignSelf: "center",
  },
});