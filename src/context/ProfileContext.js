// src/context/ProfileContext.js

import React, { createContext, useContext, useState, useMemo } from 'react';

const ProfileContext = createContext(null);

const DEFAULT_PROFILE = {
  name: 'Alex Nguyen',
  bio: 'Passionate mobile developer & coffee enthusiast. Building apps that make a difference. 🚀',
  title: 'Senior React Native Developer',
  location: 'Hanoi, Vietnam',
  email: 'alex.nguyen@example.com',
  avatar: null, // will use initials fallback
  stats: {
    projects: 24,
    followers: 1840,
    following: 312,
  },
};

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const updateProfile = (updates) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const resetProfile = () => setProfile(DEFAULT_PROFILE);

  const getInitials = () => {
    return profile.name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const value = useMemo(
    () => ({ profile, updateProfile, resetProfile, getInitials }),
    [profile]
  );

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
};

export default ProfileContext;
