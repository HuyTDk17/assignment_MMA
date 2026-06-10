// src/components/FormField.js

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const FormField = ({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  touched,
  placeholder,
  multiline = false,
  maxLength,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  icon,
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const s = styles(theme, isFocused, !!error && touched);

  return (
    <View style={s.container}>
      <View style={s.labelRow}>
        {icon && <Text style={s.labelIcon}>{icon}</Text>}
        <Text style={s.label}>{label}</Text>
        {maxLength && (
          <Text style={s.counter}>
            {value?.length || 0}/{maxLength}
          </Text>
        )}
      </View>

      <View style={s.inputWrapper}>
        <TextInput
          style={s.input}
          value={value}
          onChangeText={onChangeText}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          maxLength={maxLength}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          textAlignVertical={multiline ? 'top' : 'center'}
        />
      </View>

      {touched && error && (
        <View style={s.errorRow}>
          <Text style={s.errorIcon}>⚠️</Text>
          <Text style={s.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = (theme, isFocused, hasError) =>
  StyleSheet.create({
    container: {
      marginBottom: theme.spacing.md,
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    labelIcon: {
      fontSize: 14,
      marginRight: 4,
    },
    label: {
      fontSize: theme.fontSize.sm,
      fontWeight: theme.fontWeight.semibold,
      color: theme.colors.text,
      flex: 1,
    },
    counter: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
    },
    inputWrapper: {
      borderRadius: theme.radius.md,
      borderWidth: 1.5,
      borderColor: hasError
        ? theme.colors.error
        : isFocused
        ? theme.colors.primary
        : theme.colors.border,
      backgroundColor: theme.colors.inputBackground,
      shadowColor: isFocused ? theme.colors.primary : 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: isFocused ? 0.2 : 0,
      shadowRadius: 6,
      elevation: isFocused ? 2 : 0,
    },
    input: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm + 2,
      fontSize: theme.fontSize.md,
      color: theme.colors.text,
      minHeight: 48,
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      gap: 4,
    },
    errorIcon: {
      fontSize: 11,
    },
    errorText: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.error,
      flex: 1,
    },
  });

export default FormField;
