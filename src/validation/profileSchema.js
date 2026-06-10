// src/validation/profileSchema.js

import * as Yup from 'yup';

export const editProfileSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .matches(/^[a-zA-ZÀ-ỹ\s]+$/, 'Name can only contain letters and spaces')
    .required('Full name is required'),

  bio: Yup.string()
    .trim()
    .max(200, 'Bio cannot exceed 200 characters')
    .required('Bio is required'),

  title: Yup.string()
    .trim()
    .max(80, 'Job title cannot exceed 80 characters')
    .required('Job title is required'),

  location: Yup.string()
    .trim()
    .max(60, 'Location cannot exceed 60 characters')
    .required('Location is required'),

  email: Yup.string()
    .trim()
    .email('Please enter a valid email address')
    .required('Email is required'),
});
