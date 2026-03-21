import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';

const { width } = Dimensions.get('window');

export default function MarqueeLoader({ text = "GENERATING PORTFOLIO * GENERATING PORTFOLIO * ", speed = 4000 }) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-width, {
        duration: speed,
        easing: Easing.linear,
      }),
      -1, // infinite
      false // no reverse
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.textContainer, animatedStyle]}>
        <Text style={styles.text}>{text}</Text>
        <Text style={styles.text}>{text}</Text>
        <Text style={styles.text}>{text}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderColor: colors.border,
    backgroundColor: colors.accent,
    paddingVertical: 10,
    width: '100%',
  },
  textContainer: {
    flexDirection: 'row',
    width: width * 3, // Wide enough to allow scrolling
  },
  text: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text,
    paddingHorizontal: 20,
    width: width, // Each text block takes up the full width
  }
});
