import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [valorBem, setValorBem] = useState("");
  const [numParcelas, setNumParcelas] = useState("");
  const [taxaJuros, setTaxaJuros] = useState("");
  const [taxasAdicionais, setTaxasAdicionais] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularFinanciamento = () => {
    const C = parseFloat(valorBem) || 0;
    const t = parseInt(numParcelas) || 0;
    const i = parseFloat(taxaJuros) / 100 || 0;
    const taxas = parseFloat(taxasAdicionais) || 0;

    if (C <= 0 || t <= 0) {
      setResultado("Preencha corretamente o valor do bem e o número de parcelas.");
      return;
    }

    const M = C * Math.pow(1 + i, t) + taxas; // Montante total
    const parcela = M / t;

    setResultado(`Valor da parcela: R$ ${parcela.toFixed(2)}\nMontante total: R$ ${M.toFixed(2)}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Simulador de Financiamento</Text>

      <Text>Valor do bem (R$):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={valorBem}
        onChangeText={setValorBem}
        placeholder="Ex: 10000"
      />

      <Text>Número de parcelas:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={numParcelas}
        onChangeText={setNumParcelas}
        placeholder="Ex: 12"
      />

      <Text>Taxa de juros mensal (%):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={taxaJuros}
        onChangeText={setTaxaJuros}
        placeholder="Ex: 2"
      />

      <Text>Taxas adicionais (R$):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={taxasAdicionais}
        onChangeText={setTaxasAdicionais}
        placeholder="Ex: 50"
      />

      <Button title="Calcular" onPress={calcularFinanciamento} />

      {resultado ? <Text style={styles.resultado}>{resultado}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f2f2f2",
    flexGrow: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
