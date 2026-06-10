// src/screens/HomeScreen.js
// Tab screen – no back button needed. Navigate to EditProfile via root Stack.

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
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
    {
      icon: '👤',
      label: 'View Profile',
      sublabel: 'See your full profile card',
      onPress: () => navigation.navigate('Profile'),
      color: theme.colors.primary,
    },
    {
      icon: '✏️',
      label: 'Edit Profile',
      sublabel: 'Update name, bio, and more',
      onPress: () => navigation.navigate('EditProfile'),
      color: '#10B981',
    },
    {
      icon: '⚙️',
      label: 'Settings',
      sublabel: 'Theme, account & app info',
      onPress: () => navigation.navigate('Settings'),
      color: '#F59E0B',
    },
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

        {/* Hero */}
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
          <ProfileCard
            compact
            onEdit={() => navigation.navigate('EditProfile')}
          />
        </View>

        {/* Quick actions */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>QUICK ACCESS</Text>
          <View style={s.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.label}
                style={[s.actionCard, { borderLeftColor: action.color }]}
                onPress={action.onPress}
                activeOpacity={0.75}
              >
                <Text style={s.actionIcon}>{action.icon}</Text>
                <View style={s.actionText}>
                  <Text style={s.actionLabel}>{action.label}</Text>
                  <Text style={s.actionSublabel}>{action.sublabel}</Text>
                </View>
                <Text style={[s.actionArrow, { color: action.color }]}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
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
    scroll: { flex: 1 },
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
    actionIcon: { fontSize: 22 },
    actionText: { flex: 1 },
    actionLabel: {
      fontSize: theme.fontSize.md,
      fontWeight: theme.fontWeight.semibold,
      color: theme.colors.text,
    },
    actionSublabel: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
      marginTop: 2,
    },
    actionArrow: {
      fontSize: theme.fontSize.lg,
      fontWeight: theme.fontWeight.bold,
    },
  });

export default HomeScreen;
