import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "black", headerTitleAlign: "center" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
        }}
      />
      <Tabs.Screen
        name="bhaskara"
        options={{
          title: "Bhaskara",
        }}
      />
      <Tabs.Screen
        name="juros"
        options={{
          title: "Juros Compostos",
        }}
      />
    </Tabs>
  );
}
