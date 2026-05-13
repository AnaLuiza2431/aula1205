import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function Bhaskara() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState("");
  const [deltaResult, setDeltaResult] = useState("");

  function calcular() {
    if (!a || !b || !c) {
      setResult("Preencha todos os campos");
      setDeltaResult("");
      return;
    }

    const A = Number(a.replace(",", "."));
    const B = Number(b.replace(",", "."));
    const C = Number(c.replace(",", "."));

    if (A === 0) {
      setResult("A não pode ser 0");
      setDeltaResult("");
      return;
    }

    const delta = B * B - 4 * A * C;
    setDeltaResult(`Δ = ${delta}`);

    if (delta < 0) {
      setResult("Sem raízes reais");
      return;
    }

    const x1 = (-B + Math.sqrt(delta)) / (2 * A);
    const x2 = (-B - Math.sqrt(delta)) / (2 * A);

    setResult(`✅ x1 = ${x1.toFixed(2)} | x2 = ${x2.toFixed(2)}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Bhaskara</Text>

      <Input 
        style={styles.input}
        placeholder="A" 
        keyboardType="numeric" 
        numericOnly 
        value={a}
        onChangeText={setA} 
      />
      <Input 
        style={styles.input}
        placeholder="B" 
        keyboardType="numeric" 
        numericOnly 
        value={b}
        onChangeText={setB} 
      />
      <Input 
        style={styles.input}
        placeholder="C" 
        keyboardType="numeric" 
        numericOnly 
        value={c}
        onChangeText={setC} 
      />

      <Button title="Calcular" style={styles.button} textStyle={styles.btnText} onPress={calcular} />

      <Text style={styles.result}>{deltaResult}</Text>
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
    marginTop: 10,
    fontSize: 18,
    textAlign: "center",
  },
});
