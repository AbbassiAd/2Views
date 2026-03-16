import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants/theme';

type SettingType = 'toggle' | 'detail' | 'nav';

interface SettingItem {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  type: SettingType;
  color: string;
  detail?: string;
}

interface SettingSection {
  title: string;
  items: SettingItem[];
}

interface ToggleState {
  [key: string]: boolean;
}

const SETTINGS_SECTIONS: SettingSection[] = [
  {
    title: 'Apparence',
    items: [
      { id: 'darkMode', icon: 'moon-outline', label: 'Mode sombre', type: 'toggle', color: '#6C63FF' },
      { id: 'language', icon: 'language-outline', label: 'Langue', type: 'detail', detail: 'Français', color: '#FF6B9D' },
      { id: 'textSize', icon: 'text-outline', label: 'Taille du texte', type: 'detail', detail: 'Moyen', color: '#4ADE80' },
    ],
  },
  {
    title: 'Contenu',
    items: [
      { id: 'quality', icon: 'sparkles-outline', label: 'Qualité photo', type: 'detail', detail: 'Haute', color: '#FBBF24' },
      { id: 'autoSave', icon: 'save-outline', label: 'Sauvegarde auto', type: 'toggle', color: '#A78BFA' },
      { id: 'watermark', icon: 'water-outline', label: 'Filigrane', type: 'toggle', color: '#34D399' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { id: 'pushNotif', icon: 'notifications-outline', label: 'Push', type: 'toggle', color: '#F472B6' },
      { id: 'emailNotif', icon: 'mail-outline', label: 'Email', type: 'toggle', color: '#60A5FA' },
      { id: 'sound', icon: 'volume-medium-outline', label: 'Son', type: 'toggle', color: '#FB923C' },
    ],
  },
  {
    title: 'Informations',
    items: [
      { id: 'about', icon: 'information-circle-outline', label: 'À propos', type: 'nav', color: '#94A3B8' },
      { id: 'terms', icon: 'document-text-outline', label: "Conditions d'utilisation", type: 'nav', color: '#94A3B8' },
      { id: 'version', icon: 'code-slash-outline', label: 'Version', type: 'detail', detail: '1.0.0', color: '#94A3B8' },
    ],
  },
];

export default function SettingsScreen(): React.JSX.Element {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [toggles, setToggles] = useState<ToggleState>({
    darkMode: true,
    autoSave: true,
    watermark: false,
    pushNotif: true,
    emailNotif: false,
    sound: true,
  });

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleToggle = (id: string): void => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.headerTitle}>Paramètres</Text>
          <Text style={styles.headerSubtitle}>Personnalisez votre expérience</Text>
        </Animated.View>

        {/* Settings Sections */}
        {SETTINGS_SECTIONS.map((section) => (
          <Animated.View
            key={section.title}
            style={{
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            }}
          >
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    index < section.items.length - 1 && styles.settingItemBorder,
                  ]}
                  activeOpacity={item.type === 'toggle' ? 1 : 0.7}
                >
                  <View style={[styles.settingIcon, { backgroundColor: item.color + '18' }]}>
                    <Ionicons name={item.icon} size={18} color={item.color} />
                  </View>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  <View style={styles.settingRight}>
                    {item.type === 'toggle' && (
                      <Switch
                        value={toggles[item.id] || false}
                        onValueChange={() => handleToggle(item.id)}
                        trackColor={{ false: COLORS.bgElevated, true: COLORS.primary + '60' }}
                        thumbColor={toggles[item.id] ? COLORS.primary : COLORS.textMuted}
                        ios_backgroundColor={COLORS.bgElevated}
                      />
                    )}
                    {item.type === 'detail' && (
                      <>
                        <Text style={styles.settingDetail}>{item.detail}</Text>
                        <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                      </>
                    )}
                    {item.type === 'nav' && (
                      <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        ))}

        {/* Footer */}
        <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
          <Ionicons name="heart" size={14} color={COLORS.accent} />
          <Text style={styles.footerText}>Fait avec amour — 2Views v1.0.0</Text>
        </Animated.View>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxl + SPACING.lg,
  },
  // Header
  header: {
    marginBottom: SPACING.xl,
  },
  headerTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textMuted,
  },
  // Sections
  sectionTitle: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  sectionCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  // Setting Item
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  settingLabel: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  settingDetail: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
    marginRight: 4,
  },
  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xl,
    gap: SPACING.xs,
  },
  footerText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
  },
});
