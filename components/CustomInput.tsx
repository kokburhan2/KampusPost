import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export type CustomInputProps = TextInputProps & {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  lightColor?: string;
  darkColor?: string;
};

export function CustomInput({
  style,
  placeholder,
  value,
  onChangeText,
  lightColor,
  darkColor,
  ...rest
}: CustomInputProps) {
  const borderColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  const textColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const placeholderColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <TextInput
      style={[
        styles.input,
        { borderColor, backgroundColor, color: textColor },
        style,
      ]}
      placeholder={placeholder}
      placeholderTextColor={`${placeholderColor}CC`}
      value={value}
      onChangeText={onChangeText}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    opacity: 0.8,
  },
});

