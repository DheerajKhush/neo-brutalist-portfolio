import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors as defaultColors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import BrutalistCard from '../components/BrutalistCard';

const THEMES = [
  { name: 'YELLOW/PINK', primary: '#FFEC00', accent: '#FF00E6', background: '#F4F4F0' },
  { name: 'GREEN/BLUE', primary: '#00FF00', accent: '#0000FF', background: '#FFFFFF' },
  { name: 'DARK MODE', primary: '#000000', accent: '#FF0000', background: '#333333', text: '#FFFFFF', isDark: true },
];

export default function EditorScreen({ navigation }) {
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);
  const [showSkills, setShowSkills] = useState(true);
  const [showApps, setShowApps] = useState(true);
  const [rawMode, setRawMode] = useState(false);

  const tColor = activeTheme.text || defaultColors.text;
  const tBorder = activeTheme.isDark ? '#FFFFFF' : defaultColors.border;

  const CustomToggle = ({ label, value, onToggle, disabled }) => (
    <View style={[styles.toggleRow, disabled && { opacity: 0.5 }]}>
      <Text style={[styles.toggleLabel, { color: tColor }, disabled && { textDecorationLine: 'line-through' }]}>
        {label}
      </Text>
      <TouchableOpacity 
        style={[styles.toggleTrack, { borderColor: tBorder }]} 
        onPress={() => !disabled && onToggle(!value)}
        activeOpacity={1}
      >
        <View style={[
          styles.toggleThumb, 
          value ? styles.toggleThumbOn : styles.toggleThumbOff,
          { borderColor: tBorder }
        ]} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>EDITOR</Text>
      </View>

      <View style={[styles.previewArea, { backgroundColor: activeTheme.background }]}>
        <ScrollView contentContainerStyle={styles.previewScroll}>
          <View style={styles.previewHeaderWrapper}>
            <View style={styles.previewHeaderLabel}>
              <View style={styles.pulseDot} />
              <Text style={styles.previewHeaderText}>LIVE PREVIEW</Text>
            </View>
            <View style={styles.previewHeaderScale}>
              <Text style={styles.previewScaleText}>SCALED 0.8X</Text>
            </View>
          </View>

          <View style={[styles.iframeWrapper, { borderColor: tBorder }]}>
            <View style={styles.iframeInner}>
              <Text style={[styles.iframeTitle, { color: tColor }]}>JANE DOE</Text>
              <BrutalistCard 
                title="KILLER APP" 
                style={{ backgroundColor: activeTheme.primary, borderColor: tBorder }}
              >
                <Text style={{ fontFamily: fonts.body, color: tColor }}>
                  ★ 4.9 | 10K+ DL
                </Text>
              </BrutalistCard>
            </View>
          </View>
        </ScrollView>
      </View>

      <View style={[styles.drawer, { borderColor: tBorder }]}>
        <View style={[styles.drawerHeader, { borderColor: tBorder }]}>
          <Text style={[styles.drawerTitle, { color: tColor }]}>TWEAK SETTINGS</Text>
        </View>

        <ScrollView contentContainerStyle={styles.drawerScroll}>
          <View style={{ marginBottom: 32 }}>
            <Text style={styles.sectionLabel}>01 // ACCENT COLOR</Text>
            <View style={styles.themesContainer}>
              {THEMES.map((theme, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={[
                    styles.themeButton, 
                    { backgroundColor: theme.primary, borderColor: tBorder },
                    activeTheme.name === theme.name && styles.themeButtonActive
                  ]}
                  onPress={() => setActiveTheme(theme)}
                >
                  {activeTheme.name === theme.name && (
                    <MaterialIcons name="check" size={24} color={theme.isDark ? '#FFFFFF' : '#000000'} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text style={styles.sectionLabel}>02 // VISIBILITY</Text>
            <View style={styles.togglesContainer}>
              <CustomToggle label="SHOW SKILLS" value={showSkills} onToggle={setShowSkills} />
              <CustomToggle label="SHOW APPS" value={showApps} onToggle={setShowApps} />
              <CustomToggle label="RAW MODE" value={rawMode} onToggle={setRawMode} disabled />
            </View>
          </View>
        </ScrollView>

        <View style={[styles.drawerFooter, { borderColor: tBorder }]}>
          <TouchableOpacity 
            style={[styles.saveButton, { backgroundColor: activeTheme.primary, borderColor: tBorder }]} 
            onPress={() => navigation.navigate('Share')}
          >
            <MaterialIcons name="save" size={24} color={activeTheme.isDark ? '#FFFFFF' : '#000000'} />
            <Text style={[styles.saveButtonText, { color: activeTheme.isDark ? '#FFFFFF' : '#000000' }]}>SAVE & SHARE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: defaultColors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: defaultColors.background,
    borderBottomWidth: 4,
    borderColor: defaultColors.border,
    zIndex: 10,
  },
  backButton: {
    padding: 8,
    backgroundColor: defaultColors.primary,
    borderWidth: 4,
    borderColor: defaultColors.border,
    shadowColor: defaultColors.text,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    marginLeft: 16,
    color: defaultColors.text,
  },
  previewArea: { flex: 3 },
  previewScroll: { padding: 24, paddingBottom: 40, alignItems: 'center' },
  previewHeaderWrapper: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 24 },
  previewHeaderLabel: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: defaultColors.surface, borderWidth: 4, borderColor: defaultColors.text,
    paddingHorizontal: 12, paddingVertical: 8, shadowColor: defaultColors.text,
    shadowOffset: { width: 4, height: 4 }, shadowOpacity: 1, shadowRadius: 0,
  },
  pulseDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: defaultColors.accent, marginRight: 8 },
  previewHeaderText: { fontFamily: fonts.heading, fontSize: 12, color: defaultColors.text },
  previewHeaderScale: {
    backgroundColor: defaultColors.surface, borderWidth: 4, borderColor: defaultColors.text,
    paddingHorizontal: 12, paddingVertical: 8, shadowColor: defaultColors.text,
    shadowOffset: { width: 4, height: 4 }, shadowOpacity: 1, shadowRadius: 0,
  },
  previewScaleText: { fontFamily: fonts.bodyBold, fontSize: 12, color: defaultColors.text },
  iframeWrapper: {
    width: '100%', backgroundColor: defaultColors.surface, borderWidth: 4,
    shadowColor: defaultColors.text, shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1, shadowRadius: 0, overflow: 'hidden',
  },
  iframeInner: { padding: 24, transform: [{ scale: 0.8 }], width: '125%' },
  iframeTitle: { fontFamily: fonts.heading, fontSize: 48, marginBottom: 24 },
  drawer: { flex: 2, backgroundColor: '#000000', borderTopWidth: 4 },
  drawerHeader: { padding: 16, borderBottomWidth: 4 },
  drawerTitle: { fontFamily: fonts.heading, fontSize: 24 },
  drawerScroll: { padding: 24 },
  sectionLabel: { fontFamily: fonts.bodyBold, fontSize: 14, color: defaultColors.primary, marginBottom: 16 },
  themesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  themeButton: { 
    width: 48, height: 48, borderWidth: 2, marginBottom: 10,
    shadowOffset: { width: 4, height: 4 }, shadowColor: '#FFF', shadowOpacity: 1, shadowRadius: 0,
    alignItems: 'center', justifyContent: 'center',
  },
  themeButtonActive: {
    transform: [{ translateX: 4 }, { translateY: 4 }], shadowOffset: { width: 0, height: 0 }, borderWidth: 4,
  },
  togglesContainer: {
    marginTop: 8,
  },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  toggleLabel: { fontFamily: fonts.heading, fontSize: 18 },
  toggleTrack: { width: 64, height: 32, backgroundColor: '#000', borderWidth: 2, justifyContent: 'center' },
  toggleThumb: { width: 24, height: 24, borderWidth: 4, position: 'absolute', top: -4 },
  toggleThumbOn: { backgroundColor: defaultColors.primary, right: -4 },
  toggleThumbOff: { backgroundColor: '#FFFFFF', left: -4 },
  drawerFooter: { padding: 16, borderTopWidth: 4 },
  saveButton: {
    height: 64, borderWidth: 4, shadowColor: '#FFF', shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1, shadowRadius: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  saveButtonText: { fontFamily: fonts.heading, fontSize: 20 }
});
