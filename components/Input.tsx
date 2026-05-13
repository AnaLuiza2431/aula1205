import { TextInput, TextInputProps } from "react-native";

interface InputProps extends TextInputProps {
  numericOnly?: boolean;
}

export default function Input({ numericOnly, onChangeText, style, ...rest }: InputProps) {
  const handleChangeText = (text: string) => {
    if (onChangeText) {
      if (numericOnly) {
        // Permite números, vírgula, ponto e sinal de menos (-)
        const filteredText = text.replace(/[^0-9.,\-]/g, "");
        onChangeText(filteredText);
      } else {
        onChangeText(text);
      }
    }
  };

  return (
    <TextInput
      style={style}
      onChangeText={handleChangeText}
      {...rest}
    />
  );
}
