import { Href, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Button from "../../components/Button";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Calculadoras</Text>

      <Button 
        title=" Bhaskara" 
        style={styles.button}
        textStyle={styles.text}
        onPress={() => router.push("/bhaskara" as Href)} 
      />
      <Button 
        title=" Juros Compostos" 
        style={styles.button}
        textStyle={styles.text}
        onPress={() => router.push("/juros" as Href)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    width: 200,
    alignItems: "center",
  },
  text: {
    color: "#fff",
  },
});
