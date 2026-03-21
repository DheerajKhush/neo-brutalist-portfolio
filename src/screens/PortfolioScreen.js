import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { brutalistStyles } from '../theme/brutalist';
import BrutalistButton from '../components/BrutalistButton';
import BrutalistCard from '../components/BrutalistCard';

export default function PortfolioScreen({ navigation, route }) {
  const { parsedData } = route.params || {};

  const initialData = parsedData || {
    name: 'JOHN DOE',
    role: 'ENGINEER * DESIGNER',
    bio: 'Built an aggressively brutalist portfolio generator.',
    sections: [
      {
        title: "PROJECT ALPHA",
        items: [
          { headline: "REACT NATIVE", body: "Zero rounded corners. Maximum contrast." }
        ]
      },
      {
        title: "SKILLS",
        items: [
          { body: "JAVASCRIPT / TYPESCRIPT / REST / CHAOS" }
        ]
      }
    ]
  };

  const [sections, setSections] = useState(initialData.sections || []);
  const [name, setName] = useState((initialData.name || 'JANE DOE').toUpperCase());
  const [role, setRole] = useState((initialData.role || 'CREATIVE DESTROYER').toUpperCase());

  const renderContentHeader = () => (
    <View style={styles.topSpace}>
      <View style={styles.hero}>
        <TextInput 
          style={styles.heroTitle}
          value={role}
          onChangeText={setRole}
          multiline
        />
      </View>

      {initialData.bio ? (
        <BrutalistCard style={{ backgroundColor: colors.surface }}>
          <Text style={styles.bodyText}>{initialData.bio}</Text>
        </BrutalistCard>
      ) : null}
    </View>
  );

  const renderFooter = () => (
    <View style={styles.footer}>
      <BrutalistButton 
        title="EDIT STYLES" 
        onPress={() => navigation.navigate('Editor')} 
      />
      <BrutalistButton 
        title="SHARE" 
        onPress={() => navigation.navigate('Share')} 
        style={{ backgroundColor: colors.success }}
      />
    </View>
  );

  const renderSection = ({ item: section, drag, isActive, getIndex }) => {
    return (
      <ScaleDecorator>
        <TouchableOpacity 
          activeOpacity={0.9} 
          onLongPress={drag} 
          disabled={isActive}
        >
          <View style={[styles.section, isActive && styles.sectionActive]}>
            <View style={styles.dragHeader}>
              <TextInput 
                style={styles.sectionTitle} 
                value={section.title}
                onChangeText={(text) => {
                  const newSections = [...sections];
                  newSections[sIdx].title = text;
                  setSections(newSections);
                }}
              />
              <Text style={styles.dragHint}>{isActive ? '[ COLLAPSED ]' : '[ HOLD TO DRAG ]'}</Text>
            </View>
            
            {/* HIDE CONTENT WHILE DRAGGING FOR COLLAPSING BEHAVIOR */}
            {!isActive && section.items && section.items.map((item, iIdx) => (
              <BrutalistCard 
                key={iIdx} 
                title={item.headline} 
                subtitle={item.subheadline}
                onTitleChange={(text) => {
                  const newSections = [...sections];
                  newSections[sIdx].items[iIdx].headline = text;
                  setSections(newSections);
                }}
                onSubtitleChange={(text) => {
                  const newSections = [...sections];
                  newSections[sIdx].items[iIdx].subheadline = text;
                  setSections(newSections);
                }}
              >
                <TextInput 
                  style={styles.bodyText}
                  value={item.body}
                  onChangeText={(text) => {
                    const newSections = [...sections];
                    newSections[sIdx].items[iIdx].body = text;
                    setSections(newSections);
                  }}
                  multiline
                />
              </BrutalistCard>
            ))}
          </View>
        </TouchableOpacity>
      </ScaleDecorator>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topNav}>
        <TextInput 
          style={styles.topNavTitle}
          value={name}
          onChangeText={setName}
        />
        <TouchableOpacity style={styles.navShareButton} onPress={() => navigation.navigate('Share')}>
          <MaterialIcons name="share" size={20} color="black" />
          <Text style={styles.navShareText}>SHARE</Text>
        </TouchableOpacity>
      </View>

      <DraggableFlatList
        data={sections}
        onDragEnd={({ data }) => setSections(data)}
        keyExtractor={(item, index) => `section-${index}-${item.title}`}
        renderItem={renderSection}
        ListHeaderComponent={renderContentHeader}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: colors.background,
    borderBottomWidth: 4,
    borderColor: colors.text,
    zIndex: 50,
  },
  topNavTitle: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text,
  },
  navShareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderWidth: 4,
    borderColor: colors.text,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: colors.text,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    gap: 8,
  },
  navShareText: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.text,
  },
  scroll: { padding: 24 },
  topSpace: { paddingTop: 40 },
  hero: {
    borderWidth: 4,
    borderColor: colors.border,
    padding: 24,
    backgroundColor: colors.primary,
    marginBottom: 40,
    ...brutalistStyles.shadow,
    shadowOffset: { width: 12, height: 12 }
  },
  heroTitle: {
    fontFamily: fonts.heading,
    fontSize: 48,
    color: colors.text,
    lineHeight: 48,
  },
  heroSubtitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.text,
    marginTop: 12,
  },
  bodyText: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 32,
  },
  dragHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  dragHint: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: '#666'
  },
  section: {
    marginTop: 10,
    marginBottom: 10,
    padding: 5,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sectionActive: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  footer: {
    marginTop: 20,
    marginBottom: 40,
  }
});
