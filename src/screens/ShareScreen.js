import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import BrutalistButton from '../components/BrutalistButton';

export default function ShareScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>DISTRIBUTE</Text>
      </View>

      <View style={styles.main}>
        <View style={styles.qrFake}>
          {/* Abstract jagged QR pattern placeholder */}
          <Text style={styles.qrText}>RAW_DATA_BLOCK</Text>
          <View style={styles.qrSquare1} />
          <View style={styles.qrSquare2} />
          <View style={styles.qrSquare3} />
        </View>

        <TouchableOpacity style={styles.urlBox}>
          <Text style={styles.urlText} numberOfLines={1}>neo-brutal.site/p/rebel-dev</Text>
          <MaterialIcons name="content-copy" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <BrutalistButton 
          title="COPY RAW LINK" 
          onPress={() => alert('Link Copied to Clipboard!')} 
          style={{ backgroundColor: colors.accent }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    padding: 8,
    backgroundColor: colors.surface,
    borderWidth: 4,
    borderColor: colors.text,
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.text,
  },
  main: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  qrFake: {
    width: 240,
    height: 240,
    backgroundColor: colors.surface,
    borderWidth: 4,
    borderColor: colors.text,
    shadowColor: colors.text,
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrText: { fontFamily: fonts.bodyBold, fontSize: 16 },
  qrSquare1: { position: 'absolute', top: 16, left: 16, width: 40, height: 40, backgroundColor: colors.text },
  qrSquare2: { position: 'absolute', top: 16, right: 16, width: 40, height: 40, backgroundColor: colors.text },
  qrSquare3: { position: 'absolute', bottom: 16, left: 16, width: 40, height: 40, backgroundColor: colors.text },
  urlBox: {
    width: '100%',
    backgroundColor: colors.surface,
    borderWidth: 4,
    borderColor: colors.text,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: colors.text,
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  urlText: {
    fontFamily: fonts.body,
    fontSize: 16,
    flex: 1,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  }
});
