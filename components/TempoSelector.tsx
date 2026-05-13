import { View, Text, Pressable, ViewStyle } from "react-native";

type TempoType = "anos" | "meses";

interface TempoSelectorProps {
  selected: TempoType;
  onSelect: (tipo: TempoType) => void;
  rowStyle?: ViewStyle;
  optionStyle?: ViewStyle;
  optionSelectedStyle?: ViewStyle;
}

export default function TempoSelector({ 
  selected, 
  onSelect,
  rowStyle,
  optionStyle,
  optionSelectedStyle
}: TempoSelectorProps) {
  return (
    <View style={rowStyle}>
      <Pressable
        style={[optionStyle, selected === "anos" && optionSelectedStyle]}
        onPress={() => onSelect("anos")}
      >
        <Text>Anos</Text>
      </Pressable>

      <Pressable
        style={[optionStyle, selected === "meses" && optionSelectedStyle]}
        onPress={() => onSelect("meses")}
      >
        <Text>Meses</Text>
      </Pressable>
    </View>
  );
}
