import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import MarqueeLoader from '../components/MarqueeLoader';

import { GENERATE_URL } from '../config';

export default function ProcessingScreen({ navigation, route }) {
  const rotation = useSharedValue(0);
  const [statusText, setStatusText] = useState("READING SHITTY PDF...");
  const { portfolioData } = route.params || { portfolioData: '' };

  const STATUSES = ["READING SHITTY PDF...", "STEALING APP ICON...", "ADDING BRUTALISM...", "CONNECTING TO OMNISCIENCE..."];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setStatusText(STATUSES[Math.floor(Math.random() * STATUSES.length)]);
    }, 800);

    rotation.value = withRepeat(
      withTiming(360, { duration: 2000, easing: Easing.linear }),
      -1,
      false
    );

    const processData = async () => {
      if (!portfolioData.trim()) {
        Alert.alert("Error", "No data provided.");
        navigation.replace('Input');
        return;
      }

      try {
        // The LLM key never touches the client: the proxy in api/generate.js holds it.
        const response = await fetch(GENERATE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ portfolioData }),
        });

        if (!response.ok) {
          throw new Error(response.status === 429 ? 'Rate limited, retry in a minute' : `Proxy error ${response.status}`);
        }
        const parsed = await response.json();
        navigation.replace('Portfolio', { parsedData: parsed });
      } catch (e) {
        Alert.alert("Parsing Failed", "Could not interpret data. Falling back to default." + e,);
        // Create a fake generic one
        navigation.replace('Portfolio', {
          parsedData: {
            name: 'UNKNOWN',
            role: 'DATA OPERATIVE',
            bio: portfolioData,
            sections: [
              {
                title: "RECOVERED FRAGMENTS",
                items: [{ body: "Could not parse original data structure. AI failed." }]
              }
            ]
          }
        });
      }
    };

    processData();

    return () => clearInterval(textInterval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return (
    <View style={styles.container}>
      <View style={{ marginTop: 60 }}>
        <MarqueeLoader text="EXTRACTING RAW SKILLS • EXTRACTING RAW SKILLS • " speed={3000} />
      </View>

      <View style={styles.center}>
        <Animated.View style={animatedStyle}>
          <Text style={styles.asterisk}>*</Text>
        </Animated.View>
        <Text style={styles.status}>{statusText}</Text>
      </View>

      <View style={{ marginBottom: 60 }}>
        <MarqueeLoader text="EXTRACTING RAW SKILLS • EXTRACTING RAW SKILLS • " speed={2500} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'space-between' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  asterisk: { fontFamily: fonts.body, fontSize: 240, color: colors.text, lineHeight: 280, textAlign: 'center' },
  status: {
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    color: colors.text,
    marginTop: 20,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 4,
    borderColor: colors.border,
    transform: [{ rotate: '-3deg' }]
  },
});
