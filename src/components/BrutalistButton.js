import React, { useState } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { brutalistStyles } from '../theme/brutalist';

export default function BrutalistButton({ title, onPress, style }) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <Pressable
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onPress={onPress}
      style={[styles.wrapper, style]}
    >
      <View style={[
        styles.button,
        isPressed ? styles.buttonPressed : brutalistStyles.shadow
      ]}>
        <Text style={styles.text}>{title.toUpperCase()}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 10,
    width: '100%',
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...brutalistStyles.borderDef,
  },
  buttonPressed: {
    transform: [{ translateX: 4 }, { translateY: 4 }],
    // No shadow when pressed down, simulates it moving into the shadow space
  },
  text: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.text,
  }
});
