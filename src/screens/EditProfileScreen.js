// src/screens/EditProfileScreen.js

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Formik } from 'formik';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import { editProfileSchema } from '../validation/profileSchema';
import FormField from '../components/FormField';

const EditProfileScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { profile, updateProfile } = useProfile();
  const s = styles(theme);

  const handleSave = (values, { setSubmitting }) => {
    updateProfile(values);
    setSubmitting(false);
    Alert.alert(
      '✅ Saved!',
      'Your profile has been updated successfully.',
      [{ text: 'Back to Profile', onPress: () => navigation.navigate('Profile') }]
    );
  };

  const fields = [
    {
      name: 'name',
      label: 'Full Name',
      icon: '👤',
      placeholder: 'Enter your full name',
      maxLength: 50,
      autoCapitalize: 'words',
    },
    {
      name: 'title',
      label: 'Job Title',
      icon: '💼',
      placeholder: 'e.g. Senior Developer',
      maxLength: 80,
    },
    {
      name: 'location',
      label: 'Location',
      icon: '📍',
      placeholder: 'e.g. Hanoi, Vietnam',
      maxLength: 60,
    },
    {
      name: 'email',
      label: 'Email Address',
      icon: '✉️',
      placeholder: 'you@example.com',
      keyboardType: 'email-address',
      autoCapitalize: 'none',
    },
    {
      name: 'bio',
      label: 'Bio',
      icon: '📝',
      placeholder: 'Tell something about yourself...',
      multiline: true,
      maxLength: 200,
    },
  ];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <Formik
          initialValues={{
            name: profile.name,
            bio: profile.bio,
            title: profile.title,
            location: profile.location,
            email: profile.email,
          }}
          validationSchema={editProfileSchema}
          onSubmit={handleSave}
          validateOnChange
          validateOnBlur
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            isSubmitting,
            dirty,
            isValid,
            resetForm,
          }) => (
            <ScrollView
              style={s.scroll}
              contentContainerStyle={s.content}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Header */}
              <View style={s.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
                  <Text style={s.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={s.headerTitle}>Edit Profile</Text>
                <TouchableOpacity
                  onPress={() => {
                    Alert.alert('Discard Changes?', 'Your unsaved changes will be lost.', [
                      { text: 'Keep editing', style: 'cancel' },
                      {
                        text: 'Discard',
                        style: 'destructive',
                        onPress: () => {
                          resetForm();
                          navigation.goBack();
                        },
                      },
                    ]);
                  }}
                  style={s.discardBtn}
                >
                  <Text style={s.discardText}>Discard</Text>
                </TouchableOpacity>
              </View>

              {/* Avatar preview */}
              <View style={s.avatarSection}>
                <View style={s.avatarCircle}>
                  <Text style={s.avatarText}>
                    {values.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase() || '?'}
                  </Text>
                </View>
                <Text style={s.avatarHint}>Avatar generated from your name</Text>
              </View>

              {/* Form */}
              <View style={s.form}>
                {fields.map((field) => (
                  <FormField
                    key={field.name}
                    label={field.label}
                    icon={field.icon}
                    value={values[field.name]}
                    onChangeText={handleChange(field.name)}
                    onBlur={handleBlur(field.name)}
                    error={errors[field.name]}
                    touched={touched[field.name]}
                    placeholder={field.placeholder}
                    multiline={field.multiline}
                    maxLength={field.maxLength}
                    keyboardType={field.keyboardType}
                    autoCapitalize={field.autoCapitalize}
                  />
                ))}
              </View>

              {/* Validation summary */}
              {!isValid && Object.keys(touched).length > 0 && (
                <View style={s.errorSummary}>
                  <Text style={s.errorSummaryTitle}>⚠️  Please fix the following:</Text>
                  {Object.values(errors).map((err, i) => (
                    <Text key={i} style={s.errorSummaryItem}>• {err}</Text>
                  ))}
                </View>
              )}

              {/* Save button */}
              <TouchableOpacity
                style={[
                  s.saveBtn,
                  (!dirty || !isValid || isSubmitting) && s.saveBtnDisabled,
                ]}
                onPress={handleSubmit}
                disabled={!dirty || !isValid || isSubmitting}
                activeOpacity={0.85}
              >
                <Text style={s.saveBtnText}>
                  {isSubmitting ? '⏳  Saving...' : '💾  Save Changes'}
                </Text>
              </TouchableOpacity>

              {!dirty && (
                <Text style={s.noChangesHint}>No changes to save yet</Text>
              )}
            </ScrollView>
          )}
        </Formik>
      </KeyboardAvoidingView>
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
      marginBottom: theme.spacing.sm,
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
    discardBtn: {
      paddingHorizontal: theme.spacing.sm,
    },
    discardText: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.error,
      fontWeight: theme.fontWeight.medium,
    },
    avatarSection: {
      alignItems: 'center',
      marginVertical: theme.spacing.lg,
    },
    avatarCircle: {
      width: 80,
      height: 80,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: theme.colors.primaryLight,
      marginBottom: theme.spacing.sm,
    },
    avatarText: {
      color: '#FFFFFF',
      fontSize: theme.fontSize.xxl,
      fontWeight: theme.fontWeight.bold,
    },
    avatarHint: {
      fontSize: theme.fontSize.xs,
      color: theme.colors.textMuted,
    },
    form: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.md,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 3,
    },
    errorSummary: {
      backgroundColor: theme.colors.errorLight,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.error,
    },
    errorSummaryTitle: {
      fontSize: theme.fontSize.sm,
      fontWeight: theme.fontWeight.semibold,
      color: theme.colors.error,
      marginBottom: theme.spacing.xs,
    },
    errorSummaryItem: {
      fontSize: theme.fontSize.sm,
      color: theme.colors.error,
      lineHeight: 20,
    },
    saveBtn: {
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
    saveBtnDisabled: {
      opacity: 0.5,
      shadowOpacity: 0,
      elevation: 0,
    },
    saveBtnText: {
      color: '#FFFFFF',
      fontWeight: theme.fontWeight.bold,
      fontSize: theme.fontSize.lg,
    },
    noChangesHint: {
      textAlign: 'center',
      marginTop: theme.spacing.md,
      fontSize: theme.fontSize.sm,
      color: theme.colors.textMuted,
    },
  });

export default EditProfileScreen;
