import * as Yup from 'yup';

export const registerValidationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string()
    .required('Email is required')
    .email('Email format is invalid'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password has minimum 6 characters')
    .max(15, 'Password has maximum 15 characters'),
});
