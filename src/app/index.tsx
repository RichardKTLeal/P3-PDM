import React, { useState } from "react";
import {
  ScrollView,
  Text,
  Button,
  Image,
  View,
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
    <ScrollView>
      <Text>Galeria de Gatos</Text>

      <Button
        title="Buscar 5 Gatos"
        onPress={carregarGatos}
      />

      {gatos.map((gato) => (
        <View key={gato.id}>
          <Image
            source={{ uri: gato.url }}
            style={{
              width: 220,
              height: 400,
            }}
          />
        </View>
      ))}
    </ScrollView>
  );
}