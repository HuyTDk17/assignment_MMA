// src/components/ProfileCard.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';

const ProfileCard = ({ onEdit, compact = false }) => {
  const { theme } = useTheme();
  const { profile, getInitials } = useProfile();
  const s = styles(theme, compact);

  return (
    <View style={s.card}>
      {/* Gradient header bar */}
      <View style={s.headerBar} />

      <View style={s.body}>
        {/* Avatar */}
        <View style={s.avatarWrapper}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{getInitials()}</Text>
          </View>
          <View style={s.onlineDot} />
        </View>

        {/* Info */}
        <View style={s.info}>
          <Text style={s.name} numberOfLines={1}>{profile.name}</Text>
          <Text style={s.title} numberOfLines={1}>{profile.title}</Text>
          <View style={s.locationRow}>
            <Text style={s.locationIcon}>📍</Text>
            <Text style={s.locationText}>{profile.location}</Text>
          </View>
        </View>

        {/* Bio */}
        {!compact && (
          <Text style={s.bio} numberOfLines={3}>{profile.bio}</Text>
        )}

        {/* Stats */}
        {!compact && (
          <View style={s.statsRow}>
            {Object.entries(profile.stats).map(([key, val]) => (
              <View key={key} style={s.statItem}>
                <Text style={s.statValue}>{val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}</Text>
                <Text style={s.statLabel}>{key.charAt(0).toUpperCase() + key.slice(1)}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Edit button */}
        {onEdit && (
          <TouchableOpacity style={s.editBtn} onPress={onEdit} activeOpacity={0.8}>
            <Text style={s.editBtnText}>✏️  Edit Profile</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = (theme, compact) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      overflow: 'hidden',
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 20,
      elevation: 8,
    },
    headerBar: {
      height: compact ? 48 : 72,
      backgroundColor: theme.colors.primary,
      opacity: 0.9,
    },
    body: {
      padding: theme.spacing.lg,
      paddingTop: compact ? 0 : theme.spacing.md,
      alignItems: 'center',
      marginTop: compact ? -24 : -36,
    },
    avatarWrapper: {
      position: 'relative',
      marginBottom: theme.spacing.md,
    },
    avatar: {
      width: compact ? 64 : 88,
      height: compact ? 64 : 88,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 4,
      borderColor: theme.colors.surface,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    },
    avatarText: {
      color: '#FFFFFF',
      fontSize: compact ? theme.fontSize.xl : theme.fontSize.xxl,
      fontWeight: theme.fontWeight.bold,
      letterSpacing: 1,
    },
    onlineDot: {
      position: 'absolute',
      bottom: 4,
      right: 4,
      width: 14,
      height: 14,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.success,
      borderWidth: 2,
      borderColor: theme.colors.surface,
    },
    info: {
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    name: {
      fontSize: compact ? theme.fontSize.lg : theme.fontSize.xxl,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
      marginBottom: 2,
    },
    title: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.primary,
      fontWeight: theme.fontWeight.semibold,
      marginBottom: 4,
    },
    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },
    locationIcon: {
      fontSize: 11,
    },
    locationText: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textSecondary,
    },
    bio: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: theme.spacing.lg,
      paddingHorizontal: theme.spacing.sm,
    },
    statsRow: {
      flexDirection: 'row',
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      paddingTop: theme.spacing.md,
      marginBottom: theme.spacing.md,
      width: '100%',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
      flex: 1,
    },
    statValue: {
      fontSize: theme.fontSize.xl,
      fontWeight: theme.fontWeight.bold,
      color: theme.colors.text,
    },
    statLabel: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
      marginTop: 2,
    },
    editBtn: {
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.sm + 2,
      paddingHorizontal: theme.spacing.xl,
      borderRadius: theme.radius.full,
      width: '100%',
      alignItems: 'center',
    },
    editBtnText: {
      color: '#FFFFFF',
      fontWeight: theme.fontWeight.semibold,
      fontSize: theme.fontSize.md,
    },
  });

export default ProfileCard;
