import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import MarqueeLoader from '../components/MarqueeLoader';

// PUT YOUR OPENROUTER API KEY HERE
const OPENROUTER_API_KEY = "";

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
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'HTTP-Referer': 'https://localhost',
            'X-Title': 'Neo-Brutalist Portfolio'
          },
          body: JSON.stringify({
            model: 'openai/gpt-4o-mini', // or 'google/gemini-2.5-flash', 'meta-llama/llama-3.1-8b-instruct'
            messages: [
              {
                role: 'system',
                content: `You are a specialized layout API that parses raw text resumes into a highly structured JSON portfolio. 
                Adapt to whatever is in the resume. Identify the common sections (Experience, Education, Skills, Projects, Awards, etc.) and return them dynamically.
                Strict Rules:
                1. DO NOT return empty strings or whitespace. If there is no data for a "headline" or "subheadline", completely OMIT the property from the JSON object.
                2. Do not hallucinate filler text like "N/A" or "None". If there is no specific detail, omit the field.
                Respond ONLY with valid JSON exactly matching the following schema mapping:
                {
                  "name": "string",
                  "role": "string",
                  "bio": "string",
                  "sections": [
                    {
                      "title": "string (e.g. EXPERIENCE, EDUCATION, SKILLS, CERTIFICATIONS)",
                      "items": [
                        {
                          "headline": "string (optional, e.g. company or degree)",
                          "subheadline": "string (optional, e.g. dates or role)",
                          "body": "string"
                        }
                      ]
                    }
                  ]
                }`
              },
              {
                role: 'user',
                content: portfolioData
              }
            ],
            response_format: { type: 'json_object' }
          })
        });

        const json = await response.json();

        if (json.choices && json.choices.length > 0) {
          const parsed = JSON.parse(json.choices[0].message.content);
          navigation.replace('Portfolio', { parsedData: parsed });
        } else {
          throw new Error("Invalid AI response");
        }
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
