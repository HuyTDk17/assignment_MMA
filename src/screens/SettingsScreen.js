// src/screens/SettingsScreen.js

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import ThemeToggleSwitch from '../components/ThemeToggleSwitch';

const SettingRow = ({ icon, label, sublabel, right, onPress, theme, destructive = false }) => {
  const s = rowStyles(theme, destructive);
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={s.row} onPress={onPress} activeOpacity={0.7}>
      <View style={s.iconBox}>
        <Text style={s.icon}>{icon}</Text>
      </View>
      <View style={s.textBox}>
        <Text style={[s.label, destructive && s.destructiveLabel]}>{label}</Text>
        {sublabel && <Text style={s.sublabel}>{sublabel}</Text>}
      </View>
      {right && <View style={s.right}>{right}</View>}
      {onPress && !right && <Text style={s.chevron}>›</Text>}
    </Wrapper>
  );
};

const rowStyles = (theme, destructive) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.md,
    },
    iconBox: {
      width: 36,
      height: 36,
      borderRadius: theme.radius.sm,
      backgroundColor: theme.colors.borderLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: theme.spacing.md,
    },
    icon: { fontSize: 16 },
    textBox: { flex: 1 },
    label: {
      fontSize: theme.fontSize.md,
      fontWeight: theme.fontWeight.medium,
      color: destructive ? theme.colors.error : theme.colors.text,
    },
    destructiveLabel: {},
    sublabel: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
      marginTop: 1,
    },
    right: {},
    chevron: {
      fontSize: theme.fontSize.xl,
      color: theme.colors.textMuted,
    },
  });

const SettingsScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { profile, resetProfile } = useProfile();
  const s = styles(theme);

  const handleReset = () => {
    Alert.alert(
      '🔄 Reset Profile',
      'This will restore your profile to the default settings. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetProfile();
            Alert.alert('Done', 'Profile has been reset to defaults.');
          },
        },
      ]
    );
  };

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
        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
            <Text style={s.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={s.headerTitle}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Profile summary */}
        <View style={s.profileSummary}>
          <View style={s.miniAvatar}>
            <Text style={s.miniAvatarText}>
              {profile.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={s.summaryName}>{profile.name}</Text>
            <Text style={s.summaryEmail}>{profile.email}</Text>
          </View>
        </View>

        {/* Appearance */}
        <View style={s.group}>
          <Text style={s.groupLabel}>APPEARANCE</Text>
          <View style={s.card}>
            <SettingRow
              icon={isDark ? '🌙' : '☀️'}
              label="Theme"
              sublabel={isDark ? 'Dark mode is on' : 'Light mode is on'}
              right={<ThemeToggleSwitch showLabel={false} />}
              theme={theme}
            />
          </View>
        </View>

        {/* Account */}
        <View style={s.group}>
          <Text style={s.groupLabel}>ACCOUNT</Text>
          <View style={s.card}>
            <SettingRow
              icon="👤"
              label="Edit Profile"
              sublabel="Update your name, bio, and more"
              onPress={() => navigation.navigate('EditProfile')}
              theme={theme}
            />
            <View style={s.sep} />
            <SettingRow
              icon="📍"
              label="Location"
              sublabel={profile.location}
              onPress={() => navigation.navigate('EditProfile')}
              theme={theme}
            />
            <View style={s.sep} />
            <SettingRow
              icon="✉️"
              label="Email"
              sublabel={profile.email}
              theme={theme}
            />
          </View>
        </View>

        {/* App Info */}
        <View style={s.group}>
          <Text style={s.groupLabel}>APP INFO</Text>
          <View style={s.card}>
            <SettingRow icon="📦" label="Version" sublabel="1.0.0" theme={theme} />
            <View style={s.sep} />
            <SettingRow icon="⚛️" label="Built with" sublabel="React Native + Expo" theme={theme} />
            <View style={s.sep} />
            <SettingRow icon="📚" label="Navigation" sublabel="@react-navigation/stack" theme={theme} />
            <View style={s.sep} />
            <SettingRow icon="✅" label="Validation" sublabel="Formik + Yup" theme={theme} />
          </View>
        </View>

        {/* Danger zone */}
        <View style={s.group}>
          <Text style={[s.groupLabel, { color: theme.colors.error }]}>DANGER ZONE</Text>
          <View style={s.card}>
            <SettingRow
              icon="🔄"
              label="Reset Profile"
              sublabel="Restore all profile data to defaults"
              onPress={handleReset}
              theme={theme}
              destructive
            />
          </View>
        </View>

        {/* Footer */}
        <View style={s.footer}>
          <Text style={s.footerText}>ProfileApp • Built for Assignment 1</Text>
          <Text style={s.footerSub}>React Native · Context API · Formik · Yup</Text>
        </View>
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
      paddingVertical: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    backIcon: {
      fontSize: 20,
      color: theme.colors.text,
    },
    headerTitle: {
      flex: 1,
      textAlign: 'center',
      fontSize: theme.fontSize.lg,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
    },
    profileSummary: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
      gap: theme.spacing.md,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    miniAvatar: {
      width: 52,
      height: 52,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    miniAvatarText: {
      color: '#FFFFFF',
      fontWeight: theme.fontWeight.bold,
      fontSize: theme.fontSize.lg,
    },
    summaryName: {
      fontSize: theme.fontSize.lg,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
    },
    summaryEmail: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    group: {
      marginBottom: theme.spacing.xl,
    },
    groupLabel: {
      fontSize: theme.fontSize.xs,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.textMuted,
      letterSpacing: 1.5,
      marginBottom: theme.spacing.sm,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      overflow: 'hidden',
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    sep: {
      height: 1,
      backgroundColor: theme.colors.border,
      marginLeft: 68,
    },
    footer: {
      alignItems: 'center',
      paddingTop: theme.spacing.md,
    },
    footerText: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.textMuted,
      fontWeight: theme.fontWeight.medium,
    },
    footerSub: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
      marginTop: 4,
    },
  });

export default SettingsScreen;
