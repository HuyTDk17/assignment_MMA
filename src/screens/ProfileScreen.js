// src/screens/ProfileScreen.js
// Tab screen – no back button. "Edit" pushes EditProfile via root Stack.

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import ProfileCard from '../components/ProfileCard';

const ProfileScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { profile } = useProfile();
  const s = styles(theme);

  const infoRows = [
    { icon: '✉️', label: 'Email', value: profile.email },
    { icon: '📍', label: 'Location', value: profile.location },
    { icon: '💼', label: 'Title', value: profile.title },
  ];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header – no back button (tab screen) */}
        <View style={s.header}>
          <Text style={s.headerTitle}>My Profile</Text>
          <TouchableOpacity
            style={s.editHeaderBtn}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={s.editHeaderText}>✏️ Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Full Profile Card */}
        <ProfileCard onEdit={() => navigation.navigate('EditProfile')} />

        {/* Details section */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>CONTACT & INFO</Text>
          <View style={s.infoCard}>
            {infoRows.map((row, i) => (
              <View key={row.label}>
                <View style={s.infoRow}>
                  <Text style={s.infoIcon}>{row.icon}</Text>
                  <View style={s.infoContent}>
                    <Text style={s.infoLabel}>{row.label}</Text>
                    <Text style={s.infoValue}>{row.value}</Text>
                  </View>
                </View>
                {i < infoRows.length - 1 && <View style={s.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* About section */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>ABOUT</Text>
          <View style={s.aboutCard}>
            <Text style={s.aboutText}>{profile.bio}</Text>
          </View>
        </View>

        {/* Bottom Edit button */}
        <TouchableOpacity
          style={s.editBtn}
          onPress={() => navigation.navigate('EditProfile')}
          activeOpacity={0.85}
        >
          <Text style={s.editBtnText}>✏️  Edit Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (theme) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: theme.colors.background },
    scroll: { flex: 1 },
    content: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    headerTitle: {
      fontSize: theme.fontSize.xxl,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
    },
    editHeaderBtn: {
      backgroundColor: theme.colors.primaryLight,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.radius.full,
    },
    editHeaderText: {
      fontSize: theme.fontSize.sm,
      fontWeight: theme.fontWeight.semibold,
      color: theme.colors.primary,
    },
    section: { marginTop: theme.spacing.xl },
    sectionLabel: {
      fontSize: theme.fontSize.xs,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.textMuted,
      letterSpacing: 1.5,
      marginBottom: theme.spacing.md,
    },
    infoCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.sm,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    infoIcon: { fontSize: 20, width: 28, textAlign: 'center' },
    infoContent: { flex: 1 },
    infoLabel: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
      marginBottom: 2,
    },
    infoValue: {
      fontSize: theme.fontSize.md,
      color: theme.colors.text,
      fontWeight: theme.fontWeight.medium,
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.border,
      marginHorizontal: theme.spacing.md,
    },
    aboutCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    aboutText: {
      fontSize: theme.fontSize.md,
      color: theme.colors.textSecondary,
      lineHeight: 24,
    },
    editBtn: {
      marginTop: theme.spacing.xl,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.md + 2,
      borderRadius: theme.radius.lg,
      alignItems: 'center',
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    },
    editBtnText: {
      color: '#FFFFFF',
      fontWeight: theme.fontWeight.bold,
      fontSize: theme.fontSize.lg,
    },
  });

export default ProfileScreen;
