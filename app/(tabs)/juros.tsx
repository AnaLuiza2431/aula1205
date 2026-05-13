import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Button from "../../components/Button";
import Input from "../../components/Input";
import TempoSelector from "../../components/TempoSelector";

type TempoType = "anos" | "meses";

export default function Juros() {
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [tipoTempo, setTipoTempo] = useState<TempoType>("anos");
  const [result, setResult] = useState("");

  function toNumber(value: string): number {
    if (!value) return NaN;
    return Number(value.replace(",", "."));
  }

  function calcular() {
    const C = toNumber(capital);
    const taxaInput = toNumber(taxa);
    const n = toNumber(tempo);

    if (!capital || !taxa || !tempo) {
      setResult("Preencha todos os campos");
      return;
    }

    if (isNaN(C) || isNaN(taxaInput) || isNaN(n)) {
      setResult("Digite apenas números válidos");
      return;
    }

    if (C <= 0 || taxaInput <= 0 || n < 0) {
      setResult("Valores inválidos");
      return;
    }

    const i = taxaInput / 100;

    
    const tempoCalculado = tipoTempo === "anos" ? n * 12 : n;

    const M = C * Math.pow(1 + i, tempoCalculado);

    const formatado = M.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    setResult(`Montante: ${formatado}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Juros Compostos</Text>

      <Input
        style={styles.input}
        placeholder="Capital"
        keyboardType="numeric"
        numericOnly
        value={capital}
        onChangeText={setCapital}
      />

      <Input
        style={styles.input}
        placeholder="Taxa (%)"
        keyboardType="numeric"
        numericOnly
        value={taxa}
        onChangeText={setTaxa}
      />

      <Input
        style={styles.input}
        placeholder="Tempo"
        keyboardType="numeric"
        numericOnly
        value={tempo}
        onChangeText={setTempo}
      />

      <TempoSelector
        selected={tipoTempo}
        onSelect={setTipoTempo}
        rowStyle={styles.row as any}
        optionStyle={styles.option as any}
        optionSelectedStyle={styles.optionSelected as any}
      />

      <Button title="Calcular" style={styles.button} textStyle={styles.btnText} onPress={calcular} />

      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "black",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: {
    color: "white",
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  option: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    width: 80,
    alignItems: "center",
  },
  optionSelected: {
    backgroundColor: "#ddd",
  },
});
