'use client';
import { useFormik } from 'formik';
import { registerValidationSchema } from '@/features/register/schemas/registerValidationSchema';
import axios from 'axios';

export default function Page() {
  const formik = useFormik({
    initialValues: {
      email: '',
      name: '',
      password: '',
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values) => {
      try {
        console.log('>>>');
        console.log(values);
        await axios.post('http://localhost:3000/api/auth/register', {
          email: values?.email,
          name: values?.name,
          password: values?.password,
        });
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <div>
      <form onSubmit={formik?.handleSubmit}>
        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Type your name?</legend>
          <input
            type='text'
            className='input'
            placeholder='Type here'
            name='name'
            onChange={formik?.handleChange}
            value={formik?.values?.name}
          />
          <p className='label'>{formik?.errors?.name}</p>
        </fieldset>
        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Type your email?</legend>
          <input
            type='text'
            className='input'
            placeholder='Type here'
            name='email'
            onChange={formik?.handleChange}
            value={formik?.values?.email}
          />
          <p className='label'>{formik?.errors?.email}</p>
        </fieldset>
        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Type your password?</legend>
          <input
            type='password'
            className='input'
            placeholder='Type here'
            name='password'
            onChange={formik?.handleChange}
            value={formik?.values?.password}
          />
          <p className='label'>{formik?.errors?.password}</p>
        </fieldset>
        <button>Register</button>
      </form>
    </div>
  );
}
