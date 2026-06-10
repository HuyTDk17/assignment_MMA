// src/screens/HomeScreen.js

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import ProfileCard from '../components/ProfileCard';
import ThemeToggleSwitch from '../components/ThemeToggleSwitch';

const HomeScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { profile } = useProfile();
  const s = styles(theme);

  const quickActions = [
    { icon: '👤', label: 'View Profile', screen: 'Profile', color: theme.colors.primary },
    { icon: '✏️', label: 'Edit Profile', screen: 'EditProfile', color: '#10B981' },
    { icon: '⚙️', label: 'Settings', screen: 'Settings', color: '#F59E0B' },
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
        {/* Top bar */}
        <View style={s.topBar}>
          <View>
            <Text style={s.greeting}>Good morning 👋</Text>
            <Text style={s.username}>{profile.name.split(' ')[0]}</Text>
          </View>
          <ThemeToggleSwitch showLabel={false} />
        </View>

        {/* Hero section */}
        <View style={s.hero}>
          <View style={s.heroBadge}>
            <Text style={s.heroBadgeText}>✦ Personal Profile App</Text>
          </View>
          <Text style={s.heroTitle}>Your digital{'\n'}identity, crafted.</Text>
          <Text style={s.heroSub}>
            Manage your profile, customize your look, and make your mark.
          </Text>
        </View>

        {/* Profile card preview */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>YOUR CARD</Text>
          <ProfileCard compact onEdit={() => navigation.navigate('Profile')} />
        </View>

        {/* Quick actions */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>QUICK ACCESS</Text>
          <View style={s.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.screen}
                style={[s.actionCard, { borderLeftColor: action.color }]}
                onPress={() => navigation.navigate(action.screen)}
                activeOpacity={0.75}
              >
                <Text style={s.actionIcon}>{action.icon}</Text>
                <Text style={s.actionLabel}>{action.label}</Text>
                <Text style={[s.actionArrow, { color: action.color }]}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={s.ctaButton}
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.85}
        >
          <Text style={s.ctaText}>View Full Profile  →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
    },
    greeting: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.textSecondary,
    },
    username: {
      fontSize: theme.fontSize.xl,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
    },
    hero: {
      paddingVertical: theme.spacing.xl,
    },
    heroBadge: {
      backgroundColor: theme.colors.primaryLight,
      alignSelf: 'flex-start',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: 6,
      borderRadius: theme.radius.full,
      marginBottom: theme.spacing.md,
    },
    heroBadgeText: {
      fontSize: theme.fontSize.xs,
      fontWeight: theme.fontWeight.semibold,
      color: theme.colors.primary,
      letterSpacing: 0.5,
    },
    heroTitle: {
      fontSize: theme.fontSize.xxxl,
      fontWeight: theme.fontWeight.extrabold,
      color: theme.colors.text,
      lineHeight: 40,
      marginBottom: theme.spacing.sm,
    },
    heroSub: {
      fontSize: theme.fontSize.md,
      color: theme.colors.textSecondary,
      lineHeight: 22,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionLabel: {
      fontSize: theme.fontSize.xs,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.textMuted,
      letterSpacing: 1.5,
      marginBottom: theme.spacing.md,
    },
    actionsGrid: {
      gap: theme.spacing.sm,
    },
    actionCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 3,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
      gap: theme.spacing.md,
    },
    actionIcon: {
      fontSize: 20,
    },
    actionLabel: {
      flex: 1,
      fontSize: theme.fontSize.md,
      fontWeight: theme.fontWeight.medium,
      color: theme.colors.text,
    },
    actionArrow: {
      fontSize: theme.fontSize.lg,
      fontWeight: theme.fontWeight.bold,
    },
    ctaButton: {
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
    ctaText: {
      color: '#FFFFFF',
      fontWeight: theme.fontWeight.bold,
      fontSize: theme.fontSize.lg,
    },
  });

export default HomeScreen;
