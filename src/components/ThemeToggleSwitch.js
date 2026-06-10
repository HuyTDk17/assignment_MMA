// src/components/ThemeToggleSwitch.js

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ThemeToggleSwitch = ({ showLabel = true }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const translateX = useRef(new Animated.Value(isDark ? 26 : 2)).current;
  const bgColor = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: isDark ? 26 : 2,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      }),
      Animated.timing(bgColor, {
        toValue: isDark ? 1 : 0,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isDark]);

  const trackBg = bgColor.interpolate({
    inputRange: [0, 1],
    outputRange: ['#D1D5DB', '#5B5FEF'],
  });

  const s = styles(theme);

  return (
    <View style={s.container}>
      {showLabel && (
        <View style={s.labelRow}>
          <Text style={s.icon}>{isDark ? '🌙' : '☀️'}</Text>
          <Text style={s.label}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
        </View>
      )}
      <TouchableOpacity onPress={toggleTheme} activeOpacity={0.9}>
        <Animated.View style={[s.track, { backgroundColor: trackBg }]}>
          <Animated.View
            style={[s.thumb, { transform: [{ translateX }] }]}
          >
            <Text style={s.thumbIcon}>{isDark ? '🌙' : '☀️'}</Text>
          </Animated.View>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    icon: {
      fontSize: 18,
    },
    label: {
      fontSize: theme.fontSize.md,
      fontWeight: theme.fontWeight.medium,
      color: theme.colors.text,
    },
    track: {
      width: 56,
      height: 30,
      borderRadius: theme.radius.full,
      justifyContent: 'center',
    },
    thumb: {
      width: 26,
      height: 26,
      borderRadius: theme.radius.full,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 4,
    },
    thumbIcon: {
      fontSize: 13,
    },
  });

export default ThemeToggleSwitch;
