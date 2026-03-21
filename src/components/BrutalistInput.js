import React, { useState } from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { brutalistStyles } from '../theme/brutalist';

export default function BrutalistInput({ label, value, onChangeText, placeholder, multiline = false }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label.toUpperCase()}</Text>}
      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          multiline && styles.multiline
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#666"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    padding: 16,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.text,
    ...brutalistStyles.borderDef,
    ...brutalistStyles.shadow,
  },
  inputFocused: {
    backgroundColor: colors.primary,
    transform: [{ translateX: 2 }, { translateY: 2 }],
    shadowOffset: { width: 6, height: 6 },
  },
  multiline: {
    minHeight: 120,
  }
});
