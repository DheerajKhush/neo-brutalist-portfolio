import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import BrutalistInput from '../components/BrutalistInput';
import BrutalistButton from '../components/BrutalistButton';

export default function InputScreen({ navigation }) {
  const [data, setData] = useState('');

  const handleGenerate = () => {
    navigation.navigate('Processing', { portfolioData: data });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>RAW.</Text>
          <Text style={styles.subtitle}>DUMP YOUR DATA.</Text>
        </View>

        <View style={styles.form}>
          <BrutalistInput
            label="Your details"
            placeholder="Paste your resume, skills, bio, or whatever here..."
            value={data}
            onChangeText={setData}
            multiline={true}
          />
        </View>

        <View style={styles.footer}>
          <BrutalistButton
            title="SMASH TO BUILD"
            onPress={handleGenerate}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, padding: 24, justifyContent: 'space-between' },
  header: { marginTop: 40, marginBottom: 20 },
  title: { fontFamily: fonts.heading, fontSize: 80, color: colors.text, lineHeight: 80 },
  subtitle: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text,
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginTop: -10,
    borderWidth: 4,
    borderColor: colors.border,
    transform: [{ rotate: '-2deg' }]
  },
  form: { flex: 1, justifyContent: 'center', maxHeight: 200 },
  footer: { marginTop: 20, marginBottom: 40 },
});
