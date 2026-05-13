import { Pressable, Text, PressableProps, TextStyle } from "react-native";

interface ButtonProps extends PressableProps {
  title: string;
  textStyle?: TextStyle;
}

export default function Button({ title, style, textStyle, ...rest }: ButtonProps) {
  return (
    <Pressable style={style} {...rest}>
      <Text style={textStyle}>{title}</Text>
    </Pressable>
  );
}
