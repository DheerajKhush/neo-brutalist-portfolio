import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { brutalistStyles } from '../theme/brutalist';

export default function BrutalistCard({ title, subtitle, children, style }) {
  return (
    <View style={[styles.card, style]}>
      {(title || subtitle) && (
        <View style={styles.header}>
          {title && <Text style={styles.title}>{title.toUpperCase()}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      )}
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...brutalistStyles.container,
    ...brutalistStyles.shadow,
    marginBottom: 20,
    width: '100%',
  },
  header: {
    borderBottomWidth: 4,
    borderBottomColor: colors.border,
    padding: 16,
    backgroundColor: colors.primary,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
  },
  content: {
    padding: 16,
    backgroundColor: colors.surface,
  }
});
